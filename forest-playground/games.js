'use strict';
// 规则层只存 JSON 值。消息描述一次操作，时间由外层传入。
const shuffled = items => {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
};
const seq = n => Array.from({length: n}, (_, i) => i);
const random = n => Math.floor(Math.random()*n);
const pictures = ['puzzle','car','plane','ocean','cover-pairs','cover-count','castle','space'];
const faceSets = ['animals','dinos','fruits','cars'];
const mazeThemes = ['maze','puzzle','castle','space'];
const paintKit=typeof module==='undefined'?painter:require('./paint.js');
const titles = {
  puzzle:'恐龙岛',car:'小赛车',plane:'小飞机',ocean:'海洋', 'cover-pairs':'小兔','cover-count':'松鼠',castle:'城堡',space:'太空',
  maze:'森林', animals:'动物',dinos:'恐龙',fruits:'水果',cars:'汽车'
};
const gameList = [
  {
    id:'puzzle', title:'拼图大冒险', cover:'puzzle', color:'#ec7223',
    levels:[4,6,9,16,25,36], unit:'片', themes:pictures,
    create(n, image) { return {image, goal:n, cols:n===6?3:Math.sqrt(n), left:shuffled(seq(n))}; },
    move(s,{from,to}) {
      if(!s.left.slice(0,6).includes(from) || from!==to) return 'retry';
      s.left.splice(s.left.indexOf(from),1);
      return 'point';
    }
  },
  {
    id:'pairs', title:'记忆翻牌', cover:'cover-pairs', color:'#8553db',
    levels:[3,5,8,10,15], unit:'对', themes:faceSets,
    create(n,theme) {
      const set=shuffled(seq(16)).slice(0,n).map(i=>theme+'-'+i);
      if(new Set(set).size!==n) throw new Error('配对图案不足');
      return {goal:n,deck:shuffled([...set,...set]),matched:[],open:[],flips:0};
    },
    move(s,{to}) {
      if (s.open.length===2 || s.open.includes(to) || s.matched.includes(to) || !s.deck[to]) return;
      s.flips++;
      s.open.push(to);
      if (s.open.length===1) return 'turn';
      if (s.deck[s.open[0]]!==s.deck[to]) {s.delay=1100; return 'turn';}
      s.matched.push(...s.open);
      s.open=[];
      return 'point';
    },
    timeout(s) { s.open=[]; }
  },
  {
    id:'sort', title:'图形分类', cover:'sort', color:'#138c9a',
    levels:['color','shape','size','animals','fruits','both'], names:['颜色','形状','大小','找动物','找水果','颜色＋形状'],
    create(level) {
      if (level==='animals'||level==='fruits') {
        const choices=shuffled(seq(16)).slice(0,8);
        const mixed=shuffled([level==='animals'?'fruits':'animals','cars','cars']);
        const items=shuffled(choices.map((v,i)=>({id:i,to:i<5?0:-1,icon:(i<5?level:mixed[i-5])+'-'+v})));
        return {goal:5,bins:[0],items,filter:true};
      }
      const bins=level==='both'?shuffled(seq(9)).slice(0,4):[0,1,2];
      const items=shuffled([...bins,...bins]).map((to,id)=>({
        id,to,color:level==='color'?to:level==='both'?Math.floor(to/3):random(3),
        shape:level==='shape'?to:level==='both'?to%3:level==='size'?1:random(3),size:level==='size'?to:2
      }));
      return {goal:items.length,bins,items};
    },
    move(s,{from,to}) {
      const item=s.items.find(i=>i.id===from);
      if(!item || !s.bins.includes(to) || item.to!==to) return 'retry';
      s.items=s.items.filter(i=>i.id!==from);
      return 'point';
    }
  },
  {
    id:'maze', title:'迷宫寻宝', cover:'maze', color:'#288638', themes:mazeThemes,
    levels:[5,7,9], names:['简单','中等','困难'],
    create(n) {
      const links=seq(n*n).map(()=>[]);
      const stack=[0];
      function join(a,b){links[a].push(b);links[b].push(a);}
      // 随机生成连通图，再打通几条岔路。只把死胡同变成路障。
      while(stack.length) {
        const at=stack[stack.length-1];
        const options=neighbors(at,n).filter(v=>!links[v].length);
        if(!options.length){stack.pop();continue;}
        const next=options[random(options.length)];
        join(at,next);
        stack.push(next);
      }
      const exit=n*n-1;
      const cells=seq(exit-1).map(v=>v+1);
      const blocks=shuffled(cells.filter(v=>links[v].length===1)).slice(0,n===5?0:n-4);
      const free=shuffled(cells.filter(v=>!blocks.includes(v)));
      for(const i of free.slice(0,n)){
        const p=neighbors(i,n).find(v=>!blocks.includes(v) && !links[i].includes(v));
        if(p!==undefined) join(i,p);
      }
      const first=free.find(v=>distance(0,v,n)>=Math.floor(n/2));
      const second=free.find(v=>v!==first && distance(first,v,n)>=Math.floor(n/2));
      const targets=n===5?[exit]:n===7?[first,exit]:[first,second,exit];
      return {goal:targets.length,n,links,at:0,exit,targets,blocks,trail:[0]};
    },
    move(s,{to}) {
      if(!s.links[s.at].includes(to) || s.blocks.includes(to)) return 'retry';
      s.at=to;
      if(!s.trail.includes(to))s.trail.push(to);
      if(to===s.targets[s.score]) return 'point';
      if(s.targets.slice(s.score+1).includes(to)) return 'locked';
      return 'turn';
    }
  },
  {
    id:'math', title:'数字数学乐园', cover:'cover-count', color:'#cc532f',
    levels:['first','count','match','compare','plus','minus','mix20','mix100'],
    names:['1～5','6～10','认数字','比多少','加一加','减一减','20 以内','100 以内'],
    create(level) {
      const numbers=shuffled(seq(5).map(i=>i+(level==='count'?6:1)));
      const pictures=shuffled(['apple','rabbit','carrot','cube','squirrel']);
      const questions=[];
      const max=level==='mix100'?100:level==='mix20'?20:10;
      for(let i=0;i<5;i++){
        const icon=pictures[i];
        const type=['first','count'].includes(level)?'count':level.startsWith('mix')?i%2?'minus':'plus':level;
        if(type==='compare'){
          const a=numbers[i]+i,b=shuffled(seq(10).map(v=>v+1).filter(v=>v!==a))[0];
          const more=i%2===0;
          questions.push({type,a,b,icon,more,answer:more?Math.max(a,b):Math.min(a,b),answers:[a,b]});
          continue;
        }
        let a=numbers[i],b=0;
        if(type==='match') a=[2,4,6,8,10][i]-random(2);
        if(type==='plus'||type==='minus') {
          const upper=max===100?40+i*14+random(5):max===20?11+i*2+random(2):Math.min(10,2+i*2+random(2));
          const part=1+random(upper-1);
          a=type==='plus'?upper-part:upper;
          b=type==='plus'?part:-part;
        }
        const answer=a+b, low=level==='count'?6:1, high=level==='first'?5:max;
        const others=shuffled(seq(high-low+1).map(v=>low+v).filter(v=>v!==answer && Math.abs(v-answer)<=5));
        questions.push({type,a,b,answer,icon,answers:shuffled([answer,...others.slice(0,2)])});
      }
      return {goal:questions.length,questions,counted:[]};
    },
    move(s,{to,mark}) {
      const q=s.questions[s.score];
      if(mark!==undefined){
        if(q.type!=='count'||mark<0||mark>=q.a||s.counted.includes(mark))return;
        s.counted.push(mark);
        return 'counted';
      }
      if(to!==q.answer)return 'retry';
      s.counted=[];
      return 'point';
    }
  },
  {
    id:'mole',title:'地鼠躲猫猫',cover:'cover-mole',color:'#ac6639',
    levels:[6,9],names:['轻松玩','躲开兔子'],
    create(n){return {goal:n===6?8:12,n,up:shuffled(seq(n)).slice(0,n===6?2:4),delay:n===6?3100:1850};},
    move(s,{to}){
      if(!s.up.includes(to))return;
      if(s.up.indexOf(to)>1)return 'retry';
      const free=seq(s.n).filter(v=>!s.up.includes(v));
      s.up[s.up.indexOf(to)]=free[random(free.length)];
      s.delay=s.n===6?2900:1650;
      return 'point';
    },
    timeout(s){s.up=shuffled(seq(s.n)).slice(0,s.n===6?2:4);s.delay=s.n===6?3100:1850;}
  },
  paintKit.game
];

// 同一张图在不同游戏中共用一条录音，名称与玩法指引分开。
function levelNameCue(id,level){
  // 这几个选项直接使用关卡的普通话指引。
  if((id==='math'&&['match','mix20','mix100'].includes(level)) || (id==='sort'&&level==='fruits'))return null;
  return id==='paint' && level==='car'?'name-theme-car':'name-'+id+'-'+level;
}
const selectionLabels={};
for(const g of gameList){
  selectionLabels['name-game-'+g.id]=g.title;
  for(const theme of g.themes||[])selectionLabels['name-theme-'+theme]=titles[theme];
  g.levels.forEach((level,i)=>{
    const cue=levelNameCue(g.id,level);
    if(cue)selectionLabels[cue]=g.id==='paint'?paintKit.pages[level].title:
      g.names?.[i]||level+g.unit;
  });
}

function distance(a,b,n){return Math.abs(Math.floor(a/n)-Math.floor(b/n))+Math.abs(a%n-b%n);}
function neighbors(i,n){return [i-n,i+1,i+n,i-1].filter(v=>v>=0 && v<n*n && distance(i,v,n)===1);}
function route(s) {
  const goal=s.targets[s.score];
  const queue=[s.at], parent=new Map([[s.at,null]]);
  for(const at of queue) {
    if(at===goal){
      const path=[];
      for(let v=at;v!==null;v=parent.get(v))path.unshift(v);
      return path;
    }
    for(const next of s.links[at]) if(!parent.has(next)&&!s.blocks.includes(next)){
      parent.set(next,at);queue.push(next);
    }
  }
  return [];
}
function begin(game,level,theme=game.themes?.[0]||'') {
  return {id:game.id,level,theme,score:0,elapsed:0,delay:0,...game.create(level,theme)};
}
function cueFor(s) {
  if(s.id==='sort')return s.level;
  if(s.id==='maze')return ['exit','key','gem'][s.goal-s.score-1];
  if(s.id==='math'){
    const q=s.questions[s.score];
    return q.type==='compare'?(q.more?'more':'less'):q.type;
  }
  if(s.id==='mole'&&s.n===9)return 'rabbit';
  return s.id;
}
if(typeof module!=='undefined') module.exports={gameList,begin,route,cueFor,selectionLabels,levelNameCue};
