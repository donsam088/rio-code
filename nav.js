/* Rio Code — calm layout: bottom tab bar (Play · Path · Rig · Team · Code), one big Continue button,
   Duolingo-style path, one code challenge at a time, settings behind ⚙️, welcome popup for the name. */
const TABS=[["play","🏠","Play"],["path","🗺️","Path"],["rig","🎒","Rig"],["team","👥","Team"],["code","🧪","Code"]];
function navBar(cur){const u=FUN.unread();return`<nav class="bnav">${TABS.map(([k,e,l])=>`<button data-nav="${k}" class="${k===cur?"on":""}"><span>${["play","path","rig","code"].includes(k)?`<img class="ti" src="img/tab-${k}.webp" alt="">`:e}</span>${l}${k==="team"&&u?`<i class="dot">${u}</i>`:""}</button>`).join("")}</nav>`}
function topBar(title){return`<header><h1>${title}</h1><span class="pill">⚡ ${P.xp}</span><button class="gear" id="gear" aria-label="Settings">⚙️</button></header>`}
function wireNav(){document.querySelectorAll("[data-nav]").forEach(b=>b.onclick=()=>{FUN.sound("click");home(b.dataset.nav)});const g=$("#gear");if(g)g.onclick=settings}
function refreshMail(){if(!home._f&&Date.now()-(home._t||0)>20000){home._f=1;home._t=Date.now();FUN.fetchMail().then(ch=>{home._f=0;if(ch&&!document.querySelector(".tabs")&&!document.querySelector(".modal")&&!document.querySelector(".ed"))home()})}}

/* the next thing to do */
function nextStep(){for(const d of ALL){const s=D(d.id),i=ALL.indexOf(d)+1;
  if(!s.learn)return{d,t:"learn",lab:`Day ${i} · 📖 Learn`};
  if(s.quiz<Math.ceil(d.quiz.length*.75))return{d,t:"quiz",lab:`Day ${i} · 🎯 Quiz`};
  if(!d.code.filter(c=>!c.captain).every(c=>s.code[c.id]))return{d,t:"code",lab:`Day ${i} · 💻 Code`};
  if(!s.build)return{d,t:"build",lab:`Day ${i} · 🏗️ Build`}}return null}
function dayNext(d){const s=D(d.id);if(!s.learn)return"learn";if(s.quiz<Math.ceil(d.quiz.length*.75))return"quiz";if(!d.code.filter(c=>!c.captain).every(c=>s.code[c.id]))return"code";return"build"}

function home(tab){
  if(tab)P.tab=tab;tab=P.tab||"play";if(!["play","path","rig","team","code"].includes(tab))tab="play";save();
  if(tab==="code")return playground();
  let body="";
  if(tab==="play"){const n=nextStep(),u=FUN.unread(),readyGen=WEEKS.find(w=>FUN.weekReady(w)&&w.days.length>=5&&!(P.gens||{})[w.n]);
    body=`${rigCard()}
    ${n?`<button class="cont" id="cont"><small>${esc(n.d.emoji)} ${esc(n.d.title)}</small><b>▶ Continue</b><span>${n.lab}</span></button>`:`<div class="card" style="text-align:center">${FUN.rio("celebrate",80)}<h3>All lessons done! 🏆</h3><p class="s" style="color:var(--soft)">New lessons are coming soon. Try the 🧪 Code tab meanwhile!</p></div>`}
    <div class="minis">${u?`<button class="mini" data-nav="team">📬 <b>${u} new</b> from Rio</button>`:""}${readyGen?`<button class="mini gold" data-nav="path">🚀 Ship Gen ${readyGen.n}!</button>`:""}<button class="mini" data-nav="rig">📕 Bugdex ${Object.keys(P.bugs||{}).length}/${FUN.BUGS.length}</button></div>`}
  if(tab==="path"){const cur=nextStep();let k=0;
    body=WEEKS.map(w=>`<div class="wk"><h2>Week ${w.n}: ${esc(w.title)}</h2><div class="path">${w.days.map(d=>{const st=dayStatus(d),done=st.pct>=1,isCur=cur&&cur.d===d,i=ALL.indexOf(d)+1,off=[0,1,2,1][k++%4];
      return`<div class="node o${off}"><button class="nb ${done?"done":isCur?"cur":""}" data-id="${d.id}" style="--p:${Math.round(st.pct*100)}%"><span>${done?"✓":d.emoji}</span></button><small>Day ${i}<br>${esc(d.title)}</small>${isCur?`<em class="start">START</em>`:""}</div>`}).join("")}
      <div class="node o${[0,1,2,1][k++%4]}">${(P.gens||{})[w.n]?`<div class="nb gnode done"><span>🚀</span></div><small>Gen ${w.n}<br>shipped ✓</small>`:FUN.weekReady(w)&&w.days.length>=5?`<button class="nb gnode ready" data-ship="${w.n}"><span>🚀</span></button><small><b>Ship Gen ${w.n}!</b></small>`:`<div class="nb gnode"><span>🚀</span></div><small>Gen ${w.n}<br>${FUN.weekCount(w)}/${w.days.length}${w.days.length<5?" · more soon":""}</small>`}</div></div></div>`).join("")+
    COMING.map(c=>`<div class="wk soonwk"><h2>🔒 ${c.n===2?esc(c.title):"Week "+c.n+": "+esc(c.title)}</h2><small class="s" style="color:var(--soft)">${esc(c.bits)}</small></div>`).join("")}
  if(tab==="rig"){const rig=FUN.rig(P.xp);
    body=`<div class="card"><h3>🎒 My parts</h3><div class="coll2">${FUN.LV.slice(1).map(l=>{const im=FUN.PART_IMG[l.name],got=P.xp>=l.xp;return`<div class="ct ${got?"":"lock"}">${im?`<img src="img/${im}" alt="">`:`<div style="font-size:34px">${l.icon}</div>`}<b>${got?esc(l.name):"🔒 "+l.xp+" XP"}</b></div>`}).join("")}</div></div>
    <div class="card"><h3>🏅 Generations</h3><div class="chips">${WEEKS.map(w=>`<span class="chip ${(P.gens||{})[w.n]?"ok":""}">${(P.gens||{})[w.n]?"🚀":"🔒"} Gen ${w.n}</span>`).join("")}</div></div>
    ${FUN.bugdex()}`}
  if(tab==="team"){body=`${FUN.mailbox()}${FUN.farm()}
    <div class="card"><h3>🧑‍✈️ You are a co-pilot!</h3><div class="task">Found a bug or got an idea? Tap <b>💬</b> (bottom right). It flies straight to Rio, and Rio answers in the mailbox. (+15 XP each)</div>
     <div style="margin-top:10px"><b>🗳️ Vote: what should this app be called?</b></div><div class="votes">${FUN.NAMES.map(n=>`<button data-v="${esc(n)}" class="${P.vote===n?"on":""}">${esc(n)}</button>`).join("")}</div>
     <details style="margin-top:10px"><summary style="cursor:pointer;color:var(--acc)">🆕 What's new</summary><ul class="news">${FUN.NEWS.map(x=>`<li><small class="s">${x.d}</small> ${esc(x.t)}${x.by?` <span class="badge">💡 idea by ${esc(x.by)}</span>`:""}</li>`).join("")}</ul></details></div>`;setTimeout(()=>{FUN.markRead()},2500)}
  const titles={play:"🦜 Rio Code",path:"🗺️ My path",rig:"🎒 My rig",team:"👥 Team"};
  app.innerHTML=topBar(titles[tab])+body+navBar(tab);
  wireNav();
  if($("#cont"))$("#cont").onclick=()=>{const n=nextStep();FUN.sound("click");day(n.d.id,n.t)};
  document.querySelectorAll(".nb[data-id]").forEach(b=>b.onclick=()=>{const d=ALL.find(x=>x.id===b.dataset.id);day(d.id,dayNext(d))});
  document.querySelectorAll("[data-ship]").forEach(b=>b.onclick=()=>FUN.ship(+b.dataset.ship));
  document.querySelectorAll(".votes button").forEach(x=>x.onclick=()=>{P.vote=x.dataset.v;save();FUN.sound("pass");home()});
  if($("#mute"))$("#mute").onclick=()=>{P.mute=!P.mute;save();home()};
  refreshMail();loadPy().catch(()=>{});
  if(!P.name&&!document.querySelector(".modal"))welcome();
}
function rigCard(){const lv=FUN.level(P.xp),nx=FUN.LV[lv+1],cur=FUN.LV[lv],rig=FUN.rig(P.xp),st=FUN.streak();
  const pct=nx?Math.round((P.xp-cur.xp)/(nx.xp-cur.xp)*100):100;
  const msg=!P.name?"Hi! I'm Rio 🦜":nx?`Hey ${esc(P.name)}! <b>${nx.xp-P.xp} XP</b> to unlock the <b>${nx.name}</b>!`:`${esc(P.name)}, your rig is MAXED OUT! 🏆`;
  return`<div class="rigcard"><div class="hero2">${FUN.say("happy",msg)}${FUN.garage(Object.assign({on:P.xp>0,tf:[0,6,12,40][rig.gpu],ai:FUN.aiName()},rig),{noStats:true})}</div>
   <div class="lvl"><span class="badge">LV ${lv}</span><span class="bar"><i style="width:${pct}%"></i></span>${st?`<span class="pill">🔥 ${st}</span>`:""}</div></div>`}

/* settings + welcome */
function settings(){const m=document.createElement("div");m.className="modal";
  m.innerHTML=`<div class="mbox pop" style="text-align:left"><h3 style="margin-top:0">⚙️ Settings</h3>
   <label class="s">👤 Your name</label><input id="sn" class="inp" value="${esc(P.name||"")}" autocapitalize="words">
   <div class="row" style="justify-content:flex-start"><button class="toggle ${P.captain?"on":""}" id="sc">⭐ Captain mode ${P.captain?"ON":"off"}</button><button class="toggle" id="sm">${P.mute?"🔇 Sound off":"🔊 Sound on"}</button></div>
   <small class="s" style="color:var(--soft)">Captain mode puts the harder ⭐ challenges first, great for whoever is ahead. Progress is saved on this iPad.</small>
   <div class="row"><span></span><button class="go" id="sd">Done</button></div></div>`;
  document.body.appendChild(m);
  m.querySelector("#sc").onclick=e=>{P.captain=!P.captain;e.target.classList.toggle("on",P.captain);e.target.textContent=`⭐ Captain mode ${P.captain?"ON":"off"}`};
  m.querySelector("#sm").onclick=e=>{P.mute=!P.mute;e.target.textContent=P.mute?"🔇 Sound off":"🔊 Sound on"};
  m.querySelector("#sd").onclick=()=>{const v=m.querySelector("#sn").value.trim();if(v)P.name=v;save();m.remove();home()}}
function welcome(){const m=document.createElement("div");m.className="modal";
  m.innerHTML=`<div class="mbox pop">${FUN.rio("happy",110)}<h2 style="margin:6px 0">Hi! I'm Rio 🦜</h2><p class="s" style="color:var(--soft)">Together we'll build your own AI tycoon game in real Python. What's your name, coder?</p>
   <input id="wn" class="inp" placeholder="Your name" autocapitalize="words" style="text-align:center"><div id="wm"></div><button class="go" id="wg" style="margin-top:10px;width:100%">Let's build! 🚀</button></div>`;
  document.body.appendChild(m);setTimeout(()=>m.querySelector("#wn").focus(),200);
  m.querySelector("#wg").onclick=()=>{const v=m.querySelector("#wn").value.trim();if(!v){m.querySelector("#wm").innerHTML='<div class="fb no">Type your name first ✍️</div>';return}
    P.name=v;save();m.remove();FUN.sound("level");FUN.confetti(60);home("play")}}

/* one code challenge at a time */
function codeTab(d,k){
  const s=D(d.id);const list=d.code.slice().sort((a,b)=>P.captain?(b.captain?1:0)-(a.captain?1:0):0);
  if(k==null){k=list.findIndex(c=>!s.code[c.id]&&!c.captain);if(k<0)k=0}
  const c=list[k],last=k===list.length-1,key=d.id+c.id;
  $("#pane").innerHTML=`<div class="dots">${list.map((x,j)=>`<i class="${s.code[x.id]?"on":""} ${j===k?"cur":""}"></i>`).join("")}</div>
   <div class="card ${c.captain?"cap":""}" id="cc_${c.id}"><small class="s" style="color:var(--soft)">Challenge ${k+1} of ${list.length}${c.captain?" · ⭐ bonus":""}</small><h3>${s.code[c.id]?"✅ ":""}${esc(c.t)}</h3><div class="task">${c.task}</div>
   ${editorHTML("ed_"+c.id,P.files[key]??c.start)}<div id="rn_${c.id}"></div>
   <div class="row" style="justify-content:flex-start"><button class="alt" id="hb">💡 Hint</button><button class="alt" id="sb">👀 Solution</button></div><div id="hn"></div></div>
   <div class="row"><button class="alt" id="pv" ${k?"":"style='visibility:hidden'"}>‹ Back</button><button class="go" id="nx">${last?"🏗️ Go to Build ›":"Next challenge ›"}</button></div>`;
  wireEditor("ed_"+c.id,v=>{P.files[key]=v;save()});
  runner($("#rn_"+c.id),()=>$("#ed_"+c.id).value,{tests:c.tests,must:c.must,onPass:()=>{if(!s.code[c.id]){s.code[c.id]=true;addXP(c.captain?40:20)}$("#nx").classList.add("bounce")}});
  $("#hb").onclick=()=>$("#hn").innerHTML=`<div class="hint">💡 <pre class="ex" style="margin:6px 0 0">${esc(c.hint)}</pre></div>`;
  $("#sb").onclick=()=>{if(!confirm("Try for at least 5 minutes first. Real coders get stuck too! Show the solution anyway?"))return;$("#hn").innerHTML=`<div class="hint">👀 One way to do it:<pre class="ex" style="margin:6px 0 0">${esc(c.solution)}</pre><small class="s">Now type it yourself. Typing is how your brain learns it.</small></div>`};
  $("#pv").onclick=()=>codeTab(d,k-1);$("#nx").onclick=()=>last?day(d.id,"build"):codeTab(d,k+1);
}

/* Free code as a tab */
function playground(fromDay,inc){
  if(P.files.play==null)P.files.play='print("Hello from Rio Code!")\n';
  if(inc){P.files.playOld=P.files.play;P.files.play=inc.code;save()}
  if(!fromDay){P.tab="code";save()}
  app.innerHTML=(fromDay?`<header><button class="back" id="bk">‹ Back</button><h1>🧪 Free code</h1></header>`:topBar("🧪 Free code"))+
   `${inc?FUN.say("happy",`📨 <b>${esc(inc.from)}</b> sent you this code! Press ▶ Run to try it.`):""}<div class="card"><div class="task">Write any Python you like and press ▶ Run. Got a secret code from Rio? Type <code>redeem("CODE")</code> here!</div>${editorHTML("edP",P.files.play)}<div id="rnP"></div></div>
   <div class="card"><h3>🖥️ Garage</h3><div id="garP">${FUN.garage(FUN.fromVars({}))}</div></div>`+(fromDay?"":navBar("code"));
  if(fromDay)$("#bk").onclick=()=>day(fromDay,"learn");else wireNav();
  wireEditor("edP",v=>{P.files.play=v;save()});runner($("#rnP"),()=>$("#edP").value,{onVars:v=>{$("#garP").innerHTML=FUN.garage(FUN.fromVars(v))}});
  if(!P.name&&!document.querySelector(".modal"))welcome();
}

FUN.css5=`
.wrap{padding-bottom:110px}
header .gear{background:var(--card);border:1px solid var(--line);border-radius:12px;padding:6px 10px;font-size:18px}
.bnav .ti{width:30px;height:30px;object-fit:contain;display:block;margin:0 auto;opacity:.9;transition:.15s}.bnav .on .ti{opacity:1;transform:scale(1.15)}.bnav{position:fixed;left:0;right:0;bottom:0;z-index:60;display:flex;justify-content:space-around;background:rgba(15,27,36,.96);border-top:1px solid var(--line);padding:6px 4px calc(6px + env(safe-area-inset-bottom));backdrop-filter:blur(8px)}
.bnav button{background:none;color:var(--soft);display:flex;flex-direction:column;align-items:center;font-size:12px;font-weight:700;padding:4px 10px;position:relative;min-width:60px}
.bnav button span{font-size:24px;line-height:1.1;filter:grayscale(.6);transition:transform .15s}.bnav button.on{color:var(--acc)}.bnav button.on span{filter:none;transform:scale(1.15)}
.bnav .dot{position:absolute;top:0;right:8px;background:var(--bad);color:#fff;border-radius:10px;font-style:normal;font-size:11px;padding:0 6px}
.fab{bottom:86px!important;right:14px!important;padding:0!important;width:52px;height:52px;border-radius:50%!important;font-size:0!important}.fab::before{content:"💬";font-size:24px}
.cont{display:block;width:100%;margin:14px 0 10px;background:linear-gradient(135deg,#2ad1a3,#1e8f73);color:#05221a;border-radius:20px;padding:18px;text-align:center;box-shadow:0 6px 0 #145e4b;animation:breathe 2.4s ease-in-out infinite}
.cont b{display:block;font-size:30px}.cont small,.cont span{display:block;font-weight:700}.cont:active{transform:translateY(4px);box-shadow:0 2px 0 #145e4b}
@keyframes breathe{50%{transform:scale(1.02)}}
.minis{display:flex;gap:8px;flex-wrap:wrap;justify-content:center}.mini{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:8px 12px;font-size:14px}.mini.gold{background:var(--gold);color:#3a2a00;font-weight:800}
.wk{background:var(--panel);border:1px solid var(--line);border-radius:18px;padding:12px 14px;margin:12px 0}.wk h2{margin:0 0 6px;font-size:18px}.soonwk{opacity:.6}
.path{display:flex;flex-direction:column;align-items:center;gap:26px;padding:14px 0 6px}
.node{display:flex;flex-direction:column;align-items:center;text-align:center;position:relative;width:120px}
.node.o0{transform:translateX(-70px)}.node.o1{transform:translateX(0)}.node.o2{transform:translateX(70px)}
.node small{font-size:12px;color:var(--soft);line-height:1.2;margin-top:4px}
.nb{width:72px;height:72px;border-radius:50%;background:conic-gradient(var(--acc) var(--p,0%),#203a49 0);display:flex;align-items:center;justify-content:center;box-shadow:0 5px 0 #0a141a;padding:6px}
.nb span{width:100%;height:100%;border-radius:50%;background:var(--card);display:flex;align-items:center;justify-content:center;font-size:28px}
.nb.done span{background:var(--acc);color:#05221a;font-weight:900}.nb.cur{animation:pulse 1.3s ease-in-out infinite;background:conic-gradient(var(--gold) var(--p,0%),#5a4a14 0)}.nb.cur span{background:#2b2410}
.start{position:absolute;top:-14px;background:var(--gold);color:#3a2a00;font-style:normal;font-weight:900;font-size:11px;border-radius:8px;padding:1px 8px}
.nb.gnode{background:#203a49}.nb.gnode span{font-size:30px;filter:grayscale(1);opacity:.5}.nb.gnode.ready{background:var(--gold);animation:pulse 1.2s infinite}.nb.gnode.ready span,.nb.gnode.done span{filter:none;opacity:1}
.dots i.cur{outline:2px solid var(--gold);outline-offset:2px}
.inp{width:100%;font:inherit;padding:10px 12px;border-radius:12px;border:1px solid var(--line);background:var(--code);color:var(--ink);margin:6px 0 10px}
.bounce{animation:pulse .9s ease-in-out infinite}
`;
document.head.insertAdjacentHTML("beforeend",`<style>${FUN.css5}</style>`);
/* start */
{const inc=FUN.incoming();if(inc)playground(null,inc);else home()}
