'use strict';
// 每块颜色都对应一个闭合的矢量区域，同一份轮廓用于画纸、选图和作品预览。
const drawingBook=(()=>{
  const pages={};
  const red='#ff5756',orange='#ff982e',gold='#ffcf35',cream='#fff0ae',pink='#ff8caf',
    iris='#aa81f8',blue='#4492f6',sky='#94e3ff',aqua='#34d3cc',mint='#84da69',
    green='#34af79',tan='#b46c42',ink='#382e43',white='#ffffff';
  const palette=[red,orange,gold,mint,green,aqua,sky,blue,iris,pink,tan];
  const names=['红','橙','黄','浅绿','绿','青','天蓝','蓝','紫','粉','棕'];
  function page(id,title,draw){
    const shapes=[],colors=[];
    function region(geometry,color){
      const i=colors.push(color)-1;
      shapes.push({geometry,i});
    }
    const decor=html=>shapes.push({html});
    const p=(d,color)=>region('path d="'+d+'"',color);
    const c=(cx,cy,r,color)=>region('circle cx="'+cx+'" cy="'+cy+'" r="'+r+'"',color);
    const e=(cx,cy,rx,ry,color)=>region('ellipse cx="'+cx+'" cy="'+cy+'" rx="'+rx+'" ry="'+ry+'"',color);
    const box=(x,y,w,h,r,color)=>region('rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'"',color);
    const line=(d,w=5,color=ink)=>decor('<path fill="none" d="'+d+'" stroke="'+color+'" stroke-width="'+w+'"/>');
    const dot=(x,y,r,color=ink)=>decor('<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+color+'" stroke="none"/>');
    function eye(x,y,r=11){ dot(x,y,r);dot(x-r*.27,y-r*.33,r*.35,white); }
    function smile(x,y,w=20){line('M'+(x-w)+' '+y+' q'+w+' '+(w*1.35)+' '+(w*2)+' 0');}
    function face(x,y,d=37,r=11){
      eye(x-d,y,r);eye(x+d,y,r);smile(x,y+7,r*1.2);
      for(const side of [-1,1])line('M'+(x+side*d*1.28-5)+' '+(y+16)+' h10',9,'#ff9a99');
    }
    function star(x,y,r,col=gold){
      p(Array.from({length:10},(_,i)=>{
        const a=i*Math.PI/5,b=i%2?r*.56:r;
        return (i?' L':'M')+Math.round(x+Math.sin(a)*b)+' '+Math.round(y-Math.cos(a)*b);
      }).join('')+'Z',col);
    }
    function cloud(x,y){
      p('M'+x+' '+y+' a17 17 0 0 1 2 -34 a26 26 0 0 1 51 -1 a17.5 17.5 0 1 1 0 35 Z',white);
    }
    function sun(x,y,r=29){
      for(let i=0;i<8;i++){
        const a=i*Math.PI/4,b=Math.cos(a),d=Math.sin(a);
        line('M'+(x+b*(r+10))+' '+(y+d*(r+10))+' l'+(b*9)+' '+(d*9),5);
      }
      c(x,y,r,gold);eye(x-10,y-3,4);eye(x+10,y-3,4);smile(x,y+4,6);
    }
    function meadow(){
      p('M-6 317 Q84 250 195 318 Q287 259 406 312 V410 H-6Z',mint);
      line('M18 352 l9 9 5 -14 M347 367 l8 -13 6 10 M297 378 l7 -9',4);
    }
    function wheel(x,y){
      c(x,y,45,'#746782');c(x,y,25,sky);dot(x,y,7);line('M'+(x-29)+' '+(y-8)+' q4 -13 14 -17',5,white);
    }
    // 天空也能着色，装饰线和表情不会挡住下面的颜色块。
    box(-8,-8,416,416,0,'#c7f3ff');
    draw({p,c,e,box,line,dot,eye,face,smile,star,sun,cloud,meadow,wheel});
    function svg(fills=colors,live=false){
      const content=shapes.map(({geometry,html,i})=>{
        if(html)return html;
        const target=live?' data-area="'+i+'" role="button" tabindex="0" aria-label="区域 '+(i+1)+'"':'';
        return '<'+geometry+target+' fill="'+(fills[i]||white)+'"/>';
      }).join('');
      return '<svg class="drawing" viewBox="0 0 400 400" aria-label="'+title+'" stroke="'+ink+'" stroke-linecap="round" stroke-linejoin="round" stroke-width="5.5">'+content+'</svg>';
    }
    pages[id]={title,colors,svg};
  }
  page('dino','小恐龙',({p,c,e,line,dot,face,cloud,sun,meadow})=>{
    sun(333,62);cloud(40,87);meadow();
    for(const [x,y,r] of [[133,120,27],[111,160,25],[106,202,22],[86,245,19]])c(x,y,r,orange);
    p('M174 158 C83 185 146 304 39 243 Q11 225 25 270 Q69 366 210 348 Q297 342 265 239 L246 165Z',mint);
    e(210,282,58,62,cream);line('M171 280 q34 10 76 0 M181 308 q27 8 56 0',4);
    p('M122 160 C115 85 192 53 258 85 Q300 100 303 140 C385 169 328 258 204 234 Q126 218 122 160Z',mint);
    face(228,157,61,14);dot(261,181,4);dot(276,180,4);
    p('M145 234 Q208 241 184 271 Q158 286 139 260Z',mint);
    p('M269 230 Q313 251 288 268 Q263 283 249 249Z',mint);
    e(142,323,40,39,mint);e(274,323,40,39,mint);
    for(const x of [142,274]){line('M'+(x-17)+' 350 v-11 m15 15 v-13 m15 11 v-11',4);}
    line('M157 118 q16 -18 38 -20',8,white);
  });
  page('car','小赛车',({p,c,box,line,face,wheel,sun,cloud})=>{
    cloud(44,91);sun(315,69);
    p('M-8 250 Q55 165 183 236 Q334 162 408 232 V408 H-8Z',mint);
    box(-8,279,416,130,0,'#918cbd');
    line('M16 361 h70 M161 361 h79 M316 361 h68',10,white);
    p('M60 223 L96 148 Q113 108 175 108 H223 Q260 109 287 153 L322 218Z',red);
    p('M108 194 L126 152 Q136 132 172 132 H217 Q245 132 257 153 L280 194Z',sky);
    line('M152 147 l-19 31 m44 -29 l-21 30',6,white);
    box(34,194,332,102,38,red);
    box(52,221,56,39,19,cream);box(291,221,56,39,19,cream);
    face(200,231,46,13);wheel(105,294);wheel(294,294);
  });
  page('rocket','小火箭',({p,c,line,star,face})=>{
    star(66,64,31);star(332,177,26);star(50,246,19);star(338,342,23);
    c(315,66,36,iris);line('M284 61 C220 104 377 63 365 48 Q363 43 346 46',7);
    p('M155 274 Q150 328 200 381 Q249 333 245 274Z',orange);
    p('M180 282 Q166 307 200 348 Q234 306 220 282Z',gold);
    p('M142 171 Q62 218 82 320 Q111 279 166 265Z',red);
    p('M258 171 Q338 218 318 320 Q289 279 234 265Z',red);
    p('M200 28 Q100 116 136 267 Q200 286 264 267 Q300 116 200 28Z',cream);
    p('M200 28 Q170 52 148 105 Q200 121 252 105 Q230 52 200 28Z',red);
    p('M132 244 Q200 259 268 244 L258 285 H142Z',blue);
    c(200,174,52,blue);c(200,174,39,sky);face(200,172,19,7);
    line('M180 83 Q186 70 197 61',6,white);
  });
  page('butterfly','花蝴蝶',({p,c,e,face,line,star})=>{
    for(const k of [-1,1]){
      const wing=(d,col)=>p(d.replace(/(\d+) (\d+)/g,(_,x,y)=>(k===1?400-x:x)+' '+y),col);
      wing('M181 207 C78 151 21 226 52 304 C87 383 160 331 187 282Z',pink);
      wing('M178 162 C95 7 1 54 27 161 C45 229 118 236 184 214Z',iris);
      e(200+94*k,149,44,41,gold);c(200+88*k,279,28,aqua);
      line('M200 136 Q'+(200+8*k)+' 73 '+(200+40*k)+' 51');
      c(200+42*k,48,18,orange);
    }
    e(200,248,33,78,orange);
    line('M168 234 Q200 244 232 234 M170 271 Q200 281 230 271',5);
    c(200,162,54,gold);face(200,158,25,9);
    star(33,362,17);star(366,57,19);
  });
  page('robot','小机器人',({p,c,box,line,face,star})=>{
    star(54,75,21);star(347,300,25);star(333,89,16,orange);
    for(const k of [-1,1]){
      box(176+48*k,288,48,65,15,sky);
      box(161+52*k,343,78,36,17,blue);
      box(181+k*131,122,38,66,15,orange);
    }
    line('M160 214 v24 M240 214 v24');
    line('M200 92 V52',9);c(200,45,22,red);
    p('M130 235 Q69 213 49 264 L66 293 Q91 269 139 277Z',aqua);
    p('M268 237 Q322 260 332 200 L367 204 Q370 298 267 283Z',aqua);
    c(51,283,27,orange);c(350,192,27,orange);
    box(123,225,154,92,26,blue);
    box(86,82,228,138,43,blue);box(107,103,186,96,32,sky);
    face(200,143,47,14);
    p('M200 293 C122 251 188 228 200 258 C212 228 278 251 200 293Z',red);
  });
  page('fish','泡泡鱼',({p,c,e,line,eye,smile})=>{
    for(const [x,y,r] of [[46,145,13],[77,100,20],[44,44,16],[319,64,25]]){c(x,y,r,sky);line('M'+(x-6)+' '+(y-5)+' l4 -4',4,white);}
    p('M-6 345 Q89 295 202 349 Q323 297 406 335 V407 H-6Z',cream);
    p('M68 348 Q8 334 30 266 Q55 303 65 306 Q53 248 93 252 Q98 318 68 348Z',mint);
    p('M311 350 Q281 322 302 281 Q316 306 321 313 Q328 267 374 269 Q363 333 311 350Z',green);
    p('M125 144 Q176 36 261 84 Q233 133 245 160Z',red);
    p('M272 202 Q354 109 379 126 Q399 177 368 211 Q397 249 372 289 Q324 287 272 226Z',orange);
    e(182,204,136,96,orange);
    p('M142 112 Q216 202 144 296 Q178 306 204 298 Q273 200 201 109 Q168 105 142 112Z',cream);
    p('M247 120 Q310 195 248 288 Q331 250 316 184 Q307 144 247 120Z',pink);
    p('M170 213 Q244 178 231 249 Q201 271 170 213Z',gold);
    eye(112,179,18);smile(86,215,16);line('M113 209 h14',11,pink);
  });
  page('ship','小帆船',({p,c,line,face,cloud,sun})=>{
    sun(74,70);cloud(280,84);
    line('M200 54 V260',10);
    p('M200 35 L271 58 L200 81Z',red);
    p('M177 86 Q69 143 53 226 L177 226Z',gold);
    p('M222 96 L340 225 H222Z',aqua);
    p('M222 162 L277 225 H222Z',blue);
    p('M30 250 H370 Q342 321 256 337 L130 337 Q61 324 30 250Z',red);
    for(const x of [96,304])c(x,279,17,sky);
    face(200,278,38,11);
    p('M-7 311 Q48 352 102 311 Q153 352 204 311 Q251 352 302 311 Q357 352 407 311 V409 H-7Z',aqua);
    p('M-7 352 Q48 395 102 352 Q153 395 204 352 Q251 395 302 352 Q357 395 407 352 V409 H-7Z',blue);
  });
  page('castle','梦幻城堡',({box,c,p,line,dot,cloud,meadow})=>{
    cloud(47,99);cloud(311,81);meadow();
    line('M200 101 V26',7);p('M200 22 L260 43 L200 63Z',red);
    box(115,138,170,190,8,cream);
    p('M100 155 L200 64 L300 155Z',iris);c(200,194,23,sky);
    for(const x of [80,320]){
      box(x-41,192,82,145,9,pink);
      p('M'+(x-53)+' 197 l53 -82 53 82Z',red);
      box(x-17,225,34,57,15,blue);
      line('M'+(x-38)+' 307 h25 m23 9 h25',4);
    }
    p('M151 338 V278 A49 49 0 0 1 249 278 V338Z',orange);
    line('M200 232 V336');dot(179,293,6);dot(221,293,6);
    p('M151 338 H249 L304 406 H96Z',gold);
  });
  page('balloon','热气球',({p,box,line,cloud,face,star})=>{
    cloud(33,269);cloud(303,311);star(46,63,19);star(344,60,24);
    line('M157 247 L171 317 M243 247 L229 317',7);
    p('M200 31 C60 31 43 181 157 263 H243 C357 181 340 31 200 31Z',red);
    p('M200 31 C113 33 108 187 172 263 H228 C292 187 287 33 200 31Z',gold);
    p('M200 31 C159 57 181 220 193 262 H207 C219 220 241 57 200 31Z',pink);
    box(145,245,110,30,13,blue);
    p('M144 309 H256 L244 369 H156Z',orange);face(200,335,26,8);
    box(139,292,122,22,11,tan);
  });
  page('cat','小花猫',({p,c,e,box,line,face,dot})=>{
    p('M-6 315 Q160 273 406 312 V406 H-6Z',aqua);
    p('M255 281 Q345 317 332 238 C314 165 394 193 374 270 Q360 359 256 333Z',orange);
    line('M335 238 l37 -12 M334 261 l40 7',5);
    e(197,270,110,86,orange);e(197,276,68,73,cream);
    p('M85 113 Q72 63 81 34 Q100 19 161 75 Q200 65 238 75 Q305 14 320 34 Q329 66 316 116 C395 276 17 276 85 113Z',orange);
    p('M101 91 L96 55 L133 82Z',pink);p('M268 82 L304 55 L300 91Z',pink);
    line('M180 81 l3 19 M200 77 v31 M220 81 l-3 19',6);
    face(200,141,56,15);dot(200,157,8);
    line('M103 151 L51 142 M102 166 L47 177 M298 151 L349 142 M297 166 L351 178',4);
    box(129,224,137,27,13,red);c(197,255,20,gold);
    e(130,330,43,29,cream);e(264,330,43,29,cream);
    line('M119 353 v-11 m21 11 v-11 M254 353 v-11 m21 11 v-11',4);
  });
  page('train','小火车',({box,c,p,line,cloud,meadow,eye,smile})=>{
    cloud(60,90);meadow();
    line('M0 357 H400',10);
    for(const x of [32,98,164,230,296,362])line('M'+x+' 370 h25',10);
    box(205,103,131,184,14,orange);
    box(185,76,174,40,16,red);box(231,139,78,67,13,sky);
    line('M270 140 V205');box(87,123,58,84,10,blue);box(72,114,88,36,12,red);
    p('M49 280 V235 Q49 190 89 190 H212 V282Z',aqua);
    eye(98,226,11);eye(165,226,11);smile(131,236,13);
    box(26,261,348,44,14,red);
    for(const x of [88,186,292]){c(x,311,39,blue);c(x,311,18,gold);}
    line('M88 311 H292',8);
    c(163,66,13,white);c(200,40,19,white);
  });
  page('ice','冰淇淋',({p,c,line,face,star})=>{
    star(62,74,24);star(332,93,19);star(69,306,18);star(310,313,23);
    p('M93 200 H307 L217 357 Q200 387 183 357Z',gold);
    line('M137 271 l55 -56 M161 311 l95 -96 M184 351 l78 -80 M263 271 l-55 -56 M239 311 l-95 -96 M216 351 l-78 -80',4);
    p('M102 209 C51 173 100 80 153 87 Q209 38 257 95 C310 99 344 183 296 212Z',pink);
    p('M91 171 Q54 199 86 222 Q117 241 137 210 Q146 261 188 232 Q201 224 211 209 Q223 244 255 222 Q289 250 318 217 Q333 191 304 170Z',cream);
    c(191,66,32,red);line('M190 44 q3 -30 42 -28',6);face(199,136,42,12);
  });
  // 星空的底色与其他页面分开设定。
  pages.rocket.colors[0]='#736aca';
  pages.ice.colors[0]='#ffe2ee';
  pages.butterfly.colors[0]='#ffefb9';
  pages.robot.colors[0]='#e4e2ff';
  return {pages,palette,names};
})();
if(typeof module!=='undefined')module.exports=drawingBook;
