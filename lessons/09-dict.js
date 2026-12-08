{
const { ex, pit, tip, terms, table, same, uses, cases } = PY;

PY.L.push({ id: 'dict', title: '字典 dict：用名字查資料', short: '字典', steps: [

{ id: 'create', title: '建立字典，用「鍵」查資料',
  body: `
<p>從這一課開始，我們要往「用 Python 處理工作上的資料」前進。第一個要學的工具是<b>字典</b>（dict）。</p>
<p>第 7 課的串列是用<b>編號</b>找資料：<code>fruits[0]</code>、<code>fruits[1]</code>。但很多資料用編號找很不方便。例如飲料店的價目表，你想知道「紅茶多少錢」，而不是「第 2 項多少錢」。</p>
<p>字典就像一本<b>真正的字典</b>或<b>價目表</b>：用一個名字（叫做<b>鍵</b>，key）查到對應的內容（叫做<b>值</b>，value）。如果你用過 Excel 的 VLOOKUP，字典做的就是同樣的事：拿一個名稱，查出它對應的資料。</p>
${ex('price = {"咖啡": 60, "紅茶": 35, "蛋糕": 80}\nprint(price["紅茶"])\nprint(price)\nprint(len(price))', { out: "35\n{'咖啡': 60, '紅茶': 35, '蛋糕': 80}\n3", notes: [
  ['{ }', '大括號圍起來的就是字典。'],
  ['"咖啡": 60', '每一組資料寫成「鍵: 值」，中間用冒號。這裡的鍵是 "咖啡"，值是 60。'],
  [', ', '每組資料之間用逗號隔開。'],
  ['price["紅茶"]', '在字典名稱後面加 [鍵]，就能查到對應的值。和串列一樣用中括號，只是裡面放的是鍵，不是編號。'],
  ['len(price)', '字典裡有幾組資料。']
] })}
<h3>串列和字典的差別</h3>
${table(['', '串列 list', '字典 dict'], [
  ['寫法', '<code>["咖啡", "紅茶"]</code>', '<code>{"咖啡": 60, "紅茶": 35}</code>'],
  ['怎麼找資料', '用編號：<code>drinks[0]</code>', '用鍵：<code>price["咖啡"]</code>'],
  ['適合', '一排有順序的資料', '「名稱 → 資料」的對照表']
])}
<p>鍵通常是文字，值可以是任何資料：數字、文字，甚至是串列。同一本字典裡，<b>鍵不能重複</b>，就像價目表上同一個品項不會出現兩次。</p>
${pit(['鍵是文字時要加引號：<code>price["紅茶"]</code>，寫成 <code>price[紅茶]</code> 會被當成變數，出現 NameError。', '查一個不存在的鍵，例如 <code>price["可樂"]</code>，會出現 KeyError。下一步會教怎麼先檢查。', '建立字典用大括號 <code>{ }</code>，查資料用中括號 <code>[ ]</code>，不要搞混。'])}
${terms([['字典（dict）', '用大括號把「鍵: 值」一組一組放在一起的資料。'], ['鍵（key）', '用來查資料的名稱，在同一本字典裡不能重複。'], ['值（value）', '鍵對應到的資料。']])}`,
  quiz: { q: '<code>stock = {"筆": 12, "尺": 5, "膠水": 8}</code>，<code>stock["尺"]</code> 是什麼？', opts: ['12', '5', '"尺"'], ans: 1,
    why: '用鍵 "尺" 查字典，得到它對應的值 5。' },
  task: '有一份價目表 <code>price</code>，變數 <code>item</code> 是客人點的東西。請用 <code>price[item]</code> 查出價格，印出<b>「蛋糕 一份 80 元」</b>這樣的句子。系統會把 item 換成別的品項測試，所以不能直接寫 80。',
  starter: 'price = {"咖啡": 60, "紅茶": 35, "蛋糕": 80}\nitem = "蛋糕"\n# 印出：蛋糕 一份 80 元\n',
  hints: ['價格可以用 <code>price[item]</code> 查到。', '用 f-string 把品名和價格放進句子：<code>print(f"{item} 一份 {price[item]} 元")</code>。'],
  sol: 'price = {"咖啡": 60, "紅茶": 35, "蛋糕": 80}\nitem = "蛋糕"\nprint(f"{item} 一份 {price[item]} 元")\n',
  check: async (r, h) => {
    const ok = same(r, ['蛋糕 一份 80 元']);
    if (ok !== true) return ok;
    return cases(r.code, h, 'item', [['"咖啡"', ['咖啡 一份 60 元']], ['"紅茶"', ['紅茶 一份 35 元']]]);
  }
},

{ id: 'update', title: '新增、修改，以及檢查鍵在不在',
  body: `
<p>字典建立之後可以隨時新增或修改資料，寫法和替變數換值很像：</p>
${ex('stock = {"咖啡豆": 10, "濾紙": 3}\nstock["馬克杯"] = 6\nstock["濾紙"] = stock["濾紙"] + 20\nprint(stock)', { out: "{'咖啡豆': 10, '濾紙': 23, '馬克杯': 6}", notes: [
  ['stock["馬克杯"] = 6', '字典裡<b>還沒有</b> "馬克杯" 這個鍵，所以會<b>新增</b>一組資料。'],
  ['stock["濾紙"] = stock["濾紙"] + 20', '字典裡<b>已經有</b> "濾紙"，所以是<b>修改</b>：先查出原本的 3，加 20，再存回去，變成 23。']
] })}
<p>同樣是 <code>字典[鍵] = 值</code>，鍵不存在就新增，鍵已經存在就覆蓋。</p>
<h3>先檢查，避免 KeyError</h3>
<p>查一個不存在的鍵會出錯。有兩種方法可以避免：</p>
${ex('stock = {"咖啡豆": 10, "濾紙": 3}\nprint("茶包" in stock)\nif "咖啡豆" in stock:\n    print("咖啡豆還有", stock["咖啡豆"], "包")\nprint(stock.get("茶包", 0))', { out: "False\n咖啡豆還有 10 包\n0", notes: [
  ['"茶包" in stock', '<code>鍵 in 字典</code> 會檢查這個鍵在不在字典裡，結果是 True 或 False。'],
  ['stock.get("茶包", 0)', '<code>get(鍵, 預設值)</code>：鍵存在就回傳它的值；不存在就回傳預設值（這裡是 0），不會出錯。']
] })}
${table(['寫法', '作用'], [
  ['<code>d[鍵]</code>', '查資料，鍵不存在會出錯'],
  ['<code>d[鍵] = 值</code>', '鍵不存在就新增，存在就修改'],
  ['<code>鍵 in d</code>', '檢查鍵在不在，結果是 True／False'],
  ['<code>d.get(鍵, 預設值)</code>', '查資料，鍵不存在時回傳預設值'],
  ['<code>del d[鍵]</code>', '刪除這組資料']
])}
${pit(['<code>in</code> 檢查的是<b>鍵</b>，不是值：<code>10 in stock</code> 是 False，因為 10 是值。', '<code>stock["濾紙"] + 20</code> 只是算出結果，沒有存回去；要寫 <code>stock["濾紙"] = stock["濾紙"] + 20</code>（或 <code>stock["濾紙"] += 20</code>）。'])}`,
  quiz: { q: '下面的程式會印出什麼？', code: 'd = {"a": 1}\nd["a"] = 5\nd["b"] = 2\nprint(d)', opts: ["{'a': 1, 'b': 2}", "{'a': 5, 'b': 2}", "{'a': 1, 'a': 5, 'b': 2}"], ans: 1,
    why: '"a" 已經存在，所以被改成 5；"b" 不存在，所以新增。鍵不會重複出現。' },
  task: '倉庫進貨了：品項是 <code>item</code>，數量是 <code>qty</code>。如果 item <b>已經在</b> stock 裡，就把數量加上去；如果<b>不在</b>，就新增這個品項。最後 <code>print(stock)</code>。系統會換成新的品項測試。',
  starter: 'stock = {"咖啡豆": 10, "濾紙": 3}\nitem = "濾紙"\nqty = 20\n# 已經有這個品項就加上去，沒有就新增\n\nprint(stock)\n',
  hints: ['用 <code>if item in stock:</code> 判斷品項在不在。', '在的話：<code>stock[item] = stock[item] + qty</code>；不在的話（else）：<code>stock[item] = qty</code>。', '更短的寫法：<code>stock[item] = stock.get(item, 0) + qty</code>，一行就能處理兩種情況。'],
  sol: 'stock = {"咖啡豆": 10, "濾紙": 3}\nitem = "濾紙"\nqty = 20\nif item in stock:\n    stock[item] = stock[item] + qty\nelse:\n    stock[item] = qty\n\nprint(stock)\n',
  check: async (r, h) => {
    const ok = same(r, ["{'咖啡豆': 10, '濾紙': 23}"]);
    if (ok !== true) return ok;
    return cases(r.code, h, 'item', [['"馬克杯"', ["{'咖啡豆': 10, '濾紙': 3, '馬克杯': 20}"]], ['"咖啡豆"', ["{'咖啡豆': 30, '濾紙': 3}"]]]);
  }
},

{ id: 'loop', title: '用 for 走過字典的每一組資料',
  body: `
<p>想把價目表整份印出來，可以用 for 迴圈搭配 <code>.items()</code>，一次拿到一組「鍵和值」：</p>
${ex('price = {"咖啡": 60, "紅茶": 35, "蛋糕": 80}\nfor name, p in price.items():\n    print(f"{name}：{p} 元")', { out: "咖啡：60 元\n紅茶：35 元\n蛋糕：80 元", notes: [
  ['price.items()', '把字典變成一組一組的（鍵, 值）。'],
  ['for name, p in …', '每一圈拿到一組，<b>鍵放進 name，值放進 p</b>。變數名稱可以自己取，但順序固定是「先鍵、後值」。'],
  ['print(f"…")', '第一圈 name 是咖啡、p 是 60；第二圈是紅茶、35；第三圈是蛋糕、80。']
] })}
<p>字典會記得資料加入的順序，所以迴圈會照建立時的順序走。</p>
<h3>只要鍵，或只要值</h3>
${ex('price = {"咖啡": 60, "紅茶": 35, "蛋糕": 80}\nfor name in price:\n    print(name)\nprint(sum(price.values()))\nprint(max(price.values()))', { out: "咖啡\n紅茶\n蛋糕\n175\n80", notes: [
  ['for name in price:', '直接走訪字典，拿到的是<b>鍵</b>。'],
  ['price.values()', '所有的<b>值</b>。可以交給 sum()、max() 這些第 7 課學過的函式。']
] })}
${pit(['寫成 <code>for name, p in price:</code>（少了 <code>.items()</code>），會出錯，因為直接走訪字典只會拿到鍵。', '<code>items</code> 後面要加括號：<code>price.items()</code>。'])}`,
  quiz: { q: '下面的程式會印出什麼？', code: 'ages = {"小明": 12, "小美": 15}\nfor k, v in ages.items():\n    print(k, v)', opts: ['第一行「小明 小美」，第二行「12 15」', '第一行「小明 12」，第二行「小美 15」', '第一行「12 小明」，第二行「15 小美」'], ans: 1,
    why: '每一圈拿到一組，k 是鍵（名字），v 是值（年齡），所以每行印出「名字 年齡」。' },
  task: '<code>scores</code> 是每個人的成績。請用 for 迴圈印出每個人的結果，<b>60 分以上</b>印「小明：85 分 及格」，<b>不到 60</b> 印「小美：58 分 不及格」。最後再印一行<b>「及格人數：2」</b>。系統會換一份成績單測試。',
  starter: 'scores = {"小明": 85, "小美": 58, "阿華": 72}\npassed = 0\n# 用 for 走過每個人，印出結果並計算及格人數\n\n',
  hints: ['迴圈這樣開頭：<code>for name, score in scores.items():</code>', '迴圈裡用 if／else 判斷 <code>score >= 60</code>，及格時順便 <code>passed += 1</code>。', '「及格人數」要在迴圈<b>結束後</b>才印，所以那行 print 不要縮排。'],
  sol: 'scores = {"小明": 85, "小美": 58, "阿華": 72}\npassed = 0\nfor name, score in scores.items():\n    if score >= 60:\n        print(f"{name}：{score} 分 及格")\n        passed += 1\n    else:\n        print(f"{name}：{score} 分 不及格")\nprint(f"及格人數：{passed}")\n',
  check: async (r, h) => {
    const ok = same(r, ['小明：85 分 及格', '小美：58 分 不及格', '阿華：72 分 及格', '及格人數：2']);
    if (ok !== true) return ok;
    return cases(r.code, h, 'scores', [['{"甲": 60, "乙": 59}', ['甲：60 分 及格', '乙：59 分 不及格', '及格人數：1']]]);
  }
},

{ id: 'count', title: '用字典分類加總：樞紐分析的原理',
  body: `
<p>工作上很常遇到這種問題：有一長串銷售紀錄，想知道<b>每間分店各賣了多少</b>。在 Excel 裡你可能會用樞紐分析表或 SUMIF。用字典也能做到，而且這個想法以後學 pandas 時會一直用到。</p>
${ex('sales = [["台北", 1200], ["台中", 800], ["台北", 500], ["高雄", 950], ["台中", 300]]\ntotal = {}\nfor shop, amount in sales:\n    if shop in total:\n        total[shop] += amount\n    else:\n        total[shop] = amount\nprint(total)', { out: "{'台北': 1700, '台中': 1100, '高雄': 950}", notes: [
  ['sales = [[…], […]]', '串列裡面再放串列：每一筆紀錄是 [分店, 金額]。'],
  ['total = {}', '一本空字典，準備用來記「每間分店的總額」。'],
  ['for shop, amount in sales:', '每一筆紀錄有兩個資料，可以一次拆開放進兩個變數：分店放進 shop，金額放進 amount。'],
  ['if shop in total:', '這間分店<b>已經記過</b>，就把金額加上去。'],
  ['else: total[shop] = amount', '<b>第一次</b>看到這間分店，就新增一組，從這筆金額開始。']
] })}
<h3>一步一步看字典怎麼變化</h3>
${table(['第幾筆', 'shop', 'amount', '做了什麼', 'total 變成'], [
  ['1', '台北', '1200', '第一次看到台北，新增', "{'台北': 1200}"],
  ['2', '台中', '800', '第一次看到台中，新增', "{'台北': 1200, '台中': 800}"],
  ['3', '台北', '500', '台北已經有了，加上去', "{'台北': 1700, '台中': 800}"],
  ['4', '高雄', '950', '第一次看到高雄，新增', "{…, '高雄': 950}"],
  ['5', '台中', '300', '台中已經有了，加上去', "{'台北': 1700, '台中': 1100, '高雄': 950}"]
], 'trace')}
${tip('也可以用 get 寫成一行：<code>total[shop] = total.get(shop, 0) + amount</code>。意思是「原本的總額（沒有就當 0）加上這筆金額」。')}
<p><b>計算次數</b>也是同樣的方法，只是每次加 1 而不是加金額。</p>
${pit(['把 <code>total = {}</code> 寫在迴圈裡面，每一圈都會重新變成空字典，最後只剩最後一筆。', '直接寫 <code>total[shop] += amount</code> 而沒有先檢查，第一次遇到某間分店時會出現 KeyError。'])}`,
  quiz: { q: '執行完後，<code>count</code> 是什麼？', code: 'count = {}\nfor x in ["貓", "狗", "貓"]:\n    count[x] = count.get(x, 0) + 1', opts: ["{'貓': 1, '狗': 1}", "{'貓': 2, '狗': 1}", "{'貓': 2, '狗': 1, '貓': 2}"], ans: 1,
    why: '第一次看到貓：0 + 1 = 1；看到狗：0 + 1 = 1；再看到貓：1 + 1 = 2。' },
  task: '<code>orders</code> 是今天每一杯飲料的點單。請算出<b>每種飲料各賣了幾杯</b>，然後照第一次出現的順序印出，例如<b>「咖啡：3 杯」</b>。系統會換一份點單測試。',
  starter: 'orders = ["咖啡", "紅茶", "咖啡", "奶茶", "咖啡", "紅茶"]\ncount = {}\n# 1. 算出每種飲料的杯數\n\n# 2. 印出每種飲料的杯數\n\n',
  hints: ['第一個迴圈：<code>for drink in orders:</code>，每看到一杯，就把 <code>count[drink]</code> 加 1（第一次看到時要從 1 開始）。', '可以用 <code>count[drink] = count.get(drink, 0) + 1</code>。', '第二個迴圈：<code>for drink, n in count.items():</code>，印出 <code>f"{drink}：{n} 杯"</code>。'],
  sol: 'orders = ["咖啡", "紅茶", "咖啡", "奶茶", "咖啡", "紅茶"]\ncount = {}\nfor drink in orders:\n    count[drink] = count.get(drink, 0) + 1\n\nfor drink, n in count.items():\n    print(f"{drink}：{n} 杯")\n',
  check: async (r, h) => {
    const ok = same(r, ['咖啡：3 杯', '紅茶：2 杯', '奶茶：1 杯']);
    if (ok !== true) return ok;
    return cases(r.code, h, 'orders', [['["奶茶", "奶茶", "綠茶"]', ['奶茶：2 杯', '綠茶：1 杯']]]);
  }
},

{ id: 'lookup', title: '綜合練習：用價目表計算訂單',
  body: `
<p>把這一課學到的組合起來，做一個工作上很常見的「查表計算」：手上有一份<b>訂單</b>（品項和數量），還有一份<b>價目表</b>，要算出每一項的金額和總金額。在 Excel 裡這通常要用 VLOOKUP 查價格，再乘上數量。</p>
${ex('price = {"咖啡": 60, "紅茶": 35}\norder = [["咖啡", 2], ["奶茶", 1]]\nfor name, qty in order:\n    if name in price:\n        print(name, price[name] * qty)\n    else:\n        print("價目表沒有", name)', { out: "咖啡 120\n價目表沒有 奶茶", notes: [
  ['for name, qty in order:', '每一筆訂單拆成品名和數量。'],
  ['if name in price:', '先確認價目表上有這個品項，才去查價格，避免 KeyError。'],
  ['price[name] * qty', '查到單價，再乘上數量。']
] })}
<p>現實中的資料常常會有意外，例如訂單上出現價目表沒有的品項。先用 <code>in</code> 檢查再處理，程式就不會因為一筆怪資料而整個停下來。</p>
${tip('這一課的「分類加總」和「查表」是處理報表時最常用的兩個動作。第 12、13 課會用 pandas 把它們變成一行程式，但原理和這裡完全一樣。', '接下來會學到')}`,
  task: '依照訂單 <code>order</code> 和價目表 <code>price</code>，每一項印出<b>「咖啡 x 2 = 120 元」</b>，最後印出<b>「總計：305 元」</b>。如果某個品項不在價目表裡，就印出<b>「找不到：可樂」</b>，而且不要算進總計。系統會換一份訂單測試。',
  starter: 'price = {"咖啡": 60, "紅茶": 35, "蛋糕": 80}\norder = [["咖啡", 2], ["蛋糕", 1], ["紅茶", 3]]\ntotal = 0\n# 計算每一項的金額，並累加到 total\n\nprint(f"總計：{total} 元")\n',
  hints: ['迴圈：<code>for name, qty in order:</code>', '在價目表裡的品項：先算 <code>money = price[name] * qty</code>，印出 <code>f"{name} x {qty} = {money} 元"</code>，再 <code>total += money</code>。', '不在價目表裡的（else）：<code>print(f"找不到：{name}")</code>。'],
  sol: 'price = {"咖啡": 60, "紅茶": 35, "蛋糕": 80}\norder = [["咖啡", 2], ["蛋糕", 1], ["紅茶", 3]]\ntotal = 0\nfor name, qty in order:\n    if name in price:\n        money = price[name] * qty\n        print(f"{name} x {qty} = {money} 元")\n        total += money\n    else:\n        print(f"找不到：{name}")\n\nprint(f"總計：{total} 元")\n',
  check: async (r, h) => {
    const ok = same(r, ['咖啡 x 2 = 120 元', '蛋糕 x 1 = 80 元', '紅茶 x 3 = 105 元', '總計：305 元']);
    if (ok !== true) return ok;
    return cases(r.code, h, 'order', [['[["蛋糕", 2], ["可樂", 1]]', ['蛋糕 x 2 = 160 元', '找不到：可樂', '總計：160 元']]]);
  }
}

] });
}
