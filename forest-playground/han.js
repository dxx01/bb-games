'use strict';
// 无 DOM 的冒险学习规则。新字先开箱认字+多词跟读再闯关；熟字与复习关直接挑战。
const han=(()=>{
  const book=typeof module==='undefined'?hanBook:require('./han-data.js');
  const {entries:D,modes,maps}=book,all=Object.keys(D);
  const compounds=all.filter(c=>D[c].parts.length);
  const shuffle=items=>{
    const a=[...items];
    for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}
    return a;
  };
  const unique=a=>[...new Set(a)];
  const empty=()=>({band:0,records:{},rounds:{},cleared:[],history:{},stars:0});
  const stat=()=>({tries:0,correct:0,alone:0,last:0,review:false,known:false,card:false,streak:0});
  const due=p=>all.filter(c=>p.records[c]?.review).sort((a,b)=>p.records[a].last-p.records[b].last);
  const cards=p=>all.filter(c=>p.records[c]?.card);
  const mastered=p=>all.filter(c=>p.records[c]?.known);
  const unlocked=p=>{
    let n=0;
    while(n<3&&p.cleared.includes('hunt-'+n))n++;
    return n;
  };
  const recommend=p=>unlocked(p);
  const similar={林:'明',明:'林',鸟:'苗',苗:'鸟',山:'森',森:'山',石:'日',日:'石',水:'石',花:'火',火:'花',目:'木',木:'目'};
  const zones=maps.map(m=>m.chars.join(''));
  const clamp=(v,lo,hi)=>Math.max(lo,Math.min(hi,v));

  function choices(c,kind,n){
    const pic=['draw','listen','words'].includes(kind);
    const compatible=x=>x!==c && (kind==='words'||D[x].pinyin!==D[c].pinyin) &&
      !(kind==='word' && D[x].words.some(w=>w.includes(c))) &&
      !(['林','森'].includes(c)&&['林','森'].includes(x)) &&
      !(pic&&['清','水','雨'].includes(c)&&['清','水','雨'].includes(x));
    const order=shuffle(all.filter(compatible));
    if(kind==='words'&&['木','目'].includes(c))order.unshift(similar[c]);
    if(n===4&&(kind==='hear'||kind==='clue')&&similar[c]&&compatible(similar[c]))order.unshift(similar[c]);
    return shuffle([c,...unique(order).slice(0,n-1)]);
  }

  function question(c,level,kind,band,isFresh=false){
    const n=kind==='water'?2:kind==='clue'?maps[level].clueSpots.length:band===0?2:band===1?3:4;
    const q={c,kind,answers:choices(c,kind==='join'?'draw':kind,n),help:false,miss:false,fresh:!!isFresh};
    if(kind==='word')q.wordIdx=Math.floor(Math.random()*D[c].words.length);
    if(kind==='join'){
      const parts=D[c].parts;
      q.slots=parts.map(()=>null);
      if(band===1&&parts.length>=2){
        const hole=Math.floor(Math.random()*parts.length);
        q.slots=parts.map((part,j)=>hole===j?null:part);
      }
      const needed=parts.filter((v,j)=>!q.slots[j]);
      const distract=shuffle([...new Set(compounds.flatMap(x=>D[x].parts))].filter(x=>!parts.includes(x)));
      q.tiles=shuffle([...needed,...distract.slice(0,band===0?0:band===1?1:2)]);
    }
    if(kind==='clue'){
      const spots=maps[level].clueSpots;
      q.chests=q.answers.slice(0,spots.length).map((ch,i)=>({c:ch,x:spots[i].x,y:spots[i].y}));
    }
    return q;
  }

  // 支持 begin(p, level) 及兼容旧调用 begin(p, 'hunt', level)
  function begin(p,modeOrLevel,maybeLevel,water){
    const level=typeof modeOrLevel==='number'?modeOrLevel:maybeLevel;
    if(!Number.isInteger(level)||level<0||level>=maps.length||level>unlocked(p))return null;
    const mapDef=maps[level];
    const first=water||!p.records['水']?.card;
    const review=due(p);
    const list=[...mapDef.chars];
    const bonus=review[0]||shuffle(level?zones.slice(0,level).join(''):zones[0])[0];
    list.push(bonus);
    const questions=list.map((c,i)=>{
      let kind=mapDef.kinds[i];
      if(level===0&&i===0&&!first&&c==='水')kind='water';
      const isFresh=i<4&&!p.records[c]?.card&&kind!=='clue';
      return question(c,level,kind,p.band,isFresh);
    });
    return {
      id:'han',mode:'hunt',level,score:0,goal:list.length,elapsed:0,phase:'map',
      hero:{x:mapDef.start.x,y:mapDef.start.y},
      revealed:[],
      decoyOpened:[],
      questions,
      independent:0
    };
  }

  const current=s=>s.questions[s.score];

  function steps(s){
    const q=current(s),d=D[q.c];
    if(s.phase==='card'||s.phase==='learn')return [d.voice,...d.wordVoices];
    if(s.phase==='clue')return ['hz-clue',d.voice];
    if(['map','pour','root','chest'].includes(s.phase))return ['hz-'+s.phase];
    if(s.phase==='match')return ['hz-draw',d.voice];
    if(q.kind==='words')return ['hz-listen',d.wordVoices[0]];
    if(['listen','hear','find','draw','word'].includes(q.kind))return ['hz-'+q.kind,d.voice];
    if(q.kind==='join')return ['hz-join',q.answers.length>=4?d.wordVoices[0]:d.voice];
    return ['hz-'+q.kind];
  }

  // 推进小恐龙位置并做圆形软碰撞绕行 + 自动驱散云雾 + 检测到达站点或宝箱。
  function stepHero(s,tx,ty,maxStep=4){
    const mapDef=maps[s.level];
    const dx=tx-s.hero.x,dy=ty-s.hero.y;
    const dist=Math.hypot(dx,dy);
    let nx=s.hero.x,ny=s.hero.y;
    if(dist>0.01){
      const step=Math.min(dist,maxStep);
      nx+=dx/dist*step;
      ny+=dy/dist*step;
    }
    for(let pass=0;pass<2;pass++){
      for(const o of mapDef.obstacles){
        const ox=nx-o.x,oy=ny-o.y;
        const od=Math.hypot(ox,oy);
        const minD=o.r+3.5;
        if(od<minD){
          const ux=od>0.01?ox/od:0;
          const uy=od>0.01?oy/od:-1;
          nx=o.x+ux*minD;
          ny=o.y+uy*minD;
        }
      }
      nx=clamp(nx,9,91);
      ny=clamp(ny,15,86);
    }
    const moved=Math.hypot(nx-s.hero.x,ny-s.hero.y)>0.05;
    s.hero.x=Math.round(nx*100)/100;
    s.hero.y=Math.round(ny*100)/100;

    const revealedNow=[];
    if(s.phase==='map'){
      mapDef.spots.forEach((spot,i)=>{
        if(i>=s.score&&!s.revealed.includes(i)&&Math.hypot(s.hero.x-spot.x,s.hero.y-spot.y)<=22){
          s.revealed.push(i);
          revealedNow.push(i);
        }
      });
    }
    const activeSpot=mapDef.spots[s.score];
    const nearStation=s.phase==='map'&&activeSpot?Math.hypot(s.hero.x-activeSpot.x,s.hero.y-activeSpot.y)<=10.5:false;

    let nearChest=null;
    if(s.phase==='clue'){
      const q=current(s);
      for(const ch of q.chests||[]){
        if(s.decoyOpened.includes(ch.c))continue;
        if(Math.hypot(s.hero.x-ch.x,s.hero.y-ch.y)<=10.5){nearChest=ch.c;break;}
      }
    }
    return {moved,revealedNow,nearStation,nearChest};
  }

  function note(p,q,result,now){
    const r=p.records[q.c] ||=stat();
    r.last=now;
    if(result!=='hint')r.tries++;
    if(result==='wrong')q.miss=true;
    if(result==='hint')q.help=true;
    if(result==='correct'){
      r.card=true;r.correct++;
      if(!q.help&&!q.miss){
        r.alone++;r.streak++;
        if(r.streak>=2){r.known=true;r.review=false;}
        return;
      }
    }
    r.review=true;r.known=false;r.streak=0;
  }

  function play(p,s,action,now=Date.now()){
    const q=current(s);
    if(!q)return;
    const d=D[q.c];
    const wrong=()=>{note(p,q,'wrong',now);return 'wrong';};
    if(action==='hint'&&['ask','match','clue'].includes(s.phase)){note(p,q,'hint',now);return 'hint';}
    if(s.phase==='map'&&action==='visit'){
      if(!s.revealed.includes(s.score))s.revealed.push(s.score);
      if(q.kind==='clue'){
        const mapDef=maps[s.level];
        if(mapDef.clueStart)s.hero={x:mapDef.clueStart.x,y:mapDef.clueStart.y};
        s.decoyOpened=[];
        s.phase='clue';
        return 'clue';
      }
      // 新字先开箱认字+多词跟读，熟字直接进挑战。
      if(q.fresh){
        s.phase='learn';
        return 'learn';
      }
      s.phase='ask';
      return 'prompt';
    }
    if(s.phase==='learn'&&action==='ready'){
      s.phase='ask';
      return 'prompt';
    }
    if(s.phase==='clue'&&action&&typeof action==='object'&&typeof action.openChest==='string'){
      const ch=action.openChest;
      const exists=(q.chests||[]).some(item=>item.c===ch);
      if(!exists||s.decoyOpened.includes(ch))return;
      if(ch!==q.c){
        note(p,q,'wrong',now);
        s.decoyOpened.push(ch);
        return 'decoy';
      }
      note(p,q,'correct',now);
      if(!q.help&&!q.miss)s.independent++;
      s.phase='card';
      return 'card';
    }
    if(s.phase==='pour'&&action==='water'){s.phase='root';return 'root';}
    if(s.phase==='root'&&action==='see'){s.phase='card';return 'card';}
    if(s.phase==='chest'&&action==='open'){s.phase='card';return 'card';}
    if(s.phase==='card'&&action==='next'){
      s.score++;
      if(s.score===s.goal){
        const id='hunt-'+s.level;
        if(!p.cleared.includes(id))p.cleared.push(id);
        const h=p.history.hunt||=[];
        h.push(s.independent>=s.goal-1?1:s.independent<=1?-1:0);
        if(h.length>12)h.shift();
        p.stars++;delete p.rounds.hunt;
        return 'won';
      }
      s.phase='map';
      return 'prompt';
    }
    if(!['ask','match'].includes(s.phase))return;
    if(q.kind==='join'&&s.phase==='ask'){
      const {from,to}=action;
      if(!Number.isInteger(from)||!Number.isInteger(to)||!q.tiles[from]||q.slots[to]!==null)return;
      if(q.tiles[from]!==d.parts[to])return wrong();
      q.slots[to]=q.tiles[from];q.tiles[from]=null;
      if(q.slots.includes(null))return 'snap';
      s.phase='match';return 'assembled';
    }
    if(!Number.isInteger(action.to)||!q.answers[action.to])return;
    if(q.answers[action.to]!==q.c)return wrong();
    note(p,q,'correct',now);
    if(!q.help&&!q.miss)s.independent++;
    // 新字已开过箱认字，答对后（非浇水）直接进字卡复习收卡，不再重复空开箱。
    s.phase=q.kind==='water'?'pour':q.fresh?'card':'chest';
    return s.phase;
  }

  function restore(raw){
    const p=empty();
    if(!raw)return p;
    if([0,1,2].includes(raw.band))p.band=raw.band;
    const count=n=>Number.isSafeInteger(n)&&n>=0?n:0;
    p.stars=count(raw.stars);
    for(const c of all){
      const src=raw.records?.[c];
      if(!src)continue;
      const r=stat();
      for(const k of Object.keys(r))r[k]=typeof r[k]==='boolean'?src[k]===true:count(src[k]);
      p.records[c]=r;
    }
    const h=raw.history?.hunt;
    if(Array.isArray(h))p.history.hunt=h.filter(x=>[-1,0,1].includes(x)).slice(-12);
    modes.hunt.forEach((_,i)=>{if(Array.isArray(raw.cleared)&&raw.cleared.includes('hunt-'+i))p.cleared.push('hunt-'+i);});
    const s=raw.rounds?.hunt;
    try{
      const validHero=s?.hero&&Number.isFinite(s.hero.x)&&Number.isFinite(s.hero.y)&&s.hero.x>=0&&s.hero.x<=100&&s.hero.y>=0&&s.hero.y<=100;
      const validReveal=Array.isArray(s?.revealed)&&s.revealed.every(i=>Number.isInteger(i)&&i>=0&&i<5);
      const validDecoy=Array.isArray(s?.decoyOpened)&&s.decoyOpened.every(c=>all.includes(c));
      if(s&&s.id==='han'&&s.mode==='hunt'&&[0,1,2,3].includes(s.level)&&Number.isFinite(s.elapsed)&&
        s.goal===5&&Number.isInteger(s.score)&&s.score>=0&&s.score<s.goal&&validHero&&validReveal&&validDecoy&&
        ['map','learn','clue','ask','match','card','pour','root','chest'].includes(s.phase)&&
        Array.isArray(s.questions)&&s.questions.length===5){
        const parts=compounds.flatMap(x=>D[x].parts);
        const ok=s.questions.every(q=>all.includes(q.c)&&Array.isArray(q.answers)&&q.answers.length>=2&&q.answers.length<=4&&q.answers.includes(q.c)&&
          q.answers.every(c=>all.includes(c))&&['join','picture','draw','word','water','words','listen','hear','find','clue'].includes(q.kind)&&
          (q.wordIdx===undefined||(Number.isInteger(q.wordIdx)&&q.wordIdx>=0&&q.wordIdx<D[q.c].words.length))&&
          (q.fresh===undefined||typeof q.fresh==='boolean')&&
          (q.kind!=='join'||(compounds.includes(q.c)&&q.slots.length===D[q.c].parts.length&&q.slots.every((v,i)=>v===null||v===D[q.c].parts[i])&&
          q.tiles.length<=5&&q.tiles.every(x=>x===null||parts.includes(x))))&&
          (q.kind!=='clue'||(Array.isArray(q.chests)&&q.chests.length>=2&&q.chests.length<=4&&q.chests.some(item=>item.c===q.c)&&
          q.chests.every(item=>all.includes(item.c)&&Number.isFinite(item.x)&&Number.isFinite(item.y)))));
        if(ok&&steps(s).every(key=>book.speech[key]))p.rounds.hunt=s;
      }
    }catch{/* 单独跳过损坏或旧版的未完成局 */}
    return p;
  }

  return {empty,restore,begin,play,stepHero,steps,current,all,compounds,unlocked,recommend,due,cards,mastered};
})();
if(typeof module!=='undefined')module.exports=han;