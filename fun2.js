/* Rio Code — fun layer v2: designer art, image garage, Generations, Bug monsters + Bugdex, secret codes, Team Server Farm.
   No gambling: every reward is earned and shown before you get it. */
const IMG=n=>"img/"+n;
FUN.rio=(mood="happy",size=64)=>`<span class="rio" style="width:${size}px;height:${size}px"><img src="${IMG("rio-"+mood+".webp")}" alt="Rio" onerror="this.parentNode.innerHTML='<span style=&quot;font-size:${Math.round(size*.8)}px&quot;>🦜</span>'"></span>`;
FUN.PART_IMG={"8GB RAM stick":"ram.webp","2nd RAM stick":"ram.webp","4 RAM sticks":"ram.webp","Spark GPU":"gpu-spark.webp","Pulse GPU":"gpu-pulse.webp","Apex GPU":"gpu-apex.webp","Case fan":"fan.webp","2nd case fan":"fan.webp","RGB lights":"rgb.webp","Liquid cooler":"cooler.webp","Loft data center":"loft-room.webp"};

/* ---------- image garage (home + live build) ---------- */
FUN.garage=(g,opts={})=>{
  const gpuImg=["","gpu-spark.webp","gpu-pulse.webp","gpu-apex.webp"][g.gpu||0],gpuName=["empty slot","Spark GPU","Pulse GPU","Apex GPU"][g.gpu||0];
  const on=g.on!==false,temp=typeof g.temp==="number"?g.temp:null,hot=temp!=null&&temp>80,money=typeof g.money==="number"?g.money:null;
  const loft=g.loft||(money!=null&&money>=25000);
  const rams=Array.from({length:Math.min(4,g.ram||0)},(_,i)=>`<img class="pram" style="--i:${i}" src="${IMG("ram.webp")}" alt="RAM">`).join("");
  const fans=Array.from({length:Math.min(3,g.fans||0)},()=>`<img class="pfan ${on?"spin2":""}" src="${IMG("fan.webp")}" alt="fan">`).join("");
  const scene=`<div class="scene ${loft?"loft":""} ${g.rgb?"rgbon":""}" style="background-image:url('${IMG(loft?"bg-loft.jpg":"bg-garage.jpg")}')">
    <div class="bay">${gpuImg?`<img class="pgpu t${g.gpu} ${on&&g.gpu===3?"gold":""}" src="${IMG(gpuImg)}" alt="${gpuName}">`:`<div class="slot">GPU slot<br><small>empty</small></div>`}
      <div class="row2">${rams}${g.cooler?`<img class="pcool" src="${IMG("cooler.webp")}" alt="cooler">`:""}${fans}</div></div>
    <div class="mon ${on?"on":""}"><b>${on?esc(String(g.ai||"ONLINE").slice(0,16)):"zzz"}</b>${on?`<span>${typeof g.tf==="number"?g.tf+" TF":"booting…"}</span><i class="blink">● training</i>`:""}</div>
    ${hot?`<div class="hot">🔥 TOO HOT</div>`:""}${loft?`<div class="tag2">🏙️ LOFT</div>`:`<div class="tag2">🏠 GARAGE</div>`}
  </div>`;
  if(opts.noStats)return scene;
  return`${scene}<div class="gstats" style="margin-top:10px">
   <div class="gs"><span>💰 Money</span><b class="ctr" data-to="${money??""}">${money!=null?"$"+money:"—"}</b></div>
   <div class="gs"><span>⚡ Power</span><b>${typeof g.tf==="number"?g.tf+" TF":"—"}</b><i class="meter"><em style="width:${Math.min(100,(g.tf||0)/40*100)}%"></em></i></div>
   <div class="gs"><span>📈 Earning</span><b>${typeof g.earn==="number"?"$"+g.earn+"/min":"—"}</b></div>
   <div class="gs"><span>🎮 GPU</span><b>${gpuName}</b></div>
   ${temp!=null?`<div class="gs"><span>🌡️ Temp</span><b style="color:${hot?"var(--bad)":"inherit"}">${temp}°</b></div>`:""}
   ${g.player?`<div class="gs"><span>👤 Owner</span><b>${esc(String(g.player).slice(0,14))}</b></div>`:""}
   ${money!=null&&money<25000?`<div class="gs"><span>🏙️ Loft</span><b style="font-size:13px">at $25,000</b></div>`:""}</div>`};

/* ---------- toast ---------- */
FUN.toast=(html,ms=2600)=>{const t=document.createElement("div");t.className="toast pop";t.innerHTML=html;document.body.appendChild(t);setTimeout(()=>t.remove(),ms)};

/* ---------- Generations: finish a week → ship your AI ---------- */
FUN.aiName=()=>{const v=P.lastVars||{};return(v.ai||v.ai_name||(P.name?P.name+"'s AI":"Your AI"))+""};
FUN.weekReady=w=>w.days.every(d=>dayStatus(d).pct>=1);
FUN.weekCount=w=>w.days.filter(d=>dayStatus(d).pct>=1).length;
FUN.genBar=w=>{P.gens=P.gens||{};const done=P.gens[w.n],ready=FUN.weekReady(w),c=FUN.weekCount(w),full=w.days.length>=5;
  if(done)return`<span class="genb ok">✅ Gen ${w.n} shipped</span>`;
  if(ready&&full)return`<button class="genb go2" data-ship="${w.n}">🚀 Ship Gen ${w.n}!</button>`;
  return`<span class="genb">🚀 Gen ${w.n}: ${c}/${w.days.length} days ready${full?"":" (more days coming)"}</span>`};
FUN.ship=n=>{P.gens=P.gens||{};if(P.gens[n])return;P.gens[n]=Date.now();save();const name=FUN.aiName().toUpperCase();
  FUN.sound("level");const m=document.createElement("div");m.className="modal";
  m.innerHTML=`<div class="mbox pop launch"><div class="rocket">🚀</div>${FUN.rio("celebrate",110)}<div class="s" style="color:var(--gold);font-weight:800;letter-spacing:1px">GENERATION ${n} SHIPPED!</div>
   <h2 style="margin:6px 0">${esc(name)} Gen ${n} is live 🌍</h2><p class="s" style="color:var(--soft)">Real AI companies ship new generations of their models too. You just did it with your own code!</p><div class="badge" style="display:inline-block;margin:6px 0">🏅 Gen ${n} badge · +100 XP</div><br><button class="go">Let's go!</button></div>`;
  document.body.appendChild(m);setTimeout(()=>FUN.confetti(140),300);m.querySelector("button").onclick=()=>{m.remove();addXP(100);home()}};

/* ---------- Bug monsters + Bugdex ---------- */
FUN.BUGS=[
 {k:"SyntaxError",img:"bug-syntax.webp",n:"Syntax Slime",e:"🦠",c:"#5fd38d",tip:"It hides in missing quotes, brackets ( ) and colons :"},
 {k:"IndentationError",img:"bug-indent.webp",n:"Indent Imp",e:"🪜",c:"#c77dff",tip:"It messes up the spaces at the start of lines. Inside if/else = 4 spaces."},
 {k:"NameError",img:"bug-name.webp",n:"Name Ghost",e:"👻",c:"#9db3ff",tip:"It eats names Python doesn't know. Check spelling and capitals."},
 {k:"TypeError",img:"bug-type.webp",n:"Type Mimic",e:"🎭",c:"#ffb36b",tip:"It mixes text and numbers. Use int(), str() or an f-string."},
 {k:"ValueError",img:"bug-value.webp",n:"Value Joker",e:"🃏",c:"#ff7aa8",tip:"It gives int() things that aren't numbers."},
 {k:"ZeroDivisionError",img:"bug-zero.webp",n:"Zero Hole",e:"🕳️",c:"#8a96a3",tip:"It tries to divide by zero. Nobody can do that!"},
 {k:"Logic",img:"bug-logic.webp",n:"Logic Gremlin",e:"🐛",c:"#ffd166",tip:"No error message, but the answer is wrong. Read your output carefully!"}];
FUN.bugOf=t=>FUN.BUGS.find(b=>b.k===t)||(/Error/.test(t)?{k:t,n:t.replace("Error"," Beast"),e:"👾",c:"#ff7a6b",tip:"A rare bug! Read the error message."}:FUN.BUGS[6]);
FUN.bugSeen=t=>{P.bugs=P.bugs||{};const b=P.bugs[t]=P.bugs[t]||{seen:0,won:0};const first=!b.seen;b.seen++;save();return first};
FUN.monster=t=>{const b=FUN.bugOf(t),first=FUN.bugSeen(b.k);
  return`<div class="mon2" style="--c:${b.c}">${b.img?`<img class="meimg" src="${IMG(b.img)}" alt="">`:`<span class="me">${b.e}</span>`}<div><b>${first?"NEW! ":""}A wild ${b.n} appeared!</b><br><small>${b.tip}</small><br><small style="opacity:.75">Fix your code and press Run again to defeat it ⚔️</small></div></div>`};
FUN.defeat=t=>{const b=FUN.bugOf(t);P.bugs=P.bugs||{};const r=P.bugs[b.k]=P.bugs[b.k]||{seen:1,won:0};r.won++;save();addXP(10);FUN.sound("pass");FUN.confetti(40);
  FUN.toast(`${b.img?`<img src="${IMG(b.img)}" style="width:54px" alt="">`:`<span style="font-size:34px">${b.e}</span>`}💥<div><b>You defeated the ${b.n}!</b><br><small>+10 XP · added to your Bugdex</small></div>`)};
FUN.bugdex=()=>{P.bugs=P.bugs||{};const n=FUN.BUGS.filter(b=>P.bugs[b.k]&&P.bugs[b.k].seen).length;
  return`<div class="card"><h3>📕 Bugdex <span class="pill">${n}/${FUN.BUGS.length} found</span></h3><div class="s" style="color:var(--soft);font-size:14px;margin-bottom:8px">Every coding error is a bug monster. Meet them all, then beat them by fixing your code!</div>
  <div class="dex">${FUN.BUGS.map(b=>{const r=P.bugs[b.k];return r&&r.seen?`<div class="dx" style="--c:${b.c}">${b.img?`<img src="${IMG(b.img)}" alt="">`:`<span>${b.e}</span>`}<b>${b.n}</b><small>${b.k==="Logic"?"wrong output":b.k}</small><em>⚔️ ${r.won} defeated</em></div>`:`<div class="dx lock"><span>❓</span><b>???</b><small>not found yet</small></div>`}).join("")}</div></div>`};

/* ---------- secret codes: redeem("CODE") in Python ---------- */
FUN.CODES={WAKEUP:{xp:30,msg:"Your AI woke up early!"},TURBO:{xp:50,msg:"Turbo mode activated!"},BUGHUNTER:{xp:40,msg:"Official Bug Hunter!"},RIOROCKS:{xp:25,msg:"Rio says thank you! 🦜"},COPILOT:{xp:60,msg:"Thanks for being a co-pilot!"}};
FUN.redeem=list=>{P.codes=P.codes||{};list.forEach((c,i)=>setTimeout(()=>{const k=String(c).trim().toUpperCase(),r=FUN.CODES[k];
  if(!r){FUN.sound("bad");FUN.toast(`${FUN.rio("thinking",50)}<div><b>Hmm, "${esc(k)}" isn't a code I know.</b><br><small>Check the spelling. Codes come in Rio's mailbox!</small></div>`);return}
  if(P.codes[k]){FUN.toast(`${FUN.rio("happy",50)}<div><b>${esc(k)} already redeemed ✓</b><br><small>Each code works once.</small></div>`);return}
  P.codes[k]=Date.now();save();addXP(r.xp);FUN.sound("level");FUN.confetti(90);
  FUN.toast(`${FUN.rio("celebrate",60)}<div><b>🔑 Code ${esc(k)} accepted!</b><br>${esc(r.msg)} <b>+${r.xp} XP</b></div>`,3500)},i*1200))};

/* ---------- Team Server Farm (shared XP through Dad's Google Sheet) ---------- */
FUN.farmSync=()=>{if(!RIO_API||!P.farmOK||!P.name)return;clearTimeout(FUN._fs);FUN._fs=setTimeout(()=>{
  fetch(RIO_API,{method:"POST",mode:"no-cors",headers:{"Content-Type":"text/plain"},body:JSON.stringify({kind:"xp",from:P.name,xp:P.xp,lv:FUN.level(P.xp)})}).catch(()=>{})},3000)};
FUN.farm=()=>{const rows=(P.farm||[]).filter(r=>r.name).map(r=>({name:String(r.name),xp:+r.xp||0}));const me=P.name?P.name.toLowerCase():"";
  if(P.name&&!rows.some(r=>r.name.toLowerCase()===me))rows.push({name:P.name,xp:P.xp});
  rows.forEach(r=>{if(r.name.toLowerCase()===me)r.xp=Math.max(r.xp,P.xp)});
  const total=rows.reduce((a,r)=>a+(+r.xp||0),0),racks=Math.min(24,Math.floor(total/150)),goals=[[1000,"🌙 Night shift: racks glow at night"],[2500,"🛰️ Satellite link"],[5000,"🏆 Mega Farm, team trophy"]];
  const next=goals.find(g=>total<g[0]);
  return`<div class="card farmc"><div class="farmhead" style="background-image:url('${IMG("bg-loft.jpg")}')"><div><h3 style="margin:0">🏭 Team Server Farm</h3><small>One farm, built by both co-pilots' XP</small></div><b class="ftot">⚡ ${total} XP</b></div>
   <div class="racks">${Array.from({length:24},(_,i)=>`<i class="${i<racks?"lit":""}" style="animation-delay:${(i%6)*.25}s"></i>`).join("")}</div>
   <div class="chips" style="margin:6px 0">${rows.map(r=>`<span class="chip ok">👤 ${esc(r.name)} · ${r.xp} XP</span>`).join("")}</div>
   <small class="s" style="color:var(--soft)">${racks}/24 racks online · every 150 XP lights a new rack${next?` · next team goal at ${next[0]} XP: ${next[1]}`:" · ALL GOALS DONE 🏆"}${P.farmOK?"":" · 🔌 the team link turns on soon"}</small></div>`};

FUN.css4=`
.rio img{filter:drop-shadow(0 4px 8px rgba(0,0,0,.35))}
.scene{position:relative;border-radius:16px;overflow:hidden;aspect-ratio:16/9;background-size:cover;background-position:center;border:1px solid var(--line)}
.scene::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(8,16,22,.05),rgba(8,16,22,.45))}
.scene.rgbon{box-shadow:0 0 0 3px #ff5ea8,0 0 18px #7aa2ff}
.bay{position:absolute;left:3%;bottom:6%;width:52%;z-index:2;background:rgba(10,20,28,.55);border:1px solid rgba(255,255,255,.12);border-radius:14px;padding:8px;backdrop-filter:blur(3px)}
.pgpu{width:100%;max-height:120px;object-fit:contain;filter:drop-shadow(0 6px 10px rgba(0,0,0,.5))}.pgpu.t1{width:70%}.pgpu.t2{width:85%}.pgpu.gold{animation:goldglow 1.8s ease-in-out infinite}
@keyframes goldglow{50%{filter:drop-shadow(0 0 16px #ffd166)}}
.slot{height:80px;border:2px dashed #5d7480;border-radius:10px;display:flex;align-items:center;justify-content:center;flex-direction:column;color:#9db3bf;font-size:13px;text-align:center}
.row2{display:flex;gap:4px;align-items:center;margin-top:4px;min-height:10px;flex-wrap:wrap}.pram{width:42px}.pfan{width:34px}.pcool{width:54px}
.spin2{animation:spin 1s linear infinite}
.mon{position:absolute;right:4%;top:8%;width:36%;z-index:2;background:rgba(5,12,16,.82);border:2px solid #3a5666;border-radius:10px;padding:8px;text-align:center;font-family:ui-monospace,Menlo,monospace;color:#5d7480}
.mon.on{border-color:#2ad1a3;color:#2ad1a3;box-shadow:0 0 14px rgba(42,209,163,.35)}.mon b{display:block;font-size:15px}.mon span{display:block;font-size:13px;color:#8ff0cf}.mon i{font-size:11px;color:#6f8a99;font-style:normal}
.hot{position:absolute;right:4%;bottom:18%;z-index:2;background:#4a2420;color:#ffb3a8;border-radius:10px;padding:4px 10px;font-weight:800}
.tag2{position:absolute;right:4%;bottom:5%;z-index:2;background:rgba(0,0,0,.45);border-radius:8px;padding:2px 8px;font-size:12px;color:#cfe9f3}
.hero2{position:relative}.hero2 .say{position:absolute;left:10px;top:10px;z-index:3;margin:0}.hero2 .bubble{max-width:330px;font-size:14px}
.coll2{display:grid;grid-template-columns:repeat(auto-fill,minmax(86px,1fr));gap:8px;margin-top:10px}
.ct{background:var(--card);border:1px solid var(--line);border-radius:12px;padding:6px;text-align:center;font-size:11.5px;line-height:1.2}.ct img{width:100%;height:48px;object-fit:contain}.ct.lock img{filter:brightness(0) opacity(.35)}.ct.lock{color:#5d7480}.ct b{display:block;margin-top:2px}
.genb{display:inline-block;font-size:13px;border-radius:12px;padding:3px 10px;background:#203a49;color:var(--soft);margin-left:8px;vertical-align:middle}.genb.ok{background:#14513f;color:#8ff0cf}
.genb.go2{background:var(--gold);color:#3a2a00;font-weight:800;animation:pulse 1.2s ease-in-out infinite}@keyframes pulse{50%{transform:scale(1.07)}}
.launch{position:relative;overflow:hidden}.rocket{position:absolute;left:50%;bottom:-40px;font-size:46px;animation:fly 2.2s ease-in forwards}@keyframes fly{to{transform:translateY(-560px) rotate(-8deg)}}
.mon2{display:flex;gap:12px;align-items:center;background:#2a1820;border:2px solid var(--c);border-radius:14px;padding:10px 12px;margin-top:8px;animation:pop .45s cubic-bezier(.2,1.6,.4,1)}
.mon2 .me{font-size:44px;animation:wob 1s ease-in-out infinite}@keyframes wob{50%{transform:rotate(-10deg) scale(1.1)}}
.toast{position:fixed;left:50%;top:18px;transform:translateX(-50%);z-index:120;background:var(--panel);border:2px solid var(--gold);border-radius:16px;padding:10px 16px;display:flex;gap:12px;align-items:center;box-shadow:0 10px 30px rgba(0,0,0,.5);max-width:92vw}
.dex{display:grid;grid-template-columns:repeat(auto-fill,minmax(120px,1fr));gap:8px}.dx{background:var(--card);border:2px solid var(--c);border-radius:12px;padding:8px;text-align:center}.dx span{font-size:34px;display:block}.dx img{width:72px;height:72px;object-fit:contain;display:block;margin:0 auto}.meimg{width:84px;height:84px;object-fit:contain;animation:wob 1s ease-in-out infinite;flex:none}.dx b{display:block}.dx small{display:block;color:var(--soft);font-size:11px}.dx em{font-size:12px;color:var(--gold);font-style:normal}.dx.lock{border-color:var(--line);opacity:.55}
.farmhead{display:flex;justify-content:space-between;align-items:flex-end;background-size:cover;background-position:center;border-radius:12px;padding:40px 14px 12px;position:relative;overflow:hidden}
.farmhead::before{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(8,16,22,.1),rgba(8,16,22,.85))}.farmhead>*{position:relative}.ftot{font-size:20px;color:var(--gold)}
.racks{display:grid;grid-template-columns:repeat(12,1fr);gap:5px;margin:10px 0}.racks i{height:34px;border-radius:4px;background:#1a2730;border:1px solid #2a3a44}
.racks i.lit{background:linear-gradient(180deg,#0f2a2a,#0b1b20);border-color:#2ad1a3;box-shadow:inset 0 0 0 2px rgba(42,209,163,.25),0 0 8px rgba(42,209,163,.35);animation:blink 2s ease-in-out infinite}
`;
document.head.insertAdjacentHTML("beforeend",`<style>${FUN.css4}</style>`);
