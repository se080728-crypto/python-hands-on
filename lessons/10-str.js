{
const { ex, pit, tip, terms, table, same, uses, cases } = PY;

PY.L.push({ id: 'str', title: '字串整理：把雜亂的資料變乾淨', short: '文字整理', steps: [

{ id: 'clean', title: '去掉多餘的空白、替換文字',
  body: `
<p>從系統匯出或別人填寫的資料，常常有各種小問題：名字前後多了空白、電話號碼有的有「-」有的沒有、英文大小寫不一致。資料不乾淨，後面的分類加總就會出錯，例如「台北店」和「台北店 」會被當成兩間不同的店。</p>
<p>字串（文字）本身就有很多整理用的<b>方法</b>，寫法和串列的 append 一樣，是「變數.方法()」：</p>
${ex('raw = "  Taipei 台北店  "\nprint(f"[{raw}]")\nprint(f"[{raw.strip()}]")\nprint(raw.strip().upper())\nphone = "0912-345-678"\nprint(phone.replace("-", ""))', { out: "[  Taipei 台北店  ]\n[Taipei 台北店]\nTAIPEI 台北店\n0912345678", notes: [
  ['f"[{raw}]"', '前後加上中括號，是為了讓你看清楚空白在哪裡。'],
  ['raw.strip()', 'strip：去掉文字<b>前後</b>的空白和換行，中間的空白不會動。'],
  ['raw.strip().upper()', '方法可以接著寫：先去空白，再把英文字母全部變大寫。lower() 則是變小寫。'],
  ['phone.replace("-", "")', 'replace(舊, 新)：把所有的「-」換成空字串，也就是刪掉。']
] })}
<h3>重要：方法不會改變原本的字串</h3>
<p>字串的方法會<b>產生一個新的字串</b>，原本的變數不會變。想保留整理後的結果，要把它<b>存回變數</b>：</p>
${ex('name = "  小明  "\nname.strip()\nprint(f"[{name}]")\nname = name.strip()\nprint(f"[{name}]")', { out: "[  小明  ]\n[小明]", label: '存回去才算數' })}
${table(['寫法', '作用', '例子'], [
  ['<code>s.strip()</code>', '去掉前後空白', '"  a b  " → "a b"'],
  ['<code>s.replace(舊, 新)</code>', '把所有的「舊」換成「新」', '"1,200" → "1200"'],
  ['<code>s.upper()</code>／<code>s.lower()</code>', '英文全部變大寫／小寫', '"Tpe" → "TPE"'],
  ['<code>len(s)</code>', '有幾個字', 'len("台北店") → 3']
])}
${pit(['只寫 <code>name.strip()</code> 沒有存回去，name 還是原本的樣子。', 'strip() 只處理<b>前後</b>，中間的空白要用 <code>replace(" ", "")</code> 去掉。'])}
${terms([['方法（method）', '寫在「變數.」後面的函式，用來處理那個變數。字串、串列、字典各有自己的方法。']])}`,
  quiz: { q: '下面的程式會印出什麼？', code: 's = " A-1 "\ns.strip()\nprint(s.replace("-", "").strip())', opts: ['A1', ' A1 ', 'A-1'], ans: 0,
    why: '第二行沒有存回去，所以 s 還是 " A-1 "。第三行先把「-」刪掉變成 " A1 "，再去掉前後空白，得到 "A1"。' },
  task: '名單 <code>names</code> 裡的名字有多餘的空白，有的在前後，有的在中間。請用 for 迴圈把每個名字的<b>所有空白</b>去掉，然後印出 <code>[小明]</code> 這樣前後加中括號的格式（方便檢查有沒有空白）。系統會換一份名單測試。',
  starter: 'names = ["  小明", "小美  ", " 阿 華 "]\nfor name in names:\n    # 去掉所有空白，再印出 [名字]\n    \n',
  hints: ['中間的空白 strip() 處理不到，要用 <code>name.replace(" ", "")</code>。', '先存回變數：<code>clean = name.replace(" ", "")</code>，再 <code>print(f"[{clean}]")</code>。'],
  sol: 'names = ["  小明", "小美  ", " 阿 華 "]\nfor name in names:\n    clean = name.replace(" ", "")\n    print(f"[{clean}]")\n',
  check: async (r, h) => {
    const ok = same(r, ['[小明]', '[小美]', '[阿華]']);
    if (ok !== true) return ok;
    return cases(r.code, h, 'names', [['[" 王 大 明 ", "Amy  "]', ['[王大明]', '[Amy]']]]);
  }
},

{ id: 'split', title: 'split：把一行資料切開',
  body: `
<p>很多資料是「一行一筆，欄位之間用逗號隔開」，例如 <code>台北店,咖啡豆,2,450</code>。下一課要讀的 CSV 檔就是這種格式。<code>split()</code> 可以照指定的符號把一行文字切開，變成串列：</p>
${ex('line = "台北店,咖啡豆,2,450"\nparts = line.split(",")\nprint(parts)\nprint(parts[1])\nqty = int(parts[2])\nprice = int(parts[3])\nprint(qty * price)', { out: "['台北店', '咖啡豆', '2', '450']\n咖啡豆\n900", notes: [
  ['line.split(",")', '在每個逗號的地方切開，得到一個串列，有 4 個元素。'],
  ['parts[1]', '用第 7 課的索引拿出第二個欄位「咖啡豆」。'],
  ['int(parts[2])', '切出來的每一段都還是<b>文字</b>，要計算的話要先用 int() 轉成數字，就像處理 input() 的資料一樣。']
] })}
<h3>join：反過來，把串列接成一行</h3>
${ex('shops = ["台北", "台中", "高雄"]\nprint(" / ".join(shops))\nprint(",".join(shops))', { out: "台北 / 台中 / 高雄\n台北,台中,高雄", notes: [
  ['" / ".join(shops)', '用「 / 」把串列裡的每個元素接起來。注意寫法是「<b>連接符號</b>.join(串列)」，順序和 split 相反。']
] })}
${pit(['忘了 split 出來的是文字：<code>parts[2] * parts[3]</code> 會出錯，要先 int()。', 'split 不加參數時，會用空白來切，而且連續的空白會被當成一個。'])}`,
  quiz: { q: '<code>"2026-12-08".split("-")</code> 的結果是什麼？', opts: ['["2026", "12", "08"]', '[2026, 12, 8]', '"2026 12 08"'], ans: 0,
    why: 'split 切出來的是一個串列，裡面每一段都是文字，所以 "08" 還保留前面的 0。' },
  task: '<code>record</code> 是一位學生的資料，格式是「姓名,國文,英文,數學」。請把它切開，算出三科總分，印出<b>「小明 總分 255」</b>。系統會換一筆資料測試。',
  starter: 'record = "小明,85,92,78"\n# 切開、轉成數字、加總\n\n',
  hints: ['先切開：<code>parts = record.split(",")</code>。姓名是 <code>parts[0]</code>。', '總分：<code>int(parts[1]) + int(parts[2]) + int(parts[3])</code>。', '最後 <code>print(f"{parts[0]} 總分 {total}")</code>。'],
  sol: 'record = "小明,85,92,78"\nparts = record.split(",")\ntotal = int(parts[1]) + int(parts[2]) + int(parts[3])\nprint(f"{parts[0]} 總分 {total}")\n',
  check: async (r, h) => {
    const ok = same(r, ['小明 總分 255']);
    if (ok !== true) return ok;
    return cases(r.code, h, 'record', [['"阿華,60,70,80"', ['阿華 總分 210']]]);
  }
},

{ id: 'slice', title: '切片：取出文字的一部分',
  body: `
<p>日期 <code>2026-12-08</code> 想只拿年份，或是員工編號 <code>TPE-0012</code> 想知道是哪個地區，都需要「取出文字的某一段」。字串和串列一樣有索引，而且可以用<b>切片</b>一次取一段：</p>
${table(['字', '2', '0', '2', '6', '-', '1', '2', '-', '0', '8'], [
  ['索引', '0', '1', '2', '3', '4', '5', '6', '7', '8', '9']
])}
${ex('date = "2026-12-08"\nprint(date[0])\nprint(date[:4])\nprint(date[5:7])\nprint(date[-2:])', { out: "2\n2026\n12\n08", notes: [
  ['date[0]', '索引 0 是第一個字。'],
  ['date[:4]', '切片 <code>[開始:結束]</code>：開始沒寫就是從頭開始，取到索引 4 <b>之前</b>，也就是索引 0、1、2、3。'],
  ['date[5:7]', '從索引 5 取到 7 之前（5 和 6），得到月份 "12"。'],
  ['date[-2:]', '從倒數第 2 個取到最後，得到 "08"。']
] })}
<p>記法：<b>[開始:結束] 包含開始，不包含結束</b>，和 range() 一樣。取出來的字數剛好是「結束 − 開始」。</p>
<h3>檢查文字的開頭和內容</h3>
${ex('code = "TPE-0012"\nprint(code.startswith("TPE"))\nprint(code.endswith("12"))\nprint("北" in "台北店")', { out: "True\nTrue\nTrue" })}
${pit(['以為 <code>date[5:7]</code> 會包含索引 7。結束的位置不包含在內。', '切出來的還是文字："12" 要用 int("12") 才能變成數字 12。'])}
${terms([['切片（slice）', '用 [開始:結束] 取出一段文字或串列，不包含結束的位置。']])}`,
  quiz: { q: '<code>"ABCDEF"[1:4]</code> 是什麼？', opts: ['"ABCD"', '"BCD"', '"BCDE"'], ans: 1,
    why: '取索引 1、2、3（不包含 4），也就是 B、C、D。' },
  task: '<code>date</code> 是一個「年-月-日」格式的日期。請用切片取出年份和月份，印出<b>「2026 年 3 月」</b>。注意月份前面的 0 要拿掉（3 月，不是 03 月）。系統會換一個日期測試。',
  starter: 'date = "2026-03-15"\n# 取出年份和月份\n\n',
  hints: ['年份：<code>date[:4]</code>；月份：<code>date[5:7]</code>。', '月份用 <code>int()</code> 轉成數字，前面的 0 就會不見：<code>int(date[5:7])</code> 是 3。', '<code>print(f"{date[:4]} 年 {int(date[5:7])} 月")</code>'],
  sol: 'date = "2026-03-15"\nyear = date[:4]\nmonth = int(date[5:7])\nprint(f"{year} 年 {month} 月")\n',
  check: async (r, h) => {
    const ok = same(r, ['2026 年 3 月']);
    if (ok !== true) return ok;
    return cases(r.code, h, 'date', [['"2025-11-02"', ['2025 年 11 月']], ['"2027-01-31"', ['2027 年 1 月']]]);
  }
},

{ id: 'format', title: '讓數字好讀：千分位、小數、百分比',
  body: `
<p>報表上的數字要讓人一眼看懂：<code>1580000</code> 不如 <code>1,580,000</code> 好讀；<code>0.79</code> 寫成 <code>79.0%</code> 更清楚。f-string 的大括號裡，在變數後面加上<b>冒號和格式</b>，就能控制數字顯示的樣子：</p>
${ex('amount = 1234567\navg = 1234.5678\nrate = 0.256\nprint(f"{amount:,}")\nprint(f"{avg:.2f}")\nprint(f"{avg:,.1f}")\nprint(f"{rate:.1%}")', { out: "1,234,567\n1234.57\n1,234.6\n25.6%", notes: [
  ['{amount:,}', '冒號後面加逗號：每三位數加一個千分位逗號。'],
  ['{avg:.2f}', '.2f：四捨五入到小數點後 2 位。'],
  ['{avg:,.1f}', '可以一起用：千分位，加上小數 1 位。'],
  ['{rate:.1%}', '%：乘以 100 變成百分比，.1 表示小數 1 位。']
] })}
${table(['格式', '意思', '1234.56 會變成'], [
  ['<code>:,</code>', '千分位', '1,234.56'],
  ['<code>:.0f</code>', '四捨五入成整數', '1235'],
  ['<code>:.1f</code>', '小數 1 位', '1234.6'],
  ['<code>:,.2f</code>', '千分位 + 小數 2 位', '1,234.56'],
  ['<code>:.1%</code>', '百分比，小數 1 位', '123456.0%']
])}
${tip('格式只影響「顯示的樣子」，不會改變變數裡的數字。要拿來計算的時候，還是用原本的變數。')}
${pit(['冒號要寫在大括號<b>裡面</b>：<code>{amount:,}</code>，不是 <code>{amount}:,</code>。', '百分比的數字要用「比例」，例如 0.79；如果你的變數已經是 79，用 % 格式會變成 7900.0%。'])}`,
  quiz: { q: '<code>x = 0.5</code>，<code>print(f"{x:.0%}")</code> 會印出什麼？', opts: ['0.5%', '50%', '5%'], ans: 1,
    why: '% 格式會先乘以 100，.0 表示不要小數，所以是 50%。' },
  task: '業務的業績是 <code>sales</code>，目標是 <code>target</code>。請印出兩行：<b>「業績：1,580,000 元」</b>（加千分位）和<b>「達成率：79.0%」</b>（業績 ÷ 目標，百分比小數 1 位）。系統會換一個業績數字測試。',
  starter: 'sales = 1580000\ntarget = 2000000\n# 印出業績和達成率\n\n',
  hints: ['業績：<code>print(f"業績：{sales:,} 元")</code>。', '達成率先算出比例：<code>rate = sales / target</code>，再用 <code>{rate:.1%}</code> 顯示。'],
  sol: 'sales = 1580000\ntarget = 2000000\nrate = sales / target\nprint(f"業績：{sales:,} 元")\nprint(f"達成率：{rate:.1%}")\n',
  check: async (r, h) => {
    const ok = same(r, ['業績：1,580,000 元', '達成率：79.0%']);
    if (ok !== true) return ok;
    return cases(r.code, h, 'sales', [['2500000', ['業績：2,500,000 元', '達成率：125.0%']]]);
  }
},

{ id: 'mess', title: '綜合練習：清理雜亂的資料',
  body: `
<p>把這一課的技巧串起來，處理一份「看起來就很頭痛」的資料。每一行的格式是「分店:金額」，但是有人多打了空白，金額有的有千分位逗號，有的沒有：</p>
${ex('row = " 台北店 : 1,200 "\nparts = row.split(":")\nprint(parts)\nshop = parts[0].strip()\nmoney = int(parts[1].replace(",", "").strip())\nprint(shop, money + 1)', { out: "[' 台北店 ', ' 1,200 ']\n台北店 1201", notes: [
  ['row.split(":")', '先用冒號切成兩段，但每一段都還帶著空白。'],
  ['parts[0].strip()', '分店名稱去掉前後空白。'],
  ['parts[1].replace(",", "").strip()', '金額先刪掉千分位逗號，再去掉空白，剩下 "1200"。'],
  ['int(…)', '轉成數字後才能計算。印出 money + 1 是為了證明它真的變成數字了。']
] })}
<p>處理真實資料時，一個很好的習慣是：<b>先印出中間結果</b>（像上面的 parts），確認每一步都和你想的一樣，再繼續往下寫。</p>
${tip('如果 int() 出現 ValueError，通常是文字裡還有沒清掉的東西，例如逗號、空白、「元」字。把那段文字印出來看看，就知道還要清掉什麼。', '除錯小技巧')}`,
  task: '<code>rows</code> 裡每一筆是「分店:金額」，格式很亂。請把每一筆整理好，印出<b>「台北店 1200」</b>這樣的格式（分店和金額中間一個空格），最後印出<b>「合計：4,390 元」</b>（加千分位）。系統會換一份資料測試。',
  starter: 'rows = [" 台北店 : 1,200 ", "台中店:850", "  高雄店 :2,340"]\ntotal = 0\nfor row in rows:\n    # 切開、清理、轉成數字、累加\n    \n\nprint(f"合計：{total:,} 元")\n',
  hints: ['迴圈裡先 <code>parts = row.split(":")</code>。', '分店：<code>shop = parts[0].strip()</code>；金額：<code>money = int(parts[1].replace(",", "").strip())</code>。', '<code>print(shop, money)</code> 會自動在中間加一個空格，然後 <code>total += money</code>。'],
  sol: 'rows = [" 台北店 : 1,200 ", "台中店:850", "  高雄店 :2,340"]\ntotal = 0\nfor row in rows:\n    parts = row.split(":")\n    shop = parts[0].strip()\n    money = int(parts[1].replace(",", "").strip())\n    print(shop, money)\n    total += money\n\nprint(f"合計：{total:,} 元")\n',
  check: async (r, h) => {
    const ok = same(r, ['台北店 1200', '台中店 850', '高雄店 2340', '合計：4,390 元']);
    if (ok !== true) return ok;
    return cases(r.code, h, 'rows', [['["A店:1,000", " B店 : 5 "]', ['A店 1000', 'B店 5', '合計：1,005 元']]]);
  }
}

] });
}
