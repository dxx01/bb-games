'use strict';
const painter=(()=>{
  const {pages,palette,names}=typeof module==='undefined'?drawingBook:require('./drawings.js');
  const isInk=color=>typeof color==='string' && /^#[0-9a-f]{6}$/i.test(color);
  const valid=(level,fills)=>Array.isArray(fills) && fills.length===pages[level].colors.length &&
    fills.every(v=>v===null || isInk(v));
  const count=fills=>fills.filter(Boolean).length;
  const game={
    id:'paint', title:'小画家', cover:'paint', color:'#eb5784',
    levels:Object.keys(pages),
    create(level){
      const goal=pages[level].colors.length;
      return {goal,fills:Array(goal).fill(null),ink:palette[0],undo:[],redo:[]};
    },
    move(s,{ink,area,action}){
      if(ink===null || isInk(ink)){
        s.ink=ink;
        return 'brush';
      }
      if(action==='undo'||action==='redo'){
        if(!s[action].length)return;
        s[action==='undo'?'redo':'undo'].push(s.fills);
        s.fills=s[action].pop();
      } else {
        const clear=action==='clear';
        if(clear && !s.score)return;
        if(!clear && (!Number.isInteger(area)||area<0||area>=s.goal||s.fills[area]===s.ink))return;
        s.undo.push(s.fills);
        if(s.undo.length>32)s.undo.shift();
        s.redo=[];
        s.fills=s.fills.slice();
        if(clear)s.fills.fill(null);
        else s.fills[area]=s.ink;
      }
      // 自由创作允许留白，也允许全部涂满后继续换色，由孩子主动完成。
      s.score=count(s.fills);
      return 'painted';
    }
  };
  function restore(s){
    if(!valid(s.level,s.fills) || s.goal!==s.fills.length || s.score!==count(s.fills))return false;
    if(s.ink!==null && !isInk(s.ink))s.ink=palette[0];
    for(const key of ['undo','redo']){
      s[key]=Array.isArray(s[key])?s[key].slice(-32).filter(f=>valid(s.level,f)):[];
    }
    return true;
  }
  function boardHTML(s){
    return '<div class="studio"><div class="paper">'+pages[s.level].svg(s.fills,true)+'</div>'+
      '<div class="paintbox"><div class="paints">'+palette.map((hex,i)=>
        '<button data-ink="'+hex+'" style="--ink-color:'+hex+'" aria-label="'+names[i]+'色"></button>').join('')+
        '<button id="mix" aria-label="自定义颜色">'+glyph('plus')+'</button></div>'+
      '<div class="paint-tools">'+[['undo','撤销'],['redo','重做'],['eraser','橡皮擦']].map(([id,title])=>
        '<button id="'+id+'" aria-label="'+title+'">'+glyph(id+'-icon')+'</button>').join('')+
      '<button id="done" class="primary">'+glyph('check')+'完成</button></div></div></div>';
  }
  function refresh(root,s){
    root.querySelectorAll('[data-area]').forEach(el=>{
      el.setAttribute('fill',s.fills[el.dataset.area]||'#ffffff');
      el.classList.remove('suggest');
    });
    for(const b of root.querySelectorAll('[data-ink]'))b.setAttribute('aria-pressed',String(b.dataset.ink===s.ink));
    const custom=s.ink&&!palette.includes(s.ink);
    const mix=root.querySelector('#mix');
    mix.setAttribute('aria-pressed',String(!!custom));
    mix.style.setProperty('--ink-color',custom?s.ink:'transparent');
    root.querySelector('#eraser').setAttribute('aria-pressed',String(!s.ink));
    root.querySelector('#undo').disabled=!s.undo.length;
    root.querySelector('#redo').disabled=!s.redo.length;
    root.querySelector('#done').disabled=!s.score;
  }
  function suggest(root,s){
    const index=s.fills.findIndex((color,i)=>i>0&&!color);
    const el=root.querySelector('[data-area="'+(index===-1?0:index)+'"]');
    el.classList.add('suggest');
  }
  // 用三个颜色条调色，兼容没有系统颜色选择器的离线 WebView。
  function mixHTML(){
    return '<div class="mix-sample"></div>'+['红','绿','蓝'].map((channel,i)=>
      '<label class="channel">'+channel+'<input type="range" min="0" max="255" step="1" data-channel="'+i+'"></label>').join('')+
      '<button class="primary" id="use-color">用这个颜色</button>';
  }
  function setMixer(root,ink,use){
    const channels=[...root.querySelectorAll('[data-channel]')];
    let current;
    const hex=values=>'#'+values.map(v=>v.toString(16).padStart(2,'0')).join('');
    function update(){
      const values=channels.map(ch=>ch.valueAsNumber);
      current=hex(values);
      root.querySelector('.mix-sample').style.backgroundColor=current;
      channels.forEach((ch,i)=>{
        const stop=v=>hex(values.map((n,j)=>i===j?v:n));
        ch.style.backgroundImage='linear-gradient(to right,'+stop(0)+','+stop(255)+')';
      });
    }
    channels.forEach((ch,i)=>{
      ch.value=parseInt((ink||palette[0]).slice(1+2*i,3+2*i),16);
      ch.oninput=update;
    });
    root.querySelector('#use-color').onclick=()=>use(current);
    update();
  }
  return {pages,game,restore,valid,count,boardHTML,refresh,suggest,mixHTML,setMixer};
})();
if(typeof module!=='undefined')module.exports=painter;
