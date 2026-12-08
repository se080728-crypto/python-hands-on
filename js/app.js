{
const L = PY.L, esc = PY.esc;
const $ = s => document.querySelector(s);
const TIMEOUT = 5000;
const KEY = 'pyhand-v2';
const TOTAL = L.reduce((n, l) => n + l.steps.length, 0);
const sid = (li, si) => L[li].id + '/' + L[li].steps[si].id;
const ALL = L.flatMap((l, li) => l.steps.map((_, si) => sid(li, si)));

let S = { done: {}, drafts: {}, inputs: {}, cur: [0, 0] };
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
const key = () => sid(S.cur[0], S.cur[1]);
const step = () => L[S.cur[0]].steps[S.cur[1]];
const doneCount = () => ALL.filter(k => S.done[k]).length;

// 舊版（三堂課）的進度轉移到新版的步驟
const OLD = { '0-0': 'print/intro', '0-1': 'print/print', '0-2': 'print/math', '0-3': 'print/quote', '1-0': 'var/create', '1-1': 'var/calc', '1-2': 'var/fstring', '1-3': 'var/update', '2-0': 'if/compare', '2-1': 'if/if', '2-2': 'if/else', '2-3': 'if/elif' };
function load() {
  try {
    const j = JSON.parse(localStorage.getItem(KEY) || 'null');
    if (j) { S = Object.assign(S, j); return; }
    const o = JSON.parse(localStorage.getItem('pyhand-v1') || 'null');
    if (o && o.done) {
      for (const k in o.done) if (OLD[k]) S.done[OLD[k]] = 1;
      const first = ALL.findIndex(k => !S.done[k]);
      if (first > 0) { let n = first; for (let li = 0; li < L.length; li++) { if (n < L[li].steps.length) { S.cur = [li, n]; break; } n -= L[li].steps.length; } }
      save();
    }
  } catch (e) {}
}

// ---------- 編輯器 ----------
let cm = null, errLine = null;
const ta = $('#code'), inEl = $('#stdin'), runBtn = $('#run'), outEl = $('#out'), fb = $('#fb'), status = $('#status');
const getCode = () => cm ? cm.getValue() : ta.value;
const setCode = v => { if (cm) { cm.setValue(v); cm.clearHistory(); } else ta.value = v; };
const getStdin = () => inEl.value.replace(/\n+$/, '').split('\n').filter((x, i, a) => a.length > 1 || x !== '');
function clearErr() { if (cm && errLine !== null) { cm.removeLineClass(errLine, 'background', 'errline'); errLine = null; } }
function onEdit() { clearErr(); S.drafts[key()] = getCode(); save(); syncInbox(); }
function syncInbox() { $('#inbox').hidden = !(step().stdin !== undefined || /input\s*\(/.test(getCode())); }

function mkEditor() {
  if (window.CodeMirror) {
    cm = CodeMirror.fromTextArea(ta, { mode: 'python', lineNumbers: true, indentUnit: 4, tabSize: 4, lineWrapping: true, viewportMargin: Infinity,
      extraKeys: { Tab: c => c.somethingSelected() ? c.indentSelection('add') : c.replaceSelection('    '), 'Shift-Tab': c => c.indentSelection('subtract'), 'Ctrl-Enter': () => runIt(), 'Cmd-Enter': () => runIt() } });
    cm.on('change', onEdit);
  } else {
    ta.addEventListener('keydown', e => {
      if (e.key === 'Tab') { e.preventDefault(); ta.setRangeText('    ', ta.selectionStart, ta.selectionEnd, 'end'); onEdit(); }
      if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); runIt(); }
    });
    ta.addEventListener('input', onEdit);
  }
  inEl.addEventListener('input', () => { S.inputs[key()] = inEl.value; save(); });
}

// ---------- 背景 Python ----------
let worker = null, ready = false, waiters = [], pending = null, seq = 0, bootTimer = null, everReady = false;
function setRun(text, disabled) { runBtn.textContent = text; runBtn.disabled = disabled; }
function boot() {
  ready = false;
  setRun(everReady ? '重新啟動中…' : 'Python 載入中…', true);
  const t0 = Date.now();
  clearInterval(bootTimer);
  bootTimer = setInterval(() => {
    const s = Math.round((Date.now() - t0) / 1000);
    status.textContent = `${everReady ? '重新啟動' : '載入中'} ${s} 秒`;
    if (s >= 90) loadFail('等待超過 90 秒');
  }, 1000);
  try { worker = new Worker('js/worker.js'); } catch (e) { loadFail(String(e.message || e)); return; }
  worker.onmessage = e => {
    const m = e.data;
    if (m.type === 'ready') {
      ready = true; clearInterval(bootTimer); status.textContent = 'Python 3 已就緒'; setRun('▶ 執行', false);
      if (!everReady) outEl.innerHTML = '<span class="dim">Python 準備好了。按「執行」後，結果會出現在這裡。</span>';
      everReady = true;
      waiters.splice(0).forEach(f => f());
      listFiles();
    } else if (m.type === 'fail') loadFail(m.msg);
    else if (m.type === 'loading' && pending && m.id === pending.id) {
      // 下載 pandas 的時間不算在 5 秒限制裡，但最多等 3 分鐘
      clearTimeout(pending.t); pending.t = setTimeout(pending.kill, 180000);
      status.textContent = '下載 pandas 中…'; if (!pending.quiet) outEl.innerHTML = `<span class="dim">${esc(m.text)}</span>`;
    } else if (m.type === 'loaded' && pending && m.id === pending.id) {
      clearTimeout(pending.t); pending.t = setTimeout(pending.kill, TIMEOUT); status.textContent = 'Python 3 已就緒';
    }
    else if (pending && m.id === pending.id) { const p = pending; pending = null; clearTimeout(p.t); p.res(p.wrap(m)); }
  };
  worker.onerror = e => { e.preventDefault(); loadFail(e.message || '背景執行器發生錯誤'); };
}
function loadFail(msg) {
  clearInterval(bootTimer); status.textContent = ''; setRun('無法載入', true);
  outEl.innerHTML = '<span class="e">Python 載入失敗。請檢查網路後重新整理頁面；如果還是不行，請把下面的訊息提供給開發者：</span>\n<span class="dim">' + esc(msg) + '</span>';
}
const whenReady = () => ready ? Promise.resolve() : new Promise(r => waiters.push(r));
// o.setup：執行前先跑的 Python，用來產生這一步的資料檔（預設用目前這一步的 setup）
async function run(code, o = {}) {
  await whenReady();
  return new Promise(res => {
    const id = ++seq;
    const wrap = m => {
      const out = m.printed.split('\n'); if (out[out.length - 1] === '') out.pop();
      return { out, shown: m.shown, err: m.err, vars: m.vars || {}, types: m.types || {}, probe: m.probe, used: m.used, files: m.files || [], truncated: m.truncated, code };
    };
    const kill = () => {
      pending = null; worker.terminate(); boot();
      res({ timeout: true, out: [], shown: '', err: null, vars: {}, types: {}, files: [], code });
    };
    pending = { id, res, t: setTimeout(kill, TIMEOUT), kill, wrap, quiet: o.quiet };
    const setup = o.setup !== undefined ? o.setup : (step().setup || '');
    worker.postMessage({ id, code, stdin: o.stdin || [], probe: o.probe || null, setup, uploads: step().upload ? uploads : [] });
  });
}
const helper = {
  run,
  // 把每一行「name = 固定值」（字串、數字，或寫在同一行的串列、字典）都換成 val 再執行，確認程式真的用了變數
  runWith: (code, name, val, o) => {
    const re = new RegExp('^(\\s*' + name + '\\s*=\\s*)("[^"\\n]*"|\'[^\'\\n]*\'|-?\\d+(?:\\.\\d+)?|\\[.*\\]|\\{.*\\})(\\s*(?:#.*)?)$', 'gm');
    if (!code.match(re)) return Promise.resolve(null);
    return run(code.replace(re, (m, p, v, rest) => p + val + rest), o);
  }
};

// ---------- 錯誤訊息翻譯 ----------
const FW = { '（': '(', '）': ')', '，': ',', '：': ':', '「': '"', '」': '"', '“': '"', '”': '"', '＂': '"', '‘': "'", '’': "'", '＝': '=', '＋': '+', '＊': '*', '＞': '>', '＜': '<', '　': '半形空格', '［': '[', '］': ']' };
function explain(tb) {
  const ls = tb.trim().split('\n');
  const last = ls[ls.length - 1] || '';
  let ln = null;
  for (const l of ls) { const m = l.match(/File "<exec>", line (\d+)/); if (m) ln = +m[1]; }
  let m, zh;
  if ((m = last.match(/invalid (?:non-printable )?character '(.)'/))) zh = `這行有全形符號「${m[1]}」。Python 只認得半形（英文輸入法）的符號，請換成 ${FW[m[1]] || '半形符號'}。`;
  else if ((m = last.match(/'([(\[])' was never closed/))) zh = `括號開了沒有關：檢查這行的「${m[1]}」有沒有對應的「${m[1] === '(' ? ')' : ']'}」。如果一行裡有好幾層括號，左右括號的數量要一樣。`;
  else if (/unmatched '\)'/.test(last)) zh = '多了一個右括號「)」，或是左括號少打了一個。';
  else if (/unterminated string literal/.test(last)) zh = '引號沒有成對：字串開頭用了 "，結尾也要有 "。';
  else if (/expected ':'/.test(last)) zh = 'if、elif、else、for、while、def 這幾種程式的那一行最後，都要加上冒號 :';
  else if (/expected an indented block/.test(last)) zh = '冒號的下一行要往右縮排（按 Tab）。Python 靠縮排知道哪些程式屬於 if、迴圈或函式。如果你還沒寫那段程式，先把它寫上。';
  else if (/unexpected indent/.test(last)) zh = '這行前面多了空白。不屬於 if、迴圈或函式的程式，要從最左邊開始寫。';
  else if (/unindent does not match|inconsistent use of tabs/.test(last)) zh = '縮排的格數不一致，同一層的程式要對齊（都用 4 格）。';
  else if (/meant ['"]==/i.test(last) || /cannot assign to|cannot contain assignment/.test(last)) zh = '判斷「是否相等」要用兩個等號 ==；一個 = 是把值存進變數。';
  else if (/'(break|return)' outside/.test(last)) zh = last.includes('break') ? 'break 只能寫在迴圈裡面（要有縮排）。' : 'return 只能寫在函式（def）裡面。';
  else if ((m = last.match(/name '(.+?)' is not defined/))) {
    const d = last.match(/Did you mean: '(.+?)'/);
    zh = `Python 不認得「${m[1]}」。可能是：打錯字（Python 分大小寫，Print 和 print 不一樣）、想印文字卻忘了加引號、變數還沒建立，或是在 def 定義函式之前就先呼叫了它。` + (d ? `你是不是想寫「${d[1]}」？` : '');
  }
  else if (/can only concatenate str|unsupported operand type\(s\) for [+\-]: '(int|float)' and 'str'|for [+\-]: 'str' and '(int|float)'/.test(last)) zh = '文字（字串）和數字不能直接相加。如果資料來自 input()，要先用 int() 或 float() 轉成數字；如果是要放進句子，用 f-string，例如 f"我今年 {age} 歲"。';
  else if (/not supported between instances of 'str' and '(int|float)'|between instances of '(int|float)' and 'str'/.test(last)) zh = '文字和數字不能比大小。input() 拿到的是文字，要先用 int() 轉成數字，例如 int(input("…"))。';
  else if (/'str' object cannot be interpreted as an integer/.test(last)) zh = 'range() 需要整數，但拿到的是文字。input() 讀到的資料要先用 int() 轉換。';
  else if ((m = last.match(/invalid literal for int\(\) with base 10: (.+)$/))) zh = `int() 只能把「看起來像整數」的文字轉成數字，${m[1]} 不行。如果有小數點，請用 float()。`;
  else if (/could not convert string to float/.test(last)) zh = 'float() 只能轉換看起來像數字的文字。';
  else if (/EOFError/.test(last)) zh = '程式呼叫 input() 要讀取資料，但「輸入資料」框裡的資料已經用完了。請在輸入資料框多加一行（每一行代表一次輸入）。';
  else if (/^PackageLoadError/.test(last)) zh = 'pandas 下載失敗，可能是網路不穩。請確認網路連線後再按一次「執行」。';
  else if (/^SetupError/.test(last)) zh = '系統準備這一步的資料檔時出錯了，這不是你的程式的問題。請重新整理頁面再試一次。';
  else if (/FileNotFoundError/.test(last)) zh = '找不到這個檔案。檢查檔名有沒有打錯（包括副檔名 .csv、.xlsx、.txt）、大小寫是否一樣，以及檔案是不是放在資料夾裡（例如 "報表/台北店.csv"）。可以看看「資料夾」裡實際有哪些檔案。';
  else if (/UnicodeDecodeError/.test(last)) zh = '讀取檔案時文字編碼不對。中文檔案通常要加上 encoding="utf-8"；如果是舊版 Excel 存的 CSV，可以試試 encoding="big5"。';
  else if (/truth value of a Series is ambiguous/.test(last)) zh = 'pandas 的多個條件不能用 and、or，要用 &（而且）和 |（或者），而且每個條件都要加上括號，例如 df[(df["金額"] > 100) & (df["分店"] == "台北")]。';
  else if ((m = last.match(/^KeyError: (.+)$/))) zh = `找不到 ${m[1]}。如果是字典，代表字典裡沒有這個鍵（可以先用 in 檢查，或改用 get()）；如果是 pandas 表格，代表沒有這個欄位名稱，檢查是不是打錯字或多了空格，可以先 print(df.columns) 看看有哪些欄位。`;
  else if ((m = last.match(/'(?!NoneType)(\w+)' object has no attribute '(\w+)'/))) zh = `${m[1]} 型別的資料沒有「${m[2]}」這個方法或屬性。檢查名稱有沒有打錯，以及這個變數是不是你以為的那種資料。`;
  else if (/list index out of range/.test(last)) zh = '索引超出範圍：串列沒有那麼多個元素。記得索引從 0 開始，有 3 個元素時最大的索引是 2。';
  else if ((m = last.match(/missing (\d+) required positional argument/))) zh = `呼叫函式時少給了 ${m[1]} 個參數。定義時括號裡有幾個參數，呼叫時就要給幾個資料。`;
  else if ((m = last.match(/takes (\d+) positional arguments? but (\d+) (?:were|was) given/))) zh = `這個函式只需要 ${m[1]} 個參數，呼叫時卻給了 ${m[2]} 個。`;
  else if (/'NoneType' object/.test(last)) zh = '用到了 None（什麼都沒有）。常見原因：函式沒有用 return 回傳值，或寫了 x = x.append(…)。';
  else if (/list.remove\(x\): x not in list/.test(last)) zh = 'remove() 要刪除的元素不在串列裡。';
  else if (/max\(\) arg is an empty|min\(\) arg is an empty/.test(last)) zh = '串列是空的，沒辦法找最大或最小值。';
  else if (/division by zero/.test(last)) zh = '不能除以 0。如果是在算平均，先檢查串列是不是空的。';
  else if (/invalid decimal literal/.test(last)) zh = '數字後面直接接了文字，或變數名稱用數字開頭。文字要放在引號裡，變數名稱不能用數字開頭。';
  else if (/Perhaps you forgot a comma/.test(last)) zh = '這裡可能少了逗號或運算符號，也可能是文字忘了加引號、變數名稱中間有空格。';
  else if (/invalid syntax/.test(last)) zh = '這行的寫法 Python 看不懂。檢查括號、引號、冒號是否完整，符號是不是半形，變數名稱有沒有空格。';
  else if (/RecursionError/.test(last)) zh = '函式一直呼叫自己，停不下來。';
  else zh = '程式執行時出錯了，請看下面的原始錯誤訊息。';
  return { last, ln, zh };
}

// ---------- 畫面 ----------
function quizHTML(q) {
  return `<div class="quiz"><h3>先想一想</h3><p>${q.q}</p>${q.code ? `<pre class="qcode">${esc(q.code)}</pre>` : ''}<div class="opts">${q.opts.map((o, i) => `<button type="button" class="opt" data-opt="${i}">${o}</button>`).join('')}</div><p class="qwhy" hidden></p></div>`;
}
function render(keepFiles) {
  const [li, si] = S.cur, les = L[li], st = step();
  $('#pbar').style.width = (doneCount() / TOTAL * 100) + '%';
  $('#ptxt').textContent = `已完成 ${doneCount()} / ${TOTAL} 步`;
  $('#tabs').innerHTML = L.map((l, i) => {
    const d = l.steps.filter((_, j) => S.done[sid(i, j)]).length;
    return `<button class="tab${d === l.steps.length ? ' full' : ''}" type="button" data-l="${i}" aria-current="${i === li}">第 ${i + 1} 課 ${l.short}<small>${d}/${l.steps.length}</small></button>`;
  }).join('');
  $('#steps').innerHTML = `<span class="where">第 ${li + 1} 課・${les.title}</span><span class="dots">` + les.steps.map((s, j) => {
    const d = S.done[sid(li, j)];
    return `<button class="st${d ? ' done' : ''}" type="button" data-s="${j}" aria-current="${j === si}" aria-label="第 ${j + 1} 步：${s.title}${d ? '（已完成）' : ''}" title="${s.title}">${j + 1}</button>`;
  }).join('') + '</span>';
  $('#stitle').textContent = st.title;
  $('#body').innerHTML = st.body;
  $('#quiz').innerHTML = st.quiz ? quizHTML(st.quiz) : '';
  $('#task').innerHTML = st.task;
  hintN = 0; $('#hints').innerHTML = ''; $('#hintBtn').hidden = false; $('#hintBtn').textContent = '給我一點提示';
  fb.className = 'fb'; fb.innerHTML = '';
  clearErr();
  setCode(S.drafts[key()] ?? st.starter);
  inEl.value = S.inputs[key()] ?? (st.stdin || []).join('\n');
  syncInbox();
  if (everReady) outEl.innerHTML = '<span class="dim">按「執行」後，結果會出現在這裡。</span>';
  if (!keepFiles) listFiles(); // 剛執行完的畫面要保留程式產生的檔案
}
function go(li, si) { S.cur = [li, si]; save(); render(); $('#lesson').scrollIntoView({ behavior: 'smooth', block: 'start' }); }

let hintN = 0;
function showHint() {
  const st = step(), box = $('#hints');
  if (hintN < st.hints.length) {
    box.insertAdjacentHTML('beforeend', `<div class="hint"><b>提示 ${hintN + 1}</b>　${st.hints[hintN]}</div>`);
    hintN++;
    $('#hintBtn').textContent = hintN < st.hints.length ? '再給一個提示' : '看參考答案';
  } else {
    box.insertAdjacentHTML('beforeend', PY.ex(st.sol.trimEnd(), { label: '參考答案', stdin: st.stdin }));
    $('#hintBtn').hidden = true;
  }
}

// ---------- 資料夾：這一步的資料檔、上傳的檔案、程式產生的檔案 ----------
let uploads = [], urls = [], relist = false;
const fmtSize = n => n < 1024 ? n + ' B' : n < 1048576 ? (n / 1024).toFixed(1) + ' KB' : (n / 1048576).toFixed(1) + ' MB';
const MIME = { csv: 'text/csv', txt: 'text/plain', xlsx: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' };
function showFiles(files, note) {
  const st = step();
  $('#files').hidden = !(st.setup || st.upload || files.length);
  $('#upwrap').hidden = !st.upload;
  urls.forEach(u => URL.revokeObjectURL(u)); urls = [];
  if (note) { $('#flist').innerHTML = `<li class="dim">${note}</li>`; return; }
  if (!files.length) { $('#flist').innerHTML = '<li class="dim">（資料夾是空的）</li>'; return; }
  $('#flist').innerHTML = files.map(f => {
    let a = esc(f.name);
    if (f.data) {
      const u = URL.createObjectURL(new Blob([f.data], { type: MIME[f.name.split('.').pop().toLowerCase()] || 'application/octet-stream' }));
      urls.push(u);
      a = `<a href="${u}" download="${esc(f.name.split('/').pop())}">${esc(f.name)}</a>`;
    }
    const tag = uploads.some(u => u.name === f.name) ? '<em>你上傳的</em>' : f.fresh ? '<em class="new">程式產生</em>' : '';
    return `<li>${a}<span>${fmtSize(f.size)}</span>${tag}</li>`;
  }).join('');
}
// 換到有資料檔的步驟時，先在背景準備一次資料夾，讓學生看到有哪些檔案
async function listFiles() {
  const st = step();
  if (!(st.setup || st.upload)) return showFiles([]);
  showFiles([], ready ? '準備資料中…' : 'Python 載入後會顯示這一步的資料檔。');
  if (!ready) return;
  if (busy) { relist = true; return; } // 正在執行別的程式，等它結束再列出
  busy = true; setRun('準備資料中…', true);
  try {
    const r = await run('', { quiet: true });
    if (step() === st) showFiles(r.files, r.err ? esc(explain(r.err).zh) : '');
  } catch (e) {}
  busy = false;
  if (ready) setRun('▶ 執行', false);
  if (relist) { relist = false; listFiles(); }
}
async function addUploads(list) {
  for (const f of list) {
    if (f.size > 5 * 1024 * 1024) { alert(`「${f.name}」超過 5 MB，請換一個比較小的檔案。`); continue; }
    const data = new Uint8Array(await f.arrayBuffer());
    uploads = uploads.filter(u => u.name !== f.name).concat({ name: f.name, data });
  }
  listFiles();
}

function showOut(r, label) {
  let h = label ? `<span class="dim">${label}</span>\n` : '';
  h += esc(r.shown || '');
  if (r.truncated) h += '\n<span class="dim">（輸出太多，後面的部分省略了）</span>';
  if (r.err) h += (r.shown && !r.shown.endsWith('\n') ? '\n' : '') + `<span class="e">${esc(explain(r.err).last)}</span>`;
  else if (r.timeout) h += `<span class="e">程式執行超過 ${TIMEOUT / 1000} 秒，已經強制停止。</span>`;
  else if (!r.shown) h += '<span class="dim">（程式跑完了，但沒有印出任何東西）</span>';
  outEl.innerHTML = h;
  outEl.classList.toggle('wide', /pandas/.test(r.code || ''));
  if (!r.timeout) showFiles(r.files || []);
}
function say(cls, title, msg, extra = '') {
  fb.className = 'fb ' + cls;
  fb.innerHTML = `<h3></h3><p></p>${extra}`;
  fb.querySelector('h3').textContent = title;
  fb.querySelector('p').textContent = msg;
}

let busy = false;
async function guard(fn) {
  if (!ready || busy) return;
  busy = true; setRun('執行中…', true);
  try { await fn(); } catch (e) { outEl.innerHTML = `<span class="e">${esc(e.message || e)}</span>`; }
  busy = false;
  if (ready) setRun('▶ 執行', false);
  if (relist) { relist = false; listFiles(); }
}

const runIt = () => guard(async () => {
  clearErr(); fb.className = 'fb'; fb.innerHTML = '';
  const st = step(), k = key(), code = getCode();
  const r = await run(code, { stdin: getStdin(), probe: st.probe });
  showOut(r);
  if (r.timeout) return say('no', '程式跑太久，被停止了', `程式執行超過 ${TIMEOUT / 1000} 秒還沒結束，最常見的原因是「無限迴圈」：while 的條件永遠成立，或是迴圈裡忘了更新變數。檢查一下迴圈的條件，以及迴圈裡有沒有讓條件變成不成立的程式。`);
  if (r.err) {
    const x = explain(r.err);
    if (cm && x.ln && x.ln <= cm.lineCount()) { errLine = x.ln - 1; cm.addLineClass(errLine, 'background', 'errline'); }
    return say('no', x.ln ? `第 ${x.ln} 行出錯了` : '程式出錯了', x.zh, `<p class="why">原始訊息：${esc(x.last)}</p>`);
  }
  const res = await st.check(r, helper);
  if (res !== true) return say('no', '還差一點', res);
  S.done[k] = 1; save();
  const [li, si] = S.cur;
  const nx = si + 1 < L[li].steps.length ? [li, si + 1] : (li + 1 < L.length ? [li + 1, 0] : null);
  render(true); setCode(code); showOut(r);
  if (doneCount() === TOTAL) return say('ok', '恭喜！全部課程都完成了', '你已經學會 Python 的基本功，也能用 pandas 讀取、整理、彙整 Excel 報表並存成新檔案。接下來最好的練習，就是挑一件工作上每個月都要重複做的報表，試著用 Python 自動完成它。');
  const lessonDone = si + 1 === L[li].steps.length;
  say('ok', lessonDone ? `第 ${li + 1} 課完成！` : '答對了！', lessonDone && nx ? `接下來是第 ${nx[0] + 1} 課「${L[nx[0]].title}」。` : nx ? '做得好，繼續下一步。' : `這是最後一步了。還有 ${TOTAL - doneCount()} 步沒完成，點上方的課程或步驟編號就能回去做。`,
    nx ? `<button class="next" type="button" data-go="${nx.join('-')}">${lessonDone ? '前往下一課' : '下一步'} →</button>` : '');
});

const runExample = (code, stdin) => guard(async () => {
  clearErr(); fb.className = 'fb'; fb.innerHTML = '';
  const r = await run(code, { stdin });
  showOut(r, '（範例的執行結果）');
  if (r.err) say('info', '這個範例會出錯', explain(r.err).zh);
  if (window.matchMedia('(max-width: 860px)').matches) $('.out').scrollIntoView({ behavior: 'smooth', block: 'center' });
});

document.addEventListener('click', e => {
  const t = e.target.closest('button'); if (!t) return;
  const fig = t.closest('.exw');
  if (t.dataset.l !== undefined) go(+t.dataset.l, 0);
  else if (t.dataset.s !== undefined) go(S.cur[0], +t.dataset.s);
  else if (t.dataset.go) { const [a, b] = t.dataset.go.split('-').map(Number); go(a, b); }
  else if (t.hasAttribute('data-run')) runExample(fig.querySelector('pre.ex').textContent, fig.dataset.stdin ? JSON.parse(fig.dataset.stdin) : []);
  else if (t.hasAttribute('data-ex')) {
    setCode(fig.querySelector('pre.ex').textContent + '\n');
    if (fig.dataset.stdin) { inEl.value = JSON.parse(fig.dataset.stdin).join('\n'); S.inputs[key()] = inEl.value; }
    onEdit(); (cm || ta).focus();
    if (window.matchMedia('(max-width: 860px)').matches) $('.ed').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  else if (t.dataset.opt !== undefined) {
    const q = step().quiz, i = +t.dataset.opt, why = t.closest('.quiz').querySelector('.qwhy');
    why.hidden = false;
    if (i === q.ans) {
      t.closest('.opts').querySelectorAll('.opt').forEach(b => { b.disabled = true; });
      t.classList.add('right'); why.className = 'qwhy right'; why.textContent = '答對了！' + q.why;
    } else { t.classList.add('wrong'); why.className = 'qwhy wrong'; why.textContent = '不是這個喔，再想想看。'; }
  }
  else if (t.id === 'hintBtn') showHint();
  else if (t.id === 'reset') { setCode(step().starter); inEl.value = (step().stdin || []).join('\n'); S.inputs[key()] = inEl.value; onEdit(); fb.className = 'fb'; }
  else if (t.id === 'run') runIt();
});
$('#upfile').addEventListener('change', e => { addUploads([...e.target.files]); e.target.value = ''; });

load();
if (!L[S.cur[0]] || !L[S.cur[0]].steps[S.cur[1]]) S.cur = [0, 0];
mkEditor(); render(); boot();
}
