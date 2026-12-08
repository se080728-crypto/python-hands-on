{
const { ex, pit, tip, terms, table, lines, has, same, uses, io } = PY;

PY.L.push({ id: 'input', title: '資料型別與 input()', short: '輸入', steps: [

{ id: 'types', title: '資料的種類：型別',
  body: `
<p>你可能已經發現，Python 對待 <code>16</code> 和 <code>"16"</code> 的方式不一樣。這是因為每一筆資料都有自己的<b>種類</b>，Python 叫它<b>型別</b>（type）。型別決定了這筆資料能做什麼事。最常用的有四種：</p>
${table(['型別', '中文', '例子', '說明'], [
  ['<code>int</code>', '整數', '<code>16</code>、<code>-3</code>、<code>0</code>', '沒有小數點的數字'],
  ['<code>float</code>', '浮點數（小數）', '<code>3.14</code>、<code>5.0</code>', '有小數點的數字'],
  ['<code>str</code>', '字串（文字）', '<code>"你好"</code>、<code>"16"</code>', '用引號包起來的都是字串，就算裡面是數字'],
  ['<code>bool</code>', '布林值', '<code>True</code>、<code>False</code>', '只有「對」和「錯」兩種，第 4 課判斷時會用到']
])}
<h3>用 type() 查型別</h3>
<p><code>type()</code> 是一個函式，把資料放進括號，它會告訴你這筆資料是什麼型別。</p>
${ex('print(type(16))\nprint(type(3.5))\nprint(type("16"))', { out: "<class 'int'>\n<class 'float'>\n<class 'str'>", notes: [
  ['type(16)', '16 沒有引號、沒有小數點，是 int。'],
  ['type(3.5)', '有小數點，是 float。'],
  ['type("16")', '有引號，所以是 str。雖然內容長得像數字，Python 仍然把它當文字。'],
  ["<class 'int'>", '這是 Python 回答的格式，class 後面引號裡的就是型別名稱。']
] })}
<h3>型別不同，行為就不同</h3>
${ex('print(16 + 16)\nprint("16" + "16")', { out: '32\n1616', notes: [
  ['16 + 16', '兩個整數相加：32。'],
  ['"16" + "16"', '兩段文字用 + 是「接起來」：1616。']
] })}
<p>所以 Python 必須知道每筆資料的型別，才知道 + 應該是「相加」還是「接起來」。如果遇到一個數字和一段文字相加，Python 不知道該怎麼辦，就會出現 <code>TypeError</code>（型別錯誤）。</p>
${terms([
  ['型別', '資料的種類，例如整數、小數、字串。'],
  ['int', 'integer（整數）的縮寫。'],
  ['float', '有小數點的數字。'],
  ['str', 'string（字串）的縮寫。']
])}`,
  quiz: { q: '<code>type("3.5")</code> 的結果是哪一種？', opts: ['float（小數）', 'str（字串）', 'int（整數）'], ans: 1,
    why: '有引號就是字串。內容長得像小數也一樣，Python 看到引號就當它是文字。' },
  task: '有三個變數 <code>a = 10</code>、<code>b = 3.5</code>、<code>c = "10"</code>。用 <code>type()</code> 依序印出它們的型別，一個變數印一行。',
  starter: 'a = 10\nb = 3.5\nc = "10"\n# 依序印出 a、b、c 的型別\n',
  hints: ['印出 a 的型別：<code>print(type(a))</code>。', 'b 和 c 也用同樣的寫法，總共三行 print。'],
  sol: 'a = 10\nb = 3.5\nc = "10"\nprint(type(a))\nprint(type(b))\nprint(type(c))\n',
  check: r => {
    const ok = same(r, ["<class 'int'>", "<class 'float'>", "<class 'str'>"]);
    if (ok !== true) return ok;
    return uses(r.code, /type\(\s*a\s*\)/) || '結果對了！請用 type(a)、type(b)、type(c) 來查，練習使用 type()。';
  }
},

{ id: 'convert', title: '型別轉換：int()、float()、str()',
  body: `
<p>有時候資料的型別不是我們要的。例如從網頁或鍵盤拿到的資料都是<b>文字</b>，但我們想拿來計算。這時可以用下面三個函式把資料「轉換」成別的型別：</p>
${table(['函式', '作用', '例子', '結果'], [
  ['<code>int()</code>', '轉成整數', '<code>int("25")</code>', '<code>25</code>'],
  ['<code>float()</code>', '轉成小數', '<code>float("3.5")</code>', '<code>3.5</code>'],
  ['<code>str()</code>', '轉成文字', '<code>str(25)</code>', '<code>"25"</code>']
])}
${ex('price = "120"\nprint(price * 2)\nprint(int(price) * 2)', { out: '120120\n240', notes: [
  ['price = "120"', 'price 存的是文字 "120"（有引號）。'],
  ['price * 2', '文字乘以 2 是「重複兩次」，得到 120120。這通常不是我們要的。'],
  ['int(price) * 2', '先把 "120" 轉成整數 120，再乘以 2，得到 240。']
] })}
<h3>轉換不了的情況</h3>
<p><code>int()</code> 只能轉換「看起來像整數」的文字。<code>int("abc")</code> 或 <code>int("3.5")</code> 都會出現 <code>ValueError</code>（值錯誤）。有小數點的文字要用 <code>float()</code>。</p>
${ex('print(float("3.5") + 1)\nprint(int("3.5"))', { label: '第二行會出錯', out: '4.5\nValueError: invalid literal for int() with base 10: \'3.5\'' })}
${tip('<code>int()</code> 也能把小數轉成整數，但它是<b>直接把小數點後面去掉</b>，不是四捨五入：<code>int(3.9)</code> 的結果是 3。')}
${pit([
  '以為 <code>int(price)</code> 會改變 price 本身。它只是「算出」一個轉換後的新值，price 裡面還是文字。要保留結果就得存起來：<code>price = int(price)</code>。',
  '對有小數點的文字用 <code>int()</code>，例如 <code>int("2.5")</code>，會出現 ValueError。'
])}`,
  quiz: { q: '<code>print("8" + str(2))</code> 會印出什麼？', opts: ['10', '82', '出現錯誤'], ans: 1,
    why: 'str(2) 把 2 轉成文字 "2"。兩段文字用 + 接起來，得到 82。' },
  task: '變數 <code>price_text</code> 裡存的是文字 <code>"120"</code>。把它轉成數字後乘以 3，印出結果 <code>360</code>。',
  starter: 'price_text = "120"\n# 轉成數字，乘以 3，印出結果\n',
  hints: ['用 <code>int(price_text)</code> 把文字轉成整數。', '可以寫成 <code>print(int(price_text) * 3)</code>。'],
  sol: 'price_text = "120"\nprint(int(price_text) * 3)\n',
  check: async (r, h) => {
    const ok = same(r, ['360']);
    if (ok !== true) return lines(r).includes('120120120') ? '印出了 120120120，表示文字被重複了三次。先用 int() 把 price_text 轉成數字再乘。' : ok;
    if (!uses(r.code, /(int|float)\s*\(/)) return '答案對了！不過請用 int() 把 price_text 轉成數字，不要直接寫 360。';
    return PY.cases(r.code, h, 'price_text', [['"50"', ['150']]]);
  }
},

{ id: 'input', title: 'input()：讓使用者輸入資料',
  body: `
<p>到目前為止，程式用的資料都是我們事先寫死在程式裡的。真正好用的程式應該能<b>依照使用的人給的資料做事</b>，例如問你的名字，再跟你打招呼。</p>
<p><code>input()</code> 這個函式會讓程式<b>暫停</b>，等使用者用鍵盤打字、按下 Enter，然後把打的內容交給程式。</p>
${ex('name = input("請問你叫什麼名字？")\nprint(f"你好，{name}！")', { stdin: ['小明'], out: '請問你叫什麼名字？小明\n你好，小明！', notes: [
  ['input("請問你叫什麼名字？")', '先在畫面上顯示括號裡的提示文字，然後暫停，等使用者輸入。'],
  ['name = input(…)', '使用者輸入的內容（例如「小明」）會存進 name。'],
  ['print(f"你好，{name}！")', '用 f-string 把名字放進句子裡。']
] })}
<h3>在這個網站裡怎麼「輸入」</h3>
<p>真正的 Python 會在畫面上停住，等你打字。在這個網站裡，請把要輸入的內容事先寫在編輯器下方的「<b>輸入資料</b>」框：<b>每一行代表一次輸入</b>（就像打完字按一次 Enter）。程式每呼叫一次 input()，就會依序讀走一行。</p>
<p>執行結果裡，提示文字後面接著的就是讀進來的內容，看起來就像有人真的在鍵盤上打字一樣。</p>
${tip('<code>input()</code> 拿到的資料<b>一定是字串</b>，就算使用者輸入的是數字也一樣。下一步會說明怎麼處理數字。', '很重要')}
${pit([
  '忘了把 input() 的結果存進變數：只寫 <code>input("名字？")</code>，輸入的內容就消失了。',
  '「輸入資料」框是空的，或行數比 input() 的次數少，程式會出現 EOFError，意思是「要讀資料卻沒有資料了」。'
])}
${terms([['input()', '讓程式暫停，等使用者輸入文字，並把輸入的內容交給程式。'], ['提示文字', 'input() 括號裡的文字，用來告訴使用者該輸入什麼。']])}`,
  stdin: ['牛肉麵'],
  task: '用 input() 問使用者「你最喜歡吃什麼？」，然後印出 <code>我也喜歡吃牛肉麵！</code>（牛肉麵要換成使用者輸入的食物）。「輸入資料」框已經幫你填好「牛肉麵」，你也可以改成別的試試。',
  starter: '# 用 input() 問最喜歡的食物，存進變數 food\n\n# 用 f-string 印出：我也喜歡吃○○！\n',
  hints: ['第一行：<code>food = input("你最喜歡吃什麼？")</code>。', '第二行用 f-string：<code>print(f"我也喜歡吃{food}！")</code>，驚嘆號用全形的「！」。'],
  sol: 'food = input("你最喜歡吃什麼？")\nprint(f"我也喜歡吃{food}！")\n',
  check: async (r, h) => {
    if (!uses(r.code, /input\s*\(/)) return '請用 input() 讀取使用者輸入的食物，不要把食物名稱寫死在程式裡。';
    return io(r.code, h, [[['珍珠奶茶'], ['我也喜歡吃珍珠奶茶！']], [['滷肉飯'], ['我也喜歡吃滷肉飯！']]]);
  }
},

{ id: 'number', title: 'input() 搭配 int()：輸入數字',
  body: `
<p>上一步說過，input() 拿到的<b>一定是字串</b>。如果直接拿來計算，就會出問題：</p>
${ex('age = input("你幾歲？")\nprint(age + 1)', { label: '會出錯的寫法', stdin: ['15'] })}
<p>age 裡存的是文字 "15"，文字不能和數字 1 相加，所以出現 TypeError。解決方法是用上一步學到的 <code>int()</code>，<b>先轉成數字</b>：</p>
${ex('age = int(input("你幾歲？"))\nprint(f"明年你就 {age + 1} 歲了")', { stdin: ['15'], out: '你幾歲？15\n明年你就 16 歲了', notes: [
  ['input("你幾歲？")', '最裡面先執行：顯示提示、讀進文字 "15"。'],
  ['int( … )', '再把 "15" 轉成整數 15。'],
  ['age = …', '最後把整數 15 存進 age。'],
  ['{age + 1}', 'age 已經是數字，可以加 1 了。']
] })}
<h3>括號裡面又有括號：由內往外看</h3>
<p><code>int(input("你幾歲？"))</code> 有兩層括號。Python 會<b>先做最裡面的</b> input()，得到結果後，再交給外面的 int()。就像拆禮物，一層一層由內往外。</p>
${tip('需要小數的時候（例如身高 165.5、溫度 36.8），改用 <code>float(input(…))</code>。')}
${pit([
  '括號數量不對。<code>int(input("你幾歲？")</code> 少了一個右括號，左右括號的數量要一樣。',
  '輸入的內容不是整數，例如輸入「十五」或「15.5」，int() 會出現 ValueError。'
])}`,
  stdin: ['55', '4'],
  task: '寫一個算總價的程式：先用 input() 讀入<b>單價</b>，再讀入<b>數量</b>，然後印出 <code>總價是 220 元</code>（數字要依照輸入計算）。「輸入資料」框已經填好 55 和 4，代表兩次輸入。',
  starter: '# 讀入單價和數量，記得轉成整數\n\n\n# 印出：總價是 ○○ 元\n',
  hints: ['讀單價：<code>price = int(input("單價："))</code>。數量也照同樣的方式讀進 count。', '用 f-string 印出：<code>print(f"總價是 {price * count} 元")</code>。'],
  sol: 'price = int(input("單價："))\ncount = int(input("數量："))\nprint(f"總價是 {price * count} 元")\n',
  check: async (r, h) => {
    if ((r.code.match(/input\s*\(/g) || []).length < 2) return '需要呼叫兩次 input()：一次讀單價，一次讀數量。';
    return io(r.code, h, [[['55', '4'], ['總價是 220 元']], [['30', '3'], ['總價是 90 元']], [['199', '1'], ['總價是 199 元']]]);
  }
},

{ id: 'temp', title: '綜合練習：溫度換算器',
  body: `
<p>美國常用華氏溫度（°F），台灣用攝氏（°C）。換算公式是：</p>
<p style="font-size:18px"><b>華氏 = 攝氏 × 9 ÷ 5 + 32</b></p>
<p>我們來寫一個換算器：使用者輸入攝氏溫度，程式算出華氏溫度。溫度可能有小數（例如 37.5 度），所以要用 <code>float()</code> 轉換，不能用 int()。</p>
${ex('km = float(input("請輸入公里數："))\nmile = km * 0.621\nprint(f"{km} 公里大約是 {mile} 英里")', { label: '類似的例子：公里換英里', stdin: ['10'], out: '請輸入公里數：10\n10.0 公里大約是 6.21 英里', notes: [
  ['float(input(…))', '把輸入的文字轉成小數。輸入 10 也會變成 10.0。'],
  ['km * 0.621', '套用換算公式，結果存進 mile。']
] })}
<p>寫程式的步驟通常是：<b>讀入資料 → 計算 → 印出結果</b>。先想清楚每一步要做什麼，再一行一行寫出來。</p>
${tip('公式裡的 × 和 ÷ 在 Python 要寫成 <code>*</code> 和 <code>/</code>。')}`,
  stdin: ['30'],
  task: '讀入攝氏溫度（可能有小數），換算成華氏，印出 <code>華氏 86.0 度</code>（數字依照輸入計算）。',
  starter: '# 1. 讀入攝氏溫度（用 float）\n\n# 2. 用公式算出華氏溫度\n\n# 3. 印出：華氏 ○○ 度\n',
  hints: ['第一步：<code>c = float(input("攝氏溫度："))</code>。', '第二步：<code>f = c * 9 / 5 + 32</code>。', '第三步：<code>print(f"華氏 {f} 度")</code>。'],
  sol: 'c = float(input("攝氏溫度："))\nf = c * 9 / 5 + 32\nprint(f"華氏 {f} 度")\n',
  check: async (r, h) => {
    const t = await h.run(r.code, { stdin: ['37.5'] });
    if (t.err && /ValueError/.test(t.err)) return '輸入有小數的溫度（例如 37.5）時程式出錯了。溫度可能有小數，請用 float() 而不是 int()。';
    return io(r.code, h, [[['30'], ['華氏 86.0 度']], [['37.5'], ['華氏 99.5 度']], [['-40'], ['華氏 -40.0 度']]]);
  }
}

]});
}
