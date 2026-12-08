// 在背景執行 Python（Pyodide），讓無限迴圈不會卡住整個頁面：主程式逾時就把這個 worker 整個停掉重開。
const PYODIDE = 'https://cdn.jsdelivr.net/pyodide/v0.26.4/full/';
const LIMIT = 20000; // 輸出最多保留的字數，避免無限 print 吃光記憶體

const HELPER = `
import json, types

def _ph_plain(o):
    # numpy / pandas 的數字和表格沒辦法直接轉成 JSON，先換成一般的 Python 資料
    if hasattr(o, 'to_dict') and hasattr(o, 'columns'):
        return {'__frame__': True, 'columns': [str(c) for c in o.columns], 'rows': json.loads(json.dumps(o.values.tolist(), default=_ph_plain))}
    if hasattr(o, 'tolist'):
        return o.tolist()
    if hasattr(o, 'item'):
        return o.item()
    if isinstance(o, (set, tuple)):
        return list(o)
    return str(o)

def _ph_dump(ns):
    vals, tps = {}, {}
    for k, v in list(ns.items()):
        if k.startswith('__') or isinstance(v, types.ModuleType):
            continue
        tps[k] = 'function' if isinstance(v, (types.FunctionType, types.BuiltinFunctionType)) else type(v).__name__
        try:
            vals[k] = json.loads(json.dumps(v, default=_ph_plain))
        except Exception:
            pass
    return json.dumps({'vals': vals, 'types': tps})

def _ph_make_input(nextline):
    import sys
    def input(prompt=''):
        sys.stdout.write(str(prompt))
        sys.stdout.flush()
        v = nextline()
        if v is None:
            raise EOFError('EOF when reading a line')
        return v
    return input

def _ph_probe(ns, expr):
    try:
        return json.dumps({'ok': True, 'val': eval(expr, ns)}, default=_ph_plain)
    except Exception as e:
        return json.dumps({'ok': False, 'err': type(e).__name__ + ': ' + str(e)})
`;

// 第一次用到 pandas 時才下載（約 15 MB）。讀寫 Excel 需要的 openpyxl 不在 Pyodide 裡，從 PyPI 安裝。
const PD_INIT = `
import pandas as pd, openpyxl, io
pd.set_option('display.unicode.east_asian_width', True)
pd.set_option('display.width', 90)
pd.set_option('display.max_columns', 20)
pd.set_option('display.max_rows', 30)
# 先暖機一次，第一次分組或存 Excel 才不會因為載入太久而超過 5 秒
_d = pd.DataFrame({'a': ['x', 'y', 'x'], 'b': [1, 2, 3]})
_d.groupby('a')['b'].sum(); _d.pivot_table(index='a', values='b', aggfunc='sum'); _d.merge(_d, on='a')
_buf = io.BytesIO(); _d.to_excel(_buf, index=False); _buf.seek(0); pd.read_excel(_buf)
del _d, _buf
`;
const WORK = '/home/pyodide/work';
const KEEP = 5 * 1024 * 1024; // 產生的檔案最多回傳這麼多位元組給畫面下載

let py = null, pdReady = null;

async function ensurePandas(id) {
  if (!pdReady) {
    postMessage({ type: 'loading', id, text: '第一次使用 pandas，正在下載資料分析工具（約 15 MB，只有第一次比較久）…' });
    pdReady = (async () => {
      await py.loadPackage(['pandas', 'micropip'], { messageCallback: () => {} });
      const mp = py.pyimport('micropip');
      await mp.install('openpyxl==3.1.5');
      mp.destroy();
      py.runPython(PD_INIT, { filename: '<pyhand>' });
    })();
    try { await pdReady; } catch (e) { pdReady = null; throw e; }
  } else {
    await pdReady;
  }
  postMessage({ type: 'loaded', id });
}

// 每次執行都從一個乾淨的資料夾開始：放進上傳的檔案，再執行這一步的 setup 產生資料檔
function freshDir(uploads) {
  py.runPython(`import os, shutil
os.chdir('/home/pyodide')
shutil.rmtree('work', ignore_errors=True)
os.makedirs('work')
os.chdir('work')`, { filename: '<pyhand>' });
  for (const f of uploads) py.FS.writeFile(WORK + '/' + f.name, f.data);
}
function walk(dir = WORK, base = '') {
  const out = {};
  let names = [];
  try { names = py.FS.readdir(dir); } catch (e) { return out; }
  for (const n of names) {
    if (n === '.' || n === '..') continue;
    const p = dir + '/' + n;
    if (py.FS.isDir(py.FS.stat(p).mode)) Object.assign(out, walk(p, base + n + '/'));
    else out[base + n] = py.FS.readFile(p);
  }
  return out;
}
const sameBytes = (a, b) => a.length === b.length && a.every((x, i) => x === b[i]);

(async () => {
  try {
    postMessage({ type: 'status', text: '下載 Python 中' });
    importScripts(PYODIDE + 'pyodide.js');
    py = await loadPyodide({ indexURL: PYODIDE });
    py.runPython(HELPER, { filename: '<pyhand>' }); // 和學生的程式（<exec>）分開，錯誤行號才不會算錯
    postMessage({ type: 'ready' });
  } catch (e) {
    postMessage({ type: 'fail', msg: String((e && e.message) || e) });
  }
})();

onmessage = async e => {
  const { id, code, stdin = [], probe = null, setup = '', uploads = [] } = e.data;
  const blank = { id, shown: '', printed: '', vars: {}, types: {}, probe: null, used: 0, files: [] };
  if (/\b(pandas|openpyxl)\b/.test(code + '\n' + setup)) {
    try { await ensurePandas(id); } catch (ex) {
      return postMessage({ ...blank, err: 'PackageLoadError: ' + String((ex && ex.message) || ex).split('\n').pop() });
    }
  }
  try {
    freshDir(uploads);
    if (setup) py.runPython(setup, { globals: py.globals.get('dict')(), filename: '<setup>' });
  } catch (ex) {
    return postMessage({ ...blank, err: 'SetupError: ' + String((ex && ex.message) || ex) });
  }
  const before = walk();
  const dec = new TextDecoder();
  let shown = '';   // 畫面上看到的樣子：包含 input() 的提示和使用者輸入的內容
  let printed = ''; // 只有 print 印出的完整行，給自動檢查用
  const write = b => {
    const s = dec.decode(b, { stream: true });
    if (shown.length < LIMIT) shown += s;
    if (printed.length < LIMIT) printed += s;
    return b.length;
  };
  py.setStdout({ write });
  py.setStderr({ write });
  // 換掉內建的 input()：每呼叫一次就從輸入資料拿一行，就像使用者打一行、按一次 Enter
  const queue = stdin.slice();
  let used = 0;
  const nextline = () => {
    if (!queue.length) return null; // 輸入資料用完：input() 會丟出 EOFError
    const v = queue.shift();
    used++;
    shown += v + '\n';
    printed = printed.slice(0, printed.lastIndexOf('\n') + 1); // 拿掉 input() 的提示文字那一行
    return v;
  };
  const inputFn = py.globals.get('_ph_make_input')(nextline);
  const builtins = py.pyimport('builtins');
  builtins.input = inputFn;
  builtins.destroy(); inputFn.destroy();

  const ns = py.globals.get('dict')();
  ns.set('__name__', '__main__');
  let err = null;
  try {
    py.runPython(code, { globals: ns });
  } catch (ex) {
    err = String((ex && ex.message) || ex);
  }
  try { py.runPython('import sys\nsys.stdout.flush()\nsys.stderr.flush()'); } catch (ex) {}

  let vars = {}, types = {}, probed = null;
  try {
    const d = JSON.parse(py.globals.get('_ph_dump')(ns));
    vars = d.vals; types = d.types;
  } catch (ex) {}
  if (probe && !err) {
    try { probed = JSON.parse(py.globals.get('_ph_probe')(ns, probe)); } catch (ex) { probed = { ok: false, err: String(ex) }; }
  }
  ns.destroy();
  // 資料夾裡的檔案：標記哪些是這次程式新產生或改過的
  const files = [];
  let budget = KEEP;
  for (const [name, data] of Object.entries(walk())) {
    const fresh = !before[name] || !sameBytes(before[name], data);
    const keep = data.length <= budget;
    if (keep) budget -= data.length;
    files.push({ name, size: data.length, fresh, data: keep ? data : null });
  }
  postMessage({ id, shown, printed, err, vars, types, probe: probed, used, files, truncated: shown.length >= LIMIT });
};
