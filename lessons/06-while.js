{
const { ex, pit, tip, terms, table, lines, same, uses, cases, io } = PY;

PY.L.push({ id: 'while', title: 'while 迴圈：直到條件不成立', short: 'while 迴圈', steps: [

{ id: 'while', title: 'while：條件成立就一直重複',
  body: `
<p>for 迴圈適合「<b>已經知道要跑幾次</b>」的情況，例如印 5 次、算 1 到 100。但有些情況事先不知道要跑幾次，例如「一直存錢，<b>直到</b>存夠為止」、「一直猜，<b>直到</b>猜對為止」。這時就用 <code>while</code>。</p>
<p>while 的意思是「<b>當……的時候</b>」：只要條件成立，就一直重複執行底下的程式；條件不成立了，才離開迴圈。</p>
${ex('count = 1\nwhile count <= 5:\n    print(count)\n    count += 1\nprint("結束")', { out: '1\n2\n3\n4\n5\n結束', notes: [
  ['count = 1', '準備一個變數，從 1 開始。'],
  ['while count <= 5:', '每一圈開始前都先檢查：count 還小於等於 5 嗎？成立就進去跑一圈。'],
  ['    print(count)', '印出現在的 count。'],
  ['    count += 1', '讓 count 加 1。<b>這行非常重要</b>，少了它迴圈永遠不會停。'],
  ['print("結束")', 'count 變成 6 時條件不成立，離開迴圈，執行這行。']
] })}
${table(['檢查時 count 是', 'count <= 5？', '結果'], [
  ['1', 'True', '印出 1，count 變 2'],
  ['2', 'True', '印出 2，count 變 3'],
  ['……', '……', '……'],
  ['5', 'True', '印出 5，count 變 6'],
  ['6', 'False', '離開迴圈，印出「結束」']
])}
<h3>小心無限迴圈</h3>
<p>如果迴圈裡的程式<b>沒有讓條件有機會變成不成立</b>，迴圈就會永遠跑下去，這叫做<b>無限迴圈</b>。例如上面的程式少了 <code>count += 1</code>，count 永遠是 1，永遠小於等於 5。</p>
${tip('別擔心不小心寫出無限迴圈：這個網站會在程式跑超過 5 秒時自動停止它。不過在真正的電腦上，要按 <b>Ctrl + C</b> 才能強制停止程式。')}
${pit(['忘了在迴圈裡更新變數，造成無限迴圈。', '更新變數的那一行沒有縮排，跑到迴圈外面去了，同樣變成無限迴圈。'])}
${terms([['while', '當條件成立時，重複執行底下的程式。'], ['無限迴圈', '條件永遠成立、停不下來的迴圈。']])}`,
  quiz: { q: '下面的程式會印出幾個數字？', code: 'x = 10\nwhile x > 0:\n    print(x)\n    x -= 3', opts: ['3 個', '4 個', '10 個'], ans: 1,
    why: 'x 依序是 10、7、4、1，這四次都大於 0 所以都會印；接著 x 變成 -2，條件不成立，迴圈停止。' },
  task: '用 while 迴圈倒數：從 10 數到 1，每個數字一行，最後印出 <code>發射！</code>。',
  starter: 'n = 10\n# 用 while 倒數到 1\n\nprint("發射！")\n',
  hints: ['條件是 <code>while n &gt;= 1:</code>（或 <code>n &gt; 0</code>）。', '迴圈裡先 <code>print(n)</code>，再 <code>n -= 1</code>，兩行都要縮排。'],
  sol: 'n = 10\nwhile n >= 1:\n    print(n)\n    n -= 1\nprint("發射！")\n',
  check: r => {
    if (!uses(r.code, /\bwhile\b/)) return '這一步請練習用 while 迴圈。';
    return same(r, ['10', '9', '8', '7', '6', '5', '4', '3', '2', '1', '發射！']);
  }
},

{ id: 'goal', title: '還要多久？用 while 計算次數',
  body: `
<p>while 很適合回答「<b>要多久才能達到目標</b>」這種問題。例如：每天跑 3 公里，要幾天才能累積到 20 公里？</p>
${ex('goal = 20\ndistance = 0\ndays = 0\nwhile distance < goal:\n    distance += 3\n    days += 1\nprint(f"需要 {days} 天，總共跑了 {distance} 公里")', { out: '需要 7 天，總共跑了 21 公里', notes: [
  ['distance = 0、days = 0', '兩個變數：累積的距離，和經過的天數。'],
  ['while distance < goal:', '還沒達到目標，就再跑一天。'],
  ['    distance += 3', '今天跑了 3 公里。'],
  ['    days += 1', '天數加 1，用來<b>計算迴圈跑了幾次</b>。'],
  ['print(…)', '離開迴圈時，distance 已經達到目標，days 就是答案。']
] })}
${table(['days', 'distance', 'distance < 20？'], [
  ['0', '0', '是，繼續'], ['1', '3', '是，繼續'], ['2', '6', '是，繼續'], ['……', '……', '……'], ['6', '18', '是，繼續'], ['7', '21', '否，停止']
])}
<p>這種「用一個變數數數看跑了幾圈」的變數叫做<b>計數器</b>，和上一課的累加一樣常用。</p>
${pit(['條件的方向寫反，寫成 <code>while distance &gt; goal</code>，一開始就不成立，迴圈一次都沒跑。'])}`,
  quiz: { q: '如果範例改成每天跑 5 公里，需要幾天？', opts: ['4 天', '5 天', '3 天'], ans: 0,
    why: '5、10、15、20：第 4 天累積到 20，20 < 20 不成立，停止。' },
  task: '存錢計畫：目標 <code>goal</code> 是 50000 元，每個月存 <code>save</code> 3000 元。用 while 算出要存幾個月才會達到或超過目標，印出 <code>需要 17 個月</code>。系統會換不同的目標金額測試。',
  starter: 'goal = 50000\nsave = 3000\nmoney = 0\nmonths = 0\n# 用 while：還沒存到 goal，就再存一個月\n\nprint(f"需要 {months} 個月")\n',
  hints: ['條件是 <code>while money &lt; goal:</code>。', '迴圈裡要做兩件事：<code>money += save</code> 和 <code>months += 1</code>。'],
  sol: 'goal = 50000\nsave = 3000\nmoney = 0\nmonths = 0\nwhile money < goal:\n    money += save\n    months += 1\nprint(f"需要 {months} 個月")\n',
  check: (r, h) => {
    if (!uses(r.code, /\bwhile\b/)) return '這一步請練習用 while 迴圈。';
    return cases(r.code, h, 'goal', [['50000', ['需要 17 個月']], ['3000', ['需要 1 個月']], ['10000', ['需要 4 個月']]]);
  }
},

{ id: 'guess', title: 'while 搭配 input：猜數字',
  body: `
<p>while 和 input() 是好搭檔：可以<b>一直問使用者，直到答案符合要求</b>。例如密碼輸入：</p>
${ex('password = ""\nwhile password != "python":\n    password = input("請輸入密碼：")\nprint("登入成功！")', { stdin: ['123', 'abc', 'python'], out: '請輸入密碼：123\n請輸入密碼：abc\n請輸入密碼：python\n登入成功！', notes: [
  ['password = ""', '先放一個空字串，讓第一次檢查條件時有東西可以比較。'],
  ['while password != "python":', '密碼還不對，就繼續問。'],
  ['    password = input(…)', '每一圈讀入新的密碼，取代舊的。'],
  ['print("登入成功！")', '輸入 python 後條件不成立，離開迴圈。']
] })}
<p>範例的「輸入資料」準備了三行：123、abc、python，所以迴圈跑了三圈。按「執行範例」時會自動帶入這些輸入。</p>
<h3>迴圈裡也能用 if</h3>
<p>猜數字遊戲需要在每一圈告訴玩家「太大」或「太小」，所以迴圈裡要放 if / elif。</p>
${tip('寫這種程式時，先想清楚：<b>什麼時候要繼續問</b>（這就是 while 的條件），以及<b>每一圈要做什麼</b>（這就是迴圈裡的程式）。')}
${pit(['while 條件裡用的變數，在迴圈前沒有先建立，會出現 NameError。這就是範例先寫 password = "" 的原因。', '在迴圈裡讀入的數字忘了用 int() 轉換，拿文字和數字比大小會出現 TypeError。'])}`,
  stdin: ['3', '9', '7'],
  task: '猜數字遊戲：答案是 <code>secret = 7</code>。一直讓玩家輸入數字，猜得太小印出 <code>太小了</code>，太大印出 <code>太大了</code>。猜中時離開迴圈，印出 <code>猜對了！</code>。',
  starter: 'secret = 7\nguess = 0\nwhile guess != secret:\n    guess = int(input("請猜一個數字："))\n    # 太小印「太小了」，太大印「太大了」\n\nprint("猜對了！")\n',
  hints: ['在迴圈裡、input 那行下面，用 <code>if guess &lt; secret:</code> 判斷太小。', '接著 <code>elif guess &gt; secret:</code> 判斷太大。猜中時兩個條件都不成立，什麼都不印，然後 while 條件不成立就離開了。'],
  sol: 'secret = 7\nguess = 0\nwhile guess != secret:\n    guess = int(input("請猜一個數字："))\n    if guess < secret:\n        print("太小了")\n    elif guess > secret:\n        print("太大了")\nprint("猜對了！")\n',
  check: (r, h) => io(r.code, h, [
    [['3', '9', '7'], ['太小了', '太大了', '猜對了！']],
    [['7'], ['猜對了！']],
    [['10', '8', '1', '5', '7'], ['太大了', '太大了', '太小了', '太小了', '猜對了！']]
  ])
},

{ id: 'break', title: 'break：隨時跳出迴圈',
  body: `
<p>有時候要在迴圈<b>中間</b>決定是否結束，例如「輸入 0 就結束」。這時可以用 <code>while True</code> 搭配 <code>break</code>：</p>
${ex('while True:\n    word = input("請輸入一個字（輸入 q 結束）：")\n    if word == "q":\n        break\n    print(f"你輸入了：{word}")\nprint("程式結束")', { stdin: ['貓', '狗', 'q'], out: '請輸入一個字（輸入 q 結束）：貓\n你輸入了：貓\n請輸入一個字（輸入 q 結束）：狗\n你輸入了：狗\n請輸入一個字（輸入 q 結束）：q\n程式結束', notes: [
  ['while True:', '條件直接寫 True，永遠成立。看起來是無限迴圈，但我們會用 break 離開。'],
  ['if word == "q":', '檢查是不是要結束了。'],
  ['        break', '<b>立刻跳出</b>整個迴圈，連下面的 print 都不執行，直接跳到迴圈後面。'],
  ['print("程式結束")', 'break 之後從這裡繼續。']
] })}
<h3>break 的用途</h3>
<p>當「要不要結束」需要在拿到資料<b>之後</b>才能判斷時，while True + break 比較好寫。像記帳、點餐、輸入成績這種「一直輸入，直到某個特殊值為止」的程式，很常用這個寫法。</p>
${tip('break 一定要寫在 if 裡面。如果 break 沒有條件，迴圈跑一圈就會立刻結束。')}
${pit(['用了 while True 卻忘了寫 break，變成真正的無限迴圈。', '把 break 放在 print 之後，結果輸入 q 時也被印出來了。順序很重要：先檢查要不要結束，再處理資料。'])}
${terms([['break', '立刻跳出目前所在的迴圈。']])}`,
  quiz: { q: '輸入資料依序是 5、0、8 時，下面的程式會印出什麼？', code: 'while True:\n    n = int(input())\n    if n == 0:\n        break\n    print(n * 2)', opts: ['10', '10、0、16', '10、16'], ans: 0,
    why: '輸入 5 時印出 10；輸入 0 時 break，迴圈立刻結束，後面的 8 根本沒有被讀取。' },
  stdin: ['120', '45', '300', '0'],
  task: '記帳小幫手：一直讀入花費的金額（整數），<b>輸入 0 時結束</b>，然後印出 <code>總共花了 465 元</code>（依照輸入的金額加總）。',
  starter: 'total = 0\nwhile True:\n    money = int(input("花了多少錢？（輸入 0 結束）"))\n    # 如果是 0 就跳出迴圈，否則加進 total\n\nprint(f"總共花了 {total} 元")\n',
  hints: ['先檢查：<code>if money == 0:</code>，底下縮排寫 <code>break</code>。', '不是 0 的話（if 的外面，但仍在迴圈裡），寫 <code>total += money</code>。'],
  sol: 'total = 0\nwhile True:\n    money = int(input("花了多少錢？（輸入 0 結束）"))\n    if money == 0:\n        break\n    total += money\nprint(f"總共花了 {total} 元")\n',
  check: (r, h) => {
    if (!uses(r.code, /\bbreak\b/)) return '這一步請練習用 break 跳出迴圈。';
    return io(r.code, h, [[['120', '45', '300', '0'], ['總共花了 465 元']], [['50', '0'], ['總共花了 50 元']], [['0'], ['總共花了 0 元']]]);
  }
}

]});
}
