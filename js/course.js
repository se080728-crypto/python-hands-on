// 課程內容共用的工具。每個 lessons/*.js 用 PY.L.push({...}) 加入一堂課。
window.PY = (() => {
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  // 範例程式：可以直接執行，或放進編輯器修改。notes 是逐行說明 [[程式片段, 說明], ...]
  const ex = (code, o = {}) => {
    const st = o.stdin ? ` data-stdin="${esc(JSON.stringify(o.stdin))}"` : '';
    const notes = o.notes ? `<ol class="walk">${o.notes.map(([c, t]) => `<li><code>${esc(c)}</code><span>${t}</span></li>`).join('')}</ol>` : '';
    const out = o.out ? `<div class="exo"><span>執行結果</span><pre${/pandas/.test(code) ? ' class="wide"' : ''}>${esc(o.out)}</pre></div>` : '';
    return `<figure class="exw"${st}><div class="exh"><span>${o.label || '範例'}</span><span class="exb"><button type="button" data-run>執行範例</button><button type="button" data-ex>放進編輯器</button></span></div><pre class="ex">${esc(code)}</pre>${out}</figure>${notes}`;
  };
  const pit = items => `<div class="pit"><h4>新手常犯的錯</h4><ul>${items.map(x => `<li>${x}</li>`).join('')}</ul></div>`;
  const tip = (html, title = '小提醒') => `<div class="tip"><h4>${title}</h4><p>${html}</p></div>`;
  const terms = list => `<div class="terms"><h4>名詞小卡</h4><dl>${list.map(([t, d]) => `<dt>${t}</dt><dd>${d}</dd>`).join('')}</dl></div>`;
  // 表格：第一列是標題。用來畫「變數追蹤表」或對照表
  const table = (head, rows, cls = '') => `<div class="scroll"><table class="tbl ${cls}"><thead><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;

  // ---- 自動檢查用 ----
  const lines = r => r.out.map(x => x.trim()).filter(x => x !== '');
  const has = (r, s) => lines(r).includes(s);
  const norm = s => s.replace(/\s+/g, '').replace(/：/g, ':').replace(/！/g, '!').replace(/，/g, ',').replace(/？/g, '?').replace(/（/g, '(').replace(/）/g, ')');
  const show = a => a.length ? a.join('、') : '（什麼都沒有）';

  // 比較印出的每一行。exp 是應該印出的行；ctx 會加在訊息前面，說明是哪一種測試情況
  function same(r, exp, ctx = '') {
    const got = lines(r);
    const n = Math.max(got.length, exp.length);
    for (let i = 0; i < n; i++) {
      const g = got[i], e = exp[i];
      if (g === e) continue;
      if (e === undefined) return exp.length ? `${ctx}印出的東西太多了：應該只有 ${exp.length} 行，但第 ${i + 1} 行多了「${g}」。` : `${ctx}應該什麼都不印，但你的程式印出「${show(got)}」。`;
      if (g === undefined) return `${ctx}少印了東西：第 ${i + 1} 行應該是「${e}」，但你的程式只印了 ${got.length} 行${got.length ? `（${show(got)}）` : ''}。`;
      if (norm(g) === norm(e)) return `${ctx}第 ${i + 1} 行的內容對了，但空格或標點符號不一樣：應該是「${e}」，你的是「${g}」。`;
      return `${ctx}第 ${i + 1} 行應該是「${e}」，但你的程式印出「${g}」。`;
    }
    return true;
  }

  const lastErr = r => (r.err || '').trim().split('\n').pop();

  // 把變數 name 的固定值換成 val 再執行，測試程式是不是真的用了變數
  async function cases(code, h, name, list) {
    for (const [v, exp] of list) {
      const r = await h.runWith(code, name, v);
      if (!r) return `請保留「${name} = …」這一行，系統會換不同的值來測試你的程式。`;
      if (r.timeout) return `把 ${name} 換成 ${v} 測試時，程式跑太久被停止了，可能是無限迴圈。`;
      if (r.err) return `把 ${name} 換成 ${v} 測試時，程式出錯了：${lastErr(r)}`;
      const ok = same(r, exp, `當 ${name} = ${v} 時，`);
      if (ok !== true) return ok;
    }
    return true;
  }

  // 用不同的輸入資料執行程式，比對印出的結果
  async function io(code, h, list) {
    for (const [inp, exp] of list) {
      const r = await h.run(code, { stdin: inp });
      const say = inp.length ? `輸入「${inp.join('、')}」` : '不輸入任何東西';
      if (r.timeout) return `${say}測試時，程式跑太久被停止了，可能是無限迴圈。`;
      if (r.err) {
        if (/EOFError/.test(r.err)) return `${say}測試時，你的程式呼叫 input() 的次數比題目需要的多。`;
        return `${say}測試時，程式出錯了：${lastErr(r)}`;
      }
      const ok = same(r, exp, `${say}時，`);
      if (ok !== true) return ok;
    }
    return true;
  }

  // 在程式最後多加幾行再執行（例如呼叫學生寫的函式）
  async function after(code, h, extra, exp, ctx) {
    const r = await h.run(code + '\n' + extra);
    if (r.timeout) return `${ctx}時，程式跑太久被停止了。`;
    if (r.err) return `${ctx}時，程式出錯了：${lastErr(r)}`;
    const got = lines(r).slice(-exp.length);
    return same({ out: got }, exp, `${ctx}時，`);
  }

  const near = (a, b) => typeof a === 'number' && typeof b === 'number' && Math.abs(a - b) < 1e-9;
  const uses = (code, re) => re.test(code.replace(/#.*$/gm, '')); // 忽略註解
  // pandas 表格（DataFrame）傳回來的樣子是 {__frame__, columns, rows}；col 拿出其中一欄
  const isFrame = v => !!(v && v.__frame__);
  const col = (v, name) => isFrame(v) && v.columns.includes(name) ? v.rows.map(r => r[v.columns.indexOf(name)]) : null;
  // 產生資料檔的 setup 程式。files({檔名: 文字內容})；xlsx({檔名: {columns: [...], rows: [[...]]}})
  const files = obj => `import os, json
for _n, _t in json.loads(${JSON.stringify(JSON.stringify(obj))}).items():
    if os.path.dirname(_n): os.makedirs(os.path.dirname(_n), exist_ok=True)
    with open(_n, 'w', encoding='utf-8') as _f: _f.write(_t)
`;
  const xlsx = obj => `import os, json, pandas as pd
for _n, _d in json.loads(${JSON.stringify(JSON.stringify(obj))}).items():
    if os.path.dirname(_n): os.makedirs(os.path.dirname(_n), exist_ok=True)
    pd.DataFrame(_d['rows'], columns=_d['columns']).to_excel(_n, index=False)
`;
  // 在背景換一組資料檔（setup）再執行一次，確認程式不是把答案寫死
  async function alt(code, h, setup, exp, ctx = '換一組資料測試時，') {
    const r = await h.run(code, { setup });
    if (r.timeout) return `${ctx}程式跑太久被停止了。`;
    if (r.err) return `${ctx}程式出錯了：${lastErr(r)}`;
    return same(r, exp, ctx);
  }

  return { L: [], esc, ex, pit, tip, terms, table, lines, has, same, cases, io, after, near, uses, show, lastErr, isFrame, col, alt, files, xlsx };
})();
