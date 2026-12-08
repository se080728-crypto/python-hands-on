{
const { ex, pit, tip, terms, table, same, uses, cases, alt, files } = PY;

const NAMES = files({ '名單.txt': '小明\n小美\n阿華\n' });
const SALES_ROWS = [
  '日期,分店,商品,數量,金額',
  '2026-11-02,台北店,咖啡豆,2,900',
  '2026-11-02,台中店,濾掛包,5,750',
  '2026-11-03,台北店,馬克杯,1,380',
  '2026-11-03,高雄店,咖啡豆,3,1350',
  '2026-11-04,台中店,咖啡豆,1,450',
  '2026-11-04,台北店,濾掛包,4,600',
  '2026-11-05,高雄店,馬克杯,2,760',
  '2026-11-05,台北店,咖啡豆,1,450'
];
const SALES = files({ '銷售.csv': SALES_ROWS.join('\n') + '\n' });
const SALES_ALT = files({ '銷售.csv': '日期,分店,商品,數量,金額\n2026-12-01,台北店,咖啡豆,1,100\n2026-12-01,高雄店,濾掛包,1,50\n2026-12-02,台北店,馬克杯,1,25\n' });
const FOLDER = files({
  '分店報表/台北店.csv': '日期,商品,金額\n2026-11-02,咖啡豆,900\n2026-11-03,馬克杯,380\n2026-11-04,濾掛包,600\n2026-11-05,咖啡豆,450\n',
  '分店報表/台中店.csv': '日期,商品,金額\n2026-11-02,濾掛包,750\n2026-11-04,咖啡豆,450\n',
  '分店報表/高雄店.csv': '日期,商品,金額\n2026-11-03,咖啡豆,1350\n2026-11-05,馬克杯,760\n'
});
const FOLDER_ALT = files({
  '分店報表/新竹店.csv': '日期,商品,金額\n2026-12-01,咖啡豆,300\n2026-12-02,濾掛包,200\n',
  '分店報表/台南店.csv': '日期,商品,金額\n2026-12-01,馬克杯,100\n'
});
const readFile = name => `open(${JSON.stringify(name)}, encoding='utf-8').read()`;
const fileLines = s => String(s).replace(/\r/g, '').split('\n').map(x => x.trim()).filter(x => x);

PY.L.push({ id: 'file', title: '讀寫檔案：讓程式處理真正的資料', short: '讀寫檔案', steps: [

{ id: 'read', title: '讀取文字檔', setup: NAMES,
  body: `
<p>到目前為止，程式用的資料都是我們直接寫在程式裡的。但工作上的資料都放在<b>檔案</b>裡：報表、名單、系統匯出的紀錄。這一課要學怎麼讓程式<b>讀取檔案</b>和<b>寫出檔案</b>。</p>
<p>請看編輯器下方多了一個<b>「資料夾」</b>區塊，裡面列出這一步可以使用的檔案。現在有一個 <code>名單.txt</code>，內容是三行名字。點檔名可以下載到你的電腦看看。</p>
${ex('with open("名單.txt", encoding="utf-8") as f:\n    for line in f:\n        name = line.strip()\n        print(f"{name} 你好")', { out: "小明 你好\n小美 你好\n阿華 你好", notes: [
  ['open("名單.txt", encoding="utf-8")', 'open：打開檔案。第一個是檔名；<code>encoding="utf-8"</code> 告訴 Python 這個檔案的文字編碼，有中文時一定要寫。'],
  ['with … as f:', '打開之後把檔案叫做 f。用 with 的好處是：縮排的程式跑完後，Python 會<b>自動把檔案關好</b>。'],
  ['for line in f:', '檔案可以用 for 迴圈一行一行讀，每一圈拿到一行文字。'],
  ['line.strip()', '每一行的最後都有一個看不到的「換行」符號，用 strip() 去掉。']
] })}
<h3>一次讀進全部內容</h3>
${ex('with open("名單.txt", encoding="utf-8") as f:\n    text = f.read()\nprint(text)\nprint(text.split())', { out: "小明\n小美\n阿華\n\n['小明', '小美', '阿華']", notes: [
  ['f.read()', '把整個檔案讀成一個字串，包含換行。'],
  ['text.split()', 'split() 不給參數時，會用空白和換行來切，剛好把每個名字分開。']
] })}
${table(['寫法', '適合'], [
  ['<code>for line in f:</code>', '一行一筆的資料，逐行處理'],
  ['<code>f.read()</code>', '整份內容一次拿到']
])}
${pit(['檔名打錯，或少了副檔名 <code>.txt</code>，會出現 FileNotFoundError（找不到檔案）。', '忘了 <code>encoding="utf-8"</code>，在某些電腦上讀中文會變成亂碼或出錯。', '忘了 strip()，印出來的每行後面會多一個空行。'])}
${terms([['檔案', '存在電腦裡的一份資料，有檔名和副檔名（.txt、.csv、.xlsx）。'], ['編碼（encoding）', '文字存成檔案的方式。現在最常用的是 utf-8。'], ['with', '打開檔案的寫法，縮排的部分結束後會自動關閉檔案。']])}`,
  quiz: { q: '為什麼讀檔案的每一行通常要先 <code>strip()</code>？', opts: ['因為讀進來的是數字', '因為每一行最後有一個換行符號', '因為不 strip 會讀不到檔案'], ans: 1,
    why: '每一行的結尾都有換行符號（\\n），strip() 會把它和前後空白一起去掉。' },
  task: '讀取 <code>名單.txt</code>，幫每個名字加上編號，印出「1. 小明」「2. 小美」「3. 阿華」，最後印出<b>「共 3 人」</b>。系統會換一份名單測試，所以不能把名字或人數寫死。',
  starter: 'count = 0\nwith open("名單.txt", encoding="utf-8") as f:\n    for line in f:\n        # 每讀一行，count 加 1，再印出「編號. 名字」\n        \n\nprint(f"共 {count} 人")\n',
  hints: ['迴圈裡先 <code>count += 1</code>，這樣 count 就是目前的編號。', '再 <code>print(f"{count}. {line.strip()}")</code>。'],
  sol: 'count = 0\nwith open("名單.txt", encoding="utf-8") as f:\n    for line in f:\n        count += 1\n        print(f"{count}. {line.strip()}")\n\nprint(f"共 {count} 人")\n',
  check: async (r, h) => {
    const ok = same(r, ['1. 小明', '2. 小美', '3. 阿華', '共 3 人']);
    if (ok !== true) return ok;
    return alt(r.code, h, files({ '名單.txt': '阿明\n阿芳\n' }), ['1. 阿明', '2. 阿芳', '共 2 人'], '換成另一份名單（阿明、阿芳）測試時，');
  }
},

{ id: 'write', title: '寫出檔案',
  body: `
<p>程式算好的結果，可以寫成檔案保存下來或傳給別人。寫檔案也是用 open，只是要多加一個 <code>"w"</code>（write，寫入）：</p>
${ex('items = ["咖啡豆", "濾紙", "馬克杯"]\nwith open("清單.txt", "w", encoding="utf-8") as f:\n    for item in items:\n        f.write(item + "\\n")\nprint("寫好了")', { out: "寫好了", notes: [
  ['open("清單.txt", "w", …)', '"w" 表示要寫入。檔案不存在會自動建立；<b>已經存在的話，舊內容會被整個清掉</b>。'],
  ['f.write(item + "\\n")', 'write 把文字寫進檔案。它<b>不會自動換行</b>，所以每一行後面要自己加上 "\\n"（換行符號）。']
] })}
<p>執行範例之後，看看下方的「資料夾」：會多出一個標示「程式產生」的 <code>清單.txt</code>，點一下就能下載。</p>
${table(['模式', '意思'], [
  ['<code>open(檔名, encoding="utf-8")</code>', '讀取（不寫模式時就是讀取）'],
  ['<code>open(檔名, "w", encoding="utf-8")</code>', '寫入：清掉舊內容，重新寫'],
  ['<code>open(檔名, "a", encoding="utf-8")</code>', '附加（append）：保留舊內容，接在最後面寫']
])}
${tip('在這個網站上，每次按「執行」都會從乾淨的資料夾重新開始，所以上一次產生的檔案不會留下來。在你自己的電腦上執行時，檔案就會真的存在資料夾裡。')}
${pit(['忘了加 <code>"\\n"</code>，所有內容會擠在同一行。', '用 "w" 打開一個重要的檔案，原本的內容會消失。要接在後面寫，請用 "a"。', 'write 只能寫文字，數字要先用 str() 或 f-string 轉成文字：<code>f.write(f"{score}\\n")</code>。'])}`,
  quiz: { q: '用 <code>open("a.txt", "w", encoding="utf-8")</code> 打開一個已經有內容的檔案，會發生什麼事？', opts: ['新內容接在舊內容後面', '舊內容被清掉，從頭開始寫', '出現錯誤，因為檔案已經存在'], ans: 1,
    why: '"w" 會清掉舊內容。如果要接在後面寫，要用 "a"。' },
  task: '把字典 <code>scores</code> 寫成一個檔案 <code>成績.txt</code>，每個人一行，格式是<b>「小明,85」</b>。寫完後印出「完成」。執行後可以在資料夾裡下載這個檔案看看。系統會換一份成績測試。',
  starter: 'scores = {"小明": 85, "小美": 92}\nwith open("成績.txt", "w", encoding="utf-8") as f:\n    # 每個人寫一行：名字,分數\n    \n\nprint("完成")\n',
  hints: ['用第 9 課的 <code>for name, score in scores.items():</code> 走過每個人。', '每一圈寫一行：<code>f.write(f"{name},{score}\\n")</code>。'],
  sol: 'scores = {"小明": 85, "小美": 92}\nwith open("成績.txt", "w", encoding="utf-8") as f:\n    for name, score in scores.items():\n        f.write(f"{name},{score}\\n")\n\nprint("完成")\n',
  probe: readFile('成績.txt'),
  check: async (r, h) => {
    if (!r.probe || !r.probe.ok) return '找不到 成績.txt。檔名要完全一樣，而且要用 "w" 模式打開。';
    const want = ['小明,85', '小美,92'], got = fileLines(r.probe.val);
    if (got.join('|') !== want.join('|')) return `成績.txt 的內容應該是兩行「小明,85」「小美,92」，你的檔案內容是「${got.join('／') || '（空的）'}」。記得每行後面加 "\\n"。`;
    const r2 = await h.runWith(r.code, 'scores', '{"甲": 1, "乙": 22}', { probe: readFile('成績.txt') });
    if (!r2) return '請保留「scores = …」這一行，系統會換不同的成績測試。';
    if (r2.err || !r2.probe || !r2.probe.ok) return '換一份成績測試時，程式出錯了。';
    if (fileLines(r2.probe.val).join('|') !== '甲,1|乙,22') return `換成 {"甲": 1, "乙": 22} 測試時，檔案內容應該是「甲,1／乙,22」，你的是「${fileLines(r2.probe.val).join('／')}」。`;
    return same(r, ['完成']);
  }
},

{ id: 'csv', title: '讀取 CSV 檔', setup: SALES,
  body: `
<p><b>CSV</b>（逗號分隔值）是最常見的資料交換格式。很多系統都能「匯出成 CSV」，Excel 也能「另存新檔」成 CSV。它其實就是純文字：<b>一行是一列，欄位之間用逗號隔開</b>，第一行通常是標題。</p>
<p>這一步的資料夾裡有 <code>銷售.csv</code>，在 Excel 裡打開會是這個樣子：</p>
${table(SALES_ROWS[0].split(','), SALES_ROWS.slice(1, 4).map(x => x.split(',')).concat([['…', '…', '…', '…', '…']]))}
<p>可以用上一課的 split(",") 自己切，不過 Python 內建了一個專門處理 CSV 的工具 <code>csv</code>，遇到欄位裡有引號、逗號等特殊情況也能正確處理：</p>
${ex('import csv\nwith open("銷售.csv", encoding="utf-8") as f:\n    rows = list(csv.reader(f))\nprint(rows[0])\nprint(rows[1])\nprint(len(rows) - 1, "筆資料")', { out: "['日期', '分店', '商品', '數量', '金額']\n['2026-11-02', '台北店', '咖啡豆', '2', '900']\n8 筆資料", notes: [
  ['import csv', '<b>import</b>（匯入）：把 Python 內建的 csv 工具箱拿出來用。這種工具箱叫做<b>模組</b>，import 之後才能使用。'],
  ['csv.reader(f)', '把檔案一行一行切好，每一行變成一個串列。'],
  ['list(…)', '把全部的行收集成一個大串列：rows[0] 是標題，rows[1] 開始是資料。'],
  ['len(rows) - 1', '扣掉標題那一行，就是資料的筆數。']
] })}
<h3>跳過標題，處理每一筆資料</h3>
${ex('import csv\nwith open("銷售.csv", encoding="utf-8") as f:\n    rows = list(csv.reader(f))\nfor row in rows[1:]:\n    print(row[1], int(row[4]))', { out: "台北店 900\n台中店 750\n台北店 380\n高雄店 1350\n台中店 450\n台北店 600\n高雄店 760\n台北店 450", notes: [
  ['rows[1:]', '用第 10 課的切片，從索引 1 拿到最後，也就是<b>跳過標題列</b>。'],
  ['row[1]、row[4]', '每一筆資料的第 2 欄是分店、第 5 欄是金額。金額是文字，要 int() 才能計算。']
] })}
${pit(['沒有跳過標題列，把「金額」這兩個字拿去 int()，會出現 ValueError。', '從 Excel 存出的 CSV，編碼可能是 big5 或 utf-8-sig；讀到亂碼時可以試試 <code>encoding="utf-8-sig"</code> 或 <code>encoding="big5"</code>。'])}
${terms([['CSV', '用逗號分隔欄位的純文字表格檔，Excel 可以直接開啟。'], ['模組（module）', '別人寫好的工具箱，用 import 拿出來使用。'], ['import', '匯入模組。']])}`,
  quiz: { q: '<code>rows</code> 的第一個元素是標題列，要跳過它、只處理資料，應該寫哪一個？', opts: ['for row in rows[0]:', 'for row in rows[1:]:', 'for row in rows[:1]:'], ans: 1,
    why: 'rows[1:] 是從索引 1 到最後，剛好跳過索引 0 的標題列。' },
  task: '讀取 <code>銷售.csv</code>，算出<b>所有資料的總金額</b>和<b>台北店的金額</b>，印出兩行：「總金額：5640」和「台北店：2330」。金額在每一列的第 5 欄（索引 4）。系統會換一份資料測試。',
  starter: 'import csv\nwith open("銷售.csv", encoding="utf-8") as f:\n    rows = list(csv.reader(f))\n\ntotal = 0\ntaipei = 0\n# 跳過標題，累加金額\n\nprint(f"總金額：{total}")\nprint(f"台北店：{taipei}")\n',
  hints: ['<code>for row in rows[1:]:</code>，先把金額轉成數字：<code>money = int(row[4])</code>。', '每一筆都 <code>total += money</code>。', '分店在 row[1]：<code>if row[1] == "台北店":</code> 才加到 taipei。'],
  sol: 'import csv\nwith open("銷售.csv", encoding="utf-8") as f:\n    rows = list(csv.reader(f))\n\ntotal = 0\ntaipei = 0\nfor row in rows[1:]:\n    money = int(row[4])\n    total += money\n    if row[1] == "台北店":\n        taipei += money\n\nprint(f"總金額：{total}")\nprint(f"台北店：{taipei}")\n',
  check: async (r, h) => {
    const ok = same(r, ['總金額：5640', '台北店：2330']);
    if (ok !== true) return ok;
    return alt(r.code, h, SALES_ALT, ['總金額：175', '台北店：125']);
  }
},

{ id: 'folder', title: '一次處理整個資料夾', setup: FOLDER,
  body: `
<p>這是 Python 比 Excel 方便很多的地方：如果每間分店各有一個檔案，Excel 要一個一個打開；Python 可以用迴圈<b>一次處理整個資料夾</b>，不管裡面有 3 個還是 300 個檔案，程式都一樣。</p>
<p>這一步的資料夾裡有一個子資料夾 <code>分店報表</code>，裡面有三間分店的 CSV。要找出資料夾裡的檔案，可以用內建的 <code>pathlib</code> 模組：</p>
${ex('from pathlib import Path\nfor path in sorted(Path("分店報表").glob("*.csv")):\n    print(path, path.name, path.stem)', { out: "分店報表/台中店.csv 台中店.csv 台中店\n分店報表/台北店.csv 台北店.csv 台北店\n分店報表/高雄店.csv 高雄店.csv 高雄店", notes: [
  ['from pathlib import Path', '從 pathlib 模組裡拿出 Path 這個工具。<code>from 模組 import 名稱</code> 是只拿出其中一樣的寫法。'],
  ['Path("分店報表")', '代表「分店報表」這個資料夾。'],
  ['.glob("*.csv")', '找出資料夾裡所有符合 *.csv 的檔案。<b>* 代表「任何文字」</b>，所以 *.csv 就是「所有 .csv 結尾的檔案」。'],
  ['sorted(…)', '依照檔名排序，讓每次的順序都一樣。'],
  ['path.name、path.stem', 'name 是完整檔名；stem 是去掉副檔名的部分，剛好就是分店名稱。']
] })}
<p>拿到的 path 可以直接交給 open() 打開：</p>
${ex('import csv\nfrom pathlib import Path\nfor path in sorted(Path("分店報表").glob("*.csv")):\n    with open(path, encoding="utf-8") as f:\n        rows = list(csv.reader(f))\n    print(path.stem, "有", len(rows) - 1, "筆")', { out: "台中店 有 2 筆\n台北店 有 4 筆\n高雄店 有 2 筆" })}
${table(['寫法', '找到的檔案'], [
  ['<code>glob("*.csv")</code>', '所有 CSV 檔'],
  ['<code>glob("*.xlsx")</code>', '所有 Excel 檔'],
  ['<code>glob("2026-*.csv")</code>', '檔名以 2026- 開頭的 CSV 檔']
])}
${pit(['資料夾名稱要包含在路徑裡：寫 <code>open("台北店.csv")</code> 會找不到，因為檔案在「分店報表」資料夾裡。直接用 glob 給你的 path 最保險。', '忘了 sorted()，在不同電腦上檔案的順序可能不一樣。'])}`,
  quiz: { q: '<code>Path("報表").glob("*.xlsx")</code> 會找到哪些檔案？', opts: ['報表資料夾裡所有的檔案', '報表資料夾裡所有 .xlsx 結尾的檔案', '只有名字叫 *.xlsx 的檔案'], ans: 1,
    why: '* 代表任何文字，*.xlsx 就是所有以 .xlsx 結尾的檔案。' },
  task: '算出「分店報表」資料夾裡<b>每間分店的總金額</b>（金額在第 3 欄，索引 2），照檔名順序印出「台中店：1200」這樣的格式，最後印出<b>「全部：5640」</b>。系統會換一個有不同分店的資料夾測試。',
  starter: 'import csv\nfrom pathlib import Path\n\nall_total = 0\nfor path in sorted(Path("分店報表").glob("*.csv")):\n    with open(path, encoding="utf-8") as f:\n        rows = list(csv.reader(f))\n    # 算出這間分店的總金額，印出來，並加進 all_total\n    \n\nprint(f"全部：{all_total}")\n',
  hints: ['在迴圈裡先設 <code>shop_total = 0</code>，再用 <code>for row in rows[1:]:</code> 累加 <code>int(row[2])</code>。', '分店名稱是 <code>path.stem</code>：<code>print(f"{path.stem}：{shop_total}")</code>。', '最後 <code>all_total += shop_total</code>。注意這些都要在第一層 for 迴圈裡面（縮排 4 格）。'],
  sol: 'import csv\nfrom pathlib import Path\n\nall_total = 0\nfor path in sorted(Path("分店報表").glob("*.csv")):\n    with open(path, encoding="utf-8") as f:\n        rows = list(csv.reader(f))\n    shop_total = 0\n    for row in rows[1:]:\n        shop_total += int(row[2])\n    print(f"{path.stem}：{shop_total}")\n    all_total += shop_total\n\nprint(f"全部：{all_total}")\n',
  check: async (r, h) => {
    const ok = same(r, ['台中店：1200', '台北店：2330', '高雄店：2110', '全部：5640']);
    if (ok !== true) return ok;
    return alt(r.code, h, FOLDER_ALT, ['台南店：100', '新竹店：500', '全部：600'], '換成另一個資料夾（台南店、新竹店）測試時，');
  }
},

{ id: 'summary', title: '綜合練習：讀檔、分類加總、寫出結果', setup: SALES,
  body: `
<p>把這一課和第 9 課串起來，完成一個完整的小流程：<b>讀進銷售資料 → 依分店加總 → 把結果寫成新的 CSV 檔</b>。寫出的 CSV 可以直接用 Excel 打開。</p>
${ex('total = {"台北店": 2330, "台中店": 1200}\nwith open("結果.csv", "w", encoding="utf-8") as f:\n    f.write("分店,金額\\n")\n    for shop, money in total.items():\n        f.write(f"{shop},{money}\\n")\nprint("寫好了")', { out: "寫好了", label: '把字典寫成 CSV', notes: [
  ['f.write("分店,金額\\n")', '先寫標題列。'],
  ['f.write(f"{shop},{money}\\n")', '每間分店一行，用逗號隔開欄位，最後換行。']
] })}
${tip('用 Excel 打開 Python 寫的中文 CSV，如果出現亂碼，把編碼改成 <code>encoding="utf-8-sig"</code> 再寫一次就好。這是 Excel 才有的小毛病，utf-8-sig 會在檔案開頭加一個記號，讓 Excel 知道這是 utf-8。', '用 Excel 打開出現亂碼？')}
<p>這個流程就是很多工作報表的骨架。下一課開始學 pandas，你會發現同樣的事情可以寫得更短，而且可以直接讀寫 .xlsx 檔。</p>`,
  task: '讀取 <code>銷售.csv</code>，用字典算出<b>每間分店的總金額</b>，寫成 <code>分店統計.csv</code>：第一行是標題「分店,金額」，接著每間分店一行（照第一次出現的順序），例如「台北店,2330」。最後印出「完成」。',
  starter: 'import csv\nwith open("銷售.csv", encoding="utf-8") as f:\n    rows = list(csv.reader(f))\n\ntotal = {}\n# 1. 依分店加總\n\n# 2. 寫出 分店統計.csv\n\nprint("完成")\n',
  hints: ['加總：<code>for row in rows[1:]:</code>，<code>total[row[1]] = total.get(row[1], 0) + int(row[4])</code>。', '寫檔：<code>with open("分店統計.csv", "w", encoding="utf-8") as f:</code>，先寫標題 <code>"分店,金額\\n"</code>。', '再用 <code>for shop, money in total.items():</code> 寫出每一行。'],
  sol: 'import csv\nwith open("銷售.csv", encoding="utf-8") as f:\n    rows = list(csv.reader(f))\n\ntotal = {}\nfor row in rows[1:]:\n    shop = row[1]\n    total[shop] = total.get(shop, 0) + int(row[4])\n\nwith open("分店統計.csv", "w", encoding="utf-8") as f:\n    f.write("分店,金額\\n")\n    for shop, money in total.items():\n        f.write(f"{shop},{money}\\n")\n\nprint("完成")\n',
  probe: readFile('分店統計.csv'),
  check: async (r, h) => {
    if (!r.probe || !r.probe.ok) return '找不到 分店統計.csv。檢查檔名是不是完全一樣，以及有沒有用 "w" 模式寫入。';
    const got = fileLines(String(r.probe.val).replace(/^\ufeff/, '')), want = ['分店,金額', '台北店,2330', '台中店,1200', '高雄店,2110'];
    if (got.join('|') !== want.join('|')) return `分店統計.csv 的內容應該是「${want.join('／')}」，你的是「${got.join('／') || '（空的）'}」。`;
    const r2 = await h.run(r.code, { setup: SALES_ALT, probe: readFile('分店統計.csv') });
    if (r2.err || !r2.probe || !r2.probe.ok) return '換一份銷售資料測試時，程式出錯了。';
    const g2 = fileLines(String(r2.probe.val).replace(/^\ufeff/, ''));
    if (g2.join('|') !== '分店,金額|台北店,125|高雄店,50') return `換一份銷售資料測試時，結果應該是「分店,金額／台北店,125／高雄店,50」，你的是「${g2.join('／')}」。請不要把分店名稱或金額寫死。`;
    return same(r, ['完成']);
  }
}

] });
}
