{
const { ex, pit, tip, terms, table, lines, same, uses, cases, io } = PY;

PY.L.push({ id: 'list', title: '串列 list：一次存很多資料', short: '串列', steps: [

{ id: 'index', title: '建立串列與索引',
  body: `
<p>一個變數只能放一筆資料。如果全班有 30 個人的成績，難道要建立 30 個變數嗎？當然不用。Python 的<b>串列</b>（list）可以把<b>很多筆資料按照順序</b>放在同一個變數裡。</p>
<p>可以把串列想成一排<b>有編號的置物櫃</b>：每一格放一筆資料，用編號就能拿到指定那一格的東西。</p>
${ex('fruits = ["蘋果", "香蕉", "芭樂"]\nprint(fruits)\nprint(fruits[0])\nprint(fruits[2])', { out: "['蘋果', '香蕉', '芭樂']\n蘋果\n芭樂", notes: [
  ['[ ]', '中括號圍起來的就是串列。'],
  ['"蘋果", "香蕉", "芭樂"', '裡面的資料用逗號隔開，每一筆叫做一個「元素」。'],
  ['print(fruits)', '印出整個串列，會連中括號和引號一起顯示。'],
  ['fruits[0]', '在串列名稱後面加 [編號]，就能拿到那一格。編號叫做「<b>索引</b>」。'],
  ['fruits[2]', '索引 2 是第三格「芭樂」。']
] })}
<h3>索引從 0 開始</h3>
${table(['元素', '"蘋果"', '"香蕉"', '"芭樂"'], [
  ['索引', '0', '1', '2'],
  ['反過來的索引', '-3', '-2', '-1']
])}
<p>和 range 一樣，Python 的索引<b>從 0 開始數</b>，所以第一個元素是 <code>[0]</code>，第三個是 <code>[2]</code>。</p>
<p>索引也可以是負數，表示<b>從後面數回來</b>：<code>[-1]</code> 是最後一個，<code>[-2]</code> 是倒數第二個。不知道串列有多長時，用 [-1] 拿最後一個非常方便。</p>
<h3>len()：串列有幾個元素</h3>
${ex('scores = [78, 92, 65]\nprint(len(scores))\nprint(scores[-1])', { out: '3\n65' })}
${pit(['以為第一個元素是 <code>[1]</code>。第一個是 <code>[0]</code>。', '索引超出範圍：只有 3 個元素卻用 <code>[3]</code>，會出現 IndexError。', '用小括號 <code>fruits(0)</code>，要用中括號 <code>fruits[0]</code>。'])}
${terms([['串列（list）', '用中括號把很多筆資料依序放在一起。'], ['元素', '串列裡的每一筆資料。'], ['索引', '元素的編號，從 0 開始。'], ['len()', '算出串列裡有幾個元素。']])}`,
  quiz: { q: '<code>colors = ["紅", "綠", "藍", "黃"]</code>，<code>colors[1]</code> 是什麼？', opts: ['紅', '綠', '藍'], ans: 1,
    why: '索引從 0 開始：[0] 是紅、[1] 是綠。' },
  task: '有一個成績串列 <code>scores</code>。依序印出三行：<b>第一個</b>分數、<b>最後一個</b>分數、<b>總共有幾個</b>分數。要用索引和 len() 取值，系統會換一組不同的成績測試。',
  starter: 'scores = [78, 92, 65, 88]\n# 1. 第一個分數\n# 2. 最後一個分數\n# 3. 共有幾個分數\n',
  hints: ['第一個：<code>print(scores[0])</code>。', '最後一個用負數索引：<code>print(scores[-1])</code>。', '有幾個：<code>print(len(scores))</code>。'],
  sol: 'scores = [78, 92, 65, 88]\nprint(scores[0])\nprint(scores[-1])\nprint(len(scores))\n',
  check: async (r, h) => {
    const ok = same(r, ['78', '88', '4']);
    if (ok !== true) return ok;
    return cases(r.code, h, 'scores', [['[50, 60, 70, 80, 90, 100]', ['50', '100', '6']]]);
  }
},

{ id: 'change', title: '修改、新增、刪除元素',
  body: `
<p>串列建立之後還可以隨時修改。這是串列最好用的地方：購物清單可以加東西、待辦事項做完可以刪掉。</p>
${ex('todo = ["寫作業", "洗碗"]\ntodo.append("倒垃圾")\nprint(todo)\ntodo[1] = "洗衣服"\nprint(todo)\ntodo.remove("寫作業")\nprint(todo)', { out: "['寫作業', '洗碗', '倒垃圾']\n['寫作業', '洗衣服', '倒垃圾']\n['洗衣服', '倒垃圾']", notes: [
  ['todo.append("倒垃圾")', 'append（附加）：把新元素加到串列的<b>最後面</b>。'],
  ['todo[1] = "洗衣服"', '用索引指定，把第二格換成新的值，就像替變數換值一樣。'],
  ['todo.remove("寫作業")', 'remove（移除）：刪掉<b>第一個</b>等於「寫作業」的元素。']
] })}
<h3>常用的串列操作</h3>
${table(['寫法', '作用'], [
  ['<code>串列.append(x)</code>', '把 x 加到最後面'],
  ['<code>串列[i] = x</code>', '把第 i 格換成 x'],
  ['<code>串列.remove(x)</code>', '刪掉第一個等於 x 的元素'],
  ['<code>串列.pop()</code>', '刪掉並拿出最後一個元素'],
  ['<code>x in 串列</code>', '檢查 x 在不在串列裡，結果是 True 或 False']
])}
<p><code>todo.append(...)</code> 這種「變數名稱 + 點 + 動作」的寫法，意思是「<b>對這個串列做某件事</b>」。點後面接的動作叫做<b>方法</b>（method），是專門屬於串列的函式。</p>
${ex('bag = ["鉛筆", "橡皮擦"]\nif "尺" in bag:\n    print("有帶尺")\nelse:\n    print("忘了帶尺")', { out: '忘了帶尺', label: 'in 的例子' })}
${pit(['寫成 <code>todo = todo.append("x")</code>。append 會直接修改串列，但它本身不會回傳東西，這樣寫反而會讓 todo 變成 None。直接寫 <code>todo.append("x")</code> 就好。', 'remove 一個不存在的元素，會出現 ValueError。'])}
${terms([['方法', '寫在「變數.」後面的函式，用來操作那個變數，例如 append、remove。']])}`,
  quiz: { q: '執行完下面的程式，<code>nums</code> 是什麼？', code: 'nums = [1, 2]\nnums.append(3)\nnums[0] = 9', opts: ['[1, 2, 3]', '[9, 2, 3]', '[9, 2]'], ans: 1,
    why: 'append 加入 3 變成 [1, 2, 3]；再把索引 0 換成 9，變成 [9, 2, 3]。' },
  task: '購物清單 <code>shopping</code> 一開始是 <code>["牛奶", "雞蛋", "麵包"]</code>。請依序：(1) 把<b>第一項</b>改成 <code>"豆漿"</code>；(2) 用 append 加上 <code>"吐司"</code>；(3) 用 remove 刪掉 <code>"雞蛋"</code>；最後 <code>print(shopping)</code>。',
  starter: 'shopping = ["牛奶", "雞蛋", "麵包"]\n# 1. 第一項改成豆漿\n# 2. 加上吐司\n# 3. 刪掉雞蛋\nprint(shopping)\n',
  hints: ['第一項的索引是 0：<code>shopping[0] = "豆漿"</code>。', '<code>shopping.append("吐司")</code>，然後 <code>shopping.remove("雞蛋")</code>。'],
  sol: 'shopping = ["牛奶", "雞蛋", "麵包"]\nshopping[0] = "豆漿"\nshopping.append("吐司")\nshopping.remove("雞蛋")\nprint(shopping)\n',
  check: r => {
    const want = ['豆漿', '麵包', '吐司'];
    const s = r.vars.shopping;
    if (!Array.isArray(s)) return 'shopping 應該還是一個串列。注意不要寫成 shopping = shopping.append(…)。';
    if (JSON.stringify(s) !== JSON.stringify(want)) return `shopping 最後應該是 ['豆漿', '麵包', '吐司']，你的是 [${s.map(x => `'${x}'`).join(', ')}]。`;
    if (!uses(r.code, /\.append\s*\(/) || !uses(r.code, /\.remove\s*\(/)) return '結果對了！不過這一步請練習用 append() 和 remove()。';
    return same(r, ["['豆漿', '麵包', '吐司']"]);
  }
},

{ id: 'loop', title: '用 for 走訪串列',
  body: `
<p>第 5 課的 for 迴圈不只能搭配 range，也可以直接<b>走過串列裡的每一個元素</b>：</p>
${ex('names = ["小明", "小美", "阿華"]\nfor name in names:\n    print(f"{name}，早安！")', { out: '小明，早安！\n小美，早安！\n阿華，早安！', notes: [
  ['for name in names:', '從 names 的第一個元素開始，每一圈把一個元素放進 name。'],
  ['    print(…)', '第一圈 name 是小明，第二圈是小美，第三圈是阿華。串列有幾個元素，迴圈就跑幾圈。']
] })}
<p>這比用索引 <code>names[0]</code>、<code>names[1]</code>⋯⋯ 一個一個拿方便多了，而且不管串列有多長都能用。</p>
<h3>走訪 + 累加</h3>
<p>結合第 5 課的累加技巧，就能算出串列裡所有數字的總和：</p>
${ex('steps = [3200, 5800, 4100]\ntotal = 0\nfor s in steps:\n    total += s\nprint(f"三天總共走了 {total} 步")', { out: '三天總共走了 13100 步' })}
${tip('變數名稱的慣例：串列用複數（names、scores），迴圈裡的單個元素用單數（name、score），讀起來很自然：「for name in names」就是「對名單裡的每一個名字」。')}
${pit(['把迴圈變數和串列取成同一個名字，例如 <code>for names in names</code>，會把串列蓋掉。'])}`,
  quiz: { q: '下面的程式會印出什麼？', code: 'total = 0\nfor n in [2, 4, 6]:\n    total += n\nprint(total)', opts: ['6', '12', '246'], ans: 1,
    why: '0 + 2 + 4 + 6 = 12。print 在迴圈外面，只印一次最後的結果。' },
  task: '有一個價格串列 <code>prices</code>。用 for 迴圈把所有價格加起來，印出 <code>總共 250 元</code>（數字依照串列內容計算）。這一步請不要用 sum()，練習自己寫累加。',
  starter: 'prices = [55, 30, 120, 45]\ntotal = 0\n# 用 for 迴圈把每個價格加進 total\n\nprint(f"總共 {total} 元")\n',
  hints: ['<code>for p in prices:</code>，迴圈裡縮排寫 <code>total += p</code>。'],
  sol: 'prices = [55, 30, 120, 45]\ntotal = 0\nfor p in prices:\n    total += p\nprint(f"總共 {total} 元")\n',
  check: async (r, h) => {
    if (!uses(r.code, /\bfor\b/)) return '請用 for 迴圈走過 prices 的每一個價格。';
    if (uses(r.code, /\bsum\s*\(/)) return '答案也許對了，但這一步要練習自己用 for 累加，請先不要用 sum()。下一步就會教 sum()。';
    const ok = same(r, ['總共 250 元']);
    if (ok !== true) return ok;
    return cases(r.code, h, 'prices', [['[10, 20]', ['總共 30 元']], ['[]', ['總共 0 元']]]);
  }
},

{ id: 'builtin', title: '好用的內建函式：sum、max、min',
  body: `
<p>算總和、找最大最小值這些事情太常見了，所以 Python 已經準備好現成的函式，一行就能完成：</p>
${table(['函式', '作用', '<code>[3, 8, 5]</code> 的結果'], [
  ['<code>len(串列)</code>', '有幾個元素', '3'],
  ['<code>sum(串列)</code>', '全部加起來', '16'],
  ['<code>max(串列)</code>', '最大值', '8'],
  ['<code>min(串列)</code>', '最小值', '3'],
  ['<code>sorted(串列)</code>', '由小到大排好的新串列', '[3, 5, 8]']
])}
${ex('scores = [78, 92, 65, 88]\nprint("最高分：", max(scores))\nprint("最低分：", min(scores))\naverage = sum(scores) / len(scores)\nprint("平均：", average)', { out: '最高分： 92\n最低分： 65\n平均： 80.75', notes: [
  ['max(scores)', '找出最大的數字 92。'],
  ['sum(scores) / len(scores)', '平均 = 總和 ÷ 個數。總和 323，個數 4，得到 80.75。']
] })}
<p>上一步你自己寫的累加，其實就是 sum() 在做的事。了解原理之後再用現成的工具，遇到特殊需求（例如只加總及格的分數）時，就知道怎麼自己寫。</p>
${tip('平均值通常有小數。如果想四捨五入到小數點後 1 位，可以用 <code>round(average, 1)</code>。')}
${pit(['串列是空的時候用 max() 或 min() 會出現 ValueError；算平均時除以 len() 也會因為除以 0 而出錯。'])}`,
  quiz: { q: '<code>sum([10, 20, 30]) / len([10, 20, 30])</code> 是多少？', opts: ['20.0', '60', '3'], ans: 0,
    why: '總和 60 除以個數 3，等於 20.0。用 / 除法，結果一定帶小數點。' },
  task: '有一個成績串列 <code>scores</code>。依序印出三行：<code>最高分：92</code>、<code>最低分：65</code>、<code>平均：80.75</code>（冒號是全形，冒號後面沒有空格；數字依照串列內容計算）。',
  starter: 'scores = [78, 92, 65, 88]\n# 用 max、min、sum、len 算出結果，用 f-string 印出\n',
  hints: ['用 f-string 才能控制冒號後面沒有空格：<code>print(f"最高分：{max(scores)}")</code>。', '平均：<code>print(f"平均：{sum(scores) / len(scores)}")</code>。'],
  sol: 'scores = [78, 92, 65, 88]\nprint(f"最高分：{max(scores)}")\nprint(f"最低分：{min(scores)}")\nprint(f"平均：{sum(scores) / len(scores)}")\n',
  check: async (r, h) => {
    const ok = same(r, ['最高分：92', '最低分：65', '平均：80.75']);
    if (ok !== true) return ok;
    return cases(r.code, h, 'scores', [['[60, 70, 80]', ['最高分：80', '最低分：60', '平均：70.0']]]);
  }
},

{ id: 'collect', title: '綜合練習：收集成績',
  body: `
<p>串列也可以從空的開始，用迴圈和 input() 一筆一筆把資料<b>收集</b>進來：</p>
${ex('foods = []\nfor i in range(3):\n    food = input(f"第 {i + 1} 樣想吃的東西：")\n    foods.append(food)\nprint(f"你想吃：{foods}")\nprint(f"共 {len(foods)} 樣")', { stdin: ['拉麵', '咖哩', '鬆餅'], out: "第 1 樣想吃的東西：拉麵\n第 2 樣想吃的東西：咖哩\n第 3 樣想吃的東西：鬆餅\n你想吃：['拉麵', '咖哩', '鬆餅']\n共 3 樣", notes: [
  ['foods = []', '空的中括號：建立一個空串列，等一下再把東西放進去。'],
  ['for i in range(3):', '跑 3 圈，每圈讀一樣食物。'],
  ['foods.append(food)', '把剛讀到的食物加進串列。'],
  ['f"第 {i + 1} 樣…"', 'i 從 0 開始，加 1 才會顯示成第 1、2、3 樣。']
] })}
<p>資料收集好之後，就能用前面學的方法處理：走訪、加總、找最大值、計算符合條件的數量。</p>
${tip('這一題的步驟：<b>1.</b> 讀入人數 n；<b>2.</b> 用 for 迴圈讀 n 個成績，存進串列；<b>3.</b> 再走訪一次串列，數一數有幾個大於等於 60。也可以在步驟 2 讀進來時就順便數。')}`,
  stdin: ['4', '78', '45', '90', '59'],
  task: '先讀入人數 <code>n</code>，再讀入 n 個成績（整數）存進串列 <code>scores</code>。最後印出 <code>及格人數：2</code>（60 分以上算及格，數字依照輸入計算）。「輸入資料」第一行是人數，後面每一行是一個成績。',
  starter: 'n = int(input("有幾位同學？"))\nscores = []\n# 1. 用 for 迴圈讀入 n 個成績，加進 scores\n\n# 2. 算出及格的人數\n\n# 3. 印出：及格人數：○\n',
  hints: ['讀成績：<code>for i in range(n):</code>，迴圈裡 <code>scores.append(int(input("成績：")))</code>。', '數及格人數：準備 <code>count = 0</code>，再 <code>for s in scores:</code>，<code>if s &gt;= 60:</code> 就 <code>count += 1</code>。', '最後 <code>print(f"及格人數：{count}")</code>。'],
  sol: 'n = int(input("有幾位同學？"))\nscores = []\nfor i in range(n):\n    scores.append(int(input("成績：")))\ncount = 0\nfor s in scores:\n    if s >= 60:\n        count += 1\nprint(f"及格人數：{count}")\n',
  check: (r, h) => io(r.code, h, [
    [['4', '78', '45', '90', '59'], ['及格人數：2']],
    [['3', '60', '61', '10'], ['及格人數：2']],
    [['1', '30'], ['及格人數：0']],
    [['5', '100', '99', '98', '97', '96'], ['及格人數：5']]
  ])
}

]});
}
