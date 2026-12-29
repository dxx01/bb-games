'use strict';
// 所有棋盘都只读快照并发出同一种语义操作。重排屏幕无需重新发牌或生成题目。
const tray = s => s.id==='puzzle'?s.left.slice(0,6):s.items.map(i=>i.id);
const boards = {
  paint:painter.boardHTML,
  puzzle(s) {
    const {goal,cols,image,left}=s, rows=goal/cols;
    const style=i=>'background-image:var(--'+image+');background-size:'+(cols*100)+'% '+(rows*100)+'%;background-position:'+(i%cols*100/(cols-1))+'% '+(Math.floor(i/cols)*100/(rows-1))+'%';
    return '<div class="split"><div class="puzzle" style="--cols:'+cols+';--rows:'+rows+'">'+
      seq(goal).map(i=>'<button aria-label="位置 '+(i+1)+'" data-to="'+i+'" '+(left.includes(i)?'':'disabled')+'><i style="'+style(i)+'"></i></button>').join('')+
      '</div><div class="tray">'+tray(s).map((i,k)=>'<button aria-label="碎片 '+(k+1)+'" data-from="'+i+'" style="'+style(i)+'"></button>').join('')+
      '</div></div>';
  },
  pairs(s) {
    const [cols,rows]=({3:[3,2],5:[5,2],8:[4,4],10:[5,4],15:[6,5]})[s.goal];
    return '<div class="deck" style="--x:'+cols+';--y:'+rows+'">'+s.deck.map((face,i)=>{
      const match=s.matched.includes(i), up=match || s.open.includes(i);
      return '<button class="tile '+(match?'match':'')+'" data-to="'+i+'" '+(up?'disabled':'')+' aria-label="卡片 '+(i+1)+'">'+(up?pic(face):'?')+'</button>';
    }).join('')+'</div>';
  },
  sort(s) {
    const block=(color,shape,size)=>'<i class="block c'+color+' v'+shape+' size-'+size+'"></i>';
    const example=i=>s.filter?pic(s.level==='animals'?'rabbit':'apple'):
      block(s.level==='shape'||s.level==='size'?3:s.level==='color'?i:Math.floor(i/3),
            s.level==='shape'?i:s.level==='both'?i%3:1,s.level==='size'?i:2);
    return '<div class="sorting"><div class="bins">'+s.bins.map((i,k)=>
      '<button aria-label="分类格 '+(k+1)+'" data-to="'+i+'">'+example(i)+
      (s.filter?'<b>'+(s.level==='animals'?'动物之家':'水果篮')+'</b>':'')+'</button>').join('')+
      '</div><div class="pile">'+s.items.map(i=>'<button aria-label="物品 '+(i.id+1)+'" data-from="'+i.id+'">'+
       (i.icon?pic(i.icon):block(i.color,i.shape,i.size))+'</button>').join('')+'</div></div>';
  },
  maze(s) {
    const icons=['star','key','treasure'].slice(-s.goal);
    const mark=i=>{
      if(i===s.at)return pic(({maze:'rabbit',puzzle:'dinos-0',castle:'cars-0',space:'space'})[s.theme]);
      if(s.blocks.includes(i))return pic(s.theme==='space'?'acorn':'mushroom');
      const target=s.targets.indexOf(i);
      if(target<s.score)return '';
      return icons[target]==='star'?pic('star'):glyph(icons[target]);
    };
    return '<div class="split maze '+s.theme+'-path"><div class="map" style="--n:'+s.n+'">'+s.links.map((near,i)=>{
      const border=[i-s.n,i+1,i+s.n,i-1].map(x=>near.includes(x)?'0':'var(--wall)').join(' ');
      const cls=i===s.at?'player':i===s.targets[s.score]?'target':s.trail.includes(i)?'trail':'';
      return '<i class="'+cls+'" data-cell="'+i+'" style="border-width:'+border+'">'+mark(i)+'</i>';
    }).join('')+'</div><div class="controls"><div class="mission">'+icons.map((v,i)=>
      '<span class="'+(i<s.score?'found':i===s.score?'now':'')+'">'+(v==='star'?pic('star'):glyph(v))+'</span>').join('')+
      '</div><div class="arrows">'+['上','右','下','左'].map((name,i)=>
      '<button aria-label="'+name+'" data-step="'+i+'">'+glyph('arrow')+'</button>').join('')+'</div></div></div>';
  },
  math(s) {
    const q=s.questions[s.score];
    const {a,b,answers,icon,type}=q;
    const group=n=>'<span class="group">'+seq(Math.floor(n/10)).map(()=>'<b class="ten">10</b>').join('')+
      seq(n%10).map(()=>pic('apple')).join('')+'</span>';
    // 十以内直接展示加入、拿走的物品，避免幼儿把减号两边的图都算进去。
    const illustration=()=>{
      if(Math.max(a,q.answer)>10) return group(a)+'<em>'+(b>0?'+':'−')+'</em>'+group(Math.abs(b));
      const change=b>0?'arrive':'leave';
      return '<div class="snacks">'+seq(Math.max(a,q.answer)).map(i=>{
        const order=i-Math.min(a,q.answer);
        return '<span style="--i:'+Math.max(0,order)+'" class="'+(order<0?'':change)+'">'+
          pic(s.score%2?'carrot':'apple')+'</span>';
      }).join('')+'</div>';
    };
    const sets=type==='compare'||type==='match';
    const problem=type==='count'?'<div class="fruit">'+seq(a).map(i=>{
      const k=s.counted.indexOf(i);
      return '<button data-mark="'+i+'" aria-label="点数 '+(i+1)+'" '+(k>=0?'disabled':'')+'>'+pic(icon)+(k>=0?'<b>'+(k+1)+'</b>':'')+'</button>';
    }).join('')+'</div>':type==='match'?'<strong>'+a+'</strong>':
      type==='compare'?'<div class="ask">'+pic('squirrel')+(q.more?'找多的':'找少的')+'</div>':
      '<strong>'+a+(b>0?' + ':' − ')+Math.abs(b)+' = ?</strong><div class="model">'+illustration()+'</div>';
    return '<div class="sum '+type+'">'+problem+
      '<div class="answers '+(sets?'sets':'')+'" style="--choices:'+answers.length+'">'+answers.map((i,k)=>
      '<button aria-label="'+(sets?'第 '+(k+1)+' 组':i)+'" data-to="'+i+'">'+(sets?pic(icon).repeat(i):i)+'</button>').join('')+
      '</div></div>';
  },
  mole(s) {
    return '<div class="moles" style="--r:'+s.n/3+'">'+seq(s.n).map(i=>{
      const actor=s.up.indexOf(i);
      return '<button aria-label="'+(actor<0?'地洞':actor>1?'小兔子':'小地鼠')+'" data-to="'+i+'">'+pic('hole')+
        (actor<0?'':pic(actor>1?'rabbit':'mole'))+'</button>';
    }).join('')+'</div>';
  }
};

// 辅助演示只读题目，不替孩子提交答案。
function explainMath(s, root) {
  const q=s.questions[s.score];
  const reveal=(i,n)=>'<small style="--i:'+i+'">'+n+'</small>';
  if(q.type==='count') {
    root.querySelectorAll('[data-mark]:not(:disabled)').forEach((b,k)=>{
      b.innerHTML=pic(q.icon)+reveal(k,k+1+s.counted.length);
    });
  } else if(q.type==='match'||q.type==='compare') {
    root.querySelectorAll('.answers button').forEach(b=>{
      b.querySelectorAll('.pic').forEach((el,i)=>el.innerHTML=reveal(i,i+1));
    });
  } else if(root.querySelector('.snacks')){
    root.querySelectorAll('.snacks span:not(.leave)').forEach((el,i)=>{
      el.innerHTML=pic(s.score%2?'carrot':'apple')+reveal(i,i+1);
    });
  } else {
    const a=q.a, b=Math.abs(q.b), sign=q.b>0?'＋':'−';
    // 拆成十和一，展示跨十或借位时的中间数量。
    let part=q.b>0?(10-a%10)%10:a%10;
    if(part<1||part>=b)part=b>10?Math.floor(b/10)*10:Math.floor(b/2);
    const first=a+Math.sign(q.b)*part;
    const lines=part>0&&part<b?[a+' '+sign+' '+part+' = '+first,first+' '+sign+' '+(b-part)+' = '+q.answer]:
      [a+' '+sign+' '+b+' = '+q.answer];
    root.querySelector('.model').innerHTML=lines.map((line,i)=>'<span class="step" style="--i:'+i+'">'+line+'</span>').join('');
  }
}

// 手指拖动和先选后点共用 from/to。拖动途中始终只有一个指针拥有控制权。
function connectInput(board, dispatch, read) {
  let pointer,ghost,chosen,blockClick=false;
  function select(i) {
    chosen=i;
    board.querySelectorAll('[data-from]').forEach(b=>b.classList.toggle('selected',Number(b.dataset.from)===i));
  }
  function cancel() {
    pointer=null;
    ghost?.remove();
    ghost=null;
    select(null);
  }
  board.addEventListener('pointerdown',e=>{
    if (!e.isPrimary || e.button!==0 || !read()) return;
    if (read().id==='han' && e.target.closest('.h-map')) return;
    const src=e.target.closest('[data-from]');
    if (!src && read().id!=='maze') return;
    if (src) select(Number(src.dataset.from));
    pointer={id:e.pointerId,x:e.clientX,y:e.clientY,src};
    if ((src&&!read().filter) || e.target.closest('.map')) board.setPointerCapture(e.pointerId);
  });
  board.addEventListener('pointermove', e=>{
    if (!pointer || pointer.id!==e.pointerId || !pointer.src) return;
    if (Math.hypot(e.clientX-pointer.x,e.clientY-pointer.y)<6 && !ghost) return;
    if (!ghost) {
      ghost=pointer.src.cloneNode(true);
      ghost.className=read()?.id==='puzzle' && read().goal===6?'ghost tall':'ghost';
      ghost.removeAttribute('data-from');
      ghost.setAttribute('aria-hidden','true');
      document.body.append(ghost);
    }
    ghost.style.left=e.clientX+'px';
    ghost.style.top=e.clientY+'px';
  });
  function step(direction) {
    const s=read();
    if (s?.id==='maze') dispatch({to:s.at+[-s.n,1,s.n,-1][direction]});
  }
  board.addEventListener('pointerup',e=>{
    if (!pointer || pointer.id!==e.pointerId) return;
    const dx=e.clientX-pointer.x,dy=e.clientY-pointer.y;
    pointer=null;
    if (ghost) {
      const target=document.elementFromPoint(e.clientX,e.clientY)?.closest('[data-to]');
      const from=chosen;
      blockClick=true;
      setTimeout(()=>blockClick=false,0);
      cancel();
      if (target && board.contains(target)) dispatch({from,to:Number(target.dataset.to)});
    } else if (Math.max(Math.abs(dx),Math.abs(dy))>18 && read()?.id==='maze') {
      step(Math.abs(dx)>Math.abs(dy)?(dx>0?1:3):(dy>0?2:0));
    }
  });
  board.addEventListener('pointercancel',cancel);
  board.addEventListener('click',e=>{
    const btn=e.target.closest('button');
    if (!btn || !read() || blockClick || read().id==='paint') return;
    if (read().id==='han' && btn.dataset.hact)return dispatch(btn.dataset.hact);
    if (read().id==='han' && btn.dataset.chest)return dispatch({openChest:btn.dataset.chest});
    if (btn.dataset.mark!==undefined) return dispatch({mark:Number(btn.dataset.mark)});
    if (btn.dataset.from!==undefined) {
      const from=Number(btn.dataset.from);
      if (read().filter) return dispatch({from,to:0});
      return select(from);
    }
    if (btn.dataset.step!==undefined) return step(Number(btn.dataset.step));
    const to=Number(btn.dataset.to);
    if (['sort','puzzle'].includes(read().id) && chosen==null) return hint();
    dispatch({from:chosen,to});
  });
  window.addEventListener('resize',cancel);
  return {cancel,select,step};
}
