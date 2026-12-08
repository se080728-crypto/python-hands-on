{
const { ex, pit, tip, terms, table, lines, same, uses, cases, io } = PY;

PY.L.push({ id: 'if', title: 'if：讓程式做決定', short: 'if 判斷', steps: [

{ id: 'compare', title: '比較：對還是錯',
  body: `
<p>生活中充滿了判斷：「<b>如果</b>下雨，就帶傘」、「<b>如果</b>考 60 分以上，就及格」。程式也需要依照情況做不同的事。在做決定之前，要先會<b>比較</b>。</p>
<p>比較的結果只有兩種：<code>True</code>（對、成立）或 <code>False</code>（錯、不成立）。這就是第 3 課提過的 <b>bool（布林值）</b>型別。</p>
${ex('print(5 > 3)\nprint(2 == 3)\nprint(10 != 7)', { out: 'True\nFalse\nTrue', notes: [
  ['5 > 3', '5 大於 3 嗎？對，所以是 True。'],
  ['2 == 3', '2 等於 3 嗎？不對，所以是 False。'],
  ['10 != 7', '10 不等於 7 嗎？對，所以是 True。']
] })}
<h3>比較運算子</h3>
${table(['符號', '意思', '例子', '結果'], [
  ['<code>&gt;</code>', '大於', '<code>5 &gt; 3</code>', 'True'],
  ['<code>&lt;</code>', '小於', '<code>5 &lt; 3</code>', 'False'],
  ['<code>&gt;=</code>', '大於或等於', '<code>5 &gt;= 5</code>', 'True'],
  ['<code>&lt;=</code>', '小於或等於', '<code>4 &lt;= 3</code>', 'False'],
  ['<code>==</code>', '等於', '<code>3 == 3</code>', 'True'],
  ['<code>!=</code>', '不等於', '<code>3 != 3</code>', 'False']
])}
<p>文字也可以比較是否相同：<code>"apple" == "apple"</code> 是 True，<code>"Apple" == "apple"</code> 是 False，因為大小寫不同。</p>
${tip('判斷「是否相等」要用<b>兩個</b>等號 <code>==</code>。一個等號 <code>=</code> 是「把值存進變數」。這兩個非常容易搞混，寫錯時 Python 通常會出現 SyntaxError。', '最重要的一點')}
${pit([
  '把 <code>==</code> 寫成 <code>=</code>。',
  '把 <code>&gt;=</code> 寫成 <code>=&gt;</code>。順序是「大於」在前、「等於」在後，和念法一樣。',
  '把 True、False 寫成小寫 true、false。開頭一定要大寫。'
])}
${terms([['布林值（bool）', '只有 True 和 False 兩種值，用來表示「對」或「錯」。'], ['條件', '一個會得到 True 或 False 的式子，例如 score >= 60。']])}`,
  quiz: { q: '<code>print(7 >= 7)</code> 會印出什麼？', opts: ['True', 'False', '出現錯誤'], ans: 0,
    why: '>= 是「大於或等於」。7 等於 7，所以成立，印出 True。' },
  task: '印出兩行：第一行比較 18 是否「大於或等於」18，第二行比較 7 是否「等於」8。',
  starter: '# 第一行：18 是否大於或等於 18\n# 第二行：7 是否等於 8\n',
  hints: ['大於或等於是 <code>&gt;=</code>，等於是 <code>==</code>。', '第一行是 <code>print(18 &gt;= 18)</code>。'],
  sol: 'print(18 >= 18)\nprint(7 == 8)\n',
  check: r => {
    const ok = same(r, ['True', 'False']);
    if (ok !== true) return ok;
    return (uses(r.code, />=/) && uses(r.code, /==/)) || '答案對了！請用 >= 和 == 寫出比較式，讓 Python 判斷，而不是直接印 True、False。';
  }
},

{ id: 'if', title: 'if：如果……就……',
  body: `
<p>學會比較之後，就能用 <code>if</code> 讓程式做決定：<b>條件成立（True）才執行某些程式，不成立就跳過</b>。</p>
${ex('temperature = 30\nif temperature > 28:\n    print("好熱，開冷氣")\nprint("今天也要加油")', { out: '好熱，開冷氣\n今天也要加油', notes: [
  ['if', '「如果」的意思，後面接一個條件。'],
  ['temperature > 28', '條件：溫度大於 28 嗎？30 大於 28，成立。'],
  [':', '冒號：表示「條件成立的話，要做下面這些事」。一定要加。'],
  ['    print("好熱，開冷氣")', '前面空 4 格（縮排）：代表這行<b>屬於</b> if，只有條件成立時才執行。'],
  ['print("今天也要加油")', '沒有縮排：不屬於 if，不管條件成不成立都會執行。']
] })}
<p>把範例的 temperature 改成 20 再執行看看：條件不成立，「好熱，開冷氣」就不會出現，但「今天也要加油」還是會印。</p>
<h3>縮排：Python 用空格分辨誰屬於誰</h3>
<p>很多程式語言用大括號圈出「屬於 if 的部分」，Python 則是用<b>縮排</b>：在 if 那一行下面、往右空 4 格的程式，都屬於這個 if。縮排可以連續好幾行，回到最左邊的那一行，就代表 if 的範圍結束了。</p>
${ex('score = 85\nif score >= 60:\n    print("及格了")\n    print("恭喜你")\nprint("成績查詢完畢")', { out: '及格了\n恭喜你\n成績查詢完畢' })}
${tip('在這個網站的編輯器裡，按 <b>Tab 鍵</b>就會縮排 4 格；在 if 那行的冒號後面按 Enter，下一行也會自動縮排。')}
${pit([
  '忘了冒號：<code>if score >= 60</code> 後面少了 <code>:</code>，會出現 SyntaxError。',
  '忘了縮排：if 下一行沒有往右空格，會出現 IndentationError（縮排錯誤）。',
  '縮排格數不一致：同一個 if 底下，有的行空 4 格、有的空 2 格，也會出錯。'
])}
${terms([['縮排', '在一行程式的開頭空幾格。Python 用縮排表示哪些程式屬於 if。'], ['程式區塊', '一起縮排、屬於同一個 if 的那幾行程式。']])}`,
  quiz: { q: '下面的程式會印出什麼？', code: 'x = 5\nif x > 10:\n    print("A")\nprint("B")', opts: ['A 和 B', '只有 B', '什麼都不印'], ans: 1,
    why: '5 > 10 不成立，所以縮排的 print("A") 被跳過。print("B") 沒有縮排，不屬於 if，一定會執行。' },
  task: '成績 <code>score</code> 大於或等於 60 時，印出 <code>及格</code>；不到 60 分就什麼都不印。系統會把 score 換成好幾個不同的分數來測試你的程式。',
  starter: 'score = 75\n# 如果 score 大於或等於 60，印出「及格」\n',
  hints: ['第一行：<code>if score &gt;= 60:</code>，別忘了最後的冒號。', '下一行先按 Tab 縮排，再寫 <code>print("及格")</code>。'],
  sol: 'score = 75\nif score >= 60:\n    print("及格")\n',
  check: (r, h) => cases(r.code, h, 'score', [['75', ['及格']], ['60', ['及格']], ['59', []], ['40', []]])
},

{ id: 'else', title: 'else：否則……',
  body: `
<p>if 只處理「條件成立」的情況。如果想在<b>條件不成立時做另一件事</b>，就加上 <code>else</code>（否則）。</p>
${ex('money = 30\nif money >= 55:\n    print("買一杯珍奶")\nelse:\n    print("錢不夠，喝水就好")', { out: '錢不夠，喝水就好', notes: [
  ['if money >= 55:', '錢有沒有 55 元以上？30 沒有，不成立。'],
  ['    print("買一杯珍奶")', '屬於 if，條件不成立，跳過。'],
  ['else:', '否則：if 的條件不成立時，執行 else 底下的程式。else 後面也要冒號。'],
  ['    print("錢不夠，喝水就好")', '屬於 else，這次會執行。']
] })}
<p>if 和 else 就像岔路，程式<b>一定會走其中一條，而且只會走一條</b>：條件成立走 if，不成立走 else。</p>
<h3>else 的位置</h3>
<p><code>else</code> 要和 <code>if</code> <b>對齊</b>（前面不空格），因為它們是同一層的。else 底下要做的事，一樣要縮排。</p>
${pit([
  '把 else 也縮排了，和 print 對齊，會出現 SyntaxError。',
  'else 後面加了條件，例如 <code>else money &lt; 55:</code>。else 不需要條件，它的意思就是「其他所有情況」。',
  '忘了 else 後面的冒號。'
])}`,
  quiz: { q: '如果 age = 20，下面的程式會印出什麼？', code: 'if age >= 18:\n    print("成年")\nelse:\n    print("未成年")', opts: ['成年', '未成年', '成年 和 未成年'], ans: 0,
    why: '20 >= 18 成立，走 if 這條路，印出「成年」；else 這條路就不會走。' },
  task: '年滿 18 歲可以考駕照。<code>age</code> 大於或等於 18 時印出 <code>可以考駕照</code>，否則印出 <code>還要再等等</code>。',
  starter: 'age = 15\n',
  hints: ['結構是：<code>if 條件:</code> → 縮排的 print → <code>else:</code> → 縮排的 print。', '條件寫成 <code>age &gt;= 18</code>。'],
  sol: 'age = 15\nif age >= 18:\n    print("可以考駕照")\nelse:\n    print("還要再等等")\n',
  check: (r, h) => cases(r.code, h, 'age', [['15', ['還要再等等']], ['18', ['可以考駕照']], ['17', ['還要再等等']], ['30', ['可以考駕照']]])
},

{ id: 'elif', title: 'elif：好幾種情況',
  body: `
<p>如果不只兩種情況，例如早上、下午、晚上要說不同的問候語，可以用 <code>elif</code>。它是 else if 的縮寫，意思是「<b>不然的話，如果……</b>」。</p>
${ex('hour = 14\nif hour < 12:\n    print("早安")\nelif hour < 18:\n    print("午安")\nelse:\n    print("晚安")', { out: '午安', notes: [
  ['if hour < 12:', '14 小於 12 嗎？不成立，往下看。'],
  ['elif hour < 18:', '不然的話，14 小於 18 嗎？成立！執行這裡，印出午安。'],
  ['else:', '前面已經有條件成立了，else 直接跳過。']
] })}
<h3>由上往下，第一個成立的才算數</h3>
<p>Python 會<b>由上往下</b>一個一個檢查條件，遇到<b>第一個成立的</b>就執行它，後面的全部跳過。所以 elif 可以有很多個，但最多只會執行其中一個。</p>
<h3>條件的順序很重要</h3>
${ex('score = 95\nif score >= 60:\n    print("C")\nelif score >= 90:\n    print("A")', { label: '順序錯誤的例子', out: 'C' })}
<p>95 分應該是 A，卻印出 C！因為第一個條件 <code>score >= 60</code> 就成立了，後面的 elif 根本沒機會檢查。<b>範圍比較嚴格的條件要放前面</b>：先檢查 90 以上，再檢查 80 以上，依此類推。</p>
${pit([
  '條件順序放錯，寬鬆的條件放在前面。',
  '把每個 elif 都寫成 if。分開的 if 每一個都會檢查，可能同時印出好幾個結果。',
  'elif 拼成 elseif 或 else if。Python 只認得 elif。'
])}`,
  quiz: { q: '如果 x = 7，下面的程式會印出什麼？', code: 'if x > 5:\n    print("大")\nelif x > 3:\n    print("中")\nelse:\n    print("小")', opts: ['大', '大 和 中', '中'], ans: 0,
    why: '7 > 5 成立，執行第一個 print 後，後面的 elif 和 else 全部跳過。雖然 7 > 3 也成立，但它沒有機會被檢查。' },
  task: '把分數換成等第：90 分以上印 <code>A</code>，80 以上印 <code>B</code>，60 以上印 <code>C</code>，其他印 <code>D</code>。',
  starter: 'score = 85\n',
  hints: ['從最高的條件開始寫：<code>if score &gt;= 90:</code>。', '接著寫 <code>elif score &gt;= 80:</code>、<code>elif score &gt;= 60:</code>，最後用 <code>else:</code>。'],
  sol: 'score = 85\nif score >= 90:\n    print("A")\nelif score >= 80:\n    print("B")\nelif score >= 60:\n    print("C")\nelse:\n    print("D")\n',
  check: (r, h) => cases(r.code, h, 'score', [['95', ['A']], ['90', ['A']], ['85', ['B']], ['80', ['B']], ['72', ['C']], ['60', ['C']], ['30', ['D']]])
},

{ id: 'logic', title: 'and、or、not：組合條件',
  body: `
<p>有時候一個條件不夠，例如「年齡在 12 到 18 歲之間，<b>而且</b>有學生證」才能買學生票。這時可以用 and、or、not 把條件組合起來：</p>
${table(['寫法', '意思', '什麼時候是 True'], [
  ['<code>A and B</code>', 'A 而且 B', 'A 和 B <b>都</b>成立'],
  ['<code>A or B</code>', 'A 或者 B', 'A 和 B <b>至少一個</b>成立'],
  ['<code>not A</code>', '不是 A', 'A 不成立']
])}
${ex('age = 15\ncard = "y"\nif age >= 12 and age <= 18 and card == "y":\n    print("可以買學生票")\nelse:\n    print("請買全票")', { out: '可以買學生票', notes: [
  ['age >= 12', '15 大於等於 12：成立。'],
  ['age <= 18', '15 小於等於 18：成立。'],
  ['card == "y"', '有學生證：成立。'],
  ['and', '三個條件都成立，整個條件才成立。只要有一個不成立，就會走 else。']
] })}
<p>「在 12 到 18 之間」也可以像數學一樣寫成 <code>12 &lt;= age &lt;= 18</code>，Python 看得懂這種寫法。</p>
${ex('day = "星期六"\nif day == "星期六" or day == "星期日":\n    print("週末，睡晚一點")\nelse:\n    print("要上學")', { out: '週末，睡晚一點', label: 'or 的例子' })}
${pit([
  '把 <code>day == "星期六" or day == "星期日"</code> 偷懶寫成 <code>day == "星期六" or "星期日"</code>。後半段少了 day ==，這個條件會永遠成立。',
  'and 和 or 用反了。「兩個都要」用 and，「其中一個就好」用 or。'
])}
${terms([['and', '而且，兩邊都成立才成立。'], ['or', '或者，至少一邊成立就成立。'], ['not', '反過來，成立變不成立。']])}`,
  quiz: { q: '如果 a = 5，<code>a > 3 and a > 10</code> 是什麼？', opts: ['True', 'False'], ans: 1,
    why: 'a > 3 成立，但 a > 10 不成立。and 需要兩邊都成立，所以結果是 False。如果換成 or，結果就會是 True。' },
  stdin: ['15', 'y'],
  task: '電影院學生票：先讀入<b>年齡</b>（整數），再讀入<b>有沒有學生證</b>（輸入 y 代表有，n 代表沒有）。年齡在 12 到 18 歲（含 12 和 18）<b>而且</b>有學生證，印出 <code>學生票 200 元</code>；否則印出 <code>全票 300 元</code>。',
  starter: 'age = int(input("請輸入年齡："))\ncard = input("有學生證嗎？(y/n)")\n',
  hints: ['條件要同時滿足三件事：age >= 12、age <= 18、card == "y"，用 and 連起來。', '<code>if age &gt;= 12 and age &lt;= 18 and card == "y":</code>，下面縮排印學生票，else 印全票。'],
  sol: 'age = int(input("請輸入年齡："))\ncard = input("有學生證嗎？(y/n)")\nif age >= 12 and age <= 18 and card == "y":\n    print("學生票 200 元")\nelse:\n    print("全票 300 元")\n',
  check: (r, h) => io(r.code, h, [
    [['15', 'y'], ['學生票 200 元']], [['15', 'n'], ['全票 300 元']], [['12', 'y'], ['學生票 200 元']],
    [['18', 'y'], ['學生票 200 元']], [['19', 'y'], ['全票 300 元']], [['11', 'y'], ['全票 300 元']]
  ])
}

]});
}
