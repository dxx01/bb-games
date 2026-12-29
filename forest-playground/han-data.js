'use strict';
// 以常用义项为准。录音编号稳定，不随关卡排序改变。独体字不拆解。
const hanBook=(()=>{
  const rows=[
    ['水','shuǐ',3,['水滴','喝水','河水'],'能流动，能给树浇水','drop',4,'水',1],
    ['木','mù',4,['木头','积木','树木'],'树，也指木材','log',4,'木',1],
    ['林','lín',2,['树林','竹林','林间'],'一片树木','grove',8,'木',1,'左右','木木'],
    ['森','sēn',1,['森林','大森林','森林公园'],'树木很多，很茂密','woods',12,'木',3,'品字','木木木'],
    ['日','rì',4,['日出','生日','节日'],'太阳','sun',4,'日',1],
    ['月','yuè',4,['月亮','月饼','弯月'],'夜空中的月亮','moon',4,'月',1],
    ['明','míng',2,['明亮','明天','聪明'],'有光，能看得清','lamp',8,'日',2,'左右','日月'],
    ['山','shān',1,['高山','爬山','火山'],'地面高高隆起的地方','peak',3,'山',1],
    ['石','shí',2,['石头','宝石','石子'],'坚硬的石块','rock',5,'石',1],
    ['火','huǒ',3,['火焰','火车','大火'],'燃烧时发出的光和热','flame',4,'火',1],
    ['苗','miáo',2,['树苗','花苗','禾苗'],'刚长出来的小植物','sprout',8,'艹',2,'上下','艹田'],
    ['鸟','niǎo',3,['小鸟','飞鸟','鸟窝'],'身上有羽毛的动物','bird',5,'鸟',1],
    ['清','qīng',1,['清澈','清水','清晨'],'水很透明，看得见水底','pond',11,'氵',3,'左右','氵青'],
    ['雨','yǔ',3,['雨点','下雨','雨伞'],'从云中落下的水滴','rain',8,'雨',2],
    ['目','mù',4,['双目','目光','节目'],'眼睛','eyes',5,'目',2],
    ['花','huā',1,['花朵','开花','花园'],'植物开出的花','bloom',7,'艹',2,'上下','艹化']
  ];
  const entries={},speech={};
  const suffixes=['','b','c'];
  rows.forEach(([char,pinyin,tone,words,meaning,image,strokes,radical,difficulty,structure='独体',parts=''],i)=>{
    const voice='hz-c'+i;
    const wordVoices=words.map((_,j)=>'hz-w'+i+suffixes[j]);
    entries[char]={char,pinyin,tone,word:words[0],words,meaning,image,voice,
      wordVoice:wordVoices[0],wordVoices,strokes,radical,difficulty,
      theme:'森林',structure,parts:[...parts]};
    speech[voice]=char;
    words.forEach((w,j)=>{speech[wordVoices[j]]=w;});
  });
  const tasks={
    park:'汉字乐园',water:'帮小恐龙找一找，哪个是水字呢？',pour:'点一下水壶，给小树浇水吧。',
    root:'你看，水渗进土里，树根就能吸到水啦。',picture:'看看图，找一找对应的字。',
    draw:'看看这个字，选出对应的图。',hear:'仔细听，找一找这个字。',listen:'听一听，选出对应的图。',
    word:'哪个词语里有这个字呢？',join:'把部件放进去，拼出这个字吧。',map:'滑一滑，带着小恐龙去找宝箱吧！',
    clue:'听一听，滑到对应的宝箱打开吧！',miss:'这里藏着小蘑菇，咱们再找找看吧！',
    find:'找到这个字。',chest:'打开宝箱，看看里面有什么！',yes:'找对啦！',look:'再看看这张图。',
    better:'拼好啦！',hunt:'汉字寻宝大冒险'
  };
  for(const [id,line] of Object.entries(tasks))speech['hz-'+id]=line;
  // 四张主题冒险地图融合先学后练、浇水、看字找图、听音辨字、拼拼乐与多宝箱线索寻宝。
  const maps=[
    {
      name:'小树坡',desc:'先认字 · 浇水 · 听音 · 拼字',
      chars:['水','木','鸟','花'],
      kinds:['water','draw','listen','join','word'],
      start:{x:13,y:72},
      spots:[
        {x:22,y:38,cover:'bush'},
        {x:42,y:68,cover:'cloud'},
        {x:56,y:28,cover:'cloud'},
        {x:74,y:64,cover:'bush'},
        {x:86,y:32,cover:'cloud'}
      ],
      clueSpots:[{x:24,y:32},{x:52,y:70},{x:80,y:32}],
      obstacles:[
        {x:34,y:44,r:5.2,kind:'tree'},
        {x:58,y:58,r:4.8,kind:'rock'},
        {x:70,y:26,r:5.2,kind:'tree'},
        {x:14,y:22,r:4.6,kind:'bush'}
      ],
      critters:[
        {x:28,y:76,kind:'flower'},
        {x:46,y:40,kind:'butterfly'},
        {x:64,y:76,kind:'flower'},
        {x:82,y:56,kind:'butterfly'}
      ]
    },
    {
      name:'月光林',desc:'认字 · 听音 · 双拼 · 宝箱',
      chars:['日','月','明','林'],
      kinds:['draw','hear','join','join','picture'],
      start:{x:12,y:50},
      spots:[
        {x:26,y:28,cover:'cloud'},
        {x:34,y:72,cover:'cloud'},
        {x:54,y:32,cover:'bush'},
        {x:70,y:70,cover:'cloud'},
        {x:86,y:34,cover:'cloud'}
      ],
      clueSpots:[{x:24,y:32},{x:52,y:70},{x:80,y:32}],
      obstacles:[
        {x:18,y:74,r:5.2,kind:'tree'},
        {x:48,y:60,r:4.8,kind:'rock'},
        {x:68,y:30,r:5.2,kind:'tree'},
        {x:85,y:68,r:4.8,kind:'bush'}
      ],
      critters:[
        {x:40,y:24,kind:'firefly'},
        {x:24,y:56,kind:'firefly'},
        {x:64,y:50,kind:'firefly'},
        {x:78,y:24,kind:'firefly'}
      ]
    },
    {
      name:'溪水边',desc:'听音 · 字词 · 拼字 · 寻宝',
      chars:['雨','山','石','清'],
      kinds:['listen','draw','word','join','clue'],
      start:{x:12,y:64},
      spots:[
        {x:22,y:30,cover:'cloud'},
        {x:42,y:68,cover:'bush'},
        {x:56,y:28,cover:'cloud'},
        {x:72,y:66,cover:'bush'},
        {x:86,y:34,cover:'cloud'}
      ],
      clueStart:{x:50,y:44},
      clueSpots:[{x:22,y:32},{x:52,y:72},{x:82,y:32}],
      obstacles:[
        {x:34,y:50,r:5.2,kind:'pond'},
        {x:66,y:44,r:5.2,kind:'pond'},
        {x:16,y:20,r:4.4,kind:'rock'},
        {x:84,y:74,r:4.8,kind:'tree'}
      ],
      critters:[
        {x:34,y:28,kind:'ripple'},
        {x:56,y:54,kind:'butterfly'},
        {x:76,y:26,kind:'ripple'},
        {x:24,y:76,kind:'flower'}
      ]
    },
    {
      name:'宝藏谷',desc:'听词 · 辨音 · 难拼 · 大寻宝',
      chars:['火','目','苗','森'],
      kinds:['words','hear','join','join','clue'],
      start:{x:50,y:52},
      spots:[
        {x:20,y:30,cover:'cloud'},
        {x:80,y:30,cover:'bush'},
        {x:20,y:72,cover:'bush'},
        {x:80,y:72,cover:'cloud'},
        {x:50,y:24,cover:'cloud'}
      ],
      clueStart:{x:50,y:52},
      clueSpots:[{x:22,y:28},{x:78,y:28},{x:22,y:74},{x:78,y:74}],
      obstacles:[
        {x:36,y:46,r:4.6,kind:'rock'},
        {x:64,y:46,r:4.6,kind:'bush'},
        {x:50,y:78,r:4.8,kind:'tree'}
      ],
      critters:[
        {x:34,y:26,kind:'butterfly'},
        {x:66,y:26,kind:'firefly'},
        {x:34,y:74,kind:'flower'},
        {x:66,y:74,kind:'flower'}
      ]
    }
  ];
  const modes={hunt:maps.map(m=>m.name)};
  return {entries,speech,tasks,modes,maps};
})();
if(typeof module!=='undefined')module.exports=hanBook;