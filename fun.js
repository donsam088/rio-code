/* Rio Code — the fun layer: live garage, variable boxes, rewards (unlock parts), confetti, sounds, Rio mascot.
   Designer art drops in later: img/rio-*.png (mascot) — falls back to emoji if missing. */
const FUN={};
/* ---------- sounds (tiny synth, no files) ---------- */
FUN.sound=(type)=>{if(P.mute)return;try{const C=FUN.ac||(FUN.ac=new (window.AudioContext||window.webkitAudioContext)());
  const seq={pass:[[660,.08],[880,.08],[1320,.16]],click:[[520,.04]],bad:[[220,.12],[170,.16]],level:[[523,.1],[659,.1],[784,.1],[1047,.3]],coin:[[988,.06],[1319,.12]]}[type]||[];
  let t=C.currentTime;seq.forEach(([f,d])=>{const o=C.createOscillator(),g=C.createGain();o.type=type==="bad"?"sawtooth":"triangle";o.frequency.value=f;g.gain.setValueAtTime(.18,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g);g.connect(C.destination);o.start(t);o.stop(t+d+.02);t+=d})}catch(e){}};
/* ---------- confetti ---------- */
FUN.confetti=(n=70)=>{const box=document.createElement("div");box.className="confetti";
  const cols=["#2ad1a3","#ffd166","#ff7a6b","#7aa2ff","#c77dff","#ffffff"];
  for(let i=0;i<n;i++){const s=document.createElement("i");s.style.left=Math.random()*100+"vw";s.style.background=cols[i%cols.length];s.style.animationDelay=Math.random()*.4+"s";s.style.animationDuration=1.4+Math.random()*1.2+"s";s.style.transform=`rotate(${Math.random()*360}deg)`;box.appendChild(s)}
  document.body.appendChild(box);setTimeout(()=>box.remove(),3200)};
/* ---------- mascot ---------- */
FUN.rio=(mood="happy",size=64)=>`<span class="rio" style="width:${size}px;height:${size}px"><img src="img/rio-${mood}.webp" alt="" onerror="this.parentNode.innerHTML='<span style=&quot;font-size:${Math.round(size*.8)}px&quot;>🦜</span>'"></span>`;
FUN.say=(mood,html)=>`<div class="say">${FUN.rio(mood,56)}<div class="bubble">${html}</div></div>`;
FUN.PRAISE=["Nice coding! 🔥","You're a natural! 🚀","Bug-free! 🐛❌","Your AI is proud of you 🤖","Level up energy! ⚡","Pro move! 😎"];
FUN.OOPS=["Bugs happen to every coder. Read the clue! 🔎","Almost! Look at the line number 👀","Errors are clues, not failures 💪","Try again: you've got this! 🦜"];
FUN.pick=a=>a[Math.random()*a.length|0];

/* ---------- rewards: XP unlocks rig parts ---------- */
FUN.LV=[
 {xp:0,name:"Starter case",icon:"🖥️"},
 {xp:60,name:"8GB RAM stick",icon:"💾",give:{ram:1}},
 {xp:150,name:"Spark GPU",icon:"🎮",give:{gpu:1}},
 {xp:260,name:"Case fan",icon:"🌀",give:{fans:1}},
 {xp:400,name:"2nd RAM stick",icon:"💾",give:{ram:2}},
 {xp:560,name:"Pulse GPU",icon:"🟩",give:{gpu:2}},
 {xp:750,name:"2nd case fan",icon:"🌀",give:{fans:2}},
 {xp:980,name:"RGB lights",icon:"🌈",give:{rgb:true}},
 {xp:1250,name:"Apex GPU",icon:"🟨",give:{gpu:3}},
 {xp:1550,name:"Liquid cooler",icon:"💧",give:{cooler:true}},
 {xp:1900,name:"4 RAM sticks",icon:"💾",give:{ram:4}},
 {xp:2300,name:"Loft data center",icon:"🏙️",give:{loft:true}}];
FUN.level=xp=>{let i=0;FUN.LV.forEach((l,k)=>{if(xp>=l.xp)i=k});return i};
FUN.rig=xp=>{const r={ram:0,gpu:0,fans:0,rgb:false,cooler:false,loft:false};FUN.LV.forEach(l=>{if(xp>=l.xp&&l.give)Object.assign(r,l.give)});return r};
FUN.gain=(oldXP,newXP)=>{const a=FUN.level(oldXP),b=FUN.level(newXP);if(b>a){for(let k=a+1;k<=b;k++)setTimeout(()=>FUN.unlock(FUN.LV[k],k),400+(k-a-1)*2600)}};
FUN.unlock=(l,k)=>{FUN.sound("level");FUN.confetti(110);const m=document.createElement("div");m.className="modal";
  m.innerHTML=`<div class="mbox pop">${FUN.rio("celebrate",90)}<div class="s" style="color:var(--gold);font-weight:800;letter-spacing:1px">LEVEL ${k} · NEW PART UNLOCKED!</div><div style="font-size:64px;margin:6px 0">${l.icon}</div><h2 style="margin:0">${l.name}</h2><p class="s" style="color:var(--soft)">It's now in your rig on the home screen.</p><button class="go">Awesome!</button></div>`;
  document.body.appendChild(m);m.querySelector("button").onclick=()=>m.remove()};
/* streak */
FUN.today=()=>new Date().toISOString().slice(0,10);
FUN.markActive=()=>{P.active=P.active||[];const t=FUN.today();if(!P.active.includes(t)){P.active.push(t);save()}};
FUN.streak=()=>{const s=new Set(P.active||[]);let n=0;const d=new Date();if(!s.has(FUN.today()))d.setDate(d.getDate()-1);while(s.has(d.toISOString().slice(0,10))){n++;d.setDate(d.getDate()-1)}return n};

/* ---------- live garage (SVG) ---------- */
FUN.pickVar=(v,names)=>{for(const k of Object.keys(v)){if(names.includes(k.toLowerCase()))return v[k]}return undefined};
FUN.fromVars=v=>{
  const money=FUN.pickVar(v,["money","cash","coins","balance"]),tf=FUN.pickVar(v,["tf","power","teraflops"]),earn=FUN.pickVar(v,["earn","earn_per_min","income","per_min"]);
  const ai=FUN.pickVar(v,["ai","ai_name","ainame","bot","bot_name"]),player=FUN.pickVar(v,["player","name","owner","player_name"]),temp=FUN.pickVar(v,["temp","temperature"]);
  const parts=FUN.pickVar(v,["parts","inventory","items"]);
  const txt=JSON.stringify(v).toLowerCase();
  let gpu=0;if(typeof tf==="number")gpu=tf>=30?3:tf>=10?2:tf>0?1:0;if(/apex/.test(txt))gpu=Math.max(gpu,3);else if(/pulse/.test(txt))gpu=Math.max(gpu,2);else if(/spark/.test(txt))gpu=Math.max(gpu,1);
  let ram=0;const r=FUN.pickVar(v,["ram","ram_sticks","sticks"]);if(typeof r==="number")ram=Math.min(4,Math.max(0,r));else if(/ram/.test(txt))ram=2;else if(typeof tf==="number")ram=1;
  const fans=/fan/.test(txt)?2:(typeof temp==="number"?1:0);
  return{money,tf,earn,ai,player,temp,parts,gpu,ram,fans,on:typeof tf==="number"&&tf>0||!!ai}};
FUN.garage=(g,opts={})=>{
  const gpuCol=["#33424d","#8a96a3","#2ad1a3","#ffd166"][g.gpu||0],gpuName=["empty slot","Spark GPU","Pulse GPU","Apex GPU"][g.gpu||0];
  const nF=[0,1,2,3][g.gpu||0];const rgb=g.rgb?"rgbglow":"";const on=g.on!==false;
  let ram="";for(let i=0;i<4;i++){ram+=`<rect x="${100+i*9}" y="62" width="6" height="40" rx="1.5" fill="${i<g.ram?"#2ad1a3":"#22323c"}" ${i<g.ram?'class="blink" style="animation-delay:'+i*0.3+'s"':""}/>`}
  let gf="";for(let i=0;i<nF;i++){const cx=58+i*26;gf+=`<g class="${on?"spin":""}" style="transform-origin:${cx}px 134px"><circle cx="${cx}" cy="134" r="10" fill="#0b141b" stroke="${gpuCol}" stroke-width="1.5"/><path d="M${cx} 125 L${cx+3} 134 L${cx} 143 L${cx-3} 134Z" fill="${gpuCol}"/><path d="M${cx-9} 134 L${cx} 131 L${cx+9} 134 L${cx} 137Z" fill="${gpuCol}"/></g>`}
  let cf="";for(let i=0;i<(g.fans||0);i++){const cy=48+i*30;cf+=`<g class="${on?"spin fast":""}" style="transform-origin:150px ${cy}px"><circle cx="150" cy="${cy}" r="11" fill="#0b141b" stroke="#7aa2ff" stroke-width="1.2"/><path d="M150 ${cy-9} L153 ${cy} L150 ${cy+9} L147 ${cy}Z M141 ${cy} L150 ${cy-3} L159 ${cy} L150 ${cy+3}Z" fill="#7aa2ff"/></g>`}
  const ai=g.ai?String(g.ai).slice(0,14):"";const scr=on?(ai?`${ai}`:"ONLINE"):"OFF";
  const temp=typeof g.temp==="number"?g.temp:null;const hot=temp!=null&&temp>80;
  const svg=`<svg viewBox="0 0 360 210" class="garage ${rgb} ${g.loft?"loft":""}" role="img" aria-label="Your rig">
   <rect x="0" y="0" width="360" height="210" rx="14" fill="${g.loft?"#1b2440":"#14232d"}"/>
   ${g.loft?`<g opacity=".5">${[...Array(7)].map((_,i)=>`<rect x="${190+i*24}" y="${10+((i*37)%30)}" width="16" height="${50-((i*37)%30)}" fill="#2b3a66"/>`).join("")}</g>`:`<rect x="0" y="0" width="360" height="22" rx="0" fill="#192d39"/><text x="12" y="15" font-size="10" fill="#6f8a99">${g.loft?"LOFT":"GARAGE"}</text>`}
   <rect x="0" y="182" width="360" height="28" fill="#0e1a22"/>
   <rect x="22" y="28" width="150" height="154" rx="10" fill="#0e1820" stroke="${g.rgb?"url(#rg)":"#3a5666"}" stroke-width="${g.rgb?3:1.5}"/>
   <defs><linearGradient id="rg" x1="0" x2="1"><stop offset="0" stop-color="#ff5ea8"/><stop offset=".5" stop-color="#7aa2ff"/><stop offset="1" stop-color="#2ad1a3"/></linearGradient></defs>
   <rect x="32" y="38" width="105" height="80" rx="4" fill="#173026"/>
   <rect x="46" y="60" width="34" height="34" rx="3" fill="#30414b" stroke="#58707d"/><text x="63" y="81" font-size="9" text-anchor="middle" fill="#9db3bf">CPU</text>
   ${g.cooler?`<circle cx="63" cy="77" r="13" fill="none" stroke="#5ec8ff" stroke-width="3"/><path d="M76 72 Q120 30 150 40" stroke="#5ec8ff" stroke-width="3" fill="none"/>`:""}
   ${ram}
   <rect x="34" y="122" width="${nF?nF*26+18:96}" height="24" rx="4" fill="${g.gpu?"#0f1d26":"#1a2730"}" stroke="${gpuCol}" stroke-width="${g.gpu===3?2.5:1.5}" ${g.gpu===3&&on?'class="glow"':""}/>
   ${g.gpu?gf:`<text x="82" y="138" font-size="9" text-anchor="middle" fill="#5d7480">GPU slot</text>`}
   <rect x="34" y="154" width="70" height="20" rx="3" fill="#2a3a44"/><text x="69" y="168" font-size="9" text-anchor="middle" fill="#9db3bf">PSU</text>
   <circle cx="155" cy="168" r="5" fill="${on?"#2ad1a3":"#5d7480"}" ${on?'class="blink"':""}/>
   ${cf}
   <rect x="196" y="46" width="146" height="92" rx="8" fill="#0b141b" stroke="#3a5666" stroke-width="2"/>
   <rect x="202" y="52" width="134" height="80" rx="4" fill="${on?"#08251f":"#0b0f12"}"/>
   ${on?`<text x="269" y="80" font-size="13" text-anchor="middle" fill="#2ad1a3" font-family="monospace" font-weight="700">${esc(scr)}</text><text x="269" y="98" font-size="10" text-anchor="middle" fill="#8ff0cf" font-family="monospace">${typeof g.tf==="number"?g.tf+" TF":"booting…"}</text><text x="269" y="118" font-size="9" text-anchor="middle" fill="#6f8a99" font-family="monospace" class="blink">● training</text>`:`<text x="269" y="96" font-size="11" text-anchor="middle" fill="#5d7480" font-family="monospace">zzz</text>`}
   <rect x="262" y="138" width="14" height="22" fill="#2a3a44"/><rect x="240" y="160" width="58" height="8" rx="3" fill="#2a3a44"/>
   ${hot?`<text x="300" y="40" font-size="22">🔥</text>`:""}
  </svg>`;
  const money=typeof g.money==="number"?g.money:null;
  const stats=`<div class="gstats">
   <div class="gs"><span>💰 Money</span><b class="ctr" data-to="${money??""}">${money!=null?"$"+money:"—"}</b></div>
   <div class="gs"><span>⚡ Power</span><b>${typeof g.tf==="number"?g.tf+" TF":"—"}</b><i class="meter"><em style="width:${Math.min(100,(g.tf||0)/40*100)}%"></em></i></div>
   <div class="gs"><span>📈 Earning</span><b>${typeof g.earn==="number"?"$"+g.earn+"/min":"—"}</b></div>
   <div class="gs"><span>🎮 GPU</span><b>${gpuName}</b></div>
   ${temp!=null?`<div class="gs"><span>🌡️ Temp</span><b style="color:${hot?"var(--bad)":"inherit"}">${temp}°</b></div>`:""}
   ${g.player?`<div class="gs"><span>👤 Owner</span><b>${esc(String(g.player).slice(0,14))}</b></div>`:""}
  </div>`;
  return`<div class="gwrap">${svg}${opts.noStats?"":stats}</div>`};
FUN.countUp=(root,from)=>{root.querySelectorAll(".ctr").forEach(el=>{const to=parseFloat(el.dataset.to);if(isNaN(to)||from==null||from===to)return;const t0=performance.now(),dur=700;
  const step=t=>{const k=Math.min(1,(t-t0)/dur);el.textContent="$"+Math.round(from+(to-from)*k);if(k<1)requestAnimationFrame(step)};requestAnimationFrame(step);el.classList.add(to<from?"down":"up");FUN.sound("coin")})};

/* ---------- variable boxes ---------- */
FUN.varBoxes=(v,prev)=>{const keys=Object.keys(v);if(!keys.length)return`<div class="vbx empty">📦 No variables yet. Make one, like <code>money = 150</code></div>`;
  return`<div class="outl">📦 Your variables (boxes in Python's memory):</div><div class="vbx">${keys.map(k=>{const val=v[k],t=typeof val;
    const ico=Array.isArray(val)?"📋":t==="string"?"🔤":t==="boolean"?(val?"✅":"❌"):t==="number"?"🔢":"🗂️";
    const show=Array.isArray(val)?"["+val.map(x=>JSON.stringify(x)).join(", ")+"]":t==="string"?`"${val}"`:t==="object"?JSON.stringify(val):String(val);
    const was=prev&&k in prev&&JSON.stringify(prev[k])!==JSON.stringify(val)?`<small class="was">was ${esc(typeof prev[k]==="string"?'"'+prev[k]+'"':JSON.stringify(prev[k]))}</small>`:prev&&!(k in prev)?`<small class="was new">NEW</small>`:"";
    const kind=Array.isArray(val)?"list":t==="string"?"text (str)":t==="boolean"?"True/False (bool)":t==="number"?(Number.isInteger(val)?"number (int)":"decimal (float)"):"dict";
    return`<div class="vb ${was?"chg":""}"><div class="vn">${ico} ${esc(k)}</div><div class="vv">${esc(show.length>40?show.slice(0,40)+"…":show)}</div><div class="vk">${kind}</div>${was}</div>`}).join("")}</div>`};

FUN.css=`
.rio{display:inline-flex;align-items:center;justify-content:center;flex:none}.rio img{width:100%;height:100%;object-fit:contain}
.say{display:flex;gap:10px;align-items:flex-end;margin:8px 0}.bubble{background:#fff;color:#10202a;border-radius:16px 16px 16px 4px;padding:10px 14px;font-weight:600;max-width:520px}
.confetti{position:fixed;inset:0;pointer-events:none;z-index:99;overflow:hidden}.confetti i{position:absolute;top:-12px;width:9px;height:14px;border-radius:2px;animation:fall 2s ease-in forwards}
@keyframes fall{to{transform:translateY(105vh) rotate(720deg);opacity:.7}}
.modal{position:fixed;inset:0;background:rgba(5,12,16,.75);display:flex;align-items:center;justify-content:center;z-index:98;padding:20px}
.mbox{background:var(--panel);border:2px solid var(--gold);border-radius:22px;padding:24px;text-align:center;max-width:360px;width:100%}
.pop{animation:pop .45s cubic-bezier(.2,1.6,.4,1)}@keyframes pop{from{transform:scale(.6);opacity:0}}
.shake{animation:shake .4s}@keyframes shake{20%,60%{transform:translateX(-6px)}40%,80%{transform:translateX(6px)}}
.gwrap{display:grid;grid-template-columns:minmax(0,1.5fr) minmax(0,1fr);gap:12px;align-items:center}@media(max-width:620px){.gwrap{grid-template-columns:1fr}}
.garage{width:100%;height:auto;display:block}.gstats{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.gs{background:var(--card);border:1px solid var(--line);border-radius:12px;padding:8px 10px}.gs span{display:block;font-size:12px;color:var(--soft)}.gs b{font-size:17px}
.gs b.up{color:var(--acc)}.gs b.down{color:var(--gold)}
.meter{display:block;height:6px;background:#203a49;border-radius:4px;margin-top:4px;overflow:hidden}.meter em{display:block;height:100%;background:linear-gradient(90deg,#2ad1a3,#ffd166)}
.spin{animation:spin 1.2s linear infinite;transform-box:view-box}.spin.fast{animation-duration:.6s}@keyframes spin{to{transform:rotate(360deg)}}
.blink{animation:blink 1.6s ease-in-out infinite}@keyframes blink{50%{opacity:.35}}
.glow{filter:drop-shadow(0 0 6px #ffd166)}.rgbglow{filter:drop-shadow(0 0 8px rgba(122,162,255,.5))}
.vbx{display:flex;flex-wrap:wrap;gap:8px;margin:6px 0}.vbx.empty{color:var(--soft);font-size:14px}
.vb{background:#1a2f3c;border:2px solid #2f5163;border-radius:12px;padding:8px 12px;min-width:110px;position:relative;animation:pop .35s}
.vb.chg{border-color:var(--gold)}.vn{font-size:13px;color:var(--soft);font-family:ui-monospace,Menlo,monospace}.vv{font-size:18px;font-weight:800;font-family:ui-monospace,Menlo,monospace;color:#fff}.vk{font-size:11px;color:#6f8a99}
.was{position:absolute;top:-9px;right:8px;background:var(--gold);color:#3a2a00;border-radius:8px;padding:0 6px;font-size:11px;font-weight:700}.was.new{background:var(--acc);color:#05221a}
.rigcard{background:linear-gradient(160deg,#173a45,#141f33);border:1px solid #2c5566;border-radius:20px;padding:14px;margin-bottom:14px}
.lvl{display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin-top:10px}.lvl .bar{flex:1;min-width:140px;margin:0;height:10px}
.badge{background:#2b2410;color:var(--gold);border:1px solid #7a6320;border-radius:20px;padding:3px 10px;font-weight:800;font-size:14px}
.coll{display:flex;gap:6px;flex-wrap:wrap;margin-top:10px}.coll span{background:var(--card);border:1px solid var(--line);border-radius:10px;padding:4px 8px;font-size:13px}.coll span.lock{opacity:.35;filter:grayscale(1)}
.combo{color:var(--gold);font-weight:800}
`;
document.head.insertAdjacentHTML("beforeend",`<style>${FUN.css}</style>`);

/* ---------- Co-pilot feedback: kids suggest changes, sent to Dad via the share sheet ---------- */
FUN.where=()=>{const h=document.querySelector("header h1");const tab=document.querySelector(".tabs button.on");return (h?h.textContent.trim():"Home")+(tab?" › "+tab.textContent.trim():"")};
FUN.NAMES=["Rio Code","Code Garage","PyRig","Byte Garage"];
FUN.feedback=(preType)=>{const m=document.createElement("div");m.className="modal";const where=FUN.where();
  const types=[["🐞","Bug","Something is broken"],["💡","Idea","Add or change something"],["😕","Confusing","I didn't understand"],["❤️","Love it","This part is awesome"]];
  m.innerHTML=`<div class="mbox pop" style="text-align:left;max-width:460px">${FUN.say("happy","Co-pilot report! What should we change? 🛠️")}
   <div class="fbt">${types.map(([e,n,d],i)=>`<button class="ft ${(preType||"Idea")===n?"on":""}" data-n="${n}"><span style="font-size:22px">${e}</span><b>${n}</b><small>${d}</small></button>`).join("")}</div>
   <textarea id="fbx" class="ed" style="min-height:110px;font-family:inherit" placeholder="Tell us exactly what to change, e.g. 'Make the GPU fans spin faster when it's hot'"></textarea>
   <small class="s" style="color:var(--soft)">📍 ${esc(where)} · from ${esc(P.name||"a co-pilot")}</small>
   <div class="row"><button class="alt" id="fbc">Cancel</button><button class="go" id="fbs">📤 Send to ${RIO_API?"Rio":"Dad"}</button></div><div id="fbm"></div></div>`;
  document.body.appendChild(m);let type=preType||"Idea";
  m.querySelectorAll(".ft").forEach(b=>b.onclick=()=>{m.querySelectorAll(".ft").forEach(x=>x.classList.remove("on"));b.classList.add("on");type=b.dataset.n});
  m.querySelector("#fbc").onclick=()=>m.remove();
  m.querySelector("#fbs").onclick=async()=>{const t=m.querySelector("#fbx").value.trim(),msg=m.querySelector("#fbm");if(!t){msg.innerHTML='<div class="fb no">Write your idea first ✍️</div>';return}
    const rep=`🛠️ Rio Code co-pilot report\nType: ${type}\nFrom: ${P.name||"?"}\nWhere: ${where}\n${P.vote?"Name vote: "+P.vote+"\n":""}\n${t}`;
    P.ideas=P.ideas||[];P.ideas.push({type,t,where,at:Date.now()});save();
    if(RIO_API){try{await fetch(RIO_API,{method:"POST",mode:"no-cors",headers:{"Content-Type":"text/plain"},body:JSON.stringify({from:P.name||"?",type,where,text:t,vote:P.vote||""})});
        const n=P.ideas.length;if(n<=10)addXP(15);FUN.sound("pass");FUN.confetti(60);m.innerHTML=`<div class="mbox pop">${FUN.say("celebrate","Got it! 📡 Your report flew straight to me. Watch my mailbox for the answer!")}<button class="go" style="margin-top:10px">Cool!</button></div>`;m.querySelector("button").onclick=()=>m.remove();return}
      catch(e){msg.innerHTML='<div class="fb no">No internet? Try again in a moment.</div>';return}}
    let sent=false;try{if(navigator.share){await navigator.share({title:"Rio Code co-pilot report",text:rep});sent=true}}catch(e){if(e&&e.name==="AbortError"){msg.innerHTML='<div class="fb no">Not sent. Tap Send again when ready.</div>';return}}
    if(!sent){try{await navigator.clipboard.writeText(rep);msg.innerHTML='<div class="fb ok">Copied ✓ Paste it in WhatsApp to Dad.</div>'}catch(e){msg.innerHTML=`<pre class="out">${esc(rep)}</pre>`}}
    const n=P.ideas.length;if(n<=10)addXP(15);FUN.sound("pass");if(sent){m.remove();FUN.confetti(50)}};
};
FUN.css2=`.fab{position:fixed;right:16px;bottom:18px;z-index:50;background:var(--gold);color:#3a2a00;font-weight:800;border-radius:30px;padding:12px 18px;box-shadow:0 6px 20px rgba(0,0,0,.4)}
.fbt{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:10px 0}.ft{background:var(--card);border:2px solid var(--line);border-radius:12px;padding:8px;text-align:left;display:flex;flex-direction:column}.ft small{color:var(--soft);font-size:12px}.ft.on{border-color:var(--gold);background:#2b2410}
.votes{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:8px}.votes button{background:var(--card);border:2px solid var(--line);padding:12px;font-weight:800;font-size:17px}.votes button.on{border-color:var(--acc);background:#14513f}
.news li{margin:4px 0}`;
document.head.insertAdjacentHTML("beforeend",`<style>${FUN.css2}</style>`);
/* floating button on every screen */
document.addEventListener("DOMContentLoaded",()=>{});
(function(){const b=document.createElement("button");b.className="fab";b.textContent="💬 Co-pilot";b.onclick=()=>FUN.feedback();document.body.appendChild(b)})();
/* What's new: credits co-pilots by name. Add new entries at the top. */
FUN.NEWS=[
 {d:"22 Dec",t:"💬 Co-pilot button: send your bugs and ideas to Dad",by:""},
 {d:"22 Dec",t:"🖥️ Live garage, 📦 variable boxes, 🎁 rig rewards, 🦜 Rio",by:""},
 {d:"22 Dec",t:"📘 Lessons now follow the Online Python chapters",by:""}];

/* ---------- Rio's mailbox: replies from Claude/Rio to the co-pilots (updated with each release) ---------- */
FUN.MAIL=[
 {id:"m1",to:"all",d:"22 Dec",t:"Welcome, co-pilots! 🧑‍✈️ You two are the first testers of this app. Try every button, break things, and tell me with 💬 Co-pilot. I read every report and I'll answer right here in my mailbox. Let's build the best coding game ever! — Rio 🦜"},
 {id:"m2",to:"all",d:"22 Dec",t:"Co-op tip 🎥: on FaceTime, take turns. One is the Pilot (types the code), the other is the Navigator (spots bugs and gives ideas). Swap every 10 minutes. That's how real coders work together!"}
];
FUN.allMail=()=>{const seen=new Set();return FUN.MAIL.concat(P.remoteMail||[]).filter(m=>!seen.has(m.id)&&seen.add(m.id))};
FUN.fetchMail=async()=>{if(!RIO_API)return false;try{const r=await fetch(RIO_API+"?t="+Date.now());const j=await r.json();const mail=Array.isArray(j)?j:(j&&j.mail)||[];const old=JSON.stringify([P.remoteMail||[],P.farm||[],!!P.farmOK]);
      if(j&&!Array.isArray(j)&&Array.isArray(j.farm)){P.farmOK=true;P.farm=j.farm}
      P.remoteMail=mail;save();return old!==JSON.stringify([P.remoteMail,P.farm||[],!!P.farmOK])}catch(e){}return false};
FUN.myMail=()=>FUN.allMail().filter(m=>m.to==="all"||(P.name&&m.to.toLowerCase()===P.name.toLowerCase()));
FUN.unread=()=>FUN.myMail().filter(m=>!(P.read||[]).includes(m.id)).length;
FUN.mailbox=()=>{const ms=FUN.myMail().slice().reverse(),u=FUN.unread();
  return`<div class="card mail"><h3>📬 Rio's mailbox ${u?`<span class="newb">${u} new</span>`:""}</h3>
  ${ms.map(m=>`<div class="msg ${(P.read||[]).includes(m.id)?"":"unread"}">${FUN.rio("happy",36)}<div><small class="s">${esc(m.d)}${m.to!=="all"?" · for "+esc(m.to):""}</small><div>${esc(m.t)}</div></div></div>`).join("")}</div>`};
FUN.markRead=()=>{P.read=Array.from(new Set([...(P.read||[]),...FUN.myMail().map(m=>m.id)]));save()};

/* ---------- Send my code: a link that opens the code in the friend's Free code ---------- */
FUN.b64e=s=>btoa(unescape(encodeURIComponent(s))).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"");
FUN.b64d=s=>decodeURIComponent(escape(atob(s.replace(/-/g,"+").replace(/_/g,"/"))));
FUN.shareCode=async(code,label)=>{const url=location.origin+location.pathname+"#from="+encodeURIComponent(P.name||"a friend")+"&code="+FUN.b64e(code);
  const text=`${P.name||"Your friend"} sent you code${label?" ("+label+")":""} in Rio Code 🦜 Tap to open:`;
  try{if(navigator.share){await navigator.share({title:"Rio Code: my code",text,url});return"Sent ✓"}}catch(e){if(e&&e.name==="AbortError")return"Not sent"}
  try{await navigator.clipboard.writeText(text+" "+url);return"Link copied ✓ Paste it to your friend"}catch(e){return url}};
FUN.incoming=()=>{const h=new URLSearchParams(location.hash.slice(1));const c=h.get("code");if(!c)return null;let code="";try{code=FUN.b64d(c)}catch(e){return null}
  history.replaceState(null,"",location.pathname);return{from:h.get("from")||"a friend",code}};
FUN.css3=`.mail .msg{display:flex;gap:10px;align-items:flex-start;padding:8px 0;border-top:1px solid var(--line)}.mail .msg.unread>div{font-weight:700}
.newb{background:var(--bad);color:#fff;border-radius:12px;padding:1px 8px;font-size:13px;vertical-align:middle}`;
document.head.insertAdjacentHTML("beforeend",`<style>${FUN.css3}</style>`);
