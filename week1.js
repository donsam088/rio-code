/* Rio Code — Week 1. Theme: Garage AI Tycoon (inspired by the Roblox game the boys play).
   Day = {id,title,emoji,goal,learn:[{t,body,code,out}],quiz:[...],code:[{id,t,task,start,tests:[{inputs,expect:[regex]}],must:[regex],hint,solution,captain}],build:{task,tests,hint}} */
const OLD=[{n:1,title:"Wake up your AI",days:[
{id:"w1d1",title:"print & text",emoji:"🖨️",goal:"Make Python talk: print text, numbers and a title screen.",
 learn:[
  {t:"Code = instructions",body:"Code is a list of instructions. Python reads them <b>top to bottom</b>, one line at a time. <code>print()</code> shows something on the screen.",code:'print("WAKE IT UP")',out:"WAKE IT UP"},
  {t:"Text needs quotes",body:"Text is called a <b>string</b>. It must be inside quotes <code>\" \"</code>. Numbers don't need quotes, and Python can do maths with them.",code:'print("5 + 3")\nprint(5 + 3)',out:"5 + 3\n8"},
  {t:"Comments are notes",body:"A line starting with <code>#</code> is a note for humans. Python skips it.",code:'# this is my garage AI\nprint("Booting...")',out:"Booting..."},
  {t:"Tricks with print",body:"A comma adds a space. <code>print()</code> on its own makes an empty line. <code>\"=\" * 10</code> repeats text 10 times.",code:'print("GPU", "ready")\nprint("=" * 10)',out:"GPU ready\n=========="},
  {t:"Errors are clues, not failures",body:"Every coder gets errors all day. Python is <b>picky</b>: <code>Print</code> with a capital P is wrong, and a missing quote breaks the line. Read the error. It tells you the line number.",code:'Print("hi")   # ❌ NameError\nprint("hi)   # ❌ SyntaxError',out:""}
 ],
 quiz:[
  {k:"mc",q:"What does this print?",code:'print("Hello AI")',o:["Hello AI",'"Hello AI"',"print Hello AI"],a:0,why:"The quotes are not shown, only the text inside them."},
  {k:"mc",q:"What does this print?",code:"print(10 + 5)",o:["10 + 5","15","105"],a:1,why:"No quotes means it's a number, so Python does the maths."},
  {k:"mc",q:"What does this print?",code:'print("10" + "5")',o:["15","105","10 + 5"],a:1,why:"With quotes they are strings. + glues strings together: \"10\" + \"5\" = \"105\"."},
  {k:"mc",q:"Which line has a bug?",o:['print("GPU ready")','Print("GPU ready")','print( "GPU ready" )'],a:1,why:"Python is case-sensitive. It must be lowercase print."},
  {k:"mc",q:"What does this print?",code:'print("ab" * 3)',o:["ab3","ababab","ab ab ab"],a:1,why:"* repeats a string."},
  {k:"mc",q:"What does Python do with this line?",code:"# buy a new GPU",o:["Buys a GPU","Shows the text","Nothing. It's a comment"],a:2,why:"# means comment. Python skips it."},
  {k:"build",q:"Build the line that shows: Rig online",tiles:["print","(",'"Rig online"',")"],extra:["Print",'"'],why:'print("Rig online")'},
  {k:"mc",q:"What does this print?",code:'print("Money:", 150)',o:["Money:150","Money: 150",'"Money:", 150'],a:1,why:"A comma adds one space between the items."}
 ],
 code:[
  {id:"c1",t:"Wake it up",task:"Make Python print exactly: <code>WAKE IT UP</code>",start:"# type your code below\n",tests:[{expect:["^WAKE IT UP$"]}],hint:'Use print("...") with the text inside quotes. Capitals matter!',solution:'print("WAKE IT UP")'},
  {id:"c2",t:"Status screen",task:"Print 3 lines:<br><code>Garage AI Tycoon</code><br><code>Player: YOUR NAME</code><br><code>Money: $150</code>",start:"",tests:[{expect:["Garage AI Tycoon","Player: \\S+","Money: \\$150"]}],hint:"Use three print lines, one for each line of the screen.",solution:'print("Garage AI Tycoon")\nprint("Player: Nadeem")\nprint("Money: $150")'},
  {id:"c3",t:"Border",task:"Print a border of 20 <code>=</code> signs using <code>*</code> (don't type 20 of them!).",start:"",tests:[{expect:["^={20}$"]}],must:["\\*\\s*20"],hint:'"=" * 20',solution:'print("=" * 20)'},
  {id:"c4",t:"⭐ Captain: robot face",captain:true,task:"Draw a robot face with at least 4 print lines. Use <code>*</code> at least once. Example top: <code>+-----+</code>",start:"",tests:[{expect:["(?:.*\\n){3,}"]}],must:["\\*"],hint:'print("+" + "-" * 5 + "+")',solution:'print("+" + "-" * 7 + "+")\nprint("|  o o  |")\nprint("|   ^   |")\nprint("| \\\\___/ |")\nprint("+" + "-" * 7 + "+")'}
 ],
 build:{task:"Start <b>your own Garage AI Tycoon</b> game! Make the title screen:<br>• a border line made with <code>*</code><br>• the game title (your own name for it!)<br>• the line <code>Your garage is ready</code><br>• another border",tests:[{expect:["Your garage is ready","([=\\-*#~])\\1{9,}"]}],hint:'print("=" * 30)\nprint("   GARAGE AI TYCOON")\nprint("Your garage is ready")\nprint("=" * 30)'}
},
{id:"w1d2",title:"variables & maths",emoji:"💰",goal:"Store money and power in variables, then do the maths.",
 learn:[
  {t:"A variable is a labelled box",body:"<code>money = 150</code> makes a box called <code>money</code> and puts 150 inside. The <code>=</code> means <b>put into</b>, not \"equals\".",code:"money = 150\nprint(money)",out:"150"},
  {t:"Change what's in the box",body:"Buying a GPU? Take the price out. <code>money = money - 120</code> means: take the old money, subtract 120, put the result back.",code:"money = 150\nmoney = money - 120\nprint(money)",out:"30"},
  {t:"Shortcuts",body:"<code>money += 99</code> adds 99. <code>money -= 20</code> takes away 20.",code:"money = 30\nmoney += 99\nprint(money)",out:"129"},
  {t:"Maths signs",body:"<code>+</code> add · <code>-</code> subtract · <code>*</code> times · <code>/</code> divide (gives a decimal) · <code>//</code> divide and drop the decimal.",code:"print(660 * 60)\nprint(7 / 2)\nprint(7 // 2)",out:"39600\n3.5\n3"},
  {t:"f-strings: mix text and variables",body:"Put <code>f</code> before the quotes and the variable in <code>{ }</code>.",code:'tf = 6\nprint(f"Power: {tf} TF")',out:"Power: 6 TF"},
  {t:"Naming rules",body:"No spaces (use <code>_</code>), don't start with a number, and capitals matter: <code>Money</code> and <code>money</code> are two different boxes.",code:"gpu_price = 120   # ✅\ngpu price = 120   # ❌",out:""}
 ],
 quiz:[
  {k:"mc",q:"What does this print?",code:"money = 150\nmoney = money - 50\nprint(money)",o:["150","100","money"],a:1,why:"150 − 50 = 100, and that goes back into money."},
  {k:"mc",q:"What does this print?",code:'money = 150\nprint("money")',o:["150","money","error"],a:1,why:"With quotes it's just the word money, not the box."},
  {k:"mc",q:"What does this print?",code:"x = 5\nx += 3\nprint(x)",o:["5","3","8"],a:2,why:"+= 3 adds 3 to x."},
  {k:"mc",q:"Which name is NOT allowed?",o:["gpu_price","gpu price","gpuPrice"],a:1,why:"Variable names can't have spaces."},
  {k:"mc",q:"What does this print?",code:"print(10 // 3)",o:["3.33","3","1"],a:1,why:"// divides and drops the decimal."},
  {k:"mc",q:"What does this print?",code:'tf = 40\nprint(f"Power {tf}")',o:["Power {tf}","Power 40","f Power 40"],a:1,why:"The f-string swaps {tf} for its value."},
  {k:"build",q:"Build: add 99 to money",tiles:["money","+=","99"],extra:["=","+"],why:"money += 99"},
  {k:"mc",q:"Bug hunt: why does this crash?",code:"print(Money)\n# earlier: money = 150",o:["print is wrong","Money ≠ money (capital M)","150 is too big"],a:1,why:"Capitals matter: Money and money are different names."}
 ],
 code:[
  {id:"c1",t:"Buy a GPU",task:"Make <code>money = 150</code> and <code>gpu_price = 120</code>. Take the price away from money, then print the money left.",start:"money = 150\ngpu_price = 120\n",tests:[{expect:["^30$"]}],must:["gpu_price","-"],hint:"money = money - gpu_price, then print(money)",solution:"money = 150\ngpu_price = 120\nmoney = money - gpu_price\nprint(money)"},
  {id:"c2",t:"Earnings",task:"Your rig earns <code>99</code> dollars per minute. Make <code>earn = 99</code> and <code>minutes = 10</code>. Print the total earned.",start:"",tests:[{expect:["990"]}],must:["earn","minutes","\\*"],hint:"earn * minutes",solution:"earn = 99\nminutes = 10\nprint(earn * minutes)"},
  {id:"c3",t:"Power display",task:"Make <code>tf = 6</code>. Use an f-string to print: <code>Power: 6 TF</code>",start:"tf = 6\n",tests:[{expect:["^Power: 6 TF$"]}],must:['f"|f\''],hint:'print(f"Power: {tf} TF")',solution:'tf = 6\nprint(f"Power: {tf} TF")'},
  {id:"c4",t:"⭐ Captain: is the upgrade worth it?",captain:true,task:"Old rig earns 99 per minute. New rig earns 660 per minute. Using variables, print <b>how much more you earn in one hour</b>.",start:"old = 99\nnew = 660\n",tests:[{expect:["33660"]}],must:["old","new"],hint:"(new - old) * 60",solution:"old = 99\nnew = 660\nprint((new - old) * 60)"}
 ],
 build:{task:"Add to your tycoon, <b>below your title screen</b>:<br>• variables <code>money = 150</code>, <code>tf = 6</code>, <code>earn = 99</code><br>• a status panel using f-strings, like <code>Money: $150</code>, <code>Power: 6 TF</code>, <code>Earning: $99/min</code>",tests:[{expect:["150","6 ?TF","99"]}],must:["money\\s*=","tf\\s*=","earn\\s*="],hint:'money = 150\ntf = 6\nearn = 99\nprint(f"Money: ${money}")\nprint(f"Power: {tf} TF")\nprint(f"Earning: ${earn}/min")'}
},
{id:"w1d3",title:"input: talk to your AI",emoji:"⌨️",goal:"Ask the player questions and use the answers.",
 learn:[
  {t:"input() asks a question",body:"<code>input()</code> waits for the player to type, then gives you what they typed.",code:'name = input("Your name? ")\nprint(f"Hi {name}!")',out:"Your name? Faris\nHi Faris!"},
  {t:"input() always gives TEXT",body:"Even if you type 5, Python gets the text <code>\"5\"</code>. You can't do maths with text.",code:'x = input("Number? ")   # typed 5\nprint(x + x)',out:"55   ← glued, not added!"},
  {t:"int() turns text into a number",body:"Wrap it: <code>int(input())</code>. Now maths works.",code:'x = int(input("Number? "))   # typed 5\nprint(x + x)',out:"10"},
  {t:"Text + number = crash",body:"<code>\"Money: \" + 150</code> gives a <b>TypeError</b>. Fix: use an f-string, or <code>str(150)</code>.",code:'money = 150\nprint("Money: " + str(money))\nprint(f"Money: {money}")',out:"Money: 150\nMoney: 150"}
 ],
 quiz:[
  {k:"mc",q:"The player types 7. What is the type of x?",code:"x = input()",o:["a number","text (a string)","nothing"],a:1,why:"input() always gives a string."},
  {k:"mc",q:"Player types 4. What prints?",code:"x = input()\nprint(x * 2)",o:["8","44","error"],a:1,why:"\"4\" * 2 repeats the text: 44."},
  {k:"mc",q:"Player types 4. What prints?",code:"x = int(input())\nprint(x * 2)",o:["8","44","error"],a:0,why:"int() made it a number, so 4 × 2 = 8."},
  {k:"mc",q:"Why does this crash?",code:'money = 150\nprint("Money: " + money)',o:["Text + number can't be glued","print is wrong","money is too big"],a:0,why:"Use an f-string or str(money)."},
  {k:"build",q:"Build: ask for a number and keep it as a number",tiles:["n","=","int","(","input","(",")",")"],extra:["str","print"],why:"n = int(input())"},
  {k:"mc",q:"Which is the best way to show money?",o:['print("Money: " + money)','print(f"Money: {money}")','print(Money: money)'],a:1,why:"f-strings mix text and numbers safely."}
 ],
 code:[
  {id:"c1",t:"Welcome",task:"Ask the player's name, then print <code>Welcome, NAME!</code>",start:"",tests:[{inputs:["Faris"],expect:["Welcome, Faris!"]},{inputs:["Nadeem"],expect:["Welcome, Nadeem!"]}],must:["input"],hint:'name = input("Name? ")\nprint(f"Welcome, {name}!")',solution:'name = input("Name? ")\nprint(f"Welcome, {name}!")'},
  {id:"c2",t:"How long?",task:"Ask <b>how many minutes</b> the rig runs. It earns 99 per minute. Print the total.",start:"",tests:[{inputs:["5"],expect:["495"]},{inputs:["10"],expect:["990"]}],must:["int\\s*\\("],hint:'m = int(input("Minutes? "))\nprint(m * 99)',solution:'m = int(input("Minutes? "))\nprint(m * 99)'},
  {id:"c3",t:"Shopping maths",task:"Ask for <b>your money</b>, then the <b>part price</b>. Print <code>Money left: $X</code>",start:"",tests:[{inputs:["150","120"],expect:["Money left: \\$30"]},{inputs:["500","400"],expect:["Money left: \\$100"]}],hint:"Two int(input()) lines, then subtract.",solution:'money = int(input("Money? "))\nprice = int(input("Price? "))\nprint(f"Money left: ${money - price}")'},
  {id:"c4",t:"⭐ Captain: RAM sale",captain:true,task:"Ask how many RAM sticks and the price of one. There's a 10% discount. Print the total as a whole number (hint: <code>int()</code> or <code>round()</code>).",start:"",tests:[{inputs:["2","50"],expect:["^90$"]},{inputs:["4","25"],expect:["^90$"]}],hint:"total = n * price * 0.9, then print(round(total))",solution:'n = int(input("Sticks? "))\np = int(input("Price? "))\nprint(round(n * p * 0.9))'}
 ],
 build:{task:"At the <b>start</b> of your tycoon (after the title), ask:<br>• the player's name<br>• a name for their AI<br>Then print <code>AINAME is online! Owner: PLAYER</code>",tests:[{inputs:["Nadeem","Chatterbox","yes"],expect:["Chatterbox is online! Owner: Nadeem"]}],must:["input"],hint:'player = input("Your name? ")\nai = input("Name your AI: ")\nprint(f"{ai} is online! Owner: {player}")'}
},
{id:"w1d4",title:"if / else: can I afford it?",emoji:"🤔",goal:"Make decisions: buy only if you have the money and the power.",
 learn:[
  {t:"Comparisons give True or False",body:"<code>==</code> equal · <code>!=</code> not equal · <code>&gt;</code> <code>&lt;</code> · <code>&gt;=</code> <code>&lt;=</code>. Note: <code>=</code> puts into a box, <code>==</code> asks a question.",code:"money = 150\nprint(money >= 120)\nprint(money == 99)",out:"True\nFalse"},
  {t:"if: do it only when True",body:"End the if line with a <b>colon</b> <code>:</code>. The lines inside are pushed in by <b>4 spaces</b>.",code:'money = 150\nif money >= 120:\n    print("Bought the GPU!")\n    money -= 120\nprint(money)',out:"Bought the GPU!\n30"},
  {t:"else: the other way",body:"<code>else:</code> runs when the if was False.",code:'money = 100\nif money >= 120:\n    print("Bought!")\nelse:\n    print("Not enough money")',out:"Not enough money"},
  {t:"elif: more choices",body:"Check one thing after another. The first True wins.",code:'temp = 70\nif temp > 80:\n    print("Too hot!")\nelif temp >= 60:\n    print("Warm")\nelse:\n    print("Cool")',out:"Warm"},
  {t:"and / or",body:"<code>and</code>: both must be True. <code>or</code>: one is enough.",code:'money = 150\npower_ok = True\nif money >= 120 and power_ok:\n    print("Upgrade!")',out:"Upgrade!"}
 ],
 quiz:[
  {k:"mc",q:"What prints?",code:"print(5 > 3)",o:["5 > 3","True","False"],a:1,why:"5 is bigger than 3, so it's True."},
  {k:"mc",q:"What's wrong?",code:'if money > 100\n    print("rich")',o:["Missing : after the if line","Missing quotes","Nothing"],a:0,why:"The if line must end with a colon."},
  {k:"mc",q:"money = 50. What prints?",code:'if money >= 120:\n    print("Buy")\nelse:\n    print("Save")',o:["Buy","Save","Both"],a:1,why:"50 >= 120 is False, so else runs."},
  {k:"mc",q:"Which is a QUESTION (comparison)?",o:["x = 5","x == 5","x += 5"],a:1,why:"== asks whether they're equal. = puts a value in."},
  {k:"mc",q:"temp = 90. What prints?",code:'if temp > 80:\n    print("Hot")\nelif temp > 60:\n    print("Warm")',o:["Hot","Warm","Hot and Warm"],a:0,why:"The first True wins. elif is skipped."},
  {k:"mc",q:"What's the bug?",code:'if money >= 120:\nprint("Buy")',o:["The print needs 4 spaces in front","Wrong sign","Nothing"],a:0,why:"Lines inside an if must be indented (IndentationError)."},
  {k:"build",q:"Build the if line: money is at least 120",tiles:["if","money",">=","120",":"],extra:["=","else"],why:"if money >= 120:"},
  {k:"mc",q:"money=150, power_ok=False. Does it print?",code:'if money >= 120 and power_ok:\n    print("Upgrade")',o:["Yes","No"],a:1,why:"and needs BOTH to be True."}
 ],
 code:[
  {id:"c1",t:"Can I buy it?",task:"<code>money = 150</code>, <code>price = 120</code>. If money is enough, print <code>Bought!</code>, otherwise <code>Not enough money</code>.",start:"money = 150\nprice = 120\n",tests:[{expect:["^Bought!$"]}],must:["if","else"],hint:'if money >= price:\n    print("Bought!")\nelse:\n    print("Not enough money")',solution:'money = 150\nprice = 120\nif money >= price:\n    print("Bought!")\nelse:\n    print("Not enough money")'},
  {id:"c2",t:"How much more?",task:"Ask for the player's money. The Pulse GPU costs 120. If they can afford it, print <code>You can buy the Pulse GPU</code>. If not, print <code>You need $X more</code>.",start:"",tests:[{inputs:["100"],expect:["You need \\$20 more"]},{inputs:["150"],expect:["You can buy the Pulse GPU"]}],hint:"In the else, work out 120 - money inside an f-string.",solution:'money = int(input("Money? "))\nif money >= 120:\n    print("You can buy the Pulse GPU")\nelse:\n    print(f"You need ${120 - money} more")'},
  {id:"c3",t:"Power check",task:"The power supply gives 1200 watts. Ask how many watts the new parts need. Print <code>Power OK</code> or <code>Power problem! Upgrade PSU</code>.",start:"psu = 1200\n",tests:[{inputs:["1500"],expect:["Power problem! Upgrade PSU"]},{inputs:["900"],expect:["Power OK"]}],hint:"if need <= psu:",solution:'psu = 1200\nneed = int(input("Watts needed? "))\nif need <= psu:\n    print("Power OK")\nelse:\n    print("Power problem! Upgrade PSU")'},
  {id:"c4",t:"⭐ Captain: room temperature",captain:true,task:"Ask the room temperature. Above 80: <code>Too hot! Add a fan</code>. 60 to 80: <code>Warm</code>. Below 60: <code>Cool</code>.",start:"",tests:[{inputs:["85"],expect:["Too hot! Add a fan"]},{inputs:["70"],expect:["^Warm$"]},{inputs:["40"],expect:["^Cool$"]}],must:["elif"],hint:"if / elif / else, checking the biggest first.",solution:'t = int(input("Temp? "))\nif t > 80:\n    print("Too hot! Add a fan")\nelif t >= 60:\n    print("Warm")\nelse:\n    print("Cool")'}
 ],
 build:{task:"Add the first <b>shop</b> to your tycoon:<br>• print an offer: <code>Pulse GPU: $120 (+6 TF)</code><br>• ask <code>Buy it? (yes/no)</code><br>• if yes <b>and</b> money is enough: take 120 off, add 6 to tf, and print the new money and power<br>• otherwise print a friendly message",tests:[{inputs:["Nadeem","Chatterbox","yes"],expect:["30","12"]},{inputs:["Nadeem","Chatterbox","no"],expect:["150"]}],must:["if"],hint:'answer = input("Buy it? (yes/no) ")\nif answer == "yes" and money >= 120:\n    money -= 120\n    tf += 6\n    print(f"Bought! Money: ${money}, Power: {tf} TF")\nelse:\n    print(f"Maybe later. Money: ${money}")'}
},
{id:"w1d5",title:"Friday: RigShop + Roblox day",emoji:"🛒",goal:"Build a real shop menu, then see the same code in Luau (Roblox's language).",
 learn:[
  {t:"This week you learned…",body:"<code>print</code> · strings · variables · maths · f-strings · <code>input</code> + <code>int</code> · <code>if/elif/else</code>. That's enough to build a real shop!"},
  {t:"Roblox speaks Luau",body:"Roblox games are coded in <b>Luau</b>. The ideas are the same as Python. Only the spelling changes.",code:'-- Luau\nprint("WAKE IT UP")\nlocal money = 150\nmoney = money - 120\nprint(money)',out:"WAKE IT UP\n30"},
  {t:"if in Luau",body:"Python uses <code>:</code> and spaces. Luau uses <code>then</code> and <code>end</code>.",code:'-- Luau\nif money >= 120 then\n    print("Bought!")\nelse\n    print("Not enough")\nend',out:""},
  {t:"Python ↔ Luau cheat sheet",body:"<table class='cmp'><tr><th>Python</th><th>Luau</th></tr><tr><td># comment</td><td>-- comment</td></tr><tr><td>money = 150</td><td>local money = 150</td></tr><tr><td>!=</td><td>~=</td></tr><tr><td>\"a\" + \"b\"</td><td>\"a\" .. \"b\"</td></tr><tr><td>if x: … </td><td>if x then … end</td></tr><tr><td>True / False</td><td>true / false</td></tr></table>"}
 ],
 quiz:[
  {k:"mc",q:"Python: <code>money = 150</code>. In Luau it's…",o:["local money = 150","var money = 150","money := 150"],a:0,why:"Luau uses local to make a new variable."},
  {k:"mc",q:"How does a Luau if block finish?",o:["with a colon :","with end","with }"],a:1,why:"if … then … end"},
  {k:"mc",q:"A comment in Luau starts with…",o:["#","//","--"],a:2,why:"Two dashes in Luau. Python uses #."},
  {k:"mc",q:"\"not equal\" in Luau is…",o:["!=","~=","<>"],a:1,why:"Luau uses ~=."},
  {k:"mc",q:"Glue two strings in Luau:",o:['"a" + "b"','"a" .. "b"','"a" & "b"'],a:1,why:"Luau uses .. to join strings."},
  {k:"mc",q:"Which language do most AI engineers use?",o:["Luau","Python","Scratch"],a:1,why:"Python is the main language of AI. Luau is for Roblox games."}
 ],
 code:[
  {id:"c1",t:"RigShop v1",task:"Start with <code>money = 150</code>. Print a menu:<br><code>1) RAM 32GB - $50</code><br><code>2) Pulse GPU - $120</code><br><code>3) Fan - $20</code><br>Ask for a choice (1, 2 or 3). Use <code>if/elif</code> to buy it and print <code>You bought ITEM! Money left: $X</code>.",start:"money = 150\n",tests:[{inputs:["2"],expect:["Pulse GPU","Money left: \\$30"]},{inputs:["1"],expect:["Money left: \\$100"]},{inputs:["3"],expect:["Money left: \\$130"]}],must:["elif"],hint:'choice = input("Choose 1, 2 or 3: ")\nif choice == "1":\n    money -= 50\n    print(f"You bought RAM 32GB! Money left: ${money}")\nelif choice == "2":\n    ...',solution:'money = 150\nprint("1) RAM 32GB - $50")\nprint("2) Pulse GPU - $120")\nprint("3) Fan - $20")\nchoice = input("Choose 1, 2 or 3: ")\nif choice == "1":\n    money -= 50\n    print(f"You bought RAM 32GB! Money left: ${money}")\nelif choice == "2":\n    money -= 120\n    print(f"You bought Pulse GPU! Money left: ${money}")\nelif choice == "3":\n    money -= 20\n    print(f"You bought Fan! Money left: ${money}")'},
  {id:"c2",t:"⭐ Captain: the expensive one",captain:true,task:"Add option <code>4) Apex GPU - $400</code>. If the player can't afford it, print <code>Not enough money</code> and DON'T take the money. Any other choice prints <code>Unknown choice</code>.",start:"",tests:[{inputs:["4"],expect:["Not enough money"]},{inputs:["9"],expect:["Unknown choice"]},{inputs:["2"],expect:["Money left: \\$30"]}],must:["else"],hint:"Inside the 4 branch, put another if money >= 400.",solution:'money = 150\nchoice = input("Choose: ")\nif choice == "2":\n    money -= 120\n    print(f"You bought Pulse GPU! Money left: ${money}")\nelif choice == "4":\n    if money >= 400:\n        money -= 400\n        print(f"You bought Apex GPU! Money left: ${money}")\n    else:\n        print("Not enough money")\nelse:\n    print("Unknown choice")'}
 ],
 build:{task:"Upgrade your tycoon's shop into a <b>menu</b> (like RigShop v1) instead of yes/no. Keep the title, the AI name and the status panel.<br>🎉 Friday show-and-tell: run your game for the family!",tests:[{inputs:["Nadeem","Chatterbox","2"],expect:["30"]}],must:["elif"],hint:"Replace the yes/no question with the 1/2/3 menu from RigShop v1."}
}
]}];
const OLD_COMING=[{n:2,title:"Loops, lists & the daily crate",bits:"while loops (earn every minute) · lists & dictionaries (your parts inventory) · random (daily crate 🎁) · Garage AI Tycoon v2"},{n:3,title:"Functions & real AI",bits:"functions (buy, upgrade, recycle) · save your game · build a tiny chatbot · ask AI to code and hunt its bugs · Demo day"}];
