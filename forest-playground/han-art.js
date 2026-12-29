'use strict';
// 原创矢量插画，所有路径随游戏打包。画纸、探索地图和识字卡共享同一套图案。
const hanArt=(()=>{
  const path=(d,fill='none',line='none',w=2)=>'<path d="'+d+'" fill="'+fill+'" stroke="'+line+'" stroke-width="'+w+'"/>';
  const oval=(x,y,a,b,f)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+a+'" ry="'+b+'" fill="'+f+'"/>';
  const dot=(x,y,r,f)=>oval(x,y,r,r,f);
  const group=(s,x,y,k=1,r=0)=>'<g transform="translate('+x+' '+y+') scale('+k+') rotate('+r+')">'+s+'</g>';
  const shades={leaf:['#ddf663','#48b05c'],sky:['#d9faff','#92dff8'],sea:['#7cede5','#3585e1'],gold:['#ffed7d','#ff9938'],
    red:['#ffb69c','#f25752'],night:['#37427e','#759ae8'],green:['#a8f8c6','#26b597'],earth:['#d6965b','#aa6138']};
  const grad=k=>'url(#hz-'+k+')';
  function init(){
    const ns='http://www.w3.org/2000/svg';
    const holder=document.createElementNS(ns,'svg');
    holder.setAttribute('aria-hidden','true');holder.style.cssText='position:absolute;width:0;height:0;overflow:hidden';
    holder.innerHTML='<defs>'+Object.entries(shades).map(([id,[a,b]])=>
      '<linearGradient id="hz-'+id+'" x1="0" y1="0" x2="0" y2="1"><stop stop-color="'+a+'"/><stop offset="1" stop-color="'+b+'"/></linearGradient>').join('')+'</defs>';
    document.body.prepend(holder);
  }
  const svg=(body,box='0 0 100 100',cls='')=>'<svg class="h-art '+cls+'" viewBox="'+box+'" aria-hidden="true">'+body+'</svg>';
  const cocoa='#663826',cream='#fff4c5',green='#359354',blue='#3d9fd2';
  const face=(x,y,k=1)=>group(dot(-10,0,3,cocoa)+dot(10,0,3,cocoa)+dot(-11,-1,1,'white')+dot(9,-1,1,'white')+
    oval(-15,5,4,2,'#ff997f')+oval(15,5,4,2,'#ff997f')+path('M-4 4Q0 10 4 4','none',cocoa,2),x,y,k);
  const shine=path('M50 0Q50 11 60 12Q50 12 50 24Q49 12 40 12Q50 11 50 0','#fffbd5');
  const stars=group(shine,3,19,.46)+group(shine,54,58,.65)+group(shine,33,6,.8);
  const cloud=path('M13 41C0 37 5 19 21 20C24 -3 56 -5 64 15C83 9 99 39 78 41Z','#fff');
  const ground=path('M0 77Q50 61 100 77V100H0Z','#acd960')+path('M0 84Q32 94 100 78V100H0Z','#78c85e');
  const drop=path('M50 5C41 25 16 44 16 64A34 33 0 0 0 84 64C84 44 59 25 50 5',grad('sea'),'#297fc0',2.5)+
    path('M28 58Q30 49 40 39','none','white',6)+face(51,67,1.15);
  const tree=path('M42 97L46 47H56L59 97Z','#a96137')+path('M51 70L34 55M53 63L66 50','none','#a96137',5)+
    path('M47 65C32 80 7 65 12 49Q10 34 26 31C25 0 73 -2 75 28C106 39 86 79 60 68Q52 65 47 65',grad('leaf'),'#429957',2.5)+
    path('M33 25Q38 14 51 15','none','#f3ff9e',6)+dot(27,49,4,'#fc8661')+dot(68,38,4,'#ffe858')+dot(58,56,3,'#ff9565');
  const hill=path('M-4 89L35 16Q42 5 49 16L93 89Z','#577dc0')+path('M24 37L36 15Q42 6 49 16L64 40L50 33L40 42L34 34Z','white');
  const rays=Array.from({length:10},(_,i)=>'<path d="M50 8V15" stroke="#ffab38" stroke-width="5" transform="rotate('+36*i+' 50 50)"/>').join('');
  const sun=rays+dot(50,50,28,grad('gold'))+face(50,49,1.25);
  const bloom=path('M50 42V91M50 80Q31 78 25 64Q42 60 50 80M52 87Q57 63 80 68Q70 84 52 87',green,green,4)+
    Array.from({length:7},(_,i)=>'<ellipse cx="50" cy="21" rx="13" ry="17" fill="'+grad('red')+'" transform="rotate('+i*360/7+' 50 40)"/>').join('')+dot(50,40,17,'#ffdd54')+face(50,39,.7);
  const sprout=oval(50,84,40,10,'#b67745')+path('M47 82Q44 50 64 33','none',green,6)+
    path('M49 55Q5 60 8 22Q46 18 49 55M53 41Q55 5 94 8Q95 45 53 41',grad('leaf'),green,2)+
    path('M23 35L45 52M78 21L57 38','none',green,3);
  const stone=path('M7 75L14 45L34 23L71 20L92 51L95 80L25 88Z','#75849e','#55617d',2)+
    path('M14 45L34 23L71 20L86 41L37 57Z','#bdc9d8')+path('M14 45L37 57L25 88L7 75Z','#98aac1')+face(58,65,1.2);
  const eye=oval(0,0,21,27,'white')+oval(1,1,14,19,cocoa)+dot(-4,-7,6,'white')+dot(6,6,3,'#ffdb9c');
  const dino=path('M23 71Q15 79 2 66Q3 91 36 89M16 37L10 24L24 25L25 10L39 17L49 4L59 17L72 9L74 27','#ffb842',cocoa,2.5)+
    path('M30 52Q9 78 23 91Q35 101 43 93L57 94Q71 102 75 88L65 59',grad('green'),cocoa,2.6)+oval(49,80,17,13,cream)+
    path('M28 69Q7 53 12 72Q20 86 30 77M67 67Q84 51 83 69Q75 84 67 76','#58d4ae',cocoa,2.6)+
    path('M16 48C8 0 85 -2 85 42Q102 62 80 68Q21 84 16 48',grad('green'),cocoa,2.8)+
    oval(56,56,30,13,cream)+group(eye,37,37,.39)+group(eye,70,35,.39)+oval(27,49,7,4,'#ff9b81')+oval(81,46,6,4,'#ff9b81')+
    path('M43 53Q56 59 69 52C68 69 47 72 43 53','#923b35',cocoa,2)+oval(56,62,6,3,'#ff9893')+dot(50,48,1.5,cocoa)+dot(59,48,1.5,cocoa)+
    dot(44,21,4,'#48bc98')+dot(53,20,2,'#48bc98');
  const images={
    drop,log:group(path('M18 26H69A20 25 0 0 1 69 76H18Z','#ae5e2d',cocoa,2)+
      path('M25 36H68M53 48H82M32 64H68','none','#ed9955',5)+oval(23,51,19,25,'#ffd47d')+oval(23,51,13,18,'#c78043')+
      oval(23,51,10,15,'#ffe596')+oval(23,51,4,8,'#c78043'),-12,20,1,-17),
    grove:ground+group(tree,0,9,.81)+group(tree,41,29,.61),
    woods:ground+[[0,1],[26,-7],[50,2],[-9,24],[45,23],[12,19]].map(([x,y],i)=>group(tree,x,y,i<3?.56:.75)).join(''),
    sun:sun+path('M0 76Q25 64 50 77T100 77V100H0Z','#529c71')+group(cloud,4,8,.35),
    moon:path('M71 9C-13 3 0 109 76 87Q95 76 96 57Q39 80 71 9',grad('gold'))+stars+face(36,49,.83),
    lamp:rays+path('M37 76C36 65 22 60 22 43A28 28 0 1 1 78 43C78 60 64 65 63 76Z',grad('gold'))+
      path('M39 78H61M40 85H60M47 92H53','none',cocoa,6)+face(50,45)+stars,
    peak:group(hill,28,22,.73)+hill+ground+group(cloud,53,11,.49),
    rock:ground+stone,flame:path('M40 5Q68 22 65 49Q75 44 77 30C130 114 -15 116 20 38Q30 44 32 49Q46 37 40 5',grad('red'),'#d84d28',2)+
      path('M46 37Q98 87 51 92Q17 89 46 37',grad('gold'))+face(51,66,.86),
    sprout,bird:path('M28 55L4 42L8 63Q17 70 31 70M44 77L41 89H49M60 78L58 89H65','#ffd763',cocoa,3)+
      path('M51 22Q40 6 58 15C95 11 98 80 54 81Q26 88 18 55Q34 56 35 38Q37 27 51 22',grad('sea'),'#335480',2)+
      oval(62,62,16,13,cream)+oval(34,57,15,11,'#337ecc')+dot(68,36,6,cocoa)+dot(69,34,2,'white')+path('M82 39L98 46L82 52Z','#ffab30'),
    pond:ground+path('M-2 53Q26 45 50 54T102 53V100H-2Z','#5bdacf')+group(stone,7,58,.37)+group(stone,53,47,.53)+
      path('M0 50Q20 40 40 50T80 50L100 48M12 61H36M43 89H62','none','#fff',4)+stars,
    rain:group(cloud,1,8,1.05)+[13,33,53,73].map((x,i)=>path('M'+x+' '+(i%2?66:59)+'l-5 15','none',blue,6)).join(''),
    eyes:group(eye,26,51)+group(eye,74,51)+path('M14 20Q22 12 33 16M67 16Q78 11 86 19','none',cocoa,4),bloom
  };
  const img=(c,cls='')=>{
    const id=hanBook.entries[c].image;
    const bg=['lamp','moon'].includes(id)?grad('night'):id==='eyes'?'#ffdc8a':grad('sky');
    return svg('<rect width="100" height="100" rx="16" fill="'+bg+'"/>'+images[id],'0 0 100 100',cls);
  };
  // 先出现可辨认的字形，再在相同的位置长出树木或浮现图案。用作联想记忆。
  const associate=c=>{
    const trees={木:[[50,50]],林:[[30,46],[68,56]],森:[[50,24],[26,64],[74,64]]}[c];
    const glyphs=(trees||[[50,50]]).map(([x,y])=>
      '<text text-anchor="middle" fill="#6a3b22" x="'+x+'" y="'+(y+(trees?.length>1?12:23))+'" font-size="'+
      (trees?.length>1?34:62)+'">'+(trees?'木':c)+'</text>').join('');
    const fade=trees?trees.map(([x,y],i)=>'<g class="h-sapling" style="animation-delay:'+(i*.13+.35)+'s">'+
      group(tree,x-(trees.length===1?41:22),y-(trees.length===1?43:22),trees.length===1?.82:.45)+'</g>').join(''):'';
    return '<span class="h-association">'+img(c)+svg('<g class="h-trace">'+glyphs+'</g>'+fade,'0 0 100 100','h-memory')+'</span>';
  };
  const chest=svg('<g class="h-lid">'+path('M9 47V37Q9 22 24 22H76Q91 22 91 37V47Z',grad('red'),cocoa,4)+
    path('M24 24V46M76 24V46','none','#ffda56',7)+'</g>'+path('M10 47H90V81Q90 87 84 87H16Q10 87 10 81Z',grad('gold'),cocoa,4)+
    path('M24 51V82M76 51V82','none','#ffed7d',7)+dot(50,56,11,cream)+path('M50 53V60','none',cocoa,5)+stars,'0 0 100 100','h-box');
  const can=path('M59 33C95 -7 101 63 67 68M29 51L6 35L3 43L34 80','#79d4ef','#256a97',5)+
    path('M23 31H73V80Q48 92 23 80Z',grad('sea'),'#256a97',3)+oval(48,31,25,7,'#185e9f')+face(47,58,1.13);
  const trail=path('M0 0H440V270H0Z',grad('sky'))+group(cloud,8,12,.84)+group(cloud,300,4,.6)+
    path('M0 125Q142 50 241 132Q354 56 440 90V270H0Z','#9ed870')+
    path('M0 133Q130 160 260 124Q370 115 440 157V270H0Z','#6cc164');
  const scene=pouring=>svg(trail+path('M0 167Q100 160 440 167V270H0Z',grad('earth'))+
    path('M0 164H440','none','#4c9d48',10)+
    Array.from({length:31},(_,i)=>oval(10+(i*107)%418,177+(i*71)%86,4+i%3,2.5,'#90522f65')).join('')+
    '<g class="h-branches">'+group(tree,43,1,1.74)+face(130,82,1.7)+'</g>'+
    path('M131 165Q131 193 80 213M131 170Q136 197 157 243M131 169Q155 203 211 208M171 199L189 222M134 201L119 229M94 206L85 228','none','#ffdb97',8)+
    group(dino,286,19,1.45)+group(bloom,8,102,.61)+group(sprout,372,108,.6)+
    '<g class="h-can">'+group(can,213,63,.99)+'</g>'+
    (pouring?'<g class="h-flow"><path d="M222 88Q184 87 191 161" stroke="#288ddc" stroke-width="9" stroke-dasharray="9 14"/>'+
      '<path d="M191 161L192 202Q162 207 131 166" stroke="#97efff" stroke-width="7" stroke-dasharray="6 12"/></g>':''),
    '0 0 440 270','h-scene'+(pouring?' h-watered':''));
  // 地图障碍物：圆润绘本风大树、青苔圆石、波光池塘、浆果灌木丛。
  const obstacle=kind=>{
    if(kind==='tree')return svg(oval(50,86,31,10,'#2c643440')+group(tree,4,4,.92));
    if(kind==='rock')return svg(oval(50,84,36,11,'#3a4c3b44')+
      path('M13 78Q11 43 37 26Q71 18 87 51Q93 74 72 82Q34 88 13 78Z','#98a8bc','#5d6d82',3)+
      path('M25 46Q40 27 65 32Q46 47 26 53Z','#cad6e4')+
      path('M22 72Q32 60 44 69Q36 78 22 72Z','#74bf68'));
    if(kind==='pond')return svg(oval(50,55,44,30,'#e8f8cf')+oval(50,55,39,25,grad('sea'))+
      oval(38,48,17,7,'#ffffff66')+path('M58 64Q68 58 78 65','none','#ffffffaa',3)+
      oval(24,62,9,6,'#62c95d')+path('M24 62L30 58','none','#2d7a36',2));
    return svg(oval(50,82,38,12,'#2c643440')+
      path('M15 74C6 52 24 31 44 37C54 19 84 27 83 52C98 63 87 82 65 81H29Q19 82 15 74Z',grad('leaf'),'#3a8d4d',3)+
      dot(34,54,4.5,'#ff7266')+dot(60,48,4,'#ffd84d')+dot(71,66,4,'#ff8a73')+dot(45,67,3.5,'#fff2a6'));
  };
  // 轻迷雾与可拨开的草丛遮罩，隐约透出星光吸引小朋友滑动探索。
  const fog=kind=>{
    if(kind==='bush')return svg(
      '<g class="h-fog-l">'+path('M4 76C-2 46 18 24 46 34L54 78Q28 92 4 76Z','#52b85f','#2e7e3e',2.5)+dot(24,56,4,'#ff947c')+'</g>'+
      '<g class="h-fog-r">'+path('M96 76C102 46 82 24 54 34L46 78Q72 92 96 76Z','#73d169','#398e46',2.5)+dot(74,54,4,'#ffe45e')+'</g>'+
      group(shine,35,24,.55),'0 0 100 100','h-fog-svg');
    return svg(
      '<g class="h-fog-l">'+path('M6 68C-4 62 2 34 26 36C30 14 58 14 62 36L60 72Z','#fffdf4f0','#e4eff5',2)+'</g>'+
      '<g class="h-fog-r">'+path('M94 68C104 60 96 32 72 34C66 12 38 14 38 38L40 72Z','#eef9fff2','#d3e8f2',2)+'</g>'+
      group(shine,38,44,.6)+group(shine,60,26,.42),'0 0 100 100','h-fog-svg');
  };
  // 环境彩蛋互动点：小花、蝴蝶、萤火虫、水面涟漪。
  const critter=kind=>{
    if(kind==='flower')return svg(path('M50 56V90','none','#3d9a4d',5)+
      Array.from({length:6},(_,i)=>'<ellipse cx="50" cy="30" rx="11" ry="15" fill="'+(i%2?'#ff8ca8':'#ffadc0')+'" transform="rotate('+i*60+' 50 48)"/>').join('')+dot(50,48,12,'#ffe157'));
    if(kind==='butterfly')return svg(
      oval(33,44,18,22,'#ffcf4d')+oval(67,44,18,22,'#ffcf4d')+oval(35,66,13,15,'#ff9457')+oval(65,66,13,15,'#ff9457')+
      oval(50,54,6,22,cocoa)+path('M48 34Q40 16 32 18M52 34Q60 16 68 18','none',cocoa,2.5));
    if(kind==='firefly')return svg(dot(50,50,24,'#fff48f66')+dot(50,50,12,'#ffef66')+dot(50,50,6,'#fffde0'));
    return svg('<circle cx="50" cy="50" r="14" fill="none" stroke="#ffffffcc" stroke-width="4"/><circle cx="50" cy="50" r="30" fill="none" stroke="#ffffff88" stroke-width="3"/>');
  };
  const mushroom=()=>svg(oval(50,84,26,8,'#684a3833')+
    path('M37 54H63L67 84H33Z','#fff1d6',cocoa,3)+
    path('M14 58C14 14 86 14 86 58Z',grad('red'),cocoa,3.5)+
    dot(34,36,6,'#fff4d8')+dot(62,33,7,'#fff4d8')+dot(50,47,5,'#fff4d8')+
    dot(43,66,3,cocoa)+dot(57,66,3,cocoa)+path('M45 73Q50 78 55 73','none',cocoa,2.5));
  // 地图站点的玩法线索图标，一眼能看出宝箱里藏的是浇水、认字、听音还是拼字。
  const stationIcon=kind=>{
    if(kind==='water')return svg(group(can,6,8,.88));
    if(kind==='listen'||kind==='hear'||kind==='words')return svg(
      dot(50,50,38,'#d7f4ff')+path('M24 41H39L56 26V74L39 59H24Z','#31a3d8','#206d99',3)+
      path('M66 39Q77 50 66 61M74 29Q92 50 74 71','none','#2894cc',5));
    if(kind==='join')return svg(
      '<rect x="14" y="18" width="33" height="64" rx="10" fill="#ffd966" stroke="#c97d28" stroke-width="4"/>'+
      '<rect x="53" y="18" width="33" height="64" rx="10" fill="#a8eb7f" stroke="#47963d" stroke-width="4"/>'+
      path('M31 50H69M50 31V69','none','#fff',5));
    if(kind==='clue')return chest;
    return svg('<rect x="18" y="16" width="64" height="68" rx="12" fill="#fff7da" stroke="#d59442" stroke-width="4"/>'+
      '<text x="50" y="64" text-anchor="middle" font-size="44" font-weight="700" fill="#6b3b22">字</text>');
  };
  const zoneCover=level=>{
    if(level===0)return svg('<rect width="100" height="100" rx="22" fill="#b8f09c"/>'+group(tree,0,10,.76)+group(can,44,44,.52)+group(bloom,58,6,.36));
    if(level===1)return svg('<rect width="100" height="100" rx="22" fill="#3a4c91"/>'+group(images.moon,2,2,.72)+stars+group(tree,42,32,.56));
    if(level===2)return svg('<rect width="100" height="100" rx="22" fill="#89e4fa"/>'+path('M0 58Q35 44 65 60T100 56V100H0Z','#45c6cf')+group(hill,10,8,.6)+group(images.rain,50,6,.42));
    return svg('<rect width="100" height="100" rx="22" fill="#ffe188"/>'+group(hill,-4,8,.55)+group(chest,36,34,.6)+stars);
  };
  const badge=id=>svg(({change:tree,ear:images.bird,hunt:dino,build:group(tree,-5,0,.81)+group(tree,37,15,.7),water:can,hero:dino})[id]);
  return {init,img,scene,badge,associate,chest,obstacle,fog,critter,mushroom,stationIcon,zoneCover};
})();