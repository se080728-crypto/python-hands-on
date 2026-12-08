// 在背景執行 Python（Pyodide），讓無限迴圈不會卡住整個頁面：主程式逾時就把這個 worker 整個停掉重開。
const PYODIDE = 'https://cdn.jsdelivr.net/pyodide/v0.26.4/full/';
const LIMIT = 20000; // 輸出最多保留的字數，避免無限 print 吃光記憶體

const HELPER = `
import json, types

def _ph_dump(ns):
    vals, tps = {}, {}
    for k, v in list(ns.items()):
        if k.startswith('__') or isinstance(v, types.ModuleType):
            continue
        tps[k] = 'function' if isinstance(v, (types.FunctionType, types.BuiltinFunctionType)) else type(v).__name__
        try:
            vals[k] = json.loads(json.dumps(v))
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
        return json.dumps({'ok': True, 'val': eval(expr, ns)})
    except Exception as e:
        return json.dumps({'ok': False, 'err': type(e).__name__ + ': ' + str(e)})
`;

let py = null;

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

onmessage = e => {
  const { id, code, stdin = [], probe = null } = e.data;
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
  postMessage({ id, shown, printed, err, vars, types, probe: probed, used, truncated: shown.length >= LIMIT });
};
