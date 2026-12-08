{
const { ex, pit, tip, terms, table, lines, has, same, uses } = PY;

PY.L.push({ id: 'var', title: '變數：幫資料取名字', short: '變數', steps: [

{ id: 'create', title: '變數是什麼',
  body: `
<p>寫程式時，我們常需要把資料<b>先記下來，等一下再用</b>。例如使用者的名字、商品的價錢、遊戲的分數。Python 用<b>變數</b>來記住資料。</p>
<p>你可以把變數想成一個<b>貼了名字標籤的盒子</b>：把資料放進盒子，之後只要說出標籤上的名字，就能拿到盒子裡的東西。</p>
${ex('name = "小明"\nprint(name)', { out: '小明', notes: [
  ['name', '變數的名字，也就是盒子上的標籤。名字是你自己取的。'],
  ['=', '把右邊的東西放進左邊的盒子。這不是數學的「等於」，而是「存進去」的意思。'],
  ['"小明"', '要存進去的資料，叫做「值」。'],
  ['print(name)', 'name 沒有加引號，所以 Python 會去找名叫 name 的盒子，印出裡面裝的「小明」。']
] })}
<h3>有沒有引號，差很多</h3>
${ex('name = "小明"\nprint(name)\nprint("name")', { out: '小明\nname' })}
<p>第 2 行印出盒子裡的東西「小明」；第 3 行的 name 有引號，所以只是一段文字，照抄印出「name」這四個英文字母。這就是上一課「引號裡照抄」的規則。</p>
<h3>讀程式的順序：先看等號右邊</h3>
<p>遇到 <code>=</code> 時，Python 會<b>先把右邊算出來，再存進左邊</b>。所以 <code>age = 15 + 1</code> 會先算出 16，然後把 16 存進 age。</p>
<h3>為什麼要用變數？</h3>
<ul>
<li><b>不用重複打同樣的資料</b>：名字只要打一次，之後到處都能用。</li>
<li><b>程式比較好懂</b>：看到 <code>price * count</code>，比看到 <code>55 * 4</code> 更容易知道在算什麼。</li>
<li><b>好修改</b>：資料變了，只要改存進去的那一行。</li>
</ul>
${pit([
  '想印出變數的內容，卻加了引號：<code>print("name")</code> 只會印出 name 這幾個字。',
  '在建立變數之前就使用它。程式由上往下執行，第 1 行用到 age、第 2 行才寫 <code>age = 16</code>，就會出現 NameError。',
  '大小寫不一致。<code>Name</code> 和 <code>name</code> 是兩個不同的變數。'
])}
${terms([
  ['變數', '有名字的盒子，用來存放資料。'],
  ['值', '存在變數裡的資料，例如 "小明" 或 16。'],
  ['指定（賦值）', '用 = 把值存進變數的動作。']
])}`,
  quiz: { q: '下面的程式會印出什麼？', code: 'x = 5\nprint("x")', opts: ['5', 'x', '出現錯誤'], ans: 1,
    why: '"x" 有引號，是一段文字，照抄印出 x。想印出 5 要寫 print(x)。' },
  task: '建立一個變數 <code>age</code>，存入你的年齡（數字不加引號），再用 <code>print()</code> 把它印出來。',
  starter: '# 第一行：建立 age 變數\n# 第二行：把 age 印出來\n',
  hints: ['第一行寫 <code>age = 16</code>（換成你的年齡）。', '第二行寫 <code>print(age)</code>，括號裡不要加引號。'],
  sol: 'age = 16\nprint(age)\n',
  check: r => {
    const a = r.vars.age, t = r.types.age;
    if (t === undefined) return '找不到 age 變數。請確認有寫 age = 數字，而且名字全部小寫。';
    if (t === 'str') return 'age 現在存的是文字（有引號）。數字不需要引號，寫成 age = 16 就好。';
    if (t !== 'int' && t !== 'float') return 'age 裡應該存一個數字。';
    return has(r, String(a)) || '變數建好了！記得用 print(age) 把它印出來。';
  }
},

{ id: 'naming', title: '變數的命名規則',
  body: `
<p>變數的名字可以自己取，但要遵守幾條規則，不然 Python 會看不懂：</p>
${table(['規則', '可以', '不行'], [
  ['只能用英文字母、數字、底線 _', '<code>score</code>、<code>score2</code>', '<code>score!</code>、<code>my-score</code>'],
  ['不能用數字開頭', '<code>player1</code>', '<code>1player</code>'],
  ['不能有空格，多個字用底線連起來', '<code>my_name</code>', '<code>my name</code>'],
  ['不能用 Python 自己的關鍵字', '<code>if_ok</code>', '<code>if</code>、<code>for</code>、<code>True</code>'],
  ['大小寫不同就是不同的變數', '<code>age</code> 和 <code>Age</code> 是兩個變數', '']
])}
<p>除了規則，還有一個好習慣：<b>取一看就懂的名字</b>。<code>price</code> 比 <code>p</code> 好懂，<code>student_count</code> 比 <code>sc</code> 好懂。Python 的慣例是全部小寫，用底線連接單字，例如 <code>total_price</code>。</p>
${tip('Python 其實允許用中文當變數名稱，例如 <code>分數 = 90</code>。但大部分的程式和教學都用英文，養成用英文取名的習慣，以後看別人的程式會比較順。')}
${tip('不要用 <code>print</code> 當變數名稱。寫了 <code>print = 5</code> 之後，print 這台機器就被蓋掉，不能再用來印東西了。', '特別注意')}
${pit([
  '名字中間有空格，例如 <code>my name = "小明"</code>，會出現 SyntaxError（語法錯誤）。',
  '數字開頭，例如 <code>2nd = 90</code>，也會出現 SyntaxError。',
  '建立時用 <code>score</code>，使用時打成 <code>Score</code> 或 <code>scroe</code>，會出現 NameError。'
])}`,
  quiz: { q: '下面哪一個是合法的變數名稱？', opts: ['<code>total price</code>', '<code>3rd_place</code>', '<code>total_price</code>'], ans: 2,
    why: 'total price 中間有空格，3rd_place 用數字開頭，都不合法。total_price 用底線連接，是 Python 慣用的寫法。' },
  task: '下面這段程式的變數名稱有錯，所以執行會出錯。修正變數名稱，讓程式順利印出 <code>小明</code> 和 <code>90</code>（每個變數建立和使用的地方都要改）。',
  starter: 'my name = "小明"\n2nd_score = 90\nprint(my name)\nprint(2nd_score)\n',
  hints: ['先按一次執行，看錯誤訊息指出第幾行有問題。', '<code>my name</code> 中間的空格改成底線：<code>my_name</code>。', '<code>2nd_score</code> 不能數字開頭，可以改成 <code>score_2nd</code> 或 <code>second_score</code>。建立和 print 的地方都要改成一樣的名字。'],
  sol: 'my_name = "小明"\nsecond_score = 90\nprint(my_name)\nprint(second_score)\n',
  check: r => {
    const ok = same(r, ['小明', '90']);
    if (ok !== true) return ok;
    const v = Object.values(r.vars);
    return (v.includes('小明') && v.includes(90)) || '印出來的結果對了！不過請保留兩個變數，把「小明」和 90 存在變數裡再印出來。';
  }
},

{ id: 'calc', title: '用變數來計算',
  body: `
<p>變數裡存的是數字時，可以直接拿來計算，算出來的結果也能存進另一個變數。</p>
${ex('price = 45\ncount = 3\ntotal = price * count\nprint(total)', { out: '135', notes: [
  ['price = 45', '把單價 45 存進 price。'],
  ['count = 3', '把數量 3 存進 count。'],
  ['total = price * count', '先算右邊：拿出 price（45）和 count（3）相乘得到 135，再存進 total。'],
  ['print(total)', '印出 total 裡的 135。']
] })}
<h3>變數的好處：改一個地方就好</h3>
<p>如果價錢從 45 元漲到 50 元，只要把第一行改成 <code>price = 50</code>，其他行完全不用動，結果會自動變成 150。試著按「放進編輯器」，改改看 price 或 count 再執行。</p>
${tip('程式很長的時候，把重要的數字放在開頭的變數裡（例如單價、稅率），要改的時候一眼就能找到。')}
${pit([
  '用了還沒建立的變數，例如打錯成 <code>totla</code>。',
  '把變數名稱加上引號，<code>"price" * count</code> 會變成把文字 price 重複 3 次，而不是計算金額。'
])}`,
  task: '一杯珍珠奶茶 55 元，你要買 4 杯。用 <code>price</code> 和 <code>count</code> 兩個變數算出總金額，存進 <code>total</code>，再印出 <code>total</code>。',
  starter: 'price = 55\ncount = 4\n# 算出 total，再印出來\n',
  hints: ['總金額是單價乘以杯數：<code>total = price * count</code>。', '最後一行是 <code>print(total)</code>。'],
  sol: 'price = 55\ncount = 4\ntotal = price * count\nprint(total)\n',
  check: async (r, h) => {
    if (r.types.total === undefined) return '找不到 total 變數。請寫 total = …，把算出來的金額存進去。';
    if (r.vars.total !== 220) return `total 現在是 ${r.vars.total}，應該是 55 × 4 = 220。`;
    if (!uses(r.code, /total\s*=.*(price.*count|count.*price)/)) return '答案對了！不過請用 price 和 count 這兩個變數來算，不要直接寫 220。';
    if (!has(r, '220')) return '算好了，記得用 print(total) 把結果印出來。';
    return PY.cases(r.code, h, 'price', [['60', ['240']]]);
  }
},

{ id: 'fstring', title: 'f-string：把變數放進句子裡',
  body: `
<p>我們常常想把變數放進一句話裡，例如「小美今年 16 歲」。初學者通常會這樣寫，試著執行看看：</p>
${ex('name = "小美"\nage = 16\nprint(name + "今年" + age + "歲")', { label: '會出錯的寫法' })}
<p>會出現 <code>TypeError</code>。上一課提過，兩段<b>文字</b>用 + 會接在一起；但 age 裡存的是<b>數字</b> 16，Python 不知道文字和數字要怎麼「相加」，所以停下來報錯。</p>
<h3>解法：f-string</h3>
<p>在引號前面加一個英文字母 <code>f</code>，引號裡就可以用大括號 <code>{ }</code> 放變數。Python 會把 <code>{變數名稱}</code> 換成變數裡的值，不管它是文字還是數字。</p>
${ex('name = "小美"\nage = 16\nprint(f"我叫{name}，今年 {age} 歲")', { label: '改用 f-string', out: '我叫小美，今年 16 歲', notes: [
  ['f"', '引號前面的 f 是開關，代表「這段文字裡有變數要替換」。f 和引號中間不能有空格。'],
  ['{name}', '會被換成 name 裡的值「小美」。'],
  ['{age}', '會被換成 age 裡的值 16。']
] })}
<p>大括號裡也可以放算式，例如 <code>f"明年就 {age + 1} 歲了"</code> 會印出「明年就 17 歲了」。</p>
${tip('也可以用逗號：<code>print(name, "今年", age, "歲")</code>，但逗號會自動加空格，不好控制。f-string 最直覺，也是現在最常用的寫法。')}
${pit([
  '忘了加 f：<code>print("{name}你好")</code> 會原封不動印出 {name}你好。',
  '大括號裡的變數名稱打錯，會出現 NameError。',
  'f 加在引號裡面，寫成 <code>"f{name}"</code>。f 要放在引號的前面。'
])}`,
  quiz: { q: '下面的程式會印出什麼？', code: 'name = "小美"\nprint("{name}你好")', opts: ['小美你好', '{name}你好', '出現錯誤'], ans: 1,
    why: '引號前面沒有 f，所以 {name} 只是普通的文字，不會被替換。要寫成 print(f"{name}你好")。' },
  task: '用 f-string 印出 <code>小美的蛋糕要插 16 根蠟燭</code>。名字和數字都要用變數，不要直接寫死在句子裡。',
  starter: 'name = "小美"\nage = 16\n# 用 f-string 印出：小美的蛋糕要插 16 根蠟燭\n',
  hints: ['開頭是 <code>print(f"</code>，引號前面那個 f 很重要。', '<code>{name}</code> 會變成小美，<code>{age}</code> 會變成 16。', '完整寫法：<code>print(f"{name}的蛋糕要插 {age} 根蠟燭")</code>'],
  sol: 'name = "小美"\nage = 16\nprint(f"{name}的蛋糕要插 {age} 根蠟燭")\n',
  check: async (r, h) => {
    const ok = same(r, ['小美的蛋糕要插 16 根蠟燭']);
    if (ok !== true) return ok;
    if (!uses(r.code, /f["']/)) return '句子對了！這一步請練習用 f-string，在引號前面加上 f。';
    const r2 = await h.runWith(r.code, 'name', '"阿明"');
    if (!r2) return '請保留 name = "小美" 這一行，系統會換一個名字來測試。';
    if (!lines(r2).some(x => x.includes('阿明'))) return `系統把 name 換成「阿明」測試時，你的程式印出「${PY.show(lines(r2))}」。名字沒有跟著變，代表句子裡的「小美」是直接寫死的，請改用 {name}。`;
    const r3 = await h.runWith(r.code, 'age', '20');
    if (r3 && !lines(r3).some(x => x.includes('20'))) return '系統把 age 換成 20 測試時，句子裡的數字沒有跟著變，請改用 {age}。';
    return true;
  }
},

{ id: 'update', title: '更新變數的值',
  body: `
<p>變數之所以叫「變」數，是因為裡面的值<b>可以改變</b>。把新的值存進同一個變數，舊的值就會被取代。</p>
${ex('score = 60\nscore = score + 10\nprint(score)', { out: '70', notes: [
  ['score = 60', 'score 裡放進 60。'],
  ['score = score + 10', '先算右邊：拿出 score 現在的值 60，加 10 得到 70，再存回 score。舊的 60 被換掉了。'],
  ['print(score)', '印出現在的值 70。']
] })}
<p>第 2 行在數學上看起來很奇怪（score 怎麼會等於 score + 10？），但別忘了，<code>=</code> 的意思是「把右邊的結果存進左邊」，不是數學的等於。</p>
<h3>用追蹤表看懂程式</h3>
<p>看不懂程式時，有一個很好用的方法：拿紙筆，一行一行記下每個變數現在的值。</p>
${ex('money = 100\nmoney = money - 30\nmoney = money * 2\nprint(money)', { out: '140' })}
${table(['執行到', 'money 的值'], [
  ['<code>money = 100</code>', '100'],
  ['<code>money = money - 30</code>', '70'],
  ['<code>money = money * 2</code>', '140']
])}
<h3>簡寫</h3>
<p>「拿自己的值來計算再存回自己」太常用了，所以 Python 有簡寫：</p>
${table(['簡寫', '等於', '意思'], [
  ['<code>x += 5</code>', '<code>x = x + 5</code>', '增加 5'],
  ['<code>x -= 5</code>', '<code>x = x - 5</code>', '減少 5'],
  ['<code>x *= 2</code>', '<code>x = x * 2</code>', '變成兩倍']
])}
${pit([
  '寫成 <code>score + 10</code> 卻沒有存回去。算出來的結果沒有存進任何變數，score 還是原本的值。',
  '把 <code>+=</code> 寫成 <code>=+</code>。<code>x =+ 5</code> 的意思是「x 變成正 5」，不是增加 5。'
])}`,
  quiz: { q: '執行完下面的程式，x 是多少？', code: 'x = 3\nx = x * 2\nx += 1', opts: ['3', '6', '7'], ans: 2,
    why: 'x 一開始是 3；乘 2 變成 6；再加 1 變成 7。' },
  task: '存款 <code>money</code> 一開始是 1000 元，每個月存 500 元。用 <code>+=</code> 或 <code>money = money + …</code> 算出存了 3 個月後的金額，並印出來。',
  starter: 'money = 1000\n# 存 3 個月，每個月存 500 元\n\nprint(money)\n',
  hints: ['可以寫三行 <code>money += 500</code>，代表存了三次。', '也可以用一行：<code>money += 500 * 3</code>。'],
  sol: 'money = 1000\nmoney += 500\nmoney += 500\nmoney += 500\nprint(money)\n',
  check: r => {
    if (r.vars.money !== 2500) return `money 現在是 ${r.vars.money}，存 3 個月後應該是 1000 + 500 × 3 = 2500。`;
    if (!uses(r.code, /money\s*(\+=|=\s*money)/)) return '數字對了！不過請用 += 或 money = money + … 來更新，不要直接寫 2500。';
    return same(r, ['2500']);
  }
}

]});
}
