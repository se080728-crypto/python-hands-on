{
const { ex, pit, tip, terms, table, lines, same, uses, after, near } = PY;
const fnMissing = (r, name) => r.types[name] === 'function' ? null : `找不到 ${name} 這個函式。請用 def ${name}(…): 定義它，名字要完全一樣。`;

PY.L.push({ id: 'def', title: '函式：打造自己的工具', short: '函式', steps: [

{ id: 'def', title: '用 def 定義函式',
  body: `
<p>我們已經用過很多 Python 內建的函式：print()、input()、len()、int()⋯⋯。它們都是「有名字、會幫你做某件事的工具」。現在你也可以<b>自己打造工具</b>了！</p>
<p>把一段常用的程式包起來、取一個名字，之後只要喊名字就能執行整段程式，這就是<b>定義函式</b>。</p>
${ex('def say_hello():\n    print("哈囉！")\n    print("歡迎來到 Python 教室")\n\nsay_hello()\nsay_hello()', { out: '哈囉！\n歡迎來到 Python 教室\n哈囉！\n歡迎來到 Python 教室', notes: [
  ['def', 'define（定義）的縮寫，表示「我要打造一個新工具」。'],
  ['say_hello', '函式的名字，命名規則和變數一樣。'],
  ['()', '括號，等一下會在這裡放「參數」。現在先空著。'],
  [':', '冒號，下面縮排的程式就是這個函式要做的事。'],
  ['say_hello()', '呼叫函式：名字加括號，就會執行函式裡的所有程式。呼叫兩次就執行兩次。']
] })}
<h3>定義不等於執行</h3>
<p>這是初學者最容易誤會的地方：<code>def</code> 那一段只是<b>告訴 Python「有這樣一個工具」</b>，並不會馬上執行。要等到程式後面寫了 <code>say_hello()</code> <b>呼叫</b>它，裡面的程式才會跑。</p>
<p>就像把食譜寫在筆記本上，不代表菜已經煮好了；要真的照著做（呼叫）才會有菜。</p>
<h3>為什麼要用函式？</h3>
<ul><li><b>不用重複寫</b>：同一段程式要用很多次，只要寫一次。</li><li><b>好修改</b>：要改內容時只改函式裡面，所有呼叫的地方都會一起變。</li><li><b>好閱讀</b>：取個好名字，看到 <code>show_menu()</code> 就知道它在做什麼。</li></ul>
${pit(['只寫了 def，忘了呼叫，結果什麼都沒印出來。', '呼叫時忘了加括號，寫成 <code>say_hello</code>，函式不會被執行。', '在 def <b>之前</b>就呼叫函式，會出現 NameError，因為 Python 還不認識它。'])}
${terms([['定義函式', '用 def 打造一個新工具，寫下它要做的事。'], ['呼叫函式', '寫出函式名稱加括號，讓它真的執行。']])}`,
  quiz: { q: '下面的程式會印出什麼？', code: 'def cheer():\n    print("加油")\n\nprint("開始")', opts: ['開始', '加油 和 開始', '開始 和 加油'], ans: 0,
    why: '程式只定義了 cheer，卻從來沒有呼叫 cheer()，所以「加油」不會被印出。' },
  task: '定義一個函式 <code>show_line()</code>，功能是印出 10 個等號 <code>==========</code>。然後依序：呼叫它一次、印出 <code>Python 手把手</code>、再呼叫它一次。',
  starter: '# 1. 定義 show_line()\n\n\n# 2. 呼叫 show_line()、印出 Python 手把手、再呼叫 show_line()\n',
  hints: ['定義：<code>def show_line():</code>，下一行縮排 <code>print("==========")</code>。', '最後三行沒有縮排：<code>show_line()</code>、<code>print("Python 手把手")</code>、<code>show_line()</code>。'],
  sol: 'def show_line():\n    print("==========")\n\nshow_line()\nprint("Python 手把手")\nshow_line()\n',
  check: r => fnMissing(r, 'show_line')
    || (!lines(r).length ? '你已經定義了 show_line，但還沒有呼叫它。在程式最後寫 show_line()（要加括號、不要縮排），函式才會執行。' : null)
    || same(r, ['==========', 'Python 手把手', '=========='])
},

{ id: 'param', title: '參數：交給函式的資料',
  body: `
<p>print("你好") 會印出你好，print("再見") 會印出再見。同一個函式，因為<b>交給它的資料不同</b>，做出不同的結果。這些交給函式的資料叫做<b>參數</b>。</p>
${ex('def greet(name):\n    print(f"哈囉，{name}！")\n\ngreet("小明")\ngreet("小美")', { out: '哈囉，小明！\n哈囉，小美！', notes: [
  ['def greet(name):', '括號裡的 name 是參數：一個<b>只在函式裡面使用</b>的變數，用來接收呼叫時交進來的資料。'],
  ['greet("小明")', '呼叫時把 "小明" 交進去，這次 name 就是小明。'],
  ['greet("小美")', '再呼叫一次，這次 name 是小美。']
] })}
<h3>多個參數</h3>
<p>參數可以有好幾個，用逗號隔開。呼叫時交進去的資料會<b>按照順序</b>對應：</p>
${ex('def introduce(name, age):\n    print(f"我是{name}，今年 {age} 歲")\n\nintroduce("小明", 15)\nintroduce("阿華", 17)', { out: '我是小明，今年 15 歲\n我是阿華，今年 17 歲', notes: [
  ['introduce("小明", 15)', '第一個資料 "小明" 給 name，第二個 15 給 age。']
] })}
${tip('參數就像函式的「入口」。定義時決定要開幾個入口、各叫什麼名字；呼叫時從入口把資料送進去。')}
${pit(['呼叫時給的資料數量不對，例如 introduce 需要 2 個，只給了 1 個，會出現 TypeError：missing 1 required positional argument（少了一個參數）。', '順序弄反，例如 <code>introduce(15, "小明")</code>，就會印出「我是15，今年 小明 歲」。'])}
${terms([['參數', '函式括號裡的變數，用來接收呼叫時交進來的資料。']])}`,
  quiz: { q: '下面的程式會印出什麼？', code: 'def double(n):\n    print(n * 2)\n\ndouble(4)\ndouble(10)', opts: ['8 和 20', '4 和 10', 'n * 2'], ans: 0,
    why: '第一次呼叫 n 是 4，印出 8；第二次 n 是 10，印出 20。' },
  task: '定義函式 <code>rect_area(width, height)</code>，印出 <code>長方形面積：12</code> 這樣的句子（面積 = 寬 × 高）。然後呼叫 <code>rect_area(3, 4)</code> 和 <code>rect_area(5, 2)</code>。系統還會用其他數字呼叫你的函式來測試。',
  starter: '# 定義 rect_area(width, height)\n\n\n# 呼叫兩次\nrect_area(3, 4)\nrect_area(5, 2)\n',
  hints: ['第一行：<code>def rect_area(width, height):</code>。', '函式裡縮排：<code>print(f"長方形面積：{width * height}")</code>。'],
  sol: 'def rect_area(width, height):\n    print(f"長方形面積：{width * height}")\n\nrect_area(3, 4)\nrect_area(5, 2)\n',
  check: async (r, h) => {
    const miss = fnMissing(r, 'rect_area'); if (miss) return miss;
    const ok = same(r, ['長方形面積：12', '長方形面積：10']);
    if (ok !== true) return ok;
    return after(r.code, h, 'rect_area(7, 3)', ['長方形面積：21'], '系統呼叫 rect_area(7, 3)');
  }
},

{ id: 'return', title: 'return：把結果交回來',
  body: `
<p>到目前為止，我們的函式都是自己 print 出結果。但很多時候，我們想要的是函式<b>算出一個值，交回給呼叫它的地方</b>，讓程式可以繼續拿去用。這要用 <code>return</code>（回傳）。</p>
${ex('def add(a, b):\n    return a + b\n\nresult = add(2, 3)\nprint(result)\nprint(add(10, 20) * 2)', { out: '5\n60', notes: [
  ['return a + b', '算出 a + b，把結果<b>交回</b>給呼叫的地方，然後函式就結束了。'],
  ['result = add(2, 3)', 'add(2, 3) 回傳 5，所以這行等於 result = 5。'],
  ['add(10, 20) * 2', '回傳值可以直接拿來計算：30 * 2 = 60。']
] })}
<h3>print 和 return 的差別</h3>
${table(['', 'print', 'return'], [
  ['做什麼', '把東西顯示在畫面上給人看', '把值交回給程式繼續用'],
  ['之後能拿來計算嗎', '不行', '可以'],
  ['比喻', '計算機把答案顯示在螢幕上', '同事算好答案，把紙條交給你']
])}
<p>內建的 len()、int()、max() 都是用 return 把結果交回來，所以我們才能寫 <code>x = len(names)</code>。</p>
${ex('def add_print(a, b):\n    print(a + b)\n\nx = add_print(2, 3)\nprint(x)', { label: '只用 print 的問題', out: '5\nNone', notes: [
  ['x = add_print(2, 3)', '函式印出了 5，但沒有 return，所以交回來的是 None（什麼都沒有）。'],
  ['print(x)', 'x 是 None，沒辦法拿來計算。']
] })}
${pit(['用 print 代替 return，結果呼叫的地方拿到 None。', '在 return 後面還寫了程式。return 會立刻結束函式，後面的程式不會執行。'])}
${terms([['return（回傳）', '結束函式，並把一個值交回給呼叫的地方。'], ['None', 'Python 表示「什麼都沒有」的特殊值。函式沒有 return 時就回傳 None。']])}`,
  quiz: { q: '下面的程式會印出什麼？', code: 'def triple(n):\n    return n * 3\n\nprint(triple(2) + 1)', opts: ['7', '6', '9'], ans: 0,
    why: 'triple(2) 回傳 6，再加 1 得到 7。' },
  task: '定義函式 <code>c_to_f(c)</code>，把攝氏溫度 c 換算成華氏，並用 <b>return</b> 回傳結果（公式：c × 9 ÷ 5 + 32）。系統會直接呼叫你的函式檢查回傳值，所以不需要自己 print。',
  starter: 'def c_to_f(c):\n    # 用 return 回傳換算結果\n\n\nprint(c_to_f(100))\n',
  hints: ['函式裡只要一行：<code>return c * 9 / 5 + 32</code>（要縮排）。'],
  sol: 'def c_to_f(c):\n    return c * 9 / 5 + 32\n\nprint(c_to_f(100))\n',
  probe: '[c_to_f(100), c_to_f(0), c_to_f(-40), c_to_f(37)]',
  check: r => {
    const miss = fnMissing(r, 'c_to_f'); if (miss) return miss;
    if (!r.probe || !r.probe.ok) return `呼叫 c_to_f 時出錯了：${r.probe ? r.probe.err : ''}`;
    const v = r.probe.val, want = [212, 32, -40, 98.6];
    if (v.every(x => x === null)) return 'c_to_f 回傳的是 None。請用 return 把結果交回來，而不是用 print。';
    for (let i = 0; i < want.length; i++) if (!near(v[i], want[i])) return `c_to_f(${[100, 0, -40, 37][i]}) 應該回傳 ${want[i]}，你的函式回傳 ${v[i]}。`;
    return true;
  }
},

{ id: 'logic', title: '函式裡的判斷',
  body: `
<p>函式裡面可以放任何學過的東西：if、迴圈、串列都可以。函式裡也可以有<b>好幾個 return</b>，依照情況回傳不同的結果。</p>
${ex('def grade(score):\n    if score >= 90:\n        return "A"\n    elif score >= 60:\n        return "B"\n    else:\n        return "C"\n\nprint(grade(95))\nprint(grade(72))\nprint(grade(40))', { out: 'A\nB\nC', notes: [
  ['if score >= 90:', '函式裡的 if 要再多縮排一層，因為它屬於函式。'],
  ['        return "A"', '條件成立就回傳 "A"，函式<b>立刻結束</b>，後面的條件都不會再檢查。'],
  ['print(grade(95))', '把回傳的 "A" 印出來。']
] })}
<p>把判斷寫成函式後，主程式會變得非常乾淨：只要呼叫 grade(分數)，就能拿到等第，不用每次都寫一整串 if。</p>
${tip('數一數縮排：def 底下一層（4 格），if 底下兩層（8 格）。每多包一層，就多縮排 4 格。')}
${pit(['某些情況忘了寫 return，例如只寫了 if 沒寫 else，條件不成立時函式會回傳 None。'])}`,
  quiz: { q: '<code>grade(90)</code> 會回傳什麼？（使用上面的範例）', opts: ['"A"', '"B"', 'None'], ans: 0,
    why: '90 >= 90 成立，第一個 return 就回傳 "A"，函式結束。' },
  task: '定義函式 <code>ticket_price(age)</code>，用 return 回傳票價：未滿 12 歲回傳 <code>100</code>，65 歲以上回傳 <code>120</code>，其他回傳 <code>200</code>。',
  starter: 'def ticket_price(age):\n    # 依照年齡回傳票價\n\n\nprint(ticket_price(8))\nprint(ticket_price(30))\n',
  hints: ['用 if / elif / else，每個分支 return 一個數字。', '<code>if age &lt; 12:</code> → <code>return 100</code>；<code>elif age &gt;= 65:</code> → <code>return 120</code>；<code>else:</code> → <code>return 200</code>。'],
  sol: 'def ticket_price(age):\n    if age < 12:\n        return 100\n    elif age >= 65:\n        return 120\n    else:\n        return 200\n\nprint(ticket_price(8))\nprint(ticket_price(30))\n',
  probe: '[ticket_price(a) for a in [8, 11, 12, 30, 64, 65, 80]]',
  check: r => {
    const miss = fnMissing(r, 'ticket_price'); if (miss) return miss;
    if (!r.probe || !r.probe.ok) return `呼叫 ticket_price 時出錯了：${r.probe ? r.probe.err : ''}`;
    const ages = [8, 11, 12, 30, 64, 65, 80], want = [100, 100, 200, 200, 200, 120, 120];
    for (let i = 0; i < ages.length; i++) {
      const v = r.probe.val[i];
      if (v === null) return `ticket_price(${ages[i]}) 回傳了 None。每一種情況都要用 return 回傳票價。`;
      if (v !== want[i]) return `ticket_price(${ages[i]}) 應該回傳 ${want[i]}，你的函式回傳 ${typeof v === 'string' ? `"${v}"` : v}。`;
    }
    return true;
  }
},

{ id: 'average', title: '綜合練習：成績小工具',
  body: `
<p>函式的參數也可以是<b>串列</b>。把第 7 課的串列和這一課的函式結合，就能做出很實用的小工具：</p>
${ex('def count_pass(scores):\n    count = 0\n    for s in scores:\n        if s >= 60:\n            count += 1\n    return count\n\nclass_a = [78, 45, 90, 59]\nclass_b = [60, 61, 100]\nprint(count_pass(class_a))\nprint(count_pass(class_b))', { out: '2\n3', notes: [
  ['def count_pass(scores):', '參數 scores 會接收一整個串列。'],
  ['for s in scores:', '在函式裡走訪這個串列。'],
  ['return count', '注意縮排：return 和 for 對齊，等迴圈<b>全部跑完</b>才回傳。'],
  ['count_pass(class_a)', '同一個工具，可以用在不同班級的成績上。']
] })}
${tip('return 的縮排位置很重要：如果 return 縮排到 for 裡面，迴圈跑第一圈就會回傳，後面的資料都沒處理到。')}
<h3>你已經學會的東西</h3>
<p>恭喜你走到這裡！你已經學會了 print、變數、型別與輸入、if 判斷、for 和 while 迴圈、串列、函式。這些是所有程式語言共通的基本功，任何複雜的程式都是用這些積木組合出來的。</p>`,
  task: '定義函式 <code>average(nums)</code>，接收一個數字串列，用 <b>return</b> 回傳平均值（總和 ÷ 個數）。如果串列是空的 <code>[]</code>，就回傳 <code>0</code>，避免除以 0 出錯。',
  starter: 'def average(nums):\n    # 串列是空的就回傳 0，否則回傳平均值\n\n\nprint(average([80, 90]))\nprint(average([]))\n',
  hints: ['先處理特殊情況：<code>if len(nums) == 0:</code> → <code>return 0</code>。', '否則 <code>return sum(nums) / len(nums)</code>。'],
  sol: 'def average(nums):\n    if len(nums) == 0:\n        return 0\n    return sum(nums) / len(nums)\n\nprint(average([80, 90]))\nprint(average([]))\n',
  probe: '[average([80, 90]), average([60, 70, 80]), average([100]), average([])]',
  check: r => {
    const miss = fnMissing(r, 'average'); if (miss) return miss;
    if (!r.probe || !r.probe.ok) {
      const e = r.probe ? r.probe.err : '';
      return /ZeroDivision/.test(e) ? '傳入空串列 [] 時發生除以 0 的錯誤。請先用 if 檢查串列是不是空的，是的話 return 0。' : `呼叫 average 時出錯了：${e}`;
    }
    const v = r.probe.val, args = ['[80, 90]', '[60, 70, 80]', '[100]', '[]'], want = [85, 70, 100, 0];
    for (let i = 0; i < want.length; i++) {
      if (v[i] === null) return `average(${args[i]}) 回傳了 None。請用 return 回傳結果。`;
      if (!near(v[i], want[i])) return `average(${args[i]}) 應該回傳 ${want[i]}，你的函式回傳 ${v[i]}。`;
    }
    return true;
  }
}

]});
}
