/* Rio Code course plan — follows the chapter order of online-python.com "Python Fundamentals" (Faris's course):
   1 First steps · 2 Variables & types · 3 Numbers · 4 Strings · 5 Talking to the user (+project) · 6 Decisions · 7 Lists · 8 Loops (+project) · 9 Tuples, dicts & sets · 10 Functions · 11 Putting it together (+project) */
const [D1,OLD_IF,OLD_SHOP]=[OLD[0].days[0],OLD[0].days[3],OLD[0].days[4]];
const OLD_INPUT=OLD[0].days[2];
D1.ch=1;

const D2={id:"w1d2",ch:2,title:"variables & types",emoji:"📦",goal:"Store your rig's info in variables, and meet the 4 basic types.",
 learn:[
  {t:"A variable is a labelled box",body:"<code>money = 150</code> makes a box called <code>money</code> and puts 150 inside. The <code>=</code> means <b>put into</b>. Watch the 📦 boxes appear after you press Run!",code:"money = 150\nprint(money)",out:"150"},
  {t:"Boxes can change",body:"Put a new value in and the old one is gone.",code:"tf = 6\ntf = 12\nprint(tf)",out:"12"},
  {t:"4 types of things",body:"🔢 <b>int</b>: whole number <code>150</code><br>🔢 <b>float</b>: decimal <code>3.5</code><br>🔤 <b>str</b>: text <code>\"Chatterbox\"</code><br>✅ <b>bool</b>: <code>True</code> or <code>False</code>",code:'money = 150\nspeed = 3.5\nai = "Chatterbox"\nonline = True',out:""},
  {t:"type() tells you the type",body:"Not sure what's in a box? Ask Python.",code:'print(type(150))\nprint(type("150"))\nprint(type(True))',out:"<class 'int'>\n<class 'str'>\n<class 'bool'>"},
  {t:"Naming rules",body:"No spaces (use <code>_</code>), don't start with a number, and capitals matter: <code>Money</code> and <code>money</code> are different boxes. Pick names that explain themselves.",code:"gpu_price = 120   # ✅\ngpu price = 120   # ❌\n2gpu = 1          # ❌",out:""}
 ],
 quiz:[
  {k:"mc",q:"What is the type of <code>3.5</code>?",o:["int","float","str"],a:1,why:"A number with a decimal point is a float."},
  {k:"mc",q:"What is the type of <code>\"150\"</code>?",o:["int","str","bool"],a:1,why:"Quotes make it text (str), even if it looks like a number."},
  {k:"mc",q:"What is the type of <code>False</code>?",o:["str","bool","int"],a:1,why:"True and False are booleans (bool). They have no quotes and a capital first letter."},
  {k:"mc",q:"What prints?",code:"tf = 6\ntf = 40\nprint(tf)",o:["6","40","46"],a:1,why:"The new value replaces the old one."},
  {k:"mc",q:"Which name is NOT allowed?",o:["ai_name","ai name","aiName"],a:1,why:"No spaces in variable names."},
  {k:"mc",q:"What prints?",code:'money = 150\nprint("money")',o:["150","money","error"],a:1,why:"With quotes, it's just the word money, not the box."},
  {k:"build",q:"Build: make a variable online that is True",tiles:["online","=","True"],extra:['"True"',"=="],why:"online = True (no quotes, or it becomes text)"},
  {k:"mc",q:"Bug hunt: why does this crash?",code:"money = 150\nprint(Money)",o:["print is wrong","Money ≠ money (capital M)","150 is too big"],a:1,why:"Capitals matter."}
 ],
 code:[
  {id:"c1",t:"Fill your boxes",task:"Make 4 variables: <code>money</code> = 150, <code>gpu</code> = \"Spark\", <code>speed</code> = 2.5, <code>online</code> = True. Print each one.",start:"",tests:[{expect:["^150$","^Spark$","^2\\.5$","^True$"]}],must:["money\\s*=","gpu\\s*=","speed\\s*=","online\\s*="],hint:'money = 150\ngpu = "Spark"\n...\nprint(money)',solution:'money = 150\ngpu = "Spark"\nspeed = 2.5\nonline = True\nprint(money)\nprint(gpu)\nprint(speed)\nprint(online)'},
  {id:"c2",t:"Type detective",task:"Make <code>price = \"120\"</code> (with quotes!). Print its type.",start:'price = "120"\n',tests:[{expect:["<class 'str'>"]}],must:["type\\s*\\("],hint:"print(type(price))",solution:'price = "120"\nprint(type(price))'},
  {id:"c3",t:"Upgrade!",task:"Make <code>gpu = \"Spark\"</code>. On the next line change it to <code>\"Pulse\"</code>. Print gpu.",start:"",tests:[{expect:["^Pulse$"]}],must:["Spark"],hint:'gpu = "Spark"\ngpu = "Pulse"\nprint(gpu)',solution:'gpu = "Spark"\ngpu = "Pulse"\nprint(gpu)'},
  {id:"c4",t:"⭐ Captain: type report",captain:true,task:"Make one variable of each type: int, float, str and bool. Print the <b>type</b> of each (4 lines).",start:"",tests:[{expect:["<class 'int'>","<class 'float'>","<class 'str'>","<class 'bool'>"]}],hint:"print(type(x)) four times.",solution:'a = 150\nb = 2.5\nc = "AI"\nd = True\nprint(type(a))\nprint(type(b))\nprint(type(c))\nprint(type(d))'}
 ],
 build:{task:"Under your title screen, create your rig's variables:<br>• <code>money = 150</code> · <code>tf = 6</code> · <code>earn = 99</code><br>• <code>ai = \"YourAIName\"</code> · <code>online = True</code><br>Then print them, like <code>print(\"Money:\", money)</code>. Press ▶ Run and watch your garage come alive! 🖥️",tests:[{expect:["150","6"]}],must:["money\\s*=","tf\\s*=","earn\\s*=","ai\\s*="],hint:'money = 150\ntf = 6\nearn = 99\nai = "Chatterbox"\nonline = True\nprint("Money:", money)\nprint("Power:", tf, "TF")\nprint("AI:", ai)'}
};

const D3={id:"w1d3",ch:3,title:"numbers & maths",emoji:"🧮",goal:"Do the tycoon maths: spending, earning and upgrades.",
 learn:[
  {t:"Maths signs",body:"<code>+</code> add · <code>-</code> subtract · <code>*</code> times · <code>/</code> divide (always gives a decimal).",code:"print(150 - 120)\nprint(99 * 10)\nprint(7 / 2)",out:"30\n990\n3.5"},
  {t:"// and %",body:"<code>//</code> divides and <b>drops the decimal</b>. <code>%</code> gives the <b>remainder</b> (what's left over).",code:"print(125 // 60)   # hours\nprint(125 % 60)    # minutes left",out:"2\n5"},
  {t:"Powers and rounding",body:"<code>**</code> means \"to the power\". <code>round()</code> rounds a decimal.",code:"print(2 ** 10)\nprint(round(3.7))\nprint(round(3.14159, 2))",out:"1024\n4\n3.14"},
  {t:"Brackets first",body:"Like in maths class: brackets first, then * and /, then + and -.",code:"print(2 + 3 * 4)\nprint((2 + 3) * 4)",out:"14\n20"},
  {t:"Shortcuts += and -=",body:"<code>money += 99</code> adds 99 to money. <code>money -= 120</code> takes 120 away.",code:"money = 150\nmoney -= 120\nmoney += 99\nprint(money)",out:"129"}
 ],
 quiz:[
  {k:"mc",q:"What prints?",code:"print(10 // 3)",o:["3.33","3","1"],a:1,why:"// drops the decimal."},
  {k:"mc",q:"What prints?",code:"print(10 % 3)",o:["3","1","0"],a:1,why:"10 ÷ 3 = 3 remainder 1. % gives the remainder."},
  {k:"mc",q:"What prints?",code:"print(3 ** 2)",o:["6","9","32"],a:1,why:"3 to the power 2 = 3 × 3 = 9."},
  {k:"mc",q:"What prints?",code:"print(2 + 3 * 10)",o:["50","32","23"],a:1,why:"* goes first: 3 × 10 = 30, then + 2 = 32."},
  {k:"mc",q:"What prints?",code:"x = 50\nx -= 20\nprint(x)",o:["70","30","-20"],a:1,why:"-= takes 20 away."},
  {k:"mc",q:"What prints?",code:"print(9 / 3)",o:["3","3.0","error"],a:1,why:"/ always gives a float (decimal)."},
  {k:"build",q:"Build: earnings for 10 minutes at 99 per minute",tiles:["print","(","99","*","10",")"],extra:["x","+"],why:"print(99 * 10)"},
  {k:"mc",q:"Even or odd? <code>n % 2</code> is 0 when n is…",o:["even","odd","negative"],a:0,why:"Even numbers have no remainder when divided by 2."}
 ],
 code:[
  {id:"c1",t:"Buy a GPU",task:"<code>money = 150</code>, <code>gpu_price = 120</code>. Use <code>-=</code> to pay, then print the money left.",start:"money = 150\ngpu_price = 120\n",tests:[{expect:["^30$"]}],must:["-="],hint:"money -= gpu_price",solution:"money = 150\ngpu_price = 120\nmoney -= gpu_price\nprint(money)"},
  {id:"c2",t:"Earnings",task:"Your rig earns 99 per minute. Make <code>earn = 99</code> and <code>minutes = 10</code>. Print the total.",start:"",tests:[{expect:["^990$"]}],must:["earn","minutes"],hint:"print(earn * minutes)",solution:"earn = 99\nminutes = 10\nprint(earn * minutes)"},
  {id:"c3",t:"Training time",task:"Training takes <code>125</code> minutes. Use <code>//</code> and <code>%</code> to print the hours, then the minutes left over (2 lines: 2 then 5).",start:"total = 125\n",tests:[{expect:["^2$","^5$"]}],must:["//","%"],hint:"total // 60, then total % 60",solution:"total = 125\nprint(total // 60)\nprint(total % 60)"},
  {id:"c4",t:"⭐ Captain: is the upgrade worth it?",captain:true,task:"Old rig: 99 per minute. New rig: 660 per minute. The upgrade costs 1683. Print <b>how many minutes</b> until the upgrade pays for itself (a whole number).",start:"old = 99\nnew = 660\ncost = 1683\n",tests:[{expect:["^3$"]}],hint:"cost // (new - old)",solution:"old = 99\nnew = 660\ncost = 1683\nprint(cost // (new - old))"}
 ],
 build:{task:"Your rig runs for a while. Add to your tycoon:<br>• <code>minutes = 10</code><br>• add the earnings to your money: <code>money += earn * minutes</code><br>• print the new money<br>Run it and watch the 💰 counter roll up!",tests:[{expect:["1140"]}],must:["minutes","\\+="],hint:'minutes = 10\nmoney += earn * minutes\nprint("Money now:", money)'}
};

const D4={id:"w1d4",ch:4,title:"strings (text)",emoji:"🔤",goal:"Make your game's text look awesome: f-strings, UPPERCASE, length and letters.",
 learn:[
  {t:"Joining and repeating",body:"<code>+</code> glues strings together. <code>*</code> repeats them.",code:'print("Chatter" + "box")\nprint("=" * 12)',out:"Chatterbox\n============"},
  {t:"f-strings: the best way",body:"Put <code>f</code> before the quotes and variables in <code>{ }</code>. Text and numbers mix with no errors.",code:'tf = 6\nprint(f"Power: {tf} TF")',out:"Power: 6 TF"},
  {t:"String powers",body:"<code>.upper()</code> CAPITALS · <code>.lower()</code> small · <code>.title()</code> First Letters · <code>len()</code> counts letters.",code:'ai = "chatterbox"\nprint(ai.upper())\nprint(ai.title())\nprint(len(ai))',out:"CHATTERBOX\nChatterbox\n10"},
  {t:"Each letter has a number",body:"Counting starts at <b>0</b>! <code>[0]</code> is the first letter and <code>[-1]</code> is the last. <code>[0:4]</code> takes letters 0 to 3.",code:'ai = "Chatterbox"\nprint(ai[0])\nprint(ai[-1])\nprint(ai[0:4])',out:"C\nx\nChat"},
  {t:"replace()",body:"Swap one piece of text for another.",code:'msg = "GPU: Spark"\nprint(msg.replace("Spark", "Apex"))',out:"GPU: Apex"}
 ],
 quiz:[
  {k:"mc",q:"What prints?",code:'print("AI" + "Bot")',o:["AI Bot","AIBot","AI+Bot"],a:1,why:"+ glues with no space."},
  {k:"mc",q:"What prints?",code:'name = "rio"\nprint(name.upper())',o:["rio","RIO","Rio"],a:1,why:".upper() makes capitals."},
  {k:"mc",q:"What prints?",code:'print(len("Apex"))',o:["3","4","5"],a:1,why:"A-p-e-x = 4 letters."},
  {k:"mc",q:"What prints?",code:'word = "Pulse"\nprint(word[0])',o:["P","u","1"],a:0,why:"Counting starts at 0, so [0] is the first letter."},
  {k:"mc",q:"What prints?",code:'word = "Pulse"\nprint(word[-1])',o:["P","e","error"],a:1,why:"[-1] is the last letter."},
  {k:"mc",q:"What prints?",code:'x = 40\nprint(f"{x} TF")',o:["{x} TF","40 TF","x TF"],a:1,why:"The f-string swaps {x} for 40."},
  {k:"build",q:"Build: print the AI name in capitals",tiles:["print","(","ai",".upper()",")"],extra:[".lower()",'"ai"'],why:"print(ai.upper())"},
  {k:"mc",q:"Why does this crash?",code:'money = 150\nprint("Money: " + money)',o:["Text + number can't be glued","print is wrong","Nothing"],a:0,why:"Use an f-string: f\"Money: {money}\"."}
 ],
 code:[
  {id:"c1",t:"Power display",task:"<code>tf = 6</code>. Use an f-string to print exactly: <code>Power: 6 TF</code>",start:"tf = 6\n",tests:[{expect:["^Power: 6 TF$"]}],must:['f"|f\''],hint:'print(f"Power: {tf} TF")',solution:'tf = 6\nprint(f"Power: {tf} TF")'},
  {id:"c2",t:"Shout it",task:'<code>ai = "chatterbox"</code>. Print the name in CAPITALS, then on the next line print how many letters it has.',start:'ai = "chatterbox"\n',tests:[{expect:["^CHATTERBOX$","^10$"]}],must:["upper","len"],hint:"ai.upper() and len(ai)",solution:'ai = "chatterbox"\nprint(ai.upper())\nprint(len(ai))'},
  {id:"c3",t:"Code name",task:'<code>player = "Nadeem"</code> and <code>ai = "Chatterbox"</code>. Make a secret code: first letter of player + first 4 letters of ai. Print it (<code>NChat</code>).',start:'player = "Nadeem"\nai = "Chatterbox"\n',tests:[{expect:["^NChat$"]}],must:["\\[0\\]"],hint:"player[0] + ai[0:4]",solution:'player = "Nadeem"\nai = "Chatterbox"\nprint(player[0] + ai[0:4])'},
  {id:"c4",t:"⭐ Captain: perfect underline",captain:true,task:'<code>title = "Garage AI Tycoon"</code>. Print the title, then a line of <code>=</code> <b>exactly as long as the title</b> (use len, so it works for any title!).',start:'title = "Garage AI Tycoon"\n',tests:[{expect:["^Garage AI Tycoon$","^={16}$"]}],must:["len"],hint:'"=" * len(title)',solution:'title = "Garage AI Tycoon"\nprint(title)\nprint("=" * len(title))'}
 ],
 build:{task:"Make your status panel look pro with f-strings:<br>• <code>Money: $1140</code> (with the $ sign)<br>• <code>Power: 6 TF</code><br>• the AI's name in CAPITALS + <code>is online</code>, like <code>CHATTERBOX is online</code>",tests:[{expect:["Money: \\$\\d+","Power: \\d+ TF","[A-Z]{3,} is online"]}],must:['f"|f\'',"upper"],hint:'print(f"Money: ${money}")\nprint(f"Power: {tf} TF")\nprint(f"{ai.upper()} is online")'}
};

const D5={id:"w1d5",ch:5,title:"talking to the user + project",emoji:"⌨️",goal:"Ask the player questions, then build the AI Setup Wizard project. Plus Roblox Friday!",
 learn:OLD_INPUT.learn.concat([
  {t:"🎮 Roblox Friday: Luau",body:"Roblox games use <b>Luau</b>. Same ideas, different spelling. <code>--</code> is a comment, <code>local</code> makes a variable, <code>..</code> joins text.",code:'-- Luau\nlocal money = 150\nlocal ai = "Chatterbox"\nprint("AI: " .. ai)\nprint(string.upper(ai))',out:"AI: Chatterbox\nCHATTERBOX"},
  {t:"Python ↔ Luau cheat sheet",body:"<table class='cmp'><tr><th>Python</th><th>Luau</th></tr><tr><td># comment</td><td>-- comment</td></tr><tr><td>money = 150</td><td>local money = 150</td></tr><tr><td>\"a\" + \"b\"</td><td>\"a\" .. \"b\"</td></tr><tr><td>ai.upper()</td><td>string.upper(ai)</td></tr><tr><td>len(ai)</td><td>#ai</td></tr><tr><td>True / False</td><td>true / false</td></tr></table>"}
 ]),
 quiz:OLD_INPUT.quiz.concat([
  {k:"mc",q:"Python <code>money = 150</code> in Luau is…",o:["local money = 150","var money = 150","money := 150"],a:0,why:"Luau uses local."},
  {k:"mc",q:"Join two strings in Luau:",o:['"a" + "b"','"a" .. "b"','"a" & "b"'],a:1,why:"Luau uses two dots."}
 ]),
 code:OLD_INPUT.code,
 build:{task:"🏆 <b>Project: AI Setup Wizard.</b> At the start of your tycoon, ask:<br>1. the player's name<br>2. a name for the AI<br>3. how many minutes to run (use <code>int()</code>!)<br>Then print a report with f-strings: owner, AI name in capitals, minutes, and money earned (<code>earn * minutes</code>).<br>🎉 Friday show-and-tell: run it for the family!",tests:[{inputs:["Nadeem","Chatterbox","10"],expect:["Nadeem","CHATTERBOX|Chatterbox","990|1140"]},{inputs:["Faris","Bolt","2"],expect:["Faris","BOLT|Bolt","198|348"]}],must:["input","int\\s*\\("],hint:'player = input("Your name? ")\nai = input("Name your AI: ")\nminutes = int(input("Minutes to run? "))\nmoney += earn * minutes\nprint(f"Owner: {player}")\nprint(f"{ai.upper()} ran for {minutes} minutes")\nprint(f"Earned: ${earn * minutes}  Money: ${money}")'}
};

/* Week 2 starts with chapter 6 (Decisions). Builds now ask 3 wizard questions first, then the shop. */
const D6=Object.assign({},OLD_IF,{id:"w2d1",ch:6,title:"decisions: if / else",emoji:"🤔",
 build:{task:OLD_IF.build.task,tests:[{inputs:["Nadeem","Chatterbox","10","yes"],expect:["[Bb]ought|BOUGHT"]},{inputs:["Nadeem","Chatterbox","10","no"],expect:["[\\s\\S]"]}],must:["if","else"],hint:OLD_IF.build.hint}});
const D7=Object.assign({},OLD_SHOP,{id:"w2d2",ch:6,title:"decisions: the RigShop",emoji:"🛒",goal:"elif menus: build RigShop, then compare if/then/end in Luau.",
 learn:OLD_SHOP.learn.filter(c=>!/cheat sheet|This week you learned/.test(c.t)),
 build:{task:"Upgrade your tycoon's shop into a <b>menu</b> (like RigShop v1) instead of yes/no. Keep everything from before!",tests:[{inputs:["Nadeem","Chatterbox","10","2"],expect:["Pulse|[Bb]ought"]}],must:["elif"],hint:"Replace the yes/no question with the 1/2/3 menu from RigShop v1."}});

const WEEKS=[
 {n:1,title:"Wake up your AI",days:[D1,D2,D3,D4,D5]},
 {n:2,title:"Decisions, lists & loops",days:[D6,D7]}];
const COMING=[
 {n:2,title:"More of week 2",bits:"Ch 7 Lists (your parts inventory) · Ch 8 Loops (earn every minute) · 🎁 daily crate with random · Project: Garage AI Tycoon v2"},
 {n:3,title:"Functions & real AI",bits:"Ch 9 Tuples, dictionaries & sets (the parts catalog) · Ch 10 Functions (buy, upgrade, recycle) · Ch 11 Putting it together: save your game, a tiny chatbot, ask AI to code and hunt its bugs · Demo day 🏆"}];
