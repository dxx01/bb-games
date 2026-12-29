'use strict';
const hanView=(()=>{
  const {entries:D,tasks,maps}=hanBook;
  const {img,badge,scene,obstacle,fog,critter,mushroom,stationIcon,zoneCover}=hanArt;
  const gameDef={id:'han'};
  const study=()=>saved.study;
  const playList=keys=>narrate(keys[0],volumeOf('voice'),keys.slice(1));
  const act=(action,label,body,cls='')=>'<button data-hact="'+action+'" aria-label="'+label+'" class="'+cls+'">'+body+'</button>';
  const go=()=>glyph('go');
  const markChar=(word,c)=>[...word].map(ch=>ch===c?'<mark>'+ch+'</mark>':ch).join('');

  let raf=0,target=null,pendingAction=null,hintTimer=0,lastFrame=0,lastPrint=null,lastSave=0,facingLeft=false,dragging=false;
  let suppressClick=false;

  function cleanup(){
    if(raf){cancelAnimationFrame(raf);raf=0;}
    if(hintTimer){clearTimeout(hintTimer);hintTimer=0;}
    target=null;pendingAction=null;dragging=false;
  }

  function speak(){
    const q=han.current(state),d=D[q.c];
    playList(han.steps(state));
    prepareSpeech([d.voice,...d.wordVoices,'hz-yes','hz-miss','hz-clue','retry','tip',
      ...(q.kind==='water'?['hz-pour','hz-root']:q.kind==='join'?['hz-better','hz-draw']:[])]);
  }

  const pressed=b=>b?'true':'false';

  function entry(){
    const button=document.createElement('button');
    button.className='entry';button.dataset.id='han';button.style.setProperty('--accent','#019980');
    button.innerHTML=pic('han')+(study().rounds.hunt?'<small>继续</small>':'')+
      '<b>汉字乐园<span>'+go()+'</span></b>';
    button.onclick=()=>{if(limited())return rest();sound();hub();};
    $('nav').append(button);
  }

  function hub(read=true){
    cleanup();
    const p=study(),open=p.rounds.hunt,rec=han.recommend(p);
    const firstLabel=open?'继续大冒险 · '+maps[open.level].name+' '+open.score+' / '+open.goal:
      '开始汉字大冒险 · '+maps[rec].name;
    const zoneCards=maps.map((m,i)=>{
      const lock=i>han.unlocked(p);
      const cleared=p.cleared.includes('hunt-'+i);
      const charsHTML=m.chars.map(c=>'<i class="'+(p.records[c]?.card?'got':'')+'">'+c+'</i>').join('');
      return '<button data-zone="'+i+'" class="h-zone '+(cleared?'cleared':'')+'" '+(lock?'disabled':'')+'>'+
        zoneCover(i)+'<div class="h-zone-info"><b>'+(cleared?'★ ':'')+m.name+'</b>'+
        '<small>'+(lock?'先过上一张图':m.desc)+'</small>'+
        '<span class="h-zone-chars">'+charsHTML+'</span></div></button>';
    }).join('');
    show('汉字乐园','<div class="h-hub"><div class="h-age">'+['4–5 岁','6–7 岁','8 岁'].map((name,i)=>
      '<button data-band="'+i+'" aria-pressed="'+pressed(i===p.band)+'">'+name+'</button>').join('')+'</div>'+
      '<button id="h-first">'+badge('hero')+'<span>'+firstLabel+'</span>'+go()+'</button>'+
      '<div class="h-zones">'+zoneCards+'</div>'+
      '<button id="h-cards">'+pic('star')+' 我的字卡 '+han.cards(p).length+' / '+han.all.length+'　 待巩固 '+han.due(p).length+'</button></div>',lobby);
    if(read)playList(['hz-park']);
    for(const b of modal.querySelectorAll('[data-band]'))b.onclick=()=>{
      p.band=+b.dataset.band;persist();sound();hub(false);
    };
    $('#h-first').onclick=()=>open?launch(open):launch(han.begin(p,rec));
    for(const b of modal.querySelectorAll('[data-zone]'))b.onclick=()=>{
      const level=+b.dataset.zone;
      const startNew=()=>launch(han.begin(p,level));
      if(!open||open.level===level)return open?.level===level?launch(open):startNew();
      show('切换地图？','<p>当前正在玩「'+maps[open.level].name+'」，切换会替换未完成的进度。字卡和星星都保留。</p>'+
        '<button id="fresh" class="primary">去「'+maps[level].name+'」</button><button id="keep">继续上次</button>',()=>hub(false));
      $('#fresh').onclick=startNew;$('#keep').onclick=()=>launch(open);
    };
    $('#h-cards').onclick=()=>collection();
  }

  function launch(s){cleanup();sound();start(gameDef,s);}

  function report(){
    const p=study(),seen=han.mastered(p),reviews=han.due(p);
    return '<details class="h-report"><summary>汉字乐园 · 认识 '+seen.length+' 字 · 待巩固 '+reviews.length+' 字</summary>'+
      '<p>已过 '+p.cleared.length+' / '+maps.length+' 张地图　★ '+p.stars+'　字卡 '+han.cards(p).length+'</p>'+
      '<p>连续独立答对两次计为认识。用过提示或答错的字会再次出现。</p>'+
      '<table><thead><tr><th>字</th><th>作答</th><th>正确</th><th>独立</th><th>最近</th></tr></thead><tbody>'+
      han.all.filter(c=>p.records[c]).map(c=>{
        const r=p.records[c],t=new Date(r.last);
        return '<tr><th>'+c+(r.review?' · 复习':r.known?' · 认识':'')+'</th><td>'+r.tries+'</td><td>'+r.correct+'</td><td>'+r.alone+'</td><td>'+(1+t.getMonth())+'/'+t.getDate()+'</td></tr>';
      }).join('')+'</tbody></table></details>';
  }

  function collection(){
    cleanup();hush();
    const p=study();
    show('我的字卡','<div class="h-album">'+han.all.map(c=>{
      const r=p.records[c];
      return '<button data-read="'+c+'" '+(r?.card||r?.review?'':'disabled')+'>'+(r?.card||r?.review?img(c)+c+(r.review?'<small>复习</small>':''):'？')+'</button>';
    }).join('')+'</div><p>在地图上寻宝收集字卡，点字卡听读音。</p>',()=>hub(false));
    for(const b of modal.querySelectorAll('[data-read]'))b.onclick=()=>{
      const d=D[b.dataset.read];
      const chips=d.words.map((w,j)=>'<button class="h-word-chip" data-widx="'+j+'">'+markChar(w,d.char)+glyph('speaker')+'</button>').join('');
      show('发现汉字','<div class="h-detail">'+img(d.char)+'<button id="h-char">'+d.char+'　'+d.pinyin+glyph('speaker')+'</button>'+
        '<div class="h-word-chips">'+chips+'</div><p>'+d.meaning+'</p>'+facts(d)+'</div>',collection);
      $('#h-char').onclick=()=>playList([d.voice]);
      for(const wb of modal.querySelectorAll('[data-widx]'))wb.onclick=()=>playList([d.wordVoices[+wb.dataset.widx]]);
      playList([d.voice,...d.wordVoices]);
    };
  }

  function pauseMenu(){
    cleanup();
    show('休息一下','<button id="again" class="primary">继续玩</button><button id="restart">重新开始</button>'+
      '<button id="h-return">汉字乐园</button><button id="home">回到乐园</button>',lobby);
    $('#again').onclick=()=>launch(state);
    $('#restart').onclick=()=>launch(han.begin(study(),state.level));
    $('#h-return').onclick=()=>hub();
    $('#home').onclick=lobby;
  }

  function won(){
    cleanup();
    active=false;input.cancel();saved.stars++;persist();sound('win');playList(['win']);
    const {level:l}=state,p=study(),next=(l+1)%maps.length;
    const isNextUnlocked=next<=han.unlocked(p);
    show('找到宝藏啦！','<div class="h-win">'+state.questions.map(q=>'<span>'+img(q.c)+q.c+'</span>').join('')+
      '</div><p>'+maps[l].name+' · 收获 1 颗星星</p>'+
      (isNextUnlocked?'<button class="primary" id="next">下一张 · '+maps[next].name+go()+'</button>':'')+
      '<button id="h-return">汉字乐园</button><button id="home">回到乐园</button>',lobby);
    if($('#next'))$('#next').onclick=()=>launch(han.begin(p,next));
    $('#h-return').onclick=()=>hub();$('#home').onclick=lobby;
  }

  function title(s){
    const q=han.current(s),d=D[q.c];
    if(s.phase==='learn')return '认识新字 · 「'+d.char+'」点词语多读几遍';
    if(s.phase==='card')return '收下字卡 · '+d.words.join(' · ');
    if(s.phase==='clue')return maps[s.level].name+' · 找「'+(q.help?q.c:'?')+'」字宝箱';
    if(s.phase==='map')return maps[s.level].name+' · '+(s.score===4?'终极宝箱':'滑动寻宝');
    if(s.phase==='root')return '树根吸水';
    if(s.phase==='match')return '拼好啦！找一找对应的图';
    if(s.phase==='ask'&&q.kind==='water')return '帮小恐龙找水，给小树浇水';
    return prompts[han.steps(s)[0]];
  }

  const chars=d=>'<small>'+d.pinyin+'</small><b>'+d.char+'</b>';
  const facts=d=>'<div class="h-facts">'+d.structure+(d.parts.length?'结构':'字')+' · '+d.strokes+' 画 · 部首 '+d.radical+
    (d.parts.length?'<br>部件　'+d.parts.join(' ＋ '):'')+'</div>';

  function card(s,d){
    const isLearn=s.phase==='learn';
    const letter=act('read',d.char,chars(d),'h-glyph');
    const chips=d.words.map((w,j)=>act('word'+j,w,markChar(w,d.char),'h-word-chip')).join('');
    const btn=isLearn?act('ready','去闯关','记住啦，去闯关'+go(),'primary'):
      act('next','下一步',(s.score+1===s.goal?'完成':'下一步')+go(),'primary');
    return '<div class="h-card'+(isLearn?' is-learn':'')+'"><div class="h-reveal">'+
      act('image',d.word,hanArt.associate(d.char),'h-artbtn')+letter+'</div>'+
      '<div class="h-story"><div class="h-word-chips">'+chips+'</div>'+
      '<b>'+d.meaning+'</b>'+facts(d)+btn+'</div></div>';
  }

  function routePath(spots){
    let d='M'+spots[0].x+' '+spots[0].y;
    for(let i=1;i<spots.length;i++){
      const a=spots[i-1],b=spots[i],mx=(a.x+b.x)/2,my=(a.y+b.y)/2+(i%2?-7:7);
      d+=' Q'+mx+' '+my+' '+b.x+' '+b.y;
    }
    return d;
  }

  function map(s){
    const mapDef=maps[s.level];
    const isClue=s.phase==='clue';
    const q=han.current(s);
    const obstacles=mapDef.obstacles.map(o=>
      '<i class="h-obs h-obs-'+o.kind+'" style="left:'+o.x+'%;top:'+o.y+'%;width:'+(o.r*2.4)+'%">'+obstacle(o.kind)+'</i>'
    ).join('');
    const critters=mapDef.critters.map((c,i)=>
      '<i class="h-critter h-cr-'+c.kind+'" data-critter="'+i+'" style="left:'+c.x+'%;top:'+c.y+'%">'+critter(c.kind)+'</i>'
    ).join('');

    let nodes='';
    if(isClue){
      nodes=(q.chests||[]).map(ch=>{
        const isDecoy=s.decoyOpened.includes(ch.c);
        const hintGlow=q.help&&ch.c===q.c?'glow':'';
        return '<button data-chest="'+ch.c+'" style="left:'+ch.x+'%;top:'+ch.y+'%" '+
          'class="h-clue-chest '+(isDecoy?'is-decoy ':'')+hintGlow+'" '+
          'aria-label="'+(isDecoy?'蘑菇箱':ch.c+'字宝箱')+'" '+(isDecoy?'disabled':'')+'>'+
          (isDecoy?mushroom():hanArt.chest)+'<b class="h-chest-tag">'+(isDecoy?'再找找':ch.c)+'</b></button>';
      }).join('');
    }else{
      nodes=mapDef.spots.map((spot,i)=>{
        const done=i<s.score,now=i===s.score,revealed=s.revealed.includes(i)||done;
        const style='left:'+spot.x+'%;top:'+spot.y+'%';
        if(done){
          return '<button data-hact="past'+i+'" style="'+style+'" class="h-found" aria-label="重听'+s.questions[i].c+'">'+
            s.questions[i].c+'</button>';
        }
        const cover='<span class="h-fog '+(revealed?'parted':'')+'">'+fog(spot.cover)+'</span>';
        if(now){
          return '<button data-hact="visit" style="'+style+'" class="h-here '+(revealed?'is-open':'')+'" aria-label="探索宝箱">'+
            stationIcon(q.kind)+cover+'</button>';
        }
        return '<i style="'+style+'" class="h-future '+(revealed?'is-open':'')+'" aria-hidden="true">'+
          stationIcon(s.questions[i].kind)+cover+'</i>';
      }).join('');
    }

    return '<div class="h-map area-'+s.level+(isClue?' is-clue':'')+'" role="application" aria-label="'+mapDef.name+'探索地图">'+
      '<svg class="h-route" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">'+
      (isClue?'':'<path d="'+routePath(mapDef.spots)+'"/>')+
      '<path class="h-hint-path" d="" hidden/></svg>'+
      obstacles+critters+'<div class="h-prints" aria-hidden="true"></div>'+nodes+
      '<i class="h-hero idle" style="left:'+s.hero.x+'%;top:'+s.hero.y+'%">'+badge('hero')+'</i></div>';
  }

  function showHintPath(mapEl){
    if(!mapEl||!state||!['map','clue'].includes(state.phase))return;
    const pathEl=mapEl.querySelector('.h-hint-path');
    if(!pathEl)return;
    const mapDef=maps[state.level];
    let goal;
    if(state.phase==='clue'){
      const q=han.current(state);
      goal=(q.chests||[]).find(c=>c.c===q.c);
    }else{
      goal=mapDef.spots[state.score];
      if(!state.revealed.includes(state.score)){
        state.revealed.push(state.score);
        mapEl.querySelector('.h-here .h-fog')?.classList.add('parted');
        mapEl.querySelector('.h-here')?.classList.add('is-open');
      }
    }
    if(!goal)return;
    const x1=state.hero.x,y1=state.hero.y,x2=goal.x,y2=goal.y;
    const mx=(x1+x2)/2,my=(y1+y2)/2-10;
    pathEl.setAttribute('d','M'+x1+' '+y1+' Q'+mx+' '+my+' '+x2+' '+y2);
    pathEl.removeAttribute('hidden');
    mapEl.querySelector(state.phase==='clue'?'[data-chest="'+goal.c+'"]':'.h-here')?.classList.add('glow');
    if(hintTimer)clearTimeout(hintTimer);
    hintTimer=setTimeout(()=>pathEl.setAttribute('hidden',''),3600);
  }

  function spawnPrint(mapEl,x,y){
    const layer=mapEl.querySelector('.h-prints');
    if(!layer)return;
    const dot=document.createElement('i');
    dot.style.left=x+'%';dot.style.top=(y+2)+'%';
    layer.append(dot);
    setTimeout(()=>dot.remove(),1000);
  }

  function spawnRipple(mapEl,x,y){
    const layer=mapEl.querySelector('.h-prints');
    if(!layer)return;
    const ring=document.createElement('b');
    ring.style.left=x+'%';ring.style.top=y+'%';
    layer.append(ring);
    setTimeout(()=>ring.remove(),600);
  }

  function updateCritters(mapEl){
    const mapDef=maps[state.level];
    mapDef.critters.forEach((c,i)=>{
      const el=mapEl.querySelector('[data-critter="'+i+'"]');
      if(!el)return;
      const near=Math.hypot(state.hero.x-c.x,state.hero.y-c.y)<=15;
      if(near&&!el.classList.contains('active')){
        el.classList.add('active');
        setTimeout(()=>el.classList.remove('active'),900);
      }
    });
  }

  function syncHeroDom(mapEl,walking){
    const heroEl=mapEl.querySelector('.h-hero');
    if(!heroEl)return;
    heroEl.style.left=state.hero.x+'%';
    heroEl.style.top=state.hero.y+'%';
    heroEl.classList.toggle('flip',facingLeft);
    heroEl.classList.toggle('walking',walking);
    heroEl.classList.toggle('idle',!walking);
  }

  function toMapCoords(mapEl,clientX,clientY){
    const r=mapEl.getBoundingClientRect();
    return {
      x:Math.max(4,Math.min(96,(clientX-r.left)/Math.max(1,r.width)*100)),
      y:Math.max(8,Math.min(92,(clientY-r.top)/Math.max(1,r.height)*100))
    };
  }

  function runLoop(){
    raf=0;
    const mapEl=board.querySelector('.h-map');
    if(!active||!mapEl||!state||!['map','clue'].includes(state.phase)||!target)return;
    const now=performance.now();
    const dt=Math.min(0.08,Math.max(0.008,(now-(lastFrame||now))/1000));
    lastFrame=now;

    const oldX=state.hero.x,oldY=state.hero.y;
    const speed=pendingAction?96:58;
    const res=han.stepHero(state,target.x,target.y,dt*speed);
    if(Math.abs(state.hero.x-oldX)>0.1)facingLeft=state.hero.x<oldX;
    syncHeroDom(mapEl,res.moved);
    updateCritters(mapEl);

    if(res.moved&&(!lastPrint||Math.hypot(state.hero.x-lastPrint.x,state.hero.y-lastPrint.y)>=7.5)){
      spawnPrint(mapEl,oldX,oldY);
      lastPrint={x:state.hero.x,y:state.hero.y};
    }

    if(res.revealedNow.length){
      sound('turn');
      const spots=maps[state.level].spots;
      res.revealedNow.forEach(idx=>{
        const sp=spots[idx];
        for(const node of mapEl.querySelectorAll('.h-here,.h-future')){
          if(Math.abs(parseFloat(node.style.left)-sp.x)<.5&&Math.abs(parseFloat(node.style.top)-sp.y)<.5){
            node.classList.add('is-open');
            node.querySelector('.h-fog')?.classList.add('parted');
          }
        }
      });
    }

    if(now-lastSave>600){persist();lastSave=now;}

    if(state.phase==='map'&&res.nearStation&&!pendingAction){
      cleanup();persist();
      move('visit');
      return;
    }
    if(state.phase==='clue'&&res.nearChest&&!pendingAction){
      const ch=res.nearChest;
      cleanup();persist();
      move({openChest:ch});
      return;
    }

    const remain=Math.hypot(target.x-state.hero.x,target.y-state.hero.y);
    if(remain<=2.2||(!res.moved&&!dragging)){
      const actNow=pendingAction;
      target=null;pendingAction=null;
      syncHeroDom(mapEl,false);
      persist();
      if(actNow){move(actNow);return;}
    }

    if(target||dragging){
      raf=requestAnimationFrame(runLoop);
    }
  }

  function startMoving(tx,ty,action=null){
    target={x:tx,y:ty};
    pendingAction=action;
    if(!raf){lastFrame=performance.now();raf=requestAnimationFrame(runLoop);}
  }

  function nudge(dir){
    const mapEl=board.querySelector('.h-map');
    if(!active||!mapEl||!state||!['map','clue'].includes(state.phase))return;
    const dx=[0,8,0,-8][dir],dy=[-8,0,8,0][dir];
    const tx=state.hero.x+dx,ty=state.hero.y+dy;
    const res=han.stepHero(state,tx,ty,8);
    if(dx)facingLeft=dx<0;
    syncHeroDom(mapEl,true);
    updateCritters(mapEl);
    if(res.revealedNow.length){
      sound('turn');
      const spots=maps[state.level].spots;
      res.revealedNow.forEach(idx=>{
        const sp=spots[idx];
        for(const node of mapEl.querySelectorAll('.h-here,.h-future')){
          if(Math.abs(parseFloat(node.style.left)-sp.x)<.5&&Math.abs(parseFloat(node.style.top)-sp.y)<.5){
            node.classList.add('is-open');
            node.querySelector('.h-fog')?.classList.add('parted');
          }
        }
      });
    }
    persist();
    setTimeout(()=>{const m=board.querySelector('.h-map');if(m&&!raf)syncHeroDom(m,false);},220);
    if(state.phase==='map'&&res.nearStation)return move('visit');
    if(state.phase==='clue'&&res.nearChest)return move({openChest:res.nearChest});
  }

  function afterRender(){
    cleanup();
    const mapEl=board.querySelector('.h-map');
    if(!mapEl||!state||!['map','clue'].includes(state.phase))return;
    lastPrint={x:state.hero.x,y:state.hero.y};
    let pointerId=null,startPt=null,movedEnough=false;

    mapEl.addEventListener('pointerdown',e=>{
      if(!active||!e.isPrimary||e.button!==0)return;
      if(e.target.closest('button'))return;
      pointerId=e.pointerId;
      startPt={x:e.clientX,y:e.clientY};
      movedEnough=false;
      dragging=true;
      mapEl.setPointerCapture?.(e.pointerId);
      const pt=toMapCoords(mapEl,e.clientX,e.clientY);
      startMoving(pt.x,pt.y,null);
    });
    mapEl.addEventListener('pointermove',e=>{
      if(pointerId!==e.pointerId||!active)return;
      if(startPt&&Math.hypot(e.clientX-startPt.x,e.clientY-startPt.y)>12)movedEnough=true;
      const pt=toMapCoords(mapEl,e.clientX,e.clientY);
      startMoving(pt.x,pt.y,null);
    });
    const endPointer=e=>{
      if(pointerId!==e.pointerId)return;
      pointerId=null;
      dragging=false;
      if(movedEnough){
        suppressClick=true;
        setTimeout(()=>suppressClick=false,80);
        target=null;
        syncHeroDom(mapEl,false);
        persist();
      }else{
        const pt=toMapCoords(mapEl,e.clientX,e.clientY);
        spawnRipple(mapEl,pt.x,pt.y);
      }
    };
    mapEl.addEventListener('pointerup',endPointer);
    mapEl.addEventListener('pointercancel',endPointer);
  }

  function construct(s,q,d){
    const help=q.help||q.miss;
    const parts=d.parts;
    return '<div class="h-build">'+act('word',d.word,img(d.char)+'<b>'+(q.answers.length>=4&&!help?d.meaning:d.char)+'</b>','h-model')+
      '<div class="h-slots layout-'+(parts.length===3?'tri':d.structure==='上下'?'tb':'lr')+'">'+
      q.slots.map((x,j)=>'<button aria-label="部件位置 '+(j+1)+'" data-to="'+j+'" '+(x?'disabled':'')+'>'+
        (x||((study().band<2||help)?'<span>'+parts[j]+'</span>':'＋'))+'</button>').join('')+'</div>'+
      '<div class="h-tiles">'+q.tiles.map((x,i)=>x?'<button class="h-piece" data-from="'+i+'">'+x+'</button>':'').join('')+'</div></div>';
  }

  function html(s){
    const q=han.current(s),d=D[q.c],phase=s.phase;
    if(phase==='card'||phase==='learn')return card(s,d);
    if(phase==='map'||phase==='clue')return map(s);
    if(phase==='chest')return '<div class="h-chest">'+badge('hero')+act('open','打开宝箱',hanArt.chest+'打开宝箱','primary')+'</div>';
    if(phase==='root'||phase==='pour')return '<div class="h-garden">'+
      (phase==='pour'?act('water','给小树浇水',scene(false),'h-pour'):scene(true))+
      '<div class="h-step"><b>'+(phase==='pour'?'点一下水壶':tasks.root)+'</b>'+
      (phase==='pour'?act('water','浇水',badge('water')+'浇水','primary'):act('see','看字卡','看字卡'+go(),'primary'))+'</div></div>';
    if(q.kind==='join'&&phase==='ask')return construct(s,q,d);
    const type=phase==='match'?'draw':q.kind;
    const showImage=['listen','draw','words'].includes(type);
    const aid=q.help||q.miss||(!volumeOf('voice')&&['listen','words','hear','find'].includes(type));
    let clue;
    if(type==='water')clue=scene(false);
    else if(type==='picture')clue=act('image',d.word,img(q.c),'h-artbtn');
    else if(type==='draw'||type==='word')clue=act('read',q.c,chars(d),'h-glyph');
    else if(aid)clue=act('image',d.word,img(q.c),'h-artbtn');
    else clue=act(type==='words'?'word':'read','再听一次',badge('ear')+'<span>'+glyph('speaker')+'再听一次</span>','h-sound');
    const tip=aid?'<div class="h-help">'+img(q.c)+q.c+' · '+d.word+'</div>':'';
    const wordText=c=>{
      if(c===q.c&&Number.isInteger(q.wordIdx))return D[c].words[q.wordIdx];
      return D[c].words[0];
    };
    return '<div class="h-quiz '+(type==='water'?'h-intro':'')+'"><div class="h-clue">'+clue+tip+
      (phase==='match'?'<div class="h-merge">'+d.parts.map(c=>'<span>'+c+'</span>').join('')+'</div>':'')+'</div>'+
      '<div class="h-options n'+q.answers.length+' '+(showImage?'h-images':'')+(type==='word'?' h-words':'')+'">'+
       q.answers.map((c,i)=>'<button data-to="'+i+'" aria-label="'+(showImage||type==='word'?wordText(c):c)+'" class="'+(aid&&c===q.c?'glow':'')+'">'+
          (showImage?img(c):type==='word'?wordText(c):c)+'</button>').join('')+'</div></div>';
  }

  function move(action){
    if(suppressClick&&(action==='visit'||action?.openChest))return;
    const s=state,q=han.current(s),d=D[q.c];
    if(typeof action==='string'&&action.startsWith('past')){
      const previous=D[s.questions[Number(action.slice(4))].c];return playList([previous.voice,...previous.wordVoices]);
    }
    if(typeof action==='string'&&/^word[0-2]$/.test(action)){
      return playList([d.wordVoices[Number(action[4])]]);
    }
    if(['read','image','word'].includes(action)){
      if((s.phase==='card'||s.phase==='learn')&&action!=='word'){
        board.querySelectorAll('.h-association *').forEach(el=>el.getAnimations?.().forEach(a=>{a.currentTime=0;a.play();}));
      }
      return playList([action==='read'?d.voice:d.wordVoice]);
    }
    if(action==='hint'&&['map','clue'].includes(s.phase)){
      if(s.phase==='clue')han.play(study(),s,'hint');
      const mapEl=board.querySelector('.h-map');
      showHintPath(mapEl);
      if(s.phase==='clue')$('#task').textContent=title(s);
      return speak();
    }
    if(action==='hint'&&!['ask','match'].includes(s.phase)){
      board.querySelector('[data-hact=ready],[data-hact=next],[data-hact=open],.h-step button')?.classList.add('glow');
      return speak();
    }
    if(action==='visit'&&s.phase==='map'){
      const spot=maps[s.level].spots[s.score];
      if(pendingAction==='visit')return;
      if(Math.hypot(s.hero.x-spot.x,s.hero.y-spot.y)>24){
        startMoving(spot.x,spot.y,'visit');
        return;
      }
    }
    if(s.phase==='clue'&&action&&typeof action==='object'&&action.openChest){
      const ch=(q.chests||[]).find(item=>item.c===action.openChest);
      if(pendingAction?.openChest===action.openChest)return;
      if(ch&&!s.decoyOpened.includes(ch.c)&&Math.hypot(s.hero.x-ch.x,s.hero.y-ch.y)>24){
        startMoving(ch.x,ch.y,{openChest:ch.c});
        return;
      }
    }
    if(q.kind==='join'&&s.phase==='ask'&&typeof action==='object'&&action.from==null&&action.openChest==null)return move('hint');
    const result=han.play(study(),s,action);
    if(!result)return;
    if(result==='won')return won();
    render();persist();
    if(result==='decoy'){
      sound('oops');
      const decoyBtn=board.querySelector('[data-chest="'+action.openChest+'"]');
      if(decoyBtn)decoyBtn.animate?.([{translate:'-5px'},{translate:'5px'},{translate:'0px'}],{duration:280});
      playList(['hz-miss',d.voice]);
    }else if(result==='clue'){
      sound('turn');
      speak();
    }else if(result==='learn'){
      board.querySelector('.h-reveal').insertAdjacentHTML('beforeend',hanArt.chest);
      sound('hit');celebrate(board.querySelector('.h-glyph'));
      playList([d.voice,...d.wordVoices]);
    }else if(result==='wrong'||result==='hint'){
      sound('turn');
      if(q.kind==='join'&&s.phase==='ask'){
        const i=q.slots.indexOf(null),from=q.tiles.indexOf(d.parts[i]);
        board.querySelector('[data-from="'+from+'"]')?.classList.add('glow');
        board.querySelector('[data-to="'+i+'"]')?.classList.add('glow');
      }
      playList([result==='hint'?'tip':'retry',d.voice,d.wordVoice]);
    }else if(result==='snap')sound('hit');
    else if(result==='assembled'){sound('hit');playList(['hz-better','hz-draw',d.voice]);}
    else if(result==='card'){
      if(action==='open'||action?.openChest)board.querySelector('.h-reveal').insertAdjacentHTML('beforeend',hanArt.chest);
      sound('hit');celebrate(board.querySelector('.h-glyph'));
      playList([...(action==='open'||action==='see'?[]:['hz-yes']),d.voice,...d.wordVoices]);
    }else{sound(result==='prompt'?'turn':'hit');speak();}
  }

  return {entry,hub,report,html,afterRender,cleanup,nudge,move,speak,title,pauseMenu};
})();