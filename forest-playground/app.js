'use strict';
const $=q=>document.querySelector(q);
const pic=name=>name==='cube'?'<i class="pic cube"></i>':'<i class="pic" style="background-image:var(--'+name+')"></i>';
const glyph=name=>'<svg aria-hidden="true"><use href="#'+name+'"/></svg>';
const day=()=>{const d=new Date();return d.getFullYear()*10000+(d.getMonth()+1)*100+d.getDate();};
const key='forest.play.v2';
const bundled=location.protocol==='file:' || location.hostname==='appassets.androidplatform.net';
let offlineStatus=bundled?'内置图片和语音，可离线玩':'正在准备离线内容…';
const board=$('#board'),modal=$('dialog');
const stickers=['mole','rabbit','squirrel','carrot','apple','ladybug','acorn','mushroom','daisy','puzzle','car','plane','ocean','castle','space'];
const limits=[0,5,10,15,20,30];
const saved={rounds:{},wins:{},paintings:{},study:han.empty(),today:day(),used:0,limit:0,voice:true,effects:true,voiceVolume:100,effectsVolume:75,stars:0};
let writable=true;
function loadProgress(){
  const data=JSON.parse(localStorage.getItem(key)||'null');
  if(!data){
    const v1=JSON.parse(localStorage.getItem('forest.play.v1')||'null');
    if(Number.isSafeInteger(v1?.stars)&&v1.stars>=0)saved.stars=v1.stars;
    saved.voice=saved.effects=!v1?.muted;
    return;
  }
  for(const k of ['today','used','stars']) if(Number.isFinite(data[k])&&data[k]>=0)saved[k]=data[k];
  for(const k of ['voice','effects'])if(typeof data[k]==='boolean')saved[k]=data[k];
  for(const k of ['voiceVolume','effectsVolume']){
    if(Number.isInteger(data[k]) && data[k]>=0 && data[k]<=100)saved[k]=data[k];
  }
  for(const level of painter.game.levels){
    const fills=data.paintings?.[level];
    if(painter.valid(level,fills)&&painter.count(fills))saved.paintings[level]=fills;
  }
  if(limits.includes(data.limit))saved.limit=data.limit;
  saved.study=han.restore(data.study);
  for(const g of gameList){
    const w=data.wins?.[g.id],r=data.rounds?.[g.id];
    if(Array.isArray(w?.cleared)&&Number.isSafeInteger(w.times)){
      saved.wins[g.id]={cleared:w.cleared.filter(x=>typeof x==='string'),times:w.times,lastMs:Number(w.lastMs)||0,lastFlips:Number(w.lastFlips)||0};
    }
    if(!r || r.id!==g.id || !g.levels.includes(r.level) || (g.themes && !g.themes.includes(r.theme)))continue;
    if(!Number.isInteger(r.goal)||!Number.isInteger(r.score)||r.goal>36||r.score<0||(g.id==='paint'?r.score>r.goal:r.score>=r.goal))continue;
    try{
      if(r.id==='paint'&&!painter.restore(r))continue;
      if(r.id==='pairs'&&r.deck.length!==2*r.goal)continue;
      if(r.id==='maze'&&!route(r).length)continue;
      if(r.id==='puzzle'&&(r.image!==r.theme || r.left.length+r.score!==r.goal))continue;
      if(r.id==='sort'&&!r.items.some(i=>i.to>=0))continue;
      if(!prompts[cueFor(r)] || !boards[g.id](r))continue;
      saved.rounds[g.id]=r;
    }catch{/* 单局数据损坏时，其他游戏仍可续玩 */}
  }
}
function persist(){
  try{localStorage.setItem(key,JSON.stringify(saved));writable=true;}
  catch{writable=false;}
}
try{loadProgress();persist();}catch{writable=false;}
function limited(){
  if(saved.today<day()){saved.today=day();saved.used=0;}
  return saved.limit>0&&saved.used>=saved.limit*60000;
}

let game,state,active=false,last=0,stored=0,cancelModal;
const input=connectInput(board,dispatch,()=>active?state:null);
const time=ms=>Math.floor(ms/60000)+'分'+Math.floor(ms%60000/1000)+'秒';
const subtitle=()=>prompts[cueFor(state)];
const speak=()=>state.id==='han'?hanView.speak():narrate(cueFor(state));
const reward=(g,level)=>g.levels.indexOf(level)>=Math.ceil(g.levels.length/2)?2:1;

function album(){
  sound();
  const n=Math.min(stickers.length,saved.stars);
  show('我的贴纸','<p>已收集 '+n+' / '+stickers.length+' 张</p><div class="album">'+
    stickers.map((v,i)=>'<span class="'+(i<n?'':'locked')+'">'+pic(v)+'</span>').join('')+'</div>');
}
function show(title,body,cancel=()=>modal.close()) {
  cancelModal=cancel;
  modal.innerHTML='<button class="close" aria-label="关闭">'+glyph('close')+'</button><h2 id="heading">'+title+'</h2>'+body;
  $('.close').onclick=cancel;
  if (!modal.open) modal.showModal();
  modal.scrollTop=0;
}
modal.oncancel=e=>{e.preventDefault();cancelModal();};
function lobby() {
  active=false;
  hush();
  hanView.cleanup();
  modal.close();
  input.cancel();
  board.replaceChildren();
  $('#lobby').hidden=false; $('#play').hidden=true;
  $('#play').removeAttribute('data-world');
  $('#balance').innerHTML=pic('star')+saved.stars;
  $('nav').innerHTML=gameList.map(g=>'<button class="entry" data-id="'+g.id+'" style="--accent:'+g.color+'">'+
    pic(g.cover)+(saved.rounds[g.id]?'<small>继续</small>':'')+
    '<b>'+g.title+'<span>'+glyph('go')+'</span></b></button>').join('');
  document.querySelectorAll('.entry').forEach((b,i)=>b.onclick=()=>choose(gameList[i]));
  hanView.entry();
  game=null;state=null;
}
function levelIcon(g,i){
  const items={
    sort:['sort','cube','mushroom','animals-0','fruits-0','sort'],
    mole:['mole','rabbit'],
    math:['apple','carrot','cube','squirrel','fruits-1','fruits-5','acorn','star']
  };
  if(g.id==='maze')return i===1?glyph('key'):i===0?glyph('treasure'):pic('star');
  return items[g.id]?pic(items[g.id][i]):'';
}
function choose(g) {
  if (limited()) return rest();
  const slot=saved.rounds[g.id];
  sound();
  narrate('name-game-'+g.id);
  if(g.themes)prepareSpeech(g.themes.map(image=>'name-theme-'+image));
  if(g.id==='paint')return openBook(g);
  let image=slot?.theme||g.themes?.[0]||'';
  show(g.title,(slot?'<button id="resume" class="primary">继续上次 '+slot.score+' / '+slot.goal+glyph('go')+'</button>':'')+
    (g.themes?'<div class="themes">'+g.themes.map((src,i)=>'<button aria-label="'+titles[src]+'" aria-pressed="'+(image===src)+'">'+pic(faceSets.includes(src)?src+'-0':src)+'<b>'+titles[src]+'</b></button>').join('')+'</div>':'')+
    '<p>'+(slot?'重新开始将替换上次进度':'选一关，开始玩')+'</p><div class="levels level-'+g.id+'">'+
    g.levels.map((n,i)=>'<button data-level="'+n+'">'+levelIcon(g,i)+(g.names?.[i]||n+(g.unit||''))+'</button>').join('')+'</div>',()=>{hush();modal.close();});
  function markCleared(){
    modal.querySelectorAll('[data-level]').forEach((b,i)=>{
      const id=(image||g.id)+'-'+g.levels[i];
      b.classList.toggle('cleared',!!saved.wins[g.id]?.cleared.includes(id));
    });
  }
  markCleared();
  if (slot) $('#resume').onclick=()=>start(g,slot);
  modal.querySelectorAll('.themes button').forEach((b,i)=>b.onclick=()=>{
    image=g.themes[i];markCleared();sound('turn');
    narrate('name-theme-'+image);
    modal.querySelectorAll('.themes button').forEach(el=>el.setAttribute('aria-pressed',String(el===b)));
  });
  modal.querySelectorAll('[data-level]').forEach((b,i)=>b.onclick=()=>{
    const label=levelNameCue(g.id,g.levels[i]);
    const launch=()=>start(g,begin(g,g.levels[i],image),slot?null:label);
    if (!slot) return launch();
    if(label)narrate(label);
    else hush();
    show('重新开始？','<p>这会替换上次这局的进度。</p><button class="primary" id="fresh">重新开始</button><button id="keep">继续上次</button>',()=>choose(g));
    $('#fresh').onclick=launch;
    $('#keep').onclick=()=>start(g,slot);
  });
}

// 每张画单独保留颜色。切换画纸和调色时暂停计时，返回后继续。
function openBook(g,cancel=lobby){
  const lastPainting=saved.rounds.paint;
  const resume=lastPainting?'<button class="primary" id="resume">继续画 · '+painter.pages[lastPainting.level].title+glyph('go')+'</button>':'';
  const cards=g.levels.map(level=>{
    const page=painter.pages[level],fills=saved.paintings[level];
    const badge=fills?'<small>'+(saved.wins.paint?.cleared.includes('paint-'+level)?'★':'画过')+'</small>':'';
    return '<button data-level="'+level+'">'+page.svg(fills)+'<b>'+page.title+'</b>'+badge+'</button>';
  }).join('');
  show('小画家',resume+'<div class="sketchbook">'+cards+'</div>',cancel);
  if(lastPainting)$('#resume').onclick=()=>start(g,lastPainting);
  for(const btn of modal.querySelectorAll('[data-level]'))btn.onclick=()=>{
    const level=btn.dataset.level;
    const label=levelNameCue(g.id,level);
    if(level===lastPainting?.level)return start(g,lastPainting,label);
    const next=begin(g,level);
    if(saved.paintings[level]){
      next.fills=saved.paintings[level].slice();
      next.score=painter.count(next.fills);
    }
    if(lastPainting?.ink)next.ink=lastPainting.ink;
    start(g,next,label);
  };
}
function studioDialog(open){
  if(!tick())return;
  active=false;hush();persist();
  const resume=()=>{modal.close();last=stored=performance.now();active=true;};
  open(resume);
}
$('#gallery').onclick=()=>studioDialog(resume=>openBook(game,resume));
function customize(){
  studioDialog(resume=>{
    show('调个喜欢的颜色',painter.mixHTML(),resume);
    painter.setMixer(modal,state.ink,ink=>{resume();dispatch({ink});});
  });
}
function clearPaper(){
  const resume=()=>start(game,state);
  show('清空这张画？','<p>清空后可以点撤销找回来。</p><button class="primary" id="keep">继续画</button><button id="clear">清空画纸</button>',resume);
  $('#keep').onclick=resume;
  $('#clear').onclick=()=>{resume();dispatch({action:'clear'});};
}
function paintMove(outcome,move){
  if(outcome==='painted'){
    if(state.score)saved.paintings[state.level]=state.fills.slice();
    else delete saved.paintings[state.level];
  }
  painter.refresh(board,state);
  const target=board.querySelector('[data-area="'+move.area+'"]');
  if(target&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
    target.animate?.([{opacity:.48},{opacity:1}],{duration:180});
  }
  sound(outcome==='brush'?'turn':'tap');
  persist();
}
board.addEventListener('click',e=>{
  if(!active||state.id!=='paint')return;
  const el=e.target.closest('[data-area],button');
  if(!el)return;
  if(el.hasAttribute('data-area'))return dispatch({area:Number(el.dataset.area)});
  if(el.dataset.ink)return dispatch({ink:el.dataset.ink});
  switch(el.id){
    case 'mix': return customize();
    case 'eraser': return dispatch({ink:null});
    case 'undo': case 'redo': return dispatch({action:el.id});
    case 'done': if(state.score&&tick())finish();break;
  }
});
board.addEventListener('keydown',e=>{
  if(active&&state.id==='paint'&&e.target.matches('[data-area]')&&['Enter',' '].includes(e.key)){
    e.preventDefault();
    dispatch({area:Number(e.target.dataset.area)});
  }
});

function start(g,round,label=null) {
  if (limited()) return rest();
  game=g;
  state=round;
  if(g.id==='han')saved.study.rounds[state.mode]=state;
  else saved.rounds[g.id]=state;
  $('#lobby').hidden=true; $('#play').hidden=false;
  $('#play').dataset.world=g.id==='maze'?state.theme:'';
  $('#voice').innerHTML=glyph(volumeOf('voice')?'speaker':'silent');
  persist();
  modal.close();
  render();
  last=stored=performance.now();
  active=true;
  if(label)narrate(label,volumeOf('voice'),cueFor(round));
  else speak();
}

function render() {
  input.cancel();
  board.className=game.id+'-board';
  board.innerHTML=game.id==='han'?hanView.html(state):boards[game.id](state);
  const painting=state.id==='paint';
  $('.progress').hidden=painting;
  $('#gallery').hidden=!painting;
  if(painting)painter.refresh(board,state);
  $('progress').max=state.goal;
  $('progress').value=state.score;
  $('.progress b').textContent=state.score+' / '+state.goal;
  $('#task').textContent=game.id==='han'?hanView.title(state):subtitle();
  if(game.id==='han')hanView.afterRender();
  else hanView.cleanup();
}

function tick() {
  if (!active) return false;
  const now=performance.now();
  const dt=Math.max(0,now-last);
  last=now;
  limited();
  state.elapsed+=dt;
  saved.used+=dt;
  if (limited()) {rest();return false;}
  if (state.delay>0) {
    state.delay=Math.max(0,state.delay-dt);
    if (!state.delay) {game.timeout(state);render();persist();}
  }
  if (now-stored>3000) {persist(); stored=now;}
  return true;
}
setInterval(tick,120);
function dispatch(move){
  if(!tick())return;
  if(state.id==='han')return hanView.move(move);
  const oldCue=cueFor(state);
  const outcome=game.move(state,move);
  if(!outcome)return;
  if(state.id==='paint')return paintMove(outcome,move);
  const node=board.querySelector('[data-to="'+move.to+'"]')||board.querySelector('.player');
  if(outcome==='retry'){
    sound('oops');
    if(node)node.animate?.([{translate:'-4px'},{translate:'4px'},{translate:'0px'}],{duration:260});
    if(state.id==='maze'){ $('#task').textContent='有障碍，换条路吧';return;}
    $('#task').textContent='再试一次吧！';
    encourageRetry();
    if(state.id==='math')hint(false);
    else input.cancel();
    return;
  }
  if(outcome==='point'){
    if(node)celebrate(node);
    state.score++;
    if(state.score===state.goal)return finish();
    sound('hit');
  }else if(outcome!=='locked')sound('turn');
  render();
  if(outcome==='locked'){sound('oops');speak();}
  if(state.id==='pairs')board.querySelector('[data-to="'+move.to+'"]')?.classList.add('flipping');
  if(outcome==='point'){
    $('.progress').animate?.([{transform:'scale(1.08)'},{transform:'scale(1)'}],{duration:260});
    if(state.id==='puzzle')board.querySelector('[data-to="'+move.to+'"] i')?.classList.add('snapped');
    if(state.id==='math'){
      board.firstElementChild.classList.add('new-task');
      if(oldCue!==cueFor(state))speak();
      else if(activeCue==='retry'||activeCue==='tip')hush();
    }
    if(state.id==='maze')speak();
  }
  persist();
}
function finish() {
  active=false;
  input.cancel();
  hanView.cleanup();
  if(game.id==='puzzle')render();
  const stats=saved.wins[game.id]||{times:0,cleared:[]};
  stats.times++;
  const stage=(state.theme||game.id)+'-'+state.level;
  const first=!stats.cleared.includes(stage);
  if (first) stats.cleared.push(stage);
  stats.lastMs=state.elapsed;
  if (game.id==='pairs') stats.lastFlips=state.flips;
  saved.wins[game.id]=stats;
  const earned=game.id==='paint'?Number(first):reward(game,state.level);
  saved.stars+=earned;
  sound('win');
  delete saved.rounds[game.id];
  persist();
  if(game.id==='paint'){
    const message=writable?'已放进画册'+(earned?' · 获得 1 颗星星':''):'仅本次游戏可见';
    show('画好啦！','<div class="prize masterpiece">'+painter.pages[state.level].svg(state.fills)+pic('star')+'</div><p>'+message+'</p>'+
      '<button class="primary" id="next">再画一张</button><button id="home">回到乐园</button>',lobby);
    $('#next').onclick=()=>openBook(game);
    $('#home').onclick=lobby;
    narrate('win');
    return;
  }
  const note=game.id==='pairs'?'翻了 '+state.flips+' 张 · '+time(state.elapsed):'收获了 '+earned+' 颗星星';
  const next=game.levels[game.levels.indexOf(state.level)+1];
  show('太棒啦！','<div class="prize '+(game.id==='puzzle'?'masterpiece':'')+'">'+pic(state.image||'cheer')+pic('star')+'</div><p>'+note+'</p>'+
    '<button class="primary" id="next">'+(next?'下一关':'再玩一次')+'</button><button id="home">回到乐园</button>',lobby);
  $('#next').onclick=()=>start(game,begin(game,next||state.level,state.theme));
  $('#home').onclick=lobby;
  narrate('win');
}
function pause() {
  if (!tick()) return;
  active=false;
  input.cancel();
  hanView.cleanup();
  persist();
  hush();
  if(game.id==='han')return hanView.pauseMenu();
  show('休息一下','<button id="again" class="primary">继续玩</button><button id="restart">重新开始</button><button id="home">回到乐园</button>',lobby);
  $('#again').onclick=()=>start(game,state);
  if(game.id==='paint')$('#restart').textContent='清空画纸';
  $('#restart').onclick=()=>{
    if(game.id==='paint')return clearPaper();
    if(game.id==='maze') start(game,{...state,at:0,score:0,elapsed:0,trail:[0]});
    else start(game,begin(game,state.level,state.theme));
  };
  $('#home').onclick=lobby;
}
function rest() {
  active=false;
  input.cancel();
  persist();
  hush();
  narrate('rest');
  show('今天玩到这里吧',pic('rabbit')+'<p>休息一下，进度会保留。</p><button class="primary" id="home">回到乐园</button>',lobby);
  $('#home').onclick=lobby;
}
function hint(announce=true) {
  if (!active) return;
  if(state.id==='han')return hanView.move('hint');
  const s=state, mark=i=>board.querySelector('[data-to="'+i+'"]')?.classList.add('glow');
  for (const el of board.querySelectorAll('.glow')) el.classList.remove('glow');
  if (s.id==='puzzle'||s.id==='sort') {
    const from=s.filter?s.items.find(v=>v.to===0).id:Number(board.querySelector('.selected')?.dataset.from??tray(s)[0]);
    input.select(from);
    mark(s.id==='puzzle'?from:s.items.find(i=>i.id===from).to);
  }
  if(s.id==='paint')painter.suggest(board,s);
  if (s.id==='pairs') {
    const face=s.deck[s.open[0]??s.deck.findIndex((_,i)=>!s.matched.includes(i))];
    s.deck.forEach((v,i)=>{if (v===face) mark(i);});
  }
  if (s.id==='maze') route(s).slice(1,4).forEach(i=>board.querySelector('[data-cell="'+i+'"]').classList.add('glow'));
  if(s.id==='math') {
    explainMath(s,board);
    mark(s.questions[s.score].answer);
  }
  if(s.id==='mole')mark(s.up[0]);
  if(announce)narrate('tip');
}
function parent() {
  const n=12+random(8),m=6+random(4);
  show('请家长操作','<form><label>'+n+' × '+m+' = <input required inputmode="numeric" maxlength="3" aria-label="答案"></label>'+
    '<button class="primary">查看进度</button></form>');
  $('form').onsubmit=e=>{
    e.preventDefault();
    if (Number($('input').value)!==n*m) { $('input').value='';$('input').placeholder='再试试'; return; }
    settings();
  };
}
function volumeRow(channel,title) {
  const value=saved[channel+'Volume'];
  return '<div class="volume-row"><label><input id="'+channel+'-on" type="checkbox" '+(saved[channel]?'checked':'')+'>'+title+'</label>'+
    '<output for="'+channel+'-volume">'+value+'%</output>'+
    '<input type="range" min="0" max="100" step="1" value="'+value+'" aria-label="'+title+'音量" id="'+channel+'-volume">'+
    '<button class="audition" id="try-'+channel+'" aria-label="试听'+title+'">'+glyph('speaker')+'试听</button></div>';
}
function settings() {
  limited();
  const stats=gameList.map(g=>{
    const w=saved.wins[g.id],r=saved.rounds[g.id];
    const detail=g.id==='paint'?'画册 '+Object.keys(saved.paintings).length+' 幅':
      r?'续玩 '+r.score+'/'+r.goal:w?.lastFlips?w.lastFlips+' 张 · '+time(w.lastMs):w?'已过 '+w.cleared.length+' 关':'';
    return '<div>'+pic(g.cover)+g.title+'<small>'+detail+'</small><b>'+(w?.times||0)+' 次</b></div>';
  }).join('');
  const options=limits.map(t=>'<option value="'+t+'" '+(saved.limit===t?'selected':'')+'>'+(t?t+' 分钟':'不限时')+'</option>').join('');
  show('家长空间','<div class="family"><section><label>每天可玩 <select aria-label="每天可玩">'+options+'</select></label>'+
    volumeRow('voice','普通话引导')+volumeRow('effects','点击音效')+
    '<button class="primary" id="save">保存设置</button></section>'+
    '<section><p>今天已玩 '+time(saved.used)+'</p><div class="stats">'+stats+'</div>'+hanView.report()+'</section></div>'+
    '<p id="offline">'+offlineStatus+'</p><p>'+(writable?'只记录本机的游戏进度、作品和时长':'当前浏览器无法保存进度')+'</p>',
    ()=>{hush();modal.close();});
  const channels=['voice','effects'];
  for(const channel of channels){
    const on=$('#'+channel+'-on'),range=$('#'+channel+'-volume'),button=$('#try-'+channel);
    const update=()=>{
      range.parentNode.querySelector('output').textContent=range.value+'%';
      button.disabled=!on.checked||!range.valueAsNumber;
      range.disabled=!on.checked;
    };
    const preview=()=>{
      hush();
      if(button.disabled)return;
      const level=range.valueAsNumber/100;
      if(channel==='voice')narrate('win',level);
      else sound('tap',level);
    };
    on.onchange=()=>{hush();update();};
    range.oninput=()=>{hush();update();};
    range.onchange=button.onclick=preview;
    update();
  }
  $('#save').onclick=()=>{
    saved.limit=Number($('select').value);
    for(const channel of channels){
      saved[channel]=$('#'+channel+'-on').checked;
      saved[channel+'Volume']=$('#'+channel+'-volume').valueAsNumber;
    }
    persist();lobby();sound();
  };
}

// 棋盘操作已有独立反馈，导航按钮只播放一次轻点声。
document.addEventListener('click',e=>{
  if(e.target.closest('#pause,#gallery,#parent,#hint,#again,#restart,#next,#home,#mix,#resume,[data-level],dialog .close'))sound();
},true);
$('#balance').onclick=album;
$('#pause').onclick=pause;
$('#hint').onclick=()=>hint();
$('#voice').onclick=()=>{
  if(volumeOf('voice'))speak();
  else {hint(false);$('#task').textContent='已静音，跟着亮框试试';}
};
$('#parent').onclick=parent;
function background(){hush();if(active)pause();}
document.addEventListener('visibilitychange',()=>{if(document.hidden)background();});
window.addEventListener('pagehide',background);
window.forestPause=background;
window.forestBack=()=>{
  if(modal.open)cancelModal();
  else if(active)pause();
  else return false;
  return true;
};
document.addEventListener('keydown',e=>{
  if(!active)return;
  if(e.key==='Escape'){e.preventDefault();pause();}
  const i=['ArrowUp','ArrowRight','ArrowDown','ArrowLeft'].indexOf(e.key);
  if(i>=0){
    e.preventDefault();
    if(state.id==='han'&&['map','clue'].includes(state.phase))hanView.nudge(i);
    else input.step(i);
  }
});
hanArt.init();
lobby();

function offlineMessage(text){
  offlineStatus=text;
  if($('#offline'))$('#offline').textContent=text;
}
if(!bundled){
  const failed=()=>offlineMessage('离线内容未就绪，请联网重新打开');
  if(!('serviceWorker' in navigator))failed();
  else {
    navigator.serviceWorker.register('./sw.js').then(reg=>{
      if(reg.installing)reg.installing.addEventListener('statechange',e=>{
        if(e.target.state==='redundant'&&!reg.active)failed();
      });
      return navigator.serviceWorker.ready;
    }).then(()=>offlineMessage('图片和语音已缓存，可离线玩')).catch(failed);
  }
}
