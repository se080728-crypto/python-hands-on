{
const { ex, pit, tip, terms, table, same, lines, uses, alt, xlsx, isFrame, col } = PY;

const COLS = ['日期', '分店', '商品', '單價', '數量'];
const ROWS = [
  ['2026-11-02', '台北店', '咖啡豆', 450, 2],
  ['2026-11-02', '台中店', '濾掛包', 150, 5],
  ['2026-11-03', '台北店', '馬克杯', 380, 1],
  ['2026-11-03', '高雄店', '咖啡豆', 450, 3],
  ['2026-11-04', '台中店', '咖啡豆', 450, 1],
  ['2026-11-04', '台北店', '濾掛包', 150, 4],
  ['2026-11-05', '高雄店', '馬克杯', 380, 2],
  ['2026-11-05', '台北店', '咖啡豆', 450, 1],
  ['2026-11-06', '台中店', '手沖壺', 1200, 1],
  ['2026-11-06', '高雄店', '濾掛包', 150, 6]
];
const SALES = xlsx({ '銷售.xlsx': { columns: COLS, rows: ROWS } });
const SALES_ALT = xlsx({ '銷售.xlsx': { columns: COLS, rows: [['2026-12-01', '台北店', '咖啡豆', 100, 3], ['2026-12-01', '高雄店', '馬克杯', 200, 1], ['2026-12-02', '台北店', '濾掛包', 150, 2]] } });
const sheet = table(COLS, ROWS.slice(0, 4).map(r => r.map(String)).concat([['…', '…', '…', '…', '…']]));
const listEq = (a, b) => JSON.stringify(a) === JSON.stringify(b);

PY.L.push({ id: 'pandas', title: 'pandas：用程式操作 Excel 表格', short: 'pandas', steps: [

{ id: 'read', title: '認識 pandas，讀取 Excel 檔', setup: SALES,
  body: `
<p>上一課我們用 csv 模組一行一行處理資料，每次都要自己跳過標題、記住第幾欄是什麼、把文字轉成數字。<b>pandas</b> 是 Python 最有名的資料分析工具，它把整張表格當成一個整體來處理，用起來很像<b>在程式裡操作 Excel</b>。</p>
<p>這一步的資料夾裡有一個 Excel 檔 <code>銷售.xlsx</code>，內容是一家咖啡用品店的銷售紀錄：</p>
${sheet}
${tip('pandas 比較大，<b>第一次</b>執行用到 pandas 的程式時，需要先下載約 15 MB，可能要等 10～30 秒。之後就很快了。', '第一次會比較慢')}
${ex('import pandas as pd\ndf = pd.read_excel("銷售.xlsx")\nprint(df)', { out: "         日期    分店    商品  單價  數量\n0  2026-11-02  台北店  咖啡豆   450     2\n1  2026-11-02  台中店  濾掛包   150     5\n2  2026-11-03  台北店  馬克杯   380     1\n3  2026-11-03  高雄店  咖啡豆   450     3\n4  2026-11-04  台中店  咖啡豆   450     1\n5  2026-11-04  台北店  濾掛包   150     4\n6  2026-11-05  高雄店  馬克杯   380     2\n7  2026-11-05  台北店  咖啡豆   450     1\n8  2026-11-06  台中店  手沖壺  1200     1\n9  2026-11-06  高雄店  濾掛包   150     6", notes: [
  ['import pandas as pd', '匯入 pandas，並幫它取一個簡短的小名 pd。這是大家都這樣寫的習慣，之後用 pd. 就能呼叫 pandas 的功能。'],
  ['pd.read_excel("銷售.xlsx")', '讀取 Excel 檔，第一列自動當成欄位名稱，數字也會自動變成數字，不用再自己 int()。'],
  ['df = …', '讀進來的表格叫做 <b>DataFrame</b>（資料框），習慣用 df 當變數名稱。一個 DataFrame 就像 Excel 的<b>一張工作表</b>。'],
  ['最左邊的 0、1、2…', '這是 pandas 自動加上的<b>索引</b>（列的編號），不是資料的一部分。']
] })}
<h3>先看看表格長什麼樣子</h3>
<p>拿到一份新資料，第一件事是先看看它的大小和欄位：</p>
${ex('import pandas as pd\ndf = pd.read_excel("銷售.xlsx")\nprint(df.head(3))\nprint(df.shape)\nprint(len(df))\nprint(list(df.columns))', { out: "         日期    分店    商品  單價  數量\n0  2026-11-02  台北店  咖啡豆   450     2\n1  2026-11-02  台中店  濾掛包   150     5\n2  2026-11-03  台北店  馬克杯   380     1\n(10, 5)\n10\n['日期', '分店', '商品', '單價', '數量']", notes: [
  ['df.head(3)', '只看前 3 列。資料很多的時候，用 head() 先看看開頭就好。不寫數字的話是前 5 列。'],
  ['df.shape', '表格的大小：(幾列, 幾欄)。'],
  ['len(df)', '有幾列資料（不含標題）。'],
  ['list(df.columns)', '所有的欄位名稱。']
] })}
${table(['Excel', 'pandas'], [
  ['一張工作表', 'DataFrame（df）'],
  ['欄（A、B、C…）', '欄位（column），用名稱叫它，例如 "分店"'],
  ['列（1、2、3…）', '列（row），左邊有索引 0、1、2…'],
  ['開啟檔案', '<code>pd.read_excel("檔名.xlsx")</code>'],
  ['開啟 CSV', '<code>pd.read_csv("檔名.csv")</code>']
])}
${pit(['忘了 <code>import pandas as pd</code>，會出現 NameError: name \'pd\' is not defined。', 'read_excel 的 r、e 是小寫，中間是底線：<code>read_excel</code>。', '檔名要包含副檔名 <code>.xlsx</code>。'])}
${terms([['pandas', 'Python 處理表格資料的工具，可以讀寫 Excel 和 CSV。'], ['DataFrame', 'pandas 的表格，像一張 Excel 工作表。'], ['欄位（column）', '表格的一欄，用欄位名稱來指定。']])}`,
  quiz: { q: '<code>df.shape</code> 的結果是 <code>(10, 5)</code>，代表什麼？', opts: ['10 欄、5 列', '10 列、5 欄', '總共 15 個資料'], ans: 1,
    why: 'shape 是 (列數, 欄數)，所以是 10 列資料、5 個欄位。' },
  task: '讀取 <code>銷售.xlsx</code>，印出兩行：<b>「共 10 筆」</b>（用 len 算出有幾列）和<b>所有欄位名稱的串列</b>（用 <code>list(df.columns)</code>）。系統會換一份資料測試。',
  starter: 'import pandas as pd\n\n# 讀取 銷售.xlsx\n\n# 印出「共 ? 筆」和欄位名稱\n\n',
  hints: ['讀檔：<code>df = pd.read_excel("銷售.xlsx")</code>。', '<code>print(f"共 {len(df)} 筆")</code>', '<code>print(list(df.columns))</code>'],
  sol: 'import pandas as pd\n\ndf = pd.read_excel("銷售.xlsx")\nprint(f"共 {len(df)} 筆")\nprint(list(df.columns))\n',
  check: async (r, h) => {
    const ok = same(r, ['共 10 筆', "['日期', '分店', '商品', '單價', '數量']"]);
    if (ok !== true) return ok;
    return alt(r.code, h, SALES_ALT, ['共 3 筆', "['日期', '分店', '商品', '單價', '數量']"]);
  }
},

{ id: 'column', title: '取出欄位，一次算整欄', setup: SALES,
  body: `
<p>在 Excel 裡，要算一整欄的總和會寫 <code>=SUM(E2:E11)</code>。在 pandas 裡，先用<b>欄位名稱</b>拿出那一欄，再呼叫計算的方法：</p>
${ex('import pandas as pd\ndf = pd.read_excel("銷售.xlsx")\nqty = df["數量"]\nprint(qty)\nprint(qty.sum())\nprint(df["單價"].mean())\nprint(df["單價"].max())', { out: "0    2\n1    5\n2    1\n3    3\n4    1\n5    4\n6    2\n7    1\n8    1\n9    6\nName: 數量, dtype: int64\n26\n421.0\n1200", notes: [
  ['df["數量"]', '用中括號加上欄位名稱，就能拿出那一欄，寫法和字典查資料一樣。拿出來的一欄叫做 <b>Series</b>。'],
  ['print(qty)', '印出一欄時，左邊是索引，最下面的 <code>Name</code> 是欄位名稱，<code>dtype: int64</code> 表示這一欄是整數。'],
  ['qty.sum()', '整欄加總，不用寫迴圈。'],
  ['df["單價"].mean()', '平均值。'],
  ['df["單價"].max()', '最大值。']
] })}
${table(['Excel 函數', 'pandas 寫法'], [
  ['SUM', '<code>df["欄"].sum()</code>'],
  ['AVERAGE', '<code>df["欄"].mean()</code>'],
  ['MAX／MIN', '<code>df["欄"].max()</code>／<code>.min()</code>'],
  ['COUNT', '<code>df["欄"].count()</code>'],
  ['不重複的值', '<code>df["欄"].unique()</code>'],
  ['每個值出現幾次', '<code>df["欄"].value_counts()</code>']
])}
<h3>一次取出好幾欄</h3>
${ex('import pandas as pd\ndf = pd.read_excel("銷售.xlsx")\nprint(df[["分店", "數量"]])', { out: "     分店  數量\n0  台北店     2\n1  台中店     5\n2  台北店     1\n3  高雄店     3\n4  台中店     1\n5  台北店     4\n6  高雄店     2\n7  台北店     1\n8  台中店     1\n9  高雄店     6", notes: [
  ['df[["分店", "數量"]]', '注意是<b>兩層中括號</b>：外面那層是「從 df 拿資料」，裡面那層是「欄位名稱的串列」。結果還是一張表格（DataFrame）。']
] })}
${pit(['欄位名稱要完全一樣，多一個空白也不行，否則會出現 KeyError。不確定的時候先 <code>print(df.columns)</code>。', '取好幾欄時只寫一層中括號：<code>df["分店", "數量"]</code> 會出錯，要寫 <code>df[["分店", "數量"]]</code>。'])}
${terms([['Series', 'pandas 的「一欄」資料，有索引和值。'], ['dtype', '資料的型別，例如 int64（整數）、float64（小數）、object（通常是文字）。']])}`,
  quiz: { q: '想看「商品」這一欄每種商品各出現幾次，要寫哪一個？', opts: ['df["商品"].sum()', 'df["商品"].value_counts()', 'df["商品"].max()'], ans: 1,
    why: 'value_counts() 會計算每個值出現的次數，就像第 9 課用字典計數做的事。' },
  task: '讀取 <code>銷售.xlsx</code>，印出兩行：<b>「總數量：26」</b>（數量欄的總和）和<b>「平均單價：421.0」</b>（單價欄的平均）。系統會換一份資料測試。',
  starter: 'import pandas as pd\ndf = pd.read_excel("銷售.xlsx")\n\n# 印出總數量和平均單價\n\n',
  hints: ['總數量：<code>df["數量"].sum()</code>。', '平均單價：<code>df["單價"].mean()</code>。', '<code>print(f"總數量：{df[\'數量\'].sum()}")</code>，或先存進變數再印，比較好讀。'],
  sol: 'import pandas as pd\ndf = pd.read_excel("銷售.xlsx")\n\ntotal_qty = df["數量"].sum()\navg_price = df["單價"].mean()\nprint(f"總數量：{total_qty}")\nprint(f"平均單價：{avg_price}")\n',
  check: async (r, h) => {
    const ok = same(r, ['總數量：26', '平均單價：421.0']);
    if (ok !== true) return ok;
    return alt(r.code, h, SALES_ALT, ['總數量：6', '平均單價：150.0']);
  }
},

{ id: 'newcol', title: '新增計算欄位、排序', setup: SALES,
  body: `
<p>在 Excel 裡，要算每一列的金額，會在新的一欄寫 <code>=D2*E2</code>，再往下拉到最後一列。pandas 只要一行，<b>整欄一起算</b>：</p>
${ex('import pandas as pd\ndf = pd.read_excel("銷售.xlsx")\ndf["金額"] = df["單價"] * df["數量"]\nprint(df)', { out: "         日期    分店    商品  單價  數量  金額\n0  2026-11-02  台北店  咖啡豆   450     2   900\n1  2026-11-02  台中店  濾掛包   150     5   750\n2  2026-11-03  台北店  馬克杯   380     1   380\n3  2026-11-03  高雄店  咖啡豆   450     3  1350\n4  2026-11-04  台中店  咖啡豆   450     1   450\n5  2026-11-04  台北店  濾掛包   150     4   600\n6  2026-11-05  高雄店  馬克杯   380     2   760\n7  2026-11-05  台北店  咖啡豆   450     1   450\n8  2026-11-06  台中店  手沖壺  1200     1  1200\n9  2026-11-06  高雄店  濾掛包   150     6   900", notes: [
  ['df["單價"] * df["數量"]', '兩欄相乘：每一列的單價乘上同一列的數量，一次算完所有列。'],
  ['df["金額"] = …', '把結果存進一個新的欄位「金額」。欄位已經存在的話就會被覆蓋，和字典一樣。']
] })}
<h3>排序：找出金額最高的幾筆</h3>
${ex('import pandas as pd\ndf = pd.read_excel("銷售.xlsx")\ndf["金額"] = df["單價"] * df["數量"]\ntop = df.sort_values("金額", ascending=False)\nprint(top.head(3))', { out: "         日期    分店    商品  單價  數量  金額\n3  2026-11-03  高雄店  咖啡豆   450     3  1350\n8  2026-11-06  台中店  手沖壺  1200     1  1200\n0  2026-11-02  台北店  咖啡豆   450     2   900", notes: [
  ['df.sort_values("金額", …)', '依照「金額」欄排序，產生一張<b>新的</b>表格，原本的 df 順序不會變。'],
  ['ascending=False', 'ascending 是「由小到大」。設成 False 就變成由大到小。'],
  ['top.head(3)', '排序後的前 3 列，就是金額最高的 3 筆。']
] })}
<p>注意排序後索引還是跟著原本那一列，所以左邊的編號會變成亂的，這是正常的。</p>
${table(['想做的事', '寫法'], [
  ['兩欄相加、相減、相乘、相除', '<code>df["A"] + df["B"]</code>、<code>-</code>、<code>*</code>、<code>/</code>'],
  ['整欄乘上一個數字', '<code>df["金額"] * 1.05</code>'],
  ['由小到大排序', '<code>df.sort_values("欄")</code>'],
  ['由大到小排序', '<code>df.sort_values("欄", ascending=False)</code>']
])}
${pit(['以為 sort_values 會直接改變 df。它會產生新的表格，要存進變數：<code>top = df.sort_values(…)</code>。', 'ascending 的 F 要大寫：<code>False</code>。'])}`,
  quiz: { q: '執行 <code>df.sort_values("金額")</code> 之後，<code>df</code> 本身的順序會改變嗎？', opts: ['會，df 被排好了', '不會，排序結果是一張新的表格', '會出錯'], ans: 1,
    why: 'sort_values 會回傳一張新的表格。要保留結果，必須存進變數。' },
  task: '讀取 <code>銷售.xlsx</code>，新增一欄 <b>「金額」</b>（單價 × 數量）。再依金額<b>由大到小</b>排序，把<b>前 3 筆</b>存進變數 <code>top3</code>，然後 <code>print(top3)</code>。',
  starter: 'import pandas as pd\ndf = pd.read_excel("銷售.xlsx")\n\n# 1. 新增「金額」欄\n\n# 2. 排序後取前 3 筆，存進 top3\n\nprint(top3)\n',
  hints: ['<code>df["金額"] = df["單價"] * df["數量"]</code>', '<code>top3 = df.sort_values("金額", ascending=False).head(3)</code>，排序和取前 3 筆可以接著寫。'],
  sol: 'import pandas as pd\ndf = pd.read_excel("銷售.xlsx")\n\ndf["金額"] = df["單價"] * df["數量"]\ntop3 = df.sort_values("金額", ascending=False).head(3)\nprint(top3)\n',
  check: r => {
    const m = col(r.vars.df, '金額');
    if (!m) return 'df 裡還沒有「金額」欄。寫法是 df["金額"] = df["單價"] * df["數量"]。';
    if (!listEq(m, [900, 750, 380, 1350, 450, 600, 760, 450, 1200, 900])) return '「金額」欄的數字不對，應該是單價乘以數量。';
    if (!isFrame(r.vars.top3)) return '請把結果存進變數 top3，它應該是一張表格。';
    const t = col(r.vars.top3, '金額');
    if (!t || !listEq(t, [1350, 1200, 900])) return `top3 應該是金額最高的 3 筆（1350、1200、900），你的是 ${t ? t.join('、') : '（沒有金額欄）'}。檢查有沒有 ascending=False 和 head(3)。`;
    return true;
  }
},

{ id: 'filter', title: '篩選：只留下符合條件的資料', setup: SALES,
  body: `
<p>Excel 的「篩選」功能，在 pandas 裡是這樣寫的：</p>
${ex('import pandas as pd\ndf = pd.read_excel("銷售.xlsx")\ndf["金額"] = df["單價"] * df["數量"]\nmask = df["分店"] == "台北店"\nprint(mask.head(4))\ntaipei = df[mask]\nprint(taipei)', { out: "0     True\n1    False\n2     True\n3    False\nName: 分店, dtype: bool\n         日期    分店    商品  單價  數量  金額\n0  2026-11-02  台北店  咖啡豆   450     2   900\n2  2026-11-03  台北店  馬克杯   380     1   380\n5  2026-11-04  台北店  濾掛包   150     4   600\n7  2026-11-05  台北店  咖啡豆   450     1   450", notes: [
  ['df["分店"] == "台北店"', '拿整欄去比較，會得到一欄 True／False：是台北店的列是 True，不是的列是 False。'],
  ['df[mask]', '把 True／False 放進中括號，就會<b>只留下 True 的那幾列</b>。這就是篩選。']
] })}
<p>平常會把兩步寫在一起：<code>df[df["分店"] == "台北店"]</code>。看起來有點繞，可以唸成「<b>從 df 裡，拿出『分店是台北店』的列</b>」。</p>
<h3>多個條件</h3>
${ex('import pandas as pd\ndf = pd.read_excel("銷售.xlsx")\ndf["金額"] = df["單價"] * df["數量"]\nbig = df[(df["分店"] == "台北店") & (df["金額"] >= 500)]\nprint(big)\ngoods = df[df["商品"].isin(["手沖壺", "馬克杯"])]\nprint(goods)', { out: "         日期    分店    商品  單價  數量  金額\n0  2026-11-02  台北店  咖啡豆   450     2   900\n5  2026-11-04  台北店  濾掛包   150     4   600\n         日期    分店    商品  單價  數量  金額\n2  2026-11-03  台北店  馬克杯   380     1   380\n6  2026-11-05  高雄店  馬克杯   380     2   760\n8  2026-11-06  台中店  手沖壺  1200     1  1200", notes: [
  ['&', '「而且」：兩個條件都要成立。pandas 裡<b>不能用 and</b>，要用 &。'],
  ['( ) & ( )', '每個條件都要用<b>括號</b>包起來，不然會出錯。'],
  ['|', '「或者」：任一個條件成立就好（鍵盤 Enter 上方的直線）。'],
  ['.isin([…])', '值是串列裡的其中一個，就是 True。適合一次篩選好幾個品項。']
] })}
${table(['條件', '寫法'], [
  ['等於', '<code>df["分店"] == "台北店"</code>'],
  ['不等於', '<code>df["分店"] != "台北店"</code>'],
  ['大於等於', '<code>df["金額"] >= 500</code>'],
  ['而且', '<code>(條件1) & (條件2)</code>'],
  ['或者', '<code>(條件1) | (條件2)</code>'],
  ['是其中之一', '<code>df["商品"].isin(["A", "B"])</code>'],
  ['包含某些字', '<code>df["商品"].str.contains("咖啡")</code>']
])}
${pit(['用 and、or 連接條件，會出現「truth value of a Series is ambiguous」錯誤，要改用 &、|。', '多個條件沒加括號：<code>df["分店"] == "台北店" & df["金額"] >= 500</code> 會出錯。', '比較是否相等要用兩個等號 ==。'])}`,
  quiz: { q: '想找出「台中店」<b>或</b>「高雄店」的資料，哪一個寫法正確？', opts: ['df[df["分店"] == "台中店" or "高雄店"]', 'df[(df["分店"] == "台中店") | (df["分店"] == "高雄店")]', 'df[df["分店"] == ("台中店", "高雄店")]'], ans: 1,
    why: '「或者」要用 |，每個條件加括號。也可以寫成 df[df["分店"].isin(["台中店", "高雄店"])]。' },
  task: '新增「金額」欄後，篩選出<b>高雄店</b>而且<b>金額大於等於 800</b> 的資料，存進變數 <code>result</code> 並印出來。最後再印一行<b>「共 2 筆，合計 2250 元」</b>（筆數用 len，合計用金額欄的 sum）。',
  starter: 'import pandas as pd\ndf = pd.read_excel("銷售.xlsx")\ndf["金額"] = df["單價"] * df["數量"]\n\n# 篩選高雄店、金額 >= 800\n\nprint(result)\n',
  hints: ['兩個條件：<code>(df["分店"] == "高雄店")</code> 和 <code>(df["金額"] >= 800)</code>，中間用 &。', '<code>result = df[(df["分店"] == "高雄店") & (df["金額"] >= 800)]</code>', '最後一行：<code>print(f"共 {len(result)} 筆，合計 {result[\'金額\'].sum()} 元")</code>。f-string 裡面要用單引號，避免和外面的雙引號衝突。'],
  sol: 'import pandas as pd\ndf = pd.read_excel("銷售.xlsx")\ndf["金額"] = df["單價"] * df["數量"]\n\nresult = df[(df["分店"] == "高雄店") & (df["金額"] >= 800)]\nprint(result)\ntotal = result["金額"].sum()\nprint(f"共 {len(result)} 筆，合計 {total} 元")\n',
  check: r => {
    if (!isFrame(r.vars.result)) return '請把篩選結果存進變數 result。';
    const shops = col(r.vars.result, '分店'), m = col(r.vars.result, '金額');
    if (!shops || !m) return 'result 裡應該保留原本的欄位（包括分店和金額）。';
    if (shops.some(s => s !== '高雄店')) return 'result 裡有不是高雄店的資料，檢查分店的條件。';
    if (m.some(v => v < 800)) return 'result 裡有金額小於 800 的資料，檢查金額的條件，應該是 >= 800。';
    if (!listEq([...m].sort((a, b) => a - b), [900, 1350])) return `高雄店金額大於等於 800 的應該有 2 筆（1350、900），你的 result 有 ${m.length} 筆。`;
    const last = lines(r).slice(-1);
    return same({ out: last }, ['共 2 筆，合計 2250 元'], '最後一行');
  }
},

{ id: 'save', title: '存成新的 Excel 檔', setup: SALES,
  body: `
<p>處理好的表格，用 <code>to_excel</code> 就能存成 Excel 檔，在 Excel 裡直接打開。這是自動化報表的最後一步：</p>
${ex('import pandas as pd\ndf = pd.read_excel("銷售.xlsx")\ncoffee = df[df["商品"] == "咖啡豆"]\ncoffee.to_excel("咖啡豆.xlsx", index=False)\nprint("存好了，共", len(coffee), "筆")', { out: "存好了，共 4 筆", notes: [
  ['coffee.to_excel("咖啡豆.xlsx", …)', '把表格存成 Excel 檔。檔案已經存在的話會被覆蓋。'],
  ['index=False', '<b>不要</b>把左邊的索引（0、1、2…）存進去。沒寫的話，Excel 裡會多出一欄沒有標題的編號。']
] })}
<p>執行範例後，看看下方的「資料夾」：多了一個標示「程式產生」的 <code>咖啡豆.xlsx</code>。點檔名下載，用 Excel 打開看看。</p>
${table(['想做的事', '寫法'], [
  ['存成 Excel', '<code>df.to_excel("檔名.xlsx", index=False)</code>'],
  ['存成 CSV（Excel 打開不會亂碼）', '<code>df.to_csv("檔名.csv", index=False, encoding="utf-8-sig")</code>'],
  ['讀取 Excel 的某一個工作表', '<code>pd.read_excel("檔名.xlsx", sheet_name="工作表名稱")</code>'],
  ['標題不在第一列（例如第 3 列）', '<code>pd.read_excel("檔名.xlsx", header=2)</code>']
])}
${tip('read_excel 預設只讀<b>第一個工作表</b>。如果你要的資料在別的工作表，記得加上 sheet_name。')}
${pit(['忘了 <code>index=False</code>，Excel 裡多出一欄 0、1、2…', '在自己的電腦上執行時，如果 Excel 正打開著同一個檔案，to_excel 會因為檔案被鎖住而失敗，先把 Excel 關掉再執行。'])}`,
  quiz: { q: '<code>df.to_excel("a.xlsx")</code> 沒有寫 <code>index=False</code>，打開檔案會看到什麼？', opts: ['和 index=False 一模一樣', '最左邊多了一欄 0、1、2… 的編號', '檔案打不開'], ans: 1,
    why: '預設會把索引也存進去，變成最左邊多出來的一欄。' },
  task: '做一份<b>台北店的銷售明細</b>：讀取 <code>銷售.xlsx</code>，新增「金額」欄（單價 × 數量），只留下<b>台北店</b>的資料，依金額<b>由大到小</b>排序，存成 <code>台北店.xlsx</code>（不要索引）。最後印出「完成」。執行後可以下載檔案檢查。',
  starter: 'import pandas as pd\ndf = pd.read_excel("銷售.xlsx")\n\n# 1. 新增金額欄\n# 2. 篩選台北店\n# 3. 由大到小排序\n# 4. 存成 台北店.xlsx\n\nprint("完成")\n',
  hints: ['前面三步都學過了：<code>df["金額"] = …</code>、<code>taipei = df[df["分店"] == "台北店"]</code>、<code>taipei = taipei.sort_values("金額", ascending=False)</code>。', '存檔：<code>taipei.to_excel("台北店.xlsx", index=False)</code>。'],
  sol: 'import pandas as pd\ndf = pd.read_excel("銷售.xlsx")\n\ndf["金額"] = df["單價"] * df["數量"]\ntaipei = df[df["分店"] == "台北店"]\ntaipei = taipei.sort_values("金額", ascending=False)\ntaipei.to_excel("台北店.xlsx", index=False)\n\nprint("完成")\n',
  probe: 'pd.read_excel("台北店.xlsx")',
  check: r => {
    if (!r.probe || !r.probe.ok) return /NameError/.test((r.probe || {}).err || '') ? '請用 import pandas as pd 匯入 pandas。' : '找不到 台北店.xlsx，檢查檔名和 to_excel 那一行。';
    const f = r.probe.val;
    if (f.columns.some(c => /^Unnamed/.test(c))) return '檔案裡多了一欄沒有標題的索引。存檔時要加上 index=False。';
    const m = col(f, '金額'), shops = col(f, '分店');
    if (!m) return '台北店.xlsx 裡沒有「金額」欄。';
    if (!shops || shops.some(s => s !== '台北店')) return '台北店.xlsx 裡有其他分店的資料，記得先篩選。';
    if (!listEq(m, [900, 600, 450, 380])) return `金額應該由大到小排列（900、600、450、380），你的檔案裡是 ${m.join('、')}。`;
    return same(r, ['完成']);
  }
}

] });
}
