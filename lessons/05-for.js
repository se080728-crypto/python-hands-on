{
const { ex, pit, tip, terms, table, lines, same, uses, io } = PY;
const count = (code, re) => (code.replace(/#.*$/gm, '').match(re) || []).length;

PY.L.push({ id: 'for', title: 'for 迴圈：重複做事', short: 'for 迴圈', steps: [

{ id: 'loop', title: '為什麼需要迴圈',
  body: `
<p>如果要印出 5 次「加油！」，你可能會寫 5 行 print。那如果要印 100 次呢？1000 次呢？一直複製貼上不但累，要修改的時候更麻煩。</p>
<p>電腦最擅長的就是<b>不厭其煩地重複做事</b>。讓程式重複執行的寫法叫做<b>迴圈</b>（loop）。Python 最常用的迴圈是 <code>for</code>：</p>
${ex('for i in range(5):\n    print("加油！")', { out: '加油！\n加油！\n加油！\n加油！\n加油！', notes: [
  ['for', '迴圈的開頭，意思是「對每一個……」。'],
  ['range(5)', '產生 5 個數字：0、1、2、3、4。有幾個數字，迴圈就跑幾次。'],
  ['i', '每跑一次，i 就依序變成其中一個數字。i 是變數名稱，可以自己取。'],
  [':', '冒號，和 if 一樣，表示下面是要重複的程式。'],
  ['    print("加油！")', '有縮排的程式，每一圈都會執行一次。']
] })}
<h3>i 每一圈都不一樣</h3>
<p>迴圈裡可以使用 i，看看它每一圈的值：</p>
${ex('for i in range(5):\n    print("這是第", i, "圈")', { out: '這是第 0 圈\n這是第 1 圈\n這是第 2 圈\n這是第 3 圈\n這是第 4 圈' })}
${table(['第幾次', 'i 的值', '執行的內容'], [
  ['第 1 次', '0', 'print("這是第", 0, "圈")'],
  ['第 2 次', '1', 'print("這是第", 1, "圈")'],
  ['第 3 次', '2', 'print("這是第", 2, "圈")'],
  ['……', '……', '……'],
  ['第 5 次', '4', 'print("這是第", 4, "圈")，然後迴圈結束']
])}
<p>注意 range(5) 是<b>從 0 開始</b>，到 4 結束，不包含 5。程式世界習慣從 0 開始數，一開始會不太習慣，下一步會教你怎麼讓它從 1 開始。</p>
${pit([
  '忘了冒號或縮排，和 if 一樣會出錯。',
  '把迴圈之後才要做一次的事情也縮排了，結果它被重複執行很多次。'
])}
${terms([['迴圈', '讓一段程式重複執行的寫法。'], ['range()', '產生一串連續的數字，常和 for 一起用。']])}`,
  quiz: { q: '下面的程式總共會印出幾行？', code: 'for i in range(3):\n    print("嗨")\nprint("結束")', opts: ['3 行', '4 行', '6 行'], ans: 1,
    why: '「嗨」在迴圈裡，印 3 次；「結束」沒有縮排，在迴圈結束後只印 1 次。總共 4 行。' },
  task: '用 for 迴圈印出 5 次 <code>我會寫程式了！</code>。程式裡只能寫<b>一個</b> print。',
  starter: '# 用 for 迴圈，讓 print 重複 5 次\n',
  hints: ['迴圈開頭寫 <code>for i in range(5):</code>。', '下一行縮排，寫 <code>print("我會寫程式了！")</code>。'],
  sol: 'for i in range(5):\n    print("我會寫程式了！")\n',
  check: r => {
    if (!uses(r.code, /\bfor\b/)) return '請用 for 迴圈來重複，不要複製很多行 print。';
    if (count(r.code, /print\s*\(/g) > 1) return '印出的結果可能對了，但請只寫一個 print，讓迴圈幫你重複。';
    return same(r, Array(5).fill('我會寫程式了！'));
  }
},

{ id: 'range', title: 'range 的三種寫法',
  body: `
<p>range 的括號裡可以放 1 個、2 個或 3 個數字，產生不同的數列：</p>
${table(['寫法', '產生的數字', '說明'], [
  ['<code>range(5)</code>', '0, 1, 2, 3, 4', '從 0 開始，到 5 之前停止'],
  ['<code>range(1, 6)</code>', '1, 2, 3, 4, 5', '從 1 開始，到 6 之前停止'],
  ['<code>range(0, 10, 2)</code>', '0, 2, 4, 6, 8', '第三個數字是「每次加多少」'],
  ['<code>range(5, 0, -1)</code>', '5, 4, 3, 2, 1', '每次加 -1，就是倒數']
])}
<p>記住一個規則：<b>包含開頭，不包含結尾</b>。<code>range(1, 6)</code> 會從 1 開始，但不會產生 6。所以想要 1 到 5，結尾要寫 6。</p>
${ex('for n in range(1, 6):\n    print(n)', { out: '1\n2\n3\n4\n5', notes: [
  ['range(1, 6)', '產生 1、2、3、4、5。'],
  ['n', '這次把變數取名為 n。名字可以自己決定，取有意義的名字更好懂。'],
  ['print(n)', '每一圈印出 n 現在的值。']
] })}
${ex('for n in range(10, 0, -2):\n    print(n)', { out: '10\n8\n6\n4\n2', label: '倒數的例子' })}
${tip('為什麼不包含結尾？因為 range(5) 剛好跑 5 次，range(1, 6) 也是跑 6 - 1 = 5 次。這樣算次數很方便，用久了就習慣了。')}
${pit(['想要 1 到 10，卻寫成 <code>range(1, 10)</code>，結果少了 10。', '倒數時忘了第三個數字寫 -1，<code>range(5, 0)</code> 什麼都不會產生。'])}`,
  quiz: { q: '<code>range(2, 8, 2)</code> 會產生哪些數字？', opts: ['2, 4, 6, 8', '2, 4, 6', '2, 3, 4, 5, 6, 7'], ans: 1,
    why: '從 2 開始，每次加 2：2、4、6。下一個是 8，但不包含結尾，所以停在 6。' },
  task: '用 for 迴圈印出 1 到 10，每個數字一行。',
  starter: '# 印出 1 到 10\n',
  hints: ['要從 1 開始、包含 10，range 要寫成 <code>range(1, 11)</code>。', '<code>for n in range(1, 11):</code>，下一行縮排 <code>print(n)</code>。'],
  sol: 'for n in range(1, 11):\n    print(n)\n',
  check: r => {
    if (!uses(r.code, /range\s*\(/)) return '請用 for 和 range() 來產生 1 到 10。';
    const ok = same(r, ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10']);
    if (ok === true) return true;
    const o = lines(r);
    if (o[0] === '0') return '你的程式從 0 開始了。range 的第一個數字寫 1，就會從 1 開始。';
    if (o.length === 9) return '少了 10。range 不包含結尾，所以要寫 range(1, 11)。';
    return ok;
  }
},

{ id: 'sum', title: '累加：用迴圈算總和',
  body: `
<p>迴圈最常見的用途之一是<b>累加</b>：準備一個變數當「存錢筒」，每跑一圈就把東西加進去。</p>
${ex('total = 0\nfor n in range(1, 6):\n    total += n\nprint(total)', { out: '15', notes: [
  ['total = 0', '迴圈開始前，存錢筒先歸零。'],
  ['for n in range(1, 6):', 'n 依序是 1、2、3、4、5。'],
  ['    total += n', '每一圈把 n 加進 total。'],
  ['print(total)', '<b>沒有縮排</b>，迴圈全部跑完後才印一次結果。']
] })}
<h3>用追蹤表看它怎麼運作</h3>
${table(['第幾圈', 'n', 'total 加完之後'], [
  ['開始前', '—', '0'],
  ['第 1 圈', '1', '0 + 1 = 1'],
  ['第 2 圈', '2', '1 + 2 = 3'],
  ['第 3 圈', '3', '3 + 3 = 6'],
  ['第 4 圈', '4', '6 + 4 = 10'],
  ['第 5 圈', '5', '10 + 5 = 15']
])}
<p>這個「先歸零 → 迴圈裡累加 → 迴圈外印出」的模式非常常用，算總分、總金額、總人數都是這樣做。</p>
${pit([
  '把 <code>total = 0</code> 寫在迴圈<b>裡面</b>。這樣每一圈都會先歸零，最後只剩最後一個數字。',
  '把 print 也縮排到迴圈裡，結果每一圈都印一次，印出 1、3、6、10、15。',
  '忘了先寫 <code>total = 0</code>，第一次 total += n 時 total 還不存在，出現 NameError。'
])}`,
  quiz: { q: '如果把範例的 print(total) 也縮排到迴圈裡，會印出什麼？', opts: ['只印 15', '印出 1, 3, 6, 10, 15（五行）', '印出 1, 2, 3, 4, 5（五行）'], ans: 1,
    why: 'print 在迴圈裡就會每圈執行一次，印出每一圈加完之後的 total。' },
  task: '用 for 迴圈計算 1 加到 100 的總和，印出結果（只印最後的答案）。',
  starter: 'total = 0\n# 用 for 迴圈把 1 到 100 加進 total\n\nprint(total)\n',
  hints: ['range 要包含 100，寫成 <code>range(1, 101)</code>。', '迴圈裡寫 <code>total += n</code>，記得縮排。'],
  sol: 'total = 0\nfor n in range(1, 101):\n    total += n\nprint(total)\n',
  check: r => {
    if (!uses(r.code, /\bfor\b/)) return '請用 for 迴圈來累加。';
    const ok = same(r, ['5050']);
    if (ok === true) return true;
    const o = lines(r);
    if (o.length > 1) return `印出了 ${o.length} 行。print(total) 要寫在迴圈外面（不要縮排），只在最後印一次。`;
    if (o[0] === '4950') return '答案是 4950，少加了 100。range 不包含結尾，要寫 range(1, 101)。';
    return ok;
  }
},

{ id: 'forif', title: '迴圈裡放 if',
  body: `
<p>迴圈的每一圈都可以做判斷，只處理符合條件的數字。例如印出 1 到 10 裡面的偶數：</p>
${ex('for n in range(1, 11):\n    if n % 2 == 0:\n        print(n)', { out: '2\n4\n6\n8\n10', notes: [
  ['for n in range(1, 11):', 'n 依序是 1 到 10。'],
  ['    if n % 2 == 0:', '% 是取餘數。n 除以 2 餘數是 0，就代表 n 是偶數。'],
  ['        print(n)', '縮排了<b>兩層</b>（8 格）：它屬於 if，而 if 又屬於 for。']
] })}
<h3>% 取餘數的妙用</h3>
<p>第 1 課學過 <code>%</code> 是取餘數。它很適合用來判斷「是不是某個數的倍數」：</p>
${table(['寫法', '意思'], [
  ['<code>n % 2 == 0</code>', 'n 是偶數（2 的倍數）'],
  ['<code>n % 2 == 1</code>', 'n 是奇數'],
  ['<code>n % 5 == 0</code>', 'n 是 5 的倍數']
])}
<h3>兩層縮排</h3>
<p>if 在 for 裡面，所以 if 縮排一層；if 底下的程式又屬於 if，所以再縮排一層。<b>縮排越多層，代表被包在越裡面</b>。</p>
${pit(['if 底下的 print 只縮排一層，和 if 對齊，結果它變成屬於 for，每一圈都會印。', '把 <code>==</code> 寫成 <code>=</code>。'])}`,
  quiz: { q: '<code>17 % 5</code> 的結果是多少？', opts: ['3', '2', '3.4'], ans: 1,
    why: '17 除以 5 等於 3，餘 2。% 只取餘數，所以是 2。' },
  task: '印出 1 到 30 之間所有 <b>3 的倍數</b>，每個數字一行（3、6、9、……、30）。',
  starter: '# 印出 1 到 30 之間 3 的倍數\n',
  hints: ['先寫 <code>for n in range(1, 31):</code>。', '迴圈裡用 <code>if n % 3 == 0:</code> 判斷，再縮排印出 n。另一種寫法是 <code>range(3, 31, 3)</code>，也可以。'],
  sol: 'for n in range(1, 31):\n    if n % 3 == 0:\n        print(n)\n',
  check: r => {
    if (!uses(r.code, /\bfor\b/)) return '請用 for 迴圈來找出 3 的倍數。';
    return same(r, ['3', '6', '9', '12', '15', '18', '21', '24', '27', '30']);
  }
},

{ id: 'table', title: '綜合練習：乘法表產生器',
  body: `
<p>把學過的東西組合起來：用 <b>input()</b> 讀入數字、用 <b>for 迴圈</b>重複、用 <b>f-string</b> 排出漂亮的格式。</p>
${ex('n = int(input("想看幾的倍數？"))\nfor i in range(1, 6):\n    print(f"{n} 的 {i} 倍是 {n * i}")', { stdin: ['4'], out: '想看幾的倍數？4\n4 的 1 倍是 4\n4 的 2 倍是 8\n4 的 3 倍是 12\n4 的 4 倍是 16\n4 的 5 倍是 20', notes: [
  ['n = int(input(…))', '讀入一個整數，存進 n。'],
  ['for i in range(1, 6):', 'i 依序是 1 到 5。'],
  ['f"{n} 的 {i} 倍是 {n * i}"', '大括號裡可以直接放算式 n * i。']
] })}
<p>這個程式只有 3 行，卻能印出任何數字的倍數。這就是迴圈加上變數的威力。</p>
${tip('寫比較長的程式前，先用註解列出步驟，例如「# 1. 讀入數字」「# 2. 迴圈 1 到 9」「# 3. 印出算式」，再一步一步填上程式。')}`,
  stdin: ['7'],
  task: '讀入一個整數 n，印出 n 的乘法表，從 1 到 9，格式是 <code>7 x 1 = 7</code>（x 是英文小寫字母 x，前後各有一個空格）。',
  starter: '# 1. 讀入整數 n\n\n# 2. 用 for 迴圈印出 n x 1 到 n x 9\n',
  hints: ['讀入：<code>n = int(input("請輸入數字："))</code>。', '迴圈：<code>for i in range(1, 10):</code>。', '印出：<code>print(f"{n} x {i} = {n * i}")</code>，記得縮排。'],
  sol: 'n = int(input("請輸入數字："))\nfor i in range(1, 10):\n    print(f"{n} x {i} = {n * i}")\n',
  check: (r, h) => {
    const t = k => Array.from({ length: 9 }, (_, i) => `${k} x ${i + 1} = ${k * (i + 1)}`);
    return io(r.code, h, [[['7'], t(7)], [['3'], t(3)], [['12'], t(12)]]);
  }
}

]});
}
