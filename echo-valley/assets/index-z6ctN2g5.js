var su=Object.defineProperty;var ru=(s,e,t)=>e in s?su(s,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):s[e]=t;var Z=(s,e,t)=>ru(s,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=t(i);fetch(i.href,r)}})();const ou="2.1.0",au={version:ou},bs=[293.66,329.63,369.99,440,493.88,587.33,659.25,739.99,880],go={clear:{filterType:"bandpass",freq:420,q:1.2,noiseGain:.04,accentMs:3400},rain:{filterType:"lowpass",freq:1150,q:.7,noiseGain:.15,accentMs:1200},petals:{filterType:"bandpass",freq:740,q:1.6,noiseGain:.055,accentMs:2400},snow:{filterType:"bandpass",freq:540,q:2.4,noiseGain:.08,accentMs:2600},fireflies:{filterType:"bandpass",freq:260,q:1.8,noiseGain:.038,accentMs:1700}};class lu{constructor(){Z(this,"ctx",null);Z(this,"masterGain",null);Z(this,"ambientSource",null);Z(this,"ambientFilter",null);Z(this,"ambientGain",null);Z(this,"ambientTimer",null);Z(this,"currentWeather","clear");Z(this,"muted",!1);Z(this,"stepIdx",0);Z(this,"hidden",!1);Z(this,"onVisibilityChange",()=>{this.hidden=document.hidden,this.syncAmbientState()});typeof document<"u"&&(this.hidden=document.hidden,document.addEventListener("visibilitychange",this.onVisibilityChange))}isMuted(){return this.muted}toggleMute(){return this.muted=!this.muted,this.masterGain&&this.ctx&&this.masterGain.gain.setTargetAtTime(this.muted?0:.35,this.ctx.currentTime,.03),this.syncAmbientState(),this.muted}setWeatherAmbience(e){this.currentWeather=e,this.ctx&&this.ensureAmbientChain(),this.syncAmbientState(),this.restartAccentLoop()}playWeatherShift(e){e==="clear"?(this.tone(587.33,.65,"sine",.08,0),this.tone(880,.85,"sine",.06,.08)):e==="rain"?(this.tone(920,.14,"sine",.07,0,1280),this.tone(720,.18,"sine",.06,.09,1020)):e==="petals"?(this.tone(659.25,.6,"sine",.075,0),this.tone(739.99,.75,"sine",.06,.07),this.tone(987.77,.9,"sine",.05,.14)):e==="snow"?(this.tone(1174.66,.85,"sine",.065,0),this.tone(1479.98,1,"sine",.045,.11)):(this.tone(293.66,.9,"sine",.08,0),this.tone(440,1.1,"sine",.06,.1))}ensureAmbientChain(){if(!this.ctx||!this.masterGain||this.ambientSource)return;const e=this.ctx.sampleRate,t=e*3,n=this.ctx.createBuffer(1,t,e),i=n.getChannelData(0);let r=0,o=0,a=0;for(let u=0;u<t;u++){const f=Math.random()*2-1;r=.997*r+f*.029,o=.985*o+f*.032,a=.95*a+f*.048,i[u]=(r+o+a+f*.04)*.45}const l=this.ctx.createBufferSource();l.buffer=n,l.loop=!0;const c=this.ctx.createBiquadFilter(),h=go[this.currentWeather];c.type=h.filterType,c.frequency.value=h.freq,c.Q.value=h.q;const d=this.ctx.createGain();d.gain.value=0,l.connect(c),c.connect(d),d.connect(this.masterGain),l.start(),this.ambientSource=l,this.ambientFilter=c,this.ambientGain=d}syncAmbientState(){if(!this.ctx||!this.ambientFilter||!this.ambientGain)return;const e=go[this.currentWeather],t=this.ctx.currentTime;this.ambientFilter.type=e.filterType,this.ambientFilter.frequency.setTargetAtTime(e.freq,t,.35),this.ambientFilter.Q.setTargetAtTime(e.q,t,.35);const n=!this.muted&&!this.hidden?e.noiseGain:0;this.ambientGain.gain.setTargetAtTime(n,t,.35)}restartAccentLoop(){if(this.ambientTimer!==null&&(window.clearInterval(this.ambientTimer),this.ambientTimer=null),typeof window>"u")return;const e=go[this.currentWeather];this.ambientTimer=window.setInterval(()=>{this.muted||this.hidden||!this.ctx||this.ctx.state!=="running"||this.triggerWeatherAccent(this.currentWeather)},e.accentMs)}triggerWeatherAccent(e){if(e==="clear"){const n=[587.33,739.99,880,1174.66],i=n[Math.floor(Math.random()*n.length)];this.tone(i,1.8,"sine",.045,0),this.tone(i*1.5,1.2,"sine",.018,.04);return}if(e==="rain"){const n=850+Math.random()*500;if(this.tone(n,.14,"sine",.035,0,n*1.38),Math.random()<.45){const i=900+Math.random()*520;this.tone(i,.12,"sine",.025,.24,i*1.32)}return}if(e==="petals"){const n=[659.25,739.99,987.77,1318.51],i=n[Math.floor(Math.random()*n.length)];if(this.tone(i,1.5,"sine",.045,0),this.tone(i*.5,1.2,"triangle",.014,.05),this.ambientFilter&&this.ctx){const r=this.ctx.currentTime;this.ambientFilter.frequency.setTargetAtTime(640+Math.random()*260,r,.8)}return}if(e==="snow"){const n=[880,987.77,1174.66,1479.98],i=n[Math.floor(Math.random()*n.length)];if(this.tone(i,1.6,"sine",.042,0),this.tone(i*2,.9,"sine",.016,.03),this.ambientFilter&&this.ctx){const r=this.ctx.currentTime;this.ambientFilter.frequency.setTargetAtTime(460+Math.random()*190,r,1)}return}const t=3200+Math.random()*400;if(this.tone(t,.045,"sine",.02,0),this.tone(t*1.02,.045,"sine",.018,.1),Math.random()<.42){const n=Math.random()<.5?293.66:440;this.tone(n,2.2,"sine",.032,.18)}}unlock(){if(!this.ctx){const e=window.AudioContext||window.webkitAudioContext;if(!e)return;this.ctx=new e,this.masterGain=this.ctx.createGain(),this.masterGain.gain.value=this.muted?0:.35,this.masterGain.connect(this.ctx.destination)}this.ctx.state==="suspended"&&this.ctx.resume(),this.ensureAmbientChain(),this.syncAmbientState(),this.ambientTimer===null&&this.restartAccentLoop()}ensureReady(){return this.muted||!this.ctx||!this.masterGain?null:(this.ctx.state!=="running"&&this.ctx.resume(),{ctx:this.ctx,out:this.masterGain})}tone(e,t,n,i,r=0,o){const a=this.ensureReady();if(!a)return;const{ctx:l,out:c}=a,h=l.currentTime+r,d=l.createOscillator(),u=l.createGain();d.type=n,d.frequency.setValueAtTime(e,h),o!==void 0&&d.frequency.exponentialRampToValueAtTime(Math.max(40,o),h+t),u.gain.setValueAtTime(1e-4,h),u.gain.linearRampToValueAtTime(i,h+.015),u.gain.exponentialRampToValueAtTime(1e-4,h+t),d.connect(u),u.connect(c),d.start(h),d.stop(h+t+.02)}playStep(e){if(e==="heavy")this.tone(132,.14,"triangle",.28,0,88),this.tone(196,.09,"sine",.1,.01,146);else{const t=bs[4+this.stepIdx%4];this.stepIdx++,this.tone(t*1.5,.18,"sine",.09,0)}}playHop(){this.tone(369.99,.16,"sine",.16,0,587.33),this.tone(739.99,.22,"sine",.08,.05)}playDragTick(e){const t=(Math.round(e)%bs.length+bs.length)%bs.length,n=bs[t];this.tone(n,.22,"triangle",.16,0),this.tone(n*2,.14,"sine",.05,.01)}playIllusionAlign(){[293.66,369.99,440,587.33,739.99].forEach((t,n)=>{this.tone(t,1.35,"sine",.11,n*.065),this.tone(t*2,.7,"triangle",.03,n*.065+.02)})}playSwitch(e){e==="heavy"?(this.tone(146.83,.35,"triangle",.24,0,110),this.tone(220,.45,"sine",.16,.05)):(this.tone(587.33,.45,"sine",.15,0),this.tone(880,.65,"sine",.12,.08))}playSwitchAgent(e){e==="heavy"?(this.tone(220,.25,"triangle",.15,0),this.tone(293.66,.28,"sine",.1,.05)):(this.tone(587.33,.25,"sine",.12,0),this.tone(739.99,.3,"sine",.09,.04))}playBlocked(){this.tone(185,.12,"sine",.14,0,145)}playPortal(){[523.25,659.25,783.99,1046.5].forEach((t,n)=>{this.tone(t,.52,"sine",.1,n*.045,t*1.03)})}playBoatGlide(){this.tone(196,.28,"sine",.12,0,164.81),this.tone(293.66,.22,"triangle",.05,.03,246.94)}playEchoBell(){this.tone(220,2.5,"sine",.22,0),this.tone(440,2,"sine",.12,.01),this.tone(615,1.4,"triangle",.06,.01),this.tone(880,1.1,"sine",.04,.04)}playCrowCalm(){[392,493.88,587.33].forEach((t,n)=>{this.tone(t,.65,"sine",.08,n*.05,t*1.04)})}playTideShift(e){e?(this.tone(146.83,1.4,"sine",.16,0,220),this.tone(293.66,1.1,"triangle",.06,.08,369.99),this.tone(587.33,.9,"sine",.04,.18,659.25)):(this.tone(220,1.4,"sine",.16,0,146.83),this.tone(369.99,1.1,"triangle",.06,.08,293.66),this.tone(587.33,.9,"sine",.04,.18,440))}playCrystalShatter(){[1174.66,1479.98,1760,987.77].forEach((t,n)=>{this.tone(t,.35,"sine",.055,n*.032,t*.88)})}playMirrorBump(){this.tone(160,.14,"triangle",.09,0,110)}playStarCollect(){[587.33,739.99,880,1174.66,1479.98].forEach((t,n)=>{this.tone(t,.9,"sine",.1,n*.055),this.tone(t*2,.45,"triangle",.025,n*.055+.02)})}playGoalReach(){[440,587.33,659.25].forEach((t,n)=>this.tone(t,.65,"sine",.12,n*.09))}playChapterWin(){[293.66,369.99,440,587.33,659.25,739.99,880].forEach((t,n)=>{this.tone(t,1.8,"sine",.11,n*.1),this.tone(t*.5,1.6,"triangle",.05,n*.1)})}dispose(){var e,t;this.ambientTimer!==null&&(window.clearInterval(this.ambientTimer),this.ambientTimer=null),typeof document<"u"&&document.removeEventListener("visibilitychange",this.onVisibilityChange);try{(e=this.ambientSource)==null||e.stop()}catch{}this.ambientSource=null,(t=this.ctx)==null||t.close(),this.ctx=null}}const cu={id:"ch1-foldbridge",chapterNumber:1,roman:"I",actIndex:1,actTitle:"第一幕 · 虚实初逢",title:"初见 · 折纸悬廊",subtitle:"翻折立面石墙，跨过不可能的视觉之桥",storyOpening:"潮声褪去，晨光唤醒第一座会呼吸的石墙。",storyClosing:"折墙落地成桥，海风里传来远处伙伴低沉的呼唤。",hint:"轻点黄铜转轮前后翻折石墙；走到北端后可直接跨过视错觉悬桥",defaultWeather:"clear",waterY:-3.2,palette:{name:"Apricot Rose Dawn",skyTop:"#3e2d5c",skyBottom:"#f2a69c",topFace:"#fff4ec",rightFace:"#ee9b8e",leftFace:"#a85f76",accent:"#ffd884",water:"#6a4d78",fog:"#c9888d"},starts:{light:"c1-l-start"},memoryStar:{tileId:"c1-star",poem:"原来高耸的石墙，只需换一个方向倾倒，便是远方的道路。"},mechanisms:[{id:"rotator-x",type:"rotator",pivot:{x:0,y:0,z:0},axis:"x",allowedSteps:[0,1,3],initialStep:0,handleOffset:{x:0,y:0,z:0}},{id:"c1-e1",type:"elevator",triggerId:"ch1-north",activeOffset:{x:0,y:2,z:0},latch:!0}],tiles:[{id:"c1-l-start",pos:{x:-2,y:0,z:2},kind:"solid"},{id:"c1-w1",pos:{x:-1,y:0,z:2},kind:"solid"},{id:"c1-w2",pos:{x:0,y:0,z:2},kind:"solid",accent:!0},{id:"c1-pivot",pos:{x:0,y:0,z:0},kind:"solid",mechanismId:"rotator-x",accent:!0},{id:"c1-arm1",pos:{x:0,y:1,z:0},kind:"solid",mechanismId:"rotator-x",accent:!0},{id:"c1-arm2",pos:{x:0,y:2,z:0},kind:"solid",mechanismId:"rotator-x",accent:!0},{id:"c1-n1",pos:{x:-1,y:0,z:0},kind:"solid"},{id:"c1-lp",pos:{x:-2,y:0,z:0},kind:"lightPlate",triggerId:"ch1-north",latch:!0},{id:"c1-e1",pos:{x:0,y:-2,z:-3},kind:"solid",mechanismId:"c1-e1",accent:!0},{id:"c1-top0",pos:{x:3,y:2,z:-1},kind:"solid",accent:!0},{id:"c1-star",pos:{x:4,y:2,z:-1},kind:"fragile"},{id:"c1-goal",pos:{x:5,y:2,z:-1},kind:"goalLight"},{id:"c1-sup-s",pos:{x:-2,y:-1,z:2},kind:"decor",decorStyle:"pillar",height:4},{id:"c1-sup-lp",pos:{x:-2,y:-1,z:0},kind:"decor",decorStyle:"pillar",height:4},{id:"c1-sup-t",pos:{x:3,y:1,z:-1},kind:"decor",decorStyle:"pillar",height:6},{id:"c1-sup-g",pos:{x:5,y:1,z:-1},kind:"decor",decorStyle:"pillar",height:6}]},hu={id:"ch2-skyshoulder",chapterNumber:2,roman:"II",actIndex:1,actTitle:"第一幕 · 虚实初逢",title:"托付 · 错位借肩",subtitle:"以视角错位直接踏上「磐」的平顶灵帽",storyOpening:"断崖相隔两重云海，唯有一次跨越视线的信任能接通彼此。",storyClosing:"足尖落在温暖帽冠的那一瞬，山谷记住了两人的心跳。",hint:"先让「磐」压住机关助「曦」登上东崖，再移至中央并旋转视角 90° 借肩跃上圣坛",defaultWeather:"petals",waterY:-3.6,palette:{name:"Celadon Jade Mist",skyTop:"#1d4b64",skyBottom:"#a7dfd4",topFace:"#f2fcf9",rightFace:"#68b9b2",leftFace:"#366f80",accent:"#ffd17a",water:"#24586e",fog:"#7cc2ba"},starts:{heavy:"c2-h-start",light:"c2-l-start"},memoryStar:{tileId:"c2-star",poem:"当你站在看似遥不可及的地方，换一个角度，我的肩就是你的路。"},mechanisms:[{id:"c2-lw-br",type:"elevator",triggerId:"ch2-hp",activeOffset:{x:0,y:2,z:0},latch:!1},{id:"c2-h-br",type:"elevator",triggerId:"ch2-lp",activeOffset:{x:0,y:2,z:0},latch:!0}],tiles:[{id:"c2-h-start",pos:{x:-2,y:0,z:0},kind:"solid"},{id:"c2-hp",pos:{x:-1,y:0,z:0},kind:"heavyPlate",triggerId:"ch2-hp",latch:!1},{id:"c2-h-stand",pos:{x:0,y:0,z:0},kind:"solid",accent:!0},{id:"c2-h-br",pos:{x:0,y:-2,z:1},kind:"solid",mechanismId:"c2-h-br",accent:!0},{id:"c2-h-goal",pos:{x:0,y:0,z:2},kind:"goalHeavy"},{id:"c2-l-start",pos:{x:3,y:-1,z:1},kind:"solid"},{id:"c2-lw1",pos:{x:3,y:-1,z:0},kind:"solid"},{id:"c2-lw2",pos:{x:3,y:-3,z:-1},kind:"solid",mechanismId:"c2-lw-br",accent:!0},{id:"c2-cliff",pos:{x:3,y:-1,z:-2},kind:"solid",accent:!0},{id:"c2-lp",pos:{x:4,y:-1,z:-2},kind:"lightPlate",triggerId:"ch2-lp",latch:!0},{id:"c2-top0",pos:{x:0,y:1,z:-1},kind:"solid",accent:!0},{id:"c2-star",pos:{x:-1,y:1,z:-1},kind:"fragile"},{id:"c2-l-goal",pos:{x:-2,y:1,z:-1},kind:"goalLight"},{id:"c2-sup-hs",pos:{x:-2,y:-1,z:0},kind:"decor",decorStyle:"pillar",height:4},{id:"c2-sup-hg",pos:{x:0,y:-1,z:2},kind:"decor",decorStyle:"pillar",height:4},{id:"c2-sup-ls",pos:{x:3,y:-2,z:1},kind:"decor",decorStyle:"pillar",height:3},{id:"c2-sup-lp",pos:{x:4,y:-2,z:-2},kind:"decor",decorStyle:"pillar",height:3},{id:"c2-sup-lg",pos:{x:-2,y:0,z:-1},kind:"decor",decorStyle:"pillar",height:5}]},du={id:"ch3-seesaw",chapterNumber:3,roman:"III",actIndex:2,actTitle:"第二幕 · 立体翻折",title:"旋殿 · 跷跷板塔",subtitle:"翻折立塔，并在反相升降桥之间把握先后顺序",storyOpening:"双桥如天平此起彼伏，踏错一步便会让同伴滞留孤岛。",storyClosing:"天平复归平稳，两道光影在紫霞中默契转身。",hint:"未压住压板时中桥升起；「曦」需先取星踏板并回到枢轴，再让「磐」压板升起东桥",defaultWeather:"petals",waterY:-3.5,palette:{name:"Wisteria Twilight",skyTop:"#332357",skyBottom:"#e5a7c8",topFace:"#fcf0f7",rightFace:"#c884b4",leftFace:"#6e4c8a",accent:"#ffe099",water:"#4f356e",fog:"#b07fa9"},starts:{light:"c3-l-start",heavy:"c3-h-start"},memoryStar:{tileId:"c3-star",poem:"世上最温柔的守候，是我按下重担为你升起另一座桥。"},mechanisms:[{id:"rotator-z",type:"rotator",pivot:{x:0,y:1,z:0},axis:"z",allowedSteps:[0,1,3],initialStep:0,handleOffset:{x:0,y:0,z:0}},{id:"c3-bridge-a",type:"elevator",triggerId:"seesaw-3",activeOffset:{x:0,y:2,z:0},latch:!1,invertTrigger:!0},{id:"c3-bridge-b",type:"elevator",triggerId:"seesaw-3",activeOffset:{x:0,y:2,z:0},latch:!1},{id:"c3-h-bridge",type:"elevator",triggerId:"ch3-hb",activeOffset:{x:0,y:2,z:0},latch:!0}],tiles:[{id:"c3-l-start",pos:{x:-4,y:1,z:0},kind:"solid"},{id:"c3-h-start",pos:{x:-3,y:1,z:0},kind:"solid"},{id:"c3-hw1",pos:{x:-3,y:1,z:1},kind:"solid"},{id:"c3-hp",pos:{x:-3,y:1,z:2},kind:"heavyPlate",triggerId:"seesaw-3",latch:!1},{id:"c3-h-bridge",pos:{x:-3,y:-1,z:-1},kind:"solid",mechanismId:"c3-h-bridge",accent:!0},{id:"c3-h-goal",pos:{x:-3,y:1,z:-2},kind:"goalHeavy"},{id:"c3-pivot",pos:{x:0,y:1,z:0},kind:"solid",mechanismId:"rotator-z",accent:!0},{id:"c3-arm1",pos:{x:0,y:2,z:0},kind:"solid",mechanismId:"rotator-z",accent:!0},{id:"c3-arm2",pos:{x:0,y:3,z:0},kind:"solid",mechanismId:"rotator-z",accent:!0},{id:"c3-rest",pos:{x:0,y:1,z:-1},kind:"solid"},{id:"c3-bridge-a",pos:{x:0,y:-1,z:1},kind:"solid",mechanismId:"c3-bridge-a",accent:!0},{id:"c3-mid",pos:{x:0,y:1,z:2},kind:"solid"},{id:"c3-star",pos:{x:-1,y:1,z:2},kind:"fragile"},{id:"c3-lp",pos:{x:1,y:1,z:2},kind:"lightPlate",triggerId:"ch3-hb",latch:!0},{id:"c3-e0",pos:{x:3,y:1,z:0},kind:"solid",accent:!0},{id:"c3-bridge-b",pos:{x:3,y:-1,z:1},kind:"solid",mechanismId:"c3-bridge-b",accent:!0},{id:"c3-l-goal",pos:{x:3,y:1,z:2},kind:"goalLight"},{id:"c3-sup-ls",pos:{x:-4,y:0,z:0},kind:"decor",decorStyle:"pillar",height:5},{id:"c3-sup-hp",pos:{x:-3,y:0,z:2},kind:"decor",decorStyle:"pillar",height:5},{id:"c3-sup-hg",pos:{x:-3,y:0,z:-2},kind:"decor",decorStyle:"pillar",height:5},{id:"c3-sup-mid",pos:{x:0,y:0,z:2},kind:"decor",decorStyle:"pillar",height:5},{id:"c3-sup-lg",pos:{x:3,y:0,z:2},kind:"decor",decorStyle:"pillar",height:5}]},uu={id:"ch4-relay",chapterNumber:4,roman:"IV",actIndex:2,actTitle:"第二幕 · 立体翻折",title:"交错 · 双轮载渡",subtitle:"交替咬合两座星轮，让彼此接力穿越光门",storyOpening:"萤火织成星图，两座铜轮如昼夜交错，只容一次精准的托付。",storyClosing:"双轮归位，远海的潮声忽然变得无比清晰。",hint:"旋转左右两座铜轮让「曦」与「磐」互相载渡并开启星门",defaultWeather:"fireflies",waterY:-3.6,palette:{name:"Midnight Sapphire",skyTop:"#141d3d",skyBottom:"#4e6fa8",topFace:"#f8f4ff",rightFace:"#7a95d1",leftFace:"#3d4c82",accent:"#ffd478",water:"#162447",fog:"#496396"},starts:{heavy:"c4-h-start",light:"c4-l-start"},memoryStar:{tileId:"c4-star",poem:"双轮咬合的那一刹那，连夜空里的萤火都停下来倾听。"},mechanisms:[{id:"rotator-a",type:"rotator",pivot:{x:-1,y:1,z:0},axis:"y",allowedSteps:[0,1,2,3],initialStep:1,handleOffset:{x:0,y:0,z:0}},{id:"rotator-b",type:"rotator",pivot:{x:2,y:1,z:0},axis:"y",allowedSteps:[0,1,2,3],initialStep:3,handleOffset:{x:0,y:0,z:0}},{id:"c4-e1",type:"elevator",triggerId:"ch4-e1",activeOffset:{x:0,y:2,z:0},latch:!1},{id:"c4-e2",type:"elevator",triggerId:"ch4-e2",activeOffset:{x:0,y:2,z:0},latch:!0}],tiles:[{id:"c4-l-start",pos:{x:-4,y:1,z:0},kind:"solid"},{id:"c4-h-start",pos:{x:-3,y:1,z:0},kind:"solid"},{id:"c4-ra-p",pos:{x:-1,y:1,z:0},kind:"solid",mechanismId:"rotator-a",accent:!0},{id:"c4-ra-arm",pos:{x:-2,y:1,z:0},kind:"solid",mechanismId:"rotator-a",accent:!0},{id:"c4-hp",pos:{x:-1,y:1,z:2},kind:"heavyPlate",triggerId:"ch4-e1",latch:!1},{id:"c4-rb-p",pos:{x:2,y:1,z:0},kind:"solid",mechanismId:"rotator-b",accent:!0},{id:"c4-rb-arm",pos:{x:3,y:1,z:0},kind:"solid",mechanismId:"rotator-b",accent:!0},{id:"c4-lp",pos:{x:2,y:1,z:-2},kind:"lightPlate",triggerId:"ch4-e2",latch:!0},{id:"c4-e1",pos:{x:4,y:-1,z:0},kind:"solid",mechanismId:"c4-e1",accent:!0},{id:"c4-p-in",pos:{x:5,y:1,z:0},kind:"portal",portalTargetId:"c4-p-out",portalColor:"#ffd478"},{id:"c4-e2",pos:{x:2,y:-1,z:2},kind:"solid",mechanismId:"c4-e2",accent:!0},{id:"c4-h-goal",pos:{x:2,y:1,z:3},kind:"goalHeavy"},{id:"c4-p-out",pos:{x:0,y:3,z:-3},kind:"portal",portalTargetId:"c4-p-in",portalColor:"#ffd478"},{id:"c4-star",pos:{x:1,y:3,z:-3},kind:"fragile"},{id:"c4-l-goal",pos:{x:2,y:3,z:-3},kind:"goalLight"},{id:"c4-sup-ls",pos:{x:-4,y:0,z:0},kind:"decor",decorStyle:"pillar",height:5},{id:"c4-sup-ra",pos:{x:-1,y:0,z:0},kind:"decor",decorStyle:"pillar",height:5},{id:"c4-sup-rb",pos:{x:2,y:0,z:0},kind:"decor",decorStyle:"pillar",height:5},{id:"c4-sup-hp",pos:{x:-1,y:0,z:2},kind:"decor",decorStyle:"pillar",height:5},{id:"c4-sup-hg",pos:{x:2,y:0,z:3},kind:"decor",decorStyle:"pillar",height:5},{id:"c4-sup-pin",pos:{x:5,y:0,z:0},kind:"decor",decorStyle:"pillar",height:5},{id:"c4-sup-pout",pos:{x:0,y:2,z:-3},kind:"decor",decorStyle:"pillar",height:7},{id:"c4-sup-lg",pos:{x:2,y:2,z:-3},kind:"decor",decorStyle:"pillar",height:7}]},fu={id:"ch5-tide",chapterNumber:5,roman:"V",actIndex:3,actTitle:"第三幕 · 潮汐星港",title:"涨潮 · 沉没古道",subtitle:"切换潮汐水位，驾驭随潮浮沉的折纸帆舟",storyOpening:"退潮时低屿露出尘封星符，涨潮时小舟载人直抵云上高崖。",storyClosing:"海水漫过旧路，帆影载着两道微光驶向更深的海港。",hint:"退潮乘舟东行拾星并折返光门；两人登上高崖后踏上潮汐碑涨潮渡海",defaultWeather:"rain",waterY:-.6,tide:{lowY:0,highY:2,initialHigh:!1},palette:{name:"Nordic Sea Slate",skyTop:"#16354d",skyBottom:"#88c4d9",topFace:"#f2fbff",rightFace:"#5ea7c7",leftFace:"#2e6385",accent:"#ffcf7d",water:"#1e4a69",fog:"#68a4bf"},starts:{light:"c5-l-start",heavy:"c5-h-start"},memoryStar:{tileId:"c5-star",poem:"潮落会藏起道路，潮起却把小船轻轻托向云端。"},mechanisms:[{id:"boat-1",type:"slider",axis:"x",minStep:0,maxStep:3,initialStep:0,handleTileId:"c5-boat",style:"boat",floatsWithTide:!0}],tiles:[{id:"c5-l-start",pos:{x:-3,y:0,z:1},kind:"solid"},{id:"c5-h-start",pos:{x:-2,y:0,z:1},kind:"solid"},{id:"c5-p-in",pos:{x:-3,y:0,z:0},kind:"portal",portalTargetId:"c5-p-out",portalColor:"#7ff0f5"},{id:"c5-boat",pos:{x:-1,y:0,z:1},kind:"solid",mechanismId:"boat-1",accent:!0},{id:"c5-e0",pos:{x:3,y:0,z:1},kind:"solid",accent:!0},{id:"c5-star",pos:{x:4,y:0,z:1},kind:"fragile"},{id:"c5-p-out",pos:{x:-3,y:2,z:-1},kind:"portal",portalTargetId:"c5-p-in",portalColor:"#7ff0f5"},{id:"c5-h1",pos:{x:-2,y:2,z:-1},kind:"solid"},{id:"c5-h2",pos:{x:-1,y:2,z:-1},kind:"solid"},{id:"c5-dock-hi",pos:{x:-1,y:2,z:0},kind:"solid",accent:!0},{id:"c5-tide",pos:{x:-2,y:2,z:-2},kind:"tideSwitch",accent:!0},{id:"c5-east-hi",pos:{x:3,y:2,z:1},kind:"solid",accent:!0},{id:"c5-h-goal",pos:{x:4,y:2,z:1},kind:"goalHeavy"},{id:"c5-l-goal",pos:{x:4,y:2,z:2},kind:"goalLight"},{id:"c5-sup-ls",pos:{x:-3,y:-1,z:1},kind:"decor",decorStyle:"pillar",height:2},{id:"c5-sup-pout",pos:{x:-3,y:1,z:-1},kind:"decor",decorStyle:"pillar",height:4},{id:"c5-sup-lg",pos:{x:4,y:1,z:2},kind:"decor",decorStyle:"pillar",height:4}]},pu={id:"ch6-crumbly",chapterNumber:6,roman:"VI",actIndex:3,actTitle:"第三幕 · 潮汐星港",title:"碎晶 · 一笔星桥",subtitle:"晶砖离足即碎，若断了路便让「磐」鸣钟复原",storyOpening:"粉晶铺成一笔星阵，每一步都将昨日的路化作飞花。",storyClosing:"古钟轻轻一响，破碎的水晶重新在曦的光脚下凝结。",hint:"规划不回头的路径拾星踩板并抵达东祭坛；若走错，让「磐」踏上南侧回响钟复原晶砖",defaultWeather:"petals",waterY:-3.2,palette:{name:"Rose Crystal Dusk",skyTop:"#382147",skyBottom:"#f2b8cf",topFace:"#fff5f8",rightFace:"#d989ab",leftFace:"#7a476e",accent:"#ffe099",water:"#4f2f5c",fog:"#c48aa8"},starts:{light:"c6-l-start",heavy:"c6-h-start"},memoryStar:{tileId:"c6-c-n",poem:"踏碎的并非退路，而是让我们学会勇敢往前的星屑。"},mechanisms:[{id:"c6-h-bridge",type:"elevator",triggerId:"ch6-hb",activeOffset:{x:0,y:2,z:0},latch:!0}],tiles:[{id:"c6-l-start",pos:{x:-2,y:1,z:0},kind:"solid"},{id:"c6-c-w",pos:{x:-1,y:1,z:0},kind:"crumbly"},{id:"c6-c-nw",pos:{x:-1,y:1,z:-1},kind:"crumbly"},{id:"c6-c-n",pos:{x:0,y:1,z:-1},kind:"crumbly",accent:!0},{id:"c6-lp",pos:{x:1,y:1,z:-1},kind:"lightPlate",triggerId:"ch6-hb",latch:!0},{id:"c6-c-e",pos:{x:1,y:1,z:0},kind:"crumbly"},{id:"c6-c-m",pos:{x:0,y:1,z:0},kind:"crumbly"},{id:"c6-c-sw",pos:{x:-1,y:1,z:1},kind:"crumbly"},{id:"c6-c-s",pos:{x:0,y:1,z:1},kind:"crumbly"},{id:"c6-c-se",pos:{x:1,y:1,z:1},kind:"crumbly"},{id:"c6-l-goal",pos:{x:2,y:1,z:1},kind:"goalLight"},{id:"c6-h-start",pos:{x:0,y:1,z:3},kind:"solid"},{id:"c6-bell",pos:{x:1,y:1,z:3},kind:"bell"},{id:"c6-h-bridge",pos:{x:2,y:-1,z:3},kind:"solid",mechanismId:"c6-h-bridge",accent:!0},{id:"c6-h-goal",pos:{x:3,y:1,z:3},kind:"goalHeavy"},{id:"c6-sup-ls",pos:{x:-2,y:0,z:0},kind:"decor",decorStyle:"pillar",height:5},{id:"c6-sup-lg",pos:{x:2,y:0,z:1},kind:"decor",decorStyle:"pillar",height:5},{id:"c6-sup-hs",pos:{x:0,y:0,z:3},kind:"decor",decorStyle:"pillar",height:5},{id:"c6-sup-bell",pos:{x:1,y:0,z:3},kind:"decor",decorStyle:"pillar",height:5},{id:"c6-sup-hg",pos:{x:3,y:0,z:3},kind:"decor",decorStyle:"pillar",height:5}]},mu={id:"ch7-bellcrow",chapterNumber:7,roman:"VII",actIndex:4,actTitle:"第四幕 · 钟鸣影鸦",title:"惊鸦 · 钟影回廊",subtitle:"以石躯驱鸦、以古钟安抚，再转视角 90° 登塔",storyOpening:"两只暗影渡鸦守在长廊与塔顶，只待温柔的钟声唤醒白羽。",storyClosing:"影鸦化作白鸽消散于暮雪，塔顶的星灯再次亮起。",hint:"让「磐」走过前桥驱散近鸦并敲响古钟，再压住机关助「曦」借视角 1 登顶",defaultWeather:"snow",waterY:-3.4,palette:{name:"Winter Bell Porcelain",skyTop:"#1c3152",skyBottom:"#c8e4f5",topFace:"#ffffff",rightFace:"#8dbce0",leftFace:"#486a94",accent:"#ffcf87",water:"#29486b",fog:"#98bdd9"},starts:{light:"c7-l-start",heavy:"c7-h-start"},crows:[{id:"crow-west",tileId:"c7-crow-west"},{id:"crow-east",tileId:"c7-crow-east",calmTriggerId:"bell-7"}],memoryStar:{tileId:"c7-star",poem:"原来它们并不是阻碍，只是忘记了回家的白鸽。"},mechanisms:[{id:"c7-e1",type:"elevator",triggerId:"bell-7",activeOffset:{x:0,y:2,z:0},latch:!0},{id:"c7-e2",type:"elevator",triggerId:"ch7-hp",activeOffset:{x:0,y:2,z:0},latch:!1}],tiles:[{id:"c7-l-start",pos:{x:-3,y:1,z:0},kind:"solid"},{id:"c7-h-start",pos:{x:-2,y:1,z:0},kind:"solid"},{id:"c7-crow-west",pos:{x:-1,y:1,z:0},kind:"solid"},{id:"c7-mid",pos:{x:0,y:1,z:0},kind:"solid",accent:!0},{id:"c7-h1",pos:{x:0,y:1,z:1},kind:"solid"},{id:"c7-bell",pos:{x:0,y:1,z:2},kind:"bell",triggerId:"bell-7",latch:!0},{id:"c7-hp",pos:{x:-1,y:1,z:2},kind:"heavyPlate",triggerId:"ch7-hp",latch:!1},{id:"c7-h-goal",pos:{x:-2,y:1,z:2},kind:"goalHeavy"},{id:"c7-e1",pos:{x:1,y:-1,z:0},kind:"solid",mechanismId:"c7-e1",accent:!0},{id:"c7-crow-east",pos:{x:2,y:1,z:0},kind:"solid"},{id:"c7-e2",pos:{x:2,y:-1,z:-1},kind:"solid",mechanismId:"c7-e2",accent:!0},{id:"c7-edge",pos:{x:2,y:1,z:-2},kind:"solid",accent:!0},{id:"c7-top0",pos:{x:-1,y:3,z:0},kind:"solid",accent:!0},{id:"c7-star",pos:{x:-1,y:3,z:-1},kind:"fragile"},{id:"c7-l-goal",pos:{x:-2,y:3,z:-1},kind:"goalLight"},{id:"c7-sup-hs",pos:{x:-3,y:0,z:0},kind:"decor",decorStyle:"pillar",height:5},{id:"c7-sup-bell",pos:{x:0,y:0,z:2},kind:"decor",decorStyle:"pillar",height:5},{id:"c7-sup-hg",pos:{x:-2,y:0,z:2},kind:"decor",decorStyle:"pillar",height:5},{id:"c7-sup-edge",pos:{x:2,y:0,z:-2},kind:"decor",decorStyle:"pillar",height:5},{id:"c7-sup-lg",pos:{x:-2,y:2,z:-1},kind:"decor",decorStyle:"pillar",height:7}]},gu={id:"ch8-dualview",chapterNumber:8,roman:"VIII",actIndex:4,actTitle:"第四幕 · 钟鸣影鸦",title:"镜界 · 双视双塔",subtitle:"翻折侧桥，两次切换视角完成空间折跃",storyOpening:"同一座双塔在两个角度下藏着两段截然不同的天梯。",storyClosing:"双门并映着星河，两人终于能从容仰望同一片黎明。",hint:"「曦」先借视角 0 登上中塔，再转至视角 3 跃上穹顶；「磐」翻折侧桥入光门",defaultWeather:"fireflies",waterY:-3.6,palette:{name:"Amethyst Observatory",skyTop:"#1c1b42",skyBottom:"#8f84c7",topFace:"#faf5ff",rightFace:"#a592db",leftFace:"#4e4280",accent:"#82f5ec",water:"#2a2654",fog:"#7f72b0"},starts:{light:"c8-l-start",heavy:"c8-h-start"},memoryStar:{tileId:"c8-star",poem:"转过两个角度之后，才知道原本断开的路一直都在等我们。"},mechanisms:[{id:"rotator-x",type:"rotator",pivot:{x:-2,y:0,z:-2},axis:"x",allowedSteps:[0,1,3],initialStep:0,handleOffset:{x:0,y:0,z:0}},{id:"c8-l-br",type:"elevator",triggerId:"ch8-hp",activeOffset:{x:0,y:2,z:0},latch:!0}],tiles:[{id:"c8-l-start",pos:{x:-3,y:0,z:-1},kind:"solid"},{id:"c8-l-edge",pos:{x:-2,y:0,z:-1},kind:"solid",accent:!0},{id:"c8-h-start",pos:{x:-3,y:0,z:-2},kind:"solid"},{id:"c8-rot-p",pos:{x:-2,y:0,z:-2},kind:"solid",mechanismId:"rotator-x",accent:!0},{id:"c8-arm",pos:{x:-2,y:1,z:-2},kind:"solid",mechanismId:"rotator-x",accent:!0},{id:"c8-hp",pos:{x:-2,y:0,z:-4},kind:"heavyPlate",triggerId:"ch8-hp",latch:!0},{id:"c8-p-in",pos:{x:-1,y:0,z:-4},kind:"portal",portalTargetId:"c8-p-out",portalColor:"#82f5ec"},{id:"c8-mid0",pos:{x:0,y:2,z:2},kind:"solid",accent:!0},{id:"c8-l-br",pos:{x:0,y:0,z:3},kind:"solid",mechanismId:"c8-l-br",accent:!0},{id:"c8-star",pos:{x:0,y:2,z:4},kind:"fragile"},{id:"c8-top0",pos:{x:3,y:4,z:0},kind:"solid",accent:!0},{id:"c8-l-goal",pos:{x:4,y:4,z:0},kind:"goalLight"},{id:"c8-p-out",pos:{x:3,y:2,z:3},kind:"portal",portalTargetId:"c8-p-in",portalColor:"#82f5ec"},{id:"c8-h-goal",pos:{x:4,y:2,z:3},kind:"goalHeavy"},{id:"c8-sup-ls",pos:{x:-3,y:-1,z:-1},kind:"decor",decorStyle:"pillar",height:4},{id:"c8-sup-hp",pos:{x:-2,y:-1,z:-4},kind:"decor",decorStyle:"pillar",height:4},{id:"c8-sup-mid",pos:{x:0,y:1,z:2},kind:"decor",decorStyle:"pillar",height:6},{id:"c8-sup-lg",pos:{x:4,y:3,z:0},kind:"decor",decorStyle:"pillar",height:8},{id:"c8-sup-pout",pos:{x:3,y:1,z:3},kind:"decor",decorStyle:"pillar",height:6},{id:"c8-sup-hg",pos:{x:4,y:1,z:3},kind:"decor",decorStyle:"pillar",height:6}]},vu={id:"ch9-mirrorsync",chapterNumber:9,roman:"IX",actIndex:5,actTitle:"第五幕 · 镜像共鸣",title:"影随 · 镜像圣殿",subtitle:"双向反向同步移动，巧借晶砖错位调齐步调",storyOpening:"双庭如镜相映，你向前一步，我便向反方向落子。",storyClosing:"错开的脚步终究在两座祭坛上同时落下。",hint:"镜像模式下移动一方，另一方会朝反方向同步走；巧用「磐」无法踏上的晶砖卡位错开步调",defaultWeather:"clear",waterY:-3.2,mirrorMode:"opposite",palette:{name:"Golden Mirror Courtyard",skyTop:"#1f2b4d",skyBottom:"#f0cb9a",topFace:"#fffaf2",rightFace:"#e3ad7d",leftFace:"#5a638f",accent:"#7ceef2",water:"#2b3a61",fog:"#c4a182"},starts:{light:"c9-l-start",heavy:"c9-h-start"},mechanisms:[],memoryStar:{tileId:"c9-l-sw",poem:"哪怕方向相反，只要心朝着同一座星坛，终会同步抵达。"},tiles:[{id:"c9-l-nw",pos:{x:-5,y:0,z:-1},kind:"solid"},{id:"c9-l-goal",pos:{x:-4,y:0,z:-1},kind:"goalLight"},{id:"c9-l-n",pos:{x:-3,y:0,z:-1},kind:"solid"},{id:"c9-l-ne",pos:{x:-2,y:0,z:-1},kind:"solid"},{id:"c9-l-w",pos:{x:-5,y:0,z:0},kind:"solid"},{id:"c9-l-cw",pos:{x:-4,y:0,z:0},kind:"solid"},{id:"c9-l-start",pos:{x:-3,y:0,z:0},kind:"solid",accent:!0},{id:"c9-l-e",pos:{x:-2,y:0,z:0},kind:"solid"},{id:"c9-l-sw",pos:{x:-5,y:0,z:1},kind:"solid",accent:!0},{id:"c9-l-scw",pos:{x:-4,y:0,z:1},kind:"solid"},{id:"c9-l-s",pos:{x:-3,y:0,z:1},kind:"solid"},{id:"c9-l-se",pos:{x:-2,y:0,z:1},kind:"solid"},{id:"c9-h-nw",pos:{x:2,y:0,z:-1},kind:"solid"},{id:"c9-h-n",pos:{x:3,y:0,z:-1},kind:"solid"},{id:"c9-h-ne",pos:{x:4,y:0,z:-1},kind:"solid"},{id:"c9-h-w",pos:{x:2,y:0,z:0},kind:"solid"},{id:"c9-h-start",pos:{x:3,y:0,z:0},kind:"solid",accent:!0},{id:"c9-h-block",pos:{x:4,y:0,z:0},kind:"fragile",accent:!0},{id:"c9-h-goal",pos:{x:2,y:0,z:1},kind:"goalHeavy"},{id:"c9-h-s",pos:{x:3,y:0,z:1},kind:"solid"},{id:"c9-h-se",pos:{x:4,y:0,z:1},kind:"solid"},{id:"c9-sup-l1",pos:{x:-5,y:-1,z:-1},kind:"decor",decorStyle:"pillar",height:4},{id:"c9-sup-l2",pos:{x:-3,y:-1,z:1},kind:"decor",decorStyle:"pillar",height:4},{id:"c9-sup-h1",pos:{x:2,y:-1,z:1},kind:"decor",decorStyle:"pillar",height:4},{id:"c9-sup-h2",pos:{x:4,y:-1,z:-1},kind:"decor",decorStyle:"pillar",height:4}]},yu={id:"ch10-grandfinale",chapterNumber:10,roman:"X",actIndex:5,actTitle:"第五幕 · 镜像共鸣",title:"永昼 · 归光穹顶",subtitle:"碎晶、古钟、影鸦、涨潮、浮舟与错位借肩的终章",storyOpening:"群星低垂，十座神殿的回声在此汇流成永恒的温柔白昼。",storyClosing:"钟声与星光永不熄灭。谢谢你，陪曦与磐走完这段归光之旅。",hint:"低潮入光门登高台，鸣钟驱鸦并涨潮驾舟；「曦」抵东峰后退潮露出下崖，再转视角 2 借肩登顶",defaultWeather:"fireflies",waterY:-.6,tide:{lowY:0,highY:2,initialHigh:!1},palette:{name:"Celestial Rose Gold",skyTop:"#16183d",skyBottom:"#9b78b8",topFace:"#fff7fb",rightFace:"#d49cc4",leftFace:"#564c8c",accent:"#ffe28a",water:"#1e224f",fog:"#7f69a3"},starts:{light:"c10-l-start",heavy:"c10-h-start"},crows:[{id:"crow-dock",tileId:"c10-crow-dock"},{id:"crow-east",tileId:"c10-crow-east",calmTriggerId:"bell-10"}],memoryStar:{tileId:"c10-star",poem:"原来最远的星辰，从一开始就住在彼此并肩的呼吸里。"},mechanisms:[{id:"boat-finale",type:"slider",axis:"x",minStep:0,maxStep:3,initialStep:0,handleTileId:"c10-boat",style:"boat",floatsWithTide:!0}],tiles:[{id:"c10-h-start",pos:{x:-4,y:0,z:1},kind:"solid"},{id:"c10-crow-dock",pos:{x:-3,y:0,z:1},kind:"solid"},{id:"c10-l-start",pos:{x:-4,y:0,z:2},kind:"solid"},{id:"c10-crumbly-1",pos:{x:-3,y:0,z:2},kind:"crumbly"},{id:"c10-crumbly-2",pos:{x:-2,y:0,z:2},kind:"crumbly"},{id:"c10-p-in",pos:{x:-2,y:0,z:1},kind:"portal",portalTargetId:"c10-p-out",portalColor:"#ffe082"},{id:"c10-boat",pos:{x:-1,y:0,z:0},kind:"solid",mechanismId:"boat-finale",accent:!0},{id:"c10-p-out",pos:{x:-2,y:2,z:0},kind:"portal",portalTargetId:"c10-p-in",portalColor:"#ffe082"},{id:"c10-w-hi",pos:{x:-2,y:2,z:-1},kind:"solid"},{id:"c10-bell",pos:{x:-2,y:2,z:-2},kind:"bell",triggerId:"bell-10",latch:!0},{id:"c10-w2",pos:{x:-1,y:2,z:-2},kind:"solid"},{id:"c10-tide",pos:{x:-1,y:2,z:-3},kind:"tideSwitch",accent:!0},{id:"c10-h-stand",pos:{x:0,y:2,z:-2},kind:"solid",accent:!0},{id:"c10-h-goal",pos:{x:0,y:2,z:-1},kind:"goalHeavy"},{id:"c10-e-dock",pos:{x:3,y:2,z:0},kind:"solid",accent:!0},{id:"c10-crow-east",pos:{x:3,y:2,z:1},kind:"solid"},{id:"c10-star",pos:{x:4,y:2,z:1},kind:"fragile"},{id:"c10-p2-in",pos:{x:3,y:2,z:-1},kind:"portal",portalTargetId:"c10-p2-out",portalColor:"#7ff0f5"},{id:"c10-p2-out",pos:{x:2,y:1,z:3},kind:"portal",portalTargetId:"c10-p2-in",portalColor:"#7ff0f5"},{id:"c10-c1",pos:{x:2,y:1,z:2},kind:"solid"},{id:"c10-l-cliff",pos:{x:2,y:1,z:1},kind:"solid",accent:!0},{id:"c10-l-goal",pos:{x:0,y:3,z:-3},kind:"goalLight"},{id:"c10-sup-hs",pos:{x:-4,y:-1,z:1},kind:"decor",decorStyle:"pillar",height:2},{id:"c10-sup-bell",pos:{x:-2,y:1,z:-2},kind:"decor",decorStyle:"pillar",height:4},{id:"c10-sup-p2out",pos:{x:2,y:0,z:3},kind:"decor",decorStyle:"pillar",height:3},{id:"c10-sup-lg",pos:{x:0,y:2,z:-3},kind:"decor",decorStyle:"pillar",height:5}]},Nt=[cu,hu,du,uu,fu,pu,mu,gu,vu,yu],_u=[{index:1,title:"第一幕 · 虚实初逢",short:"一",firstIdx:0},{index:2,title:"第二幕 · 立体翻折",short:"二",firstIdx:2},{index:3,title:"第三幕 · 潮汐星港",short:"三",firstIdx:4},{index:4,title:"第四幕 · 钟鸣影鸦",short:"四",firstIdx:6},{index:5,title:"第五幕 · 镜像共鸣",short:"五",firstIdx:8}];class xu{constructor(){Z(this,"enabled",!0)}isEnabled(){return this.enabled}setEnabled(e){this.enabled=e}toggle(){return this.enabled=!this.enabled,this.enabled&&this.tick(),this.enabled}pulse(e){if(this.enabled&&typeof navigator<"u"&&typeof navigator.vibrate=="function")try{navigator.vibrate(e)}catch{}}tick(){this.pulse(10)}heavy(){this.pulse(18)}illusion(){this.pulse([12,30,18])}bell(){this.pulse([28,40,18])}collect(){this.pulse([14,24,20])}win(){this.pulse([20,40,20,40,36])}}function Jn(s){return`${s.x},${s.y},${s.z}`}function wi(s,e){return{x:s.x+e.x,y:s.y+e.y,z:s.z+e.z}}function Ih(s,e){return{x:s.x-e.x,y:s.y-e.y,z:s.z-e.z}}function oa(s,e){return{x:s.x*e,y:s.y*e,z:s.z*e}}function Ph(s=0){const e=so(s);return e===1?{x:-1,y:1,z:1}:e===2?{x:-1,y:1,z:-1}:e===3?{x:1,y:1,z:-1}:{x:1,y:1,z:1}}function Mu(s,e=0){const t=so(e);return t===1?{sx:-s.x-s.z,sy:2*s.y+s.x-s.z}:t===2?{sx:-s.x+s.z,sy:2*s.y+s.x+s.z}:t===3?{sx:s.x+s.z,sy:2*s.y-s.x+s.z}:{sx:s.x-s.z,sy:2*s.y-s.x-s.z}}function so(s){return(Math.round(s)%4+4)%4}function Lh(s,e,t){const n=so(t);let{x:i,y:r,z:o}=s;for(let a=0;a<n;a++)if(e==="y"){const l=o,c=-i;i=l,o=c}else if(e==="x"){const l=-o,c=r;r=l,o=c}else{const l=-r,c=i;i=l,r=c}return{x:i,y:r,z:o}}function Fs(s){return s==="x"?{x:1,y:0,z:0}:s==="y"?{x:0,y:1,z:0}:{x:0,y:0,z:1}}function vo(s,e,t=0){const n=Ph(t),i=e.y-s.y;return i<=0?null:e.x-s.x-n.x===i*n.x&&e.z-s.z===i*n.z?{k:i,dir:n.x>0?"x+":"x-",ray:n}:e.x-s.x===i*n.x&&e.z-s.z-n.z===i*n.z?{k:i,dir:n.z>0?"z+":"z-",ray:n}:null}function Li(s){switch(s){case"x+":return"x-";case"x-":return"x+";case"z+":return"z-";case"z-":return"z+"}}function Vl(s){switch(s){case"x+":return{x:1,y:0,z:0};case"x-":return{x:-1,y:0,z:0};case"z+":return{x:0,y:0,z:1};case"z-":return{x:0,y:0,z:-1}}}const Vt="__heavy_head__";function Gl(s){var r;const e={};for(const o of s.mechanisms)o.type==="rotator"||o.type==="slider"?e[o.id]=o.initialStep:e[o.id]=0;const t={};s.starts.light&&(t.light={tileId:s.starts.light,onHeavyHead:!1}),s.starts.heavy&&(t.heavy={tileId:s.starts.heavy,onHeavyHead:!1});const n=s.starts.light?"light":"heavy",i={level:s,viewStep:0,mechSteps:e,latchedTriggers:{},dispersedCrows:{},starCollected:!1,tideHigh:!!((r=s.tide)!=null&&r.initialHigh),brokenTiles:{},agents:t,activeAgent:n};return Dh(i),i}function wu(s){return s.level.tide?s.tideHigh?s.level.tide.highY:s.level.tide.lowY:null}function ll(s,e){const t=wu(s);return t===null?!1:e.y<t}function cl(s){if(!s.level.tide)return!1;const e=s.tideHigh?s.level.tide.lowY:s.level.tide.highY,t=Fn(s);for(const n of["light","heavy"]){const i=s.agents[n];if(!i||i.onHeavyHead)continue;const r=t.get(i.tileId);if(!r)continue;const o=r.spec.mechanismId?Zs(s.level,r.spec.mechanismId):void 0;if(!((o==null?void 0:o.type)==="slider"&&o.floatsWithTide)&&r.worldPos.y<e)return!1}return!0}function Su(s){if(!cl(s))return{changed:!1,tideHigh:s.tideHigh,newlyAlignedIllusions:[]};const e=Hn(s,"light"),t=new Set(e.edges.filter(o=>o.kind==="illusion").map(bi));s.tideHigh=!s.tideHigh;const n=Hn(s,"light"),i=new Set,r=[];for(const o of n.edges){if(o.kind!=="illusion")continue;const a=bi(o);!t.has(a)&&!i.has(a)&&(i.add(a),(o.illusionK??0)>0&&r.push(o))}return{changed:!0,tideHigh:s.tideHigh,newlyAlignedIllusions:r}}function Zs(s,e){return s.mechanisms.find(t=>t.id===e)}function mn(s,e){return s.tiles.find(t=>t.id===e)}function Gs(s){const e=new Set(Object.keys(s.latchedTriggers).filter(i=>s.latchedTriggers[i])),t=s.agents.heavy;if(t){const i=mn(s.level,t.tileId);i&&(i.kind==="heavyPlate"||i.kind==="bell")&&i.triggerId&&e.add(i.triggerId)}const n=s.agents.light;if(n&&!n.onHeavyHead){const i=mn(s.level,n.tileId);i&&i.kind==="lightPlate"&&i.triggerId&&e.add(i.triggerId)}return e}function Dh(s){const e=[],t=s.agents.heavy;if(t){const i=mn(s.level,t.tileId);i&&i.triggerId&&(i.kind==="heavyPlate"&&i.latch===!0||i.kind==="bell")&&(s.latchedTriggers[i.triggerId]||(s.latchedTriggers[i.triggerId]=!0,e.push(i.triggerId)))}const n=s.agents.light;if(n&&!n.onHeavyHead){const i=mn(s.level,n.tileId);i&&i.triggerId&&(i.kind==="lightPlate"&&i.latch!==!1||i.kind==="bell")&&(s.latchedTriggers[i.triggerId]||(s.latchedTriggers[i.triggerId]=!0,e.push(i.triggerId)))}return e}function Fn(s){const e=Gs(s),t=new Map;for(const n of s.level.tiles){let i={...n.pos};if(n.mechanismId){const r=Zs(s.level,n.mechanismId);if(r){if(r.type==="rotator"){const o=s.mechSteps[r.id]??r.initialStep,a=Ih(n.pos,r.pivot),l=Lh(a,r.axis,o);i=wi(r.pivot,l)}else if(r.type==="slider"){const o=s.mechSteps[r.id]??r.initialStep,a=oa(Fs(r.axis),o);i=wi(n.pos,a),r.floatsWithTide&&s.level.tide&&s.tideHigh&&(i={x:i.x,y:i.y+(s.level.tide.highY-s.level.tide.lowY),z:i.z})}else if(r.type==="elevator"){const o=e.has(r.triggerId);(r.invertTrigger?!o:o)&&(i=wi(n.pos,r.activeOffset))}}}t.set(n.id,{spec:n,worldPos:i})}return t}function Os(s,e){return!(s.dispersedCrows[e.id]||e.calmTriggerId&&Gs(s).has(e.calmTriggerId))}function Nh(s,e){return e==="decor"?!1:e==="fragile"||e==="lowArch"?s==="light":!0}function Uh(s,e){const t=s.agents[e];return t?e==="light"&&t.onHeavyHead?Vt:t.tileId:null}function Wl(s,e){var i;const t=s.agents[e];if(!t)return null;const n=Fn(s);if(e==="light"&&t.onHeavyHead){const r=s.agents.heavy;if(!r)return null;const o=n.get(r.tileId);return o?{x:o.worldPos.x,y:o.worldPos.y+1,z:o.worldPos.z}:null}return((i=n.get(t.tileId))==null?void 0:i.worldPos)??null}function jt(s,e,t){e.push(t);let n=s.get(t.from);n||(n=[],s.set(t.from,n)),n.push(t)}function Hn(s,e){var v;const t=Fn(s),n=new Set,i=new Map;for(const m of t.values())n.add(Jn(m.worldPos));const r=e==="light"?"heavy":"light",o=s.agents[r],a=o&&!o.onHeavyHead?o.tileId:void 0,l=new Set;if(e==="light"&&s.level.crows)for(const m of s.level.crows)Os(s,m)&&l.add(m.tileId);const c=new Map,h=[],d=new Map,u=s.agents[e],f=u&&!u.onHeavyHead?u.tileId:void 0;for(const m of t.values()){const{spec:p,worldPos:x}=m;if(!Nh(e,p.kind)||l.has(p.id)||s.brokenTiles[p.id]&&p.id!==f||ll(s,x)&&p.id!==f)continue;const y=Jn({x:x.x,y:x.y+1,z:x.z});if(n.has(y)||p.id===a)continue;const _={id:p.id,pos:x,tileId:p.id,kind:p.kind};c.set(_.id,_),i.set(Jn(x),p.id)}const g=Array.from(c.values());for(let m=0;m<g.length;m++){const p=g[m];for(let x=m+1;x<g.length;x++){const y=g[x];if(p.pos.y!==y.pos.y)continue;const _=y.pos.x-p.pos.x,E=y.pos.z-p.pos.z;if(Math.abs(_)+Math.abs(E)!==1)continue;const T=_===1?"x+":_===-1?"x-":E===1?"z+":"z-";jt(d,h,{from:p.id,to:y.id,kind:"normal",direction:T}),jt(d,h,{from:y.id,to:p.id,kind:"normal",direction:Li(T)})}}for(const m of g){if(!m.tileId)continue;const p=(v=t.get(m.tileId))==null?void 0:v.spec;!p||p.kind!=="portal"||!p.portalTargetId||c.has(p.portalTargetId)&&jt(d,h,{from:m.id,to:p.portalTargetId,kind:"portal"})}if(e==="light")for(let m=0;m<g.length;m++){const p=g[m];for(let x=0;x<g.length;x++){if(m===x)continue;const y=g[x],_=vo(p.pos,y.pos,s.viewStep);_&&(jt(d,h,{from:p.id,to:y.id,kind:"illusion",illusionK:_.k,illusionRay:_.ray,direction:_.dir}),jt(d,h,{from:y.id,to:p.id,kind:"illusion",illusionK:-_.k,illusionRay:_.ray,direction:Li(_.dir)}))}}if(e==="light"&&s.agents.heavy){const m=t.get(s.agents.heavy.tileId);if(m){const p=m.worldPos,x={x:p.x,y:p.y+1,z:p.z};if(!n.has(Jn(x))){const y={id:Vt,pos:x,isHeavyHead:!0,kind:"solid"};c.set(y.id,y);const _=[{dx:1,dz:0,dir:"x+"},{dx:-1,dz:0,dir:"x-"},{dx:0,dz:1,dir:"z+"},{dx:0,dz:-1,dir:"z-"}];for(const E of _){const T=i.get(Jn({x:p.x+E.dx,y:p.y,z:p.z+E.dz}));T&&(jt(d,h,{from:T,to:Vt,kind:"hop",direction:Li(E.dir)}),jt(d,h,{from:Vt,to:T,kind:"hop",direction:E.dir}));const A=i.get(Jn({x:p.x+E.dx,y:p.y+1,z:p.z+E.dz}));A&&(jt(d,h,{from:A,to:Vt,kind:"normal",direction:Li(E.dir)}),jt(d,h,{from:Vt,to:A,kind:"normal",direction:E.dir}))}for(const E of g){const T=vo(E.pos,x,s.viewStep);T&&(jt(d,h,{from:E.id,to:Vt,kind:"illusion",illusionK:T.k,illusionRay:T.ray,direction:T.dir}),jt(d,h,{from:Vt,to:E.id,kind:"illusion",illusionK:-T.k,illusionRay:T.ray,direction:Li(T.dir)}));const A=vo(x,E.pos,s.viewStep);A&&(jt(d,h,{from:Vt,to:E.id,kind:"illusion",illusionK:A.k,illusionRay:A.ray,direction:A.dir}),jt(d,h,{from:E.id,to:Vt,kind:"illusion",illusionK:-A.k,illusionRay:A.ray,direction:Li(A.dir)}))}}}}return{nodes:c,edges:h,adjacency:d}}function sr(s,e,t){const n=Uh(s,e);if(!n||n===t)return null;const i=Hn(s,e);if(!i.nodes.has(n)||!i.nodes.has(t))return null;const r=new Map,o=new Map,a=new Set;for(r.set(n,0);;){let u=null,f=1/0;for(const[v,m]of r.entries())a.has(v)||m<f&&(f=m,u=v);if(u===null||u===t)break;a.add(u);const g=i.adjacency.get(u)??[];for(const v of g){if(a.has(v.to))continue;const m=v.kind==="normal"?1:v.kind==="illusion"?1.02:v.kind==="portal"?1.04:1.05,p=f+m;p<(r.get(v.to)??1/0)&&(r.set(v.to,p),o.set(v.to,v))}}if(!o.has(t))return null;const l=[];let c=t;for(;c!==n;){const u=o.get(c);if(!u)return null;l.push(u),c=u.from}l.reverse();const h=[],d=i.nodes.get(n);h.push(d);for(const u of l){const f=i.nodes.get(u.to);f&&h.push(f)}return{nodes:h,edges:l}}function Xl(s,e){var t;return!(!s.agents[e]||e==="heavy"&&((t=s.agents.light)!=null&&t.onHeavyHead))}function Fh(s,e){var r,o,a;const t=Zs(s.level,e);if(!t)return{ok:!1,reason:"missing"};if(t.type==="elevator")return{ok:!1,reason:"switch-driven"};const n=s.agents.heavy&&((r=mn(s.level,s.agents.heavy.tileId))==null?void 0:r.mechanismId)===e,i=s.agents.light&&!s.agents.light.onHeavyHead&&((o=mn(s.level,s.agents.light.tileId))==null?void 0:o.mechanismId)===e;return n&&((a=s.agents.light)!=null&&a.onHeavyHead)?{ok:!1,reason:"stacked"}:t.type==="rotator"&&(t.axis==="x"||t.axis==="z")&&(n||i)?{ok:!1,reason:"occupied"}:{ok:!0}}function bi(s){const[e,t]=s.from<s.to?[s.from,s.to]:[s.to,s.from];return`${e}<->${t}`}function Yl(s,e,t){const n=Zs(s.level,e);if(!n||n.type==="elevator")return{changed:!1,newlyAlignedIllusions:[]};if(!Fh(s,e).ok)return{changed:!1,newlyAlignedIllusions:[]};let r=t;if(n.type==="rotator"){const u=(Math.round(t)%4+4)%4;if(!n.allowedSteps.includes(u))return{changed:!1,newlyAlignedIllusions:[]};r=u}else n.type==="slider"&&(r=Math.max(n.minStep,Math.min(n.maxStep,Math.round(t))));if((s.mechSteps[e]??n.initialStep)===r)return{changed:!1,newlyAlignedIllusions:[]};const a=Hn(s,"light"),l=new Set(a.edges.filter(u=>u.kind==="illusion").map(bi));s.mechSteps[e]=r;const c=Hn(s,"light"),h=new Set,d=[];for(const u of c.edges){if(u.kind!=="illusion")continue;const f=bi(u);!l.has(f)&&!h.has(f)&&(h.add(f),(u.illusionK??0)>0&&d.push(u))}return{changed:!0,newlyAlignedIllusions:d}}function ql(s,e){const t=so(e);if(s.viewStep===t)return{changed:!1,newlyAlignedIllusions:[]};const n=Hn(s,"light"),i=new Set(n.edges.filter(l=>l.kind==="illusion").map(bi));s.viewStep=t;const r=Hn(s,"light"),o=new Set,a=[];for(const l of r.edges){if(l.kind!=="illusion")continue;const c=bi(l);!i.has(c)&&!o.has(c)&&(o.add(c),(l.illusionK??0)>0&&a.push(l))}return{changed:!0,newlyAlignedIllusions:a}}function bu(s){if(!s.agents.light)return[];const e=Hn(s,"light"),t=new Set,n=[];for(const i of e.edges){if(i.kind!=="illusion"||(i.illusionK??0)<=0)continue;const r=bi(i);t.has(r)||(t.add(r),n.push(i))}return n}function Oh(s,e,t,n){if(!s.level.mirrorMode)return;const i=n.x-t.x,r=n.z-t.z;if(n.y-t.y!==0||Math.abs(i)+Math.abs(r)!==1)return;const a=e==="light"?"heavy":"light",l=s.agents[a];if(!l||l.onHeavyHead)return;const c=Fn(s),h=c.get(l.tileId);if(!h)return;const d=s.level.mirrorMode==="opposite"?-i:i,u=s.level.mirrorMode==="opposite"?-r:r,f={x:h.worldPos.x+d,y:h.worldPos.y,z:h.worldPos.z+u},g=new Set;for(const x of c.values())g.add(Jn(x.worldPos));const v=g.has(Jn({x:f.x,y:f.y+1,z:f.z})),m=new Set;if(a==="light"&&s.level.crows)for(const x of s.level.crows)Os(s,x)&&m.add(x.tileId);let p;if(!v){for(const x of c.values())if(x.worldPos.x===f.x&&x.worldPos.y===f.y&&x.worldPos.z===f.z&&Nh(a,x.spec.kind)&&!s.brokenTiles[x.spec.id]&&!ll(s,x.worldPos)&&!m.has(x.spec.id)&&!(x.worldPos.x===n.x&&x.worldPos.y===n.y&&x.worldPos.z===n.z)){p=x;break}}return{agent:a,fromPos:{...h.worldPos},toPos:f,destTileId:p==null?void 0:p.spec.id,blocked:!p}}function Tu(s,e,t){const n=s.agents[e];if(!n)return{moved:!1,newlyActivatedTriggers:[],calmedCrowIds:[],collectedStar:!1,complete:!1};const i=Gs(s),r=new Set((s.level.crows??[]).filter(x=>Os(s,x)).map(x=>x.id)),o=n.onHeavyHead?null:n.tileId,a=Wl(s,e);t===Vt&&e==="light"&&s.agents.heavy?(n.onHeavyHead=!0,n.tileId=s.agents.heavy.tileId):(n.onHeavyHead=!1,n.tileId=t);let l;if(o&&o!==t){const x=mn(s.level,o);(x==null?void 0:x.kind)==="crumbly"&&!s.brokenTiles[o]&&(s.brokenTiles[o]=!0,l=o)}let c,h=!1;if(t!==Vt){const x=mn(s.level,t);if((x==null?void 0:x.kind)==="bell"&&(Object.keys(s.brokenTiles).some(_=>s.brokenTiles[_])&&(s.brokenTiles={},h=!0,c=x.id),x.triggerId&&!s.latchedTriggers[x.triggerId]&&(c=x.id)),e==="heavy"&&s.level.crows)for(const y of s.level.crows)y.tileId===t&&Os(s,y)&&(s.dispersedCrows[y.id]=!0)}let d=!1;if(t!==Vt&&o!==t){const x=mn(s.level,t);(x==null?void 0:x.kind)==="tideSwitch"&&cl(s)&&(s.tideHigh=!s.tideHigh,d=!0)}let u,f=!1;if(s.level.mirrorMode&&a&&t!==Vt){const x=Wl(s,e);if(x){const y=Oh(s,e,a,x);y&&(u={agent:y.agent,fromPos:y.fromPos,toPos:y.toPos,blocked:y.blocked},!y.blocked&&y.destTileId&&s.agents[y.agent]&&(s.agents[y.agent].tileId=y.destTileId,s.level.memoryStar&&!s.starCollected&&y.destTileId===s.level.memoryStar.tileId&&(s.starCollected=!0,f=!0)))}}Dh(s);const g=Gs(s),v=[];for(const x of g)i.has(x)||v.push(x);const m=[];for(const x of s.level.crows??[])r.has(x.id)&&!Os(s,x)&&m.push(x.id);let p=f;return s.level.memoryStar&&!s.starCollected&&t===s.level.memoryStar.tileId&&(s.starCollected=!0,p=!0),{moved:!0,newlyActivatedTriggers:v,rangBellTileId:c,calmedCrowIds:m,collectedStar:p,complete:Bh(s),toggledTide:d||void 0,shatteredTileId:l,restoredCrystals:h||void 0,mirrorMove:u}}function Bh(s){const e=s.level.tiles.filter(n=>n.kind==="goalLight"),t=s.level.tiles.filter(n=>n.kind==="goalHeavy");if(e.length>0){const n=s.agents.light;if(!n||n.onHeavyHead||!e.some(i=>i.id===n.tileId))return!1}if(t.length>0){const n=s.agents.heavy;if(!n||!t.some(i=>i.id===n.tileId))return!1}return e.length>0||t.length>0}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const hl="172",Eu=0,Kl=1,Au=2,kh=1,zh=2,Nn=3,Vn=0,qt=1,Ge=2,si=0,es=1,jl=2,$l=3,Zl=4,Ru=5,xi=100,Cu=101,Iu=102,Pu=103,Lu=104,Du=200,Nu=201,Uu=202,Fu=203,aa=204,la=205,Ou=206,Bu=207,ku=208,zu=209,Hu=210,Vu=211,Gu=212,Wu=213,Xu=214,ca=0,ha=1,da=2,os=3,ua=4,fa=5,Si=6,pa=7,Hh=0,Yu=1,qu=2,ri=0,Ku=1,ju=2,$u=3,Zu=4,Ju=5,Qu=6,ef=7,Jl="attached",tf="detached",Vh=300,as=301,ls=302,ma=303,ga=304,ro=306,cs=1e3,ti=1001,qr=1002,Gt=1003,Gh=1004,Ns=1005,Qt=1006,zr=1007,On=1008,Gn=1009,Wh=1010,Xh=1011,Ws=1012,dl=1013,Ti=1014,pn=1015,Js=1016,ul=1017,fl=1018,hs=1020,Yh=35902,qh=1021,Kh=1022,on=1023,jh=1024,$h=1025,ts=1026,ds=1027,pl=1028,ml=1029,Zh=1030,gl=1031,vl=1033,Hr=33776,Vr=33777,Gr=33778,Wr=33779,va=35840,ya=35841,_a=35842,xa=35843,Ma=36196,wa=37492,Sa=37496,ba=37808,Ta=37809,Ea=37810,Aa=37811,Ra=37812,Ca=37813,Ia=37814,Pa=37815,La=37816,Da=37817,Na=37818,Ua=37819,Fa=37820,Oa=37821,Xr=36492,Ba=36494,ka=36495,Jh=36283,za=36284,Ha=36285,Va=36286,nf=2200,Ga=2201,sf=2202,Xs=2300,Ys=2301,yo=2302,$i=2400,Zi=2401,Kr=2402,yl=2500,rf=2501,of=0,Qh=1,Wa=2,af=3200,lf=3201,ed=0,cf=1,ei="",It="srgb",Wt="srgb-linear",jr="linear",mt="srgb",Di=7680,Ql=519,hf=512,df=513,uf=514,td=515,ff=516,pf=517,mf=518,gf=519,Xa=35044,ec="300 es",Bn=2e3,$r=2001;class Ci{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const i=this._listeners[e];if(i!==void 0){const r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}}const Ot=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let tc=1234567;const ns=Math.PI/180,us=180/Math.PI;function an(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ot[s&255]+Ot[s>>8&255]+Ot[s>>16&255]+Ot[s>>24&255]+"-"+Ot[e&255]+Ot[e>>8&255]+"-"+Ot[e>>16&15|64]+Ot[e>>24&255]+"-"+Ot[t&63|128]+Ot[t>>8&255]+"-"+Ot[t>>16&255]+Ot[t>>24&255]+Ot[n&255]+Ot[n>>8&255]+Ot[n>>16&255]+Ot[n>>24&255]).toLowerCase()}function Ze(s,e,t){return Math.max(e,Math.min(t,s))}function _l(s,e){return(s%e+e)%e}function vf(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function yf(s,e,t){return s!==e?(t-s)/(e-s):0}function Bs(s,e,t){return(1-t)*s+t*e}function _f(s,e,t,n){return Bs(s,e,1-Math.exp(-t*n))}function xf(s,e=1){return e-Math.abs(_l(s,e*2)-e)}function Mf(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function wf(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function Sf(s,e){return s+Math.floor(Math.random()*(e-s+1))}function bf(s,e){return s+Math.random()*(e-s)}function Tf(s){return s*(.5-Math.random())}function Ef(s){s!==void 0&&(tc=s);let e=tc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Af(s){return s*ns}function Rf(s){return s*us}function Cf(s){return(s&s-1)===0&&s!==0}function If(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Pf(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Lf(s,e,t,n,i){const r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),d=r((e-n)/2),u=o((e-n)/2),f=r((n-e)/2),g=o((n-e)/2);switch(i){case"XYX":s.set(a*h,l*d,l*u,a*c);break;case"YZY":s.set(l*u,a*h,l*d,a*c);break;case"ZXZ":s.set(l*d,l*u,a*h,a*c);break;case"XZX":s.set(a*h,l*g,l*f,a*c);break;case"YXY":s.set(l*f,a*h,l*g,a*c);break;case"ZYZ":s.set(l*g,l*f,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function fn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function ft(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const Df={DEG2RAD:ns,RAD2DEG:us,generateUUID:an,clamp:Ze,euclideanModulo:_l,mapLinear:vf,inverseLerp:yf,lerp:Bs,damp:_f,pingpong:xf,smoothstep:Mf,smootherstep:wf,randInt:Sf,randFloat:bf,randFloatSpread:Tf,seededRandom:Ef,degToRad:Af,radToDeg:Rf,isPowerOfTwo:Cf,ceilPowerOfTwo:If,floorPowerOfTwo:Pf,setQuaternionFromProperEuler:Lf,normalize:ft,denormalize:fn};class ue{constructor(e=0,t=0){ue.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ye{constructor(e,t,n,i,r,o,a,l,c){Ye.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c)}set(e,t,n,i,r,o,a,l,c){const h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],g=n[8],v=i[0],m=i[3],p=i[6],x=i[1],y=i[4],_=i[7],E=i[2],T=i[5],A=i[8];return r[0]=o*v+a*x+l*E,r[3]=o*m+a*y+l*T,r[6]=o*p+a*_+l*A,r[1]=c*v+h*x+d*E,r[4]=c*m+h*y+d*T,r[7]=c*p+h*_+d*A,r[2]=u*v+f*x+g*E,r[5]=u*m+f*y+g*T,r[8]=u*p+f*_+g*A,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+i*r*c-i*o*l}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],d=h*o-a*c,u=a*l-h*r,f=c*r-o*l,g=t*d+n*u+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return e[0]=d*v,e[1]=(i*c-h*n)*v,e[2]=(a*n-i*o)*v,e[3]=u*v,e[4]=(h*t-i*l)*v,e[5]=(i*r-a*t)*v,e[6]=f*v,e[7]=(n*l-c*t)*v,e[8]=(o*t-n*r)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-i*c,i*l,-i*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(_o.makeScale(e,t)),this}rotate(e){return this.premultiply(_o.makeRotation(-e)),this}translate(e,t){return this.premultiply(_o.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const _o=new Ye;function nd(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function qs(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Nf(){const s=qs("canvas");return s.style.display="block",s}const nc={};function ji(s){s in nc||(nc[s]=!0,console.warn(s))}function Uf(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Ff(s){const e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Of(s){const e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const ic=new Ye().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),sc=new Ye().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Bf(){const s={enabled:!0,workingColorSpace:Wt,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===mt&&(i.r=kn(i.r),i.g=kn(i.g),i.b=kn(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===mt&&(i.r=is(i.r),i.g=is(i.g),i.b=is(i.b))),i},fromWorkingColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},toWorkingColorSpace:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ei?jr:this.spaces[i].transfer},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Wt]:{primaries:e,whitePoint:n,transfer:jr,toXYZ:ic,fromXYZ:sc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:It},outputColorSpaceConfig:{drawingBufferColorSpace:It}},[It]:{primaries:e,whitePoint:n,transfer:mt,toXYZ:ic,fromXYZ:sc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:It}}}),s}const nt=Bf();function kn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function is(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let Ni;class kf{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Ni===void 0&&(Ni=qs("canvas")),Ni.width=e.width,Ni.height=e.height;const n=Ni.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Ni}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=qs("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=kn(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(kn(t[n]/255)*255):t[n]=kn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let zf=0;class id{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:zf++}),this.uuid=an(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(xo(i[o].image)):r.push(xo(i[o]))}else r=xo(i);n.url=r}return t||(e.images[this.uuid]=n),n}}function xo(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?kf.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Hf=0;class Pt extends Ci{constructor(e=Pt.DEFAULT_IMAGE,t=Pt.DEFAULT_MAPPING,n=ti,i=ti,r=Qt,o=On,a=on,l=Gn,c=Pt.DEFAULT_ANISOTROPY,h=ei){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Hf++}),this.uuid=an(),this.name="",this.source=new id(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ue(0,0),this.repeat=new ue(1,1),this.center=new ue(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ye,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Vh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case cs:e.x=e.x-Math.floor(e.x);break;case ti:e.x=e.x<0?0:1;break;case qr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case cs:e.y=e.y-Math.floor(e.y);break;case ti:e.y=e.y<0?0:1;break;case qr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Pt.DEFAULT_IMAGE=null;Pt.DEFAULT_MAPPING=Vh;Pt.DEFAULT_ANISOTROPY=1;class ot{constructor(e=0,t=0,n=0,i=1){ot.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r;const l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],g=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const y=(c+1)/2,_=(f+1)/2,E=(p+1)/2,T=(h+u)/4,A=(d+v)/4,P=(g+m)/4;return y>_&&y>E?y<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(y),i=T/n,r=A/n):_>E?_<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(_),n=T/i,r=P/i):E<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(E),n=A/r,i=P/r),this.set(n,i,r,t),this}let x=Math.sqrt((m-g)*(m-g)+(d-v)*(d-v)+(u-h)*(u-h));return Math.abs(x)<.001&&(x=1),this.x=(m-g)/x,this.y=(d-v)/x,this.z=(u-h)/x,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this.w=Ze(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this.w=Ze(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Vf extends Ci{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new ot(0,0,e,t),this.scissorTest=!1,this.viewport=new ot(0,0,e,t);const i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Pt(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const t=Object.assign({},e.texture.image);return this.texture.source=new id(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ei extends Vf{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class sd extends Pt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Gt,this.minFilter=Gt,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Gf extends Pt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Gt,this.minFilter=Gt,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class gn{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],d=n[i+3];const u=r[o+0],f=r[o+1],g=r[o+2],v=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d;return}if(a===1){e[t+0]=u,e[t+1]=f,e[t+2]=g,e[t+3]=v;return}if(d!==v||l!==u||c!==f||h!==g){let m=1-a;const p=l*u+c*f+h*g+d*v,x=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){const E=Math.sqrt(y),T=Math.atan2(E,p*x);m=Math.sin(m*T)/E,a=Math.sin(a*T)/E}const _=a*x;if(l=l*m+u*_,c=c*m+f*_,h=h*m+g*_,d=d*m+v*_,m===1-a){const E=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=E,c*=E,h*=E,d*=E}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,i,r,o){const a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],d=r[o],u=r[o+1],f=r[o+2],g=r[o+3];return e[t]=a*g+h*d+l*f-c*u,e[t+1]=l*g+h*u+c*d-a*f,e[t+2]=c*g+h*f+a*u-l*d,e[t+3]=h*g-a*d-l*u-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),d=a(r/2),u=l(n/2),f=l(i/2),g=l(r/2);switch(o){case"XYZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"YXZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"ZXY":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"ZYX":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"YZX":this._x=u*h*d+c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d-u*f*g;break;case"XZY":this._x=u*h*d-c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d+u*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=n+a+d;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-i)*f}else if(n>a&&n>d){const f=2*Math.sqrt(1+n-a-d);this._w=(h-l)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+c)/f}else if(a>d){const f=2*Math.sqrt(1+a-n-d);this._w=(r-c)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+d-n-a);this._w=(o-i)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ze(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+i*c-r*l,this._y=i*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,i=this._y,r=this._z,o=this._w;let a=o*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*i+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),d=Math.sin((1-t)*h)/c,u=Math.sin(t*h)/c;return this._w=o*d+this._w*u,this._x=n*d+this._x*u,this._y=i*d+this._y*u,this._z=r*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class I{constructor(e=0,t=0,n=0){I.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(rc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(rc.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*i-a*n),h=2*(a*t-r*i),d=2*(r*n-o*t);return this.x=t+l*c+o*d-a*h,this.y=n+l*h+a*c-r*d,this.z=i+l*d+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Mo.copy(this).projectOnVector(e),this.sub(Mo)}reflect(e){return this.sub(Mo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Mo=new I,rc=new gn;class Wn{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(hn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(hn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=hn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,hn):hn.fromBufferAttribute(r,o),hn.applyMatrix4(e.matrixWorld),this.expandByPoint(hn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),rr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),rr.copy(n.boundingBox)),rr.applyMatrix4(e.matrixWorld),this.union(rr)}const i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,hn),hn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ts),or.subVectors(this.max,Ts),Ui.subVectors(e.a,Ts),Fi.subVectors(e.b,Ts),Oi.subVectors(e.c,Ts),Xn.subVectors(Fi,Ui),Yn.subVectors(Oi,Fi),hi.subVectors(Ui,Oi);let t=[0,-Xn.z,Xn.y,0,-Yn.z,Yn.y,0,-hi.z,hi.y,Xn.z,0,-Xn.x,Yn.z,0,-Yn.x,hi.z,0,-hi.x,-Xn.y,Xn.x,0,-Yn.y,Yn.x,0,-hi.y,hi.x,0];return!wo(t,Ui,Fi,Oi,or)||(t=[1,0,0,0,1,0,0,0,1],!wo(t,Ui,Fi,Oi,or))?!1:(ar.crossVectors(Xn,Yn),t=[ar.x,ar.y,ar.z],wo(t,Ui,Fi,Oi,or))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,hn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(hn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Rn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Rn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Rn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Rn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Rn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Rn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Rn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Rn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Rn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Rn=[new I,new I,new I,new I,new I,new I,new I,new I],hn=new I,rr=new Wn,Ui=new I,Fi=new I,Oi=new I,Xn=new I,Yn=new I,hi=new I,Ts=new I,or=new I,ar=new I,di=new I;function wo(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){di.fromArray(s,r);const a=i.x*Math.abs(di.x)+i.y*Math.abs(di.y)+i.z*Math.abs(di.z),l=e.dot(di),c=t.dot(di),h=n.dot(di);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const Wf=new Wn,Es=new I,So=new I;class Sn{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Wf.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Es.subVectors(e,this.center);const t=Es.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Es,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(So.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Es.copy(e.center).add(So)),this.expandByPoint(Es.copy(e.center).sub(So))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Cn=new I,bo=new I,lr=new I,qn=new I,To=new I,cr=new I,Eo=new I;class Qs{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Cn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Cn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Cn.copy(this.origin).addScaledVector(this.direction,t),Cn.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){bo.copy(e).add(t).multiplyScalar(.5),lr.copy(t).sub(e).normalize(),qn.copy(this.origin).sub(bo);const r=e.distanceTo(t)*.5,o=-this.direction.dot(lr),a=qn.dot(this.direction),l=-qn.dot(lr),c=qn.lengthSq(),h=Math.abs(1-o*o);let d,u,f,g;if(h>0)if(d=o*l-a,u=o*a-l,g=r*h,d>=0)if(u>=-g)if(u<=g){const v=1/h;d*=v,u*=v,f=d*(d+o*u+2*a)+u*(o*d+u+2*l)+c}else u=r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(bo).addScaledVector(lr,u),f}intersectSphere(e,t){Cn.subVectors(e.center,this.origin);const n=Cn.dot(this.direction),i=Cn.dot(Cn)-n*n,r=e.radius*e.radius;if(i>r)return null;const o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,i=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,i=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,o=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,o=(e.min.y-u.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),d>=0?(a=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(a=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Cn)!==null}intersectTriangle(e,t,n,i,r){To.subVectors(t,e),cr.subVectors(n,e),Eo.crossVectors(To,cr);let o=this.direction.dot(Eo),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;qn.subVectors(this.origin,e);const l=a*this.direction.dot(cr.crossVectors(qn,cr));if(l<0)return null;const c=a*this.direction.dot(To.cross(qn));if(c<0||l+c>o)return null;const h=-a*qn.dot(Eo);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class We{constructor(e,t,n,i,r,o,a,l,c,h,d,u,f,g,v,m){We.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c,h,d,u,f,g,v,m)}set(e,t,n,i,r,o,a,l,c,h,d,u,f,g,v,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new We().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,i=1/Bi.setFromMatrixColumn(e,0).length(),r=1/Bi.setFromMatrixColumn(e,1).length(),o=1/Bi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){const u=o*h,f=o*d,g=a*h,v=a*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=f+g*c,t[5]=u-v*c,t[9]=-a*l,t[2]=v-u*c,t[6]=g+f*c,t[10]=o*l}else if(e.order==="YXZ"){const u=l*h,f=l*d,g=c*h,v=c*d;t[0]=u+v*a,t[4]=g*a-f,t[8]=o*c,t[1]=o*d,t[5]=o*h,t[9]=-a,t[2]=f*a-g,t[6]=v+u*a,t[10]=o*l}else if(e.order==="ZXY"){const u=l*h,f=l*d,g=c*h,v=c*d;t[0]=u-v*a,t[4]=-o*d,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*h,t[9]=v-u*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const u=o*h,f=o*d,g=a*h,v=a*d;t[0]=l*h,t[4]=g*c-f,t[8]=u*c+v,t[1]=l*d,t[5]=v*c+u,t[9]=f*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const u=o*l,f=o*c,g=a*l,v=a*c;t[0]=l*h,t[4]=v-u*d,t[8]=g*d+f,t[1]=d,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*d+g,t[10]=u-v*d}else if(e.order==="XZY"){const u=o*l,f=o*c,g=a*l,v=a*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+v,t[5]=o*h,t[9]=f*d-g,t[2]=g*d-f,t[6]=a*h,t[10]=v*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Xf,e,Yf)}lookAt(e,t,n){const i=this.elements;return $t.subVectors(e,t),$t.lengthSq()===0&&($t.z=1),$t.normalize(),Kn.crossVectors(n,$t),Kn.lengthSq()===0&&(Math.abs(n.z)===1?$t.x+=1e-4:$t.z+=1e-4,$t.normalize(),Kn.crossVectors(n,$t)),Kn.normalize(),hr.crossVectors($t,Kn),i[0]=Kn.x,i[4]=hr.x,i[8]=$t.x,i[1]=Kn.y,i[5]=hr.y,i[9]=$t.y,i[2]=Kn.z,i[6]=hr.z,i[10]=$t.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],g=n[2],v=n[6],m=n[10],p=n[14],x=n[3],y=n[7],_=n[11],E=n[15],T=i[0],A=i[4],P=i[8],S=i[12],w=i[1],L=i[5],B=i[9],k=i[13],z=i[2],G=i[6],W=i[10],Q=i[14],H=i[3],se=i[7],fe=i[11],Ae=i[15];return r[0]=o*T+a*w+l*z+c*H,r[4]=o*A+a*L+l*G+c*se,r[8]=o*P+a*B+l*W+c*fe,r[12]=o*S+a*k+l*Q+c*Ae,r[1]=h*T+d*w+u*z+f*H,r[5]=h*A+d*L+u*G+f*se,r[9]=h*P+d*B+u*W+f*fe,r[13]=h*S+d*k+u*Q+f*Ae,r[2]=g*T+v*w+m*z+p*H,r[6]=g*A+v*L+m*G+p*se,r[10]=g*P+v*B+m*W+p*fe,r[14]=g*S+v*k+m*Q+p*Ae,r[3]=x*T+y*w+_*z+E*H,r[7]=x*A+y*L+_*G+E*se,r[11]=x*P+y*B+_*W+E*fe,r[15]=x*S+y*k+_*Q+E*Ae,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],f=e[14],g=e[3],v=e[7],m=e[11],p=e[15];return g*(+r*l*d-i*c*d-r*a*u+n*c*u+i*a*f-n*l*f)+v*(+t*l*f-t*c*u+r*o*u-i*o*f+i*c*h-r*l*h)+m*(+t*c*d-t*a*f-r*o*d+n*o*f+r*a*h-n*c*h)+p*(-i*a*h-t*l*d+t*a*u+i*o*d-n*o*u+n*l*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],f=e[11],g=e[12],v=e[13],m=e[14],p=e[15],x=d*m*c-v*u*c+v*l*f-a*m*f-d*l*p+a*u*p,y=g*u*c-h*m*c-g*l*f+o*m*f+h*l*p-o*u*p,_=h*v*c-g*d*c+g*a*f-o*v*f-h*a*p+o*d*p,E=g*d*l-h*v*l-g*a*u+o*v*u+h*a*m-o*d*m,T=t*x+n*y+i*_+r*E;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/T;return e[0]=x*A,e[1]=(v*u*r-d*m*r-v*i*f+n*m*f+d*i*p-n*u*p)*A,e[2]=(a*m*r-v*l*r+v*i*c-n*m*c-a*i*p+n*l*p)*A,e[3]=(d*l*r-a*u*r-d*i*c+n*u*c+a*i*f-n*l*f)*A,e[4]=y*A,e[5]=(h*m*r-g*u*r+g*i*f-t*m*f-h*i*p+t*u*p)*A,e[6]=(g*l*r-o*m*r-g*i*c+t*m*c+o*i*p-t*l*p)*A,e[7]=(o*u*r-h*l*r+h*i*c-t*u*c-o*i*f+t*l*f)*A,e[8]=_*A,e[9]=(g*d*r-h*v*r-g*n*f+t*v*f+h*n*p-t*d*p)*A,e[10]=(o*v*r-g*a*r+g*n*c-t*v*c-o*n*p+t*a*p)*A,e[11]=(h*a*r-o*d*r-h*n*c+t*d*c+o*n*f-t*a*f)*A,e[12]=E*A,e[13]=(h*v*i-g*d*i+g*n*u-t*v*u-h*n*m+t*d*m)*A,e[14]=(g*a*i-o*v*i-g*n*l+t*v*l+o*n*m-t*a*m)*A,e[15]=(o*d*i-h*a*i+h*n*l-t*d*l-o*n*u+t*a*u)*A,this}scale(e){const t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,d=a+a,u=r*c,f=r*h,g=r*d,v=o*h,m=o*d,p=a*d,x=l*c,y=l*h,_=l*d,E=n.x,T=n.y,A=n.z;return i[0]=(1-(v+p))*E,i[1]=(f+_)*E,i[2]=(g-y)*E,i[3]=0,i[4]=(f-_)*T,i[5]=(1-(u+p))*T,i[6]=(m+x)*T,i[7]=0,i[8]=(g+y)*A,i[9]=(m-x)*A,i[10]=(1-(u+v))*A,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;let r=Bi.set(i[0],i[1],i[2]).length();const o=Bi.set(i[4],i[5],i[6]).length(),a=Bi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],dn.copy(this);const c=1/r,h=1/o,d=1/a;return dn.elements[0]*=c,dn.elements[1]*=c,dn.elements[2]*=c,dn.elements[4]*=h,dn.elements[5]*=h,dn.elements[6]*=h,dn.elements[8]*=d,dn.elements[9]*=d,dn.elements[10]*=d,t.setFromRotationMatrix(dn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=Bn){const l=this.elements,c=2*r/(t-e),h=2*r/(n-i),d=(t+e)/(t-e),u=(n+i)/(n-i);let f,g;if(a===Bn)f=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===$r)f=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=Bn){const l=this.elements,c=1/(t-e),h=1/(n-i),d=1/(o-r),u=(t+e)*c,f=(n+i)*h;let g,v;if(a===Bn)g=(o+r)*d,v=-2*d;else if(a===$r)g=r*d,v=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Bi=new I,dn=new We,Xf=new I(0,0,0),Yf=new I(1,1,1),Kn=new I,hr=new I,$t=new I,oc=new We,ac=new gn;class wn{constructor(e=0,t=0,n=0,i=wn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],d=i[2],u=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(Ze(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ze(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ze(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ze(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ze(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return oc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(oc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ac.setFromEuler(this),this.setFromQuaternion(ac,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}wn.DEFAULT_ORDER="XYZ";class xl{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let qf=0;const lc=new I,ki=new gn,In=new We,dr=new I,As=new I,Kf=new I,jf=new gn,cc=new I(1,0,0),hc=new I(0,1,0),dc=new I(0,0,1),uc={type:"added"},$f={type:"removed"},zi={type:"childadded",child:null},Ao={type:"childremoved",child:null};class vt extends Ci{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:qf++}),this.uuid=an(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=vt.DEFAULT_UP.clone();const e=new I,t=new wn,n=new gn,i=new I(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new We},normalMatrix:{value:new Ye}}),this.matrix=new We,this.matrixWorld=new We,this.matrixAutoUpdate=vt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=vt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new xl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ki.setFromAxisAngle(e,t),this.quaternion.multiply(ki),this}rotateOnWorldAxis(e,t){return ki.setFromAxisAngle(e,t),this.quaternion.premultiply(ki),this}rotateX(e){return this.rotateOnAxis(cc,e)}rotateY(e){return this.rotateOnAxis(hc,e)}rotateZ(e){return this.rotateOnAxis(dc,e)}translateOnAxis(e,t){return lc.copy(e).applyQuaternion(this.quaternion),this.position.add(lc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(cc,e)}translateY(e){return this.translateOnAxis(hc,e)}translateZ(e){return this.translateOnAxis(dc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(In.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?dr.copy(e):dr.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),As.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?In.lookAt(As,dr,this.up):In.lookAt(dr,As,this.up),this.quaternion.setFromRotationMatrix(In),i&&(In.extractRotation(i.matrixWorld),ki.setFromRotationMatrix(In),this.quaternion.premultiply(ki.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(uc),zi.child=e,this.dispatchEvent(zi),zi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent($f),Ao.child=e,this.dispatchEvent(Ao),Ao.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),In.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),In.multiply(e.parent.matrixWorld)),e.applyMatrix4(In),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(uc),zi.child=e,this.dispatchEvent(zi),zi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(As,e,Kf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(As,jf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];i.animations.push(r(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),d=o(e.shapes),u=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}}vt.DEFAULT_UP=new I(0,1,0);vt.DEFAULT_MATRIX_AUTO_UPDATE=!0;vt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const un=new I,Pn=new I,Ro=new I,Ln=new I,Hi=new I,Vi=new I,fc=new I,Co=new I,Io=new I,Po=new I,Lo=new ot,Do=new ot,No=new ot;class rn{constructor(e=new I,t=new I,n=new I){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),un.subVectors(e,t),i.cross(un);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){un.subVectors(i,t),Pn.subVectors(n,t),Ro.subVectors(e,t);const o=un.dot(un),a=un.dot(Pn),l=un.dot(Ro),c=Pn.dot(Pn),h=Pn.dot(Ro),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;const u=1/d,f=(c*l-a*h)*u,g=(o*h-a*l)*u;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Ln)===null?!1:Ln.x>=0&&Ln.y>=0&&Ln.x+Ln.y<=1}static getInterpolation(e,t,n,i,r,o,a,l){return this.getBarycoord(e,t,n,i,Ln)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ln.x),l.addScaledVector(o,Ln.y),l.addScaledVector(a,Ln.z),l)}static getInterpolatedAttribute(e,t,n,i,r,o){return Lo.setScalar(0),Do.setScalar(0),No.setScalar(0),Lo.fromBufferAttribute(e,t),Do.fromBufferAttribute(e,n),No.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(Lo,r.x),o.addScaledVector(Do,r.y),o.addScaledVector(No,r.z),o}static isFrontFacing(e,t,n,i){return un.subVectors(n,t),Pn.subVectors(e,t),un.cross(Pn).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return un.subVectors(this.c,this.b),Pn.subVectors(this.a,this.b),un.cross(Pn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return rn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return rn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return rn.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return rn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return rn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,r=this.c;let o,a;Hi.subVectors(i,n),Vi.subVectors(r,n),Co.subVectors(e,n);const l=Hi.dot(Co),c=Vi.dot(Co);if(l<=0&&c<=0)return t.copy(n);Io.subVectors(e,i);const h=Hi.dot(Io),d=Vi.dot(Io);if(h>=0&&d<=h)return t.copy(i);const u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(Hi,o);Po.subVectors(e,r);const f=Hi.dot(Po),g=Vi.dot(Po);if(g>=0&&f<=g)return t.copy(r);const v=f*c-l*g;if(v<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(Vi,a);const m=h*g-f*d;if(m<=0&&d-h>=0&&f-g>=0)return fc.subVectors(r,i),a=(d-h)/(d-h+(f-g)),t.copy(i).addScaledVector(fc,a);const p=1/(m+v+u);return o=v*p,a=u*p,t.copy(n).addScaledVector(Hi,o).addScaledVector(Vi,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const rd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},jn={h:0,s:0,l:0},ur={h:0,s:0,l:0};function Uo(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class ve{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=It){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,nt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=nt.workingColorSpace){return this.r=e,this.g=t,this.b=n,nt.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=nt.workingColorSpace){if(e=_l(e,1),t=Ze(t,0,1),n=Ze(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Uo(o,r,e+1/3),this.g=Uo(o,r,e),this.b=Uo(o,r,e-1/3)}return nt.toWorkingColorSpace(this,i),this}setStyle(e,t=It){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=It){const n=rd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=kn(e.r),this.g=kn(e.g),this.b=kn(e.b),this}copyLinearToSRGB(e){return this.r=is(e.r),this.g=is(e.g),this.b=is(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=It){return nt.fromWorkingColorSpace(Bt.copy(this),e),Math.round(Ze(Bt.r*255,0,255))*65536+Math.round(Ze(Bt.g*255,0,255))*256+Math.round(Ze(Bt.b*255,0,255))}getHexString(e=It){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=nt.workingColorSpace){nt.fromWorkingColorSpace(Bt.copy(this),t);const n=Bt.r,i=Bt.g,r=Bt.b,o=Math.max(n,i,r),a=Math.min(n,i,r);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case n:l=(i-r)/d+(i<r?6:0);break;case i:l=(r-n)/d+2;break;case r:l=(n-i)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=nt.workingColorSpace){return nt.fromWorkingColorSpace(Bt.copy(this),t),e.r=Bt.r,e.g=Bt.g,e.b=Bt.b,e}getStyle(e=It){nt.fromWorkingColorSpace(Bt.copy(this),e);const t=Bt.r,n=Bt.g,i=Bt.b;return e!==It?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(jn),this.setHSL(jn.h+e,jn.s+t,jn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(jn),e.getHSL(ur);const n=Bs(jn.h,ur.h,t),i=Bs(jn.s,ur.s,t),r=Bs(jn.l,ur.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Bt=new ve;ve.NAMES=rd;let Zf=0;class vn extends Ci{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Zf++}),this.uuid=an(),this.name="",this.type="Material",this.blending=es,this.side=Vn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=aa,this.blendDst=la,this.blendEquation=xi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ve(0,0,0),this.blendAlpha=0,this.depthFunc=os,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ql,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Di,this.stencilZFail=Di,this.stencilZPass=Di,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==es&&(n.blending=this.blending),this.side!==Vn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==aa&&(n.blendSrc=this.blendSrc),this.blendDst!==la&&(n.blendDst=this.blendDst),this.blendEquation!==xi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==os&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ql&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Di&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Di&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Di&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(t){const r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class de extends vn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.combine=Hh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Tt=new I,fr=new ue;class Ut{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Xa,this.updateRanges=[],this.gpuType=pn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)fr.fromBufferAttribute(this,t),fr.applyMatrix3(e),this.setXY(t,fr.x,fr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.applyMatrix3(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.applyMatrix4(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.applyNormalMatrix(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.transformDirection(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=fn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ft(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=fn(t,this.array)),t}setX(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=fn(t,this.array)),t}setY(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=fn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=fn(t,this.array)),t}setW(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array),i=ft(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array),i=ft(i,this.array),r=ft(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Xa&&(e.usage=this.usage),e}}class od extends Ut{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class ad extends Ut{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class et extends Ut{constructor(e,t,n){super(new Float32Array(e),t,n)}}let Jf=0;const nn=new We,Fo=new vt,Gi=new I,Zt=new Wn,Rs=new Wn,Ct=new I;class St extends Ci{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Jf++}),this.uuid=an(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(nd(e)?ad:od)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Ye().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return nn.makeRotationFromQuaternion(e),this.applyMatrix4(nn),this}rotateX(e){return nn.makeRotationX(e),this.applyMatrix4(nn),this}rotateY(e){return nn.makeRotationY(e),this.applyMatrix4(nn),this}rotateZ(e){return nn.makeRotationZ(e),this.applyMatrix4(nn),this}translate(e,t,n){return nn.makeTranslation(e,t,n),this.applyMatrix4(nn),this}scale(e,t,n){return nn.makeScale(e,t,n),this.applyMatrix4(nn),this}lookAt(e){return Fo.lookAt(e),Fo.updateMatrix(),this.applyMatrix4(Fo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gi).negate(),this.translate(Gi.x,Gi.y,Gi.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,r=e.length;i<r;i++){const o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new et(n,3))}else{const n=Math.min(e.length,t.count);for(let i=0;i<n;i++){const r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Wn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const r=t[n];Zt.setFromBufferAttribute(r),this.morphTargetsRelative?(Ct.addVectors(this.boundingBox.min,Zt.min),this.boundingBox.expandByPoint(Ct),Ct.addVectors(this.boundingBox.max,Zt.max),this.boundingBox.expandByPoint(Ct)):(this.boundingBox.expandByPoint(Zt.min),this.boundingBox.expandByPoint(Zt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Sn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){const n=this.boundingSphere.center;if(Zt.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];Rs.setFromBufferAttribute(a),this.morphTargetsRelative?(Ct.addVectors(Zt.min,Rs.min),Zt.expandByPoint(Ct),Ct.addVectors(Zt.max,Rs.max),Zt.expandByPoint(Ct)):(Zt.expandByPoint(Rs.min),Zt.expandByPoint(Rs.max))}Zt.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)Ct.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Ct));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ct.fromBufferAttribute(a,c),l&&(Gi.fromBufferAttribute(e,c),Ct.add(Gi)),i=Math.max(i,n.distanceToSquared(Ct))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ut(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let P=0;P<n.count;P++)a[P]=new I,l[P]=new I;const c=new I,h=new I,d=new I,u=new ue,f=new ue,g=new ue,v=new I,m=new I;function p(P,S,w){c.fromBufferAttribute(n,P),h.fromBufferAttribute(n,S),d.fromBufferAttribute(n,w),u.fromBufferAttribute(r,P),f.fromBufferAttribute(r,S),g.fromBufferAttribute(r,w),h.sub(c),d.sub(c),f.sub(u),g.sub(u);const L=1/(f.x*g.y-g.x*f.y);isFinite(L)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(d,-f.y).multiplyScalar(L),m.copy(d).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(L),a[P].add(v),a[S].add(v),a[w].add(v),l[P].add(m),l[S].add(m),l[w].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let P=0,S=x.length;P<S;++P){const w=x[P],L=w.start,B=w.count;for(let k=L,z=L+B;k<z;k+=3)p(e.getX(k+0),e.getX(k+1),e.getX(k+2))}const y=new I,_=new I,E=new I,T=new I;function A(P){E.fromBufferAttribute(i,P),T.copy(E);const S=a[P];y.copy(S),y.sub(E.multiplyScalar(E.dot(S))).normalize(),_.crossVectors(T,S);const L=_.dot(l[P])<0?-1:1;o.setXYZW(P,y.x,y.y,y.z,L)}for(let P=0,S=x.length;P<S;++P){const w=x[P],L=w.start,B=w.count;for(let k=L,z=L+B;k<z;k+=3)A(e.getX(k+0)),A(e.getX(k+1)),A(e.getX(k+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ut(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);const i=new I,r=new I,o=new I,a=new I,l=new I,c=new I,h=new I,d=new I;if(e)for(let u=0,f=e.count;u<f;u+=3){const g=e.getX(u+0),v=e.getX(u+1),m=e.getX(u+2);i.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,m),h.subVectors(o,r),d.subVectors(i,r),h.cross(d),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=t.count;u<f;u+=3)i.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),h.subVectors(o,r),d.subVectors(i,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ct.fromBufferAttribute(e,t),Ct.normalize(),e.setXYZ(t,Ct.x,Ct.y,Ct.z)}toNonIndexed(){function e(a,l){const c=a.array,h=a.itemSize,d=a.normalized,u=new c.constructor(l.length*h);let f=0,g=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?f=l[v]*a.data.stride+a.offset:f=l[v]*h;for(let p=0;p<h;p++)u[g++]=c[f++]}return new Ut(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new St,n=this.index.array,i=this.attributes;for(const a in i){const l=i[a],c=e(l,n);t.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){const u=c[h],f=e(u,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const i={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){const f=c[d];h.push(f.toJSON(e.data))}h.length>0&&(i[l]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const i=e.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(t))}const r=e.morphAttributes;for(const c in r){const h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,h=o.length;c<h;c++){const d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const pc=new We,ui=new Qs,pr=new Sn,mc=new I,mr=new I,gr=new I,vr=new I,Oo=new I,yr=new I,gc=new I,_r=new I;class D extends vt{constructor(e=new St,t=new de){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const a=this.morphTargetInfluences;if(r&&a){yr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=a[l],d=r[l];h!==0&&(Oo.fromBufferAttribute(d,e),o?yr.addScaledVector(Oo,h):yr.addScaledVector(Oo.sub(t),h))}t.add(yr)}return t}raycast(e,t){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),pr.copy(n.boundingSphere),pr.applyMatrix4(r),ui.copy(e.ray).recast(e.near),!(pr.containsPoint(ui.origin)===!1&&(ui.intersectSphere(pr,mc)===null||ui.origin.distanceToSquared(mc)>(e.far-e.near)**2))&&(pc.copy(r).invert(),ui.copy(e.ray).applyMatrix4(pc),!(n.boundingBox!==null&&ui.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ui)))}_computeIntersections(e,t,n){let i;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=u.length;g<v;g++){const m=u[g],p=o[m.materialIndex],x=Math.max(m.start,f.start),y=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let _=x,E=y;_<E;_+=3){const T=a.getX(_),A=a.getX(_+1),P=a.getX(_+2);i=xr(this,p,e,n,c,h,d,T,A,P),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{const g=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const x=a.getX(m),y=a.getX(m+1),_=a.getX(m+2);i=xr(this,o,e,n,c,h,d,x,y,_),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,v=u.length;g<v;g++){const m=u[g],p=o[m.materialIndex],x=Math.max(m.start,f.start),y=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let _=x,E=y;_<E;_+=3){const T=_,A=_+1,P=_+2;i=xr(this,p,e,n,c,h,d,T,A,P),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{const g=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const x=m,y=m+1,_=m+2;i=xr(this,o,e,n,c,h,d,x,y,_),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}}function Qf(s,e,t,n,i,r,o,a){let l;if(e.side===qt?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,e.side===Vn,a),l===null)return null;_r.copy(a),_r.applyMatrix4(s.matrixWorld);const c=t.ray.origin.distanceTo(_r);return c<t.near||c>t.far?null:{distance:c,point:_r.clone(),object:s}}function xr(s,e,t,n,i,r,o,a,l,c){s.getVertexPosition(a,mr),s.getVertexPosition(l,gr),s.getVertexPosition(c,vr);const h=Qf(s,e,t,n,mr,gr,vr,gc);if(h){const d=new I;rn.getBarycoord(gc,mr,gr,vr,d),i&&(h.uv=rn.getInterpolatedAttribute(i,a,l,c,d,new ue)),r&&(h.uv1=rn.getInterpolatedAttribute(r,a,l,c,d,new ue)),o&&(h.normal=rn.getInterpolatedAttribute(o,a,l,c,d,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a,b:l,c,normal:new I,materialIndex:0};rn.getNormal(mr,gr,vr,u.normal),h.face=u,h.barycoord=d}return h}class ut extends St{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};const a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],h=[],d=[];let u=0,f=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,i,o,2),g("x","z","y",1,-1,e,n,-t,i,o,3),g("x","y","z",1,-1,e,t,n,i,r,4),g("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new et(c,3)),this.setAttribute("normal",new et(h,3)),this.setAttribute("uv",new et(d,2));function g(v,m,p,x,y,_,E,T,A,P,S){const w=_/A,L=E/P,B=_/2,k=E/2,z=T/2,G=A+1,W=P+1;let Q=0,H=0;const se=new I;for(let fe=0;fe<W;fe++){const Ae=fe*L-k;for(let Ue=0;Ue<G;Ue++){const Je=Ue*w-B;se[v]=Je*x,se[m]=Ae*y,se[p]=z,c.push(se.x,se.y,se.z),se[v]=0,se[m]=0,se[p]=T>0?1:-1,h.push(se.x,se.y,se.z),d.push(Ue/A),d.push(1-fe/P),Q+=1}}for(let fe=0;fe<P;fe++)for(let Ae=0;Ae<A;Ae++){const Ue=u+Ae+G*fe,Je=u+Ae+G*(fe+1),J=u+(Ae+1)+G*(fe+1),ce=u+(Ae+1)+G*fe;l.push(Ue,Je,ce),l.push(Je,J,ce),H+=6}a.addGroup(f,H,S),f+=H,u+=Q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ut(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function fs(s){const e={};for(const t in s){e[t]={};for(const n in s[t]){const i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Ht(s){const e={};for(let t=0;t<s.length;t++){const n=fs(s[t]);for(const i in n)e[i]=n[i]}return e}function ep(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function ld(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:nt.workingColorSpace}const tp={clone:fs,merge:Ht};var np=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ip=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class _n extends vn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=np,this.fragmentShader=ip,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=fs(e.uniforms),this.uniformsGroups=ep(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class cd extends vt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new We,this.projectionMatrix=new We,this.projectionMatrixInverse=new We,this.coordinateSystem=Bn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const $n=new I,vc=new ue,yc=new ue;class Yt extends cd{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=us*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ns*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return us*2*Math.atan(Math.tan(ns*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){$n.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set($n.x,$n.y).multiplyScalar(-e/$n.z),$n.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set($n.x,$n.y).multiplyScalar(-e/$n.z)}getViewSize(e,t){return this.getViewBounds(e,vc,yc),t.subVectors(yc,vc)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(ns*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,t-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Wi=-90,Xi=1;class sp extends vt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Yt(Wi,Xi,e,t);i.layers=this.layers,this.add(i);const r=new Yt(Wi,Xi,e,t);r.layers=this.layers,this.add(r);const o=new Yt(Wi,Xi,e,t);o.layers=this.layers,this.add(o);const a=new Yt(Wi,Xi,e,t);a.layers=this.layers,this.add(a);const l=new Yt(Wi,Xi,e,t);l.layers=this.layers,this.add(l);const c=new Yt(Wi,Xi,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,l]=t;for(const c of t)this.remove(c);if(e===Bn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===$r)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(d,u,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class hd extends Pt{constructor(e,t,n,i,r,o,a,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:as,super(e,t,n,i,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class rp extends Ei{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new hd(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Qt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new ut(5,5,5),r=new _n({name:"CubemapFromEquirect",uniforms:fs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:qt,blending:si});r.uniforms.tEquirect.value=t;const o=new D(i,r),a=t.minFilter;return t.minFilter===On&&(t.minFilter=Qt),new sp(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,i){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}}class op extends vt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new wn,this.environmentIntensity=1,this.environmentRotation=new wn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class ap{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Xa,this.updateRanges=[],this.version=0,this.uuid=an()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=an()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=an()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const zt=new I;class Ml{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix4(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyNormalMatrix(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.transformDirection(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=fn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ft(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=fn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=fn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=fn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=fn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array),i=ft(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array),i=ft(i,this.array),r=ft(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new Ut(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Ml(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const _c=new I,xc=new ot,Mc=new ot,lp=new I,wc=new We,Mr=new I,Bo=new Sn,Sc=new We,ko=new Qs;class cp extends D{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Jl,this.bindMatrix=new We,this.bindMatrixInverse=new We,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Wn),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Mr),this.boundingBox.expandByPoint(Mr)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Sn),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Mr),this.boundingSphere.expandByPoint(Mr)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Bo.copy(this.boundingSphere),Bo.applyMatrix4(i),e.ray.intersectsSphere(Bo)!==!1&&(Sc.copy(i).invert(),ko.copy(e.ray).applyMatrix4(Sc),!(this.boundingBox!==null&&ko.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,ko)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new ot,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Jl?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===tf?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,i=this.geometry;xc.fromBufferAttribute(i.attributes.skinIndex,e),Mc.fromBufferAttribute(i.attributes.skinWeight,e),_c.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){const o=Mc.getComponent(r);if(o!==0){const a=xc.getComponent(r);wc.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(lp.copy(_c).applyMatrix4(wc),o)}}return t.applyMatrix4(this.bindMatrixInverse)}}class dd extends vt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class ud extends Pt{constructor(e=null,t=1,n=1,i,r,o,a,l,c=Gt,h=Gt,d,u){super(null,o,a,l,c,h,i,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const bc=new We,hp=new We;class wl{constructor(e=[],t=[]){this.uuid=an(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new We)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new We;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){const a=e[r]?e[r].matrixWorld:hp;bc.multiplyMatrices(a,t[r]),bc.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new wl(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new ud(t,e,e,on,pn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){const r=e.bones[n];let o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new dd),this.bones.push(o),this.boneInverses.push(new We().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){const o=t[i];e.bones.push(o.uuid);const a=n[i];e.boneInverses.push(a.toArray())}return e}}class Ya extends Ut{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Yi=new We,Tc=new We,wr=[],Ec=new Wn,dp=new We,Cs=new D,Is=new Sn;class vi extends D{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ya(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,dp)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Wn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Yi),Ec.copy(e.boundingBox).applyMatrix4(Yi),this.boundingBox.union(Ec)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Sn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Yi),Is.copy(e.boundingSphere).applyMatrix4(Yi),this.boundingSphere.union(Is)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){const n=this.matrixWorld,i=this.count;if(Cs.geometry=this.geometry,Cs.material=this.material,Cs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Is.copy(this.boundingSphere),Is.applyMatrix4(n),e.ray.intersectsSphere(Is)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Yi),Tc.multiplyMatrices(n,Yi),Cs.matrixWorld=Tc,Cs.raycast(e,wr);for(let o=0,a=wr.length;o<a;o++){const l=wr[o];l.instanceId=r,l.object=this,t.push(l)}wr.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ya(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new ud(new Float32Array(i*this.count),i,this.count,pl,pn));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=i*e;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}const zo=new I,up=new I,fp=new Ye;class yi{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=zo.subVectors(n,t).cross(up.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(zo),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||fp.getNormalMatrix(e),i=this.coplanarPoint(zo).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const fi=new Sn,Sr=new I;class Sl{constructor(e=new yi,t=new yi,n=new yi,i=new yi,r=new yi,o=new yi){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Bn){const n=this.planes,i=e.elements,r=i[0],o=i[1],a=i[2],l=i[3],c=i[4],h=i[5],d=i[6],u=i[7],f=i[8],g=i[9],v=i[10],m=i[11],p=i[12],x=i[13],y=i[14],_=i[15];if(n[0].setComponents(l-r,u-c,m-f,_-p).normalize(),n[1].setComponents(l+r,u+c,m+f,_+p).normalize(),n[2].setComponents(l+o,u+h,m+g,_+x).normalize(),n[3].setComponents(l-o,u-h,m-g,_-x).normalize(),n[4].setComponents(l-a,u-d,m-v,_-y).normalize(),t===Bn)n[5].setComponents(l+a,u+d,m+v,_+y).normalize();else if(t===$r)n[5].setComponents(a,d,v,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),fi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),fi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(fi)}intersectsSprite(e){return fi.center.set(0,0,0),fi.radius=.7071067811865476,fi.applyMatrix4(e.matrixWorld),this.intersectsSphere(fi)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(Sr.x=i.normal.x>0?e.max.x:e.min.x,Sr.y=i.normal.y>0?e.max.y:e.min.y,Sr.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Sr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class oo extends vn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ve(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Zr=new I,Jr=new I,Ac=new We,Ps=new Qs,br=new Sn,Ho=new I,Rc=new I;class bl extends vt{constructor(e=new St,t=new oo){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)Zr.fromBufferAttribute(t,i-1),Jr.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Zr.distanceTo(Jr);e.setAttribute("lineDistance",new et(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),br.copy(n.boundingSphere),br.applyMatrix4(i),br.radius+=r,e.ray.intersectsSphere(br)===!1)return;Ac.copy(i).invert(),Ps.copy(e.ray).applyMatrix4(Ac);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){const f=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let v=f,m=g-1;v<m;v+=c){const p=h.getX(v),x=h.getX(v+1),y=Tr(this,e,Ps,l,p,x);y&&t.push(y)}if(this.isLineLoop){const v=h.getX(g-1),m=h.getX(f),p=Tr(this,e,Ps,l,v,m);p&&t.push(p)}}else{const f=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let v=f,m=g-1;v<m;v+=c){const p=Tr(this,e,Ps,l,v,v+1);p&&t.push(p)}if(this.isLineLoop){const v=Tr(this,e,Ps,l,g-1,f);v&&t.push(v)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Tr(s,e,t,n,i,r){const o=s.geometry.attributes.position;if(Zr.fromBufferAttribute(o,i),Jr.fromBufferAttribute(o,r),t.distanceSqToSegment(Zr,Jr,Ho,Rc)>n)return;Ho.applyMatrix4(s.matrixWorld);const l=e.ray.origin.distanceTo(Ho);if(!(l<e.near||l>e.far))return{distance:l,point:Rc.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:s}}const Cc=new I,Ic=new I;class Tl extends bl{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)Cc.fromBufferAttribute(t,i),Ic.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Cc.distanceTo(Ic);e.setAttribute("lineDistance",new et(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class pp extends bl{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class fd extends vn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ve(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Pc=new We,qa=new Qs,Er=new Sn,Ar=new I;class mp extends vt{constructor(e=new St,t=new fd){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Er.copy(n.boundingSphere),Er.applyMatrix4(i),Er.radius+=r,e.ray.intersectsSphere(Er)===!1)return;Pc.copy(i).invert(),qa.copy(e.ray).applyMatrix4(Pc);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,d=n.attributes.position;if(c!==null){const u=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=u,v=f;g<v;g++){const m=c.getX(g);Ar.fromBufferAttribute(d,m),Lc(Ar,m,l,i,e,t,this)}}else{const u=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let g=u,v=f;g<v;g++)Ar.fromBufferAttribute(d,g),Lc(Ar,g,l,i,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Lc(s,e,t,n,i,r,o){const a=qa.distanceSqToPoint(s);if(a<t){const l=new I;qa.closestPointToPoint(s,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class Le extends vt{constructor(){super(),this.isGroup=!0,this.type="Group"}}class pd extends Pt{constructor(e,t,n,i,r,o,a,l,c,h=ts){if(h!==ts&&h!==ds)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===ts&&(n=Ti),n===void 0&&h===ds&&(n=hs),super(null,i,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Gt,this.minFilter=l!==void 0?l:Gt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class bn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const n=this.getLengths();let i=0;const r=n.length;let o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);const h=n[i],u=n[i+1]-h,f=(o-h)/u;return(i+f)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);const o=this.getPoint(i),a=this.getPoint(r),l=t||(o.isVector2?new ue:new I);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){const n=new I,i=[],r=[],o=[],a=new I,l=new We;for(let f=0;f<=e;f++){const g=f/e;i[f]=this.getTangentAt(g,new I)}r[0]=new I,o[0]=new I;let c=Number.MAX_VALUE;const h=Math.abs(i[0].x),d=Math.abs(i[0].y),u=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(Ze(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(i[f],r[f])}if(t===!0){let f=Math.acos(Ze(r[0].dot(r[e]),-1,1));f/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(i[g],f*g)),o[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class El extends bn{constructor(e=0,t=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new ue){const n=t,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);const a=this.aStartAngle+e*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class gp extends El{constructor(e,t,n,i,r,o){super(e,t,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Al(){let s=0,e=0,t=0,n=0;function i(r,o,a,l){s=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,d){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+d)+(l-a)/d;u*=h,f*=h,i(o,a,u,f)},calc:function(r){const o=r*r,a=o*r;return s+e*r+t*o+n*a}}}const Rr=new I,Vo=new Al,Go=new Al,Wo=new Al;class vp extends bn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new I){const n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%r]:(Rr.subVectors(i[0],i[1]).add(i[0]),c=Rr);const d=i[a%r],u=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(Rr.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Rr),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(d),f),v=Math.pow(d.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(h),f);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),Vo.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,g,v,m),Go.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,g,v,m),Wo.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,g,v,m)}else this.curveType==="catmullrom"&&(Vo.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),Go.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),Wo.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(Vo.calc(l),Go.calc(l),Wo.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new I().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Dc(s,e,t,n,i){const r=(n-e)*.5,o=(i-t)*.5,a=s*s,l=s*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*s+t}function yp(s,e){const t=1-s;return t*t*e}function _p(s,e){return 2*(1-s)*s*e}function xp(s,e){return s*s*e}function ks(s,e,t,n){return yp(s,e)+_p(s,t)+xp(s,n)}function Mp(s,e){const t=1-s;return t*t*t*e}function wp(s,e){const t=1-s;return 3*t*t*s*e}function Sp(s,e){return 3*(1-s)*s*s*e}function bp(s,e){return s*s*s*e}function zs(s,e,t,n,i){return Mp(s,e)+wp(s,t)+Sp(s,n)+bp(s,i)}class md extends bn{constructor(e=new ue,t=new ue,n=new ue,i=new ue){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new ue){const n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(zs(e,i.x,r.x,o.x,a.x),zs(e,i.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Tp extends bn{constructor(e=new I,t=new I,n=new I,i=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new I){const n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(zs(e,i.x,r.x,o.x,a.x),zs(e,i.y,r.y,o.y,a.y),zs(e,i.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class gd extends bn{constructor(e=new ue,t=new ue){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ue){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ue){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Ep extends bn{constructor(e=new I,t=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new I){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new I){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class vd extends bn{constructor(e=new ue,t=new ue,n=new ue){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ue){const n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(ks(e,i.x,r.x,o.x),ks(e,i.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Qr extends bn{constructor(e=new I,t=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new I){const n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(ks(e,i.x,r.x,o.x),ks(e,i.y,r.y,o.y),ks(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class yd extends bn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ue){const n=t,i=this.points,r=(i.length-1)*e,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],h=i[o>i.length-2?i.length-1:o+1],d=i[o>i.length-3?i.length-1:o+2];return n.set(Dc(a,l.x,c.x,h.x,d.x),Dc(a,l.y,c.y,h.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new ue().fromArray(i))}return this}}var eo=Object.freeze({__proto__:null,ArcCurve:gp,CatmullRomCurve3:vp,CubicBezierCurve:md,CubicBezierCurve3:Tp,EllipseCurve:El,LineCurve:gd,LineCurve3:Ep,QuadraticBezierCurve:vd,QuadraticBezierCurve3:Qr,SplineCurve:yd});class Ap extends bn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new eo[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const o=i[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const o=r[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(new eo[i.type]().fromJSON(i))}return this}}class Nc extends Ap{constructor(e){super(),this.type="Path",this.currentPoint=new ue,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new gd(this.currentPoint.clone(),new ue(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){const r=new vd(this.currentPoint.clone(),new ue(e,t),new ue(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,o){const a=new md(this.currentPoint.clone(),new ue(e,t),new ue(n,i),new ue(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new yd(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,i,r,o),this}absarc(e,t,n,i,r,o){return this.absellipse(e,t,n,n,i,r,o),this}ellipse(e,t,n,i,r,o,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,i,r,o,a,l),this}absellipse(e,t,n,i,r,o,a,l){const c=new El(e,t,n,i,r,o,a,l);if(this.curves.length>0){const d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Qn extends St{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);const r=[],o=[],a=[],l=[],c=new I,h=new ue;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){const f=n+d/t*i;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/e+1)/2,h.y=(o[u+1]/e+1)/2,l.push(h.x,h.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new et(o,3)),this.setAttribute("normal",new et(a,3)),this.setAttribute("uv",new et(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Qn(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class be extends St{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;i=Math.floor(i),r=Math.floor(r);const h=[],d=[],u=[],f=[];let g=0;const v=[],m=n/2;let p=0;x(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new et(d,3)),this.setAttribute("normal",new et(u,3)),this.setAttribute("uv",new et(f,2));function x(){const _=new I,E=new I;let T=0;const A=(t-e)/n;for(let P=0;P<=r;P++){const S=[],w=P/r,L=w*(t-e)+e;for(let B=0;B<=i;B++){const k=B/i,z=k*l+a,G=Math.sin(z),W=Math.cos(z);E.x=L*G,E.y=-w*n+m,E.z=L*W,d.push(E.x,E.y,E.z),_.set(G,A,W).normalize(),u.push(_.x,_.y,_.z),f.push(k,1-w),S.push(g++)}v.push(S)}for(let P=0;P<i;P++)for(let S=0;S<r;S++){const w=v[S][P],L=v[S+1][P],B=v[S+1][P+1],k=v[S][P+1];(e>0||S!==0)&&(h.push(w,L,k),T+=3),(t>0||S!==r-1)&&(h.push(L,B,k),T+=3)}c.addGroup(p,T,0),p+=T}function y(_){const E=g,T=new ue,A=new I;let P=0;const S=_===!0?e:t,w=_===!0?1:-1;for(let B=1;B<=i;B++)d.push(0,m*w,0),u.push(0,w,0),f.push(.5,.5),g++;const L=g;for(let B=0;B<=i;B++){const z=B/i*l+a,G=Math.cos(z),W=Math.sin(z);A.x=S*W,A.y=m*w,A.z=S*G,d.push(A.x,A.y,A.z),u.push(0,w,0),T.x=G*.5+.5,T.y=W*.5*w+.5,f.push(T.x,T.y),g++}for(let B=0;B<i;B++){const k=E+B,z=L+B;_===!0?h.push(z,z+1,k):h.push(z+1,z,k),P+=3}c.addGroup(p,P,_===!0?1:2),p+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new be(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class xn extends be{constructor(e=1,t=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new xn(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Rl extends St{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};const r=[],o=[];a(i),c(n),h(),this.setAttribute("position",new et(r,3)),this.setAttribute("normal",new et(r.slice(),3)),this.setAttribute("uv",new et(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(x){const y=new I,_=new I,E=new I;for(let T=0;T<t.length;T+=3)f(t[T+0],y),f(t[T+1],_),f(t[T+2],E),l(y,_,E,x)}function l(x,y,_,E){const T=E+1,A=[];for(let P=0;P<=T;P++){A[P]=[];const S=x.clone().lerp(_,P/T),w=y.clone().lerp(_,P/T),L=T-P;for(let B=0;B<=L;B++)B===0&&P===T?A[P][B]=S:A[P][B]=S.clone().lerp(w,B/L)}for(let P=0;P<T;P++)for(let S=0;S<2*(T-P)-1;S++){const w=Math.floor(S/2);S%2===0?(u(A[P][w+1]),u(A[P+1][w]),u(A[P][w])):(u(A[P][w+1]),u(A[P+1][w+1]),u(A[P+1][w]))}}function c(x){const y=new I;for(let _=0;_<r.length;_+=3)y.x=r[_+0],y.y=r[_+1],y.z=r[_+2],y.normalize().multiplyScalar(x),r[_+0]=y.x,r[_+1]=y.y,r[_+2]=y.z}function h(){const x=new I;for(let y=0;y<r.length;y+=3){x.x=r[y+0],x.y=r[y+1],x.z=r[y+2];const _=m(x)/2/Math.PI+.5,E=p(x)/Math.PI+.5;o.push(_,1-E)}g(),d()}function d(){for(let x=0;x<o.length;x+=6){const y=o[x+0],_=o[x+2],E=o[x+4],T=Math.max(y,_,E),A=Math.min(y,_,E);T>.9&&A<.1&&(y<.2&&(o[x+0]+=1),_<.2&&(o[x+2]+=1),E<.2&&(o[x+4]+=1))}}function u(x){r.push(x.x,x.y,x.z)}function f(x,y){const _=x*3;y.x=e[_+0],y.y=e[_+1],y.z=e[_+2]}function g(){const x=new I,y=new I,_=new I,E=new I,T=new ue,A=new ue,P=new ue;for(let S=0,w=0;S<r.length;S+=9,w+=6){x.set(r[S+0],r[S+1],r[S+2]),y.set(r[S+3],r[S+4],r[S+5]),_.set(r[S+6],r[S+7],r[S+8]),T.set(o[w+0],o[w+1]),A.set(o[w+2],o[w+3]),P.set(o[w+4],o[w+5]),E.copy(x).add(y).add(_).divideScalar(3);const L=m(E);v(T,w+0,x,L),v(A,w+2,y,L),v(P,w+4,_,L)}}function v(x,y,_,E){E<0&&x.x===1&&(o[y]=x.x-1),_.x===0&&_.z===0&&(o[y]=E/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function p(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Rl(e.vertices,e.indices,e.radius,e.details)}}const Cr=new I,Ir=new I,Xo=new I,Pr=new rn;class Rp extends St{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){const i=Math.pow(10,4),r=Math.cos(ns*t),o=e.getIndex(),a=e.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],h=["a","b","c"],d=new Array(3),u={},f=[];for(let g=0;g<l;g+=3){o?(c[0]=o.getX(g),c[1]=o.getX(g+1),c[2]=o.getX(g+2)):(c[0]=g,c[1]=g+1,c[2]=g+2);const{a:v,b:m,c:p}=Pr;if(v.fromBufferAttribute(a,c[0]),m.fromBufferAttribute(a,c[1]),p.fromBufferAttribute(a,c[2]),Pr.getNormal(Xo),d[0]=`${Math.round(v.x*i)},${Math.round(v.y*i)},${Math.round(v.z*i)}`,d[1]=`${Math.round(m.x*i)},${Math.round(m.y*i)},${Math.round(m.z*i)}`,d[2]=`${Math.round(p.x*i)},${Math.round(p.y*i)},${Math.round(p.z*i)}`,!(d[0]===d[1]||d[1]===d[2]||d[2]===d[0]))for(let x=0;x<3;x++){const y=(x+1)%3,_=d[x],E=d[y],T=Pr[h[x]],A=Pr[h[y]],P=`${_}_${E}`,S=`${E}_${_}`;S in u&&u[S]?(Xo.dot(u[S].normal)<=r&&(f.push(T.x,T.y,T.z),f.push(A.x,A.y,A.z)),u[S]=null):P in u||(u[P]={index0:c[x],index1:c[y],normal:Xo.clone()})}}for(const g in u)if(u[g]){const{index0:v,index1:m}=u[g];Cr.fromBufferAttribute(a,v),Ir.fromBufferAttribute(a,m),f.push(Cr.x,Cr.y,Cr.z),f.push(Ir.x,Ir.y,Ir.z)}this.setAttribute("position",new et(f,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}class Hs extends Nc{constructor(e){super(e),this.uuid=an(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(new Nc().fromJSON(i))}return this}}const Cp={triangulate:function(s,e,t=2){const n=e&&e.length,i=n?e[0]*t:s.length;let r=_d(s,0,i,t,!0);const o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,d,u,f;if(n&&(r=Np(s,e,r,t)),s.length>80*t){a=c=s[0],l=h=s[1];for(let g=t;g<i;g+=t)d=s[g],u=s[g+1],d<a&&(a=d),u<l&&(l=u),d>c&&(c=d),u>h&&(h=u);f=Math.max(c-a,h-l),f=f!==0?32767/f:0}return Ks(r,o,t,a,l,f,0),o}};function _d(s,e,t,n,i){let r,o;if(i===Xp(s,e,t,n)>0)for(r=e;r<t;r+=n)o=Uc(r,s[r],s[r+1],o);else for(r=t-n;r>=e;r-=n)o=Uc(r,s[r],s[r+1],o);return o&&ao(o,o.next)&&($s(o),o=o.next),o}function Ai(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(ao(t,t.next)||_t(t.prev,t,t.next)===0)){if($s(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Ks(s,e,t,n,i,r,o){if(!s)return;!o&&r&&kp(s,n,i,r);let a=s,l,c;for(;s.prev!==s.next;){if(l=s.prev,c=s.next,r?Pp(s,n,i,r):Ip(s)){e.push(l.i/t|0),e.push(s.i/t|0),e.push(c.i/t|0),$s(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=Lp(Ai(s),e,t),Ks(s,e,t,n,i,r,2)):o===2&&Dp(s,e,t,n,i,r):Ks(Ai(s),e,t,n,i,r,1);break}}}function Ip(s){const e=s.prev,t=s,n=s.next;if(_t(e,t,n)>=0)return!1;const i=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=i<r?i<o?i:o:r<o?r:o,d=a<l?a<c?a:c:l<c?l:c,u=i>r?i>o?i:o:r>o?r:o,f=a>l?a>c?a:c:l>c?l:c;let g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=u&&g.y>=d&&g.y<=f&&Ji(i,a,r,l,o,c,g.x,g.y)&&_t(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Pp(s,e,t,n){const i=s.prev,r=s,o=s.next;if(_t(i,r,o)>=0)return!1;const a=i.x,l=r.x,c=o.x,h=i.y,d=r.y,u=o.y,f=a<l?a<c?a:c:l<c?l:c,g=h<d?h<u?h:u:d<u?d:u,v=a>l?a>c?a:c:l>c?l:c,m=h>d?h>u?h:u:d>u?d:u,p=Ka(f,g,e,t,n),x=Ka(v,m,e,t,n);let y=s.prevZ,_=s.nextZ;for(;y&&y.z>=p&&_&&_.z<=x;){if(y.x>=f&&y.x<=v&&y.y>=g&&y.y<=m&&y!==i&&y!==o&&Ji(a,h,l,d,c,u,y.x,y.y)&&_t(y.prev,y,y.next)>=0||(y=y.prevZ,_.x>=f&&_.x<=v&&_.y>=g&&_.y<=m&&_!==i&&_!==o&&Ji(a,h,l,d,c,u,_.x,_.y)&&_t(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;y&&y.z>=p;){if(y.x>=f&&y.x<=v&&y.y>=g&&y.y<=m&&y!==i&&y!==o&&Ji(a,h,l,d,c,u,y.x,y.y)&&_t(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;_&&_.z<=x;){if(_.x>=f&&_.x<=v&&_.y>=g&&_.y<=m&&_!==i&&_!==o&&Ji(a,h,l,d,c,u,_.x,_.y)&&_t(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Lp(s,e,t){let n=s;do{const i=n.prev,r=n.next.next;!ao(i,r)&&xd(i,n,n.next,r)&&js(i,r)&&js(r,i)&&(e.push(i.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),$s(n),$s(n.next),n=s=r),n=n.next}while(n!==s);return Ai(n)}function Dp(s,e,t,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Vp(o,a)){let l=Md(o,a);o=Ai(o,o.next),l=Ai(l,l.next),Ks(o,e,t,n,i,r,0),Ks(l,e,t,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function Np(s,e,t,n){const i=[];let r,o,a,l,c;for(r=0,o=e.length;r<o;r++)a=e[r]*n,l=r<o-1?e[r+1]*n:s.length,c=_d(s,a,l,n,!1),c===c.next&&(c.steiner=!0),i.push(Hp(c));for(i.sort(Up),r=0;r<i.length;r++)t=Fp(i[r],t);return t}function Up(s,e){return s.x-e.x}function Fp(s,e){const t=Op(s,e);if(!t)return e;const n=Md(t,s);return Ai(n,n.next),Ai(t,t.next)}function Op(s,e){let t=e,n=-1/0,i;const r=s.x,o=s.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){const u=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=r&&u>n&&(n=u,i=t.x<t.next.x?t:t.next,u===r))return i}t=t.next}while(t!==e);if(!i)return null;const a=i,l=i.x,c=i.y;let h=1/0,d;t=i;do r>=t.x&&t.x>=l&&r!==t.x&&Ji(o<c?r:n,o,l,c,o<c?n:r,o,t.x,t.y)&&(d=Math.abs(o-t.y)/(r-t.x),js(t,s)&&(d<h||d===h&&(t.x>i.x||t.x===i.x&&Bp(i,t)))&&(i=t,h=d)),t=t.next;while(t!==a);return i}function Bp(s,e){return _t(s.prev,s,e.prev)<0&&_t(e.next,s,s.next)<0}function kp(s,e,t,n){let i=s;do i.z===0&&(i.z=Ka(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,zp(i)}function zp(s){let e,t,n,i,r,o,a,l,c=1;do{for(t=s,s=null,r=null,o=0;t;){for(o++,n=t,a=0,e=0;e<c&&(a++,n=n.nextZ,!!n);e++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||t.z<=n.z)?(i=t,t=t.nextZ,a--):(i=n,n=n.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;t=n}r.nextZ=null,c*=2}while(o>1);return s}function Ka(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function Hp(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function Ji(s,e,t,n,i,r,o,a){return(i-o)*(e-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(i-o)*(n-a)}function Vp(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!Gp(s,e)&&(js(s,e)&&js(e,s)&&Wp(s,e)&&(_t(s.prev,s,e.prev)||_t(s,e.prev,e))||ao(s,e)&&_t(s.prev,s,s.next)>0&&_t(e.prev,e,e.next)>0)}function _t(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function ao(s,e){return s.x===e.x&&s.y===e.y}function xd(s,e,t,n){const i=Dr(_t(s,e,t)),r=Dr(_t(s,e,n)),o=Dr(_t(t,n,s)),a=Dr(_t(t,n,e));return!!(i!==r&&o!==a||i===0&&Lr(s,t,e)||r===0&&Lr(s,n,e)||o===0&&Lr(t,s,n)||a===0&&Lr(t,e,n))}function Lr(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function Dr(s){return s>0?1:s<0?-1:0}function Gp(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&xd(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function js(s,e){return _t(s.prev,s,s.next)<0?_t(s,e,s.next)>=0&&_t(s,s.prev,e)>=0:_t(s,e,s.prev)<0||_t(s,s.next,e)<0}function Wp(s,e){let t=s,n=!1;const i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function Md(s,e){const t=new ja(s.i,s.x,s.y),n=new ja(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Uc(s,e,t,n){const i=new ja(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function $s(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function ja(s,e,t){this.i=s,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Xp(s,e,t,n){let i=0;for(let r=e,o=t-n;r<t;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}class oi{static area(e){const t=e.length;let n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return oi.area(e)<0}static triangulateShape(e,t){const n=[],i=[],r=[];Fc(e),Oc(n,e);let o=e.length;t.forEach(Fc);for(let l=0;l<t.length;l++)i.push(o),o+=t[l].length,Oc(n,t[l]);const a=Cp.triangulate(n,i);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function Fc(s){const e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function Oc(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}class to extends St{constructor(e=new Hs([new ue(.5,.5),new ue(-.5,.5),new ue(-.5,-.5),new ue(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,i=[],r=[];for(let a=0,l=e.length;a<l;a++){const c=e[a];o(c)}this.setAttribute("position",new et(i,3)),this.setAttribute("uv",new et(r,2)),this.computeVertexNormals();function o(a){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1;let u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3;const p=t.extrudePath,x=t.UVGenerator!==void 0?t.UVGenerator:Yp;let y,_=!1,E,T,A,P;p&&(y=p.getSpacedPoints(h),_=!0,u=!1,E=p.computeFrenetFrames(h,!1),T=new I,A=new I,P=new I),u||(m=0,f=0,g=0,v=0);const S=a.extractPoints(c);let w=S.shape;const L=S.holes;if(!oi.isClockWise(w)){w=w.reverse();for(let ee=0,oe=L.length;ee<oe;ee++){const C=L[ee];oi.isClockWise(C)&&(L[ee]=C.reverse())}}const k=oi.triangulateShape(w,L),z=w;for(let ee=0,oe=L.length;ee<oe;ee++){const C=L[ee];w=w.concat(C)}function G(ee,oe,C){return oe||console.error("THREE.ExtrudeGeometry: vec does not exist"),ee.clone().addScaledVector(oe,C)}const W=w.length,Q=k.length;function H(ee,oe,C){let ie,K,ae;const ne=ee.x-oe.x,Re=ee.y-oe.y,pe=C.x-ee.x,R=C.y-ee.y,M=ne*ne+Re*Re,N=ne*R-Re*pe;if(Math.abs(N)>Number.EPSILON){const X=Math.sqrt(M),j=Math.sqrt(pe*pe+R*R),q=oe.x-Re/X,Me=oe.y+ne/X,me=C.x-R/j,we=C.y+pe/j,qe=((me-q)*R-(we-Me)*pe)/(ne*R-Re*pe);ie=q+ne*qe-ee.x,K=Me+Re*qe-ee.y;const re=ie*ie+K*K;if(re<=2)return new ue(ie,K);ae=Math.sqrt(re/2)}else{let X=!1;ne>Number.EPSILON?pe>Number.EPSILON&&(X=!0):ne<-Number.EPSILON?pe<-Number.EPSILON&&(X=!0):Math.sign(Re)===Math.sign(R)&&(X=!0),X?(ie=-Re,K=ne,ae=Math.sqrt(M)):(ie=ne,K=Re,ae=Math.sqrt(M/2))}return new ue(ie/ae,K/ae)}const se=[];for(let ee=0,oe=z.length,C=oe-1,ie=ee+1;ee<oe;ee++,C++,ie++)C===oe&&(C=0),ie===oe&&(ie=0),se[ee]=H(z[ee],z[C],z[ie]);const fe=[];let Ae,Ue=se.concat();for(let ee=0,oe=L.length;ee<oe;ee++){const C=L[ee];Ae=[];for(let ie=0,K=C.length,ae=K-1,ne=ie+1;ie<K;ie++,ae++,ne++)ae===K&&(ae=0),ne===K&&(ne=0),Ae[ie]=H(C[ie],C[ae],C[ne]);fe.push(Ae),Ue=Ue.concat(Ae)}for(let ee=0;ee<m;ee++){const oe=ee/m,C=f*Math.cos(oe*Math.PI/2),ie=g*Math.sin(oe*Math.PI/2)+v;for(let K=0,ae=z.length;K<ae;K++){const ne=G(z[K],se[K],ie);he(ne.x,ne.y,-C)}for(let K=0,ae=L.length;K<ae;K++){const ne=L[K];Ae=fe[K];for(let Re=0,pe=ne.length;Re<pe;Re++){const R=G(ne[Re],Ae[Re],ie);he(R.x,R.y,-C)}}}const Je=g+v;for(let ee=0;ee<W;ee++){const oe=u?G(w[ee],Ue[ee],Je):w[ee];_?(A.copy(E.normals[0]).multiplyScalar(oe.x),T.copy(E.binormals[0]).multiplyScalar(oe.y),P.copy(y[0]).add(A).add(T),he(P.x,P.y,P.z)):he(oe.x,oe.y,0)}for(let ee=1;ee<=h;ee++)for(let oe=0;oe<W;oe++){const C=u?G(w[oe],Ue[oe],Je):w[oe];_?(A.copy(E.normals[ee]).multiplyScalar(C.x),T.copy(E.binormals[ee]).multiplyScalar(C.y),P.copy(y[ee]).add(A).add(T),he(P.x,P.y,P.z)):he(C.x,C.y,d/h*ee)}for(let ee=m-1;ee>=0;ee--){const oe=ee/m,C=f*Math.cos(oe*Math.PI/2),ie=g*Math.sin(oe*Math.PI/2)+v;for(let K=0,ae=z.length;K<ae;K++){const ne=G(z[K],se[K],ie);he(ne.x,ne.y,d+C)}for(let K=0,ae=L.length;K<ae;K++){const ne=L[K];Ae=fe[K];for(let Re=0,pe=ne.length;Re<pe;Re++){const R=G(ne[Re],Ae[Re],ie);_?he(R.x,R.y+y[h-1].y,y[h-1].x+C):he(R.x,R.y,d+C)}}}J(),ce();function J(){const ee=i.length/3;if(u){let oe=0,C=W*oe;for(let ie=0;ie<Q;ie++){const K=k[ie];De(K[2]+C,K[1]+C,K[0]+C)}oe=h+m*2,C=W*oe;for(let ie=0;ie<Q;ie++){const K=k[ie];De(K[0]+C,K[1]+C,K[2]+C)}}else{for(let oe=0;oe<Q;oe++){const C=k[oe];De(C[2],C[1],C[0])}for(let oe=0;oe<Q;oe++){const C=k[oe];De(C[0]+W*h,C[1]+W*h,C[2]+W*h)}}n.addGroup(ee,i.length/3-ee,0)}function ce(){const ee=i.length/3;let oe=0;Te(z,oe),oe+=z.length;for(let C=0,ie=L.length;C<ie;C++){const K=L[C];Te(K,oe),oe+=K.length}n.addGroup(ee,i.length/3-ee,1)}function Te(ee,oe){let C=ee.length;for(;--C>=0;){const ie=C;let K=C-1;K<0&&(K=ee.length-1);for(let ae=0,ne=h+m*2;ae<ne;ae++){const Re=W*ae,pe=W*(ae+1),R=oe+ie+Re,M=oe+K+Re,N=oe+K+pe,X=oe+ie+pe;Fe(R,M,N,X)}}}function he(ee,oe,C){l.push(ee),l.push(oe),l.push(C)}function De(ee,oe,C){Ne(ee),Ne(oe),Ne(C);const ie=i.length/3,K=x.generateTopUV(n,i,ie-3,ie-2,ie-1);$e(K[0]),$e(K[1]),$e(K[2])}function Fe(ee,oe,C,ie){Ne(ee),Ne(oe),Ne(ie),Ne(oe),Ne(C),Ne(ie);const K=i.length/3,ae=x.generateSideWallUV(n,i,K-6,K-3,K-2,K-1);$e(ae[0]),$e(ae[1]),$e(ae[3]),$e(ae[1]),$e(ae[2]),$e(ae[3])}function Ne(ee){i.push(l[ee*3+0]),i.push(l[ee*3+1]),i.push(l[ee*3+2])}function $e(ee){r.push(ee.x),r.push(ee.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return qp(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,o=e.shapes.length;r<o;r++){const a=t[e.shapes[r]];n.push(a)}const i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new eo[i.type]().fromJSON(i)),new to(n,e.options)}}const Yp={generateTopUV:function(s,e,t,n,i){const r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[i*3],h=e[i*3+1];return[new ue(r,o),new ue(a,l),new ue(c,h)]},generateSideWallUV:function(s,e,t,n,i,r){const o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],d=e[n*3+2],u=e[i*3],f=e[i*3+1],g=e[i*3+2],v=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new ue(o,1-l),new ue(c,1-d),new ue(u,1-g),new ue(v,1-p)]:[new ue(a,1-l),new ue(h,1-d),new ue(f,1-g),new ue(m,1-p)]}};function qp(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class wt extends Rl{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new wt(e.radius,e.detail)}}class zn extends St{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,d=e/a,u=t/l,f=[],g=[],v=[],m=[];for(let p=0;p<h;p++){const x=p*u-o;for(let y=0;y<c;y++){const _=y*d-r;g.push(_,-x,0),v.push(0,0,1),m.push(y/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let x=0;x<a;x++){const y=x+c*p,_=x+c*(p+1),E=x+1+c*(p+1),T=x+1+c*p;f.push(y,_,T),f.push(_,E,T)}this.setIndex(f),this.setAttribute("position",new et(g,3)),this.setAttribute("normal",new et(v,3)),this.setAttribute("uv",new et(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new zn(e.width,e.height,e.widthSegments,e.heightSegments)}}class Et extends St{constructor(e=.5,t=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);const a=[],l=[],c=[],h=[];let d=e;const u=(t-e)/i,f=new I,g=new ue;for(let v=0;v<=i;v++){for(let m=0;m<=n;m++){const p=r+m/n*o;f.x=d*Math.cos(p),f.y=d*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,h.push(g.x,g.y)}d+=u}for(let v=0;v<i;v++){const m=v*(n+1);for(let p=0;p<n;p++){const x=p+m,y=x,_=x+n+1,E=x+n+2,T=x+1;a.push(y,_,T),a.push(_,E,T)}}this.setIndex(a),this.setAttribute("position",new et(l,3)),this.setAttribute("normal",new et(c,3)),this.setAttribute("uv",new et(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Et(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Cl extends St{constructor(e=new Hs([new ue(0,.5),new ue(-.5,-.5),new ue(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const n=[],i=[],r=[],o=[];let a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new et(i,3)),this.setAttribute("normal",new et(r,3)),this.setAttribute("uv",new et(o,2));function c(h){const d=i.length/3,u=h.extractPoints(t);let f=u.shape;const g=u.holes;oi.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,p=g.length;m<p;m++){const x=g[m];oi.isClockWise(x)===!0&&(g[m]=x.reverse())}const v=oi.triangulateShape(f,g);for(let m=0,p=g.length;m<p;m++){const x=g[m];f=f.concat(x)}for(let m=0,p=f.length;m<p;m++){const x=f[m];i.push(x.x,x.y,0),r.push(0,0,1),o.push(x.x,x.y)}for(let m=0,p=v.length;m<p;m++){const x=v[m],y=x[0]+d,_=x[1]+d,E=x[2]+d;n.push(y,_,E),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return Kp(t,e)}static fromJSON(e,t){const n=[];for(let i=0,r=e.shapes.length;i<r;i++){const o=t[e.shapes[i]];n.push(o)}return new Cl(n,e.curveSegments)}}function Kp(s,e){if(e.shapes=[],Array.isArray(s))for(let t=0,n=s.length;t<n;t++){const i=s[t];e.shapes.push(i.uuid)}else e.shapes.push(s.uuid);return e}class rt extends St{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const h=[],d=new I,u=new I,f=[],g=[],v=[],m=[];for(let p=0;p<=n;p++){const x=[],y=p/n;let _=0;p===0&&o===0?_=.5/t:p===n&&l===Math.PI&&(_=-.5/t);for(let E=0;E<=t;E++){const T=E/t;d.x=-e*Math.cos(i+T*r)*Math.sin(o+y*a),d.y=e*Math.cos(o+y*a),d.z=e*Math.sin(i+T*r)*Math.sin(o+y*a),g.push(d.x,d.y,d.z),u.copy(d).normalize(),v.push(u.x,u.y,u.z),m.push(T+_,1-y),x.push(c++)}h.push(x)}for(let p=0;p<n;p++)for(let x=0;x<t;x++){const y=h[p][x+1],_=h[p][x],E=h[p+1][x],T=h[p+1][x+1];(p!==0||o>0)&&f.push(y,_,T),(p!==n-1||l<Math.PI)&&f.push(_,E,T)}this.setIndex(f),this.setAttribute("position",new et(g,3)),this.setAttribute("normal",new et(v,3)),this.setAttribute("uv",new et(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new rt(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Dt extends St{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const o=[],a=[],l=[],c=[],h=new I,d=new I,u=new I;for(let f=0;f<=n;f++)for(let g=0;g<=i;g++){const v=g/i*r,m=f/n*Math.PI*2;d.x=(e+t*Math.cos(m))*Math.cos(v),d.y=(e+t*Math.cos(m))*Math.sin(v),d.z=t*Math.sin(m),a.push(d.x,d.y,d.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),u.subVectors(d,h).normalize(),l.push(u.x,u.y,u.z),c.push(g/i),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=i;g++){const v=(i+1)*f+g-1,m=(i+1)*(f-1)+g-1,p=(i+1)*(f-1)+g,x=(i+1)*f+g;o.push(v,m,x),o.push(m,p,x)}this.setIndex(o),this.setAttribute("position",new et(a,3)),this.setAttribute("normal",new et(l,3)),this.setAttribute("uv",new et(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Dt(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class no extends St{constructor(e=new Qr(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),t=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:r};const o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new I,l=new I,c=new ue;let h=new I;const d=[],u=[],f=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new et(d,3)),this.setAttribute("normal",new et(u,3)),this.setAttribute("uv",new et(f,2));function v(){for(let y=0;y<t;y++)m(y);m(r===!1?t:0),x(),p()}function m(y){h=e.getPointAt(y/t,h);const _=o.normals[y],E=o.binormals[y];for(let T=0;T<=i;T++){const A=T/i*Math.PI*2,P=Math.sin(A),S=-Math.cos(A);l.x=S*_.x+P*E.x,l.y=S*_.y+P*E.y,l.z=S*_.z+P*E.z,l.normalize(),u.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,d.push(a.x,a.y,a.z)}}function p(){for(let y=1;y<=t;y++)for(let _=1;_<=i;_++){const E=(i+1)*(y-1)+(_-1),T=(i+1)*y+(_-1),A=(i+1)*y+_,P=(i+1)*(y-1)+_;g.push(E,T,P),g.push(T,A,P)}}function x(){for(let y=0;y<=t;y++)for(let _=0;_<=i;_++)c.x=y/t,c.y=_/i,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new no(new eo[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class jp extends vn{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new ve(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}}class pt extends vn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ve(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ed,this.normalScale=new ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Tn extends pt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ue(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ze(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ve(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ve(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ve(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class $p extends vn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=af,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Zp extends vn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function Nr(s,e,t){return!s||!t&&s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Jp(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Qp(s){function e(i,r){return s[i]-s[r]}const t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Bc(s,e,t){const n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){const a=t[r]*e;for(let l=0;l!==e;++l)i[o++]=s[a+l]}return i}function wd(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push.apply(t,o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}class er{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,i=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break t}o=t.length;break n}if(!(e>=r)){const a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){const a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class em extends er{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:$i,endingEnd:$i}}intervalChanged_(e,t,n){const i=this.parameterPositions;let r=e-2,o=e+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Zi:r=e,a=2*t-n;break;case Kr:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Zi:o=e,l=2*n-t;break;case Kr:o=1,l=n+i[1]-i[0];break;default:o=e-1,l=t}const c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,g=(n-t)/(i-t),v=g*g,m=v*g,p=-u*m+2*u*v-u*g,x=(1+u)*m+(-1.5-2*u)*v+(-.5+u)*g+1,y=(-1-f)*m+(1.5+f)*v+.5*g,_=f*m-f*v;for(let E=0;E!==a;++E)r[E]=p*o[h+E]+x*o[c+E]+y*o[l+E]+_*o[d+E];return r}}class Sd extends er{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(i-t),d=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*d+o[l+u]*h;return r}}class tm extends er{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class En{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Nr(t,this.TimeBufferType),this.values=Nr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Nr(e.times,Array),values:Nr(e.values,Array)};const i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new tm(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Sd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new em(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Xs:t=this.InterpolantFactoryMethodDiscrete;break;case Ys:t=this.InterpolantFactoryMethodLinear;break;case yo:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Xs;case this.InterpolantFactoryMethodLinear:return Ys;case this.InterpolantFactoryMethodSmooth:return yo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){const n=this.times,i=n.length;let r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);const a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){const l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(i!==void 0&&Jp(i))for(let a=0,l=i.length;a!==l;++a){const c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===yo,r=e.length-1;let o=1;for(let a=1;a<r;++a){let l=!1;const c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(i)l=!0;else{const d=a*n,u=d-n,f=d+n;for(let g=0;g!==n;++g){const v=t[d+g];if(v!==t[u+g]||v!==t[f+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];const d=a*n,u=o*n;for(let f=0;f!==n;++f)t[u+f]=t[d+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}}En.prototype.TimeBufferType=Float32Array;En.prototype.ValueBufferType=Float32Array;En.prototype.DefaultInterpolation=Ys;class _s extends En{constructor(e,t,n){super(e,t,n)}}_s.prototype.ValueTypeName="bool";_s.prototype.ValueBufferType=Array;_s.prototype.DefaultInterpolation=Xs;_s.prototype.InterpolantFactoryMethodLinear=void 0;_s.prototype.InterpolantFactoryMethodSmooth=void 0;class bd extends En{}bd.prototype.ValueTypeName="color";class ps extends En{}ps.prototype.ValueTypeName="number";class nm extends er{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(i-t);let c=e*a;for(let h=c+a;c!==h;c+=4)gn.slerpFlat(r,0,o,c-a,o,c,l);return r}}class ms extends En{InterpolantFactoryMethodLinear(e){return new nm(this.times,this.values,this.getValueSize(),e)}}ms.prototype.ValueTypeName="quaternion";ms.prototype.InterpolantFactoryMethodSmooth=void 0;class xs extends En{constructor(e,t,n){super(e,t,n)}}xs.prototype.ValueTypeName="string";xs.prototype.ValueBufferType=Array;xs.prototype.DefaultInterpolation=Xs;xs.prototype.InterpolantFactoryMethodLinear=void 0;xs.prototype.InterpolantFactoryMethodSmooth=void 0;class gs extends En{}gs.prototype.ValueTypeName="vector";class $a{constructor(e="",t=-1,n=[],i=yl){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=an(),this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(sm(n[o]).scale(i));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){const t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=n.length;r!==o;++r)t.push(En.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){const r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);const h=Qp(l);l=Bc(l,1,h),c=Bc(c,1,h),!i&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new ps(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){const c=e[a],h=c.name.match(r);if(h&&h.length>1){const d=h[1];let u=i[d];u||(i[d]=u=[]),u.push(c)}}const o=[];for(const a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(d,u,f,g,v){if(f.length!==0){const m=[],p=[];wd(f,m,p,g),m.length!==0&&v.push(new d(u,m,p))}},i=[],r=e.name||"default",o=e.fps||30,a=e.blendMode;let l=e.length||-1;const c=e.hierarchy||[];for(let d=0;d<c.length;d++){const u=c[d].keys;if(!(!u||u.length===0))if(u[0].morphTargets){const f={};let g;for(g=0;g<u.length;g++)if(u[g].morphTargets)for(let v=0;v<u[g].morphTargets.length;v++)f[u[g].morphTargets[v]]=-1;for(const v in f){const m=[],p=[];for(let x=0;x!==u[g].morphTargets.length;++x){const y=u[g];m.push(y.time),p.push(y.morphTarget===v?1:0)}i.push(new ps(".morphTargetInfluence["+v+"]",m,p))}l=f.length*o}else{const f=".bones["+t[d].name+"]";n(gs,f+".position",u,"pos",i),n(ms,f+".quaternion",u,"rot",i),n(gs,f+".scale",u,"scl",i)}}return i.length===0?null:new this(r,l,i,a)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,i=e.length;n!==i;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function im(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ps;case"vector":case"vector2":case"vector3":case"vector4":return gs;case"color":return bd;case"quaternion":return ms;case"bool":case"boolean":return _s;case"string":return xs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function sm(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=im(s.type);if(s.times===void 0){const t=[],n=[];wd(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}const ni={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class rm{constructor(e,t,n){const i=this;let r=!1,o=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){const d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){const f=c[d],g=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}}const om=new rm;class Ms{constructor(e){this.manager=e!==void 0?e:om,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}Ms.DEFAULT_MATERIAL_NAME="__DEFAULT";const Dn={};class am extends Error{constructor(e,t){super(e),this.response=t}}class Td extends Ms{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=ni.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Dn[e]!==void 0){Dn[e].push({onLoad:t,onProgress:n,onError:i});return}Dn[e]=[],Dn[e].push({onLoad:t,onProgress:n,onError:i});const o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const h=Dn[e],d=c.body.getReader(),u=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=u?parseInt(u):0,g=f!==0;let v=0;const m=new ReadableStream({start(p){x();function x(){d.read().then(({done:y,value:_})=>{if(y)p.close();else{v+=_.byteLength;const E=new ProgressEvent("progress",{lengthComputable:g,loaded:v,total:f});for(let T=0,A=h.length;T<A;T++){const P=h[T];P.onProgress&&P.onProgress(E)}p.enqueue(_),x()}},y=>{p.error(y)})}}});return new Response(m)}else throw new am(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a===void 0)return c.text();{const d=/charset="?([^;"\s]*)"?/i.exec(a),u=d&&d[1]?d[1].toLowerCase():void 0,f=new TextDecoder(u);return c.arrayBuffer().then(g=>f.decode(g))}}}).then(c=>{ni.add(e,c);const h=Dn[e];delete Dn[e];for(let d=0,u=h.length;d<u;d++){const f=h[d];f.onLoad&&f.onLoad(c)}}).catch(c=>{const h=Dn[e];if(h===void 0)throw this.manager.itemError(e),c;delete Dn[e];for(let d=0,u=h.length;d<u;d++){const f=h[d];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}}class lm extends Ms{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=ni.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;const a=qs("img");function l(){h(),ni.add(e,this),t&&t(this),r.manager.itemEnd(e)}function c(d){h(),i&&i(d),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}}class cm extends Ms{constructor(e){super(e)}load(e,t,n,i){const r=new Pt,o=new lm(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}}class lo extends vt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ve(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class hm extends lo{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(vt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ve(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Yo=new We,kc=new I,zc=new I;class Il{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ue(512,512),this.map=null,this.mapPass=null,this.matrix=new We,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Sl,this._frameExtents=new ue(1,1),this._viewportCount=1,this._viewports=[new ot(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;kc.setFromMatrixPosition(e.matrixWorld),t.position.copy(kc),zc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(zc),t.updateMatrixWorld(),Yo.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Yo),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Yo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class dm extends Il{constructor(){super(new Yt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){const t=this.camera,n=us*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class um extends lo{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(vt.DEFAULT_UP),this.updateMatrix(),this.target=new vt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new dm}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const Hc=new We,Ls=new I,qo=new I;class fm extends Il{constructor(){super(new Yt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ue(4,2),this._viewportCount=6,this._viewports=[new ot(2,1,1,1),new ot(0,1,1,1),new ot(3,1,1,1),new ot(1,1,1,1),new ot(3,0,1,1),new ot(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Ls.setFromMatrixPosition(e.matrixWorld),n.position.copy(Ls),qo.copy(n.position),qo.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(qo),n.updateMatrixWorld(),i.makeTranslation(-Ls.x,-Ls.y,-Ls.z),Hc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Hc)}}class pm extends lo{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new fm}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class co extends cd{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-e,o=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class mm extends Il{constructor(){super(new co(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Za extends lo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(vt.DEFAULT_UP),this.updateMatrix(),this.target=new vt,this.shadow=new mm}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Vs{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class gm extends Ms{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=ni.get(e);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{t&&t(c),r.manager.itemEnd(e)}).catch(c=>{i&&i(c)});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}const a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;const l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return ni.add(e,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){i&&i(c),ni.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});ni.add(e,l),r.manager.itemStart(e)}}class vm extends Yt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class ym{constructor(e,t,n){this.binding=e,this.valueSize=n;let i,r,o;switch(t){case"quaternion":i=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){const n=this.buffer,i=this.valueSize,r=e*i+i;let o=this.cumulativeWeight;if(o===0){for(let a=0;a!==i;++a)n[r+a]=n[a];o=t}else{o+=t;const a=t/o;this._mixBufferRegion(n,r,0,a,i)}this.cumulativeWeight=o}accumulateAdditive(e){const t=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,i,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){const t=this.valueSize,n=this.buffer,i=e*t+t,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){const l=t*this._origIndex;this._mixBufferRegion(n,i,l,1-r,t)}o>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){a.setValue(n,i);break}}saveOriginalState(){const e=this.binding,t=this.buffer,n=this.valueSize,i=n*this._origIndex;e.getValue(t,i);for(let r=n,o=i;r!==o;++r)t[r]=t[i+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){const e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){const e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){const e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,i,r){if(i>=.5)for(let o=0;o!==r;++o)e[t+o]=e[n+o]}_slerp(e,t,n,i){gn.slerpFlat(e,t,e,t,e,n,i)}_slerpAdditive(e,t,n,i,r){const o=this._workIndex*r;gn.multiplyQuaternionsFlat(e,o,e,t,e,n),gn.slerpFlat(e,t,e,t,e,o,i)}_lerp(e,t,n,i,r){const o=1-i;for(let a=0;a!==r;++a){const l=t+a;e[l]=e[l]*o+e[n+a]*i}}_lerpAdditive(e,t,n,i,r){for(let o=0;o!==r;++o){const a=t+o;e[a]=e[a]+e[n+o]*i}}}const Pl="\\[\\]\\.:\\/",_m=new RegExp("["+Pl+"]","g"),Ll="[^"+Pl+"]",xm="[^"+Pl.replace("\\.","")+"]",Mm=/((?:WC+[\/:])*)/.source.replace("WC",Ll),wm=/(WCOD+)?/.source.replace("WCOD",xm),Sm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ll),bm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ll),Tm=new RegExp("^"+Mm+wm+Sm+bm+"$"),Em=["material","materials","bones","map"];class Am{constructor(e,t,n){const i=n||ct.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class ct{constructor(e,t,n){this.path=t,this.parsedPath=n||ct.parseTrackName(t),this.node=ct.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new ct.Composite(e,t,n):new ct(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(_m,"")}static parseTrackName(e){const t=Tm.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const r=n.nodeName.substring(i+1);Em.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let o=0;o<r.length;o++){const a=r[o];if(a.name===t||a.uuid===t)return a;const l=n(a.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,i=t.propertyName;let r=t.propertyIndex;if(e||(e=ct.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}const o=e[i];if(o===void 0){const c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}ct.Composite=Am;ct.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ct.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ct.prototype.GetterByBindingType=[ct.prototype._getValue_direct,ct.prototype._getValue_array,ct.prototype._getValue_arrayElement,ct.prototype._getValue_toArray];ct.prototype.SetterByBindingTypeAndVersioning=[[ct.prototype._setValue_direct,ct.prototype._setValue_direct_setNeedsUpdate,ct.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ct.prototype._setValue_array,ct.prototype._setValue_array_setNeedsUpdate,ct.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ct.prototype._setValue_arrayElement,ct.prototype._setValue_arrayElement_setNeedsUpdate,ct.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ct.prototype._setValue_fromArray,ct.prototype._setValue_fromArray_setNeedsUpdate,ct.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class Rm{constructor(e,t,n=null,i=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=i;const r=t.tracks,o=r.length,a=new Array(o),l={endingStart:$i,endingEnd:$i};for(let c=0;c!==o;++c){const h=r[c].createInterpolant(null);a[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=Ga,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n){if(e.fadeOut(t),this.fadeIn(t),n){const i=this._clip.duration,r=e._clip.duration,o=r/i,a=i/r;e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n){return e.crossFadeFrom(this,t,n)}stopFading(){const e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){const i=this._mixer,r=i.time,o=this.timeScale;let a=this._timeScaleInterpolant;a===null&&(a=i._lendControlInterpolant(),this._timeScaleInterpolant=a);const l=a.parameterPositions,c=a.sampleValues;return l[0]=r,l[1]=r+n,c[0]=e/o,c[1]=t/o,this}stopWarping(){const e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,i){if(!this.enabled){this._updateWeight(e);return}const r=this._startTime;if(r!==null){const l=(e-r)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);const o=this._updateTime(t),a=this._updateWeight(e);if(a>0){const l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case rf:for(let h=0,d=l.length;h!==d;++h)l[h].evaluate(o),c[h].accumulateAdditive(a);break;case yl:default:for(let h=0,d=l.length;h!==d;++h)l[h].evaluate(o),c[h].accumulate(i,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;const n=this._weightInterpolant;if(n!==null){const i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;const n=this._timeScaleInterpolant;if(n!==null){const i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){const t=this._clip.duration,n=this.loop;let i=this.time+e,r=this._loopCount;const o=n===sf;if(e===0)return r===-1?i:o&&(r&1)===1?t-i:i;if(n===nf){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(i>=t)i=t;else if(i<0)i=0;else{this.time=i;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),i>=t||i<0){const a=Math.floor(i/t);i-=t*a,r+=Math.abs(a);const l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=e>0?t:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){const c=e<0;this._setEndings(c,!c,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=i;if(o&&(r&1)===1)return t-i}return i}_setEndings(e,t,n){const i=this._interpolantSettings;n?(i.endingStart=Zi,i.endingEnd=Zi):(e?i.endingStart=this.zeroSlopeAtStart?Zi:$i:i.endingStart=Kr,t?i.endingEnd=this.zeroSlopeAtEnd?Zi:$i:i.endingEnd=Kr)}_scheduleFading(e,t,n){const i=this._mixer,r=i.time;let o=this._weightInterpolant;o===null&&(o=i._lendControlInterpolant(),this._weightInterpolant=o);const a=o.parameterPositions,l=o.sampleValues;return a[0]=r,l[0]=t,a[1]=r+e,l[1]=n,this}}const Cm=new Float32Array(1);class Im extends Ci{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){const n=e._localRoot||this._root,i=e._clip.tracks,r=i.length,o=e._propertyBindings,a=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName;let h=c[l];h===void 0&&(h={},c[l]=h);for(let d=0;d!==r;++d){const u=i[d],f=u.name;let g=h[f];if(g!==void 0)++g.referenceCount,o[d]=g;else{if(g=o[d],g!==void 0){g._cacheIndex===null&&(++g.referenceCount,this._addInactiveBinding(g,l,f));continue}const v=t&&t._propertyBindings[d].binding.parsedPath;g=new ym(ct.create(n,f,v),u.ValueTypeName,u.getValueSize()),++g.referenceCount,this._addInactiveBinding(g,l,f),o[d]=g}a[d].resultBuffer=g.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){const n=(e._localRoot||this._root).uuid,i=e._clip.uuid,r=this._actionsByClip[i];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,i,n)}const t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){const r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){const t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){const r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;const e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){const t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){const i=this._actions,r=this._actionsByClip;let o=r[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=o;else{const a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=i.length,i.push(e),o.actionByRoot[n]=e}_removeInactiveAction(e){const t=this._actions,n=t[t.length-1],i=e._cacheIndex;n._cacheIndex=i,t[i]=n,t.pop(),e._cacheIndex=null;const r=e._clip.uuid,o=this._actionsByClip,a=o[r],l=a.knownActions,c=l[l.length-1],h=e._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),e._byClipCacheIndex=null;const d=a.actionByRoot,u=(e._localRoot||this._root).uuid;delete d[u],l.length===0&&delete o[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){const t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){const r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){const t=this._actions,n=e._cacheIndex,i=this._nActiveActions++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){const t=this._actions,n=e._cacheIndex,i=--this._nActiveActions,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){const i=this._bindingsByRootAndName,r=this._bindings;let o=i[t];o===void 0&&(o={},i[t]=o),o[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){const t=this._bindings,n=e.binding,i=n.rootNode.uuid,r=n.path,o=this._bindingsByRootAndName,a=o[i],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete a[r],Object.keys(a).length===0&&delete o[i]}_lendBinding(e){const t=this._bindings,n=e._cacheIndex,i=this._nActiveBindings++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){const t=this._bindings,n=e._cacheIndex,i=--this._nActiveBindings,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){const e=this._controlInterpolants,t=this._nActiveControlInterpolants++;let n=e[t];return n===void 0&&(n=new Sd(new Float32Array(2),new Float32Array(2),1,Cm),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){const t=this._controlInterpolants,n=e.__cacheIndex,i=--this._nActiveControlInterpolants,r=t[i];e.__cacheIndex=i,t[i]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){const i=t||this._root,r=i.uuid;let o=typeof e=="string"?$a.findByName(i,e):e;const a=o!==null?o.uuid:e,l=this._actionsByClip[a];let c=null;if(n===void 0&&(o!==null?n=o.blendMode:n=yl),l!==void 0){const d=l.actionByRoot[r];if(d!==void 0&&d.blendMode===n)return d;c=l.knownActions[0],o===null&&(o=c._clip)}if(o===null)return null;const h=new Rm(this,o,t,n);return this._bindAction(h,c),this._addInactiveAction(h,a,r),h}existingAction(e,t){const n=t||this._root,i=n.uuid,r=typeof e=="string"?$a.findByName(n,e):e,o=r?r.uuid:e,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[i]||null}stopAllAction(){const e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;const t=this._actions,n=this._nActiveActions,i=this.time+=e,r=Math.sign(e),o=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(i,e,r,o);const a=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)a[c].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){const t=this._actions,n=e.uuid,i=this._actionsByClip,r=i[n];if(r!==void 0){const o=r.knownActions;for(let a=0,l=o.length;a!==l;++a){const c=o[a];this._deactivateAction(c);const h=c._cacheIndex,d=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,d._cacheIndex=h,t[h]=d,t.pop(),this._removeInactiveBindingsForAction(c)}delete i[n]}}uncacheRoot(e){const t=e.uuid,n=this._actionsByClip;for(const o in n){const a=n[o].actionByRoot,l=a[t];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}const i=this._bindingsByRootAndName,r=i[t];if(r!==void 0)for(const o in r){const a=r[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){const n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}}const Vc=new We;class Pm{constructor(e,t,n=0,i=1/0){this.ray=new Qs(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new xl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Vc.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Vc),this}intersectObject(e,t=!0,n=[]){return Ja(e,this,n,t),n.sort(Gc),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)Ja(e[i],this,n,t);return n.sort(Gc),n}}function Gc(s,e){return s.distance-e.distance}function Ja(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){const r=s.children;for(let o=0,a=r.length;o<a;o++)Ja(r[o],e,t,!0)}}function Wc(s,e,t,n){const i=Lm(n);switch(t){case qh:return s*e;case jh:return s*e;case $h:return s*e*2;case pl:return s*e/i.components*i.byteLength;case ml:return s*e/i.components*i.byteLength;case Zh:return s*e*2/i.components*i.byteLength;case gl:return s*e*2/i.components*i.byteLength;case Kh:return s*e*3/i.components*i.byteLength;case on:return s*e*4/i.components*i.byteLength;case vl:return s*e*4/i.components*i.byteLength;case Hr:case Vr:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Gr:case Wr:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case ya:case xa:return Math.max(s,16)*Math.max(e,8)/4;case va:case _a:return Math.max(s,8)*Math.max(e,8)/2;case Ma:case wa:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Sa:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case ba:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Ta:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Ea:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Aa:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Ra:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Ca:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Ia:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Pa:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case La:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Da:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Na:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Ua:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Fa:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Oa:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Xr:case Ba:case ka:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Jh:case za:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Ha:case Va:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Lm(s){switch(s){case Gn:case Wh:return{byteLength:1,components:1};case Ws:case Xh:case Js:return{byteLength:2,components:1};case ul:case fl:return{byteLength:2,components:4};case Ti:case dl:case pn:return{byteLength:4,components:1};case Yh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:hl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=hl);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Ed(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function Dm(s){const e=new WeakMap;function t(a,l){const c=a.array,h=a.usage,d=c.byteLength,u=s.createBuffer();s.bindBuffer(l,u),s.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){const h=l.array,d=l.updateRanges;if(s.bindBuffer(c,a),d.length===0)s.bufferSubData(c,0,h);else{d.sort((f,g)=>f.start-g.start);let u=0;for(let f=1;f<d.length;f++){const g=d[u],v=d[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++u,d[u]=v)}d.length=u+1;for(let f=0,g=d.length;f<g;f++){const v=d[f];s.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(s.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:r,update:o}}var Nm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Um=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Fm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Om=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Bm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,km=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,zm=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Hm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Vm=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Gm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Wm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Xm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ym=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,qm=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Km=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,jm=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,$m=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Zm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Jm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Qm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,eg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,tg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ng=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,ig=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,sg=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,rg=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,og=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ag=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,lg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,cg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,hg="gl_FragColor = linearToOutputTexel( gl_FragColor );",dg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ug=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,fg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,pg=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,mg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,gg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,vg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,yg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,_g=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,xg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Mg=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,wg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Sg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,bg=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Tg=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Eg=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Ag=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Rg=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Cg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ig=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Pg=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Lg=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Dg=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Ng=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Ug=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Fg=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Og=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bg=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,kg=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,zg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Hg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Vg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Gg=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Wg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Xg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Yg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,qg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Kg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jg=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,$g=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Jg=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Qg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,e0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,t0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,n0=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,i0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,s0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,r0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,o0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,a0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,l0=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,c0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,h0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,d0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,u0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,f0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,p0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,m0=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,g0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,v0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,y0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,_0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,x0=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,M0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,w0=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,S0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,b0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,T0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,E0=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,A0=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,R0=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,C0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,I0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,P0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,L0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const D0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,N0=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,U0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,F0=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,O0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,B0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,k0=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,z0=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,H0=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,V0=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,G0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,W0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,X0=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Y0=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,q0=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,K0=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,j0=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,$0=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Z0=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,J0=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Q0=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,ev=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,tv=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,nv=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,iv=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,sv=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,rv=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ov=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,av=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,lv=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,cv=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,hv=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,dv=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,uv=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,je={alphahash_fragment:Nm,alphahash_pars_fragment:Um,alphamap_fragment:Fm,alphamap_pars_fragment:Om,alphatest_fragment:Bm,alphatest_pars_fragment:km,aomap_fragment:zm,aomap_pars_fragment:Hm,batching_pars_vertex:Vm,batching_vertex:Gm,begin_vertex:Wm,beginnormal_vertex:Xm,bsdfs:Ym,iridescence_fragment:qm,bumpmap_pars_fragment:Km,clipping_planes_fragment:jm,clipping_planes_pars_fragment:$m,clipping_planes_pars_vertex:Zm,clipping_planes_vertex:Jm,color_fragment:Qm,color_pars_fragment:eg,color_pars_vertex:tg,color_vertex:ng,common:ig,cube_uv_reflection_fragment:sg,defaultnormal_vertex:rg,displacementmap_pars_vertex:og,displacementmap_vertex:ag,emissivemap_fragment:lg,emissivemap_pars_fragment:cg,colorspace_fragment:hg,colorspace_pars_fragment:dg,envmap_fragment:ug,envmap_common_pars_fragment:fg,envmap_pars_fragment:pg,envmap_pars_vertex:mg,envmap_physical_pars_fragment:Eg,envmap_vertex:gg,fog_vertex:vg,fog_pars_vertex:yg,fog_fragment:_g,fog_pars_fragment:xg,gradientmap_pars_fragment:Mg,lightmap_pars_fragment:wg,lights_lambert_fragment:Sg,lights_lambert_pars_fragment:bg,lights_pars_begin:Tg,lights_toon_fragment:Ag,lights_toon_pars_fragment:Rg,lights_phong_fragment:Cg,lights_phong_pars_fragment:Ig,lights_physical_fragment:Pg,lights_physical_pars_fragment:Lg,lights_fragment_begin:Dg,lights_fragment_maps:Ng,lights_fragment_end:Ug,logdepthbuf_fragment:Fg,logdepthbuf_pars_fragment:Og,logdepthbuf_pars_vertex:Bg,logdepthbuf_vertex:kg,map_fragment:zg,map_pars_fragment:Hg,map_particle_fragment:Vg,map_particle_pars_fragment:Gg,metalnessmap_fragment:Wg,metalnessmap_pars_fragment:Xg,morphinstance_vertex:Yg,morphcolor_vertex:qg,morphnormal_vertex:Kg,morphtarget_pars_vertex:jg,morphtarget_vertex:$g,normal_fragment_begin:Zg,normal_fragment_maps:Jg,normal_pars_fragment:Qg,normal_pars_vertex:e0,normal_vertex:t0,normalmap_pars_fragment:n0,clearcoat_normal_fragment_begin:i0,clearcoat_normal_fragment_maps:s0,clearcoat_pars_fragment:r0,iridescence_pars_fragment:o0,opaque_fragment:a0,packing:l0,premultiplied_alpha_fragment:c0,project_vertex:h0,dithering_fragment:d0,dithering_pars_fragment:u0,roughnessmap_fragment:f0,roughnessmap_pars_fragment:p0,shadowmap_pars_fragment:m0,shadowmap_pars_vertex:g0,shadowmap_vertex:v0,shadowmask_pars_fragment:y0,skinbase_vertex:_0,skinning_pars_vertex:x0,skinning_vertex:M0,skinnormal_vertex:w0,specularmap_fragment:S0,specularmap_pars_fragment:b0,tonemapping_fragment:T0,tonemapping_pars_fragment:E0,transmission_fragment:A0,transmission_pars_fragment:R0,uv_pars_fragment:C0,uv_pars_vertex:I0,uv_vertex:P0,worldpos_vertex:L0,background_vert:D0,background_frag:N0,backgroundCube_vert:U0,backgroundCube_frag:F0,cube_vert:O0,cube_frag:B0,depth_vert:k0,depth_frag:z0,distanceRGBA_vert:H0,distanceRGBA_frag:V0,equirect_vert:G0,equirect_frag:W0,linedashed_vert:X0,linedashed_frag:Y0,meshbasic_vert:q0,meshbasic_frag:K0,meshlambert_vert:j0,meshlambert_frag:$0,meshmatcap_vert:Z0,meshmatcap_frag:J0,meshnormal_vert:Q0,meshnormal_frag:ev,meshphong_vert:tv,meshphong_frag:nv,meshphysical_vert:iv,meshphysical_frag:sv,meshtoon_vert:rv,meshtoon_frag:ov,points_vert:av,points_frag:lv,shadow_vert:cv,shadow_frag:hv,sprite_vert:dv,sprite_frag:uv},ge={common:{diffuse:{value:new ve(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ye}},envmap:{envMap:{value:null},envMapRotation:{value:new Ye},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ye},normalScale:{value:new ue(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ve(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ve(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0},uvTransform:{value:new Ye}},sprite:{diffuse:{value:new ve(16777215)},opacity:{value:1},center:{value:new ue(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}}},Mn={basic:{uniforms:Ht([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.fog]),vertexShader:je.meshbasic_vert,fragmentShader:je.meshbasic_frag},lambert:{uniforms:Ht([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new ve(0)}}]),vertexShader:je.meshlambert_vert,fragmentShader:je.meshlambert_frag},phong:{uniforms:Ht([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new ve(0)},specular:{value:new ve(1118481)},shininess:{value:30}}]),vertexShader:je.meshphong_vert,fragmentShader:je.meshphong_frag},standard:{uniforms:Ht([ge.common,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.roughnessmap,ge.metalnessmap,ge.fog,ge.lights,{emissive:{value:new ve(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag},toon:{uniforms:Ht([ge.common,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.gradientmap,ge.fog,ge.lights,{emissive:{value:new ve(0)}}]),vertexShader:je.meshtoon_vert,fragmentShader:je.meshtoon_frag},matcap:{uniforms:Ht([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,{matcap:{value:null}}]),vertexShader:je.meshmatcap_vert,fragmentShader:je.meshmatcap_frag},points:{uniforms:Ht([ge.points,ge.fog]),vertexShader:je.points_vert,fragmentShader:je.points_frag},dashed:{uniforms:Ht([ge.common,ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:je.linedashed_vert,fragmentShader:je.linedashed_frag},depth:{uniforms:Ht([ge.common,ge.displacementmap]),vertexShader:je.depth_vert,fragmentShader:je.depth_frag},normal:{uniforms:Ht([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,{opacity:{value:1}}]),vertexShader:je.meshnormal_vert,fragmentShader:je.meshnormal_frag},sprite:{uniforms:Ht([ge.sprite,ge.fog]),vertexShader:je.sprite_vert,fragmentShader:je.sprite_frag},background:{uniforms:{uvTransform:{value:new Ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:je.background_vert,fragmentShader:je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ye}},vertexShader:je.backgroundCube_vert,fragmentShader:je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:je.cube_vert,fragmentShader:je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:je.equirect_vert,fragmentShader:je.equirect_frag},distanceRGBA:{uniforms:Ht([ge.common,ge.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:je.distanceRGBA_vert,fragmentShader:je.distanceRGBA_frag},shadow:{uniforms:Ht([ge.lights,ge.fog,{color:{value:new ve(0)},opacity:{value:1}}]),vertexShader:je.shadow_vert,fragmentShader:je.shadow_frag}};Mn.physical={uniforms:Ht([Mn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ye},clearcoatNormalScale:{value:new ue(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ye},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ye},sheen:{value:0},sheenColor:{value:new ve(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ye},transmissionSamplerSize:{value:new ue},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ye},attenuationDistance:{value:0},attenuationColor:{value:new ve(0)},specularColor:{value:new ve(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ye},anisotropyVector:{value:new ue},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ye}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag};const Ur={r:0,b:0,g:0},pi=new wn,fv=new We;function pv(s,e,t,n,i,r,o){const a=new ve(0);let l=r===!0?0:1,c,h,d=null,u=0,f=null;function g(y){let _=y.isScene===!0?y.background:null;return _&&_.isTexture&&(_=(y.backgroundBlurriness>0?t:e).get(_)),_}function v(y){let _=!1;const E=g(y);E===null?p(a,l):E&&E.isColor&&(p(E,1),_=!0);const T=s.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(y,_){const E=g(_);E&&(E.isCubeTexture||E.mapping===ro)?(h===void 0&&(h=new D(new ut(1,1,1),new _n({name:"BackgroundCubeMaterial",uniforms:fs(Mn.backgroundCube.uniforms),vertexShader:Mn.backgroundCube.vertexShader,fragmentShader:Mn.backgroundCube.fragmentShader,side:qt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,A,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),pi.copy(_.backgroundRotation),pi.x*=-1,pi.y*=-1,pi.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(pi.y*=-1,pi.z*=-1),h.material.uniforms.envMap.value=E,h.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(fv.makeRotationFromEuler(pi)),h.material.toneMapped=nt.getTransfer(E.colorSpace)!==mt,(d!==E||u!==E.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,d=E,u=E.version,f=s.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):E&&E.isTexture&&(c===void 0&&(c=new D(new zn(2,2),new _n({name:"BackgroundMaterial",uniforms:fs(Mn.background.uniforms),vertexShader:Mn.background.vertexShader,fragmentShader:Mn.background.fragmentShader,side:Vn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=E,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=nt.getTransfer(E.colorSpace)!==mt,E.matrixAutoUpdate===!0&&E.updateMatrix(),c.material.uniforms.uvTransform.value.copy(E.matrix),(d!==E||u!==E.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,d=E,u=E.version,f=s.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,_){y.getRGB(Ur,ld(s)),n.buffers.color.setClear(Ur.r,Ur.g,Ur.b,_,o)}function x(){h!==void 0&&(h.geometry.dispose(),h.material.dispose()),c!==void 0&&(c.geometry.dispose(),c.material.dispose())}return{getClearColor:function(){return a},setClearColor:function(y,_=1){a.set(y),l=_,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,p(a,l)},render:v,addToRenderList:m,dispose:x}}function mv(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=u(null);let r=i,o=!1;function a(w,L,B,k,z){let G=!1;const W=d(k,B,L);r!==W&&(r=W,c(r.object)),G=f(w,k,B,z),G&&g(w,k,B,z),z!==null&&e.update(z,s.ELEMENT_ARRAY_BUFFER),(G||o)&&(o=!1,_(w,L,B,k),z!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function l(){return s.createVertexArray()}function c(w){return s.bindVertexArray(w)}function h(w){return s.deleteVertexArray(w)}function d(w,L,B){const k=B.wireframe===!0;let z=n[w.id];z===void 0&&(z={},n[w.id]=z);let G=z[L.id];G===void 0&&(G={},z[L.id]=G);let W=G[k];return W===void 0&&(W=u(l()),G[k]=W),W}function u(w){const L=[],B=[],k=[];for(let z=0;z<t;z++)L[z]=0,B[z]=0,k[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:B,attributeDivisors:k,object:w,attributes:{},index:null}}function f(w,L,B,k){const z=r.attributes,G=L.attributes;let W=0;const Q=B.getAttributes();for(const H in Q)if(Q[H].location>=0){const fe=z[H];let Ae=G[H];if(Ae===void 0&&(H==="instanceMatrix"&&w.instanceMatrix&&(Ae=w.instanceMatrix),H==="instanceColor"&&w.instanceColor&&(Ae=w.instanceColor)),fe===void 0||fe.attribute!==Ae||Ae&&fe.data!==Ae.data)return!0;W++}return r.attributesNum!==W||r.index!==k}function g(w,L,B,k){const z={},G=L.attributes;let W=0;const Q=B.getAttributes();for(const H in Q)if(Q[H].location>=0){let fe=G[H];fe===void 0&&(H==="instanceMatrix"&&w.instanceMatrix&&(fe=w.instanceMatrix),H==="instanceColor"&&w.instanceColor&&(fe=w.instanceColor));const Ae={};Ae.attribute=fe,fe&&fe.data&&(Ae.data=fe.data),z[H]=Ae,W++}r.attributes=z,r.attributesNum=W,r.index=k}function v(){const w=r.newAttributes;for(let L=0,B=w.length;L<B;L++)w[L]=0}function m(w){p(w,0)}function p(w,L){const B=r.newAttributes,k=r.enabledAttributes,z=r.attributeDivisors;B[w]=1,k[w]===0&&(s.enableVertexAttribArray(w),k[w]=1),z[w]!==L&&(s.vertexAttribDivisor(w,L),z[w]=L)}function x(){const w=r.newAttributes,L=r.enabledAttributes;for(let B=0,k=L.length;B<k;B++)L[B]!==w[B]&&(s.disableVertexAttribArray(B),L[B]=0)}function y(w,L,B,k,z,G,W){W===!0?s.vertexAttribIPointer(w,L,B,z,G):s.vertexAttribPointer(w,L,B,k,z,G)}function _(w,L,B,k){v();const z=k.attributes,G=B.getAttributes(),W=L.defaultAttributeValues;for(const Q in G){const H=G[Q];if(H.location>=0){let se=z[Q];if(se===void 0&&(Q==="instanceMatrix"&&w.instanceMatrix&&(se=w.instanceMatrix),Q==="instanceColor"&&w.instanceColor&&(se=w.instanceColor)),se!==void 0){const fe=se.normalized,Ae=se.itemSize,Ue=e.get(se);if(Ue===void 0)continue;const Je=Ue.buffer,J=Ue.type,ce=Ue.bytesPerElement,Te=J===s.INT||J===s.UNSIGNED_INT||se.gpuType===dl;if(se.isInterleavedBufferAttribute){const he=se.data,De=he.stride,Fe=se.offset;if(he.isInstancedInterleavedBuffer){for(let Ne=0;Ne<H.locationSize;Ne++)p(H.location+Ne,he.meshPerAttribute);w.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let Ne=0;Ne<H.locationSize;Ne++)m(H.location+Ne);s.bindBuffer(s.ARRAY_BUFFER,Je);for(let Ne=0;Ne<H.locationSize;Ne++)y(H.location+Ne,Ae/H.locationSize,J,fe,De*ce,(Fe+Ae/H.locationSize*Ne)*ce,Te)}else{if(se.isInstancedBufferAttribute){for(let he=0;he<H.locationSize;he++)p(H.location+he,se.meshPerAttribute);w.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let he=0;he<H.locationSize;he++)m(H.location+he);s.bindBuffer(s.ARRAY_BUFFER,Je);for(let he=0;he<H.locationSize;he++)y(H.location+he,Ae/H.locationSize,J,fe,Ae*ce,Ae/H.locationSize*he*ce,Te)}}else if(W!==void 0){const fe=W[Q];if(fe!==void 0)switch(fe.length){case 2:s.vertexAttrib2fv(H.location,fe);break;case 3:s.vertexAttrib3fv(H.location,fe);break;case 4:s.vertexAttrib4fv(H.location,fe);break;default:s.vertexAttrib1fv(H.location,fe)}}}}x()}function E(){P();for(const w in n){const L=n[w];for(const B in L){const k=L[B];for(const z in k)h(k[z].object),delete k[z];delete L[B]}delete n[w]}}function T(w){if(n[w.id]===void 0)return;const L=n[w.id];for(const B in L){const k=L[B];for(const z in k)h(k[z].object),delete k[z];delete L[B]}delete n[w.id]}function A(w){for(const L in n){const B=n[L];if(B[w.id]===void 0)continue;const k=B[w.id];for(const z in k)h(k[z].object),delete k[z];delete B[w.id]}}function P(){S(),o=!0,r!==i&&(r=i,c(r.object))}function S(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:P,resetDefaultState:S,dispose:E,releaseStatesOfGeometry:T,releaseStatesOfProgram:A,initAttributes:v,enableAttribute:m,disableUnusedAttributes:x}}function gv(s,e,t){let n;function i(c){n=c}function r(c,h){s.drawArrays(n,c,h),t.update(h,n,1)}function o(c,h,d){d!==0&&(s.drawArraysInstanced(n,c,h,d),t.update(h,n,d))}function a(c,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,d);let f=0;for(let g=0;g<d;g++)f+=h[g];t.update(f,n,1)}function l(c,h,d,u){if(d===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],h[g],u[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,u,0,d);let g=0;for(let v=0;v<d;v++)g+=h[v]*u[v];t.update(g,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function vv(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const A=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(A){return!(A!==on&&n.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){const P=A===Js&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==Gn&&n.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==pn&&!P)}function l(A){if(A==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const d=t.logarithmicDepthBuffer===!0,u=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),x=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),y=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),E=g>0,T=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:x,maxVaryings:y,maxFragmentUniforms:_,vertexTextures:E,maxSamples:T}}function yv(s){const e=this;let t=null,n=0,i=!1,r=!1;const o=new yi,a=new Ye,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const f=d.length!==0||u||n!==0||i;return i=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,f){const g=d.clippingPlanes,v=d.clipIntersection,m=d.clipShadows,p=s.get(d);if(!i||g===null||g.length===0||r&&!m)r?h(null):c();else{const x=r?0:n,y=x*4;let _=p.clippingState||null;l.value=_,_=h(g,u,y,f);for(let E=0;E!==y;++E)_[E]=t[E];p.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,u,f,g){const v=d!==null?d.length:0;let m=null;if(v!==0){if(m=l.value,g!==!0||m===null){const p=f+v*4,x=u.matrixWorldInverse;a.getNormalMatrix(x),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,_=f;y!==v;++y,_+=4)o.copy(d[y]).applyMatrix4(x,a),o.normal.toArray(m,_),m[_+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function _v(s){let e=new WeakMap;function t(o,a){return a===ma?o.mapping=as:a===ga&&(o.mapping=ls),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===ma||a===ga)if(e.has(o)){const l=e.get(o).texture;return t(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new rp(l.height);return c.fromEquirectangularTexture(s,o),e.set(o,c),o.addEventListener("dispose",i),t(c.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}const Qi=4,Xc=[.125,.215,.35,.446,.526,.582],Mi=20,Ko=new co,Yc=new ve;let jo=null,$o=0,Zo=0,Jo=!1;const _i=(1+Math.sqrt(5))/2,qi=1/_i,qc=[new I(-_i,qi,0),new I(_i,qi,0),new I(-qi,0,_i),new I(qi,0,_i),new I(0,_i,-qi),new I(0,_i,qi),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)];class Kc{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){jo=this._renderer.getRenderTarget(),$o=this._renderer.getActiveCubeFace(),Zo=this._renderer.getActiveMipmapLevel(),Jo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,i,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Zc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$c(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(jo,$o,Zo),this._renderer.xr.enabled=Jo,e.scissorTest=!1,Fr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===as||e.mapping===ls?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),jo=this._renderer.getRenderTarget(),$o=this._renderer.getActiveCubeFace(),Zo=this._renderer.getActiveMipmapLevel(),Jo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Qt,minFilter:Qt,generateMipmaps:!1,type:Js,format:on,colorSpace:Wt,depthBuffer:!1},i=jc(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=jc(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=xv(r)),this._blurMaterial=Mv(r,e,t)}return i}_compileMaterial(e){const t=new D(this._lodPlanes[0],e);this._renderer.compile(t,Ko)}_sceneToCubeUV(e,t,n,i){const a=new Yt(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,u=h.toneMapping;h.getClearColor(Yc),h.toneMapping=ri,h.autoClear=!1;const f=new de({name:"PMREM.Background",side:qt,depthWrite:!1,depthTest:!1}),g=new D(new ut,f);let v=!1;const m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,v=!0):(f.color.copy(Yc),v=!0);for(let p=0;p<6;p++){const x=p%3;x===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):x===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));const y=this._cubeSize;Fr(i,x*y,p>2?y:0,y,y),h.setRenderTarget(i),v&&h.render(g,a),h.render(e,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=u,h.autoClear=d,e.background=m}_textureToCubeUV(e,t){const n=this._renderer,i=e.mapping===as||e.mapping===ls;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Zc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=$c());const r=i?this._cubemapMaterial:this._equirectMaterial,o=new D(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const l=this._cubeSize;Fr(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,Ko)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=qc[(i-r-1)%qc.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,i,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new D(this._lodPlanes[i],c),u=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Mi-1),v=r/g,m=isFinite(r)?1+Math.floor(h*v):Mi;m>Mi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Mi}`);const p=[];let x=0;for(let A=0;A<Mi;++A){const P=A/v,S=Math.exp(-P*P/2);p.push(S),A===0?x+=S:A<m&&(x+=2*S)}for(let A=0;A<p.length;A++)p[A]=p[A]/x;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=p,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);const{_lodMax:y}=this;u.dTheta.value=g,u.mipInt.value=y-n;const _=this._sizeLods[i],E=3*_*(i>y-Qi?i-y+Qi:0),T=4*(this._cubeSize-_);Fr(t,E,T,3*_,2*_),l.setRenderTarget(t),l.render(d,Ko)}}function xv(s){const e=[],t=[],n=[];let i=s;const r=s-Qi+1+Xc.length;for(let o=0;o<r;o++){const a=Math.pow(2,i);t.push(a);let l=1/a;o>s-Qi?l=Xc[o-s+Qi-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),h=-c,d=1+c,u=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,g=6,v=3,m=2,p=1,x=new Float32Array(v*g*f),y=new Float32Array(m*g*f),_=new Float32Array(p*g*f);for(let T=0;T<f;T++){const A=T%3*2/3-1,P=T>2?0:-1,S=[A,P,0,A+2/3,P,0,A+2/3,P+1,0,A,P,0,A+2/3,P+1,0,A,P+1,0];x.set(S,v*g*T),y.set(u,m*g*T);const w=[T,T,T,T,T,T];_.set(w,p*g*T)}const E=new St;E.setAttribute("position",new Ut(x,v)),E.setAttribute("uv",new Ut(y,m)),E.setAttribute("faceIndex",new Ut(_,p)),e.push(E),i>Qi&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function jc(s,e,t){const n=new Ei(s,e,t);return n.texture.mapping=ro,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Fr(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function Mv(s,e,t){const n=new Float32Array(Mi),i=new I(0,1,0);return new _n({name:"SphericalGaussianBlur",defines:{n:Mi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Dl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:si,depthTest:!1,depthWrite:!1})}function $c(){return new _n({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Dl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:si,depthTest:!1,depthWrite:!1})}function Zc(){return new _n({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Dl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:si,depthTest:!1,depthWrite:!1})}function Dl(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function wv(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===ma||l===ga,h=l===as||l===ls;if(c||h){let d=e.get(a);const u=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return t===null&&(t=new Kc(s)),d=c?t.fromEquirectangular(a,d):t.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),d.texture;if(d!==void 0)return d.texture;{const f=a.image;return c&&f&&f.height>0||h&&f&&i(f)?(t===null&&(t=new Kc(s)),d=c?t.fromEquirectangular(a):t.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function i(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Sv(s){const e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&ji("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function bv(s,e,t,n){const i={},r=new WeakMap;function o(d){const u=d.target;u.index!==null&&e.remove(u.index);for(const g in u.attributes)e.remove(u.attributes[g]);u.removeEventListener("dispose",o),delete i[u.id];const f=r.get(u);f&&(e.remove(f),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function a(d,u){return i[u.id]===!0||(u.addEventListener("dispose",o),i[u.id]=!0,t.memory.geometries++),u}function l(d){const u=d.attributes;for(const f in u)e.update(u[f],s.ARRAY_BUFFER)}function c(d){const u=[],f=d.index,g=d.attributes.position;let v=0;if(f!==null){const x=f.array;v=f.version;for(let y=0,_=x.length;y<_;y+=3){const E=x[y+0],T=x[y+1],A=x[y+2];u.push(E,T,T,A,A,E)}}else if(g!==void 0){const x=g.array;v=g.version;for(let y=0,_=x.length/3-1;y<_;y+=3){const E=y+0,T=y+1,A=y+2;u.push(E,T,T,A,A,E)}}else return;const m=new(nd(u)?ad:od)(u,1);m.version=v;const p=r.get(d);p&&e.remove(p),r.set(d,m)}function h(d){const u=r.get(d);if(u){const f=d.index;f!==null&&u.version<f.version&&c(d)}else c(d);return r.get(d)}return{get:a,update:l,getWireframeAttribute:h}}function Tv(s,e,t){let n;function i(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,f){s.drawElements(n,f,r,u*o),t.update(f,n,1)}function c(u,f,g){g!==0&&(s.drawElementsInstanced(n,f,r,u*o,g),t.update(f,n,g))}function h(u,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,n,1)}function d(u,f,g,v){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<u.length;p++)c(u[p]/o,f[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,u,0,v,0,g);let p=0;for(let x=0;x<g;x++)p+=f[x]*v[x];t.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function Ev(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function Av(s,e,t){const n=new WeakMap,i=new ot;function r(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0;let u=n.get(a);if(u===void 0||u.count!==d){let w=function(){P.dispose(),n.delete(a),a.removeEventListener("dispose",w)};var f=w;u!==void 0&&u.texture.dispose();const g=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let _=0;g===!0&&(_=1),v===!0&&(_=2),m===!0&&(_=3);let E=a.attributes.position.count*_,T=1;E>e.maxTextureSize&&(T=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);const A=new Float32Array(E*T*4*d),P=new sd(A,E,T,d);P.type=pn,P.needsUpdate=!0;const S=_*4;for(let L=0;L<d;L++){const B=p[L],k=x[L],z=y[L],G=E*T*4*L;for(let W=0;W<B.count;W++){const Q=W*S;g===!0&&(i.fromBufferAttribute(B,W),A[G+Q+0]=i.x,A[G+Q+1]=i.y,A[G+Q+2]=i.z,A[G+Q+3]=0),v===!0&&(i.fromBufferAttribute(k,W),A[G+Q+4]=i.x,A[G+Q+5]=i.y,A[G+Q+6]=i.z,A[G+Q+7]=0),m===!0&&(i.fromBufferAttribute(z,W),A[G+Q+8]=i.x,A[G+Q+9]=i.y,A[G+Q+10]=i.z,A[G+Q+11]=z.itemSize===4?i.w:1)}}u={count:d,texture:P,size:new ue(E,T)},n.set(a,u),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const v=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(s,"morphTargetBaseInfluence",v),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:r}}function Rv(s,e,t,n){let i=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,d=e.get(l,h);if(i.get(d)!==c&&(e.update(d),i.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(t.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const u=l.skeleton;i.get(u)!==c&&(u.update(),i.set(u,c))}return d}function o(){i=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}const Ad=new Pt,Jc=new pd(1,1),Rd=new sd,Cd=new Gf,Id=new hd,Qc=[],eh=[],th=new Float32Array(16),nh=new Float32Array(9),ih=new Float32Array(4);function ws(s,e,t){const n=s[0];if(n<=0||n>0)return s;const i=e*t;let r=Qc[i];if(r===void 0&&(r=new Float32Array(i),Qc[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function At(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Rt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function ho(s,e){let t=eh[e];t===void 0&&(t=new Int32Array(e),eh[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function Cv(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function Iv(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(At(t,e))return;s.uniform2fv(this.addr,e),Rt(t,e)}}function Pv(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(At(t,e))return;s.uniform3fv(this.addr,e),Rt(t,e)}}function Lv(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(At(t,e))return;s.uniform4fv(this.addr,e),Rt(t,e)}}function Dv(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(At(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Rt(t,e)}else{if(At(t,n))return;ih.set(n),s.uniformMatrix2fv(this.addr,!1,ih),Rt(t,n)}}function Nv(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(At(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Rt(t,e)}else{if(At(t,n))return;nh.set(n),s.uniformMatrix3fv(this.addr,!1,nh),Rt(t,n)}}function Uv(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(At(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Rt(t,e)}else{if(At(t,n))return;th.set(n),s.uniformMatrix4fv(this.addr,!1,th),Rt(t,n)}}function Fv(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function Ov(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(At(t,e))return;s.uniform2iv(this.addr,e),Rt(t,e)}}function Bv(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(At(t,e))return;s.uniform3iv(this.addr,e),Rt(t,e)}}function kv(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(At(t,e))return;s.uniform4iv(this.addr,e),Rt(t,e)}}function zv(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function Hv(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(At(t,e))return;s.uniform2uiv(this.addr,e),Rt(t,e)}}function Vv(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(At(t,e))return;s.uniform3uiv(this.addr,e),Rt(t,e)}}function Gv(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(At(t,e))return;s.uniform4uiv(this.addr,e),Rt(t,e)}}function Wv(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Jc.compareFunction=td,r=Jc):r=Ad,t.setTexture2D(e||r,i)}function Xv(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Cd,i)}function Yv(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Id,i)}function qv(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Rd,i)}function Kv(s){switch(s){case 5126:return Cv;case 35664:return Iv;case 35665:return Pv;case 35666:return Lv;case 35674:return Dv;case 35675:return Nv;case 35676:return Uv;case 5124:case 35670:return Fv;case 35667:case 35671:return Ov;case 35668:case 35672:return Bv;case 35669:case 35673:return kv;case 5125:return zv;case 36294:return Hv;case 36295:return Vv;case 36296:return Gv;case 35678:case 36198:case 36298:case 36306:case 35682:return Wv;case 35679:case 36299:case 36307:return Xv;case 35680:case 36300:case 36308:case 36293:return Yv;case 36289:case 36303:case 36311:case 36292:return qv}}function jv(s,e){s.uniform1fv(this.addr,e)}function $v(s,e){const t=ws(e,this.size,2);s.uniform2fv(this.addr,t)}function Zv(s,e){const t=ws(e,this.size,3);s.uniform3fv(this.addr,t)}function Jv(s,e){const t=ws(e,this.size,4);s.uniform4fv(this.addr,t)}function Qv(s,e){const t=ws(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function ey(s,e){const t=ws(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function ty(s,e){const t=ws(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function ny(s,e){s.uniform1iv(this.addr,e)}function iy(s,e){s.uniform2iv(this.addr,e)}function sy(s,e){s.uniform3iv(this.addr,e)}function ry(s,e){s.uniform4iv(this.addr,e)}function oy(s,e){s.uniform1uiv(this.addr,e)}function ay(s,e){s.uniform2uiv(this.addr,e)}function ly(s,e){s.uniform3uiv(this.addr,e)}function cy(s,e){s.uniform4uiv(this.addr,e)}function hy(s,e,t){const n=this.cache,i=e.length,r=ho(t,i);At(n,r)||(s.uniform1iv(this.addr,r),Rt(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||Ad,r[o])}function dy(s,e,t){const n=this.cache,i=e.length,r=ho(t,i);At(n,r)||(s.uniform1iv(this.addr,r),Rt(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||Cd,r[o])}function uy(s,e,t){const n=this.cache,i=e.length,r=ho(t,i);At(n,r)||(s.uniform1iv(this.addr,r),Rt(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||Id,r[o])}function fy(s,e,t){const n=this.cache,i=e.length,r=ho(t,i);At(n,r)||(s.uniform1iv(this.addr,r),Rt(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||Rd,r[o])}function py(s){switch(s){case 5126:return jv;case 35664:return $v;case 35665:return Zv;case 35666:return Jv;case 35674:return Qv;case 35675:return ey;case 35676:return ty;case 5124:case 35670:return ny;case 35667:case 35671:return iy;case 35668:case 35672:return sy;case 35669:case 35673:return ry;case 5125:return oy;case 36294:return ay;case 36295:return ly;case 36296:return cy;case 35678:case 36198:case 36298:case 36306:case 35682:return hy;case 35679:case 36299:case 36307:return dy;case 35680:case 36300:case 36308:case 36293:return uy;case 36289:case 36303:case 36311:case 36292:return fy}}class my{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Kv(t.type)}}class gy{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=py(t.type)}}class vy{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let r=0,o=i.length;r!==o;++r){const a=i[r];a.setValue(e,t[a.id],n)}}}const Qo=/(\w+)(\])?(\[|\.)?/g;function sh(s,e){s.seq.push(e),s.map[e.id]=e}function yy(s,e,t){const n=s.name,i=n.length;for(Qo.lastIndex=0;;){const r=Qo.exec(n),o=Qo.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){sh(t,c===void 0?new my(a,s,e):new gy(a,s,e));break}else{let d=t.map[a];d===void 0&&(d=new vy(a),sh(t,d)),t=d}}}class Yr{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);yy(r,o,this)}}setValue(e,t,n,i){const r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){const a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,r=e.length;i!==r;++i){const o=e[i];o.id in t&&n.push(o)}return n}}function rh(s,e,t){const n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}const _y=37297;let xy=0;function My(s,e){const t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const oh=new Ye;function wy(s){nt._getMatrix(oh,nt.workingColorSpace,s);const e=`mat3( ${oh.elements.map(t=>t.toFixed(4))} )`;switch(nt.getTransfer(s)){case jr:return[e,"LinearTransferOETF"];case mt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function ah(s,e,t){const n=s.getShaderParameter(e,s.COMPILE_STATUS),i=s.getShaderInfoLog(e).trim();if(n&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const o=parseInt(r[1]);return t.toUpperCase()+`

`+i+`

`+My(s.getShaderSource(e),o)}else return i}function Sy(s,e){const t=wy(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function by(s,e){let t;switch(e){case Ku:t="Linear";break;case ju:t="Reinhard";break;case $u:t="Cineon";break;case Zu:t="ACESFilmic";break;case Qu:t="AgX";break;case ef:t="Neutral";break;case Ju:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Or=new I;function Ty(){nt.getLuminanceCoefficients(Or);const s=Or.x.toFixed(4),e=Or.y.toFixed(4),t=Or.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ey(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Us).join(`
`)}function Ay(s){const e=[];for(const t in s){const n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Ry(s,e){const t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(e,i),o=r.name;let a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function Us(s){return s!==""}function lh(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function ch(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Cy=/^[ \t]*#include +<([\w\d./]+)>/gm;function Qa(s){return s.replace(Cy,Py)}const Iy=new Map;function Py(s,e){let t=je[e];if(t===void 0){const n=Iy.get(e);if(n!==void 0)t=je[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Qa(t)}const Ly=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function hh(s){return s.replace(Ly,Dy)}function Dy(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function dh(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Ny(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===kh?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===zh?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Nn&&(e="SHADOWMAP_TYPE_VSM"),e}function Uy(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case as:case ls:e="ENVMAP_TYPE_CUBE";break;case ro:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Fy(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case ls:e="ENVMAP_MODE_REFRACTION";break}return e}function Oy(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Hh:e="ENVMAP_BLENDING_MULTIPLY";break;case Yu:e="ENVMAP_BLENDING_MIX";break;case qu:e="ENVMAP_BLENDING_ADD";break}return e}function By(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function ky(s,e,t,n){const i=s.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=Ny(t),c=Uy(t),h=Fy(t),d=Oy(t),u=By(t),f=Ey(t),g=Ay(r),v=i.createProgram();let m,p,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Us).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Us).join(`
`),p.length>0&&(p+=`
`)):(m=[dh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Us).join(`
`),p=[dh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ri?"#define TONE_MAPPING":"",t.toneMapping!==ri?je.tonemapping_pars_fragment:"",t.toneMapping!==ri?by("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",je.colorspace_pars_fragment,Sy("linearToOutputTexel",t.outputColorSpace),Ty(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Us).join(`
`)),o=Qa(o),o=lh(o,t),o=ch(o,t),a=Qa(a),a=lh(a,t),a=ch(a,t),o=hh(o),a=hh(a),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===ec?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ec?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const y=x+m+o,_=x+p+a,E=rh(i,i.VERTEX_SHADER,y),T=rh(i,i.FRAGMENT_SHADER,_);i.attachShader(v,E),i.attachShader(v,T),t.index0AttributeName!==void 0?i.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v);function A(L){if(s.debug.checkShaderErrors){const B=i.getProgramInfoLog(v).trim(),k=i.getShaderInfoLog(E).trim(),z=i.getShaderInfoLog(T).trim();let G=!0,W=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if(G=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,v,E,T);else{const Q=ah(i,E,"vertex"),H=ah(i,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+B+`
`+Q+`
`+H)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(k===""||z==="")&&(W=!1);W&&(L.diagnostics={runnable:G,programLog:B,vertexShader:{log:k,prefix:m},fragmentShader:{log:z,prefix:p}})}i.deleteShader(E),i.deleteShader(T),P=new Yr(i,v),S=Ry(i,v)}let P;this.getUniforms=function(){return P===void 0&&A(this),P};let S;this.getAttributes=function(){return S===void 0&&A(this),S};let w=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=i.getProgramParameter(v,_y)),w},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=xy++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=E,this.fragmentShader=T,this}let zy=0;class Hy{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Vy(e),t.set(e,n)),n}}class Vy{constructor(e){this.id=zy++,this.code=e,this.usedTimes=0}}function Gy(s,e,t,n,i,r,o){const a=new xl,l=new Hy,c=new Set,h=[],d=i.logarithmicDepthBuffer,u=i.vertexTextures;let f=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,w,L,B,k){const z=B.fog,G=k.geometry,W=S.isMeshStandardMaterial?B.environment:null,Q=(S.isMeshStandardMaterial?t:e).get(S.envMap||W),H=Q&&Q.mapping===ro?Q.image.height:null,se=g[S.type];S.precision!==null&&(f=i.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));const fe=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,Ae=fe!==void 0?fe.length:0;let Ue=0;G.morphAttributes.position!==void 0&&(Ue=1),G.morphAttributes.normal!==void 0&&(Ue=2),G.morphAttributes.color!==void 0&&(Ue=3);let Je,J,ce,Te;if(se){const dt=Mn[se];Je=dt.vertexShader,J=dt.fragmentShader}else Je=S.vertexShader,J=S.fragmentShader,l.update(S),ce=l.getVertexShaderID(S),Te=l.getFragmentShaderID(S);const he=s.getRenderTarget(),De=s.state.buffers.depth.getReversed(),Fe=k.isInstancedMesh===!0,Ne=k.isBatchedMesh===!0,$e=!!S.map,ee=!!S.matcap,oe=!!Q,C=!!S.aoMap,ie=!!S.lightMap,K=!!S.bumpMap,ae=!!S.normalMap,ne=!!S.displacementMap,Re=!!S.emissiveMap,pe=!!S.metalnessMap,R=!!S.roughnessMap,M=S.anisotropy>0,N=S.clearcoat>0,X=S.dispersion>0,j=S.iridescence>0,q=S.sheen>0,Me=S.transmission>0,me=M&&!!S.anisotropyMap,we=N&&!!S.clearcoatMap,qe=N&&!!S.clearcoatNormalMap,re=N&&!!S.clearcoatRoughnessMap,ye=j&&!!S.iridescenceMap,ke=j&&!!S.iridescenceThicknessMap,ze=q&&!!S.sheenColorMap,Ie=q&&!!S.sheenRoughnessMap,tt=!!S.specularMap,Ke=!!S.specularColorMap,gt=!!S.specularIntensityMap,U=Me&&!!S.transmissionMap,_e=Me&&!!S.thicknessMap,$=!!S.gradientMap,te=!!S.alphaMap,Ee=S.alphaTest>0,Se=!!S.alphaHash,Xe=!!S.extensions;let xt=ri;S.toneMapped&&(he===null||he.isXRRenderTarget===!0)&&(xt=s.toneMapping);const Ft={shaderID:se,shaderType:S.type,shaderName:S.name,vertexShader:Je,fragmentShader:J,defines:S.defines,customVertexShaderID:ce,customFragmentShaderID:Te,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:Ne,batchingColor:Ne&&k._colorsTexture!==null,instancing:Fe,instancingColor:Fe&&k.instanceColor!==null,instancingMorph:Fe&&k.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:he===null?s.outputColorSpace:he.isXRRenderTarget===!0?he.texture.colorSpace:Wt,alphaToCoverage:!!S.alphaToCoverage,map:$e,matcap:ee,envMap:oe,envMapMode:oe&&Q.mapping,envMapCubeUVHeight:H,aoMap:C,lightMap:ie,bumpMap:K,normalMap:ae,displacementMap:u&&ne,emissiveMap:Re,normalMapObjectSpace:ae&&S.normalMapType===cf,normalMapTangentSpace:ae&&S.normalMapType===ed,metalnessMap:pe,roughnessMap:R,anisotropy:M,anisotropyMap:me,clearcoat:N,clearcoatMap:we,clearcoatNormalMap:qe,clearcoatRoughnessMap:re,dispersion:X,iridescence:j,iridescenceMap:ye,iridescenceThicknessMap:ke,sheen:q,sheenColorMap:ze,sheenRoughnessMap:Ie,specularMap:tt,specularColorMap:Ke,specularIntensityMap:gt,transmission:Me,transmissionMap:U,thicknessMap:_e,gradientMap:$,opaque:S.transparent===!1&&S.blending===es&&S.alphaToCoverage===!1,alphaMap:te,alphaTest:Ee,alphaHash:Se,combine:S.combine,mapUv:$e&&v(S.map.channel),aoMapUv:C&&v(S.aoMap.channel),lightMapUv:ie&&v(S.lightMap.channel),bumpMapUv:K&&v(S.bumpMap.channel),normalMapUv:ae&&v(S.normalMap.channel),displacementMapUv:ne&&v(S.displacementMap.channel),emissiveMapUv:Re&&v(S.emissiveMap.channel),metalnessMapUv:pe&&v(S.metalnessMap.channel),roughnessMapUv:R&&v(S.roughnessMap.channel),anisotropyMapUv:me&&v(S.anisotropyMap.channel),clearcoatMapUv:we&&v(S.clearcoatMap.channel),clearcoatNormalMapUv:qe&&v(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:re&&v(S.clearcoatRoughnessMap.channel),iridescenceMapUv:ye&&v(S.iridescenceMap.channel),iridescenceThicknessMapUv:ke&&v(S.iridescenceThicknessMap.channel),sheenColorMapUv:ze&&v(S.sheenColorMap.channel),sheenRoughnessMapUv:Ie&&v(S.sheenRoughnessMap.channel),specularMapUv:tt&&v(S.specularMap.channel),specularColorMapUv:Ke&&v(S.specularColorMap.channel),specularIntensityMapUv:gt&&v(S.specularIntensityMap.channel),transmissionMapUv:U&&v(S.transmissionMap.channel),thicknessMapUv:_e&&v(S.thicknessMap.channel),alphaMapUv:te&&v(S.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(ae||M),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!G.attributes.uv&&($e||te),fog:!!z,useFog:S.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:De,skinning:k.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:Ae,morphTextureStride:Ue,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:s.shadowMap.enabled&&L.length>0,shadowMapType:s.shadowMap.type,toneMapping:xt,decodeVideoTexture:$e&&S.map.isVideoTexture===!0&&nt.getTransfer(S.map.colorSpace)===mt,decodeVideoTextureEmissive:Re&&S.emissiveMap.isVideoTexture===!0&&nt.getTransfer(S.emissiveMap.colorSpace)===mt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Ge,flipSided:S.side===qt,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Xe&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xe&&S.extensions.multiDraw===!0||Ne)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Ft.vertexUv1s=c.has(1),Ft.vertexUv2s=c.has(2),Ft.vertexUv3s=c.has(3),c.clear(),Ft}function p(S){const w=[];if(S.shaderID?w.push(S.shaderID):(w.push(S.customVertexShaderID),w.push(S.customFragmentShaderID)),S.defines!==void 0)for(const L in S.defines)w.push(L),w.push(S.defines[L]);return S.isRawShaderMaterial===!1&&(x(w,S),y(w,S),w.push(s.outputColorSpace)),w.push(S.customProgramCacheKey),w.join()}function x(S,w){S.push(w.precision),S.push(w.outputColorSpace),S.push(w.envMapMode),S.push(w.envMapCubeUVHeight),S.push(w.mapUv),S.push(w.alphaMapUv),S.push(w.lightMapUv),S.push(w.aoMapUv),S.push(w.bumpMapUv),S.push(w.normalMapUv),S.push(w.displacementMapUv),S.push(w.emissiveMapUv),S.push(w.metalnessMapUv),S.push(w.roughnessMapUv),S.push(w.anisotropyMapUv),S.push(w.clearcoatMapUv),S.push(w.clearcoatNormalMapUv),S.push(w.clearcoatRoughnessMapUv),S.push(w.iridescenceMapUv),S.push(w.iridescenceThicknessMapUv),S.push(w.sheenColorMapUv),S.push(w.sheenRoughnessMapUv),S.push(w.specularMapUv),S.push(w.specularColorMapUv),S.push(w.specularIntensityMapUv),S.push(w.transmissionMapUv),S.push(w.thicknessMapUv),S.push(w.combine),S.push(w.fogExp2),S.push(w.sizeAttenuation),S.push(w.morphTargetsCount),S.push(w.morphAttributeCount),S.push(w.numDirLights),S.push(w.numPointLights),S.push(w.numSpotLights),S.push(w.numSpotLightMaps),S.push(w.numHemiLights),S.push(w.numRectAreaLights),S.push(w.numDirLightShadows),S.push(w.numPointLightShadows),S.push(w.numSpotLightShadows),S.push(w.numSpotLightShadowsWithMaps),S.push(w.numLightProbes),S.push(w.shadowMapType),S.push(w.toneMapping),S.push(w.numClippingPlanes),S.push(w.numClipIntersection),S.push(w.depthPacking)}function y(S,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reverseDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),S.push(a.mask)}function _(S){const w=g[S.type];let L;if(w){const B=Mn[w];L=tp.clone(B.uniforms)}else L=S.uniforms;return L}function E(S,w){let L;for(let B=0,k=h.length;B<k;B++){const z=h[B];if(z.cacheKey===w){L=z,++L.usedTimes;break}}return L===void 0&&(L=new ky(s,w,S,r),h.push(L)),L}function T(S){if(--S.usedTimes===0){const w=h.indexOf(S);h[w]=h[h.length-1],h.pop(),S.destroy()}}function A(S){l.remove(S)}function P(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:E,releaseProgram:T,releaseShaderCache:A,programs:h,dispose:P}}function Wy(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function Xy(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function uh(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function fh(){const s=[];let e=0;const t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(d,u,f,g,v,m){let p=s[e];return p===void 0?(p={id:d.id,object:d,geometry:u,material:f,groupOrder:g,renderOrder:d.renderOrder,z:v,group:m},s[e]=p):(p.id=d.id,p.object=d,p.geometry=u,p.material=f,p.groupOrder=g,p.renderOrder=d.renderOrder,p.z=v,p.group=m),e++,p}function a(d,u,f,g,v,m){const p=o(d,u,f,g,v,m);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):t.push(p)}function l(d,u,f,g,v,m){const p=o(d,u,f,g,v,m);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):t.unshift(p)}function c(d,u){t.length>1&&t.sort(d||Xy),n.length>1&&n.sort(u||uh),i.length>1&&i.sort(u||uh)}function h(){for(let d=e,u=s.length;d<u;d++){const f=s[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:l,finish:h,sort:c}}function Yy(){let s=new WeakMap;function e(n,i){const r=s.get(n);let o;return r===void 0?(o=new fh,s.set(n,[o])):i>=r.length?(o=new fh,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function qy(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new I,color:new ve};break;case"SpotLight":t={position:new I,direction:new I,color:new ve,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new ve,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new ve,groundColor:new ve};break;case"RectAreaLight":t={color:new ve,position:new I,halfWidth:new I,halfHeight:new I};break}return s[e.id]=t,t}}}function Ky(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let jy=0;function $y(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function Zy(s){const e=new qy,t=Ky(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new I);const i=new I,r=new We,o=new We;function a(c){let h=0,d=0,u=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let f=0,g=0,v=0,m=0,p=0,x=0,y=0,_=0,E=0,T=0,A=0;c.sort($y);for(let S=0,w=c.length;S<w;S++){const L=c[S],B=L.color,k=L.intensity,z=L.distance,G=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=B.r*k,d+=B.g*k,u+=B.b*k;else if(L.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(L.sh.coefficients[W],k);A++}else if(L.isDirectionalLight){const W=e.get(L);if(W.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const Q=L.shadow,H=t.get(L);H.shadowIntensity=Q.intensity,H.shadowBias=Q.bias,H.shadowNormalBias=Q.normalBias,H.shadowRadius=Q.radius,H.shadowMapSize=Q.mapSize,n.directionalShadow[f]=H,n.directionalShadowMap[f]=G,n.directionalShadowMatrix[f]=L.shadow.matrix,x++}n.directional[f]=W,f++}else if(L.isSpotLight){const W=e.get(L);W.position.setFromMatrixPosition(L.matrixWorld),W.color.copy(B).multiplyScalar(k),W.distance=z,W.coneCos=Math.cos(L.angle),W.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),W.decay=L.decay,n.spot[v]=W;const Q=L.shadow;if(L.map&&(n.spotLightMap[E]=L.map,E++,Q.updateMatrices(L),L.castShadow&&T++),n.spotLightMatrix[v]=Q.matrix,L.castShadow){const H=t.get(L);H.shadowIntensity=Q.intensity,H.shadowBias=Q.bias,H.shadowNormalBias=Q.normalBias,H.shadowRadius=Q.radius,H.shadowMapSize=Q.mapSize,n.spotShadow[v]=H,n.spotShadowMap[v]=G,_++}v++}else if(L.isRectAreaLight){const W=e.get(L);W.color.copy(B).multiplyScalar(k),W.halfWidth.set(L.width*.5,0,0),W.halfHeight.set(0,L.height*.5,0),n.rectArea[m]=W,m++}else if(L.isPointLight){const W=e.get(L);if(W.color.copy(L.color).multiplyScalar(L.intensity),W.distance=L.distance,W.decay=L.decay,L.castShadow){const Q=L.shadow,H=t.get(L);H.shadowIntensity=Q.intensity,H.shadowBias=Q.bias,H.shadowNormalBias=Q.normalBias,H.shadowRadius=Q.radius,H.shadowMapSize=Q.mapSize,H.shadowCameraNear=Q.camera.near,H.shadowCameraFar=Q.camera.far,n.pointShadow[g]=H,n.pointShadowMap[g]=G,n.pointShadowMatrix[g]=L.shadow.matrix,y++}n.point[g]=W,g++}else if(L.isHemisphereLight){const W=e.get(L);W.skyColor.copy(L.color).multiplyScalar(k),W.groundColor.copy(L.groundColor).multiplyScalar(k),n.hemi[p]=W,p++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ge.LTC_FLOAT_1,n.rectAreaLTC2=ge.LTC_FLOAT_2):(n.rectAreaLTC1=ge.LTC_HALF_1,n.rectAreaLTC2=ge.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;const P=n.hash;(P.directionalLength!==f||P.pointLength!==g||P.spotLength!==v||P.rectAreaLength!==m||P.hemiLength!==p||P.numDirectionalShadows!==x||P.numPointShadows!==y||P.numSpotShadows!==_||P.numSpotMaps!==E||P.numLightProbes!==A)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=_+E-T,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=A,P.directionalLength=f,P.pointLength=g,P.spotLength=v,P.rectAreaLength=m,P.hemiLength=p,P.numDirectionalShadows=x,P.numPointShadows=y,P.numSpotShadows=_,P.numSpotMaps=E,P.numLightProbes=A,n.version=jy++)}function l(c,h){let d=0,u=0,f=0,g=0,v=0;const m=h.matrixWorldInverse;for(let p=0,x=c.length;p<x;p++){const y=c[p];if(y.isDirectionalLight){const _=n.directional[d];_.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(m),d++}else if(y.isSpotLight){const _=n.spot[f];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(m),f++}else if(y.isRectAreaLight){const _=n.rectArea[g];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),o.identity(),r.copy(y.matrixWorld),r.premultiply(m),o.extractRotation(r),_.halfWidth.set(y.width*.5,0,0),_.halfHeight.set(0,y.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){const _=n.point[u];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),u++}else if(y.isHemisphereLight){const _=n.hemi[v];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(m),v++}}}return{setup:a,setupView:l,state:n}}function ph(s){const e=new Zy(s),t=[],n=[];function i(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Jy(s){let e=new WeakMap;function t(i,r=0){const o=e.get(i);let a;return o===void 0?(a=new ph(s),e.set(i,[a])):r>=o.length?(a=new ph(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}const Qy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,e_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function t_(s,e,t){let n=new Sl;const i=new ue,r=new ue,o=new ot,a=new $p({depthPacking:lf}),l=new Zp,c={},h=t.maxTextureSize,d={[Vn]:qt,[qt]:Vn,[Ge]:Ge},u=new _n({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ue},radius:{value:4}},vertexShader:Qy,fragmentShader:e_}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const g=new St;g.setAttribute("position",new Ut(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new D(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=kh;let p=this.type;this.render=function(T,A,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;const S=s.getRenderTarget(),w=s.getActiveCubeFace(),L=s.getActiveMipmapLevel(),B=s.state;B.setBlending(si),B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);const k=p!==Nn&&this.type===Nn,z=p===Nn&&this.type!==Nn;for(let G=0,W=T.length;G<W;G++){const Q=T[G],H=Q.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;i.copy(H.mapSize);const se=H.getFrameExtents();if(i.multiply(se),r.copy(H.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/se.x),i.x=r.x*se.x,H.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/se.y),i.y=r.y*se.y,H.mapSize.y=r.y)),H.map===null||k===!0||z===!0){const Ae=this.type!==Nn?{minFilter:Gt,magFilter:Gt}:{};H.map!==null&&H.map.dispose(),H.map=new Ei(i.x,i.y,Ae),H.map.texture.name=Q.name+".shadowMap",H.camera.updateProjectionMatrix()}s.setRenderTarget(H.map),s.clear();const fe=H.getViewportCount();for(let Ae=0;Ae<fe;Ae++){const Ue=H.getViewport(Ae);o.set(r.x*Ue.x,r.y*Ue.y,r.x*Ue.z,r.y*Ue.w),B.viewport(o),H.updateMatrices(Q,Ae),n=H.getFrustum(),_(A,P,H.camera,Q,this.type)}H.isPointLightShadow!==!0&&this.type===Nn&&x(H,P),H.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(S,w,L)};function x(T,A){const P=e.update(v);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Ei(i.x,i.y)),u.uniforms.shadow_pass.value=T.map.texture,u.uniforms.resolution.value=T.mapSize,u.uniforms.radius.value=T.radius,s.setRenderTarget(T.mapPass),s.clear(),s.renderBufferDirect(A,null,P,u,v,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,s.setRenderTarget(T.map),s.clear(),s.renderBufferDirect(A,null,P,f,v,null)}function y(T,A,P,S){let w=null;const L=P.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(L!==void 0)w=L;else if(w=P.isPointLight===!0?l:a,s.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const B=w.uuid,k=A.uuid;let z=c[B];z===void 0&&(z={},c[B]=z);let G=z[k];G===void 0&&(G=w.clone(),z[k]=G,A.addEventListener("dispose",E)),w=G}if(w.visible=A.visible,w.wireframe=A.wireframe,S===Nn?w.side=A.shadowSide!==null?A.shadowSide:A.side:w.side=A.shadowSide!==null?A.shadowSide:d[A.side],w.alphaMap=A.alphaMap,w.alphaTest=A.alphaTest,w.map=A.map,w.clipShadows=A.clipShadows,w.clippingPlanes=A.clippingPlanes,w.clipIntersection=A.clipIntersection,w.displacementMap=A.displacementMap,w.displacementScale=A.displacementScale,w.displacementBias=A.displacementBias,w.wireframeLinewidth=A.wireframeLinewidth,w.linewidth=A.linewidth,P.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const B=s.properties.get(w);B.light=P}return w}function _(T,A,P,S,w){if(T.visible===!1)return;if(T.layers.test(A.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&w===Nn)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,T.matrixWorld);const k=e.update(T),z=T.material;if(Array.isArray(z)){const G=k.groups;for(let W=0,Q=G.length;W<Q;W++){const H=G[W],se=z[H.materialIndex];if(se&&se.visible){const fe=y(T,se,S,w);T.onBeforeShadow(s,T,A,P,k,fe,H),s.renderBufferDirect(P,null,k,fe,T,H),T.onAfterShadow(s,T,A,P,k,fe,H)}}}else if(z.visible){const G=y(T,z,S,w);T.onBeforeShadow(s,T,A,P,k,G,null),s.renderBufferDirect(P,null,k,G,T,null),T.onAfterShadow(s,T,A,P,k,G,null)}}const B=T.children;for(let k=0,z=B.length;k<z;k++)_(B[k],A,P,S,w)}function E(T){T.target.removeEventListener("dispose",E);for(const P in c){const S=c[P],w=T.target.uuid;w in S&&(S[w].dispose(),delete S[w])}}}const n_={[ca]:ha,[da]:Si,[ua]:pa,[os]:fa,[ha]:ca,[Si]:da,[pa]:ua,[fa]:os};function i_(s,e){function t(){let U=!1;const _e=new ot;let $=null;const te=new ot(0,0,0,0);return{setMask:function(Ee){$!==Ee&&!U&&(s.colorMask(Ee,Ee,Ee,Ee),$=Ee)},setLocked:function(Ee){U=Ee},setClear:function(Ee,Se,Xe,xt,Ft){Ft===!0&&(Ee*=xt,Se*=xt,Xe*=xt),_e.set(Ee,Se,Xe,xt),te.equals(_e)===!1&&(s.clearColor(Ee,Se,Xe,xt),te.copy(_e))},reset:function(){U=!1,$=null,te.set(-1,0,0,0)}}}function n(){let U=!1,_e=!1,$=null,te=null,Ee=null;return{setReversed:function(Se){if(_e!==Se){const Xe=e.get("EXT_clip_control");_e?Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.ZERO_TO_ONE_EXT):Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.NEGATIVE_ONE_TO_ONE_EXT);const xt=Ee;Ee=null,this.setClear(xt)}_e=Se},getReversed:function(){return _e},setTest:function(Se){Se?he(s.DEPTH_TEST):De(s.DEPTH_TEST)},setMask:function(Se){$!==Se&&!U&&(s.depthMask(Se),$=Se)},setFunc:function(Se){if(_e&&(Se=n_[Se]),te!==Se){switch(Se){case ca:s.depthFunc(s.NEVER);break;case ha:s.depthFunc(s.ALWAYS);break;case da:s.depthFunc(s.LESS);break;case os:s.depthFunc(s.LEQUAL);break;case ua:s.depthFunc(s.EQUAL);break;case fa:s.depthFunc(s.GEQUAL);break;case Si:s.depthFunc(s.GREATER);break;case pa:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}te=Se}},setLocked:function(Se){U=Se},setClear:function(Se){Ee!==Se&&(_e&&(Se=1-Se),s.clearDepth(Se),Ee=Se)},reset:function(){U=!1,$=null,te=null,Ee=null,_e=!1}}}function i(){let U=!1,_e=null,$=null,te=null,Ee=null,Se=null,Xe=null,xt=null,Ft=null;return{setTest:function(dt){U||(dt?he(s.STENCIL_TEST):De(s.STENCIL_TEST))},setMask:function(dt){_e!==dt&&!U&&(s.stencilMask(dt),_e=dt)},setFunc:function(dt,ln,An){($!==dt||te!==ln||Ee!==An)&&(s.stencilFunc(dt,ln,An),$=dt,te=ln,Ee=An)},setOp:function(dt,ln,An){(Se!==dt||Xe!==ln||xt!==An)&&(s.stencilOp(dt,ln,An),Se=dt,Xe=ln,xt=An)},setLocked:function(dt){U=dt},setClear:function(dt){Ft!==dt&&(s.clearStencil(dt),Ft=dt)},reset:function(){U=!1,_e=null,$=null,te=null,Ee=null,Se=null,Xe=null,xt=null,Ft=null}}}const r=new t,o=new n,a=new i,l=new WeakMap,c=new WeakMap;let h={},d={},u=new WeakMap,f=[],g=null,v=!1,m=null,p=null,x=null,y=null,_=null,E=null,T=null,A=new ve(0,0,0),P=0,S=!1,w=null,L=null,B=null,k=null,z=null;const G=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let W=!1,Q=0;const H=s.getParameter(s.VERSION);H.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(H)[1]),W=Q>=1):H.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),W=Q>=2);let se=null,fe={};const Ae=s.getParameter(s.SCISSOR_BOX),Ue=s.getParameter(s.VIEWPORT),Je=new ot().fromArray(Ae),J=new ot().fromArray(Ue);function ce(U,_e,$,te){const Ee=new Uint8Array(4),Se=s.createTexture();s.bindTexture(U,Se),s.texParameteri(U,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(U,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Xe=0;Xe<$;Xe++)U===s.TEXTURE_3D||U===s.TEXTURE_2D_ARRAY?s.texImage3D(_e,0,s.RGBA,1,1,te,0,s.RGBA,s.UNSIGNED_BYTE,Ee):s.texImage2D(_e+Xe,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Ee);return Se}const Te={};Te[s.TEXTURE_2D]=ce(s.TEXTURE_2D,s.TEXTURE_2D,1),Te[s.TEXTURE_CUBE_MAP]=ce(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Te[s.TEXTURE_2D_ARRAY]=ce(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Te[s.TEXTURE_3D]=ce(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),he(s.DEPTH_TEST),o.setFunc(os),K(!1),ae(Kl),he(s.CULL_FACE),C(si);function he(U){h[U]!==!0&&(s.enable(U),h[U]=!0)}function De(U){h[U]!==!1&&(s.disable(U),h[U]=!1)}function Fe(U,_e){return d[U]!==_e?(s.bindFramebuffer(U,_e),d[U]=_e,U===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=_e),U===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=_e),!0):!1}function Ne(U,_e){let $=f,te=!1;if(U){$=u.get(_e),$===void 0&&($=[],u.set(_e,$));const Ee=U.textures;if($.length!==Ee.length||$[0]!==s.COLOR_ATTACHMENT0){for(let Se=0,Xe=Ee.length;Se<Xe;Se++)$[Se]=s.COLOR_ATTACHMENT0+Se;$.length=Ee.length,te=!0}}else $[0]!==s.BACK&&($[0]=s.BACK,te=!0);te&&s.drawBuffers($)}function $e(U){return g!==U?(s.useProgram(U),g=U,!0):!1}const ee={[xi]:s.FUNC_ADD,[Cu]:s.FUNC_SUBTRACT,[Iu]:s.FUNC_REVERSE_SUBTRACT};ee[Pu]=s.MIN,ee[Lu]=s.MAX;const oe={[Du]:s.ZERO,[Nu]:s.ONE,[Uu]:s.SRC_COLOR,[aa]:s.SRC_ALPHA,[Hu]:s.SRC_ALPHA_SATURATE,[ku]:s.DST_COLOR,[Ou]:s.DST_ALPHA,[Fu]:s.ONE_MINUS_SRC_COLOR,[la]:s.ONE_MINUS_SRC_ALPHA,[zu]:s.ONE_MINUS_DST_COLOR,[Bu]:s.ONE_MINUS_DST_ALPHA,[Vu]:s.CONSTANT_COLOR,[Gu]:s.ONE_MINUS_CONSTANT_COLOR,[Wu]:s.CONSTANT_ALPHA,[Xu]:s.ONE_MINUS_CONSTANT_ALPHA};function C(U,_e,$,te,Ee,Se,Xe,xt,Ft,dt){if(U===si){v===!0&&(De(s.BLEND),v=!1);return}if(v===!1&&(he(s.BLEND),v=!0),U!==Ru){if(U!==m||dt!==S){if((p!==xi||_!==xi)&&(s.blendEquation(s.FUNC_ADD),p=xi,_=xi),dt)switch(U){case es:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case jl:s.blendFunc(s.ONE,s.ONE);break;case $l:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Zl:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case es:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case jl:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case $l:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Zl:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}x=null,y=null,E=null,T=null,A.set(0,0,0),P=0,m=U,S=dt}return}Ee=Ee||_e,Se=Se||$,Xe=Xe||te,(_e!==p||Ee!==_)&&(s.blendEquationSeparate(ee[_e],ee[Ee]),p=_e,_=Ee),($!==x||te!==y||Se!==E||Xe!==T)&&(s.blendFuncSeparate(oe[$],oe[te],oe[Se],oe[Xe]),x=$,y=te,E=Se,T=Xe),(xt.equals(A)===!1||Ft!==P)&&(s.blendColor(xt.r,xt.g,xt.b,Ft),A.copy(xt),P=Ft),m=U,S=!1}function ie(U,_e){U.side===Ge?De(s.CULL_FACE):he(s.CULL_FACE);let $=U.side===qt;_e&&($=!$),K($),U.blending===es&&U.transparent===!1?C(si):C(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);const te=U.stencilWrite;a.setTest(te),te&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Re(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?he(s.SAMPLE_ALPHA_TO_COVERAGE):De(s.SAMPLE_ALPHA_TO_COVERAGE)}function K(U){w!==U&&(U?s.frontFace(s.CW):s.frontFace(s.CCW),w=U)}function ae(U){U!==Eu?(he(s.CULL_FACE),U!==L&&(U===Kl?s.cullFace(s.BACK):U===Au?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):De(s.CULL_FACE),L=U}function ne(U){U!==B&&(W&&s.lineWidth(U),B=U)}function Re(U,_e,$){U?(he(s.POLYGON_OFFSET_FILL),(k!==_e||z!==$)&&(s.polygonOffset(_e,$),k=_e,z=$)):De(s.POLYGON_OFFSET_FILL)}function pe(U){U?he(s.SCISSOR_TEST):De(s.SCISSOR_TEST)}function R(U){U===void 0&&(U=s.TEXTURE0+G-1),se!==U&&(s.activeTexture(U),se=U)}function M(U,_e,$){$===void 0&&(se===null?$=s.TEXTURE0+G-1:$=se);let te=fe[$];te===void 0&&(te={type:void 0,texture:void 0},fe[$]=te),(te.type!==U||te.texture!==_e)&&(se!==$&&(s.activeTexture($),se=$),s.bindTexture(U,_e||Te[U]),te.type=U,te.texture=_e)}function N(){const U=fe[se];U!==void 0&&U.type!==void 0&&(s.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function X(){try{s.compressedTexImage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function j(){try{s.compressedTexImage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function q(){try{s.texSubImage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Me(){try{s.texSubImage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function me(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function we(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function qe(){try{s.texStorage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function re(){try{s.texStorage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ye(){try{s.texImage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ke(){try{s.texImage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ze(U){Je.equals(U)===!1&&(s.scissor(U.x,U.y,U.z,U.w),Je.copy(U))}function Ie(U){J.equals(U)===!1&&(s.viewport(U.x,U.y,U.z,U.w),J.copy(U))}function tt(U,_e){let $=c.get(_e);$===void 0&&($=new WeakMap,c.set(_e,$));let te=$.get(U);te===void 0&&(te=s.getUniformBlockIndex(_e,U.name),$.set(U,te))}function Ke(U,_e){const te=c.get(_e).get(U);l.get(_e)!==te&&(s.uniformBlockBinding(_e,te,U.__bindingPointIndex),l.set(_e,te))}function gt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},se=null,fe={},d={},u=new WeakMap,f=[],g=null,v=!1,m=null,p=null,x=null,y=null,_=null,E=null,T=null,A=new ve(0,0,0),P=0,S=!1,w=null,L=null,B=null,k=null,z=null,Je.set(0,0,s.canvas.width,s.canvas.height),J.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:he,disable:De,bindFramebuffer:Fe,drawBuffers:Ne,useProgram:$e,setBlending:C,setMaterial:ie,setFlipSided:K,setCullFace:ae,setLineWidth:ne,setPolygonOffset:Re,setScissorTest:pe,activeTexture:R,bindTexture:M,unbindTexture:N,compressedTexImage2D:X,compressedTexImage3D:j,texImage2D:ye,texImage3D:ke,updateUBOMapping:tt,uniformBlockBinding:Ke,texStorage2D:qe,texStorage3D:re,texSubImage2D:q,texSubImage3D:Me,compressedTexSubImage2D:me,compressedTexSubImage3D:we,scissor:ze,viewport:Ie,reset:gt}}function s_(s,e,t,n,i,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ue,h=new WeakMap;let d;const u=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,M){return f?new OffscreenCanvas(R,M):qs("canvas")}function v(R,M,N){let X=1;const j=pe(R);if((j.width>N||j.height>N)&&(X=N/Math.max(j.width,j.height)),X<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const q=Math.floor(X*j.width),Me=Math.floor(X*j.height);d===void 0&&(d=g(q,Me));const me=M?g(q,Me):d;return me.width=q,me.height=Me,me.getContext("2d").drawImage(R,0,0,q,Me),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+q+"x"+Me+")."),me}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),R;return R}function m(R){return R.generateMipmaps}function p(R){s.generateMipmap(R)}function x(R){return R.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?s.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function y(R,M,N,X,j=!1){if(R!==null){if(s[R]!==void 0)return s[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let q=M;if(M===s.RED&&(N===s.FLOAT&&(q=s.R32F),N===s.HALF_FLOAT&&(q=s.R16F),N===s.UNSIGNED_BYTE&&(q=s.R8)),M===s.RED_INTEGER&&(N===s.UNSIGNED_BYTE&&(q=s.R8UI),N===s.UNSIGNED_SHORT&&(q=s.R16UI),N===s.UNSIGNED_INT&&(q=s.R32UI),N===s.BYTE&&(q=s.R8I),N===s.SHORT&&(q=s.R16I),N===s.INT&&(q=s.R32I)),M===s.RG&&(N===s.FLOAT&&(q=s.RG32F),N===s.HALF_FLOAT&&(q=s.RG16F),N===s.UNSIGNED_BYTE&&(q=s.RG8)),M===s.RG_INTEGER&&(N===s.UNSIGNED_BYTE&&(q=s.RG8UI),N===s.UNSIGNED_SHORT&&(q=s.RG16UI),N===s.UNSIGNED_INT&&(q=s.RG32UI),N===s.BYTE&&(q=s.RG8I),N===s.SHORT&&(q=s.RG16I),N===s.INT&&(q=s.RG32I)),M===s.RGB_INTEGER&&(N===s.UNSIGNED_BYTE&&(q=s.RGB8UI),N===s.UNSIGNED_SHORT&&(q=s.RGB16UI),N===s.UNSIGNED_INT&&(q=s.RGB32UI),N===s.BYTE&&(q=s.RGB8I),N===s.SHORT&&(q=s.RGB16I),N===s.INT&&(q=s.RGB32I)),M===s.RGBA_INTEGER&&(N===s.UNSIGNED_BYTE&&(q=s.RGBA8UI),N===s.UNSIGNED_SHORT&&(q=s.RGBA16UI),N===s.UNSIGNED_INT&&(q=s.RGBA32UI),N===s.BYTE&&(q=s.RGBA8I),N===s.SHORT&&(q=s.RGBA16I),N===s.INT&&(q=s.RGBA32I)),M===s.RGB&&N===s.UNSIGNED_INT_5_9_9_9_REV&&(q=s.RGB9_E5),M===s.RGBA){const Me=j?jr:nt.getTransfer(X);N===s.FLOAT&&(q=s.RGBA32F),N===s.HALF_FLOAT&&(q=s.RGBA16F),N===s.UNSIGNED_BYTE&&(q=Me===mt?s.SRGB8_ALPHA8:s.RGBA8),N===s.UNSIGNED_SHORT_4_4_4_4&&(q=s.RGBA4),N===s.UNSIGNED_SHORT_5_5_5_1&&(q=s.RGB5_A1)}return(q===s.R16F||q===s.R32F||q===s.RG16F||q===s.RG32F||q===s.RGBA16F||q===s.RGBA32F)&&e.get("EXT_color_buffer_float"),q}function _(R,M){let N;return R?M===null||M===Ti||M===hs?N=s.DEPTH24_STENCIL8:M===pn?N=s.DEPTH32F_STENCIL8:M===Ws&&(N=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Ti||M===hs?N=s.DEPTH_COMPONENT24:M===pn?N=s.DEPTH_COMPONENT32F:M===Ws&&(N=s.DEPTH_COMPONENT16),N}function E(R,M){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==Gt&&R.minFilter!==Qt?Math.log2(Math.max(M.width,M.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?M.mipmaps.length:1}function T(R){const M=R.target;M.removeEventListener("dispose",T),P(M),M.isVideoTexture&&h.delete(M)}function A(R){const M=R.target;M.removeEventListener("dispose",A),w(M)}function P(R){const M=n.get(R);if(M.__webglInit===void 0)return;const N=R.source,X=u.get(N);if(X){const j=X[M.__cacheKey];j.usedTimes--,j.usedTimes===0&&S(R),Object.keys(X).length===0&&u.delete(N)}n.remove(R)}function S(R){const M=n.get(R);s.deleteTexture(M.__webglTexture);const N=R.source,X=u.get(N);delete X[M.__cacheKey],o.memory.textures--}function w(R){const M=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let X=0;X<6;X++){if(Array.isArray(M.__webglFramebuffer[X]))for(let j=0;j<M.__webglFramebuffer[X].length;j++)s.deleteFramebuffer(M.__webglFramebuffer[X][j]);else s.deleteFramebuffer(M.__webglFramebuffer[X]);M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer[X])}else{if(Array.isArray(M.__webglFramebuffer))for(let X=0;X<M.__webglFramebuffer.length;X++)s.deleteFramebuffer(M.__webglFramebuffer[X]);else s.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&s.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let X=0;X<M.__webglColorRenderbuffer.length;X++)M.__webglColorRenderbuffer[X]&&s.deleteRenderbuffer(M.__webglColorRenderbuffer[X]);M.__webglDepthRenderbuffer&&s.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const N=R.textures;for(let X=0,j=N.length;X<j;X++){const q=n.get(N[X]);q.__webglTexture&&(s.deleteTexture(q.__webglTexture),o.memory.textures--),n.remove(N[X])}n.remove(R)}let L=0;function B(){L=0}function k(){const R=L;return R>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+i.maxTextures),L+=1,R}function z(R){const M=[];return M.push(R.wrapS),M.push(R.wrapT),M.push(R.wrapR||0),M.push(R.magFilter),M.push(R.minFilter),M.push(R.anisotropy),M.push(R.internalFormat),M.push(R.format),M.push(R.type),M.push(R.generateMipmaps),M.push(R.premultiplyAlpha),M.push(R.flipY),M.push(R.unpackAlignment),M.push(R.colorSpace),M.join()}function G(R,M){const N=n.get(R);if(R.isVideoTexture&&ne(R),R.isRenderTargetTexture===!1&&R.version>0&&N.__version!==R.version){const X=R.image;if(X===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(X.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(N,R,M);return}}t.bindTexture(s.TEXTURE_2D,N.__webglTexture,s.TEXTURE0+M)}function W(R,M){const N=n.get(R);if(R.version>0&&N.__version!==R.version){J(N,R,M);return}t.bindTexture(s.TEXTURE_2D_ARRAY,N.__webglTexture,s.TEXTURE0+M)}function Q(R,M){const N=n.get(R);if(R.version>0&&N.__version!==R.version){J(N,R,M);return}t.bindTexture(s.TEXTURE_3D,N.__webglTexture,s.TEXTURE0+M)}function H(R,M){const N=n.get(R);if(R.version>0&&N.__version!==R.version){ce(N,R,M);return}t.bindTexture(s.TEXTURE_CUBE_MAP,N.__webglTexture,s.TEXTURE0+M)}const se={[cs]:s.REPEAT,[ti]:s.CLAMP_TO_EDGE,[qr]:s.MIRRORED_REPEAT},fe={[Gt]:s.NEAREST,[Gh]:s.NEAREST_MIPMAP_NEAREST,[Ns]:s.NEAREST_MIPMAP_LINEAR,[Qt]:s.LINEAR,[zr]:s.LINEAR_MIPMAP_NEAREST,[On]:s.LINEAR_MIPMAP_LINEAR},Ae={[hf]:s.NEVER,[gf]:s.ALWAYS,[df]:s.LESS,[td]:s.LEQUAL,[uf]:s.EQUAL,[mf]:s.GEQUAL,[ff]:s.GREATER,[pf]:s.NOTEQUAL};function Ue(R,M){if(M.type===pn&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===Qt||M.magFilter===zr||M.magFilter===Ns||M.magFilter===On||M.minFilter===Qt||M.minFilter===zr||M.minFilter===Ns||M.minFilter===On)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(R,s.TEXTURE_WRAP_S,se[M.wrapS]),s.texParameteri(R,s.TEXTURE_WRAP_T,se[M.wrapT]),(R===s.TEXTURE_3D||R===s.TEXTURE_2D_ARRAY)&&s.texParameteri(R,s.TEXTURE_WRAP_R,se[M.wrapR]),s.texParameteri(R,s.TEXTURE_MAG_FILTER,fe[M.magFilter]),s.texParameteri(R,s.TEXTURE_MIN_FILTER,fe[M.minFilter]),M.compareFunction&&(s.texParameteri(R,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(R,s.TEXTURE_COMPARE_FUNC,Ae[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Gt||M.minFilter!==Ns&&M.minFilter!==On||M.type===pn&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){const N=e.get("EXT_texture_filter_anisotropic");s.texParameterf(R,N.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,i.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function Je(R,M){let N=!1;R.__webglInit===void 0&&(R.__webglInit=!0,M.addEventListener("dispose",T));const X=M.source;let j=u.get(X);j===void 0&&(j={},u.set(X,j));const q=z(M);if(q!==R.__cacheKey){j[q]===void 0&&(j[q]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,N=!0),j[q].usedTimes++;const Me=j[R.__cacheKey];Me!==void 0&&(j[R.__cacheKey].usedTimes--,Me.usedTimes===0&&S(M)),R.__cacheKey=q,R.__webglTexture=j[q].texture}return N}function J(R,M,N){let X=s.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(X=s.TEXTURE_2D_ARRAY),M.isData3DTexture&&(X=s.TEXTURE_3D);const j=Je(R,M),q=M.source;t.bindTexture(X,R.__webglTexture,s.TEXTURE0+N);const Me=n.get(q);if(q.version!==Me.__version||j===!0){t.activeTexture(s.TEXTURE0+N);const me=nt.getPrimaries(nt.workingColorSpace),we=M.colorSpace===ei?null:nt.getPrimaries(M.colorSpace),qe=M.colorSpace===ei||me===we?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,qe);let re=v(M.image,!1,i.maxTextureSize);re=Re(M,re);const ye=r.convert(M.format,M.colorSpace),ke=r.convert(M.type);let ze=y(M.internalFormat,ye,ke,M.colorSpace,M.isVideoTexture);Ue(X,M);let Ie;const tt=M.mipmaps,Ke=M.isVideoTexture!==!0,gt=Me.__version===void 0||j===!0,U=q.dataReady,_e=E(M,re);if(M.isDepthTexture)ze=_(M.format===ds,M.type),gt&&(Ke?t.texStorage2D(s.TEXTURE_2D,1,ze,re.width,re.height):t.texImage2D(s.TEXTURE_2D,0,ze,re.width,re.height,0,ye,ke,null));else if(M.isDataTexture)if(tt.length>0){Ke&&gt&&t.texStorage2D(s.TEXTURE_2D,_e,ze,tt[0].width,tt[0].height);for(let $=0,te=tt.length;$<te;$++)Ie=tt[$],Ke?U&&t.texSubImage2D(s.TEXTURE_2D,$,0,0,Ie.width,Ie.height,ye,ke,Ie.data):t.texImage2D(s.TEXTURE_2D,$,ze,Ie.width,Ie.height,0,ye,ke,Ie.data);M.generateMipmaps=!1}else Ke?(gt&&t.texStorage2D(s.TEXTURE_2D,_e,ze,re.width,re.height),U&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,re.width,re.height,ye,ke,re.data)):t.texImage2D(s.TEXTURE_2D,0,ze,re.width,re.height,0,ye,ke,re.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Ke&&gt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,_e,ze,tt[0].width,tt[0].height,re.depth);for(let $=0,te=tt.length;$<te;$++)if(Ie=tt[$],M.format!==on)if(ye!==null)if(Ke){if(U)if(M.layerUpdates.size>0){const Ee=Wc(Ie.width,Ie.height,M.format,M.type);for(const Se of M.layerUpdates){const Xe=Ie.data.subarray(Se*Ee/Ie.data.BYTES_PER_ELEMENT,(Se+1)*Ee/Ie.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,$,0,0,Se,Ie.width,Ie.height,1,ye,Xe)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,$,0,0,0,Ie.width,Ie.height,re.depth,ye,Ie.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,$,ze,Ie.width,Ie.height,re.depth,0,Ie.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ke?U&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,$,0,0,0,Ie.width,Ie.height,re.depth,ye,ke,Ie.data):t.texImage3D(s.TEXTURE_2D_ARRAY,$,ze,Ie.width,Ie.height,re.depth,0,ye,ke,Ie.data)}else{Ke&&gt&&t.texStorage2D(s.TEXTURE_2D,_e,ze,tt[0].width,tt[0].height);for(let $=0,te=tt.length;$<te;$++)Ie=tt[$],M.format!==on?ye!==null?Ke?U&&t.compressedTexSubImage2D(s.TEXTURE_2D,$,0,0,Ie.width,Ie.height,ye,Ie.data):t.compressedTexImage2D(s.TEXTURE_2D,$,ze,Ie.width,Ie.height,0,Ie.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ke?U&&t.texSubImage2D(s.TEXTURE_2D,$,0,0,Ie.width,Ie.height,ye,ke,Ie.data):t.texImage2D(s.TEXTURE_2D,$,ze,Ie.width,Ie.height,0,ye,ke,Ie.data)}else if(M.isDataArrayTexture)if(Ke){if(gt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,_e,ze,re.width,re.height,re.depth),U)if(M.layerUpdates.size>0){const $=Wc(re.width,re.height,M.format,M.type);for(const te of M.layerUpdates){const Ee=re.data.subarray(te*$/re.data.BYTES_PER_ELEMENT,(te+1)*$/re.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,te,re.width,re.height,1,ye,ke,Ee)}M.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,ye,ke,re.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,ze,re.width,re.height,re.depth,0,ye,ke,re.data);else if(M.isData3DTexture)Ke?(gt&&t.texStorage3D(s.TEXTURE_3D,_e,ze,re.width,re.height,re.depth),U&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,ye,ke,re.data)):t.texImage3D(s.TEXTURE_3D,0,ze,re.width,re.height,re.depth,0,ye,ke,re.data);else if(M.isFramebufferTexture){if(gt)if(Ke)t.texStorage2D(s.TEXTURE_2D,_e,ze,re.width,re.height);else{let $=re.width,te=re.height;for(let Ee=0;Ee<_e;Ee++)t.texImage2D(s.TEXTURE_2D,Ee,ze,$,te,0,ye,ke,null),$>>=1,te>>=1}}else if(tt.length>0){if(Ke&&gt){const $=pe(tt[0]);t.texStorage2D(s.TEXTURE_2D,_e,ze,$.width,$.height)}for(let $=0,te=tt.length;$<te;$++)Ie=tt[$],Ke?U&&t.texSubImage2D(s.TEXTURE_2D,$,0,0,ye,ke,Ie):t.texImage2D(s.TEXTURE_2D,$,ze,ye,ke,Ie);M.generateMipmaps=!1}else if(Ke){if(gt){const $=pe(re);t.texStorage2D(s.TEXTURE_2D,_e,ze,$.width,$.height)}U&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,ye,ke,re)}else t.texImage2D(s.TEXTURE_2D,0,ze,ye,ke,re);m(M)&&p(X),Me.__version=q.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function ce(R,M,N){if(M.image.length!==6)return;const X=Je(R,M),j=M.source;t.bindTexture(s.TEXTURE_CUBE_MAP,R.__webglTexture,s.TEXTURE0+N);const q=n.get(j);if(j.version!==q.__version||X===!0){t.activeTexture(s.TEXTURE0+N);const Me=nt.getPrimaries(nt.workingColorSpace),me=M.colorSpace===ei?null:nt.getPrimaries(M.colorSpace),we=M.colorSpace===ei||Me===me?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,we);const qe=M.isCompressedTexture||M.image[0].isCompressedTexture,re=M.image[0]&&M.image[0].isDataTexture,ye=[];for(let te=0;te<6;te++)!qe&&!re?ye[te]=v(M.image[te],!0,i.maxCubemapSize):ye[te]=re?M.image[te].image:M.image[te],ye[te]=Re(M,ye[te]);const ke=ye[0],ze=r.convert(M.format,M.colorSpace),Ie=r.convert(M.type),tt=y(M.internalFormat,ze,Ie,M.colorSpace),Ke=M.isVideoTexture!==!0,gt=q.__version===void 0||X===!0,U=j.dataReady;let _e=E(M,ke);Ue(s.TEXTURE_CUBE_MAP,M);let $;if(qe){Ke&&gt&&t.texStorage2D(s.TEXTURE_CUBE_MAP,_e,tt,ke.width,ke.height);for(let te=0;te<6;te++){$=ye[te].mipmaps;for(let Ee=0;Ee<$.length;Ee++){const Se=$[Ee];M.format!==on?ze!==null?Ke?U&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,Ee,0,0,Se.width,Se.height,ze,Se.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,Ee,tt,Se.width,Se.height,0,Se.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ke?U&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,Ee,0,0,Se.width,Se.height,ze,Ie,Se.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,Ee,tt,Se.width,Se.height,0,ze,Ie,Se.data)}}}else{if($=M.mipmaps,Ke&&gt){$.length>0&&_e++;const te=pe(ye[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,_e,tt,te.width,te.height)}for(let te=0;te<6;te++)if(re){Ke?U&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,ye[te].width,ye[te].height,ze,Ie,ye[te].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,tt,ye[te].width,ye[te].height,0,ze,Ie,ye[te].data);for(let Ee=0;Ee<$.length;Ee++){const Xe=$[Ee].image[te].image;Ke?U&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,Ee+1,0,0,Xe.width,Xe.height,ze,Ie,Xe.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,Ee+1,tt,Xe.width,Xe.height,0,ze,Ie,Xe.data)}}else{Ke?U&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,ze,Ie,ye[te]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,tt,ze,Ie,ye[te]);for(let Ee=0;Ee<$.length;Ee++){const Se=$[Ee];Ke?U&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,Ee+1,0,0,ze,Ie,Se.image[te]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,Ee+1,tt,ze,Ie,Se.image[te])}}}m(M)&&p(s.TEXTURE_CUBE_MAP),q.__version=j.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function Te(R,M,N,X,j,q){const Me=r.convert(N.format,N.colorSpace),me=r.convert(N.type),we=y(N.internalFormat,Me,me,N.colorSpace),qe=n.get(M),re=n.get(N);if(re.__renderTarget=M,!qe.__hasExternalTextures){const ye=Math.max(1,M.width>>q),ke=Math.max(1,M.height>>q);j===s.TEXTURE_3D||j===s.TEXTURE_2D_ARRAY?t.texImage3D(j,q,we,ye,ke,M.depth,0,Me,me,null):t.texImage2D(j,q,we,ye,ke,0,Me,me,null)}t.bindFramebuffer(s.FRAMEBUFFER,R),ae(M)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,X,j,re.__webglTexture,0,K(M)):(j===s.TEXTURE_2D||j>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,X,j,re.__webglTexture,q),t.bindFramebuffer(s.FRAMEBUFFER,null)}function he(R,M,N){if(s.bindRenderbuffer(s.RENDERBUFFER,R),M.depthBuffer){const X=M.depthTexture,j=X&&X.isDepthTexture?X.type:null,q=_(M.stencilBuffer,j),Me=M.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,me=K(M);ae(M)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,me,q,M.width,M.height):N?s.renderbufferStorageMultisample(s.RENDERBUFFER,me,q,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,q,M.width,M.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Me,s.RENDERBUFFER,R)}else{const X=M.textures;for(let j=0;j<X.length;j++){const q=X[j],Me=r.convert(q.format,q.colorSpace),me=r.convert(q.type),we=y(q.internalFormat,Me,me,q.colorSpace),qe=K(M);N&&ae(M)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,qe,we,M.width,M.height):ae(M)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,qe,we,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,we,M.width,M.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function De(R,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,R),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const X=n.get(M.depthTexture);X.__renderTarget=M,(!X.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),G(M.depthTexture,0);const j=X.__webglTexture,q=K(M);if(M.depthTexture.format===ts)ae(M)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,j,0,q):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,j,0);else if(M.depthTexture.format===ds)ae(M)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,j,0,q):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,j,0);else throw new Error("Unknown depthTexture format")}function Fe(R){const M=n.get(R),N=R.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==R.depthTexture){const X=R.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),X){const j=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,X.removeEventListener("dispose",j)};X.addEventListener("dispose",j),M.__depthDisposeCallback=j}M.__boundDepthTexture=X}if(R.depthTexture&&!M.__autoAllocateDepthBuffer){if(N)throw new Error("target.depthTexture not supported in Cube render targets");De(M.__webglFramebuffer,R)}else if(N){M.__webglDepthbuffer=[];for(let X=0;X<6;X++)if(t.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer[X]),M.__webglDepthbuffer[X]===void 0)M.__webglDepthbuffer[X]=s.createRenderbuffer(),he(M.__webglDepthbuffer[X],R,!1);else{const j=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,q=M.__webglDepthbuffer[X];s.bindRenderbuffer(s.RENDERBUFFER,q),s.framebufferRenderbuffer(s.FRAMEBUFFER,j,s.RENDERBUFFER,q)}}else if(t.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=s.createRenderbuffer(),he(M.__webglDepthbuffer,R,!1);else{const X=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,j=M.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,j),s.framebufferRenderbuffer(s.FRAMEBUFFER,X,s.RENDERBUFFER,j)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ne(R,M,N){const X=n.get(R);M!==void 0&&Te(X.__webglFramebuffer,R,R.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),N!==void 0&&Fe(R)}function $e(R){const M=R.texture,N=n.get(R),X=n.get(M);R.addEventListener("dispose",A);const j=R.textures,q=R.isWebGLCubeRenderTarget===!0,Me=j.length>1;if(Me||(X.__webglTexture===void 0&&(X.__webglTexture=s.createTexture()),X.__version=M.version,o.memory.textures++),q){N.__webglFramebuffer=[];for(let me=0;me<6;me++)if(M.mipmaps&&M.mipmaps.length>0){N.__webglFramebuffer[me]=[];for(let we=0;we<M.mipmaps.length;we++)N.__webglFramebuffer[me][we]=s.createFramebuffer()}else N.__webglFramebuffer[me]=s.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){N.__webglFramebuffer=[];for(let me=0;me<M.mipmaps.length;me++)N.__webglFramebuffer[me]=s.createFramebuffer()}else N.__webglFramebuffer=s.createFramebuffer();if(Me)for(let me=0,we=j.length;me<we;me++){const qe=n.get(j[me]);qe.__webglTexture===void 0&&(qe.__webglTexture=s.createTexture(),o.memory.textures++)}if(R.samples>0&&ae(R)===!1){N.__webglMultisampledFramebuffer=s.createFramebuffer(),N.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let me=0;me<j.length;me++){const we=j[me];N.__webglColorRenderbuffer[me]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,N.__webglColorRenderbuffer[me]);const qe=r.convert(we.format,we.colorSpace),re=r.convert(we.type),ye=y(we.internalFormat,qe,re,we.colorSpace,R.isXRRenderTarget===!0),ke=K(R);s.renderbufferStorageMultisample(s.RENDERBUFFER,ke,ye,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+me,s.RENDERBUFFER,N.__webglColorRenderbuffer[me])}s.bindRenderbuffer(s.RENDERBUFFER,null),R.depthBuffer&&(N.__webglDepthRenderbuffer=s.createRenderbuffer(),he(N.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(q){t.bindTexture(s.TEXTURE_CUBE_MAP,X.__webglTexture),Ue(s.TEXTURE_CUBE_MAP,M);for(let me=0;me<6;me++)if(M.mipmaps&&M.mipmaps.length>0)for(let we=0;we<M.mipmaps.length;we++)Te(N.__webglFramebuffer[me][we],R,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+me,we);else Te(N.__webglFramebuffer[me],R,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+me,0);m(M)&&p(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Me){for(let me=0,we=j.length;me<we;me++){const qe=j[me],re=n.get(qe);t.bindTexture(s.TEXTURE_2D,re.__webglTexture),Ue(s.TEXTURE_2D,qe),Te(N.__webglFramebuffer,R,qe,s.COLOR_ATTACHMENT0+me,s.TEXTURE_2D,0),m(qe)&&p(s.TEXTURE_2D)}t.unbindTexture()}else{let me=s.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(me=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(me,X.__webglTexture),Ue(me,M),M.mipmaps&&M.mipmaps.length>0)for(let we=0;we<M.mipmaps.length;we++)Te(N.__webglFramebuffer[we],R,M,s.COLOR_ATTACHMENT0,me,we);else Te(N.__webglFramebuffer,R,M,s.COLOR_ATTACHMENT0,me,0);m(M)&&p(me),t.unbindTexture()}R.depthBuffer&&Fe(R)}function ee(R){const M=R.textures;for(let N=0,X=M.length;N<X;N++){const j=M[N];if(m(j)){const q=x(R),Me=n.get(j).__webglTexture;t.bindTexture(q,Me),p(q),t.unbindTexture()}}}const oe=[],C=[];function ie(R){if(R.samples>0){if(ae(R)===!1){const M=R.textures,N=R.width,X=R.height;let j=s.COLOR_BUFFER_BIT;const q=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Me=n.get(R),me=M.length>1;if(me)for(let we=0;we<M.length;we++)t.bindFramebuffer(s.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+we,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Me.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+we,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Me.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Me.__webglFramebuffer);for(let we=0;we<M.length;we++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(j|=s.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(j|=s.STENCIL_BUFFER_BIT)),me){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Me.__webglColorRenderbuffer[we]);const qe=n.get(M[we]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,qe,0)}s.blitFramebuffer(0,0,N,X,0,0,N,X,j,s.NEAREST),l===!0&&(oe.length=0,C.length=0,oe.push(s.COLOR_ATTACHMENT0+we),R.depthBuffer&&R.resolveDepthBuffer===!1&&(oe.push(q),C.push(q),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,C)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,oe))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),me)for(let we=0;we<M.length;we++){t.bindFramebuffer(s.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+we,s.RENDERBUFFER,Me.__webglColorRenderbuffer[we]);const qe=n.get(M[we]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Me.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+we,s.TEXTURE_2D,qe,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Me.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){const M=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[M])}}}function K(R){return Math.min(i.maxSamples,R.samples)}function ae(R){const M=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function ne(R){const M=o.render.frame;h.get(R)!==M&&(h.set(R,M),R.update())}function Re(R,M){const N=R.colorSpace,X=R.format,j=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||N!==Wt&&N!==ei&&(nt.getTransfer(N)===mt?(X!==on||j!==Gn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",N)),M}function pe(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=k,this.resetTextureUnits=B,this.setTexture2D=G,this.setTexture2DArray=W,this.setTexture3D=Q,this.setTextureCube=H,this.rebindTextures=Ne,this.setupRenderTarget=$e,this.updateRenderTargetMipmap=ee,this.updateMultisampleRenderTarget=ie,this.setupDepthRenderbuffer=Fe,this.setupFrameBufferTexture=Te,this.useMultisampledRTT=ae}function r_(s,e){function t(n,i=ei){let r;const o=nt.getTransfer(i);if(n===Gn)return s.UNSIGNED_BYTE;if(n===ul)return s.UNSIGNED_SHORT_4_4_4_4;if(n===fl)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Yh)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Wh)return s.BYTE;if(n===Xh)return s.SHORT;if(n===Ws)return s.UNSIGNED_SHORT;if(n===dl)return s.INT;if(n===Ti)return s.UNSIGNED_INT;if(n===pn)return s.FLOAT;if(n===Js)return s.HALF_FLOAT;if(n===qh)return s.ALPHA;if(n===Kh)return s.RGB;if(n===on)return s.RGBA;if(n===jh)return s.LUMINANCE;if(n===$h)return s.LUMINANCE_ALPHA;if(n===ts)return s.DEPTH_COMPONENT;if(n===ds)return s.DEPTH_STENCIL;if(n===pl)return s.RED;if(n===ml)return s.RED_INTEGER;if(n===Zh)return s.RG;if(n===gl)return s.RG_INTEGER;if(n===vl)return s.RGBA_INTEGER;if(n===Hr||n===Vr||n===Gr||n===Wr)if(o===mt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Hr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Vr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Gr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Wr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Hr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Vr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Gr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Wr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===va||n===ya||n===_a||n===xa)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===va)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ya)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===_a)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===xa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ma||n===wa||n===Sa)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ma||n===wa)return o===mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Sa)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ba||n===Ta||n===Ea||n===Aa||n===Ra||n===Ca||n===Ia||n===Pa||n===La||n===Da||n===Na||n===Ua||n===Fa||n===Oa)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ba)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ta)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ea)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Aa)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ra)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ca)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ia)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Pa)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===La)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Da)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Na)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ua)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Fa)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Oa)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Xr||n===Ba||n===ka)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Xr)return o===mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ba)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ka)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Jh||n===za||n===Ha||n===Va)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Xr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===za)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ha)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Va)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===hs?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}const o_={type:"move"};class ea{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Le,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Le,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Le,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const v of e.hand.values()){const m=t.getJointPose(v,n),p=this._getHandJoint(c,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,g=.005;c.inputState.pinching&&u>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(o_)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Le;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const a_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,l_=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class c_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const i=new Pt,r=e.properties.get(i);r.__webglTexture=t.texture,(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new _n({vertexShader:a_,fragmentShader:l_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new D(new zn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class h_ extends Ci{constructor(e,t){super();const n=this;let i=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,g=null;const v=new c_,m=t.getContextAttributes();let p=null,x=null;const y=[],_=[],E=new ue;let T=null;const A=new Yt;A.viewport=new ot;const P=new Yt;P.viewport=new ot;const S=[A,P],w=new vm;let L=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let ce=y[J];return ce===void 0&&(ce=new ea,y[J]=ce),ce.getTargetRaySpace()},this.getControllerGrip=function(J){let ce=y[J];return ce===void 0&&(ce=new ea,y[J]=ce),ce.getGripSpace()},this.getHand=function(J){let ce=y[J];return ce===void 0&&(ce=new ea,y[J]=ce),ce.getHandSpace()};function k(J){const ce=_.indexOf(J.inputSource);if(ce===-1)return;const Te=y[ce];Te!==void 0&&(Te.update(J.inputSource,J.frame,c||o),Te.dispatchEvent({type:J.type,data:J.inputSource}))}function z(){i.removeEventListener("select",k),i.removeEventListener("selectstart",k),i.removeEventListener("selectend",k),i.removeEventListener("squeeze",k),i.removeEventListener("squeezestart",k),i.removeEventListener("squeezeend",k),i.removeEventListener("end",z),i.removeEventListener("inputsourceschange",G);for(let J=0;J<y.length;J++){const ce=_[J];ce!==null&&(_[J]=null,y[J].disconnect(ce))}L=null,B=null,v.reset(),e.setRenderTarget(p),f=null,u=null,d=null,i=null,x=null,Je.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(J){if(i=J,i!==null){if(p=e.getRenderTarget(),i.addEventListener("select",k),i.addEventListener("selectstart",k),i.addEventListener("selectend",k),i.addEventListener("squeeze",k),i.addEventListener("squeezestart",k),i.addEventListener("squeezeend",k),i.addEventListener("end",z),i.addEventListener("inputsourceschange",G),m.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(E),i.enabledFeatures!==void 0&&i.enabledFeatures.includes("layers")){let Te=null,he=null,De=null;m.depth&&(De=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Te=m.stencil?ds:ts,he=m.stencil?hs:Ti);const Fe={colorFormat:t.RGBA8,depthFormat:De,scaleFactor:r};d=new XRWebGLBinding(i,t),u=d.createProjectionLayer(Fe),i.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),x=new Ei(u.textureWidth,u.textureHeight,{format:on,type:Gn,depthTexture:new pd(u.textureWidth,u.textureHeight,he,void 0,void 0,void 0,void 0,void 0,void 0,Te),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}else{const Te={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,t,Te),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new Ei(f.framebufferWidth,f.framebufferHeight,{format:on,type:Gn,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),Je.setContext(i),Je.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function G(J){for(let ce=0;ce<J.removed.length;ce++){const Te=J.removed[ce],he=_.indexOf(Te);he>=0&&(_[he]=null,y[he].disconnect(Te))}for(let ce=0;ce<J.added.length;ce++){const Te=J.added[ce];let he=_.indexOf(Te);if(he===-1){for(let Fe=0;Fe<y.length;Fe++)if(Fe>=_.length){_.push(Te),he=Fe;break}else if(_[Fe]===null){_[Fe]=Te,he=Fe;break}if(he===-1)break}const De=y[he];De&&De.connect(Te)}}const W=new I,Q=new I;function H(J,ce,Te){W.setFromMatrixPosition(ce.matrixWorld),Q.setFromMatrixPosition(Te.matrixWorld);const he=W.distanceTo(Q),De=ce.projectionMatrix.elements,Fe=Te.projectionMatrix.elements,Ne=De[14]/(De[10]-1),$e=De[14]/(De[10]+1),ee=(De[9]+1)/De[5],oe=(De[9]-1)/De[5],C=(De[8]-1)/De[0],ie=(Fe[8]+1)/Fe[0],K=Ne*C,ae=Ne*ie,ne=he/(-C+ie),Re=ne*-C;if(ce.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(Re),J.translateZ(ne),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),De[10]===-1)J.projectionMatrix.copy(ce.projectionMatrix),J.projectionMatrixInverse.copy(ce.projectionMatrixInverse);else{const pe=Ne+ne,R=$e+ne,M=K-Re,N=ae+(he-Re),X=ee*$e/R*pe,j=oe*$e/R*pe;J.projectionMatrix.makePerspective(M,N,X,j,pe,R),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function se(J,ce){ce===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(ce.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(i===null)return;let ce=J.near,Te=J.far;v.texture!==null&&(v.depthNear>0&&(ce=v.depthNear),v.depthFar>0&&(Te=v.depthFar)),w.near=P.near=A.near=ce,w.far=P.far=A.far=Te,(L!==w.near||B!==w.far)&&(i.updateRenderState({depthNear:w.near,depthFar:w.far}),L=w.near,B=w.far),A.layers.mask=J.layers.mask|2,P.layers.mask=J.layers.mask|4,w.layers.mask=A.layers.mask|P.layers.mask;const he=J.parent,De=w.cameras;se(w,he);for(let Fe=0;Fe<De.length;Fe++)se(De[Fe],he);De.length===2?H(w,A,P):w.projectionMatrix.copy(A.projectionMatrix),fe(J,w,he)};function fe(J,ce,Te){Te===null?J.matrix.copy(ce.matrixWorld):(J.matrix.copy(Te.matrixWorld),J.matrix.invert(),J.matrix.multiply(ce.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(ce.projectionMatrix),J.projectionMatrixInverse.copy(ce.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=us*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(J){l=J,u!==null&&(u.fixedFoveation=J),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=J)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(w)};let Ae=null;function Ue(J,ce){if(h=ce.getViewerPose(c||o),g=ce,h!==null){const Te=h.views;f!==null&&(e.setRenderTargetFramebuffer(x,f.framebuffer),e.setRenderTarget(x));let he=!1;Te.length!==w.cameras.length&&(w.cameras.length=0,he=!0);for(let Fe=0;Fe<Te.length;Fe++){const Ne=Te[Fe];let $e=null;if(f!==null)$e=f.getViewport(Ne);else{const oe=d.getViewSubImage(u,Ne);$e=oe.viewport,Fe===0&&(e.setRenderTargetTextures(x,oe.colorTexture,u.ignoreDepthValues?void 0:oe.depthStencilTexture),e.setRenderTarget(x))}let ee=S[Fe];ee===void 0&&(ee=new Yt,ee.layers.enable(Fe),ee.viewport=new ot,S[Fe]=ee),ee.matrix.fromArray(Ne.transform.matrix),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.projectionMatrix.fromArray(Ne.projectionMatrix),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert(),ee.viewport.set($e.x,$e.y,$e.width,$e.height),Fe===0&&(w.matrix.copy(ee.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),he===!0&&w.cameras.push(ee)}const De=i.enabledFeatures;if(De&&De.includes("depth-sensing")){const Fe=d.getDepthInformation(Te[0]);Fe&&Fe.isValid&&Fe.texture&&v.init(e,Fe,i.renderState)}}for(let Te=0;Te<y.length;Te++){const he=_[Te],De=y[Te];he!==null&&De!==void 0&&De.update(he,ce,c||o)}Ae&&Ae(J,ce),ce.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ce}),g=null}const Je=new Ed;Je.setAnimationLoop(Ue),this.setAnimationLoop=function(J){Ae=J},this.dispose=function(){}}}const mi=new wn,d_=new We;function u_(s,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,ld(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,x,y,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),d(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),u(m,p),p.isMeshPhysicalMaterial&&f(m,p,_)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,x,y):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===qt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===qt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const x=e.get(p),y=x.envMap,_=x.envMapRotation;y&&(m.envMap.value=y,mi.copy(_),mi.x*=-1,mi.y*=-1,mi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(mi.y*=-1,mi.z*=-1),m.envMapRotation.value.setFromMatrix4(d_.makeRotationFromEuler(mi)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,x,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*x,m.scale.value=y*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,x){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===qt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){const x=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function f_(s,e,t,n){let i={},r={},o=[];const a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,y){const _=y.program;n.uniformBlockBinding(x,_)}function c(x,y){let _=i[x.id];_===void 0&&(g(x),_=h(x),i[x.id]=_,x.addEventListener("dispose",m));const E=y.program;n.updateUBOMapping(x,E);const T=e.render.frame;r[x.id]!==T&&(u(x),r[x.id]=T)}function h(x){const y=d();x.__bindingPointIndex=y;const _=s.createBuffer(),E=x.__size,T=x.usage;return s.bindBuffer(s.UNIFORM_BUFFER,_),s.bufferData(s.UNIFORM_BUFFER,E,T),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,y,_),_}function d(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(x){const y=i[x.id],_=x.uniforms,E=x.__cache;s.bindBuffer(s.UNIFORM_BUFFER,y);for(let T=0,A=_.length;T<A;T++){const P=Array.isArray(_[T])?_[T]:[_[T]];for(let S=0,w=P.length;S<w;S++){const L=P[S];if(f(L,T,S,E)===!0){const B=L.__offset,k=Array.isArray(L.value)?L.value:[L.value];let z=0;for(let G=0;G<k.length;G++){const W=k[G],Q=v(W);typeof W=="number"||typeof W=="boolean"?(L.__data[0]=W,s.bufferSubData(s.UNIFORM_BUFFER,B+z,L.__data)):W.isMatrix3?(L.__data[0]=W.elements[0],L.__data[1]=W.elements[1],L.__data[2]=W.elements[2],L.__data[3]=0,L.__data[4]=W.elements[3],L.__data[5]=W.elements[4],L.__data[6]=W.elements[5],L.__data[7]=0,L.__data[8]=W.elements[6],L.__data[9]=W.elements[7],L.__data[10]=W.elements[8],L.__data[11]=0):(W.toArray(L.__data,z),z+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,B,L.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(x,y,_,E){const T=x.value,A=y+"_"+_;if(E[A]===void 0)return typeof T=="number"||typeof T=="boolean"?E[A]=T:E[A]=T.clone(),!0;{const P=E[A];if(typeof T=="number"||typeof T=="boolean"){if(P!==T)return E[A]=T,!0}else if(P.equals(T)===!1)return P.copy(T),!0}return!1}function g(x){const y=x.uniforms;let _=0;const E=16;for(let A=0,P=y.length;A<P;A++){const S=Array.isArray(y[A])?y[A]:[y[A]];for(let w=0,L=S.length;w<L;w++){const B=S[w],k=Array.isArray(B.value)?B.value:[B.value];for(let z=0,G=k.length;z<G;z++){const W=k[z],Q=v(W),H=_%E,se=H%Q.boundary,fe=H+se;_+=se,fe!==0&&E-fe<Q.storage&&(_+=E-fe),B.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=_,_+=Q.storage}}}const T=_%E;return T>0&&(_+=E-T),x.__size=_,x.__cache={},this}function v(x){const y={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(y.boundary=4,y.storage=4):x.isVector2?(y.boundary=8,y.storage=8):x.isVector3||x.isColor?(y.boundary=16,y.storage=12):x.isVector4?(y.boundary=16,y.storage=16):x.isMatrix3?(y.boundary=48,y.storage=48):x.isMatrix4?(y.boundary=64,y.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),y}function m(x){const y=x.target;y.removeEventListener("dispose",m);const _=o.indexOf(y.__bindingPointIndex);o.splice(_,1),s.deleteBuffer(i[y.id]),delete i[y.id],delete r[y.id]}function p(){for(const x in i)s.deleteBuffer(i[x]);o=[],i={},r={}}return{bind:l,update:c,dispose:p}}class p_{constructor(e={}){const{canvas:t=Nf(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,p=null;const x=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=It,this.toneMapping=ri,this.toneMappingExposure=1;const _=this;let E=!1,T=0,A=0,P=null,S=-1,w=null;const L=new ot,B=new ot;let k=null;const z=new ve(0);let G=0,W=t.width,Q=t.height,H=1,se=null,fe=null;const Ae=new ot(0,0,W,Q),Ue=new ot(0,0,W,Q);let Je=!1;const J=new Sl;let ce=!1,Te=!1;this.transmissionResolutionScale=1;const he=new We,De=new We,Fe=new I,Ne=new ot,$e={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ee=!1;function oe(){return P===null?H:1}let C=n;function ie(b,F){return t.getContext(b,F)}try{const b={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${hl}`),t.addEventListener("webglcontextlost",te,!1),t.addEventListener("webglcontextrestored",Ee,!1),t.addEventListener("webglcontextcreationerror",Se,!1),C===null){const F="webgl2";if(C=ie(F,b),C===null)throw ie(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let K,ae,ne,Re,pe,R,M,N,X,j,q,Me,me,we,qe,re,ye,ke,ze,Ie,tt,Ke,gt,U;function _e(){K=new Sv(C),K.init(),Ke=new r_(C,K),ae=new vv(C,K,e,Ke),ne=new i_(C,K),ae.reverseDepthBuffer&&u&&ne.buffers.depth.setReversed(!0),Re=new Ev(C),pe=new Wy,R=new s_(C,K,ne,pe,ae,Ke,Re),M=new _v(_),N=new wv(_),X=new Dm(C),gt=new mv(C,X),j=new bv(C,X,Re,gt),q=new Rv(C,j,X,Re),ze=new Av(C,ae,R),re=new yv(pe),Me=new Gy(_,M,N,K,ae,gt,re),me=new u_(_,pe),we=new Yy,qe=new Jy(K),ke=new pv(_,M,N,ne,q,f,l),ye=new t_(_,q,ae),U=new f_(C,Re,ae,ne),Ie=new gv(C,K,Re),tt=new Tv(C,K,Re),Re.programs=Me.programs,_.capabilities=ae,_.extensions=K,_.properties=pe,_.renderLists=we,_.shadowMap=ye,_.state=ne,_.info=Re}_e();const $=new h_(_,C);this.xr=$,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){const b=K.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=K.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(b){b!==void 0&&(H=b,this.setSize(W,Q,!1))},this.getSize=function(b){return b.set(W,Q)},this.setSize=function(b,F,V=!0){if($.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=b,Q=F,t.width=Math.floor(b*H),t.height=Math.floor(F*H),V===!0&&(t.style.width=b+"px",t.style.height=F+"px"),this.setViewport(0,0,b,F)},this.getDrawingBufferSize=function(b){return b.set(W*H,Q*H).floor()},this.setDrawingBufferSize=function(b,F,V){W=b,Q=F,H=V,t.width=Math.floor(b*V),t.height=Math.floor(F*V),this.setViewport(0,0,b,F)},this.getCurrentViewport=function(b){return b.copy(L)},this.getViewport=function(b){return b.copy(Ae)},this.setViewport=function(b,F,V,Y){b.isVector4?Ae.set(b.x,b.y,b.z,b.w):Ae.set(b,F,V,Y),ne.viewport(L.copy(Ae).multiplyScalar(H).round())},this.getScissor=function(b){return b.copy(Ue)},this.setScissor=function(b,F,V,Y){b.isVector4?Ue.set(b.x,b.y,b.z,b.w):Ue.set(b,F,V,Y),ne.scissor(B.copy(Ue).multiplyScalar(H).round())},this.getScissorTest=function(){return Je},this.setScissorTest=function(b){ne.setScissorTest(Je=b)},this.setOpaqueSort=function(b){se=b},this.setTransparentSort=function(b){fe=b},this.getClearColor=function(b){return b.copy(ke.getClearColor())},this.setClearColor=function(){ke.setClearColor.apply(ke,arguments)},this.getClearAlpha=function(){return ke.getClearAlpha()},this.setClearAlpha=function(){ke.setClearAlpha.apply(ke,arguments)},this.clear=function(b=!0,F=!0,V=!0){let Y=0;if(b){let O=!1;if(P!==null){const le=P.texture.format;O=le===vl||le===gl||le===ml}if(O){const le=P.texture.type,xe=le===Gn||le===Ti||le===Ws||le===hs||le===ul||le===fl,Ce=ke.getClearColor(),Pe=ke.getClearAlpha(),He=Ce.r,Ve=Ce.g,Oe=Ce.b;xe?(g[0]=He,g[1]=Ve,g[2]=Oe,g[3]=Pe,C.clearBufferuiv(C.COLOR,0,g)):(v[0]=He,v[1]=Ve,v[2]=Oe,v[3]=Pe,C.clearBufferiv(C.COLOR,0,v))}else Y|=C.COLOR_BUFFER_BIT}F&&(Y|=C.DEPTH_BUFFER_BIT),V&&(Y|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",te,!1),t.removeEventListener("webglcontextrestored",Ee,!1),t.removeEventListener("webglcontextcreationerror",Se,!1),ke.dispose(),we.dispose(),qe.dispose(),pe.dispose(),M.dispose(),N.dispose(),q.dispose(),gt.dispose(),U.dispose(),Me.dispose(),$.dispose(),$.removeEventListener("sessionstart",Ul),$.removeEventListener("sessionend",Fl),li.stop()};function te(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function Ee(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;const b=Re.autoReset,F=ye.enabled,V=ye.autoUpdate,Y=ye.needsUpdate,O=ye.type;_e(),Re.autoReset=b,ye.enabled=F,ye.autoUpdate=V,ye.needsUpdate=Y,ye.type=O}function Se(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Xe(b){const F=b.target;F.removeEventListener("dispose",Xe),xt(F)}function xt(b){Ft(b),pe.remove(b)}function Ft(b){const F=pe.get(b).programs;F!==void 0&&(F.forEach(function(V){Me.releaseProgram(V)}),b.isShaderMaterial&&Me.releaseShaderCache(b))}this.renderBufferDirect=function(b,F,V,Y,O,le){F===null&&(F=$e);const xe=O.isMesh&&O.matrixWorld.determinant()<0,Ce=Jd(b,F,V,Y,O);ne.setMaterial(Y,xe);let Pe=V.index,He=1;if(Y.wireframe===!0){if(Pe=j.getWireframeAttribute(V),Pe===void 0)return;He=2}const Ve=V.drawRange,Oe=V.attributes.position;let it=Ve.start*He,at=(Ve.start+Ve.count)*He;le!==null&&(it=Math.max(it,le.start*He),at=Math.min(at,(le.start+le.count)*He)),Pe!==null?(it=Math.max(it,0),at=Math.min(at,Pe.count)):Oe!=null&&(it=Math.max(it,0),at=Math.min(at,Oe.count));const bt=at-it;if(bt<0||bt===1/0)return;gt.setup(O,Y,Ce,V,Pe);let Mt,st=Ie;if(Pe!==null&&(Mt=X.get(Pe),st=tt,st.setIndex(Mt)),O.isMesh)Y.wireframe===!0?(ne.setLineWidth(Y.wireframeLinewidth*oe()),st.setMode(C.LINES)):st.setMode(C.TRIANGLES);else if(O.isLine){let Be=Y.linewidth;Be===void 0&&(Be=1),ne.setLineWidth(Be*oe()),O.isLineSegments?st.setMode(C.LINES):O.isLineLoop?st.setMode(C.LINE_LOOP):st.setMode(C.LINE_STRIP)}else O.isPoints?st.setMode(C.POINTS):O.isSprite&&st.setMode(C.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)st.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(K.get("WEBGL_multi_draw"))st.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{const Be=O._multiDrawStarts,Lt=O._multiDrawCounts,lt=O._multiDrawCount,cn=Pe?X.get(Pe).bytesPerElement:1,Pi=pe.get(Y).currentProgram.getUniforms();for(let Kt=0;Kt<lt;Kt++)Pi.setValue(C,"_gl_DrawID",Kt),st.render(Be[Kt]/cn,Lt[Kt])}else if(O.isInstancedMesh)st.renderInstances(it,bt,O.count);else if(V.isInstancedBufferGeometry){const Be=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,Lt=Math.min(V.instanceCount,Be);st.renderInstances(it,bt,Lt)}else st.render(it,bt)};function dt(b,F,V){b.transparent===!0&&b.side===Ge&&b.forceSinglePass===!1?(b.side=qt,b.needsUpdate=!0,ir(b,F,V),b.side=Vn,b.needsUpdate=!0,ir(b,F,V),b.side=Ge):ir(b,F,V)}this.compile=function(b,F,V=null){V===null&&(V=b),p=qe.get(V),p.init(F),y.push(p),V.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),b!==V&&b.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),p.setupLights();const Y=new Set;return b.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;const le=O.material;if(le)if(Array.isArray(le))for(let xe=0;xe<le.length;xe++){const Ce=le[xe];dt(Ce,V,O),Y.add(Ce)}else dt(le,V,O),Y.add(le)}),y.pop(),p=null,Y},this.compileAsync=function(b,F,V=null){const Y=this.compile(b,F,V);return new Promise(O=>{function le(){if(Y.forEach(function(xe){pe.get(xe).currentProgram.isReady()&&Y.delete(xe)}),Y.size===0){O(b);return}setTimeout(le,10)}K.get("KHR_parallel_shader_compile")!==null?le():setTimeout(le,10)})};let ln=null;function An(b){ln&&ln(b)}function Ul(){li.stop()}function Fl(){li.start()}const li=new Ed;li.setAnimationLoop(An),typeof self<"u"&&li.setContext(self),this.setAnimationLoop=function(b){ln=b,$.setAnimationLoop(b),b===null?li.stop():li.start()},$.addEventListener("sessionstart",Ul),$.addEventListener("sessionend",Fl),this.render=function(b,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),$.enabled===!0&&$.isPresenting===!0&&($.cameraAutoUpdate===!0&&$.updateCamera(F),F=$.getCamera()),b.isScene===!0&&b.onBeforeRender(_,b,F,P),p=qe.get(b,y.length),p.init(F),y.push(p),De.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),J.setFromProjectionMatrix(De),Te=this.localClippingEnabled,ce=re.init(this.clippingPlanes,Te),m=we.get(b,x.length),m.init(),x.push(m),$.enabled===!0&&$.isPresenting===!0){const le=_.xr.getDepthSensingMesh();le!==null&&po(le,F,-1/0,_.sortObjects)}po(b,F,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(se,fe),ee=$.enabled===!1||$.isPresenting===!1||$.hasDepthSensing()===!1,ee&&ke.addToRenderList(m,b),this.info.render.frame++,ce===!0&&re.beginShadows();const V=p.state.shadowsArray;ye.render(V,b,F),ce===!0&&re.endShadows(),this.info.autoReset===!0&&this.info.reset();const Y=m.opaque,O=m.transmissive;if(p.setupLights(),F.isArrayCamera){const le=F.cameras;if(O.length>0)for(let xe=0,Ce=le.length;xe<Ce;xe++){const Pe=le[xe];Bl(Y,O,b,Pe)}ee&&ke.render(b);for(let xe=0,Ce=le.length;xe<Ce;xe++){const Pe=le[xe];Ol(m,b,Pe,Pe.viewport)}}else O.length>0&&Bl(Y,O,b,F),ee&&ke.render(b),Ol(m,b,F);P!==null&&A===0&&(R.updateMultisampleRenderTarget(P),R.updateRenderTargetMipmap(P)),b.isScene===!0&&b.onAfterRender(_,b,F),gt.resetDefaultState(),S=-1,w=null,y.pop(),y.length>0?(p=y[y.length-1],ce===!0&&re.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,x.pop(),x.length>0?m=x[x.length-1]:m=null};function po(b,F,V,Y){if(b.visible===!1)return;if(b.layers.test(F.layers)){if(b.isGroup)V=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(F);else if(b.isLight)p.pushLight(b),b.castShadow&&p.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||J.intersectsSprite(b)){Y&&Ne.setFromMatrixPosition(b.matrixWorld).applyMatrix4(De);const xe=q.update(b),Ce=b.material;Ce.visible&&m.push(b,xe,Ce,V,Ne.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||J.intersectsObject(b))){const xe=q.update(b),Ce=b.material;if(Y&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Ne.copy(b.boundingSphere.center)):(xe.boundingSphere===null&&xe.computeBoundingSphere(),Ne.copy(xe.boundingSphere.center)),Ne.applyMatrix4(b.matrixWorld).applyMatrix4(De)),Array.isArray(Ce)){const Pe=xe.groups;for(let He=0,Ve=Pe.length;He<Ve;He++){const Oe=Pe[He],it=Ce[Oe.materialIndex];it&&it.visible&&m.push(b,xe,it,V,Ne.z,Oe)}}else Ce.visible&&m.push(b,xe,Ce,V,Ne.z,null)}}const le=b.children;for(let xe=0,Ce=le.length;xe<Ce;xe++)po(le[xe],F,V,Y)}function Ol(b,F,V,Y){const O=b.opaque,le=b.transmissive,xe=b.transparent;p.setupLightsView(V),ce===!0&&re.setGlobalState(_.clippingPlanes,V),Y&&ne.viewport(L.copy(Y)),O.length>0&&nr(O,F,V),le.length>0&&nr(le,F,V),xe.length>0&&nr(xe,F,V),ne.buffers.depth.setTest(!0),ne.buffers.depth.setMask(!0),ne.buffers.color.setMask(!0),ne.setPolygonOffset(!1)}function Bl(b,F,V,Y){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Y.id]===void 0&&(p.state.transmissionRenderTarget[Y.id]=new Ei(1,1,{generateMipmaps:!0,type:K.has("EXT_color_buffer_half_float")||K.has("EXT_color_buffer_float")?Js:Gn,minFilter:On,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:nt.workingColorSpace}));const le=p.state.transmissionRenderTarget[Y.id],xe=Y.viewport||L;le.setSize(xe.z*_.transmissionResolutionScale,xe.w*_.transmissionResolutionScale);const Ce=_.getRenderTarget();_.setRenderTarget(le),_.getClearColor(z),G=_.getClearAlpha(),G<1&&_.setClearColor(16777215,.5),_.clear(),ee&&ke.render(V);const Pe=_.toneMapping;_.toneMapping=ri;const He=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),p.setupLightsView(Y),ce===!0&&re.setGlobalState(_.clippingPlanes,Y),nr(b,V,Y),R.updateMultisampleRenderTarget(le),R.updateRenderTargetMipmap(le),K.has("WEBGL_multisampled_render_to_texture")===!1){let Ve=!1;for(let Oe=0,it=F.length;Oe<it;Oe++){const at=F[Oe],bt=at.object,Mt=at.geometry,st=at.material,Be=at.group;if(st.side===Ge&&bt.layers.test(Y.layers)){const Lt=st.side;st.side=qt,st.needsUpdate=!0,kl(bt,V,Y,Mt,st,Be),st.side=Lt,st.needsUpdate=!0,Ve=!0}}Ve===!0&&(R.updateMultisampleRenderTarget(le),R.updateRenderTargetMipmap(le))}_.setRenderTarget(Ce),_.setClearColor(z,G),He!==void 0&&(Y.viewport=He),_.toneMapping=Pe}function nr(b,F,V){const Y=F.isScene===!0?F.overrideMaterial:null;for(let O=0,le=b.length;O<le;O++){const xe=b[O],Ce=xe.object,Pe=xe.geometry,He=Y===null?xe.material:Y,Ve=xe.group;Ce.layers.test(V.layers)&&kl(Ce,F,V,Pe,He,Ve)}}function kl(b,F,V,Y,O,le){b.onBeforeRender(_,F,V,Y,O,le),b.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),O.onBeforeRender(_,F,V,Y,b,le),O.transparent===!0&&O.side===Ge&&O.forceSinglePass===!1?(O.side=qt,O.needsUpdate=!0,_.renderBufferDirect(V,F,Y,O,b,le),O.side=Vn,O.needsUpdate=!0,_.renderBufferDirect(V,F,Y,O,b,le),O.side=Ge):_.renderBufferDirect(V,F,Y,O,b,le),b.onAfterRender(_,F,V,Y,O,le)}function ir(b,F,V){F.isScene!==!0&&(F=$e);const Y=pe.get(b),O=p.state.lights,le=p.state.shadowsArray,xe=O.state.version,Ce=Me.getParameters(b,O.state,le,F,V),Pe=Me.getProgramCacheKey(Ce);let He=Y.programs;Y.environment=b.isMeshStandardMaterial?F.environment:null,Y.fog=F.fog,Y.envMap=(b.isMeshStandardMaterial?N:M).get(b.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&b.envMap===null?F.environmentRotation:b.envMapRotation,He===void 0&&(b.addEventListener("dispose",Xe),He=new Map,Y.programs=He);let Ve=He.get(Pe);if(Ve!==void 0){if(Y.currentProgram===Ve&&Y.lightsStateVersion===xe)return Hl(b,Ce),Ve}else Ce.uniforms=Me.getUniforms(b),b.onBeforeCompile(Ce,_),Ve=Me.acquireProgram(Ce,Pe),He.set(Pe,Ve),Y.uniforms=Ce.uniforms;const Oe=Y.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Oe.clippingPlanes=re.uniform),Hl(b,Ce),Y.needsLights=eu(b),Y.lightsStateVersion=xe,Y.needsLights&&(Oe.ambientLightColor.value=O.state.ambient,Oe.lightProbe.value=O.state.probe,Oe.directionalLights.value=O.state.directional,Oe.directionalLightShadows.value=O.state.directionalShadow,Oe.spotLights.value=O.state.spot,Oe.spotLightShadows.value=O.state.spotShadow,Oe.rectAreaLights.value=O.state.rectArea,Oe.ltc_1.value=O.state.rectAreaLTC1,Oe.ltc_2.value=O.state.rectAreaLTC2,Oe.pointLights.value=O.state.point,Oe.pointLightShadows.value=O.state.pointShadow,Oe.hemisphereLights.value=O.state.hemi,Oe.directionalShadowMap.value=O.state.directionalShadowMap,Oe.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Oe.spotShadowMap.value=O.state.spotShadowMap,Oe.spotLightMatrix.value=O.state.spotLightMatrix,Oe.spotLightMap.value=O.state.spotLightMap,Oe.pointShadowMap.value=O.state.pointShadowMap,Oe.pointShadowMatrix.value=O.state.pointShadowMatrix),Y.currentProgram=Ve,Y.uniformsList=null,Ve}function zl(b){if(b.uniformsList===null){const F=b.currentProgram.getUniforms();b.uniformsList=Yr.seqWithValue(F.seq,b.uniforms)}return b.uniformsList}function Hl(b,F){const V=pe.get(b);V.outputColorSpace=F.outputColorSpace,V.batching=F.batching,V.batchingColor=F.batchingColor,V.instancing=F.instancing,V.instancingColor=F.instancingColor,V.instancingMorph=F.instancingMorph,V.skinning=F.skinning,V.morphTargets=F.morphTargets,V.morphNormals=F.morphNormals,V.morphColors=F.morphColors,V.morphTargetsCount=F.morphTargetsCount,V.numClippingPlanes=F.numClippingPlanes,V.numIntersection=F.numClipIntersection,V.vertexAlphas=F.vertexAlphas,V.vertexTangents=F.vertexTangents,V.toneMapping=F.toneMapping}function Jd(b,F,V,Y,O){F.isScene!==!0&&(F=$e),R.resetTextureUnits();const le=F.fog,xe=Y.isMeshStandardMaterial?F.environment:null,Ce=P===null?_.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Wt,Pe=(Y.isMeshStandardMaterial?N:M).get(Y.envMap||xe),He=Y.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Ve=!!V.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Oe=!!V.morphAttributes.position,it=!!V.morphAttributes.normal,at=!!V.morphAttributes.color;let bt=ri;Y.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(bt=_.toneMapping);const Mt=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,st=Mt!==void 0?Mt.length:0,Be=pe.get(Y),Lt=p.state.lights;if(ce===!0&&(Te===!0||b!==w)){const kt=b===w&&Y.id===S;re.setState(Y,b,kt)}let lt=!1;Y.version===Be.__version?(Be.needsLights&&Be.lightsStateVersion!==Lt.state.version||Be.outputColorSpace!==Ce||O.isBatchedMesh&&Be.batching===!1||!O.isBatchedMesh&&Be.batching===!0||O.isBatchedMesh&&Be.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Be.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Be.instancing===!1||!O.isInstancedMesh&&Be.instancing===!0||O.isSkinnedMesh&&Be.skinning===!1||!O.isSkinnedMesh&&Be.skinning===!0||O.isInstancedMesh&&Be.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Be.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Be.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Be.instancingMorph===!1&&O.morphTexture!==null||Be.envMap!==Pe||Y.fog===!0&&Be.fog!==le||Be.numClippingPlanes!==void 0&&(Be.numClippingPlanes!==re.numPlanes||Be.numIntersection!==re.numIntersection)||Be.vertexAlphas!==He||Be.vertexTangents!==Ve||Be.morphTargets!==Oe||Be.morphNormals!==it||Be.morphColors!==at||Be.toneMapping!==bt||Be.morphTargetsCount!==st)&&(lt=!0):(lt=!0,Be.__version=Y.version);let cn=Be.currentProgram;lt===!0&&(cn=ir(Y,F,O));let Pi=!1,Kt=!1,Ss=!1;const yt=cn.getUniforms(),en=Be.uniforms;if(ne.useProgram(cn.program)&&(Pi=!0,Kt=!0,Ss=!0),Y.id!==S&&(S=Y.id,Kt=!0),Pi||w!==b){ne.buffers.depth.getReversed()?(he.copy(b.projectionMatrix),Ff(he),Of(he),yt.setValue(C,"projectionMatrix",he)):yt.setValue(C,"projectionMatrix",b.projectionMatrix),yt.setValue(C,"viewMatrix",b.matrixWorldInverse);const Xt=yt.map.cameraPosition;Xt!==void 0&&Xt.setValue(C,Fe.setFromMatrixPosition(b.matrixWorld)),ae.logarithmicDepthBuffer&&yt.setValue(C,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&yt.setValue(C,"isOrthographic",b.isOrthographicCamera===!0),w!==b&&(w=b,Kt=!0,Ss=!0)}if(O.isSkinnedMesh){yt.setOptional(C,O,"bindMatrix"),yt.setOptional(C,O,"bindMatrixInverse");const kt=O.skeleton;kt&&(kt.boneTexture===null&&kt.computeBoneTexture(),yt.setValue(C,"boneTexture",kt.boneTexture,R))}O.isBatchedMesh&&(yt.setOptional(C,O,"batchingTexture"),yt.setValue(C,"batchingTexture",O._matricesTexture,R),yt.setOptional(C,O,"batchingIdTexture"),yt.setValue(C,"batchingIdTexture",O._indirectTexture,R),yt.setOptional(C,O,"batchingColorTexture"),O._colorsTexture!==null&&yt.setValue(C,"batchingColorTexture",O._colorsTexture,R));const tn=V.morphAttributes;if((tn.position!==void 0||tn.normal!==void 0||tn.color!==void 0)&&ze.update(O,V,cn),(Kt||Be.receiveShadow!==O.receiveShadow)&&(Be.receiveShadow=O.receiveShadow,yt.setValue(C,"receiveShadow",O.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(en.envMap.value=Pe,en.flipEnvMap.value=Pe.isCubeTexture&&Pe.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&F.environment!==null&&(en.envMapIntensity.value=F.environmentIntensity),Kt&&(yt.setValue(C,"toneMappingExposure",_.toneMappingExposure),Be.needsLights&&Qd(en,Ss),le&&Y.fog===!0&&me.refreshFogUniforms(en,le),me.refreshMaterialUniforms(en,Y,H,Q,p.state.transmissionRenderTarget[b.id]),Yr.upload(C,zl(Be),en,R)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Yr.upload(C,zl(Be),en,R),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&yt.setValue(C,"center",O.center),yt.setValue(C,"modelViewMatrix",O.modelViewMatrix),yt.setValue(C,"normalMatrix",O.normalMatrix),yt.setValue(C,"modelMatrix",O.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){const kt=Y.uniformsGroups;for(let Xt=0,mo=kt.length;Xt<mo;Xt++){const ci=kt[Xt];U.update(ci,cn),U.bind(ci,cn)}}return cn}function Qd(b,F){b.ambientLightColor.needsUpdate=F,b.lightProbe.needsUpdate=F,b.directionalLights.needsUpdate=F,b.directionalLightShadows.needsUpdate=F,b.pointLights.needsUpdate=F,b.pointLightShadows.needsUpdate=F,b.spotLights.needsUpdate=F,b.spotLightShadows.needsUpdate=F,b.rectAreaLights.needsUpdate=F,b.hemisphereLights.needsUpdate=F}function eu(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(b,F,V){pe.get(b.texture).__webglTexture=F,pe.get(b.depthTexture).__webglTexture=V;const Y=pe.get(b);Y.__hasExternalTextures=!0,Y.__autoAllocateDepthBuffer=V===void 0,Y.__autoAllocateDepthBuffer||K.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Y.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(b,F){const V=pe.get(b);V.__webglFramebuffer=F,V.__useDefaultFramebuffer=F===void 0};const tu=C.createFramebuffer();this.setRenderTarget=function(b,F=0,V=0){P=b,T=F,A=V;let Y=!0,O=null,le=!1,xe=!1;if(b){const Pe=pe.get(b);if(Pe.__useDefaultFramebuffer!==void 0)ne.bindFramebuffer(C.FRAMEBUFFER,null),Y=!1;else if(Pe.__webglFramebuffer===void 0)R.setupRenderTarget(b);else if(Pe.__hasExternalTextures)R.rebindTextures(b,pe.get(b.texture).__webglTexture,pe.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const Oe=b.depthTexture;if(Pe.__boundDepthTexture!==Oe){if(Oe!==null&&pe.has(Oe)&&(b.width!==Oe.image.width||b.height!==Oe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(b)}}const He=b.texture;(He.isData3DTexture||He.isDataArrayTexture||He.isCompressedArrayTexture)&&(xe=!0);const Ve=pe.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Ve[F])?O=Ve[F][V]:O=Ve[F],le=!0):b.samples>0&&R.useMultisampledRTT(b)===!1?O=pe.get(b).__webglMultisampledFramebuffer:Array.isArray(Ve)?O=Ve[V]:O=Ve,L.copy(b.viewport),B.copy(b.scissor),k=b.scissorTest}else L.copy(Ae).multiplyScalar(H).floor(),B.copy(Ue).multiplyScalar(H).floor(),k=Je;if(V!==0&&(O=tu),ne.bindFramebuffer(C.FRAMEBUFFER,O)&&Y&&ne.drawBuffers(b,O),ne.viewport(L),ne.scissor(B),ne.setScissorTest(k),le){const Pe=pe.get(b.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+F,Pe.__webglTexture,V)}else if(xe){const Pe=pe.get(b.texture),He=F;C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,Pe.__webglTexture,V,He)}else if(b!==null&&V!==0){const Pe=pe.get(b.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Pe.__webglTexture,V)}S=-1},this.readRenderTargetPixels=function(b,F,V,Y,O,le,xe){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ce=pe.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&xe!==void 0&&(Ce=Ce[xe]),Ce){ne.bindFramebuffer(C.FRAMEBUFFER,Ce);try{const Pe=b.texture,He=Pe.format,Ve=Pe.type;if(!ae.textureFormatReadable(He)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ae.textureTypeReadable(Ve)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=b.width-Y&&V>=0&&V<=b.height-O&&C.readPixels(F,V,Y,O,Ke.convert(He),Ke.convert(Ve),le)}finally{const Pe=P!==null?pe.get(P).__webglFramebuffer:null;ne.bindFramebuffer(C.FRAMEBUFFER,Pe)}}},this.readRenderTargetPixelsAsync=async function(b,F,V,Y,O,le,xe){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ce=pe.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&xe!==void 0&&(Ce=Ce[xe]),Ce){const Pe=b.texture,He=Pe.format,Ve=Pe.type;if(!ae.textureFormatReadable(He))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ae.textureTypeReadable(Ve))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(F>=0&&F<=b.width-Y&&V>=0&&V<=b.height-O){ne.bindFramebuffer(C.FRAMEBUFFER,Ce);const Oe=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,Oe),C.bufferData(C.PIXEL_PACK_BUFFER,le.byteLength,C.STREAM_READ),C.readPixels(F,V,Y,O,Ke.convert(He),Ke.convert(Ve),0);const it=P!==null?pe.get(P).__webglFramebuffer:null;ne.bindFramebuffer(C.FRAMEBUFFER,it);const at=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await Uf(C,at,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,Oe),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,le),C.deleteBuffer(Oe),C.deleteSync(at),le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(b,F=null,V=0){b.isTexture!==!0&&(ji("WebGLRenderer: copyFramebufferToTexture function signature has changed."),F=arguments[0]||null,b=arguments[1]);const Y=Math.pow(2,-V),O=Math.floor(b.image.width*Y),le=Math.floor(b.image.height*Y),xe=F!==null?F.x:0,Ce=F!==null?F.y:0;R.setTexture2D(b,0),C.copyTexSubImage2D(C.TEXTURE_2D,V,0,0,xe,Ce,O,le),ne.unbindTexture()};const nu=C.createFramebuffer(),iu=C.createFramebuffer();this.copyTextureToTexture=function(b,F,V=null,Y=null,O=0,le=null){b.isTexture!==!0&&(ji("WebGLRenderer: copyTextureToTexture function signature has changed."),Y=arguments[0]||null,b=arguments[1],F=arguments[2],le=arguments[3]||0,V=null),le===null&&(O!==0?(ji("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),le=O,O=0):le=0);let xe,Ce,Pe,He,Ve,Oe,it,at,bt;const Mt=b.isCompressedTexture?b.mipmaps[le]:b.image;if(V!==null)xe=V.max.x-V.min.x,Ce=V.max.y-V.min.y,Pe=V.isBox3?V.max.z-V.min.z:1,He=V.min.x,Ve=V.min.y,Oe=V.isBox3?V.min.z:0;else{const tn=Math.pow(2,-O);xe=Math.floor(Mt.width*tn),Ce=Math.floor(Mt.height*tn),b.isDataArrayTexture?Pe=Mt.depth:b.isData3DTexture?Pe=Math.floor(Mt.depth*tn):Pe=1,He=0,Ve=0,Oe=0}Y!==null?(it=Y.x,at=Y.y,bt=Y.z):(it=0,at=0,bt=0);const st=Ke.convert(F.format),Be=Ke.convert(F.type);let Lt;F.isData3DTexture?(R.setTexture3D(F,0),Lt=C.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(R.setTexture2DArray(F,0),Lt=C.TEXTURE_2D_ARRAY):(R.setTexture2D(F,0),Lt=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,F.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,F.unpackAlignment);const lt=C.getParameter(C.UNPACK_ROW_LENGTH),cn=C.getParameter(C.UNPACK_IMAGE_HEIGHT),Pi=C.getParameter(C.UNPACK_SKIP_PIXELS),Kt=C.getParameter(C.UNPACK_SKIP_ROWS),Ss=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,Mt.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Mt.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,He),C.pixelStorei(C.UNPACK_SKIP_ROWS,Ve),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Oe);const yt=b.isDataArrayTexture||b.isData3DTexture,en=F.isDataArrayTexture||F.isData3DTexture;if(b.isDepthTexture){const tn=pe.get(b),kt=pe.get(F),Xt=pe.get(tn.__renderTarget),mo=pe.get(kt.__renderTarget);ne.bindFramebuffer(C.READ_FRAMEBUFFER,Xt.__webglFramebuffer),ne.bindFramebuffer(C.DRAW_FRAMEBUFFER,mo.__webglFramebuffer);for(let ci=0;ci<Pe;ci++)yt&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,pe.get(b).__webglTexture,O,Oe+ci),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,pe.get(F).__webglTexture,le,bt+ci)),C.blitFramebuffer(He,Ve,xe,Ce,it,at,xe,Ce,C.DEPTH_BUFFER_BIT,C.NEAREST);ne.bindFramebuffer(C.READ_FRAMEBUFFER,null),ne.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(O!==0||b.isRenderTargetTexture||pe.has(b)){const tn=pe.get(b),kt=pe.get(F);ne.bindFramebuffer(C.READ_FRAMEBUFFER,nu),ne.bindFramebuffer(C.DRAW_FRAMEBUFFER,iu);for(let Xt=0;Xt<Pe;Xt++)yt?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,tn.__webglTexture,O,Oe+Xt):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,tn.__webglTexture,O),en?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,kt.__webglTexture,le,bt+Xt):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,kt.__webglTexture,le),O!==0?C.blitFramebuffer(He,Ve,xe,Ce,it,at,xe,Ce,C.COLOR_BUFFER_BIT,C.NEAREST):en?C.copyTexSubImage3D(Lt,le,it,at,bt+Xt,He,Ve,xe,Ce):C.copyTexSubImage2D(Lt,le,it,at,He,Ve,xe,Ce);ne.bindFramebuffer(C.READ_FRAMEBUFFER,null),ne.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else en?b.isDataTexture||b.isData3DTexture?C.texSubImage3D(Lt,le,it,at,bt,xe,Ce,Pe,st,Be,Mt.data):F.isCompressedArrayTexture?C.compressedTexSubImage3D(Lt,le,it,at,bt,xe,Ce,Pe,st,Mt.data):C.texSubImage3D(Lt,le,it,at,bt,xe,Ce,Pe,st,Be,Mt):b.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,le,it,at,xe,Ce,st,Be,Mt.data):b.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,le,it,at,Mt.width,Mt.height,st,Mt.data):C.texSubImage2D(C.TEXTURE_2D,le,it,at,xe,Ce,st,Be,Mt);C.pixelStorei(C.UNPACK_ROW_LENGTH,lt),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,cn),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Pi),C.pixelStorei(C.UNPACK_SKIP_ROWS,Kt),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Ss),le===0&&F.generateMipmaps&&C.generateMipmap(Lt),ne.unbindTexture()},this.copyTextureToTexture3D=function(b,F,V=null,Y=null,O=0){return b.isTexture!==!0&&(ji("WebGLRenderer: copyTextureToTexture3D function signature has changed."),V=arguments[0]||null,Y=arguments[1]||null,b=arguments[2],F=arguments[3],O=arguments[4]||0),ji('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(b,F,V,Y,O)},this.initRenderTarget=function(b){pe.get(b).__webglFramebuffer===void 0&&R.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?R.setTextureCube(b,0):b.isData3DTexture?R.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?R.setTexture2DArray(b,0):R.setTexture2D(b,0),ne.unbindTexture()},this.resetState=function(){T=0,A=0,P=null,ne.reset(),gt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Bn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=nt._getDrawingBufferColorSpace(e),t.unpackColorSpace=nt._getUnpackColorSpace()}}const Ki=["clear","rain","petals","snow","fireflies"];class m_{constructor(e,t,n,i){Z(this,"state");Z(this,"raycaster",new Pm);Z(this,"pointerNdc",new ue);Z(this,"activeWalk",null);Z(this,"activeDrag",null);Z(this,"activeOrbit",null);Z(this,"targetRotAngles",new Map);Z(this,"targetSliderSteps",new Map);Z(this,"targetViewYawAngle",0);Z(this,"activePointers",new Map);Z(this,"pinchStartDist",0);Z(this,"pinchStartZoom",1.18);Z(this,"autoWeather",!1);Z(this,"autoWeatherTimer",0);Z(this,"zoomPreset","large");Z(this,"splashMode",!0);Z(this,"haptics",new xu);Z(this,"lastTapTime",0);Z(this,"completed",!1);Z(this,"interacted",!1);Z(this,"rafId",0);Z(this,"lastTime",0);Z(this,"onWheel",e=>{e.preventDefault();const t=e.deltaY<0?1.07:.93;this.view.setZoomScale(this.view.getZoomScale()*t)});Z(this,"onResize",()=>{this.view.updateCameraAspect()});Z(this,"onPointerDown",e=>{if(this.completed)return;if(this.sound.unlock(),this.markInteracted(),this.activePointers.set(e.pointerId,{x:e.clientX,y:e.clientY}),this.activePointers.size===2){const l=Array.from(this.activePointers.values());this.pinchStartDist=Math.max(20,Math.hypot(l[0].x-l[1].x,l[0].y-l[1].y)),this.pinchStartZoom=this.view.getZoomScale(),this.activeDrag=null,this.activeOrbit=null;return}this.setPointerNdc(e.clientX,e.clientY),this.raycaster.setFromCamera(this.pointerNdc,this.view.camera);const t=Array.from(this.view.tileEntries.values()).filter(l=>l.spec.kind!=="decor").map(l=>l.hitMesh),n=this.raycaster.intersectObjects(t,!1),i=this.pickTargetTileFromHits(n),r=this.view.handles.flatMap(l=>l.hitTargets);if(r.length>0&&!this.activeWalk){const l=this.raycaster.intersectObjects(r,!1);if(l.length>0){const c=l[0].object.userData.mechId,h=Zs(this.state.level,c),d=(h==null?void 0:h.type)==="rotator"&&i&&i.isReachable&&i.isTopFace&&i.hit.distance<=l[0].distance+.35;if(h&&!d){if(Fh(this.state,c).ok){if(h.type==="rotator"){const f=this.projectToScreen(new I(h.pivot.x,h.pivot.y,h.pivot.z)),g=Math.atan2(e.clientY-f.y,e.clientX-f.x),v=this.view.rotatorVisualAngles.get(c)??(this.state.mechSteps[c]??h.initialStep)*(Math.PI/2);this.activeDrag={mechId:c,mech:h,pointerId:e.pointerId,startX:e.clientX,startY:e.clientY,moved:!1,startAngle:g,centerScreen:f,startRotValue:v,lastTickStep:Math.round(v/(Math.PI/2)),startSlideValue:0,slideAxisScreen:{x:0,y:-1,lenSq:1}};return}if(h.type==="slider"){const f=this.view.sliderVisualSteps.get(c)??this.state.mechSteps[c]??h.initialStep,g=this.view.getTileTopVisualPos(h.handleTileId)??new I,v=Fs(h.axis),m=this.projectToScreen(g),p=this.projectToScreen(g.clone().add(new I(v.x,v.y,v.z))),x=p.x-m.x,y=p.y-m.y,_=Math.max(400,x*x+y*y);this.activeDrag={mechId:c,mech:h,pointerId:e.pointerId,startX:e.clientX,startY:e.clientY,moved:!1,startAngle:0,centerScreen:{x:e.clientX,y:e.clientY},startRotValue:0,lastTickStep:Math.round(f),startSlideValue:f,slideAxisScreen:{x,y,lenSq:_}};return}}else if(!(i&&i.isReachable)){this.sound.playBlocked();return}}}}const o=this.raycaster.intersectObjects(Array.from(this.view.agents.values()).map(l=>l.hitMesh),!1);if(o.length>0&&!this.activeWalk){const l=o[0].object.userData.agentId;if(l==="heavy"&&this.state.activeAgent==="light"){const c=sr(this.state,"light",Vt);if(c){this.startWalk("light",c.nodes,c.edges);return}this.switchAgent("heavy");return}if(l!==this.state.activeAgent){this.switchAgent(l);return}}if(this.activeWalk)return;const a=i==null?void 0:i.tileId;this.activeOrbit={pointerId:e.pointerId,startX:e.clientX,startY:e.clientY,startYaw:this.view.viewYawAngle,moved:!1,pendingTileId:a,lastTickStep:Math.round(this.view.viewYawAngle/(Math.PI/2))}});Z(this,"onPointerMove",e=>{if(this.activePointers.has(e.pointerId)&&this.activePointers.set(e.pointerId,{x:e.clientX,y:e.clientY}),this.activePointers.size>=2){const r=Array.from(this.activePointers.values()),o=Math.max(20,Math.hypot(r[0].x-r[1].x,r[0].y-r[1].y));this.view.setZoomScale(this.pinchStartZoom*(o/this.pinchStartDist));return}const t=this.activeOrbit;if(t&&e.pointerId===t.pointerId){if(Math.hypot(e.clientX-t.startX,e.clientY-t.startY)>9&&(t.moved=!0),t.moved){const o=t.startYaw-(e.clientX-t.startX)*.0085;this.view.viewYawAngle=o,this.targetViewYawAngle=o;const a=Math.round(o/(Math.PI/2));a!==t.lastTickStep&&(t.lastTickStep=a,this.sound.playDragTick(a))}return}const n=this.activeDrag;if(!n||e.pointerId!==n.pointerId)return;if(Math.hypot(e.clientX-n.startX,e.clientY-n.startY)>7&&(n.moved=!0),n.mech.type==="rotator"){let o=Math.atan2(e.clientY-n.centerScreen.y,e.clientX-n.centerScreen.x)-n.startAngle;for(;o>Math.PI;)o-=Math.PI*2;for(;o<-Math.PI;)o+=Math.PI*2;const a=n.startRotValue+o*1.15;this.view.rotatorVisualAngles.set(n.mechId,a),this.targetRotAngles.set(n.mechId,a);const l=Math.round(a/(Math.PI/2));l!==n.lastTickStep&&(n.lastTickStep=l,this.sound.playDragTick(l))}else if(n.mech.type==="slider"){const r=e.clientX-n.startX,o=e.clientY-n.startY,a=(r*n.slideAxisScreen.x+o*n.slideAxisScreen.y)/n.slideAxisScreen.lenSq,l=Math.max(n.mech.minStep,Math.min(n.mech.maxStep,n.startSlideValue+a));this.view.sliderVisualSteps.set(n.mechId,l),this.targetSliderSteps.set(n.mechId,l);const c=Math.round(l);c!==n.lastTickStep&&(n.lastTickStep=c,n.mech.style==="boat"?this.sound.playBoatGlide():this.sound.playDragTick(c))}});Z(this,"onPointerUp",e=>{if(this.activePointers.delete(e.pointerId),this.activePointers.size>=1)return;const t=this.activeOrbit;if(t&&e.pointerId===t.pointerId){if(this.activeOrbit=null,t.moved){const i=this.view.viewYawAngle,r=Math.round(i/(Math.PI/2));this.targetViewYawAngle=r*(Math.PI/2);const o=ql(this.state,r);o.changed&&(o.newlyAlignedIllusions.length>0?(this.sound.playIllusionAlign(),this.haptics.illusion(),this.view.flashIllusions(o.newlyAlignedIllusions,this.state)):this.haptics.tick(),this.view.syncIllusionVisuals(this.state),this.view.isDebugVisible()&&this.view.rebuildDebugOverlay(this.state),this.callbacks.onStateChange(this.state))}else if(t.pendingTileId)this.tryWalkTo(t.pendingTileId);else{const i=performance.now();i-this.lastTapTime<300&&(this.setZoomPreset(this.zoomPreset),this.haptics.tick()),this.lastTapTime=i}return}const n=this.activeDrag;if(!(!n||e.pointerId!==n.pointerId)){if(this.activeDrag=null,n.mech.type==="rotator"){const i=this.view.rotatorVisualAngles.get(n.mechId)??0;let r;if(n.moved){const h=(Math.round(i/(Math.PI/2))%4+4)%4;r=n.mech.allowedSteps.includes(h)?h:n.mech.allowedSteps[0]}else{const c=this.state.mechSteps[n.mechId]??n.mech.initialStep,h=n.mech.allowedSteps.indexOf(c);r=n.mech.allowedSteps[(h+1)%n.mech.allowedSteps.length],this.sound.playDragTick(r)}const o=r*(Math.PI/2),a=Math.atan2(Math.sin(o-i),Math.cos(o-i));this.targetRotAngles.set(n.mechId,i+a);const l=Yl(this.state,n.mechId,r);l.changed&&(l.newlyAlignedIllusions.length>0?(this.sound.playIllusionAlign(),this.haptics.illusion(),this.view.flashIllusions(l.newlyAlignedIllusions,this.state)):this.haptics.tick(),this.view.syncIllusionVisuals(this.state),this.view.isDebugVisible()&&this.view.rebuildDebugOverlay(this.state),this.callbacks.onStateChange(this.state))}else if(n.mech.type==="slider"){const i=this.view.sliderVisualSteps.get(n.mechId)??n.mech.initialStep;let r;if(n.moved)r=Math.max(n.mech.minStep,Math.min(n.mech.maxStep,Math.round(i)));else{if(Xl(this.state,this.state.activeAgent)&&sr(this.state,this.state.activeAgent,n.mech.handleTileId)){this.tryWalkTo(n.mech.handleTileId);return}const a=this.state.mechSteps[n.mechId]??n.mech.initialStep;r=a<n.mech.maxStep?a+1:n.mech.minStep,this.sound.playDragTick(r)}this.targetSliderSteps.set(n.mechId,r);const o=Yl(this.state,n.mechId,r);o.changed&&(o.newlyAlignedIllusions.length>0?(this.sound.playIllusionAlign(),this.haptics.illusion(),this.view.flashIllusions(o.newlyAlignedIllusions,this.state)):this.haptics.tick(),this.view.syncIllusionVisuals(this.state),this.view.isDebugVisible()&&this.view.rebuildDebugOverlay(this.state),this.callbacks.onStateChange(this.state))}}});Z(this,"loop",e=>{var n,i,r,o,a,l;this.rafId=requestAnimationFrame(this.loop);const t=Math.min(.05,(e-this.lastTime)/1e3);this.lastTime=e;for(const[c,h]of this.targetRotAngles.entries()){if(((n=this.activeDrag)==null?void 0:n.mechId)===c)continue;const d=this.view.rotatorVisualAngles.get(c)??h,u=d+(h-d)*Math.min(1,t*12);this.view.rotatorVisualAngles.set(c,u)}for(const[c,h]of this.targetSliderSteps.entries()){if(((i=this.activeDrag)==null?void 0:i.mechId)===c)continue;const d=this.view.sliderVisualSteps.get(c)??h,u=d+(h-d)*Math.min(1,t*12);this.view.sliderVisualSteps.set(c,u)}if(this.splashMode&&!((r=this.activeOrbit)!=null&&r.moved))this.view.viewYawAngle+=t*.16;else if(!((o=this.activeOrbit)!=null&&o.moved)){const c=this.view.viewYawAngle;this.view.viewYawAngle=c+(this.targetViewYawAngle-c)*Math.min(1,t*10)}if(this.view.updateCameraPose(),this.view.syncMechanismTransforms(this.state,!1),this.updateWalk(t),this.activeWalk||this.view.syncAgentVisualPositions(this.state),this.view.tickAmbient(t,this.state),this.autoWeather&&!this.completed&&(this.autoWeatherTimer+=t,this.autoWeatherTimer>=32)){this.autoWeatherTimer=0;const c=Ki.indexOf(this.view.getWeather()),h=Ki[(c+1)%Ki.length];this.view.setWeather(h),this.sound.setWeatherAmbience(h),(l=(a=this.callbacks).onWeatherChange)==null||l.call(a,h)}this.view.render()});this.view=e,this.sound=t,this.callbacks=i,this.state=Gl(n),this.loadLevel(n),this.bindEvents(),this.lastTime=performance.now(),this.loop(this.lastTime)}loadLevel(e){var t,n;this.activeWalk=null,this.activeDrag=null,this.activeOrbit=null,this.completed=!1,this.state=Gl(e),this.targetRotAngles.clear(),this.targetSliderSteps.clear(),this.targetViewYawAngle=0;for(const i of e.mechanisms)i.type==="rotator"?this.targetRotAngles.set(i.id,i.initialStep*(Math.PI/2)):i.type==="slider"&&this.targetSliderSteps.set(i.id,i.initialStep);this.view.loadLevel(this.state),this.sound.setWeatherAmbience(this.view.getWeather()),(n=(t=this.callbacks).onWeatherChange)==null||n.call(t,this.view.getWeather()),this.callbacks.onStateChange(this.state)}getWeather(){return this.view.getWeather()}setWeather(e){var t,n;this.sound.unlock(),this.autoWeatherTimer=0,this.view.setWeather(e),this.sound.setWeatherAmbience(e),this.sound.playWeatherShift(e),(n=(t=this.callbacks).onWeatherChange)==null||n.call(t,e)}cycleWeather(){const e=Ki.indexOf(this.view.getWeather()),t=Ki[(e+1)%Ki.length];return this.setWeather(t),t}isAutoWeather(){return this.autoWeather}setAutoWeather(e){this.autoWeather=e,this.autoWeatherTimer=0}getZoomPreset(){return this.zoomPreset}setZoomPreset(e){this.zoomPreset=e,this.view.setZoomScale(e==="large"?1.18:.94)}setSplashMode(e){this.splashMode=e,e||(this.targetViewYawAngle=0,this.state.viewStep=0)}isHapticsEnabled(){return this.haptics.isEnabled()}setHapticsEnabled(e){this.haptics.setEnabled(e),e&&this.haptics.tick()}resetLevel(){this.sound.unlock(),this.loadLevel(this.state.level)}switchAgent(e){if(this.completed)return;this.sound.unlock();const t=e??(this.state.activeAgent==="light"?"heavy":"light");this.state.agents[t]&&this.state.activeAgent!==t&&(this.state.activeAgent=t,this.sound.playSwitchAgent(t),this.view.syncAgentVisualPositions(this.state),this.view.isDebugVisible()&&this.view.rebuildDebugOverlay(this.state),this.callbacks.onStateChange(this.state))}rotateWorld(e){if(this.completed||this.activeWalk)return;this.sound.unlock(),this.markInteracted(),this.targetViewYawAngle+=e*(Math.PI/2);const t=Math.round(this.targetViewYawAngle/(Math.PI/2));this.sound.playDragTick(t);const n=ql(this.state,t);n.changed&&(n.newlyAlignedIllusions.length>0&&(this.sound.playIllusionAlign(),this.view.flashIllusions(n.newlyAlignedIllusions,this.state)),this.view.syncIllusionVisuals(this.state),this.view.isDebugVisible()&&this.view.rebuildDebugOverlay(this.state),this.callbacks.onStateChange(this.state))}toggleDebug(){return this.view.toggleDebug(this.state)}markInteracted(){var e,t;this.interacted||(this.interacted=!0,(t=(e=this.callbacks).onFirstInteract)==null||t.call(e))}bindEvents(){const e=this.view.domElement;e.addEventListener("pointerdown",this.onPointerDown),e.addEventListener("wheel",this.onWheel,{passive:!1}),window.addEventListener("pointermove",this.onPointerMove),window.addEventListener("pointerup",this.onPointerUp),window.addEventListener("pointercancel",this.onPointerUp),window.addEventListener("resize",this.onResize)}dispose(){cancelAnimationFrame(this.rafId);const e=this.view.domElement;e.removeEventListener("pointerdown",this.onPointerDown),e.removeEventListener("wheel",this.onWheel),window.removeEventListener("pointermove",this.onPointerMove),window.removeEventListener("pointerup",this.onPointerUp),window.removeEventListener("pointercancel",this.onPointerUp),window.removeEventListener("resize",this.onResize)}setPointerNdc(e,t){const n=this.view.domElement.getBoundingClientRect();this.pointerNdc.x=(e-n.left)/n.width*2-1,this.pointerNdc.y=-((t-n.top)/n.height)*2+1}projectToScreen(e){const t=e.clone().project(this.view.camera),n=this.view.domElement.getBoundingClientRect();return{x:n.left+(t.x*.5+.5)*n.width,y:n.top+(-t.y*.5+.5)*n.height}}pickTargetTileFromHits(e){const t=Fn(this.state),n=this.state.activeAgent,i=this.state.agents[n];let r;for(const o of e){const a=o.object.userData.tileId;if(!a||this.state.brokenTiles[a])continue;const l=t.get(a);if(!l||ll(this.state,l.worldPos))continue;let c=!1;o.face&&(c=o.face.normal.clone().transformDirection(o.object.matrixWorld).y>.45);const d=!!(i&&!i.onHeavyHead&&i.tileId===a&&l.spec.kind==="tideSwitch")||!!sr(this.state,n,a);if(r||(r={tileId:a,hit:o,isReachable:d,isTopFace:c}),d)return{tileId:a,hit:o,isReachable:!0,isTopFace:c}}return r}tryWalkTo(e){const t=this.state.activeAgent;if(!Xl(this.state,t)){this.sound.playBlocked();return}const n=this.state.agents[t],i=mn(this.state.level,e);if(n&&!n.onHeavyHead&&n.tileId===e&&(i==null?void 0:i.kind)==="tideSwitch"){if(!cl(this.state)){this.sound.playBlocked();const l=this.view.getTileTopVisualPos(e);l&&this.view.spawnRipple(l,"#ff99a8");return}const a=Su(this.state);a.changed&&(this.sound.playTideShift(a.tideHigh),this.haptics.heavy(),a.newlyAlignedIllusions.length>0&&(this.sound.playIllusionAlign(),this.view.flashIllusions(a.newlyAlignedIllusions,this.state)),this.view.syncIllusionVisuals(this.state),this.view.isDebugVisible()&&this.view.rebuildDebugOverlay(this.state),this.callbacks.onStateChange(this.state));return}const r=sr(this.state,t,e),o=this.view.getTileTopVisualPos(e);if(!r){this.sound.playBlocked(),o&&this.view.spawnRipple(o,"#c98ca7");return}o&&this.view.spawnRipple(o,t==="light"?"#d4faff":"#ffe1a1"),this.startWalk(t,r.nodes,r.edges)}computeMirrorStepForSeg(e,t,n,i){if(!this.state.level.mirrorMode||i.kind!=="normal")return;const r=Oh(this.state,e,t.pos,n.pos);if(r)return{agent:r.agent,fromPos:r.fromPos,toPos:r.toPos,blocked:r.blocked}}startWalk(e,t,n){if(n.length===0)return;const i=n[0];this.activeWalk={agent:e,nodes:t,edges:n,segIndex:0,segT:0,segDuration:this.durationForEdge(e,i),mirrorStep:this.computeMirrorStepForSeg(e,t[0],t[1],i)}}durationForEdge(e,t){return t.kind==="illusion"?.44:t.kind==="portal"?.48:t.kind==="hop"||e==="heavy"?.34:.24}updateWalk(e){var f,g;const t=this.activeWalk;if(!t)return;t.segT+=e/t.segDuration;const n=t.nodes[t.segIndex],i=t.nodes[t.segIndex+1],r=t.edges[t.segIndex],o=this.view.agents.get(t.agent);if(t.segT>=1){o&&o.body.scale.set(1,1,1),t.portalWarped=!1;const v=Tu(this.state,t.agent,i.id);if(r.kind==="hop"?this.sound.playHop():r.kind!=="portal"&&this.sound.playStep(t.agent),v.rangBellTileId?(this.sound.playEchoBell(),this.haptics.bell(),this.view.ringBellAt(v.rangBellTileId)):v.newlyActivatedTriggers.length>0&&(this.sound.playSwitch(t.agent),this.haptics.heavy()),v.shatteredTileId&&(this.sound.playCrystalShatter(),this.view.triggerCrystalShatter(v.shatteredTileId)),v.restoredCrystals&&this.view.triggerCrystalRestore(this.state),v.toggledTide&&(this.sound.playTideShift(this.state.tideHigh),this.haptics.heavy()),t.mirrorStep&&this.view.setAgentMotion(t.mirrorStep.agent,!1),v.calmedCrowIds.length>0){this.sound.playCrowCalm();for(const p of v.calmedCrowIds)this.view.calmCrow(p)}v.collectedStar&&this.state.level.memoryStar&&(this.sound.playStarCollect(),this.haptics.collect(),this.view.collectMemoryStar(),(g=(f=this.callbacks).onStarCollected)==null||g.call(f,this.state.level,this.state.level.memoryStar.poem));const m=i.tileId?mn(this.state.level,i.tileId):void 0;if(t.agent==="light"&&(m==null?void 0:m.kind)==="goalLight"||t.agent==="heavy"&&(m==null?void 0:m.kind)==="goalHeavy"){this.sound.playGoalReach();const p=this.view.getTileTopVisualPos(m.id);p&&this.view.spawnSparkBurst(p.clone().add(new I(0,.5,0)),14)}if(this.view.syncIllusionVisuals(this.state),this.view.isDebugVisible()&&this.view.rebuildDebugOverlay(this.state),t.segIndex++,t.segT=0,t.segIndex>=t.edges.length){this.activeWalk=null,this.view.setAgentMotion(t.agent,!1),this.view.syncAgentVisualPositions(this.state),this.callbacks.onStateChange(this.state),Bh(this.state)&&!this.completed&&(this.completed=!0,this.sound.playChapterWin(),this.haptics.win(),this.view.celebrateWin(this.state),this.view.setZoomScale(this.view.getZoomScale()*.94),window.setTimeout(()=>{this.completed&&this.callbacks.onChapterComplete(this.state.level)},1150));return}t.segDuration=this.durationForEdge(t.agent,t.edges[t.segIndex]),t.mirrorStep=this.computeMirrorStepForSeg(t.agent,t.nodes[t.segIndex],t.nodes[t.segIndex+1],t.edges[t.segIndex]),this.view.syncAgentVisualPositions(this.state);return}const a=t.segT,l=t.edges.length===1?a*a*(3-2*a):t.segIndex===0?Math.pow(a,1.2):t.segIndex===t.edges.length-1?1-Math.pow(1-a,1.25):a,c=new I(n.pos.x,n.pos.y+.5,n.pos.z),h=new I(i.pos.x,i.pos.y+.5,i.pos.z),d=new I;if(r.kind==="illusion"&&r.illusionK!==void 0&&r.direction){const v=r.illusionK,m=Vl(r.direction),p=new I(m.x,m.y,m.z),x=r.illusionRay??Ph(this.state.viewStep),y=new I(v*x.x,v*x.y,v*x.z);v>0?a<.35?d.copy(c).addScaledVector(p,a):d.copy(c).addScaledVector(p,a).add(y):a<.65?d.copy(c).addScaledVector(p,a):d.copy(c).addScaledVector(p,a).add(y),d.y+=Math.sin(a*Math.PI)*.06,Math.random()<.35&&this.view.spawnSparkBurst(d.clone().add(new I(0,.1,0)),1,"#fff3b8")}else if(r.kind==="portal")if(a<.46){d.copy(c);const v=Math.max(.12,1-a/.46*.88);o==null||o.body.scale.set(v,v,v)}else{t.portalWarped||(t.portalWarped=!0,this.sound.playPortal(),this.view.spawnSparkBurst(c.clone().add(new I(0,.5,0)),10,"#82f5ec"),this.view.spawnSparkBurst(h.clone().add(new I(0,.5,0)),12,"#ffe89c")),d.copy(h);const v=Math.min(1,.12+(a-.46)/.54*.88);o==null||o.body.scale.set(v,v,v)}else if(r.kind==="hop")d.lerpVectors(c,h,l),d.y+=Math.sin(a*Math.PI)*.42;else{d.lerpVectors(c,h,l);const v=t.agent==="heavy"?.065:.09;d.y+=Math.abs(Math.sin(a*Math.PI))*v}if(r.kind==="illusion"&&r.direction){const v=Vl(r.direction);this.view.setAgentMotion(t.agent,!0,v.x,v.z)}else this.view.setAgentMotion(t.agent,r.kind!=="portal",i.pos.x-n.pos.x,i.pos.z-n.pos.z);const u={[t.agent]:d};if(t.mirrorStep){const v=t.mirrorStep,m=new I(v.fromPos.x,v.fromPos.y+.5,v.fromPos.z),p=new I(v.toPos.x,v.toPos.y+.5,v.toPos.z),x=new I,y=v.toPos.x-v.fromPos.x,_=v.toPos.z-v.fromPos.z;if(v.blocked){const E=Math.sin(a*Math.PI)*.14;x.copy(m).add(new I(y*E,0,_*E)),!v.bumped&&a>=.45&&(v.bumped=!0,this.sound.playMirrorBump()),this.view.setAgentMotion(v.agent,!1,y,_)}else x.lerpVectors(m,p,l),x.y+=Math.abs(Math.sin(a*Math.PI))*(v.agent==="heavy"?.065:.09),this.view.setAgentMotion(v.agent,!0,y,_);u[v.agent]=x}this.view.syncAgentVisualPositions(this.state,u)}}function mh(s,e){if(e===of)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===Wa||e===Qh){let t=s.getIndex();if(t===null){const o=[],a=s.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);s.setIndex(o),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}const n=t.count-2,i=[];if(e===Wa)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}class g_ extends Ms{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new M_(t)}),this.register(function(t){return new w_(t)}),this.register(function(t){return new P_(t)}),this.register(function(t){return new L_(t)}),this.register(function(t){return new D_(t)}),this.register(function(t){return new b_(t)}),this.register(function(t){return new T_(t)}),this.register(function(t){return new E_(t)}),this.register(function(t){return new A_(t)}),this.register(function(t){return new x_(t)}),this.register(function(t){return new R_(t)}),this.register(function(t){return new S_(t)}),this.register(function(t){return new I_(t)}),this.register(function(t){return new C_(t)}),this.register(function(t){return new y_(t)}),this.register(function(t){return new N_(t)}),this.register(function(t){return new U_(t)})}load(e,t,n,i){const r=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const c=Vs.extractUrlBase(e);o=Vs.resolveURL(c,this.path)}else o=Vs.extractUrlBase(e);this.manager.itemStart(e);const a=function(c){i?i(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Td(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r;const o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Pd){try{o[Qe.KHR_BINARY_GLTF]=new F_(e)}catch(d){i&&i(d);return}r=JSON.parse(o[Qe.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new j_(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const d=this.pluginCallbacks[h](c);d.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[d.name]=d,o[d.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){const d=r.extensionsUsed[h],u=r.extensionsRequired||[];switch(d){case Qe.KHR_MATERIALS_UNLIT:o[d]=new __;break;case Qe.KHR_DRACO_MESH_COMPRESSION:o[d]=new O_(r,this.dracoLoader);break;case Qe.KHR_TEXTURE_TRANSFORM:o[d]=new B_;break;case Qe.KHR_MESH_QUANTIZATION:o[d]=new k_;break;default:u.indexOf(d)>=0&&a[d]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+d+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,i)}parseAsync(e,t){const n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}}function v_(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}const Qe={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class y_{constructor(e){this.parser=e,this.name=Qe.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){const r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let i=t.cache.get(n);if(i)return i;const r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let c;const h=new ve(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],Wt);const d=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Za(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new pm(h),c.distance=d;break;case"spot":c=new um(h),c.distance=d,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,Un(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}}class __{constructor(){this.name=Qe.KHR_MATERIALS_UNLIT}getMaterialType(){return de}extendParams(e,t,n){const i=[];e.color=new ve(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Wt),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,It))}return Promise.all(i)}}class x_{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}}class M_{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Tn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){const a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ue(a,a)}return Promise.all(r)}}class w_{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Tn}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}}class S_{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Tn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}}class b_{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Tn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[];t.sheenColor=new ve(0,0,0),t.sheenRoughness=0,t.sheen=1;const o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){const a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],Wt)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,It)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}}class T_{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Tn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}}class E_{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Tn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;const a=o.attenuationColor||[1,1,1];return t.attenuationColor=new ve().setRGB(a[0],a[1],a[2],Wt),Promise.all(r)}}class A_{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Tn}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}}class R_{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Tn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));const a=o.specularColorFactor||[1,1,1];return t.specularColor=new ve().setRGB(a[0],a[1],a[2],Wt),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,It)),Promise.all(r)}}class C_{constructor(e){this.parser=e,this.name=Qe.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Tn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}}class I_{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Tn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}}class P_{constructor(e){this.parser=e,this.name=Qe.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;const r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}}class L_{constructor(e){this.parser=e,this.name=Qe.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=i.images[o.source];let l=n.textureLoader;if(a.uri){const c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class D_{constructor(e){this.parser=e,this.name=Qe.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=i.images[o.source];let l=n.textureLoader;if(a.uri){const c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class N_{constructor(e){this.name=Qe.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){const l=i.byteOffset||0,c=i.byteLength||0,h=i.count,d=i.byteStride,u=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,d,u,i.mode,i.filter).then(function(f){return f.buffer}):o.ready.then(function(){const f=new ArrayBuffer(h*d);return o.decodeGltfBuffer(new Uint8Array(f),h,d,u,i.mode,i.filter),f})})}else return null}}class U_{constructor(e){this.name=Qe.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=t.meshes[n.mesh];for(const c of i.primitives)if(c.mode!==sn.TRIANGLES&&c.mode!==sn.TRIANGLE_STRIP&&c.mode!==sn.TRIANGLE_FAN&&c.mode!==void 0)return null;const o=n.extensions[this.name].attributes,a=[],l={};for(const c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{const h=c.pop(),d=h.isGroup?h.children:[h],u=c[0].count,f=[];for(const g of d){const v=new We,m=new I,p=new gn,x=new I(1,1,1),y=new vi(g.geometry,g.material,u);for(let _=0;_<u;_++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,_),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,_),l.SCALE&&x.fromBufferAttribute(l.SCALE,_),y.setMatrixAt(_,v.compose(m,p,x));for(const _ in l)if(_==="_COLOR_0"){const E=l[_];y.instanceColor=new Ya(E.array,E.itemSize,E.normalized)}else _!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"&&g.geometry.setAttribute(_,l[_]);vt.prototype.copy.call(y,g),this.parser.assignFinalMaterial(y),f.push(y)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}}const Pd="glTF",Ds=12,gh={JSON:1313821514,BIN:5130562};class F_{constructor(e){this.name=Qe.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,Ds),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Pd)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-Ds,r=new DataView(e,Ds);let o=0;for(;o<i;){const a=r.getUint32(o,!0);o+=4;const l=r.getUint32(o,!0);if(o+=4,l===gh.JSON){const c=new Uint8Array(e,Ds+o,a);this.content=n.decode(c)}else if(l===gh.BIN){const c=Ds+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class O_{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Qe.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(const h in o){const d=el[h]||h.toLowerCase();a[d]=o[h]}for(const h in e.attributes){const d=el[h]||h.toLowerCase();if(o[h]!==void 0){const u=n.accessors[e.attributes[h]],f=ss[u.componentType];c[d]=f.name,l[d]=u.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(d,u){i.decodeDracoFile(h,function(f){for(const g in f.attributes){const v=f.attributes[g],m=l[g];m!==void 0&&(v.normalized=m)}d(f)},a,c,Wt,u)})})}}class B_{constructor(){this.name=Qe.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class k_{constructor(){this.name=Qe.KHR_MESH_QUANTIZATION}}class Ld extends er{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=i-t,d=(n-t)/h,u=d*d,f=u*d,g=e*c,v=g-c,m=-2*f+3*u,p=f-u,x=1-m,y=p-u+d;for(let _=0;_!==a;_++){const E=o[v+_+a],T=o[v+_+l]*h,A=o[g+_+a],P=o[g+_]*h;r[_]=x*E+y*T+m*A+p*P}return r}}const z_=new gn;class H_ extends Ld{interpolate_(e,t,n,i){const r=super.interpolate_(e,t,n,i);return z_.fromArray(r).normalize().toArray(r),r}}const sn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},ss={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},vh={9728:Gt,9729:Qt,9984:Gh,9985:zr,9986:Ns,9987:On},yh={33071:ti,33648:qr,10497:cs},ta={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},el={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Zn={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},V_={CUBICSPLINE:void 0,LINEAR:Ys,STEP:Xs},na={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function G_(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new pt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Vn})),s.DefaultMaterial}function gi(s,e,t){for(const n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Un(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function W_(s,e,t){let n=!1,i=!1,r=!1;for(let c=0,h=e.length;c<h;c++){const d=e[c];if(d.POSITION!==void 0&&(n=!0),d.NORMAL!==void 0&&(i=!0),d.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);const o=[],a=[],l=[];for(let c=0,h=e.length;c<h;c++){const d=e[c];if(n){const u=d.POSITION!==void 0?t.getDependency("accessor",d.POSITION):s.attributes.position;o.push(u)}if(i){const u=d.NORMAL!==void 0?t.getDependency("accessor",d.NORMAL):s.attributes.normal;a.push(u)}if(r){const u=d.COLOR_0!==void 0?t.getDependency("accessor",d.COLOR_0):s.attributes.color;l.push(u)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){const h=c[0],d=c[1],u=c[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=d),r&&(s.morphAttributes.color=u),s.morphTargetsRelative=!0,s})}function X_(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Y_(s){let e;const t=s.extensions&&s.extensions[Qe.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+ia(t.attributes):e=s.indices+":"+ia(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+ia(s.targets[n]);return e}function ia(s){let e="";const t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function tl(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function q_(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const K_=new We;class j_{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new v_,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"){const a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;const l=a.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?this.textureLoader=new cm(this.options.manager):this.textureLoader=new gm(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Td(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){const a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return gi(r,a,i),Un(a,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(const l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){const o=t[i].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){const o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const i=n.clone(),r=(o,a)=>{const l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(const[c,h]of o.children.entries())r(h,a.children[c])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const i=e(t[n]);if(i)return i}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let i=0;i<t.length;i++){const r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){const n=e+":"+t;let i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Qe.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(r,o){n.load(Vs.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){const t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){const o=ta[i.type],a=ss[i.componentType],l=i.normalized===!0,c=new a(i.count*o);return Promise.resolve(new Ut(c,o,l))}const r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){const a=o[0],l=ta[i.type],c=ss[i.componentType],h=c.BYTES_PER_ELEMENT,d=h*l,u=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0;let v,m;if(f&&f!==d){const p=Math.floor(u/f),x="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count;let y=t.cache.get(x);y||(v=new c(a,p*f,i.count*f/h),y=new ap(v,f/h),t.cache.add(x,y)),m=new Ml(y,l,u%f/h,g)}else a===null?v=new c(i.count*l):v=new c(a,u,i.count*l),m=new Ut(v,l,g);if(i.sparse!==void 0){const p=ta.SCALAR,x=ss[i.sparse.indices.componentType],y=i.sparse.indices.byteOffset||0,_=i.sparse.values.byteOffset||0,E=new x(o[1],y,i.sparse.count*p),T=new c(o[2],_,i.sparse.count*l);a!==null&&(m=new Ut(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let A=0,P=E.length;A<P;A++){const S=E[A];if(m.setX(S,T[A*l]),l>=2&&m.setY(S,T[A*l+1]),l>=3&&m.setZ(S,T[A*l+2]),l>=4&&m.setW(S,T[A*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){const t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r];let a=this.textureLoader;if(o.uri){const l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){const i=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);const u=(r.samplers||{})[o.sampler]||{};return h.magFilter=vh[u.magFilter]||Qt,h.minFilter=vh[u.minFilter]||On,h.wrapS=yh[u.wrapS]||cs,h.wrapT=yh[u.wrapT]||cs,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Gt&&h.minFilter!==Qt,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){const n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());const o=i.images[e],a=self.URL||self.webkitURL;let l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(d){c=!0;const u=new Blob([d],{type:o.mimeType});return l=a.createObjectURL(u),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const h=Promise.resolve(l).then(function(d){return new Promise(function(u,f){let g=u;t.isImageBitmapLoader===!0&&(g=function(v){const m=new Pt(v);m.needsUpdate=!0,u(m)}),t.load(Vs.resolveURL(d,r.path),g,void 0,f)})}).then(function(d){return c===!0&&a.revokeObjectURL(l),Un(d,o),d.userData.mimeType=o.mimeType||q_(o.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),d});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){const r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[Qe.KHR_TEXTURE_TRANSFORM]){const a=n.extensions!==void 0?n.extensions[Qe.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const l=r.associations.get(o);o=r.extensions[Qe.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){const a="PointsMaterial:"+n.uuid;let l=this.cache.get(a);l||(l=new fd,vn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){const a="LineBasicMaterial:"+n.uuid;let l=this.cache.get(a);l||(l=new oo,vn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return pt}loadMaterial(e){const t=this,n=this.json,i=this.extensions,r=n.materials[e];let o;const a={},l=r.extensions||{},c=[];if(l[Qe.KHR_MATERIALS_UNLIT]){const d=i[Qe.KHR_MATERIALS_UNLIT];o=d.getMaterialType(),c.push(d.extendParams(a,r,t))}else{const d=r.pbrMetallicRoughness||{};if(a.color=new ve(1,1,1),a.opacity=1,Array.isArray(d.baseColorFactor)){const u=d.baseColorFactor;a.color.setRGB(u[0],u[1],u[2],Wt),a.opacity=u[3]}d.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",d.baseColorTexture,It)),a.metalness=d.metallicFactor!==void 0?d.metallicFactor:1,a.roughness=d.roughnessFactor!==void 0?d.roughnessFactor:1,d.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",d.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",d.metallicRoughnessTexture))),o=this._invokeOne(function(u){return u.getMaterialType&&u.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(u){return u.extendMaterialParams&&u.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Ge);const h=r.alphaMode||na.OPAQUE;if(h===na.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===na.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==de&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new ue(1,1),r.normalTexture.scale!==void 0)){const d=r.normalTexture.scale;a.normalScale.set(d,d)}if(r.occlusionTexture!==void 0&&o!==de&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==de){const d=r.emissiveFactor;a.emissive=new ve().setRGB(d[0],d[1],d[2],Wt)}return r.emissiveTexture!==void 0&&o!==de&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,It)),Promise.all(c).then(function(){const d=new o(a);return r.name&&(d.name=r.name),Un(d,r),t.associations.set(d,{materials:e}),r.extensions&&gi(i,d,r),d})}createUniqueName(e){const t=ct.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[Qe.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return _h(l,a,t)})}const o=[];for(let a=0,l=e.length;a<l;a++){const c=e[a],h=Y_(c),d=i[h];if(d)o.push(d.promise);else{let u;c.extensions&&c.extensions[Qe.KHR_DRACO_MESH_COMPRESSION]?u=r(c):u=_h(new St,c,t),i[h]={primitive:c,promise:u},o.push(u)}}return Promise.all(o)}loadMesh(e){const t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){const h=o[l].material===void 0?G_(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){const c=l.slice(0,l.length-1),h=l[l.length-1],d=[];for(let f=0,g=h.length;f<g;f++){const v=h[f],m=o[f];let p;const x=c[f];if(m.mode===sn.TRIANGLES||m.mode===sn.TRIANGLE_STRIP||m.mode===sn.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new cp(v,x):new D(v,x),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===sn.TRIANGLE_STRIP?p.geometry=mh(p.geometry,Qh):m.mode===sn.TRIANGLE_FAN&&(p.geometry=mh(p.geometry,Wa));else if(m.mode===sn.LINES)p=new Tl(v,x);else if(m.mode===sn.LINE_STRIP)p=new bl(v,x);else if(m.mode===sn.LINE_LOOP)p=new pp(v,x);else if(m.mode===sn.POINTS)p=new mp(v,x);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&X_(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),Un(p,r),m.extensions&&gi(i,p,m),t.assignFinalMaterial(p),d.push(p)}for(let f=0,g=d.length;f<g;f++)t.associations.set(d[f],{meshes:e,primitives:f});if(d.length===1)return r.extensions&&gi(i,d[0],r),d[0];const u=new Le;r.extensions&&gi(i,u,r),t.associations.set(u,{meshes:e});for(let f=0,g=d.length;f<g;f++)u.add(d[f]);return u})}loadCamera(e){let t;const n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Yt(Df.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new co(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Un(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const r=i.pop(),o=i,a=[],l=[];for(let c=0,h=o.length;c<h;c++){const d=o[c];if(d){a.push(d);const u=new We;r!==null&&u.fromArray(r.array,c*16),l.push(u)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new wl(a,l)})}loadAnimation(e){const t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],l=[],c=[],h=[];for(let d=0,u=i.channels.length;d<u;d++){const f=i.channels[d],g=i.samplers[f.sampler],v=f.target,m=v.node,p=i.parameters!==void 0?i.parameters[g.input]:g.input,x=i.parameters!==void 0?i.parameters[g.output]:g.output;v.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",x)),c.push(g),h.push(v))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(d){const u=d[0],f=d[1],g=d[2],v=d[3],m=d[4],p=[];for(let x=0,y=u.length;x<y;x++){const _=u[x],E=f[x],T=g[x],A=v[x],P=m[x];if(_===void 0)continue;_.updateMatrix&&_.updateMatrix();const S=n._createAnimationTracks(_,E,T,A,P);if(S)for(let w=0;w<S.length;w++)p.push(S[w])}return new $a(r,void 0,p)})}createNodeMesh(e){const t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){const o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=i.weights.length;l<c;l++)a.morphTargetInfluences[l]=i.weights[l]}),o})}loadNode(e){const t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));const l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){const h=c[0],d=c[1],u=c[2];u!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(u,K_)});for(let f=0,g=d.length;f<g;f++)h.add(d[f]);return h})}_loadNodeShallow(e){const t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(c){return i._getNodeRef(i.cameraCache,r.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let h;if(r.isBone===!0?h=new dd:c.length>1?h=new Le:c.length===1?h=c[0]:h=new vt,h!==c[0])for(let d=0,u=c.length;d<u;d++)h.add(c[d]);if(r.name&&(h.userData.name=r.name,h.name=o),Un(h,r),r.extensions&&gi(n,h,r),r.matrix!==void 0){const d=new We;d.fromArray(r.matrix),h.applyMatrix4(d)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return i.associations.has(h)||i.associations.set(h,{}),i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],i=this,r=new Le;n.name&&(r.name=i.createUniqueName(n.name)),Un(r,n),n.extensions&&gi(t,r,n);const o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(i.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,d=l.length;h<d;h++)r.add(l[h]);const c=h=>{const d=new Map;for(const[u,f]of i.associations)(u instanceof vn||u instanceof Pt)&&d.set(u,f);return h.traverse(u=>{const f=i.associations.get(u);f!=null&&d.set(u,f)}),d};return i.associations=c(r),r})}_createAnimationTracks(e,t,n,i,r){const o=[],a=e.name?e.name:e.uuid,l=[];Zn[r.path]===Zn.weights?e.traverse(function(u){u.morphTargetInfluences&&l.push(u.name?u.name:u.uuid)}):l.push(a);let c;switch(Zn[r.path]){case Zn.weights:c=ps;break;case Zn.rotation:c=ms;break;case Zn.position:case Zn.scale:c=gs;break;default:switch(n.itemSize){case 1:c=ps;break;case 2:case 3:default:c=gs;break}break}const h=i.interpolation!==void 0?V_[i.interpolation]:Ys,d=this._getArrayFromAccessor(n);for(let u=0,f=l.length;u<f;u++){const g=new c(l[u]+"."+Zn[r.path],t.array,d,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=tl(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const i=this instanceof ms?H_:Ld;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function $_(s,e,t){const n=e.attributes,i=new Wn;if(n.POSITION!==void 0){const a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(i.set(new I(l[0],l[1],l[2]),new I(c[0],c[1],c[2])),a.normalized){const h=tl(ss[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const a=new I,l=new I;for(let c=0,h=r.length;c<h;c++){const d=r[c];if(d.POSITION!==void 0){const u=t.json.accessors[d.POSITION],f=u.min,g=u.max;if(f!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),u.normalized){const v=tl(ss[u.componentType]);l.multiplyScalar(v)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;const o=new Sn;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function _h(s,e,t){const n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){s.setAttribute(a,l)})}for(const o in n){const a=el[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){const o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return nt.workingColorSpace!==Wt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${nt.workingColorSpace}" not supported.`),Un(s,e),$_(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?W_(s,e.targets,t):s})}const Z_=["sky-light","sky-heavy","arch-low","portal-gate","echo-bell","origami-boat"],uo=new Map;let Br=null;function J_(){if(Br)return Br;const s=new g_;return Br=Promise.all(Z_.map(e=>new Promise(t=>{s.load(`models/${e}.glb`,n=>{uo.set(e,{scene:n.scene,animations:n.animations??[]}),t()},void 0,()=>{t()})}))).then(()=>{}),Br}function Q_(){return uo.size>0}function Dd(s){s.traverse(e=>{e instanceof D&&(Array.isArray(e.material)?e.material=e.material.map(t=>t.clone()):e.material&&(e.material=e.material.clone()))})}function xh(s,e){const t=s==="light"?"sky-light":"sky-heavy",n=uo.get(t);if(!n)return null;const i=n.scene.clone(!0);Dd(i);const r=[],o=new ve(e);i.traverse(u=>{if(!(u instanceof D))return;u.castShadow=!0,u.name.startsWith("CapeStar")&&r.push(u);const f=u.material;f instanceof pt&&(f.name==="AccentCape"||f.name==="AccentTrim")&&f.color.copy(o)});const a=new Im(i),l=n.animations.find(u=>u.name==="Idle"),c=n.animations.find(u=>u.name==="Walk"),h=l?a.clipAction(l):void 0,d=c?a.clipAction(c):void 0;return h&&(h.setLoop(Ga,1/0),h.play()),d&&d.setLoop(Ga,1/0),{root:i,mixer:a,idleAction:h,walkAction:d,capeStars:r}}function kr(s,e){const t=uo.get(s);if(!t)return null;const n=t.scene.clone(!0);Dd(n);const i=new ve(e.topFace),r=new ve(e.rightFace),o=new ve(e.accent),a=r.clone().lerp(i,.25);return n.traverse(l=>{if(!(l instanceof D))return;l.castShadow=!0,l.receiveShadow=!1;const c=l.material;c instanceof pt&&(c.name==="StoneBase"?c.color.copy(i):c.name==="StoneAccent"?c.color.copy(a):(c.name==="Brass"||c.name==="BoatTrim")&&c.color.copy(o))}),n}const Nd=`
  varying vec3 vWorldNormal;
  varying vec3 vWorldPos;
  varying vec2 vUv;

  void main() {
    vUv = uv;
    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vWorldPos = worldPos.xyz;
    vWorldNormal = normalize(mat3(modelMatrix) * normal);
    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`,Ud=`
  uniform vec3 uTopColor;
  uniform vec3 uRightColor;
  uniform vec3 uLeftColor;
  uniform vec3 uFogColor;
  uniform float uWaterY;
  uniform float uAccentMix;
  uniform vec3 uAccentColor;
  uniform float uDecorFade;
  uniform vec3 uCamRight;
  uniform vec3 uWeatherTint;
  uniform float uWeatherTintMix;

  varying vec3 vWorldNormal;
  varying vec3 vWorldPos;
  varying vec2 vUv;

  void main() {
    vec3 n = normalize(vWorldNormal);
    float wTop = max(n.y, 0.0);
    float wBot = max(-n.y, 0.0);
    vec2 horizN = vec2(n.x, n.z);
    float hLen = length(horizN);
    vec2 horizRight = normalize(vec2(uCamRight.x, uCamRight.z));
    float lr = hLen > 0.001
      ? clamp(dot(horizN / hLen, horizRight) * 0.7071 + 0.5, 0.0, 1.0)
      : 0.5;
    vec3 sideCol = mix(uLeftColor, uRightColor, lr);
    vec3 col = mix(sideCol, uTopColor, wTop);
    col = mix(col, uLeftColor * 0.76, wBot * 0.58);

    // Subtle luminous tint for interactive & accent blocks
    col = mix(col, uAccentColor, uAccentMix * (0.14 + 0.16 * wTop));

    // Clean ceramic alabaster vertical shading & soft lower-edge ambient occlusion
    float heightShade = clamp((vWorldPos.y - uWaterY) / 9.5, 0.0, 1.0);
    col *= mix(0.92, 1.06, heightShade);
    if (wTop < 0.5 && wBot < 0.5) {
      float sideAo = smoothstep(0.0, 0.22, clamp(vUv.y * 0.5 + 0.5, 0.0, 1.0));
      col *= mix(0.93, 1.02, sideAo);
    }

    // Delicate atmospheric mist strictly near water line
    float mist = smoothstep(uWaterY + 1.35, uWaterY - 0.7, vWorldPos.y);
    col = mix(col, uFogColor, mist * (0.42 + uDecorFade * 0.16));

    // Subtle real-time weather color grading
    col = mix(col, uWeatherTint, uWeatherTintMix * (0.45 + 0.55 * (1.0 - wTop * 0.4)));

    // Crisp soft edge bevel highlight on upward-facing masonry
    if (wTop > 0.72) {
      float bevelGlow = smoothstep(0.72, 0.99, wTop);
      col = mix(col, col + vec3(0.045), bevelGlow * 0.45);
    }

    gl_FragColor = vec4(col, 1.0);
  }
`,ex=`
  varying vec3 vWorldPos;
  varying vec2 vUv;
  void main() {
    vUv = uv;
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`,tx=`
  uniform vec3 uWaterColor;
  uniform vec3 uFogColor;
  uniform vec3 uHighlight;
  uniform float uTime;
  varying vec3 vWorldPos;
  varying vec2 vUv;

  void main() {
    float wave1 = sin(vWorldPos.x * 0.72 + uTime * 0.55) * cos(vWorldPos.z * 0.62 - uTime * 0.4);
    float wave2 = sin((vWorldPos.x + vWorldPos.z) * 0.44 + uTime * 0.35);
    float ripple = smoothstep(0.64, 0.95, wave1 * 0.5 + wave2 * 0.5);

    float dist = length(vWorldPos.xz);
    float radialFade = 1.0 - smoothstep(6.5, 20.0, dist);
    float horizonTint = smoothstep(4.5, 16.0, dist);

    vec3 col = mix(uWaterColor, uFogColor, horizonTint * 0.45);
    col = mix(col, uHighlight, ripple * 0.18);

    // Smooth radial transparency dissolves water seamlessly into the CSS sky gradient!
    gl_FragColor = vec4(col, 0.86 * radialFade);
  }
`;function sa(s,e,t,n){return new _n({vertexShader:Nd,fragmentShader:Ud,uniforms:{uTopColor:{value:new ve(s.topFace)},uRightColor:{value:new ve(s.rightFace)},uLeftColor:{value:new ve(s.leftFace)},uFogColor:{value:new ve(s.fog)},uWaterY:{value:e},uAccentMix:{value:t},uAccentColor:{value:new ve(s.accent)},uDecorFade:{value:n},uCamRight:{value:new I(Math.SQRT1_2,0,-Math.SQRT1_2)},uWeatherTint:{value:new ve("#ffffff")},uWeatherTintMix:{value:0}}})}function Mh(s,e){const t=sa(s,e,0,0),n=sa(s,e,.55,0),i=sa(s,e,0,.55),r=new _n({vertexShader:Nd,fragmentShader:Ud,uniforms:{uTopColor:{value:new ve(s.accent).lerp(new ve("#fff9e6"),.46)},uRightColor:{value:new ve(s.accent)},uLeftColor:{value:new ve(s.accent).multiplyScalar(.76)},uFogColor:{value:new ve(s.fog)},uWaterY:{value:e},uAccentMix:{value:0},uAccentColor:{value:new ve(s.accent)},uDecorFade:{value:0},uCamRight:{value:new I(Math.SQRT1_2,0,-Math.SQRT1_2)},uWeatherTint:{value:new ve("#ffffff")},uWeatherTintMix:{value:0}}}),o=new de({color:new ve("#fff6dc"),transparent:!0,opacity:.9}),a=new de({color:new ve("#eefbff").lerp(new ve(s.topFace),.25),transparent:!0,opacity:.88}),l=new _n({vertexShader:ex,fragmentShader:tx,transparent:!0,depthWrite:!1,uniforms:{uWaterColor:{value:new ve(s.water)},uFogColor:{value:new ve(s.fog)},uHighlight:{value:new ve(s.topFace)},uTime:{value:0}}}),c={uTop:{value:new ve(s.skyTop)},uBottom:{value:new ve(s.skyBottom)}},h=[t,n,i,r];return{stone:t,stoneAccent:n,decor:i,fragile:a,brass:r,brassGlow:o,water:l,skyUniforms:c,updateCamRight(d){for(const u of h)u.uniforms.uCamRight.value.copy(d)},updateWaterY(d){for(const u of h)u.uniforms.uWaterY.value=d},setWeatherMood(d,u){const f=new ve(d);for(const g of h)g.uniforms.uWeatherTint.value.copy(f),g.uniforms.uWeatherTintMix.value=u},dispose(){t.dispose(),n.dispose(),i.dispose(),a.dispose(),r.dispose(),o.dispose(),l.dispose()}}}class nx{constructor(){Z(this,"root",new Le);Z(this,"kind","clear");Z(this,"waterY",-3.6);Z(this,"center",new I(0,0,0));Z(this,"elapsed",0);Z(this,"clearGroup",new Le);Z(this,"clearMesh",null);Z(this,"clearSeeds",[]);Z(this,"sunbeams",[]);Z(this,"rainGroup",new Le);Z(this,"rainLinesFg",null);Z(this,"rainSeedsFg",new Float32Array(0));Z(this,"rainLinesBg",null);Z(this,"rainSeedsBg",new Float32Array(0));Z(this,"rainRipples",[]);Z(this,"rippleTimer",0);Z(this,"rippleGeo",new Et(.14,.21,24));Z(this,"lightningTimer",6);Z(this,"lightningFlash",0);Z(this,"lightningMesh",null);Z(this,"snowGroup",new Le);Z(this,"snowCrystalMesh",null);Z(this,"snowCrystalSeeds",[]);Z(this,"snowStarGroup",new Le);Z(this,"snowStars",[]);Z(this,"petalGroup",new Le);Z(this,"petalMesh",null);Z(this,"petalSeeds",[]);Z(this,"petalMoteMesh",null);Z(this,"petalMoteSeeds",[]);Z(this,"fireflyGroup",new Le);Z(this,"fireflyCoreMesh",null);Z(this,"fireflyHaloMesh",null);Z(this,"fireflySeeds",[]);Z(this,"dummy",new vt);this.rippleGeo.rotateX(-Math.PI/2),this.buildClear(),this.buildRain(),this.buildSnow(),this.buildPetals(),this.buildFireflies(),this.root.add(this.clearGroup,this.rainGroup,this.snowGroup,this.petalGroup,this.fireflyGroup),this.applyVisibility()}buildClear(){const t=new rt(.058,6,6),n=new de({color:"#fff6d6",transparent:!0,opacity:.72,depthWrite:!1}),i=new vi(t,n,44);this.clearSeeds=[];for(let r=0;r<44;r++)this.clearSeeds.push({x:(Math.random()-.5)*18,y:-3+Math.random()*11,z:(Math.random()-.5)*18,speedY:.16+Math.random()*.24,driftX:0,driftZ:0,phase:Math.random()*Math.PI*2,swayAmp:.16,rotSpeedX:0,rotSpeedY:0,scale:.6+Math.random()*.75});this.clearMesh=i,this.clearGroup.add(i);for(let r=0;r<4;r++){const o=new D(new zn(2.4+r%2*.8,22),new de({color:"#fff7de",transparent:!0,opacity:.048,side:Ge,depthWrite:!1}));o.position.set(-5.2+r*3.5,3,-2.6+r*1.4),o.rotation.set(.12,Math.PI/4,-.34),this.sunbeams.push(o),this.clearGroup.add(o)}}buildRainLayer(e,t,n,i,r){const o=new Float32Array(e*2*3),a=new Float32Array(e*4);for(let h=0;h<e;h++){const d=(Math.random()-.5)*20,u=-3.5+Math.random()*15,f=(Math.random()-.5)*20,g=n+Math.random()*4.5;a[h*4]=d,a[h*4+1]=u,a[h*4+2]=f,a[h*4+3]=g;const v=h*6;o[v]=d,o[v+1]=u,o[v+2]=f,o[v+3]=d-.16,o[v+4]=u-t,o[v+5]=f-.14}const l=new St;l.setAttribute("position",new Ut(o,3));const c=new oo({color:r,transparent:!0,opacity:i,depthWrite:!1});return{lines:new Tl(l,c),seeds:a}}buildRain(){const e=this.buildRainLayer(140,1.05,11.5,.48,"#e3f4ff");this.rainLinesFg=e.lines,this.rainSeedsFg=e.seeds,this.rainGroup.add(e.lines);const t=this.buildRainLayer(70,.72,7.5,.22,"#a9d2eb");this.rainLinesBg=t.lines,this.rainSeedsBg=t.seeds,this.rainGroup.add(t.lines);const n=new D(new zn(36,26),new de({color:"#e8f6ff",transparent:!0,opacity:0,side:Ge,depthWrite:!1}));n.position.set(-6,5,-6),n.rotation.y=Math.PI/4,this.lightningMesh=n,this.rainGroup.add(n)}buildSnow(){const t=new wt(.088,0),n=new de({color:"#ffffff",transparent:!0,opacity:.9,depthWrite:!1}),i=new vi(t,n,90),r=["#ffffff","#e3f5ff","#f2f9ff"],o=new ve;this.snowCrystalSeeds=[];for(let c=0;c<90;c++)o.set(r[c%r.length]),i.setColorAt(c,o),this.snowCrystalSeeds.push({x:(Math.random()-.5)*18,y:-3+Math.random()*13,z:(Math.random()-.5)*18,speedY:.8+Math.random()*.9,driftX:.14,driftZ:.06,phase:Math.random()*Math.PI*2,swayAmp:.42+Math.random()*.45,rotSpeedX:.8+Math.random()*1.2,rotSpeedY:.6+Math.random()*1.1,scale:.52+Math.random()*.72});i.instanceColor&&(i.instanceColor.needsUpdate=!0),this.snowCrystalMesh=i,this.snowGroup.add(i);const a=new ut(.32,.036,.025),l=new de({color:"#f5fbff",transparent:!0,opacity:.84,depthWrite:!1});for(let c=0;c<36;c++){const h=new Le;for(let u=0;u<3;u++){const f=new D(a,l);f.rotation.z=u*Math.PI/3,h.add(f)}const d={x:(Math.random()-.5)*16,y:-2.5+Math.random()*12,z:(Math.random()-.5)*16,speedY:.52+Math.random()*.45,driftX:.22,driftZ:.08,phase:Math.random()*Math.PI*2,swayAmp:.55+Math.random()*.4,rotSpeedX:.45+Math.random()*.65,rotSpeedY:.5+Math.random()*.6,scale:.55+Math.random()*.65};h.scale.setScalar(d.scale),this.snowStarGroup.add(h),this.snowStars.push({group:h,seed:d})}this.snowGroup.add(this.snowStarGroup)}buildPetals(){const t=new zn(.18,.3,1,2),n=t.getAttribute("position");n.setZ(0,.03),n.setZ(1,.03),n.setZ(4,.04),n.setZ(5,.04),t.computeVertexNormals();const i=new de({color:"#ffffff",side:Ge,transparent:!0,opacity:.92,depthWrite:!1}),r=new vi(t,i,75),o=["#ffd8e6","#ffabc7","#fff0f6","#ffe3d8"],a=new ve;this.petalSeeds=[];for(let u=0;u<75;u++)a.set(o[u%o.length]),r.setColorAt(u,a),this.petalSeeds.push({x:(Math.random()-.5)*16,y:-3+Math.random()*12,z:(Math.random()-.5)*16,speedY:.6+Math.random()*.58,driftX:(Math.random()-.5)*.3+.28,driftZ:(Math.random()-.5)*.3,phase:Math.random()*Math.PI*2,swayAmp:.48+Math.random()*.38,rotSpeedX:1.2+Math.random()*1.4,rotSpeedY:.9+Math.random()*1.3,scale:.72+Math.random()*.68});r.instanceColor&&(r.instanceColor.needsUpdate=!0),this.petalMesh=r,this.petalGroup.add(r);const l=24,c=new rt(.048,6,6),h=new de({color:"#ffe0ef",transparent:!0,opacity:.62,depthWrite:!1}),d=new vi(c,h,l);this.petalMoteSeeds=[];for(let u=0;u<l;u++)this.petalMoteSeeds.push({x:(Math.random()-.5)*15,y:-2.5+Math.random()*11,z:(Math.random()-.5)*15,speedY:.2+Math.random()*.22,driftX:.14,driftZ:.08,phase:Math.random()*Math.PI*2,swayAmp:.3,rotSpeedX:0,rotSpeedY:0,scale:.65+Math.random()*.6});this.petalMoteMesh=d,this.petalGroup.add(d)}buildFireflies(){const t=new rt(.07,8,8),n=new de({color:"#ffffff",transparent:!0,opacity:.96,depthWrite:!1}),i=new rt(.2,8,8),r=new de({color:"#ffffff",transparent:!0,opacity:.24,depthWrite:!1}),o=new vi(t,n,56),a=new vi(i,r,56),l=["#ffe994","#a8fff6","#fff5bf","#9be7ff"],c=new ve;this.fireflySeeds=[];for(let h=0;h<56;h++)c.set(l[h%l.length]),o.setColorAt(h,c),a.setColorAt(h,c),this.fireflySeeds.push({radius:2+Math.random()*7.2,angle:Math.random()*Math.PI*2,speed:(Math.random()>.5?1:-1)*(.12+Math.random()*.22),baseY:-2.4+Math.random()*8.6,bobAmp:.38+Math.random()*.6,bobSpeed:.65+Math.random()*1.05,lissaFreq:1.5+Math.random()*1.4,phase:Math.random()*Math.PI*2});o.instanceColor&&(o.instanceColor.needsUpdate=!0),a.instanceColor&&(a.instanceColor.needsUpdate=!0),this.fireflyCoreMesh=o,this.fireflyHaloMesh=a,this.fireflyGroup.add(a,o)}applyVisibility(){this.clearGroup.visible=this.kind==="clear",this.rainGroup.visible=this.kind==="rain",this.snowGroup.visible=this.kind==="snow",this.petalGroup.visible=this.kind==="petals",this.fireflyGroup.visible=this.kind==="fireflies"}setWeather(e,t,n){this.kind=e,this.waterY=t,this.center.copy(n),this.root.position.set(n.x,0,n.z),this.applyVisibility()}spawnRainRipple(){if(this.rainRipples.length>=20)return;const e=(Math.random()-.5)*14,t=(Math.random()-.5)*14,n=(i,r,o)=>{const a=new de({color:"#dff6ff",transparent:!0,opacity:o,side:Ge,depthWrite:!1}),l=new D(this.rippleGeo,a);l.position.set(e,this.waterY+.04,t),this.rainGroup.add(l),this.rainRipples.push({mesh:l,age:0,maxAge:r,maxScale:i})};n(3.1,.85,.48),n(2.1,.65,.34)}stepRainLayer(e,t,n,i){if(!e)return;const r=e.geometry.getAttribute("position"),o=t.length/4;for(let a=0;a<o;a++){let l=t[a*4],c=t[a*4+1]-t[a*4+3]*i;const h=t[a*4+2];l-=i*1.4,c<this.waterY&&(c=this.center.y+8.5+Math.random()*2.5,l=(Math.random()-.5)*20),t[a*4]=l,t[a*4+1]=c;const d=a*6;r.array[d]=l,r.array[d+1]=c,r.array[d+2]=h,r.array[d+3]=l-.16,r.array[d+4]=c-n,r.array[d+5]=h-.14}r.needsUpdate=!0}update(e){if(this.elapsed+=e,this.kind==="clear"){if(this.clearMesh){for(let t=0;t<this.clearSeeds.length;t++){const n=this.clearSeeds[t];n.y+=n.speedY*e,n.x+=Math.sin(this.elapsed*.45+n.phase)*e*n.swayAmp,n.y>this.center.y+7.8&&(n.y=this.waterY+.4,n.x=(Math.random()-.5)*18);const i=n.scale*(.72+.38*Math.sin(this.elapsed*1.4+n.phase));this.dummy.position.set(n.x,n.y,n.z),this.dummy.rotation.set(0,0,0),this.dummy.scale.setScalar(i),this.dummy.updateMatrix(),this.clearMesh.setMatrixAt(t,this.dummy.matrix)}this.clearMesh.instanceMatrix.needsUpdate=!0}for(let t=0;t<this.sunbeams.length;t++){const n=this.sunbeams[t];n.material.opacity=.032+.028*Math.sin(this.elapsed*.55+t*1.3),n.rotation.z=-.34+Math.sin(this.elapsed*.25+t)*.03}return}if(this.kind==="rain"){this.stepRainLayer(this.rainLinesFg,this.rainSeedsFg,1.05,e),this.stepRainLayer(this.rainLinesBg,this.rainSeedsBg,.72,e),this.rippleTimer+=e,this.rippleTimer>=.14&&(this.rippleTimer=0,this.spawnRainRipple());for(let t=this.rainRipples.length-1;t>=0;t--){const n=this.rainRipples[t];n.age+=e;const i=Math.min(1,n.age/n.maxAge);n.mesh.scale.setScalar(.75+i*n.maxScale),n.mesh.material.opacity=(1-i)*.45,n.age>=n.maxAge&&(this.rainGroup.remove(n.mesh),n.mesh.material.dispose(),this.rainRipples.splice(t,1))}this.lightningTimer-=e,this.lightningTimer<=0&&(this.lightningTimer=7+Math.random()*9,this.lightningFlash=.22),this.lightningFlash>0&&(this.lightningFlash=Math.max(0,this.lightningFlash-e*.9)),this.lightningMesh&&(this.lightningMesh.material.opacity=this.lightningFlash);return}if(this.kind==="snow"){const t=Math.sin(this.elapsed*.38)*.42;if(this.snowCrystalMesh){for(let n=0;n<this.snowCrystalSeeds.length;n++){const i=this.snowCrystalSeeds[n];i.y-=i.speedY*e,i.x+=(t+Math.sin(this.elapsed*.95+i.phase)*i.swayAmp)*e,i.z+=Math.cos(this.elapsed*.7+i.phase)*i.swayAmp*.7*e,i.y<this.waterY&&(i.y=this.center.y+8+Math.random()*2,i.x=(Math.random()-.5)*18,i.z=(Math.random()-.5)*18),this.dummy.position.set(i.x,i.y,i.z),this.dummy.rotation.set(this.elapsed*i.rotSpeedX+i.phase,this.elapsed*i.rotSpeedY,i.phase),this.dummy.scale.setScalar(i.scale),this.dummy.updateMatrix(),this.snowCrystalMesh.setMatrixAt(n,this.dummy.matrix)}this.snowCrystalMesh.instanceMatrix.needsUpdate=!0}for(const{group:n,seed:i}of this.snowStars)i.y-=i.speedY*e,i.x+=(t*.7+Math.sin(this.elapsed*.75+i.phase)*i.swayAmp)*e,i.z+=Math.cos(this.elapsed*.6+i.phase)*i.swayAmp*.5*e,i.y<this.waterY&&(i.y=this.center.y+8+Math.random()*2,i.x=(Math.random()-.5)*16,i.z=(Math.random()-.5)*16),n.position.set(i.x,i.y,i.z),n.rotation.set(this.elapsed*i.rotSpeedX*.5,this.elapsed*i.rotSpeedY,this.elapsed*.5+i.phase);return}if(this.kind==="petals"){const t=Math.sin(this.elapsed*.5)*.35;if(this.petalMesh){for(let n=0;n<this.petalSeeds.length;n++){const i=this.petalSeeds[n];i.y-=i.speedY*e,i.x+=(i.driftX+t+Math.sin(this.elapsed*1.15+i.phase)*i.swayAmp)*e,i.z+=(i.driftZ+Math.cos(this.elapsed*.85+i.phase)*.32)*e,i.y<this.waterY&&(i.y=this.center.y+8+Math.random()*2,i.x=(Math.random()-.5)*16,i.z=(Math.random()-.5)*16),this.dummy.position.set(i.x,i.y,i.z),this.dummy.rotation.set(this.elapsed*i.rotSpeedX+i.phase,this.elapsed*i.rotSpeedY,Math.sin(this.elapsed*1.6+i.phase)*.72),this.dummy.scale.setScalar(i.scale),this.dummy.updateMatrix(),this.petalMesh.setMatrixAt(n,this.dummy.matrix)}this.petalMesh.instanceMatrix.needsUpdate=!0}if(this.petalMoteMesh){for(let n=0;n<this.petalMoteSeeds.length;n++){const i=this.petalMoteSeeds[n];i.y+=i.speedY*e,i.x+=Math.sin(this.elapsed*.7+i.phase)*.25*e,i.y>this.center.y+8&&(i.y=this.waterY+.5,i.x=(Math.random()-.5)*15),this.dummy.position.set(i.x,i.y,i.z),this.dummy.rotation.set(0,0,0),this.dummy.scale.setScalar(i.scale*(.7+.35*Math.sin(this.elapsed*2+i.phase))),this.dummy.updateMatrix(),this.petalMoteMesh.setMatrixAt(n,this.dummy.matrix)}this.petalMoteMesh.instanceMatrix.needsUpdate=!0}return}if(this.kind==="fireflies"&&this.fireflyCoreMesh&&this.fireflyHaloMesh){for(let t=0;t<this.fireflySeeds.length;t++){const n=this.fireflySeeds[t];n.angle+=n.speed*e;const i=n.radius+Math.sin(this.elapsed*.5*n.lissaFreq+n.phase)*.65,r=Math.cos(n.angle)*i,o=Math.sin(n.angle)*i,a=this.center.y+n.baseY+Math.sin(this.elapsed*n.bobSpeed+n.phase)*n.bobAmp,l=.5+.68*(.5+.5*Math.sin(this.elapsed*2.5+n.phase));this.dummy.position.set(r,a,o),this.dummy.rotation.set(0,0,0),this.dummy.scale.setScalar(l),this.dummy.updateMatrix(),this.fireflyCoreMesh.setMatrixAt(t,this.dummy.matrix),this.dummy.scale.setScalar(l*1.45),this.dummy.updateMatrix(),this.fireflyHaloMesh.setMatrixAt(t,this.dummy.matrix)}this.fireflyCoreMesh.instanceMatrix.needsUpdate=!0,this.fireflyHaloMesh.instanceMatrix.needsUpdate=!0}}dispose(){var e,t,n,i,r,o,a,l,c,h,d,u,f,g,v,m,p,x,y,_,E,T,A,P,S,w,L;this.rippleGeo.dispose(),(e=this.clearMesh)==null||e.geometry.dispose(),(n=(t=this.clearMesh)==null?void 0:t.material)==null||n.dispose();for(const B of this.sunbeams)B.geometry.dispose(),B.material.dispose();(i=this.rainLinesFg)==null||i.geometry.dispose(),(o=(r=this.rainLinesFg)==null?void 0:r.material)==null||o.dispose(),(a=this.rainLinesBg)==null||a.geometry.dispose(),(c=(l=this.rainLinesBg)==null?void 0:l.material)==null||c.dispose(),(h=this.lightningMesh)==null||h.geometry.dispose(),(u=(d=this.lightningMesh)==null?void 0:d.material)==null||u.dispose();for(const B of this.rainRipples)B.mesh.material.dispose();(f=this.snowCrystalMesh)==null||f.geometry.dispose(),(v=(g=this.snowCrystalMesh)==null?void 0:g.material)==null||v.dispose(),(m=this.petalMesh)==null||m.geometry.dispose(),(x=(p=this.petalMesh)==null?void 0:p.material)==null||x.dispose(),(y=this.petalMoteMesh)==null||y.geometry.dispose(),(E=(_=this.petalMoteMesh)==null?void 0:_.material)==null||E.dispose(),(T=this.fireflyCoreMesh)==null||T.geometry.dispose(),(P=(A=this.fireflyCoreMesh)==null?void 0:A.material)==null||P.dispose(),(S=this.fireflyHaloMesh)==null||S.geometry.dispose(),(L=(w=this.fireflyHaloMesh)==null?void 0:w.material)==null||L.dispose()}}const ix={clear:{tint:"#fff5e0",mix:.04},rain:{tint:"#8ab5d4",mix:.14},snow:{tint:"#e3f0ff",mix:.16},petals:{tint:"#ffd4e5",mix:.1},fireflies:{tint:"#7b8cde",mix:.14}};class sx{constructor(e){Z(this,"renderer");Z(this,"scene");Z(this,"camera");Z(this,"levelRoot",new Le);Z(this,"backdropRoot",new Le);Z(this,"fxRoot",new Le);Z(this,"illusionRoot",new Le);Z(this,"debugRoot",new Le);Z(this,"materials",null);Z(this,"tileEntries",new Map);Z(this,"handles",[]);Z(this,"agents",new Map);Z(this,"rotatorVisualAngles",new Map);Z(this,"sliderVisualSteps",new Map);Z(this,"elevatorVisualOffsets",new Map);Z(this,"viewYawAngle",0);Z(this,"level",null);Z(this,"cameraCenter",new I);Z(this,"camRightTmp",new I);Z(this,"frustumWidth",14);Z(this,"frustumHeight",14);Z(this,"zoomScale",1.18);Z(this,"currentWeather","clear");Z(this,"weather",new nx);Z(this,"ripples",[]);Z(this,"sparks",[]);Z(this,"soundWaves",[]);Z(this,"crows",new Map);Z(this,"memoryStarMesh",null);Z(this,"memoryStarTileId",null);Z(this,"cloudGroups",[]);Z(this,"introElapsed",0);Z(this,"introDuration",.85);Z(this,"debugVisible",!1);Z(this,"debugPulseMeshes",[]);Z(this,"skyMesh",null);Z(this,"waterMesh",null);Z(this,"visualWaterY",-3.6);Z(this,"visualTideOffset",0);Z(this,"elapsed",0);Z(this,"boxGeo",new ut(1,1,1));Z(this,"beveledBoxGeo");Z(this,"rippleGeo",new Et(.16,.24,32));Z(this,"sparkGeo",new wt(.065,0));Z(this,"shadowReceiverMat",new jp({opacity:.22,color:"#211938"}));this.container=e,this.renderer=new p_({antialias:!0,alpha:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setSize(e.clientWidth||window.innerWidth,e.clientHeight||window.innerHeight),this.renderer.outputColorSpace=It,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=zh,e.appendChild(this.renderer.domElement),this.beveledBoxGeo=this.makeBeveledBlockGeometry(),this.scene=new op,this.camera=new co(-8,8,8,-8,-60,120);const t=new hm("#fffaf2","#52587a",.95);this.scene.add(t);const n=new Za("#fff6e8",1.15);n.position.set(16,26,12),n.castShadow=!0,n.shadow.mapSize.set(2048,2048),n.shadow.camera.left=-14,n.shadow.camera.right=14,n.shadow.camera.top=14,n.shadow.camera.bottom=-14,n.shadow.camera.near=2,n.shadow.camera.far=65,n.shadow.bias=-8e-4,n.shadow.normalBias=.025,n.shadow.radius=2.5,this.scene.add(n);const i=new Za("#ffe0b0",.42);i.position.set(-14,16,-12),this.scene.add(i),this.scene.add(this.backdropRoot),this.scene.add(this.levelRoot),this.scene.add(this.illusionRoot),this.scene.add(this.weather.root),this.scene.add(this.fxRoot),this.debugRoot.visible=!1,this.scene.add(this.debugRoot),this.rippleGeo.rotateX(-Math.PI/2)}makeBeveledBlockGeometry(){const n=new Hs;n.moveTo(-.455+.06,-.455),n.lineTo(.455-.06,-.455),n.quadraticCurveTo(.455,-.455,.455,-.455+.06),n.lineTo(.455,.455-.06),n.quadraticCurveTo(.455,.455,.455-.06,.455),n.lineTo(-.455+.06,.455),n.quadraticCurveTo(-.455,.455,-.455,.455-.06),n.lineTo(-.455,-.455+.06),n.quadraticCurveTo(-.455,-.455,-.455+.06,-.455);const i=new to(n,{depth:.91,bevelEnabled:!0,bevelThickness:.045,bevelSize:.045,bevelSegments:2,curveSegments:4});return i.translate(0,0,-.455),i.computeVertexNormals(),i}makeWingPetalGeometry(e,t,n){const i=new Hs;i.moveTo(0,0),i.bezierCurveTo(e*t*.65,n*.05,e*t*1.15,-n*.32,e*t*.92,-n*.92),i.quadraticCurveTo(e*t*.45,-n*1.06,0,-n*.88),i.closePath();const r=new to(i,{depth:.014,bevelEnabled:!0,bevelThickness:.006,bevelSize:.006,bevelSegments:2,curveSegments:10});return r.translate(0,0,-.007),r.computeVertexNormals(),r}get domElement(){return this.renderer.domElement}isDebugVisible(){return this.debugVisible}toggleDebug(e){return this.debugVisible=!this.debugVisible,this.debugRoot.visible=this.debugVisible,this.debugVisible&&this.rebuildDebugOverlay(e),this.debugVisible}loadLevel(e){this.clearLevel(),this.level=e.level,this.materials=Mh(e.level.palette,e.level.waterY);const t=e.level.tide?(e.tideHigh?e.level.tide.highY:e.level.tide.lowY)-.55:e.level.waterY;this.visualWaterY=t,this.visualTideOffset=e.level.tide&&e.tideHigh?e.level.tide.highY-e.level.tide.lowY:0,this.materials=Mh(e.level.palette,t);const n=new zn(72,72);n.rotateX(-Math.PI/2);const i=new D(n,this.materials.water);i.position.set(0,t,0),this.waterMesh=i,this.levelRoot.add(i);for(const r of e.level.tiles){const o=this.buildTileMesh(r,this.materials);this.tileEntries.set(r.id,o),this.levelRoot.add(o.group)}for(const r of e.level.mechanisms)r.type==="rotator"?(this.rotatorVisualAngles.set(r.id,r.initialStep*(Math.PI/2)),this.buildRotatorHandle(r,this.materials)):r.type==="slider"?(this.sliderVisualSteps.set(r.id,r.initialStep),this.buildSliderHandle(r,e.level,this.materials)):r.type==="elevator"&&this.elevatorVisualOffsets.set(r.id,new I(0,0,0));if(e.agents.heavy){const r=this.buildHeavyRig(e.level.palette.accent);this.agents.set("heavy",r),this.levelRoot.add(r.group)}if(e.agents.light){const r=this.buildLightRig(e.level.palette.accent);this.agents.set("light",r),this.levelRoot.add(r.group)}if(this.buildBackdrop(e.level),e.level.crows)for(const r of e.level.crows)this.buildCrowVisual(r.id,r.tileId);e.level.memoryStar&&!e.starCollected&&this.buildMemoryStarVisual(e.level.memoryStar.tileId),this.introElapsed=0,this.syncMechanismTransforms(e,!0),this.frameCamera(e.level),this.setWeather(e.level.defaultWeather),this.syncIllusionVisuals(e),this.syncAgentVisualPositions(e),this.debugVisible&&this.rebuildDebugOverlay(e)}buildBackdrop(e){const t=new de({color:e.palette.fog,transparent:!0,opacity:.22,depthWrite:!1});for(let i=0;i<6;i++){const r=i*Math.PI*2/6+.35,o=19+i%3*3.5,a=7+i%4*3.2,l=new D(new ut(1.6+i%2*.9,a,1.6+i%2*.9),t);l.position.set(Math.cos(r)*o,e.waterY+a/2-1.5,Math.sin(r)*o),this.backdropRoot.add(l)}const n=new de({color:"#fff8f0",transparent:!0,opacity:.14,depthWrite:!1});for(let i=0;i<7;i++){const r=3.2+i%3*1.4,o=new D(new ut(r,.32,1.1),n),a=(i-3)*4.5;o.position.set(a,e.waterY+4.5+i%3*2.1,-13-i%2*3.5),this.backdropRoot.add(o),this.cloudGroups.push({mesh:o,baseX:a,speed:.28+i%3*.12,range:16})}}buildCrowVisual(e,t){const n=new Le,i=new pt({color:"#21203a",roughness:.48,metalness:.14}),r=new pt({color:"#37355c",roughness:.4,metalness:.18}),o=new pt({color:"#f2af54",roughness:.42,metalness:.08}),a=new pt({color:"#d99848",roughness:.55}),l=new de({color:"#141324"}),c=new de({color:"#ffd166"}),h=new de({color:"#ffffff"}),d=[],u=[];for(const z of[-1,1]){const G=new Le;G.position.set(z*.065,0,-.01);const W=new D(new be(.016,.013,.18,6),a);W.position.set(0,.09,-.006),W.rotation.x=-.15,G.add(W);for(const H of[-.4,0,.4]){const se=new D(new ut(.016,.014,.09),a);se.position.set(Math.sin(H)*.032,.015,Math.cos(H)*.034),se.rotation.y=H,G.add(se)}const Q=new D(new ut(.016,.014,.065),a);Q.position.set(0,.015,-.04),G.add(Q),n.add(G)}const f=new Le;f.position.set(0,.3,0),f.rotation.x=.24;const g=new D(new rt(.185,16,12),i);g.scale.set(.86,1.02,1.28),d.push(g);const v=new D(new rt(.135,14,10),r);v.scale.set(.86,.94,.84),v.position.set(0,-.025,.085),u.push(v);const m=new D(new xn(.13,.28,6),r);m.scale.set(1,1,.55),m.rotation.x=-1.25,m.position.set(0,.06,-.07),u.push(m),f.add(g,v,m);const p=new Le;p.position.set(0,-.05,-.19),p.rotation.x=-.34;const x=[{yaw:-.26,len:.28,yOff:.004,xOff:-.032},{yaw:0,len:.32,yOff:.008,xOff:0},{yaw:.26,len:.28,yOff:0,xOff:.032}];for(const z of x){const G=new D(new ut(.072,.016,z.len),i);G.position.set(z.xOff,z.yOff,-z.len*.45),G.rotation.y=z.yaw,d.push(G),p.add(G)}f.add(p);const y=new Le;y.position.set(0,.15,.13),y.rotation.x=-.22;const _=new D(new be(.082,.125,.15,12),i);_.position.set(0,.03,0),d.push(_);const E=new D(new rt(.112,16,14),i);E.scale.set(.92,.96,1.14),E.position.set(0,.13,.02),d.push(E),y.add(_,E);const T=[{z:.03,y:.23,rx:-.75,scale:1},{z:-.02,y:.238,rx:-.92,scale:1.12},{z:-.068,y:.22,rx:-1.1,scale:.92}];for(const z of T){const G=new D(new xn(.026,.11,5),r);G.position.set(0,z.y,z.z),G.rotation.x=z.rx,G.scale.setScalar(z.scale),u.push(G),y.add(G)}const A=new D(new xn(.04,.21,5),o);A.position.set(0,.125,.175),A.rotation.x=Math.PI/2+.14;const P=new D(new xn(.028,.135,4),o);P.position.set(0,.1,.145),P.rotation.x=Math.PI/2-.06,y.add(A,P);for(const z of[-1,1]){const G=new D(new rt(.028,8,8),l);G.position.set(z*.086,.15,.075);const W=new D(new rt(.022,8,8),c);W.position.set(z*.095,.151,.082);const Q=new D(new rt(.008,6,6),h);Q.position.set(z*.107,.159,.092),y.add(G,W,Q)}f.add(y);const S=z=>{const G=new Le;G.position.set(z*.145,.055,.01);const W=new D(new ut(.19,.042,.16),i);W.position.set(z*.095,.008,0),W.rotation.y=z*-.08,d.push(W),G.add(W);const Q=[.26,.235,.21,.18];for(let H=0;H<4;H++){const se=H%2===1,fe=new D(new ut(Q[H],.022,.068),se?r:i);fe.position.set(z*(.14+H*.046),-.006*H,-.02-H*.04),fe.rotation.y=z*(-.12-H*.14),fe.rotation.z=z*(-.04*H),se?u.push(fe):d.push(fe),G.add(fe)}return G},w=S(-1),L=S(1);f.add(w,L),n.add(f);const B=new D(new Et(.32,.39,20),new de({color:"#ff967a",transparent:!0,opacity:.55,side:Ge}));B.rotation.x=-Math.PI/2,B.position.y=.03,n.add(B);const k=this.crows.size*1.7;this.levelRoot.add(n),this.crows.set(e,{group:n,bodyGroup:f,headPivot:y,tailPivot:p,leftWing:w,rightWing:L,warnRing:B,plumageMeshes:d,accentPlumageMeshes:u,tileId:t,calmed:!1,flyAge:0,phaseOffset:k})}buildMemoryStarVisual(e){const t=new Le,n=new de({color:"#ffe59c"}),i=new D(new wt(.2,0),n),r=new D(new wt(.16,0),new de({color:"#ffd0e0"}));r.rotation.set(Math.PI/4,Math.PI/4,0);const o=new D(new Et(.26,.34,24),new de({color:"#fff3c4",transparent:!0,opacity:.55,side:Ge}));o.rotation.x=-Math.PI/2,o.position.y=-.35,t.add(i,r,o),this.levelRoot.add(t),this.memoryStarMesh=t,this.memoryStarTileId=e}ringBellAt(e){const t=this.tileEntries.get(e);t&&(t.bellSwing=1);const n=this.getTileTopVisualPos(e);if(!n)return;this.spawnSparkBurst(n.clone().add(new I(0,1.05,0)),18,"#ffe794");const i=new D(new Et(.2,.38,40),new de({color:"#ffe89c",transparent:!0,opacity:.9,side:Ge,depthWrite:!1}));i.rotation.x=-Math.PI/2,i.position.set(n.x,n.y+.12,n.z),this.fxRoot.add(i),this.soundWaves.push({mesh:i,age:0,maxAge:1.4})}calmCrow(e){const t=this.crows.get(e);if(!t||t.calmed)return;t.calmed=!0,t.flyAge=0,t.warnRing.visible=!1;const n=new de({color:"#fffbf2",transparent:!0,opacity:.96}),i=new de({color:"#ffe8b5",transparent:!0,opacity:.96});for(const r of t.plumageMeshes)r.material=n;for(const r of t.accentPlumageMeshes)r.material=i;this.spawnSparkBurst(t.group.position.clone().add(new I(0,.4,0)),20,"#fff4cf")}collectMemoryStar(){this.memoryStarMesh&&(this.spawnSparkBurst(this.memoryStarMesh.position.clone(),24,"#ffe59c"),this.levelRoot.remove(this.memoryStarMesh),this.memoryStarMesh=null,this.memoryStarTileId=null)}getZoomScale(){return this.zoomScale}setZoomScale(e){this.zoomScale=Math.max(.78,Math.min(1.58,e)),this.updateCameraAspect()}setWeather(e){var i,r;this.currentWeather=e;const t=((i=this.level)==null?void 0:i.waterY)??-3.6;this.weather.setWeather(e,t,this.cameraCenter);const n=ix[e];(r=this.materials)==null||r.setWeatherMood(n.tint,n.mix)}getWeather(){return this.currentWeather}clearLevel(){var e;this.levelRoot.clear(),this.backdropRoot.clear(),this.illusionRoot.clear(),this.fxRoot.clear(),this.clearDebugOverlay(),this.tileEntries.clear(),this.handles=[],this.agents.clear(),this.crows.clear(),this.cloudGroups=[],this.memoryStarMesh=null,this.memoryStarTileId=null,this.rotatorVisualAngles.clear(),this.sliderVisualSteps.clear(),this.elevatorVisualOffsets.clear(),this.viewYawAngle=0,this.ripples=[],this.sparks=[],this.soundWaves=[],this.skyMesh&&(this.skyMesh=null),(e=this.materials)==null||e.dispose(),this.materials=null}buildTileMesh(e,t){const n=new Le,i=new Le;n.add(i);const r=e.accent?t.stoneAccent:t.stone;let o;const a={spec:e,group:n,meshBody:i,hitMesh:void 0},l=()=>{const h=new D(new zn(.94,.94),this.shadowReceiverMat);h.rotation.x=-Math.PI/2,h.position.y=.503,h.receiveShadow=!0,n.add(h)};if(e.kind==="decor"){const h=e.height??3;if(e.decorStyle==="spire"){const d=new D(new be(.3,.36,h,8),t.decor);d.position.y=-.5+h/2;const u=new D(new ut(.86,.24,.86),t.decor);u.position.y=-.38;const f=new D(new Dt(.34,.045,8,16),t.brass);f.rotation.x=Math.PI/2,f.position.y=-.5+h;const g=new D(new rt(.34,16,10,0,Math.PI*2,0,Math.PI/2),t.decor);g.position.y=-.5+h;const v=new D(new xn(.08,.58,8),t.brass);v.position.y=-.5+h+.58,i.add(d,u,f,g,v),o=d}else if(e.decorStyle==="plinth"){const d=new D(new be(.42,.46,h,8),t.decor);d.position.y=.5-h/2;const u=new D(new ut(.92,.14,.92),t.decor);u.position.y=.43,i.add(d,u),o=d}else if(e.decorStyle==="arch"){const d=new D(new be(.14,.16,h,10),t.decor);d.position.set(0,.5-h/2,-.34);const u=new D(new be(.14,.16,h,10),t.decor);u.position.set(0,.5-h/2,.34);const f=new D(new Dt(.34,.11,8,18,Math.PI),t.decor);f.rotation.y=Math.PI/2,f.position.set(0,.5,0),i.add(d,u,f),o=d}else{const d=new D(new be(.44,.48,h,8),t.decor);d.position.y=.5-h/2;const u=new D(new be(.54,.44,.22,8),t.decor);u.position.y=.39;const f=new D(new Dt(.45,.032,8,16),t.brass);f.rotation.x=Math.PI/2,f.position.y=.27;const g=new D(new ut(.94,.16,.94),t.decor);g.position.y=.42,i.add(d,u,f,g),o=d}return a.hitMesh=o,n.position.set(e.pos.x,e.pos.y,e.pos.z),a}if(e.kind==="fragile"){const h=new D(new be(.47,.44,.2,8),t.fragile);h.rotation.y=Math.PI/8,h.position.y=.4;const d=new D(new Dt(.44,.024,6,8),new de({color:"#ffffff",transparent:!0,opacity:.7}));return d.rotation.x=Math.PI/2,d.rotation.z=Math.PI/8,d.position.y=.5,i.add(h,d),o=new D(new ut(1,.5,1),new de({visible:!1})),o.position.y=.25,o.userData={tileId:e.id},n.add(o),l(),a.fragileSlab=h,a.hitMesh=o,a}if(e.kind==="crumbly"){const h=new Le,d=new be(.45,.41,.22,8),u=new pt({color:"#ffb8cc",roughness:.22,metalness:.12,transparent:!0,opacity:.88,emissive:"#ff8fab",emissiveIntensity:.18}),f=new D(d,u);f.rotation.y=Math.PI/8,f.position.y=.39;const g=new D(new Dt(.43,.024,6,8),new de({color:"#fff3f6",transparent:!0,opacity:.85}));g.rotation.x=Math.PI/2,g.rotation.z=Math.PI/8,g.position.y=.5;const v=new D(new ut(.56,.018,.028),new de({color:"#fff0f3",transparent:!0,opacity:.8}));v.position.y=.506,v.rotation.y=.6;const m=new D(new ut(.44,.018,.024),new de({color:"#ffe5ec",transparent:!0,opacity:.8}));m.position.y=.506,m.rotation.y=-.75,h.add(f,g,v,m),i.add(h);const p=new Rp(new be(.44,.44,.08,8)),x=new Tl(p,new oo({color:"#ffd6e4",transparent:!0,opacity:.42}));return x.rotation.y=Math.PI/8,x.position.y=.44,x.visible=!1,n.add(x),o=new D(new ut(1,.5,1),new de({visible:!1})),o.position.y=.25,o.userData={tileId:e.id},n.add(o),l(),a.crumblyVisual=h,a.crumblyGhost=x,a.hitMesh=o,a}const c=new D(this.beveledBoxGeo,r);if(c.userData={tileId:e.id},i.add(c),o=c,e.kind==="solid"){const h=new D(new Et(.28,.34,4),new de({color:e.accent?"#ffe9b8":"#ffffff",transparent:!0,opacity:e.accent?.55:.16,side:Ge}));if(h.rotation.x=-Math.PI/2,h.rotation.z=Math.PI/4,h.position.y=.502,i.add(h),e.accent){const d=new D(new wt(.06,0),t.brassGlow);d.scale.set(1,.25,1),d.position.y=.508,i.add(d)}}if(l(),e.kind==="lowArch"){const h=this.level?kr("arch-low",this.level.palette):null;if(h)i.add(h);else{const d=new D(new be(.085,.105,.52,10),r);d.position.set(0,.76,-.35);const u=new D(new be(.085,.105,.52,10),r);u.position.set(0,.76,.35);const f=new D(new Dt(.35,.085,10,20,Math.PI),t.stoneAccent);f.rotation.y=Math.PI/2,f.position.set(0,1,0);const g=new D(new wt(.085,0),t.brass);g.position.set(0,1.38,0),i.add(d,u,f,g)}}if(e.kind==="heavyPlate"){const h=new D(new be(.38,.42,.07,8),t.stoneAccent);h.rotation.y=Math.PI/8,h.position.y=.535;const d=new D(new be(.28,.3,.09,8),new de({color:"#e8a863"}));d.rotation.y=Math.PI/8,d.position.y=.565,i.add(h,d),a.plateCap=d}if(e.kind==="lightPlate"){const h=new D(new be(.32,.36,.06,8),t.stoneAccent);h.rotation.y=Math.PI/8,h.position.y=.53;const d=new D(new wt(.21,0),new de({color:"#aef4ff"}));d.scale.set(1,.32,1),d.position.y=.58,i.add(h,d),a.plateCap=d}if(e.kind==="tideSwitch"){const h=new D(new be(.4,.44,.08,8),t.stoneAccent);h.rotation.y=Math.PI/8,h.position.y=.54;const d=new D(new Dt(.34,.025,8,24),t.brass);d.rotation.x=Math.PI/2,d.position.y=.59;const u=new D(new wt(.2,0),new pt({color:"#7ef0ff",emissive:"#38bdf8",emissiveIntensity:.35,roughness:.2,transparent:!0,opacity:.92}));u.scale.set(.8,1.35,.8),u.position.y=1.1,i.add(h,d,u),a.tideCrystal=u,a.goalRing=new D(new Et(.28,.38,24),new de({color:"#7ef0ff",transparent:!0,opacity:.65,side:Ge})),a.goalRing.rotation.x=-Math.PI/2,a.goalRing.position.y=.59,i.add(a.goalRing)}if(e.kind==="goalHeavy"||e.kind==="goalLight"){const h=e.kind==="goalHeavy",d=h?"#f6bd60":"#b8f4ff",u=new D(new be(.42,.46,.1,8),t.brass);u.rotation.y=Math.PI/8,u.position.y=.55,i.add(u);const f=new Et(.3,.4,32);f.rotateX(-Math.PI/2);const g=new D(f,new de({color:d,transparent:!0,opacity:.82,side:Ge}));g.position.y=.61,i.add(g);const v=new D(new wt(h?.21:.17,0),new de({color:d,transparent:!0,opacity:.94}));v.position.y=1.48,i.add(v);const m=new D(new be(.28,.4,7.5,24,1,!0),new de({color:d,transparent:!0,opacity:0,side:Ge,depthWrite:!1}));m.position.y=4.35,i.add(m),a.goalRing=g,a.crystal=v,a.goalBeam=m}if(e.kind==="portal"){const h=e.portalColor??"#82f5ec",d=this.level?kr("portal-gate",this.level.palette):null;if(d)i.add(d);else{const m=new D(new be(.085,.1,.72,10),t.stoneAccent);m.position.set(-.34,.86,-.06);const p=new D(new be(.085,.1,.72,10),t.stoneAccent);p.position.set(.34,.86,-.06);const x=new D(new Dt(.34,.085,10,22,Math.PI),t.brass);x.position.set(0,1.22,-.06);const y=new D(new wt(.09,0),t.brassGlow);y.position.set(0,1.66,-.06),i.add(m,p,x,y)}const u=new Hs;u.moveTo(-.27,0),u.lineTo(.27,0),u.lineTo(.27,.7),u.absarc(0,.7,.27,0,Math.PI,!1),u.closePath();const f=new D(new Cl(u,18),new de({color:h,transparent:!0,opacity:.72,side:Ge,depthWrite:!1}));f.position.set(0,.51,-.06);const g=new Et(.28,.4,24);g.rotateX(-Math.PI/2);const v=new D(g,new de({color:h,transparent:!0,opacity:.65,side:Ge}));v.position.y=.525,i.add(f,v),a.portalVeil=f,a.goalRing=v}if(e.kind==="bell"){const h=this.level?kr("echo-bell",this.level.palette):null;let d;if(h){i.add(h);const f=h.getObjectByName("BellPivot");d=f instanceof Le?f:new Le}else{const f=new D(new be(.065,.08,1.32,10),t.stoneAccent);f.position.set(-.34,1.16,0);const g=new D(new be(.065,.08,1.32,10),t.stoneAccent);g.position.set(.34,1.16,0);const v=new D(new Dt(.34,.068,8,20,Math.PI),t.brass);v.position.set(0,1.8,0),d=new Le,d.position.set(0,1.86,0);const m=new D(new be(.12,.27,.44,18),t.brass);m.position.y=-.32;const p=new D(new rt(.08,10,10),t.brassGlow);p.position.y=-.56,d.add(m,p),i.add(f,g,v,d)}const u=new D(new Et(.3,.42,24),new de({color:"#ffe59c",transparent:!0,opacity:.6,side:Ge}));u.rotation.x=-Math.PI/2,u.position.y=.53,i.add(u),a.bellPivot=d,a.goalRing=u}return a.hitMesh=o,a}buildRotatorHandle(e,t){const n=new Le,i=[],r=e.handleOffset??{x:0,y:0,z:0},o=new Le;o.position.set(e.pivot.x+r.x+.56,e.pivot.y+r.y-.15,e.pivot.z+r.z+.56),o.rotation.y=Math.PI/4;const a=new D(new be(.24,.24,.18,24),t.brass);a.rotation.x=Math.PI/2,o.add(a);const l=new D(new Et(.34,.42,32),new de({color:"#ffeec2",transparent:!0,opacity:.55,side:Ge}));l.position.z=.06,o.add(l);for(let h=0;h<4;h++){const d=new Le;d.rotation.z=h*Math.PI/2;const u=new D(new be(.055,.055,.62,12),t.brass);u.position.y=.31;const f=new D(new rt(.11,14,14),t.brassGlow);f.position.y=.64,d.add(u,f),o.add(d)}const c=new D(new be(.56,.56,.24,16),new de({visible:!1}));c.rotation.x=Math.PI/2,c.userData={mechId:e.id},o.add(c),i.push(c),n.add(o),this.levelRoot.add(n),this.handles.push({mechId:e.id,mech:e,group:o,hitTargets:i})}buildSliderHandle(e,t,n){const i=t.tiles.find(m=>m.id===e.handleTileId);if(!i)return;const r=new Le,o=i.pos,a=wi(i.pos,oa(Fs(e.axis),e.maxStep)),l=new I((o.x+a.x)/2,(o.y+a.y)/2,(o.z+a.z)/2),c=Math.max(1,e.maxStep-e.minStep)+.4,h=new be(.055,.055,c,12),d=new D(h,new de({color:t.palette.accent,transparent:!0,opacity:.48}));d.position.copy(l),e.axis==="x"&&(d.rotation.z=Math.PI/2),e.axis==="z"&&(d.rotation.x=Math.PI/2),r.add(d),this.levelRoot.add(r);const u=this.tileEntries.get(e.handleTileId);if(!u)return;if(e.style==="boat"){const m=e.axis==="x",p=kr("origami-boat",t.palette);if(p){m||(p.rotation.y=-Math.PI/2),u.group.add(p);const _=p.getObjectByName("SailPivot");_ instanceof Le&&(u.sailPivot=_)}else{const _=new pt({color:"#fff8ec",roughness:.45,metalness:.04}),E=new pt({color:t.palette.accent,roughness:.5,metalness:.08}),T=new D(new ut(m?1.24:1.04,.34,m?1.04:1.24),_);T.position.y=.26;const A=new D(new ut(m?1.3:1.1,.09,m?1.1:1.3),E);A.position.y=.4;const P=new D(new xn(.42,.36,4),_);P.rotation.y=Math.PI/4,m?(P.rotation.z=-Math.PI/2,P.position.set(.76,.3,0)):(P.rotation.x=Math.PI/2,P.position.set(0,.3,.76));const S=new Le;S.position.set(m?-.34:.32,.5,m?-.32:-.34);const w=new D(new be(.032,.04,1.55,8),n.brass);w.position.y=.77;const L=new St;L.setAttribute("position",new Ut(new Float32Array([0,.22,0,0,1.48,0,.72,.46,0]),3)),L.computeVertexNormals();const B=new D(L,new de({color:"#fff7e8",transparent:!0,opacity:.92,side:Ge}));S.add(w,B),S.rotation.y=m?.35:-.85,u.group.add(T,A,P,S),u.sailPivot=S}const x=new Et(.62,.74,24);x.rotateX(-Math.PI/2);const y=new D(x,new de({color:"#e6fcff",transparent:!0,opacity:.45,side:Ge}));y.position.y=.06,u.group.add(y)}const f=new Le,g=(m,p,x)=>{const y=new Le;y.position.set(m*.515,0,p*.515),y.rotation.y=x;for(let _=-1;_<=1;_++){const E=new D(new be(.085,.085,.06,16),n.brassGlow);E.rotation.x=Math.PI/2,E.position.set(0,_*.23,0),y.add(E)}f.add(y)};g(1,0,Math.PI/2),g(-1,0,-Math.PI/2),g(0,1,0),g(0,-1,Math.PI),u.group.add(f);const v=new D(new ut(1.16,1.16,1.16),new de({visible:!1}));v.userData={mechId:e.id},u.group.add(v),this.handles.push({mechId:e.id,mech:e,group:f,hitTargets:[v]})}buildHeavyRig(e){const t=xh("heavy",e);if(t){const M=new Le,N=new Le,X=Math.PI/4;N.rotation.y=X,N.add(t.root);const j=new de({color:"#ffd98e",transparent:!0,opacity:.34,depthTest:!0,depthFunc:Si,depthWrite:!1}),q=new D(new be(.2,.27,.94,14),j);q.position.y=.5,q.renderOrder=60,N.add(q),M.add(N);const Me=new D(new Qn(.36,24),new de({color:"#1b1629",transparent:!0,opacity:.24}));Me.rotation.x=-Math.PI/2,Me.position.y=.015,M.add(Me);const me=new Et(.38,.45,32);me.rotateX(-Math.PI/2);const we=new D(me,new de({color:"#ffd98e",transparent:!0,opacity:.85,side:Ge}));we.position.y=.025,M.add(we);const qe=new D(new wt(.11,0),new de({color:"#ffe3a3",transparent:!0,opacity:.95}));qe.position.y=1.42,M.add(qe);const re=new D(new ut(.9,1.15,.9),new de({visible:!1}));re.position.y=.56,re.userData={agentId:"heavy"},M.add(re);const ye=new Le;return{id:"heavy",group:M,body:N,indicator:qe,ring:we,hitMesh:re,leftLeg:ye,rightLeg:ye,leftArm:ye,rightArm:ye,capePivot:ye,capeLeft:ye,capeRight:ye,capeStars:t.capeStars,headPivot:ye,currentYaw:X,targetYaw:X,isWalking:!1,walkPhase:0,mixer:t.mixer,idleAction:t.idleAction,walkAction:t.walkAction,activeClip:"idle"}}const n=new Le,i=new Le,r=new pt({color:"#242536",roughness:.65,metalness:.08}),o=new pt({color:"#ead8c5",roughness:.56,metalness:.03}),a=new pt({color:"#c97b5b",roughness:.46,metalness:.06,side:Ge}),l=new pt({color:"#fff4e0",roughness:.5,side:Ge}),c=new pt({color:e,roughness:.42,metalness:.1,side:Ge}),h=new pt({color:"#fffbf2",roughness:.3,metalness:.04,emissive:"#ffefc8",emissiveIntensity:.14}),d=new pt({color:"#f7f3eb",roughness:.46}),u=new pt({color:"#f5cf7a",roughness:.3,metalness:.3,emissive:"#f5c762",emissiveIntensity:.22,side:Ge}),f=new de({color:"#fff3ba"}),g=new de({color:"#212033"}),v=M=>{const N=new Le;N.position.set(M*.09,.26,0);const X=new D(new be(.056,.064,.14,12),o);X.position.y=-.065;const j=new D(new be(.044,.044,.024,12),u);j.position.y=-.145;const q=new D(new be(.038,.034,.11,10),r);q.position.y=-.2;const Me=new D(new rt(.042,10,8),r);return Me.scale.set(.95,.72,1.3),Me.position.set(0,-.24,.022),N.add(X,j,q,Me),N},m=v(-1),p=v(1),x=new D(new be(.145,.215,.34,18),o);x.position.y=.33;const y=new D(new be(.212,.222,.03,18),u);y.position.y=.175;const _=new D(new be(.168,.15,.2,18),o);_.position.y=.56;const E=new D(new be(.162,.168,.055,18),a);E.position.y=.45;const T=new D(new wt(.036,0),u);T.scale.set(.95,1,.55),T.position.set(0,.45,.165);const A=new D(new Dt(.135,.038,10,22),a);A.rotation.x=Math.PI/2,A.position.y=.675;const P=new D(new Dt(.132,.012,8,22),u);P.rotation.x=Math.PI/2,P.position.y=.698;const S=new D(new wt(.038,0),f);S.scale.set(.85,1.15,.45),S.position.set(0,.59,.172);const w=new Le;w.position.set(0,.665,-.02),w.rotation.x=.1;const L=new D(new be(.155,.3,.47,20,1,!0,Math.PI*.58,Math.PI*.84),a);L.position.y=-.24;const B=new D(new be(.292,.308,.036,20,1,!0,Math.PI*.58,Math.PI*.84),u);B.position.y=-.47;const k=new D(new be(.15,.225,.16,18,1,!0,Math.PI*.55,Math.PI*.9),c);k.position.y=-.08;const z=new D(new be(.223,.23,.018,18,1,!0,Math.PI*.55,Math.PI*.9),u);z.position.y=-.158,w.add(L,B,k,z);const G=M=>{const N=new Le;N.position.set(M*.145,-.02,-.02);const X=new D(this.makeWingPetalGeometry(M,.16,.43),a);X.position.set(0,0,-.03),X.rotation.y=M*.48,X.rotation.z=M*.06;const j=new D(this.makeWingPetalGeometry(M,.135,.39),l);j.position.set(0,-.01,-.018),j.rotation.y=M*.48,j.rotation.z=M*.06;const q=new D(this.makeWingPetalGeometry(M,.166,.445),u);return q.scale.set(1.01,1.01,.6),q.position.set(0,.002,-.036),q.rotation.y=M*.48,q.rotation.z=M*.06,N.add(X,j,q),N},W=G(-1),Q=G(1);w.add(W,Q);const H=[];for(let M=0;M<4;M++){const N=-.11-M*.09,X=-(.155+(.3-.155)*Math.max(0,Math.min(1,-N/.47)))-.018,j=new D(new wt(.03,0),f);j.position.set(0,N,X),j.scale.set(1,1,.45),w.add(j),H.push(j)}const se=M=>{const N=new Le;N.position.set(M*.195,.595,0);const X=new D(new be(.048,.062,.13,12),o);X.position.y=-.065;const j=new D(new be(.036,.032,.12,10),r);j.position.y=-.175;const q=new D(new be(.038,.038,.024,10),u);q.position.y=-.205;const Me=new D(new rt(.038,10,10),r);return Me.position.y=-.24,N.add(X,j,q,Me),N},fe=se(-1),Ae=se(1),Ue=new Le;Ue.position.set(0,.725,0);const Je=new D(new be(.046,.056,.055,10),r);Je.position.y=.015;const J=new D(new rt(.112,18,16),r);J.position.y=.085;const ce=new D(new rt(.104,16,14),h);ce.scale.set(.92,1.04,.42),ce.position.set(0,.082,.084);const Te=new D(new ut(.014,.055,.012),u);Te.position.set(0,.12,.122);const he=new D(new xn(.052,.11,8),d);he.rotation.x=Math.PI,he.position.set(0,-.005,.095);const De=new D(new be(.116,.135,.14,14,1,!1,Math.PI*.55,Math.PI*.9),d);De.position.set(0,.055,-.015),Ue.add(Je,J,ce,Te,he,De);for(const M of[-1,1]){const N=new D(new rt(.02,10,8),g);N.scale.set(1.15,.68,.4),N.position.set(M*.038,.09,.121);const X=new D(new rt(.013,10,8),f);X.scale.set(1.1,.68,.45),X.position.set(M*.038,.09,.126),Ue.add(N,X)}const Fe=new D(new be(.285,.305,.03,24),a);Fe.position.y=.175;const Ne=new D(new Dt(.295,.011,8,28),u);Ne.rotation.x=Math.PI/2,Ne.position.y=.175;const $e=new D(new be(.21,.19,.086,20),o);$e.position.y=.226;const ee=new D(new be(.198,.198,.024,20),c);ee.position.y=.198;const oe=new D(new be(.175,.175,.012,20),u);oe.position.y=.269,Ue.add(Fe,Ne,$e,ee,oe),i.add(m,p,x,y,_,E,T,A,P,S,w,fe,Ae,Ue);const C=Math.PI/4;i.rotation.y=C;const ie=new de({color:"#ffd98e",transparent:!0,opacity:.34,depthTest:!0,depthFunc:Si,depthWrite:!1}),K=new D(new be(.2,.27,.94,14),ie);K.position.y=.5,K.renderOrder=60,i.traverse(M=>{M instanceof D&&(M.castShadow=!0)}),i.add(K),n.add(i);const ae=new D(new Qn(.36,24),new de({color:"#1b1629",transparent:!0,opacity:.24}));ae.rotation.x=-Math.PI/2,ae.position.y=.015,n.add(ae);const ne=new Et(.38,.45,32);ne.rotateX(-Math.PI/2);const Re=new D(ne,new de({color:"#ffd98e",transparent:!0,opacity:.85,side:Ge}));Re.position.y=.025,n.add(Re);const pe=new D(new wt(.11,0),new de({color:"#ffe3a3",transparent:!0,opacity:.95}));pe.position.y=1.42,n.add(pe);const R=new D(new ut(.9,1.15,.9),new de({visible:!1}));return R.position.y=.56,R.userData={agentId:"heavy"},n.add(R),{id:"heavy",group:n,body:i,indicator:pe,ring:Re,hitMesh:R,leftLeg:m,rightLeg:p,leftArm:fe,rightArm:Ae,capePivot:w,capeLeft:W,capeRight:Q,capeStars:H,headPivot:Ue,currentYaw:C,targetYaw:C,isWalking:!1,walkPhase:0}}buildLightRig(e){const t=xh("light",e);if(t){const ie=new Le,K=new Le,ae=Math.PI/4;K.rotation.y=ae,K.add(t.root);const ne=new de({color:"#aef6ff",transparent:!0,opacity:.34,depthTest:!0,depthFunc:Si,depthWrite:!1}),Re=new D(new be(.13,.25,.8,14),ne);Re.position.y=.44,Re.renderOrder=60,K.add(Re),ie.add(K);const pe=new D(new Qn(.22,24),new de({color:"#1b1629",transparent:!0,opacity:.2}));pe.rotation.x=-Math.PI/2,pe.position.y=.015,ie.add(pe);const R=new Et(.26,.32,32);R.rotateX(-Math.PI/2);const M=new D(R,new de({color:"#c4f7ff",transparent:!0,opacity:.85,side:Ge}));M.position.y=.025,ie.add(M);const N=new D(new wt(.09,0),new de({color:"#d4faff",transparent:!0,opacity:.95}));N.position.y=1.24,ie.add(N);const X=new D(new ut(.75,1.05,.75),new de({visible:!1}));X.position.y=.52,X.userData={agentId:"light"},ie.add(X);const j=new Le;return{id:"light",group:ie,body:K,indicator:N,ring:M,hitMesh:X,leftLeg:j,rightLeg:j,leftArm:j,rightArm:j,capePivot:j,capeLeft:j,capeRight:j,capeStars:t.capeStars,headPivot:j,currentYaw:ae,targetYaw:ae,isWalking:!1,walkPhase:0,mixer:t.mixer,idleAction:t.idleAction,walkAction:t.walkAction,activeClip:"idle"}}const n=new Le,i=new Le,r=new pt({color:"#282a3d",roughness:.65,metalness:.06}),o=new pt({color:"#f3ece2",roughness:.52,metalness:.03}),a=new pt({color:"#fffdf8",roughness:.28,metalness:.04,emissive:"#fff6e0",emissiveIntensity:.14}),l=new pt({color:"#fcfaf5",roughness:.44,metalness:.03}),c=new pt({color:e,roughness:.42,metalness:.06,side:Ge}),h=new pt({color:"#fff5e4",roughness:.48,side:Ge}),d=new pt({color:"#ffe094",roughness:.3,metalness:.28,emissive:"#ffd573",emissiveIntensity:.24,side:Ge}),u=new de({color:"#fff6c8"}),f=new de({color:"#232438"}),g=ie=>{const K=new Le;K.position.set(ie*.068,.25,0);const ae=new D(new be(.046,.056,.12,12),o);ae.position.y=-.055;const ne=new D(new be(.036,.036,.02,10),d);ne.position.y=-.125;const Re=new D(new be(.028,.022,.12,10),r);Re.position.y=-.185;const pe=new D(new rt(.026,8,8),r);return pe.position.set(0,-.235,.02),K.add(ae,ne,Re,pe),K},v=g(-1),m=g(1),p=new D(new be(.095,.165,.3,18),o);p.position.y=.36;const x=new D(new be(.162,.17,.024,18),d);x.position.y=.22;const y=new D(new be(.122,.128,.04,16),c);y.position.y=.38;const _=new D(new Dt(.105,.032,10,22),c);_.rotation.x=Math.PI/2,_.position.y=.525;const E=new D(new Dt(.108,.01,8,22),d);E.rotation.x=Math.PI/2,E.position.y=.545;const T=new D(new wt(.032,0),u);T.scale.set(.85,1.15,.45),T.position.set(0,.495,.125);const A=new Le;A.position.set(0,.535,-.02),A.rotation.x=.1;const P=new D(new be(.115,.25,.39,18,1,!0,Math.PI*.62,Math.PI*.76),c);P.position.y=-.2;const S=new D(new be(.244,.258,.03,18,1,!0,Math.PI*.62,Math.PI*.76),d);S.position.y=-.39,A.add(P,S);const w=ie=>{const K=new Le;K.position.set(ie*.1,-.02,-.02);const ae=new D(this.makeWingPetalGeometry(ie,.145,.36),c);ae.position.set(0,0,-.026),ae.rotation.y=ie*.46,ae.rotation.z=ie*.08;const ne=new D(this.makeWingPetalGeometry(ie,.122,.33),h);ne.position.set(0,-.008,-.015),ne.rotation.y=ie*.46,ne.rotation.z=ie*.08;const Re=new D(this.makeWingPetalGeometry(ie,.15,.372),d);return Re.scale.set(1.01,1.01,.6),Re.position.set(0,.002,-.032),Re.rotation.y=ie*.46,Re.rotation.z=ie*.08,K.add(ae,ne,Re),K},L=w(-1),B=w(1);A.add(L,B);const k=[],z=[-.1,-.2,-.3],G=[-.155,-.195,-.235];for(let ie=0;ie<3;ie++){const K=new D(new wt(.028,0),u);K.position.set(0,z[ie],G[ie]),K.scale.set(1,1,.45),A.add(K),k.push(K)}const W=ie=>{const K=new Le;K.position.set(ie*.125,.5,0);const ae=new D(new be(.028,.024,.19,10),r);ae.position.y=-.095;const ne=new D(new be(.029,.029,.022,10),d);ne.position.y=-.165;const Re=new D(new rt(.028,10,10),r);return Re.position.y=-.195,K.add(ae,ne,Re),K},Q=W(-1),H=W(1),se=new Le;se.position.set(0,.565,0);const fe=new D(new be(.036,.044,.05,10),r);fe.position.y=.02;const Ae=new D(new rt(.118,18,16),r);Ae.position.y=.11;const Ue=new D(new rt(.102,16,14),a);Ue.scale.set(.92,1.02,.42),Ue.position.set(0,.105,.086);const Je=new D(new wt(.014,0),d);Je.scale.set(.85,1.2,.4),Je.position.set(0,.15,.122),se.add(fe,Ae,Ue,Je);for(const ie of[-1,1]){const K=new D(new rt(.021,10,8),f);K.scale.set(1.15,.72,.4),K.position.set(ie*.038,.108,.123);const ae=new D(new rt(.014,10,8),u);ae.scale.set(1.1,.72,.45),ae.position.set(ie*.038,.108,.128),se.add(K,ae)}const J=new D(new rt(.132,18,14,0,Math.PI*2,0,Math.PI*.64),l);J.position.set(0,.135,-.012),se.add(J);for(const ie of[-1,1]){const K=new D(new rt(.068,12,10),l);K.scale.set(1.05,.78,.75),K.position.set(ie*.055,.185,.068),K.rotation.z=ie*-.22;const ae=new D(new xn(.052,.155,10),l);ae.position.set(ie*.125,.155,-.02),ae.rotation.z=ie*-.78,ae.rotation.x=-.25,se.add(K,ae)}const ce=new D(new rt(.075,12,10),l);ce.scale.set(1,1.15,.85),ce.position.set(0,.085,-.105);const Te=new D(new Dt(.026,.007,6,12,Math.PI*1.2),d);Te.position.set(.095,.195,.045),Te.rotation.set(.2,.4,-.5),se.add(ce,Te),i.add(v,m,p,x,y,_,E,T,A,Q,H,se);const he=Math.PI/4;i.rotation.y=he;const De=new de({color:"#aef6ff",transparent:!0,opacity:.34,depthTest:!0,depthFunc:Si,depthWrite:!1}),Fe=new D(new be(.13,.25,.8,14),De);Fe.position.y=.44,Fe.renderOrder=60,i.traverse(ie=>{ie instanceof D&&(ie.castShadow=!0)}),i.add(Fe),n.add(i);const Ne=new D(new Qn(.22,24),new de({color:"#1b1629",transparent:!0,opacity:.2}));Ne.rotation.x=-Math.PI/2,Ne.position.y=.015,n.add(Ne);const $e=new Et(.26,.32,32);$e.rotateX(-Math.PI/2);const ee=new D($e,new de({color:"#c4f7ff",transparent:!0,opacity:.85,side:Ge}));ee.position.y=.025,n.add(ee);const oe=new D(new wt(.09,0),new de({color:"#d4faff",transparent:!0,opacity:.95}));oe.position.y=1.24,n.add(oe);const C=new D(new ut(.75,1.05,.75),new de({visible:!1}));return C.position.y=.52,C.userData={agentId:"light"},n.add(C),{id:"light",group:n,body:i,indicator:oe,ring:ee,hitMesh:C,leftLeg:v,rightLeg:m,leftArm:Q,rightArm:H,capePivot:A,capeLeft:L,capeRight:B,capeStars:k,headPivot:se,currentYaw:he,targetYaw:he,isWalking:!1,walkPhase:0}}frameCamera(e){let t=1/0,n=-1/0,i=1/0,r=-1/0,o=1/0,a=-1/0,l=1/0,c=-1/0,h=1/0,d=-1/0;const u=v=>{for(let m=0;m<4;m++){const{sx:p,sy:x}=Mu(v,m);t=Math.min(t,p),n=Math.max(n,p),i=Math.min(i,x),r=Math.max(r,x)}o=Math.min(o,v.x),a=Math.max(a,v.x),l=Math.min(l,v.y),c=Math.max(c,v.y),h=Math.min(h,v.z),d=Math.max(d,v.z)};for(const v of e.tiles)if(v.kind!=="decor"&&(u(v.pos),v.mechanismId)){const m=e.mechanisms.find(p=>p.id===v.mechanismId);if((m==null?void 0:m.type)==="rotator"){const p=Ih(v.pos,m.pivot);for(let x=1;x<4;x++)u(wi(m.pivot,Lh(p,m.axis,x)))}else(m==null?void 0:m.type)==="slider"?u(wi(v.pos,oa(Fs(m.axis),m.maxStep))):(m==null?void 0:m.type)==="elevator"&&u(wi(v.pos,m.activeOffset))}Number.isFinite(o)&&this.cameraCenter.set((o+a)/2,(l+c)/2-.15,(h+d)/2);const f=(n-t)/Math.SQRT2+2,g=(r-i)/Math.sqrt(6)+2.6;this.frustumWidth=f,this.frustumHeight=g,this.updateCameraAspect(),this.updateCameraPose()}updateCameraPose(){var h;const e=this.container.clientWidth||window.innerWidth,t=this.container.clientHeight||window.innerHeight,i=e/Math.max(1,t)<.85?-.18:0,r=Math.PI/4+this.viewYawAngle,o=26*Math.SQRT2,a=Math.cos(r),l=Math.sin(r),c=this.cameraCenter.y+i;this.camera.position.set(this.cameraCenter.x+a*o,c+26,this.cameraCenter.z+l*o),this.camera.lookAt(this.cameraCenter.x,c,this.cameraCenter.z),this.camera.updateMatrixWorld(),this.camRightTmp.setFromMatrixColumn(this.camera.matrixWorld,0).normalize(),(h=this.materials)==null||h.updateCamRight(this.camRightTmp);for(const d of this.handles){if(d.mech.type!=="rotator")continue;const u=d.mech.handleOffset??{x:0,y:0,z:0},f=d.mech.pivot.x+u.x+a*.9,g=d.mech.pivot.y+u.y-.28,v=d.mech.pivot.z+u.z+l*.9;d.group.position.set(f,g,v),d.group.lookAt(f+a,g,v+l)}}updateCameraAspect(){const e=this.container.clientWidth||window.innerWidth,t=this.container.clientHeight||window.innerHeight;this.renderer.setSize(e,t);const n=e/Math.max(1,t),i=Math.max(this.frustumHeight,this.frustumWidth/n)/this.zoomScale,r=i*n;this.camera.left=-r/2,this.camera.right=r/2,this.camera.top=i/2,this.camera.bottom=-i/2,this.camera.updateProjectionMatrix()}syncMechanismTransforms(e,t=!1){var a;const n=Gs(e),i=t?1:.18,r=e.level.tide?(e.tideHigh?e.level.tide.highY:e.level.tide.lowY)-.55:e.level.waterY,o=e.level.tide&&e.tideHigh?e.level.tide.highY-e.level.tide.lowY:0;this.visualWaterY+=(r-this.visualWaterY)*(t?1:.1),this.visualTideOffset+=(o-this.visualTideOffset)*(t?1:.1),this.waterMesh&&(this.waterMesh.position.y=this.visualWaterY),(a=this.materials)==null||a.updateWaterY(this.visualWaterY);for(const l of e.level.mechanisms)if(l.type==="elevator"){const c=this.elevatorVisualOffsets.get(l.id)??new I,h=n.has(l.triggerId),u=(l.invertTrigger?!h:h)?new I(l.activeOffset.x,l.activeOffset.y,l.activeOffset.z):new I(0,0,0);c.lerp(u,i),this.elevatorVisualOffsets.set(l.id,c)}for(const l of this.tileEntries.values()){const{spec:c,group:h,meshBody:d}=l;let u=c.pos.x,f=c.pos.y,g=c.pos.z,v=0,m=0,p=0;if(c.mechanismId){const y=e.level.mechanisms.find(_=>_.id===c.mechanismId);if((y==null?void 0:y.type)==="rotator"){const _=this.rotatorVisualAngles.get(y.id)??y.initialStep*(Math.PI/2),E=c.pos.x-y.pivot.x,T=c.pos.y-y.pivot.y,A=c.pos.z-y.pivot.z,P=Math.cos(_),S=Math.sin(_);y.axis==="x"?(u=y.pivot.x+E,f=y.pivot.y+T*P-A*S,g=y.pivot.z+T*S+A*P,v=_):y.axis==="z"?(u=y.pivot.x+E*P-T*S,f=y.pivot.y+E*S+T*P,g=y.pivot.z+A,p=_):(u=y.pivot.x+E*P+A*S,f=y.pivot.y+T,g=y.pivot.z-E*S+A*P,m=_)}else if((y==null?void 0:y.type)==="slider"){const _=this.sliderVisualSteps.get(y.id)??y.initialStep,E=Fs(y.axis);u+=E.x*_,f+=E.y*_,g+=E.z*_,y.floatsWithTide&&(f+=this.visualTideOffset)}else if((y==null?void 0:y.type)==="elevator"){const _=this.elevatorVisualOffsets.get(y.id);_&&(u+=_.x,f+=_.y,g+=_.z)}}if(l.crumblyVisual&&l.crumblyGhost){const y=!!e.brokenTiles[c.id];l.crumblyVisual.visible=!y,l.crumblyGhost.visible=y}let x=0;if(this.introElapsed<this.introDuration){const y=Math.min(.45,Math.abs(c.pos.x*.04+c.pos.z*.03)+(c.kind==="decor"?.08:0)),_=Math.max(0,Math.min(1,(this.introElapsed-y)/.45));x=-(1-(1-Math.pow(1-_,3)))*2.2}h.position.set(u,f+x,g),d.rotation.set(v,m,p)}for(const l of this.handles)if(l.mech.type==="rotator"){const c=this.rotatorVisualAngles.get(l.mechId)??0;l.group.children.forEach((h,d)=>{d>=2&&d<=5&&(h.rotation.z=(d-2)*Math.PI/2+c)})}for(const l of this.tileEntries.values()){if(l.spec.kind==="heavyPlate"&&l.plateCap&&l.spec.triggerId){const c=n.has(l.spec.triggerId);l.plateCap.position.y=c?.52:.57,l.plateCap.material.color.set(c?"#ffe89c":"#d69756")}if(l.spec.kind==="lightPlate"&&l.plateCap&&l.spec.triggerId){const c=n.has(l.spec.triggerId);l.plateCap.position.y=c?.55:.59,l.plateCap.material.color.set(c?"#ffffff":"#9eeeff")}}}getTileTopVisualPos(e){const t=this.tileEntries.get(e);return t?new I(t.group.position.x,t.group.position.y+.5,t.group.position.z):null}syncAgentVisualPositions(e,t){const n=Fn(e);for(const[i,r]of this.agents.entries()){const o=e.agents[i];if(!o){r.group.visible=!1;continue}r.group.visible=!0;const a=t==null?void 0:t[i];if(a)r.group.position.copy(a);else if(i==="light"&&o.onHeavyHead&&e.agents.heavy){const c=this.getTileTopVisualPos(e.agents.heavy.tileId);c&&r.group.position.set(c.x,c.y+1,c.z)}else{const c=this.getTileTopVisualPos(o.tileId);if(c)r.group.position.copy(c);else{const h=n.get(o.tileId);h&&r.group.position.set(h.worldPos.x,h.worldPos.y+.5,h.worldPos.z)}}const l=e.activeAgent===i;r.indicator.visible=l,r.ring.visible=l}}setAgentMotion(e,t,n,i){const r=this.agents.get(e);r&&(r.isWalking=t,n!==void 0&&i!==void 0&&Math.hypot(n,i)>.01&&(r.targetYaw=Math.atan2(n,i)))}syncIllusionVisuals(e){this.illusionRoot.clear();const t=bu(e);if(t.length===0)return;const n=Fn(e);for(const i of t){const r=n.get(i.from),o=n.get(i.to);if(!r||!o)continue;const a=l=>{const c=new D(new Et(.18,.34,24),new de({color:"#fff4c8",transparent:!0,opacity:.72,side:Ge}));return c.rotation.x=-Math.PI/2,c.position.set(l.x,l.y+.525,l.z),c};this.illusionRoot.add(a(r.worldPos)),this.illusionRoot.add(a(o.worldPos))}}clearDebugOverlay(){var e,t;for(const n of this.debugRoot.children){const i=n;(e=i.geometry)==null||e.dispose(),Array.isArray(i.material)?i.material.forEach(r=>r.dispose()):(t=i.material)==null||t.dispose()}this.debugRoot.clear(),this.debugPulseMeshes=[]}rebuildDebugOverlay(e){var d;if(this.clearDebugOverlay(),!this.debugVisible)return;const t=e.activeAgent;if(!e.agents[t])return;const n=Hn(e,t),i=Fn(e),r=Uh(e,t),o=new Set;if(r&&n.nodes.has(r)){const u=[r];for(o.add(r);u.length>0;){const f=u.shift(),g=n.adjacency.get(f)??[];for(const v of g)o.has(v.to)||(o.add(v.to),u.push(v.to))}}const l=t==="light"?"#b8f8ff":"#ffd98a",c=new I(0,1,0);for(const u of n.nodes.values()){const f=o.has(u.id),g=u.pos.y+.545;if(f){const v=new Et(.11,.18,20);v.rotateX(-Math.PI/2);const m=new D(v,new de({color:l,transparent:!0,opacity:.9,side:Ge,depthTest:!1}));m.position.set(u.pos.x,g,u.pos.z),m.renderOrder=95,this.debugRoot.add(m);const p=new Qn(.065,16);p.rotateX(-Math.PI/2);const x=new D(p,new de({color:"#ffffff",transparent:!0,opacity:.92,side:Ge,depthTest:!1}));x.position.set(u.pos.x,g+.004,u.pos.z),x.renderOrder=96,this.debugRoot.add(x)}else{const v=new Qn(.055,12);v.rotateX(-Math.PI/2);const m=new D(v,new de({color:"#ffffff",transparent:!0,opacity:.2,side:Ge,depthTest:!1}));m.position.set(u.pos.x,g,u.pos.z),m.renderOrder=90,this.debugRoot.add(m)}}const h=new Set;for(const u of n.edges){const f=u.from<u.to?`${u.from}|${u.to}|${u.kind}`:`${u.to}|${u.from}|${u.kind}`;if(h.has(f))continue;h.add(f);const g=n.nodes.get(u.from),v=n.nodes.get(u.to);if(!g||!v)continue;const m=o.has(u.from)&&o.has(u.to),p=new I(g.pos.x,g.pos.y+.555,g.pos.z),x=new I(v.pos.x,v.pos.y+.555,v.pos.z);if(u.kind==="normal"){const y=new I().subVectors(x,p),_=y.length();if(_<.01)continue;const E=m?.036:.018,T=new D(new be(E,E,_,8),new de({color:m?l:"#ffffff",transparent:!0,opacity:m?.88:.14,depthTest:!1}));T.position.copy(p).addScaledVector(y,.5),T.quaternion.setFromUnitVectors(c,y.normalize()),T.renderOrder=m?92:88,this.debugRoot.add(T)}else if(u.kind==="illusion"){const y=new I().subVectors(x,p),_=y.length();if(_>=.01){const T=new D(new be(.022,.022,_,6),new de({color:"#ffe26a",transparent:!0,opacity:m?.52:.14,depthTest:!1}));T.position.copy(p).addScaledVector(y,.5),T.quaternion.setFromUnitVectors(c,y.clone().normalize()),T.renderOrder=m?93:89,this.debugRoot.add(T)}const E=[.18,.34,.5,.66,.82];for(const T of E){const A=new D(new rt(m?.068:.042,10,10),new de({color:"#ffe26a",transparent:!0,opacity:m?.96:.25,depthTest:!1}));A.position.lerpVectors(p,x,T),A.renderOrder=m?97:90,this.debugRoot.add(A),m&&this.debugPulseMeshes.push(A)}}else if(u.kind==="hop"){const y=new I((p.x+x.x)/2,(p.y+x.y)/2+.62,(p.z+x.z)/2),_=new Qr(p,y,x),E=new D(new no(_,14,m?.036:.02,6,!1),new de({color:"#5ff7ff",transparent:!0,opacity:m?.92:.2,depthTest:!1}));E.renderOrder=m?94:89,this.debugRoot.add(E)}else if(u.kind==="portal"){const y=g.tileId?(d=i.get(g.tileId))==null?void 0:d.spec:void 0,_=(y==null?void 0:y.portalColor)??"#c59bff",E=new I((p.x+x.x)/2,Math.max(p.y,x.y)+2.1,(p.z+x.z)/2),T=new Qr(p,E,x),A=new D(new no(T,22,m?.032:.018,6,!1),new de({color:_,transparent:!0,opacity:m?.85:.18,depthTest:!1}));A.renderOrder=m?93:89,this.debugRoot.add(A)}}}spawnRipple(e,t="#fff7d6"){const n=new D(this.rippleGeo,new de({color:t,transparent:!0,opacity:.9,side:Ge}));n.position.set(e.x,e.y+.03,e.z),this.fxRoot.add(n),this.ripples.push({mesh:n,age:0,maxAge:.55})}spawnSparkBurst(e,t=12,n="#ffea9f"){for(let i=0;i<t;i++){const r=new de({color:n,transparent:!0,opacity:.95}),o=new D(this.sparkGeo,r);o.position.copy(e);const a=Math.PI*2*i/t+Math.random()*.4,l=.6+Math.random()*1.1,c=new I(Math.cos(a)*l,1+Math.random()*1.4,Math.sin(a)*l);this.fxRoot.add(o),this.sparks.push({mesh:o,vel:c,age:0,maxAge:.75+Math.random()*.35})}}celebrateWin(e){for(const t of this.tileEntries.values())if(t.spec.kind==="goalLight"||t.spec.kind==="goalHeavy"){t.goalBeam&&(t.goalBeam.material.opacity=.34);const n=this.getTileTopVisualPos(t.spec.id);n&&this.spawnSparkBurst(n.clone().add(new I(0,.8,0)),22,"#fff1b8")}this.debugVisible&&this.rebuildDebugOverlay(e)}flashIllusions(e,t){const n=Fn(t);for(const i of e){const r=n.get(i.from),o=n.get(i.to);r&&this.spawnSparkBurst(new I(r.worldPos.x,r.worldPos.y+.6,r.worldPos.z),10,"#fff2b0"),o&&this.spawnSparkBurst(new I(o.worldPos.x,o.worldPos.y+.6,o.worldPos.z),10,"#fff2b0")}}tickAmbient(e,t){this.elapsed+=e,this.introElapsed<this.introDuration&&(this.introElapsed=Math.min(this.introDuration,this.introElapsed+e)),this.materials&&(this.materials.water.uniforms.uTime.value=this.elapsed);for(const i of this.cloudGroups)i.mesh.position.x+=i.speed*e,i.mesh.position.x>i.range&&(i.mesh.position.x=-i.range);for(const i of this.crows.values())if(i.calmed){i.flyAge+=e,i.group.position.y+=e*2.2,i.group.rotation.y+=e*1.6,i.bodyGroup.rotation.x=-.22;const r=Math.sin(this.elapsed*16+i.phaseOffset)*.75;i.leftWing.rotation.z=.08+r,i.rightWing.rotation.z=-.08-r,i.tailPivot.rotation.x=-.15+Math.sin(this.elapsed*16)*.08,i.flyAge>2.2&&(i.group.visible=!1)}else{const r=this.getTileTopVisualPos(i.tileId);r&&i.group.position.copy(r),i.bodyGroup.position.y=.3+Math.sin(this.elapsed*2.8+i.phaseOffset)*.014,i.headPivot.rotation.y=Math.sin(this.elapsed*1.35+i.phaseOffset)*.44,i.headPivot.rotation.z=Math.sin(this.elapsed*2.1+i.phaseOffset)*.13;const o=Math.sin(this.elapsed*3.6+i.phaseOffset)*.07;i.leftWing.rotation.z=.62+o,i.rightWing.rotation.z=-.62-o,i.tailPivot.rotation.x=-.34+Math.sin(this.elapsed*2.8+i.phaseOffset)*.06,i.group.rotation.y=Math.PI/4+Math.sin(this.elapsed*.65+i.phaseOffset)*.25}if(this.memoryStarMesh&&this.memoryStarTileId){const i=this.getTileTopVisualPos(this.memoryStarTileId);i&&this.memoryStarMesh.position.set(i.x,i.y+.85+Math.sin(this.elapsed*2.4)*.1,i.z),this.memoryStarMesh.rotation.y+=e*1.4}for(const i of this.tileEntries.values()){if(i.bellPivot&&i.bellSwing&&i.bellSwing>.01&&(i.bellSwing=Math.max(0,i.bellSwing-e*.55),i.bellPivot.rotation.z=Math.sin(this.elapsed*14)*i.bellSwing*.38),i.fragileSlab&&(i.fragileSlab.position.y=.4+Math.sin(this.elapsed*2.1+i.spec.pos.x)*.024),i.tideCrystal&&(i.tideCrystal.rotation.y+=e*1.4,i.tideCrystal.position.y=1.08+Math.sin(this.elapsed*2.6)*.075,i.tideCrystal.material.color.set(t.tideHigh?"#38bdf8":"#a5f3fc")),i.crystal&&(i.crystal.rotation.y+=e*1.15,i.crystal.position.y=1.48+Math.sin(this.elapsed*2.2)*.09),i.goalRing){const r=1+Math.sin(this.elapsed*2.6)*.06;i.goalRing.scale.set(r,r,1)}i.portalVeil&&(i.portalVeil.material.opacity=.55+.25*Math.sin(this.elapsed*3.2+i.spec.pos.x)),i.sailPivot&&(i.sailPivot.rotation.z=Math.sin(this.elapsed*1.8)*.05)}const n=Math.min(1,e*10);for(const[i,r]of this.agents.entries()){const o=(r.targetYaw-r.currentYaw+Math.PI*3)%(Math.PI*2)-Math.PI;if(r.currentYaw+=o*Math.min(1,e*14),r.body.rotation.y=r.currentYaw,r.mixer){const a=r.isWalking?"walk":"idle";a!==r.activeClip&&(r.activeClip=a,a==="walk"&&r.walkAction&&r.idleAction?(r.walkAction.reset().play(),r.idleAction.crossFadeTo(r.walkAction,.16,!1)):a==="idle"&&r.idleAction&&r.walkAction&&(r.idleAction.reset().play(),r.walkAction.crossFadeTo(r.idleAction,.2,!1))),r.mixer.update(e)}else if(r.isWalking){r.walkPhase+=e*(i==="light"?14:10.5);const a=Math.sin(r.walkPhase);r.leftLeg.rotation.x=a*.54,r.rightLeg.rotation.x=-a*.54,r.leftArm.rotation.x=-a*.42,r.rightArm.rotation.x=a*.42,r.leftArm.rotation.z=.08,r.rightArm.rotation.z=-.08,r.capePivot.rotation.x=.26+Math.abs(a)*.2;const l=.26+Math.abs(a)*.22;r.capeLeft.rotation.z=-l,r.capeRight.rotation.z=l,r.capeLeft.rotation.y=-.18,r.capeRight.rotation.y=.18,r.body.rotation.x=.06,r.body.rotation.z=Math.cos(r.walkPhase)*.045,r.headPivot.rotation.y=0,r.headPivot.rotation.z=Math.cos(r.walkPhase)*.035}else{r.leftLeg.rotation.x*=1-n,r.rightLeg.rotation.x*=1-n,r.leftArm.rotation.x*=1-n,r.rightArm.rotation.x*=1-n,r.body.rotation.x*=1-n,r.body.rotation.z*=1-n;const a=i==="heavy"?2.1:0;r.headPivot.rotation.y=Math.sin(this.elapsed*.85+a)*.16,r.headPivot.rotation.z*=1-n;const l=Math.sin(this.elapsed*2.1+(i==="heavy"?1.4:0));r.capePivot.rotation.x=.1+l*.05;const c=.12+l*.035;r.capeLeft.rotation.z=-c,r.capeRight.rotation.z=c,r.capeLeft.rotation.y*=1-n,r.capeRight.rotation.y*=1-n;const h=Math.sin(this.elapsed*2.3+(i==="heavy"?1.1:0))*.03;r.leftArm.rotation.z=.07+h,r.rightArm.rotation.z=-.07-h}for(let a=0;a<r.capeStars.length;a++){const l=.88+.22*Math.sin(this.elapsed*3.4+a*.75+(i==="heavy"?1.5:0));r.capeStars[a].scale.set(l,l,.45)}if(r.indicator.visible){r.indicator.rotation.y+=e*1.8;const a=i==="heavy"?1.42:1.24;r.indicator.position.y=a+Math.sin(this.elapsed*3.1)*.07}if(r.ring.visible){const a=1+Math.sin(this.elapsed*3)*.05;r.ring.scale.set(a,a,1)}}for(let i=0;i<this.illusionRoot.children.length;i++){const r=this.illusionRoot.children[i],o=r.material;o.opacity=.45+.32*Math.sin(this.elapsed*3.6+i*.6);const a=.92+.14*Math.sin(this.elapsed*3+i*.6);r.scale.set(a,a,1)}for(let i=0;i<this.debugPulseMeshes.length;i++){const r=.88+.24*Math.sin(this.elapsed*4.2+i*.7);this.debugPulseMeshes[i].scale.setScalar(r)}this.weather.update(e);for(let i=this.ripples.length-1;i>=0;i--){const r=this.ripples[i];r.age+=e;const o=Math.min(1,r.age/r.maxAge),a=1+o*2.4;r.mesh.scale.set(a,a,1),r.mesh.material.opacity=(1-o)*.85,r.age>=r.maxAge&&(this.fxRoot.remove(r.mesh),r.mesh.material.dispose(),this.ripples.splice(i,1))}for(let i=this.sparks.length-1;i>=0;i--){const r=this.sparks[i];r.age+=e,r.vel.y-=2.4*e,r.mesh.position.addScaledVector(r.vel,e),r.mesh.rotation.x+=e*4,r.mesh.rotation.y+=e*3;const o=Math.min(1,r.age/r.maxAge);r.mesh.material.opacity=1-o,r.mesh.scale.setScalar(1-o*.65),r.age>=r.maxAge&&(this.fxRoot.remove(r.mesh),r.mesh.material.dispose(),this.sparks.splice(i,1))}for(let i=this.soundWaves.length-1;i>=0;i--){const r=this.soundWaves[i];r.age+=e;const o=Math.min(1,r.age/r.maxAge),a=1+o*26;r.mesh.scale.set(a,a,1),r.mesh.material.opacity=(1-o)*.85,r.age>=r.maxAge&&(this.fxRoot.remove(r.mesh),r.mesh.geometry.dispose(),r.mesh.material.dispose(),this.soundWaves.splice(i,1))}this.debugVisible&&!t.agents.light&&!t.agents.heavy&&(this.debugRoot.visible=!1)}render(){this.renderer.render(this.scene,this.camera)}triggerCrystalShatter(e){const t=this.getTileTopVisualPos(e);t&&this.spawnSparkBurst(t.clone().add(new I(0,.08,0)),14,"#ffc2d8")}triggerCrystalRestore(e){for(const t of e.level.tiles)if(t.kind==="crumbly"){const n=this.getTileTopVisualPos(t.id);n&&this.spawnSparkBurst(n.clone().add(new I(0,.12,0)),10,"#ffe8b8")}}dispose(){this.clearLevel(),this.weather.dispose(),this.boxGeo.dispose(),this.beveledBoxGeo.dispose(),this.rippleGeo.dispose(),this.sparkGeo.dispose(),this.shadowReceiverMat.dispose(),this.renderer.dispose()}}const Fd="echo-valley-cleared",Od="echo-valley-stars",Bd="echo-valley-last-chapter",io={clear:{label:"晴光",icon:"☀",veil:"rgba(255, 232, 185, 0.08)",svg:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>'},rain:{label:"烟雨",icon:"☂",veil:"rgba(26, 56, 86, 0.24)",svg:'<path d="M6 14h11a4 4 0 0 0 .5-7.95A5.5 5.5 0 0 0 7 5.5 4.2 4.2 0 0 0 6 14z"/><path d="M8 17l-1 3M12 17l-1 3M16 17l-1 3"/>'},petals:{label:"落樱",icon:"❀",veil:"rgba(186, 98, 146, 0.14)",svg:'<path d="M12 3c2 3 2 6 0 9-2-3-2-6 0-9zM21 12c-3 2-6 2-9 0 3-2 6-2 9 0zM12 21c-2-3-2-6 0-9 2 3 2 6 0 9zM3 12c3-2 6-2 9 0-3 2-6 2-9 0z"/>'},snow:{label:"暮雪",icon:"❄",veil:"rgba(176, 210, 242, 0.20)",svg:'<path d="M12 2v20M2 12h20M4.9 4.9l14.2 14.2M19.1 4.9L4.9 19.1"/>'},fireflies:{label:"星萤",icon:"✦",veil:"rgba(10, 16, 46, 0.30)",svg:'<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><circle cx="18.5" cy="5.5" r="1"/><circle cx="5.5" cy="18.5" r="1"/>'}},rx={"ch1-foldbridge":'<svg viewBox="0 0 180 180" fill="none"><polygon points="90,34 134,58 90,82 46,58" fill="#fff4ec"/><polygon points="46,58 90,82 90,104 46,80" fill="#a85f76"/><polygon points="90,82 134,58 134,80 90,104" fill="#ee9b8e"/><polygon points="90,82 114,95 90,108 66,95" fill="#ffd884" opacity="0.9"/><rect x="81" y="100" width="18" height="48" fill="#a85f76"/><rect x="90" y="100" width="12" height="48" fill="#ee9b8e"/><circle cx="90" cy="24" r="5" fill="#ffd884"/></svg>',"ch2-skyshoulder":'<svg viewBox="0 0 180 180" fill="none"><polygon points="62,76 96,58 130,76 96,94" fill="#eefcf8"/><polygon points="62,76 96,94 96,144 62,126" fill="#366f80"/><polygon points="96,94 130,76 130,126 96,144" fill="#68b9b2"/><ellipse cx="96" cy="54" rx="22" ry="7" fill="#ffd17a"/><circle cx="96" cy="36" r="6" fill="#f2fcf9"/></svg>',"ch3-seesaw":'<svg viewBox="0 0 180 180" fill="none"><line x1="34" y1="108" x2="146" y2="76" stroke="#fcf0f7" stroke-width="10" stroke-linecap="round"/><polygon points="90,92 108,136 72,136" fill="#6e4c8a"/><circle cx="42" cy="94" r="10" fill="#ffe099"/><circle cx="138" cy="64" r="10" fill="#c884b4"/></svg>',"ch4-relay":'<svg viewBox="0 0 180 180" fill="none"><circle cx="68" cy="96" r="36" stroke="#ffd478" stroke-width="4" opacity="0.9"/><circle cx="112" cy="82" r="36" stroke="#9be7ff" stroke-width="4" opacity="0.9"/><circle cx="90" cy="89" r="9" fill="#fff5bf"/><circle cx="68" cy="60" r="4" fill="#ffd478"/><circle cx="112" cy="118" r="4" fill="#9be7ff"/></svg>',"ch5-tide":'<svg viewBox="0 0 180 180" fill="none"><path d="M24 114 Q57 96 90 114 T156 114 V146 H24 Z" fill="#1e4a69" opacity="0.75"/><polygon points="90,34 90,98 130,90" fill="#fff9ef"/><line x1="90" y1="34" x2="90" y2="106" stroke="#ffcf7d" stroke-width="3"/><polygon points="48,104 132,104 118,124 62,124" fill="#fff9ef"/><circle cx="138" cy="48" r="14" fill="#ffcf7d" opacity="0.8"/></svg>',"ch6-crumbly":'<svg viewBox="0 0 180 180" fill="none"><polygon points="90,36 122,54 122,90 90,108 58,90 58,54" fill="#ffb8cc" opacity="0.9"/><path d="M74 60 L96 76 L86 98" stroke="#fff5f8" stroke-width="3"/><polygon points="56,110 78,122 56,134 34,122" fill="#ffe099" opacity="0.85"/><polygon points="124,110 146,122 124,134 102,122" fill="#d989ab" opacity="0.9"/></svg>',"ch7-bellcrow":'<svg viewBox="0 0 180 180" fill="none"><rect x="46" y="42" width="12" height="96" fill="#fff6ee" opacity="0.88"/><rect x="122" y="42" width="12" height="96" fill="#8dbce0" opacity="0.9"/><path d="M68 96 Q90 48 112 96 Z" fill="#ffcf87"/><circle cx="90" cy="102" r="7" fill="#ffffff"/><circle cx="90" cy="84" r="52" stroke="#ffcf87" stroke-width="2" stroke-dasharray="6 8" opacity="0.6"/></svg>',"ch8-dualview":'<svg viewBox="0 0 180 180" fill="none"><rect x="34" y="64" width="44" height="72" rx="22" fill="#82f5ec" opacity="0.8"/><rect x="28" y="58" width="56" height="84" rx="28" stroke="#faf5ff" stroke-width="6"/><rect x="102" y="50" width="44" height="72" rx="22" fill="#ffd680" opacity="0.85"/><rect x="96" y="44" width="56" height="84" rx="28" stroke="#faf5ff" stroke-width="6"/></svg>',"ch9-mirrorsync":'<svg viewBox="0 0 180 180" fill="none"><line x1="90" y1="28" x2="90" y2="152" stroke="#7ceef2" stroke-width="2" stroke-dasharray="5 7"/><polygon points="56,64 78,96 56,128 34,96" fill="#fffaf2" opacity="0.9"/><polygon points="124,64 146,96 124,128 102,96" fill="#e3ad7d" opacity="0.9"/><circle cx="56" cy="96" r="6" fill="#7ceef2"/><circle cx="124" cy="96" r="6" fill="#ffd478"/></svg>',"ch10-grandfinale":'<svg viewBox="0 0 180 180" fill="none"><circle cx="90" cy="88" r="54" stroke="#ffe28a" stroke-width="2" opacity="0.45"/><polygon points="90,20 106,74 160,90 106,106 90,160 74,106 20,90 74,74" fill="#ffe28a" opacity="0.92"/><polygon points="90,46 102,78 134,90 102,102 90,134 78,102 46,90 78,78" fill="#fff7fb"/></svg>'};function kd(s){try{const e=localStorage.getItem(s);return e?new Set(JSON.parse(e)):new Set}catch{return new Set}}function wh(s,e){try{localStorage.setItem(s,JSON.stringify(Array.from(e)))}catch{}}function ox(){try{const s=localStorage.getItem(Bd),e=s?Number(s):0;return Number.isInteger(e)&&e>=0&&e<Nt.length?e:0}catch{return 0}}function zd(s){try{localStorage.setItem(Bd,String(s))}catch{}}const ax=document.querySelector("#app");ax.innerHTML=`
  <div class="sky-atmos" id="skyAtmos" data-weather="clear">
    <div class="sky-halo"></div>
    <div class="sky-stars"></div>
    <div class="sky-moon"></div>
  </div>

  <div class="viewport" id="viewport"></div>

  <header class="hud-top">
    <button class="icon-btn" id="menuBtn" title="菜单与设置">
      <svg viewBox="0 0 24 24">
        <path d="M4 7h16M4 12h16M4 17h10"/>
      </svg>
    </button>
    <div class="hud-actions">
      <button class="icon-btn" id="rotLeftBtn" title="逆时针旋转建筑 (Q / ←)">
        <svg viewBox="0 0 24 24"><path d="M9 14L4 9l5-5"/><path d="M20 20v-7a4 4 0 0 0-4-4H4"/></svg>
      </button>
      <button class="icon-btn" id="rotRightBtn" title="顺时针旋转建筑 (E / →)">
        <svg viewBox="0 0 24 24"><path d="M15 14l5-5-5-5"/><path d="M4 20v-7a4 4 0 0 1 4-4h12"/></svg>
      </button>
      <button class="icon-btn" id="weatherBtn" title="切换天气">
        <svg viewBox="0 0 24 24" id="weatherBtnSvg"></svg>
      </button>
    </div>
  </header>

  <div class="chapter-banner hidden" id="chapterBanner">
    <div class="banner-roman" id="bannerRoman">第一幕 · CHAPTER I</div>
    <div class="banner-title" id="bannerTitle">初见 · 虚实之桥</div>
    <div class="banner-story" id="bannerStory"></div>
  </div>

  <div class="star-toast hidden" id="starToast">
    <strong>★ 拾得记忆星符</strong>
    <span id="starToastText"></span>
  </div>

  <footer class="hud-bottom">
    <div class="vision-legend hidden" id="visionLegend">
      <span class="vl-agent" id="vlAgent">曦</span>
      <span class="vl-item"><i class="vl-line" id="vlLine"></i>可达</span>
      <span class="vl-item" id="vlIllusion"><i class="vl-dash"></i>虚桥</span>
      <span class="vl-item"><i class="vl-arc"></i>借肩/光门</span>
    </div>
    <div class="whisper" id="whisper"></div>
    <div class="agent-switch hidden" id="agentSwitch">
      <button class="agent-pill" data-agent="light" id="pillLight">
        <span class="dot"></span>轻灵 · 曦
      </button>
      <button class="agent-pill" data-agent="heavy" id="pillHeavy">
        <span class="dot"></span>守护 · 磐
      </button>
    </div>
  </footer>

  <!-- Splash Overlay (Live rotating monument showcase behind!) -->
  <div class="overlay" id="splashOverlay">
    <div class="card">
      <div class="splash-emblem"></div>
      <div class="title-sub">ECHO VALLEY · 潮汐与归光</div>
      <h1 class="title-main">回响之谷</h1>
      <p class="title-desc">五幕十章 · 光之子「曦」与先祖「磐」<br/>翻折立塔、驾驭潮汐、一笔碎晶，在镜像中重逢</p>
      <div class="btn-row">
        <button class="btn-primary" id="startBtn">开始旅程</button>
        <button class="btn-secondary" id="splashGalleryBtn">章节画廊</button>
      </div>
    </div>
  </div>

  <!-- Monument Valley 3 Style 5-Act 15-Chapter Horizontal Poster Gallery -->
  <div class="overlay gallery-overlay hidden" id="chapterOverlay">
    <button class="icon-btn overlay-close" id="closeChapterBtn" title="关闭">
      <svg viewBox="0 0 24 24"><path d="M18 6L6 18M6 6l12 12"/></svg>
    </button>
    <div class="gallery-header">
      <h2 class="title-main" style="font-size:21px">章节画廊</h2>
      <div class="gallery-progress" id="galleryProgress">✦ 0 / ${Nt.length} · ★ 0 / ${Nt.length}</div>
      <div class="act-tabs" id="actTabs"></div>
    </div>
    <div class="gallery-strip" id="galleryStrip"></div>
    <div class="gallery-dots" id="galleryDots"></div>
  </div>

  <!-- Story Journal (「旅途手札」) -->
  <div class="overlay hidden" id="journalOverlay">
    <button class="icon-btn overlay-close" id="closeJournalBtn" title="关闭">
      <svg viewBox="0 0 24 24"><path d="M18 6L6 18M6 6l12 12"/></svg>
    </button>
    <div class="journal-card">
      <div class="settings-header" style="border-bottom:none;padding-bottom:0">
        <div class="title-sub">JOURNEY CHRONICLE</div>
        <h2 class="title-main" style="font-size:21px">旅途手札</h2>
        <div class="gallery-progress" id="journalProgress">✦ 已点亮 0 / ${Nt.length} · ★ 星符 0 / ${Nt.length}</div>
      </div>
      <div class="journal-list" id="journalList"></div>
    </div>
  </div>

  <!-- Monument Valley 3 Style Pause & Settings Monolith -->
  <div class="overlay hidden" id="menuOverlay">
    <button class="icon-btn overlay-close" id="closeMenuBtn" title="关闭">
      <svg viewBox="0 0 24 24"><path d="M18 6L6 18M6 6l12 12"/></svg>
    </button>
    <div class="card settings-card">
      <div class="settings-header">
        <div class="title-sub" id="menuRoman">第一幕 · CHAPTER I</div>
        <h2 class="title-main" style="font-size:20px" id="menuTitle">初见 · 虚实之桥</h2>
        <div class="title-desc" style="margin:0;font-size:12px" id="menuSub"></div>
      </div>

      <div class="btn-row">
        <button class="btn-primary" style="flex:1;padding:11px 16px" id="resumeBtn">继续旅程</button>
        <button class="btn-secondary" id="resetBtn">重开</button>
        <button class="btn-secondary" id="openGalleryBtn">画廊</button>
        <button class="btn-secondary" id="openJournalBtn">手札</button>
      </div>

      <div class="settings-section">
        <div class="section-label">天色与天气</div>
        <div class="weather-grid" id="weatherGrid"></div>
        <div class="setting-row">
          <span>自动天气流转</span>
          <button class="toggle-btn" id="autoWeatherToggle" aria-label="自动天气流转"></button>
        </div>
      </div>

      <div class="settings-section">
        <div class="section-label">画面与触感</div>
        <div class="setting-row">
          <span>音效与天气环境音</span>
          <button class="toggle-btn on" id="audioToggle" aria-label="音效开关"></button>
        </div>
        <div class="setting-row">
          <span>触觉震动</span>
          <button class="toggle-btn on" id="hapticsToggle" aria-label="触觉震动"></button>
        </div>
        <div class="setting-row">
          <span>地图比例</span>
          <div class="seg-group">
            <button class="seg-btn active" id="zoomLargeBtn">宏伟放大</button>
            <button class="seg-btn" id="zoomStdBtn">全景标准</button>
          </div>
        </div>
        <div class="setting-row">
          <span>路线透视 (D)</span>
          <button class="toggle-btn" id="debugToggle" aria-label="路线透视"></button>
        </div>
      </div>
      <div class="version-tag">回响之谷 · v${au.version}</div>
    </div>
  </div>

  <!-- Chapter Complete Modal -->
  <div class="overlay hidden" id="winOverlay">
    <div class="card">
      <div class="splash-emblem"></div>
      <div class="title-sub" id="winRoman">第一幕 · CHAPTER I</div>
      <h2 class="title-main" style="font-size:23px" id="winTitle">初见 · 虚实之桥</h2>
      <p class="title-desc" id="winDesc">光影交错之处，万物皆成通途。</p>
      <div class="btn-row">
        <button class="btn-secondary" id="replayBtn">重玩</button>
        <button class="btn-primary" id="nextBtn">下一章</button>
      </div>
    </div>
  </div>
`;const lx=document.getElementById("skyAtmos"),cx=document.getElementById("viewport"),hx=document.getElementById("menuBtn"),dx=document.getElementById("rotLeftBtn"),ux=document.getElementById("rotRightBtn"),fx=document.getElementById("weatherBtn"),px=document.getElementById("weatherBtnSvg"),Sh=document.getElementById("chapterBanner"),mx=document.getElementById("bannerRoman"),gx=document.getElementById("bannerTitle"),vx=document.getElementById("bannerStory"),bh=document.getElementById("starToast"),yx=document.getElementById("starToastText"),Hd=document.getElementById("visionLegend"),_x=document.getElementById("vlAgent"),xx=document.getElementById("vlLine"),Mx=document.getElementById("vlIllusion"),Ii=document.getElementById("whisper"),wx=document.getElementById("agentSwitch"),Vd=document.getElementById("pillLight"),Gd=document.getElementById("pillHeavy"),Nl=document.getElementById("splashOverlay"),Wd=document.getElementById("startBtn"),Sx=document.getElementById("splashGalleryBtn"),tr=document.getElementById("chapterOverlay"),bx=document.getElementById("closeChapterBtn"),Tx=document.getElementById("galleryProgress"),nl=document.getElementById("actTabs"),ii=document.getElementById("galleryStrip"),il=document.getElementById("galleryDots"),rs=document.getElementById("journalOverlay"),Ex=document.getElementById("closeJournalBtn"),Ax=document.getElementById("journalProgress"),ra=document.getElementById("journalList"),yn=document.getElementById("menuOverlay"),Rx=document.getElementById("closeMenuBtn"),Cx=document.getElementById("menuRoman"),Ix=document.getElementById("menuTitle"),Px=document.getElementById("menuSub"),Lx=document.getElementById("resumeBtn"),Dx=document.getElementById("resetBtn"),Nx=document.getElementById("openGalleryBtn"),Ux=document.getElementById("openJournalBtn"),sl=document.getElementById("weatherGrid"),Th=document.getElementById("autoWeatherToggle"),Eh=document.getElementById("audioToggle"),Ah=document.getElementById("hapticsToggle"),rl=document.getElementById("zoomLargeBtn"),ol=document.getElementById("zoomStdBtn"),al=document.getElementById("debugToggle"),fo=document.getElementById("winOverlay"),Fx=document.getElementById("winRoman"),Ox=document.getElementById("winTitle"),Bx=document.getElementById("winDesc"),kx=document.getElementById("replayBtn"),Xd=document.getElementById("nextBtn"),vs=kd(Fd),ys=kd(Od);let Jt=ox(),Rh,Ch,Ri="";Wd.textContent=Jt>0?`继续第 ${Nt[Jt].roman} 章`:"开始旅程";const ai=new lu,Yd=new sx(cx);function zx(s){document.documentElement.style.setProperty("--sky-top",s.palette.skyTop),document.documentElement.style.setProperty("--sky-bottom",s.palette.skyBottom),document.documentElement.style.setProperty("--accent",s.palette.accent)}function qd(s){mx.textContent=`${s.actTitle} · CHAPTER ${s.roman}`,gx.textContent=s.title,vx.textContent=s.storyOpening,Sh.classList.remove("hidden"),window.clearTimeout(Rh),Rh=window.setTimeout(()=>{Sh.classList.add("hidden")},4200)}function Hx(s){yx.textContent=s,bh.classList.remove("hidden"),window.clearTimeout(Ch),Ch=window.setTimeout(()=>{bh.classList.add("hidden")},4500)}function Kd(s){const e=io[s];px.innerHTML=e.svg,lx.dataset.weather=s,document.documentElement.style.setProperty("--weather-veil",e.veil),sl.querySelectorAll(".weather-chip").forEach(t=>{t.classList.toggle("active",t.dataset.weather===s)})}function jd(s){const{level:e}=s;zx(e);const t=[];e.tide&&t.push(s.tideHigh?"🌊 涨潮":"🏖 退潮"),e.mirrorMode&&t.push("🪞 镜像共鸣"),Ii.textContent=t.length>0?`${t.join(" · ")} ｜ ${e.hint}`:e.hint,Cx.textContent=`${e.actTitle} · CHAPTER ${e.roman}`,Ix.textContent=e.title,Px.textContent=e.storyOpening;const n=!!(s.agents.light&&s.agents.heavy);wx.classList.toggle("hidden",!n),Vd.classList.toggle("active",s.activeAgent==="light"),Gd.classList.toggle("active",s.activeAgent==="heavy");const i=s.activeAgent==="light";_x.textContent=i?"曦 · 路线":"磐 · 路线",xx.style.background=i?"#b8f8ff":"#ffd98a",Mx.style.display=i?"inline-flex":"none",e.id!==Ri&&(Ri=e.id,Nl.classList.contains("hidden")&&qd(e))}function Vx(){sl.innerHTML="",Object.keys(io).forEach(s=>{const e=io[s],t=document.createElement("button");t.className="weather-chip",t.dataset.weather=s,t.innerHTML=`<span class="weather-chip-icon">${e.icon}</span><span>${e.label}</span>`,t.addEventListener("click",()=>{ht.setWeather(s)}),sl.appendChild(t)})}function $d(s){var t;const e=((t=Nt[s])==null?void 0:t.actIndex)??1;Array.from(il.children).forEach((n,i)=>{n.classList.toggle("active",i===s)}),Array.from(nl.children).forEach((n,i)=>{n.classList.toggle("active",i+1===e)})}function Zd(){Tx.textContent=`✦ ${vs.size} / ${Nt.length} · ★ ${ys.size} / ${Nt.length}`,nl.innerHTML="",_u.forEach(s=>{const e=document.createElement("button");e.className="act-tab",e.textContent=`第${s.short}幕`,e.addEventListener("click",()=>{const t=ii.children[s.firstIdx];t==null||t.scrollIntoView({behavior:"smooth",inline:"center",block:"nearest"})}),nl.appendChild(e)}),ii.innerHTML="",il.innerHTML="",Nt.forEach((s,e)=>{const t=document.createElement("div");t.className="poster-card"+(e===Jt?" current":""),t.style.background=`linear-gradient(180deg, ${s.palette.skyTop} 0%, ${s.palette.skyBottom} 100%)`;const n=io[s.defaultWeather],i=ys.has(s.id);t.innerHTML=`
      <div class="poster-top">
        <span class="poster-roman">${s.roman}</span>
        <div class="poster-badges">
          <span class="poster-pill">${n.icon} ${n.label}</span>
          ${i?'<span class="poster-star" title="记忆星符已收集">★</span>':""}
          ${vs.has(s.id)?'<span class="poster-star" title="已通关">✦</span>':""}
        </div>
      </div>
      <div class="poster-art">${rx[s.id]??""}</div>
      <div class="poster-info">
        <div class="poster-act">${s.actTitle}</div>
        <div class="poster-title">${s.title}</div>
        <div class="poster-sub">${s.storyOpening}</div>
      </div>
      <button class="btn-primary">${e===Jt?"继续游玩":"进入此章"}</button>
    `,t.querySelector("button").addEventListener("click",()=>{ai.unlock(),Jt=e,zd(e),ht.setSplashMode(!1),Ii.classList.remove("faded"),Ri="",ht.loadLevel(s),Nl.classList.add("hidden"),tr.classList.add("hidden"),yn.classList.add("hidden"),fo.classList.add("hidden")}),ii.appendChild(t);const r=document.createElement("button");r.className="gallery-dot",r.addEventListener("click",()=>{t.scrollIntoView({behavior:"smooth",inline:"center",block:"nearest"})}),il.appendChild(r)}),$d(Jt),requestAnimationFrame(()=>{const s=ii.children[Jt];s==null||s.scrollIntoView({behavior:"auto",inline:"center",block:"nearest"})})}function Gx(){Ax.textContent=`✦ 已点亮 ${vs.size} / ${Nt.length} · ★ 星符 ${ys.size} / ${Nt.length}`,ra.innerHTML="";let s=0;for(const e of Nt){if(e.actIndex!==s){s=e.actIndex;const r=document.createElement("div");r.className="journal-act",r.textContent=e.actTitle,ra.appendChild(r)}const t=vs.has(e.id),n=ys.has(e.id),i=document.createElement("div");i.className="journal-entry",i.innerHTML=`
      <div class="journal-entry-head">
        <span>${e.roman} · ${e.title}</span>
        <span>${n?"★ ":""}${t?"✦":"·"}</span>
      </div>
      <div class="journal-entry-body">${e.storyOpening}${t?" "+e.storyClosing:""}</div>
      ${n&&e.memoryStar?`<div class="journal-poem">「${e.memoryStar.poem}」</div>`:""}
    `,ra.appendChild(i)}}ii.addEventListener("scroll",()=>{const s=ii.scrollLeft+ii.clientWidth/2;let e=0,t=1/0;Array.from(ii.children).forEach((n,i)=>{const r=n,o=Math.abs(r.offsetLeft+r.offsetWidth/2-s);o<t&&(t=o,e=i)}),$d(e)});Vx();const ht=new m_(Yd,ai,Nt[Jt],{onStateChange:s=>{jd(s)},onWeatherChange:s=>{Kd(s)},onStarCollected:(s,e)=>{ys.add(s.id),wh(Od,ys),Hx(e)},onFirstInteract:()=>{Ii.classList.add("faded")},onChapterComplete:s=>{vs.add(s.id),wh(Fd,vs),Fx.textContent=`${s.actTitle} · CHAPTER ${s.roman}`,Ox.textContent=s.title;const e=Jt>=Nt.length-1;Bx.textContent=s.storyClosing,Xd.textContent=e?"重返序章":"前往下一章",fo.classList.remove("hidden")}});Wd.addEventListener("click",()=>{ai.unlock(),ai.playIllusionAlign(),ht.setSplashMode(!1),Nl.classList.add("hidden"),qd(ht.state.level)});Sx.addEventListener("click",()=>{ai.unlock(),Zd(),tr.classList.remove("hidden")});hx.addEventListener("click",()=>{ai.unlock(),yn.classList.remove("hidden")});dx.addEventListener("click",()=>ht.rotateWorld(-1));ux.addEventListener("click",()=>ht.rotateWorld(1));fx.addEventListener("click",()=>ht.cycleWeather());Rx.addEventListener("click",()=>yn.classList.add("hidden"));Lx.addEventListener("click",()=>yn.classList.add("hidden"));Dx.addEventListener("click",()=>{Ii.classList.remove("faded"),Ri="",ht.resetLevel(),yn.classList.add("hidden")});Nx.addEventListener("click",()=>{yn.classList.add("hidden"),Zd(),tr.classList.remove("hidden")});Ux.addEventListener("click",()=>{yn.classList.add("hidden"),Gx(),rs.classList.remove("hidden")});bx.addEventListener("click",()=>tr.classList.add("hidden"));Ex.addEventListener("click",()=>rs.classList.add("hidden"));yn.addEventListener("click",s=>{s.target===yn&&yn.classList.add("hidden")});rs.addEventListener("click",s=>{s.target===rs&&rs.classList.add("hidden")});Th.addEventListener("click",()=>{const s=!ht.isAutoWeather();ht.setAutoWeather(s),Th.classList.toggle("on",s)});Eh.addEventListener("click",()=>{ai.unlock();const s=ai.toggleMute();Eh.classList.toggle("on",!s)});Ah.addEventListener("click",()=>{const s=!ht.isHapticsEnabled();ht.setHapticsEnabled(s),Ah.classList.toggle("on",s)});rl.addEventListener("click",()=>{ht.setZoomPreset("large"),rl.classList.add("active"),ol.classList.remove("active")});ol.addEventListener("click",()=>{ht.setZoomPreset("standard"),ol.classList.add("active"),rl.classList.remove("active")});al.addEventListener("click",()=>{const s=ht.toggleDebug();al.classList.toggle("on",s),Hd.classList.toggle("hidden",!s)});Vd.addEventListener("click",()=>ht.switchAgent("light"));Gd.addEventListener("click",()=>ht.switchAgent("heavy"));kx.addEventListener("click",()=>{fo.classList.add("hidden"),Ii.classList.remove("faded"),Ri="",ht.resetLevel()});Xd.addEventListener("click",()=>{fo.classList.add("hidden"),Ii.classList.remove("faded"),Jt=(Jt+1)%Nt.length,zd(Jt),Ri="",ht.loadLevel(Nt[Jt])});window.addEventListener("keydown",s=>{if(s.key==="Tab"||s.key===" ")ht.state.agents.light&&ht.state.agents.heavy&&(s.preventDefault(),ht.switchAgent());else if(s.key==="q"||s.key==="Q"||s.key==="ArrowLeft")ht.rotateWorld(-1);else if(s.key==="e"||s.key==="E"||s.key==="ArrowRight")ht.rotateWorld(1);else if(s.key==="r"||s.key==="R")Ii.classList.remove("faded"),Ri="",ht.resetLevel();else if(s.key==="d"||s.key==="D"){const e=ht.toggleDebug();al.classList.toggle("on",e),Hd.classList.toggle("hidden",!e)}else s.key==="Escape"&&(yn.classList.add("hidden"),tr.classList.add("hidden"),rs.classList.add("hidden"))});Kd(ht.getWeather());J_().then(()=>{Q_()&&(Yd.loadLevel(ht.state),jd(ht.state))});
