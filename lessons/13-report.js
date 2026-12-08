{
const { ex, pit, tip, terms, table, same, lines, uses, alt, xlsx, isFrame, col } = PY;

const COLS = ['日期', '分店', '商品', '單價', '數量', '金額'];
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
].map(r => r.concat(r[3] * r[4]));
const SALES = xlsx({ '銷售.xlsx': { columns: COLS, rows: ROWS } });
const INFO = { columns: ['商品', '類別', '成本'], rows: [['咖啡豆', '豆類', 280], ['濾掛包', '豆類', 80], ['馬克杯', '器具', 200], ['手沖壺', '器具', 700]] };
const SALES_INFO = xlsx({ '銷售.xlsx': { columns: COLS, rows: ROWS }, '商品資料.xlsx': INFO });
// 每間分店一個檔案，檔案裡沒有「分店」欄（分店名稱就是檔名）
const byShop = rows => {
  const o = {};
  for (const r of rows) {
    const k = `分店報表/${r[1]}.xlsx`;
    (o[k] = o[k] || { columns: ['日期', '商品', '單價', '數量', '金額'], rows: [] }).rows.push([r[0], r[2], r[3], r[4], r[5]]);
  }
  return o;
};
const FOLDER = xlsx(byShop(ROWS));
const FOLDER_ALT = xlsx(byShop([['2026-12-01', '新竹店', '咖啡豆', 450, 1, 450], ['2026-12-02', '新竹店', '濾掛包', 150, 2, 300], ['2026-12-01', '台南店', '馬克杯', 380, 1, 380]]));
const listEq = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const noPd = p => /NameError: name 'pd'/.test((p || {}).err || '');

PY.L.push({ id: 'report', title: '自動化報表：彙整、合併、一鍵產出', short: '自動報表', steps: [

{ id: 'groupby', title: 'groupby：分組加總（樞紐分析）', setup: SALES,
  body: `
<p>第 9 課我們用字典和迴圈，算出「每間分店的總金額」，寫了七、八行。pandas 的 <code>groupby</code>（分組）一行就能做到，這就是 Excel 樞紐分析表在做的事。這一課的 <code>銷售.xlsx</code> 已經有「金額」欄了。</p>
${ex('import pandas as pd\ndf = pd.read_excel("銷售.xlsx")\nshop = df.groupby("分店")["金額"].sum()\nprint(shop)', { out: "分店\n台中店    2400\n台北店    2330\n高雄店    3010\nName: 金額, dtype: int64", notes: [
  ['df.groupby("分店")', '依照「分店」把資料分成幾組：台北店一組、台中店一組、高雄店一組。'],
  ['["金額"]', '每一組只看「金額」這一欄。'],
  ['.sum()', '每一組各自加總。結果是一欄（Series），索引變成分店名稱。']
] })}
<p>可以這樣唸：「<b>依分店分組，把金額加總</b>」。把 sum 換成 mean、count、max，就是每組的平均、筆數、最大值。</p>
<h3>一次算好幾種、排序、變回表格</h3>
${ex('import pandas as pd\ndf = pd.read_excel("銷售.xlsx")\nsummary = df.groupby("分店")["金額"].agg(["sum", "count", "mean"])\nprint(summary)\nshop = df.groupby("分店")["金額"].sum().sort_values(ascending=False)\nprint(shop.reset_index())', { out: "         sum  count         mean\n分店                            \n台中店  2400      3   800.000000\n台北店  2330      4   582.500000\n高雄店  3010      3  1003.333333\n     分店  金額\n0  高雄店  3010\n1  台中店  2400\n2  台北店  2330", notes: [
  ['.agg(["sum", "count", "mean"])', 'agg（aggregate，彙總）：一次算好幾種統計，每種一欄。'],
  ['.sort_values(ascending=False)', '分組結果也可以排序，由大到小。'],
  ['.reset_index()', '把分店名稱從索引變回一般的欄位，變成一張普通的表格，存成 Excel 時比較整齊。']
] })}
${table(['Excel', 'pandas'], [
  ['樞紐分析：列＝分店，值＝金額的加總', '<code>df.groupby("分店")["金額"].sum()</code>'],
  ['SUMIF', '<code>df[df["分店"] == "台北店"]["金額"].sum()</code>'],
  ['COUNTIF', '<code>df["分店"].value_counts()</code>']
])}
${pit(['忘了最後的 <code>.sum()</code>，印出來只會看到一個 groupby 物件，不是結果。', '分組的欄位名稱要放在 groupby 的括號裡，要計算的欄位放在後面的中括號裡，不要放反。'])}
${terms([['groupby', '依某一欄的值把資料分組，再對每一組做計算。'], ['agg', '一次對每一組做好幾種計算。']])}`,
  quiz: { q: '想知道「每種商品平均賣幾個」，要怎麼寫？', opts: ['df.groupby("數量")["商品"].mean()', 'df.groupby("商品")["數量"].mean()', 'df["數量"].mean()'], ans: 1,
    why: '依「商品」分組，看「數量」欄，算平均。最後一個選項算的是全部資料的平均，沒有分組。' },
  task: '算出<b>每種商品的總數量</b>，依數量<b>由大到小</b>排序，存進變數 <code>qty</code> 並印出來。',
  starter: 'import pandas as pd\ndf = pd.read_excel("銷售.xlsx")\n\n# 依商品分組，加總數量，由大到小排序\n\nprint(qty)\n',
  hints: ['分組加總：<code>df.groupby("商品")["數量"].sum()</code>。', '後面接著排序：<code>.sort_values(ascending=False)</code>。', '<code>qty = df.groupby("商品")["數量"].sum().sort_values(ascending=False)</code>'],
  sol: 'import pandas as pd\ndf = pd.read_excel("銷售.xlsx")\n\nqty = df.groupby("商品")["數量"].sum().sort_values(ascending=False)\nprint(qty)\n',
  probe: '([str(k) for k in qty.index], [int(v) for v in qty.tolist()])',
  check: r => {
    if (!r.probe || !r.probe.ok) return /NameError/.test((r.probe || {}).err || '') ? '請把結果存進變數 qty。' : 'qty 應該是分組加總後的一欄資料，寫法是 df.groupby("商品")["數量"].sum()。如果你用了 reset_index()，這一步請先拿掉。';
    const [names, vals] = r.probe.val;
    if (!listEq([...names].sort(), ['咖啡豆', '濾掛包', '馬克杯', '手沖壺'].sort())) return `qty 應該依「商品」分組，你的分組是 ${names.join('、')}。`;
    const want = { '濾掛包': 15, '咖啡豆': 7, '馬克杯': 3, '手沖壺': 1 };
    if (names.some((n, i) => want[n] !== vals[i])) return '每種商品的數量不對，確認是把「數量」欄加總（sum）。';
    if (!listEq(names, ['濾掛包', '咖啡豆', '馬克杯', '手沖壺'])) return '數量對了，但還沒有由大到小排序。加上 .sort_values(ascending=False)。';
    return true;
  }
},

{ id: 'pivot', title: 'pivot_table：二維的樞紐分析表', setup: SALES,
  body: `
<p>groupby 適合「依一個欄位分組」。如果想做成 Excel 樞紐分析表那種<b>列和欄都有分類</b>的表格，例如「每間分店 × 每種商品」的金額，就用 <code>pivot_table</code>：</p>
${ex('import pandas as pd\ndf = pd.read_excel("銷售.xlsx")\nt = df.pivot_table(index="分店", columns="商品", values="金額", aggfunc="sum", fill_value=0)\nprint(t)', { out: "商品    咖啡豆  手沖壺  濾掛包  馬克杯\n分店                                  \n台中店     450    1200     750       0\n台北店    1350       0     600     380\n高雄店    1350       0     900     760", notes: [
  ['index="分店"', '放在<b>列</b>的分類，就像 Excel 樞紐分析的「列」區域。'],
  ['columns="商品"', '放在<b>欄</b>的分類，就像「欄」區域。'],
  ['values="金額"', '要計算的數字，就像「值」區域。'],
  ['aggfunc="sum"', '計算方式：加總。也可以是 "mean"、"count"、"max"。'],
  ['fill_value=0', '沒有資料的格子填 0。沒寫的話會顯示 NaN（代表沒有資料）。']
] })}
${tip('Python 的一行太長時，可以在括號裡面直接換行，Python 會知道還沒寫完：<br><code>t = df.pivot_table(<br>&nbsp;&nbsp;&nbsp;&nbsp;index="分店", columns="商品",<br>&nbsp;&nbsp;&nbsp;&nbsp;values="金額", aggfunc="sum", fill_value=0)</code>', '一行太長怎麼辦')}
<h3>加上合計</h3>
${ex('import pandas as pd\ndf = pd.read_excel("銷售.xlsx")\nt = df.pivot_table(index="分店", columns="商品", values="金額", aggfunc="sum", fill_value=0, margins=True, margins_name="合計")\nprint(t)', { out: "商品    咖啡豆  手沖壺  濾掛包  馬克杯  合計\n分店                                        \n台中店     450    1200     750       0  2400\n台北店    1350       0     600     380  2330\n高雄店    1350       0     900     760  3010\n合計      3150    1200    2250    1140  7740", notes: [
  ['margins=True', '加上每列和每欄的合計。'],
  ['margins_name="合計"', '合計那一列、那一欄的名稱，沒寫的話會叫 All。']
] })}
${pit(['index、columns、values 的名稱要和欄位名稱完全一樣。', '忘了 fill_value=0，表格裡會出現 NaN，之後計算或存檔時容易出問題。'])}
${terms([['NaN', 'Not a Number，代表「這格沒有資料」，類似 Excel 的空白儲存格。']])}`,
  quiz: { q: '在 pivot_table 裡，哪一個參數決定「要計算的數字」？', opts: ['index', 'columns', 'values'], ans: 2,
    why: 'values 是要計算的欄位；index 和 columns 是列和欄的分類。' },
  task: '做一張樞紐分析表：<b>列是商品、欄是分店、值是數量的加總</b>，沒有資料的格子填 0，存進變數 <code>table</code> 並印出來。',
  starter: 'import pandas as pd\ndf = pd.read_excel("銷售.xlsx")\n\n# 列：商品；欄：分店；值：數量加總；空格填 0\n\nprint(table)\n',
  hints: ['<code>table = df.pivot_table(index=…, columns=…, values=…, aggfunc="sum", fill_value=0)</code>', 'index="商品"、columns="分店"、values="數量"。'],
  sol: 'import pandas as pd\ndf = pd.read_excel("銷售.xlsx")\n\ntable = df.pivot_table(index="商品", columns="分店", values="數量", aggfunc="sum", fill_value=0)\nprint(table)\n',
  probe: '(sorted(str(i) for i in table.index if str(i) not in ("All", "合計")), sorted(str(c) for c in table.columns if str(c) not in ("All", "合計")), int(table.loc["咖啡豆", "台北店"]), int(table.loc["手沖壺", "高雄店"]))',
  check: r => {
    if (!r.probe || !r.probe.ok) {
      const e = (r.probe || {}).err || '';
      if (/NameError/.test(e)) return '請把結果存進變數 table。';
      if (/NaN|cannot convert/i.test(e)) return '表格裡有空的格子（NaN），記得加上 fill_value=0。';
      return '表格的列應該是商品、欄應該是分店。檢查 index 和 columns 有沒有放反。';
    }
    const [idx, cols, a, b] = r.probe.val;
    if (!listEq(idx, ['咖啡豆', '濾掛包', '馬克杯', '手沖壺'].sort())) return `列（index）應該是商品，你的列是 ${idx.join('、')}。`;
    if (!listEq(cols, ['台北店', '台中店', '高雄店'].sort())) return `欄（columns）應該是分店，你的欄是 ${cols.join('、')}。`;
    if (a !== 3) return `台北店的咖啡豆數量應該是 3（2 + 1），你的表格是 ${a}。確認 values="數量"、aggfunc="sum"。`;
    if (b !== 0) return '高雄店沒有賣手沖壺，那一格應該是 0。';
    return true;
  }
},

{ id: 'merge', title: 'merge：合併兩張表（VLOOKUP）', setup: SALES_INFO,
  body: `
<p>銷售資料裡只有商品名稱，但商品的<b>類別</b>和<b>成本</b>記在另一個檔案 <code>商品資料.xlsx</code>：</p>
${table(INFO.columns, INFO.rows.map(r => r.map(String)))}
<p>在 Excel 裡，你會用 VLOOKUP 把成本「查」到銷售表上。pandas 用 <code>merge</code>（合併），一次把整張表對好：</p>
${ex('import pandas as pd\ndf = pd.read_excel("銷售.xlsx")\ninfo = pd.read_excel("商品資料.xlsx")\nfull = df.merge(info, on="商品", how="left")\nprint(full[["商品", "數量", "類別", "成本"]])', { out: "     商品  數量  類別  成本\n0  咖啡豆     2  豆類   280\n1  濾掛包     5  豆類    80\n2  馬克杯     1  器具   200\n3  咖啡豆     3  豆類   280\n4  咖啡豆     1  豆類   280\n5  濾掛包     4  豆類    80\n6  馬克杯     2  器具   200\n7  咖啡豆     1  豆類   280\n8  手沖壺     1  器具   700\n9  濾掛包     6  豆類    80", notes: [
  ['df.merge(info, …)', '把 info 的欄位合併到 df 上。'],
  ['on="商品"', '用「商品」欄來對應，就像 VLOOKUP 的查詢值。兩張表都要有這個欄位，而且名稱一樣。'],
  ['how="left"', '以左邊的 df 為主：df 的每一列都保留。如果某個商品在 info 裡找不到，類別和成本會是 NaN，就像 VLOOKUP 出現 #N/A。']
] })}
<p>合併之後，新的欄位就和原本的欄位一樣可以計算。例如算毛利：</p>
${ex('import pandas as pd\ndf = pd.read_excel("銷售.xlsx")\ninfo = pd.read_excel("商品資料.xlsx")\nfull = df.merge(info, on="商品", how="left")\nfull["毛利"] = (full["單價"] - full["成本"]) * full["數量"]\nprint(full.groupby("類別")["毛利"].sum())', { out: "類別\n器具    1040\n豆類    2240\nName: 毛利, dtype: int64" })}
${table(['how', '意思'], [
  ['<code>"left"</code>', '保留左表全部的列（最像 VLOOKUP，最常用）'],
  ['<code>"inner"</code>', '只保留兩張表都對得到的列'],
  ['<code>"outer"</code>', '兩張表的列全部保留']
])}
${pit(['兩張表用來對應的欄位名稱不一樣（例如一張叫「商品」、一張叫「品名」），要用 <code>left_on="商品", right_on="品名"</code>。', '對應的值有多餘的空白或全形半形不同，會對不到，記得用第 10 課的方法先清理。', '右表的同一個商品出現兩次，合併後左表的列會變成兩列。'])}`,
  quiz: { q: '用 <code>how="left"</code> 合併時，如果銷售表裡有一個商品在商品資料表找不到，會發生什麼事？', opts: ['那一列會被刪掉', '那一列保留，但類別和成本是 NaN', '程式出錯'], ans: 1,
    why: 'left 會保留左表所有的列，找不到的資料填 NaN，就像 VLOOKUP 的 #N/A。' },
  task: '把 <code>銷售.xlsx</code> 和 <code>商品資料.xlsx</code> 用「商品」合併成 <code>full</code>，新增「毛利」欄：<b>(單價 − 成本) × 數量</b>，最後印出<b>「總毛利：3280」</b>。',
  starter: 'import pandas as pd\ndf = pd.read_excel("銷售.xlsx")\ninfo = pd.read_excel("商品資料.xlsx")\n\n# 1. 合併成 full\n# 2. 新增毛利欄\n# 3. 印出總毛利\n\n',
  hints: ['<code>full = df.merge(info, on="商品", how="left")</code>', '<code>full["毛利"] = (full["單價"] - full["成本"]) * full["數量"]</code>，先減再乘，所以要加括號。', '<code>print(f"總毛利：{full[\'毛利\'].sum()}")</code>'],
  sol: 'import pandas as pd\ndf = pd.read_excel("銷售.xlsx")\ninfo = pd.read_excel("商品資料.xlsx")\n\nfull = df.merge(info, on="商品", how="left")\nfull["毛利"] = (full["單價"] - full["成本"]) * full["數量"]\ntotal = full["毛利"].sum()\nprint(f"總毛利：{total}")\n',
  check: r => {
    if (!isFrame(r.vars.full)) return '請把合併後的表格存進變數 full。';
    if (!col(r.vars.full, '成本')) return 'full 裡沒有「成本」欄，檢查 merge 那一行。';
    if (!col(r.vars.full, '毛利')) return 'full 裡還沒有「毛利」欄。';
    if (r.vars.full.rows.length !== 10) return `合併後應該還是 10 列，你的 full 有 ${r.vars.full.rows.length} 列。檢查 how="left"。`;
    return same(r, ['總毛利：3280']);
  }
},

{ id: 'concat', title: '合併整個資料夾的 Excel 檔', setup: FOLDER,
  body: `
<p>現在來做我們一開始提到的例子：每間分店每個月交一個 Excel 檔，要合併成一張總表。資料夾 <code>分店報表</code> 裡有三個檔案，<b>每個檔案裡沒有「分店」欄</b>，分店名稱就是檔名。</p>
<p>做法是第 11 課的「走過資料夾」加上 pandas：</p>
${ex('import pandas as pd\nfrom pathlib import Path\n\ntables = []\nfor path in sorted(Path("分店報表").glob("*.xlsx")):\n    t = pd.read_excel(path)\n    t["分店"] = path.stem\n    tables.append(t)\n    print(path.name, len(t), "筆")\n\nall_df = pd.concat(tables, ignore_index=True)\nprint(all_df)', { out: "台中店.xlsx 3 筆\n台北店.xlsx 4 筆\n高雄店.xlsx 3 筆\n         日期    商品  單價  數量  金額    分店\n0  2026-11-02  濾掛包   150     5   750  台中店\n1  2026-11-04  咖啡豆   450     1   450  台中店\n2  2026-11-06  手沖壺  1200     1  1200  台中店\n3  2026-11-02  咖啡豆   450     2   900  台北店\n4  2026-11-03  馬克杯   380     1   380  台北店\n5  2026-11-04  濾掛包   150     4   600  台北店\n6  2026-11-05  咖啡豆   450     1   450  台北店\n7  2026-11-03  咖啡豆   450     3  1350  高雄店\n8  2026-11-05  馬克杯   380     2   760  高雄店\n9  2026-11-06  濾掛包   150     6   900  高雄店", notes: [
  ['tables = []', '準備一個空串列，用來收集每間分店的表格。'],
  ['t = pd.read_excel(path)', '讀進一間分店的檔案。'],
  ['t["分店"] = path.stem', '新增「分店」欄，整欄都填上檔名（不含 .xlsx），這樣合併後才分得出是哪間店。'],
  ['tables.append(t)', '把這張表放進串列，就像第 7 課收集資料一樣。'],
  ['pd.concat(tables, …)', 'concat（連接）：把串列裡的表格<b>上下接起來</b>，變成一張大表。'],
  ['ignore_index=True', '重新編索引 0、1、2…，不然每張表的索引都從 0 開始，會重複。']
] })}
<p>這段程式不管資料夾裡有 3 個還是 300 個檔案都一樣。下個月只要把新的檔案放進資料夾，重新執行一次就好。</p>
${table(['', 'merge', 'concat'], [
  ['方向', '左右合併：依某個欄位把資料對起來', '上下合併：把好幾張表接在一起'],
  ['像 Excel 的', 'VLOOKUP', '把好幾張表複製貼上到同一張']
])}
${pit(['把 <code>pd.concat</code> 寫在迴圈裡面，每一圈都會合併一次，又慢又容易出錯。迴圈裡只負責收集，結束後再合併一次。', '各個檔案的欄位名稱要一樣，不然合併後會變成不同的欄，空的地方填 NaN。'])}`,
  quiz: { q: '每個月的銷售明細各是一個檔案，格式都一樣，要接成一整年的資料，用哪一個？', opts: ['merge', 'concat', 'groupby'], ans: 1,
    why: '格式相同的表格上下接在一起，用 concat。' },
  task: '把「分店報表」資料夾裡的所有 Excel 檔合併成 <code>all_df</code>，每張表都要加上「分店」欄（用檔名）。存成 <code>總表.xlsx</code>（不要索引），最後印出合併後有幾列。系統會換一個資料夾測試。',
  starter: 'import pandas as pd\nfrom pathlib import Path\n\ntables = []\n# 1. 走過資料夾，讀檔、加上分店欄、收集起來\n\n# 2. 合併成 all_df\n\n# 3. 存成 總表.xlsx，印出列數\n\n',
  hints: ['迴圈：<code>for path in sorted(Path("分店報表").glob("*.xlsx")):</code>，裡面讀檔、加欄位、append，可以參考範例。', '迴圈結束後：<code>all_df = pd.concat(tables, ignore_index=True)</code>。', '<code>all_df.to_excel("總表.xlsx", index=False)</code>，再 <code>print(len(all_df))</code>。'],
  sol: 'import pandas as pd\nfrom pathlib import Path\n\ntables = []\nfor path in sorted(Path("分店報表").glob("*.xlsx")):\n    t = pd.read_excel(path)\n    t["分店"] = path.stem\n    tables.append(t)\n\nall_df = pd.concat(tables, ignore_index=True)\n\nall_df.to_excel("總表.xlsx", index=False)\nprint(len(all_df))\n',
  probe: 'pd.read_excel("總表.xlsx")',
  check: async (r, h) => {
    if (!r.probe || !r.probe.ok) return noPd(r.probe) ? '請用 import pandas as pd 匯入 pandas。' : '找不到 總表.xlsx，檢查檔名和 to_excel 那一行。';
    const f = r.probe.val;
    if (f.columns.some(c => /^Unnamed/.test(c))) return '總表.xlsx 多了一欄沒有標題的索引，存檔時加上 index=False。';
    const shops = col(f, '分店'), m = col(f, '金額');
    if (!shops) return '總表.xlsx 裡沒有「分店」欄。每讀一個檔案，都要加上 t["分店"] = path.stem。';
    if (f.rows.length !== 10) return `三間分店合起來應該有 10 列，你的總表有 ${f.rows.length} 列。`;
    if (!listEq([...new Set(shops)].sort(), ['台中店', '台北店', '高雄店'].sort())) return `分店欄應該是台北店、台中店、高雄店，你的是 ${[...new Set(shops)].join('、')}。`;
    if (m.reduce((a, b) => a + b, 0) !== 7740) return '總表的金額加起來不對，檢查是不是每個檔案都有讀進來。';
    const ok = same({ out: lines(r).slice(-1) }, ['10'], '最後一行');
    if (ok !== true) return ok;
    const r2 = await h.run(r.code, { setup: FOLDER_ALT, probe: 'pd.read_excel("總表.xlsx")' });
    if (r2.err || !r2.probe || !r2.probe.ok) return '換一個資料夾（新竹店、台南店）測試時，程式出錯了。';
    const s2 = col(r2.probe.val, '分店') || [];
    if (r2.probe.val.rows.length !== 3 || !listEq([...new Set(s2)].sort(), ['台南店', '新竹店'].sort())) return '換一個資料夾（新竹店、台南店）測試時，總表的內容不對。請不要把檔名或分店名稱寫死。';
    return true;
  }
},

{ id: 'report', title: '實戰：一鍵產出月報', setup: FOLDER,
  body: `
<p>最後，把學過的全部串起來，做一份真正可以交出去的<b>月報</b>：一個 Excel 檔，裡面有好幾個工作表。用 <code>pd.ExcelWriter</code> 可以把好幾張表格寫進同一個檔案的不同工作表：</p>
${ex('import pandas as pd\n\na = pd.DataFrame({"分店": ["台北店", "台中店"], "金額": [2330, 2400]})\nb = pd.DataFrame({"商品": ["咖啡豆"], "數量": [7]})\n\nwith pd.ExcelWriter("測試.xlsx") as writer:\n    a.to_excel(writer, sheet_name="分店", index=False)\n    b.to_excel(writer, sheet_name="商品", index=False)\n\nsheets = pd.read_excel("測試.xlsx", sheet_name=None)\nprint(list(sheets.keys()))', { out: "['分店', '商品']", notes: [
  ['pd.DataFrame({…})', '也可以自己用字典建立表格：鍵是欄位名稱，值是那一欄的資料。'],
  ['with pd.ExcelWriter("測試.xlsx") as writer:', '打開一個要寫入的 Excel 檔，和第 11 課 with open 的寫法很像。'],
  ['to_excel(writer, sheet_name=…)', '把表格寫進這個檔案，指定工作表名稱。寫幾次就有幾個工作表。'],
  ['sheet_name=None', '讀取時用 sheet_name=None 會讀進<b>所有</b>工作表，得到一個字典：鍵是工作表名稱，值是那張表格。這裡印出所有的鍵，確認兩個工作表都寫進去了。']
] })}
<h3>月報的流程</h3>
${table(['步驟', '做什麼', '用到'], [
  ['1', '讀進資料夾裡所有分店的檔案，加上分店欄，合併', 'glob、read_excel、concat'],
  ['2', '依分店加總金額', 'groupby'],
  ['3', '把明細和統計寫進同一個 Excel 的兩個工作表', 'ExcelWriter']
])}
${tip('寫好之後，這個程式就是你的「月報產生器」。在自己的電腦上，每個月把新檔案放進資料夾，執行一次，月報就做好了。', '這就是自動化')}`,
  task: '讀進「分店報表」資料夾裡的所有檔案並合併成 <code>all_df</code>（要有分店欄），再用 groupby 算出<b>每間分店的金額加總</b>。最後產生 <code>月報.xlsx</code>，裡面有兩個工作表：<b>「明細」</b>放 all_df、<b>「分店統計」</b>放分店加總。完成後印出「完成」，並下載月報用 Excel 打開看看。',
  starter: 'import pandas as pd\nfrom pathlib import Path\n\n# 1. 讀檔並合併成 all_df\n\n# 2. 依分店加總金額\n\n# 3. 寫出 月報.xlsx（明細、分店統計兩個工作表）\n\nprint("完成")\n',
  hints: ['第 1 步和上一步完全一樣：收集 tables，再 <code>pd.concat</code>。', '第 2 步：<code>shop = all_df.groupby("分店")["金額"].sum().reset_index()</code>。reset_index 讓分店變回一般欄位。', '第 3 步：<code>with pd.ExcelWriter("月報.xlsx") as writer:</code>，裡面寫兩行 to_excel，分別用 sheet_name="明細" 和 sheet_name="分店統計"。'],
  sol: 'import pandas as pd\nfrom pathlib import Path\n\ntables = []\nfor path in sorted(Path("分店報表").glob("*.xlsx")):\n    t = pd.read_excel(path)\n    t["分店"] = path.stem\n    tables.append(t)\nall_df = pd.concat(tables, ignore_index=True)\n\nshop = all_df.groupby("分店")["金額"].sum().reset_index()\n\nwith pd.ExcelWriter("月報.xlsx") as writer:\n    all_df.to_excel(writer, sheet_name="明細", index=False)\n    shop.to_excel(writer, sheet_name="分店統計", index=False)\n\nprint("完成")\n',
  probe: '{k: [[str(c) for c in v.columns], v.values.tolist()] for k, v in pd.read_excel("月報.xlsx", sheet_name=None).items()}',
  check: r => {
    if (!r.probe || !r.probe.ok) return noPd(r.probe) ? '請用 import pandas as pd 匯入 pandas。' : '找不到 月報.xlsx，檢查 ExcelWriter 的檔名。';
    const sh = r.probe.val;
    for (const n of ['明細', '分店統計']) if (!sh[n]) return `月報.xlsx 裡少了「${n}」工作表。目前有：${Object.keys(sh).join('、')}。`;
    const [dc, dr] = sh['明細'];
    if (dr.length !== 10) return `「明細」應該有 10 列（全部分店的資料），你的有 ${dr.length} 列。`;
    if (!dc.includes('分店')) return '「明細」裡沒有「分店」欄，讀每個檔案時要加上 t["分店"] = path.stem。';
    const flat = sh['分店統計'][1].flat();
    for (const [s, v] of [['台北店', 2330], ['台中店', 2400], ['高雄店', 3010]]) {
      if (!flat.includes(s) || !flat.includes(v)) return `「分店統計」應該有每間分店的金額加總，例如 ${s} ${v}。檢查 groupby 那一行，以及寫入時是不是用了正確的表格。`;
    }
    return same(r, ['完成']);
  }
},

{ id: 'mine', title: '用你自己的 Excel 檔練習', upload: true, setup: xlsx({ '範例.xlsx': { columns: COLS, rows: ROWS } }),
  body: `
<p>恭喜你走到最後一步！現在你可以用<b>自己工作上的檔案</b>來練習了。按編輯器下方「資料夾」的<b>「上傳我的檔案」</b>，選一個 .xlsx 或 .csv 檔。</p>
${tip('上傳的檔案只會放在這個瀏覽器分頁的記憶體裡，<b>不會傳到任何伺服器</b>，關掉或重新整理分頁就會消失。即使如此，含有機密或個資的檔案，仍請依照公司的規定處理。', '關於隱私')}
<p>如果手邊沒有合適的檔案，資料夾裡也有一個 <code>範例.xlsx</code> 可以用。</p>
<h3>拿到一份陌生的資料，先做這四件事</h3>
${ex('import pandas as pd\ndf = pd.read_excel("範例.xlsx")   # 換成你上傳的檔名\nprint(df.shape)\nprint(list(df.columns))\nprint(df.head())\nprint(df.dtypes)', { out: "(10, 6)\n['日期', '分店', '商品', '單價', '數量', '金額']\n         日期    分店    商品  單價  數量  金額\n0  2026-11-02  台北店  咖啡豆   450     2   900\n1  2026-11-02  台中店  濾掛包   150     5   750\n2  2026-11-03  台北店  馬克杯   380     1   380\n3  2026-11-03  高雄店  咖啡豆   450     3  1350\n4  2026-11-04  台中店  咖啡豆   450     1   450\n日期    object\n分店    object\n商品    object\n單價     int64\n數量     int64\n金額     int64\ndtype: object", notes: [
  ['df.shape', '有幾列、幾欄，確認資料都讀進來了。'],
  ['list(df.columns)', '欄位名稱，之後寫程式要用到。'],
  ['df.head()', '前 5 列，看看資料長什麼樣子。'],
  ['df.dtypes', '每一欄的型別。數字欄如果顯示 object，代表它被當成文字了，要先清理才能計算。']
] })}
<h3>真實檔案常見的問題和解法</h3>
${table(['狀況', '解法'], [
  ['標題不在第一列（上面有報表名稱）', '<code>pd.read_excel("檔名.xlsx", header=2)</code>（標題在第 3 列就寫 2）'],
  ['資料在其他工作表', '<code>pd.read_excel("檔名.xlsx", sheet_name="工作表名稱")</code>'],
  ['欄位名稱前後有空白', '<code>df.columns = df.columns.str.strip()</code>'],
  ['金額有千分位逗號，被當成文字', '<code>df["金額"] = pd.to_numeric(df["金額"].astype(str).str.replace(",", ""), errors="coerce")</code>'],
  ['有整列空白的列', '<code>df = df.dropna(how="all")</code>'],
  ['CSV 讀出來是亂碼', '<code>pd.read_csv("檔名.csv", encoding="big5")</code> 或 <code>encoding="utf-8-sig"</code>']
])}
<h3>在自己的電腦上執行</h3>
<p>這個網站是練習用的。要真正把報表自動化，需要在自己的電腦上執行 Python：</p>
<ol>
<li>到 <b>python.org</b> 下載安裝 Python（Windows 安裝時記得勾選「Add Python to PATH」）。</li>
<li>打開「命令提示字元」（Mac 是「終端機」），輸入 <code>pip install pandas openpyxl</code> 安裝工具。</li>
<li>把程式存成 <code>月報.py</code>，和資料放在同一個資料夾，在那個資料夾裡輸入 <code>python 月報.py</code> 執行。</li>
</ol>
<p>公司電腦如果不能自己安裝軟體，可以先問問 IT 部門。</p>`,
  task: '讀取一個 Excel 或 CSV 檔（你上傳的檔案，或是 <code>範例.xlsx</code>），印出它的<b>大小</b>、<b>欄位名稱</b>和<b>前幾列</b>。然後挑一個你有興趣的問題，用這幾課學到的方法回答它，例如「哪個分類的金額最高？」。',
  starter: 'import pandas as pd\n\ndf = pd.read_excel("範例.xlsx")   # 換成你的檔名\nprint(df.shape)\nprint(list(df.columns))\nprint(df.head())\n\n# 你的分析：\n\n',
  hints: ['上傳後，檔名會出現在「資料夾」裡，把程式裡的 "範例.xlsx" 換成那個檔名（要完全一樣，包括副檔名）。CSV 檔要用 pd.read_csv。', '分析的例子：<code>print(df.groupby("分店")["金額"].sum().sort_values(ascending=False))</code>，把欄位名稱換成你檔案裡的欄位。'],
  sol: 'import pandas as pd\n\ndf = pd.read_excel("範例.xlsx")\nprint(df.shape)\nprint(list(df.columns))\nprint(df.head())\n\nprint(df.groupby("分店")["金額"].sum().sort_values(ascending=False))\n',
  check: r => {
    if (!uses(r.code, /read_(excel|csv)\s*\(/)) return '請用 pd.read_excel() 或 pd.read_csv() 讀取一個檔案。';
    if (!lines(r).length) return '程式執行成功了，但沒有印出任何東西。用 print() 印出檔案的大小、欄位或分析結果。';
    return true;
  }
}

] });
}
