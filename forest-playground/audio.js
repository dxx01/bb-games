'use strict';

const prompts={
  ...selectionLabels,
  ...hanBook.speech,
  paint:'先选个颜色，再点一下想涂的地方吧。',
  puzzle:'你看，这块拼图放哪儿呀？',
  pairs:'翻翻看，哪两张是一样的？',
  color:'颜色一样的，放在一起吧。',
  shape:'按形状，分一分吧。',
  size:'一样大的，放在一起。',
  animals:'小动物都躲在哪儿了？',
  fruits:'来，找找看，哪些是水果？',
  both:'颜色和形状，都要一样哦。',
  exit:'走，咱们去找宝箱！',
  key:'先去找钥匙吧。',
  gem:'咱们先去拿星星吧。',
  count:'数一数，有几个呀？',
  match:'看数字，选出一样多的那一组。',
  more:'你看，哪边多一点？',
  less:'那哪边少一点呢？',
  plus:'加起来是多少呢？',
  minus:'拿走这些，还剩多少呢？',
  mole:'它冒头啦，快点它！',
  rabbit:'可别点到小兔子哦。',
  retry:'我们再来试一试。',
  win:'真棒，你做到了！',
  tip:'看这里。',
  rest:'咱们休息一会儿吧。'
};
const samples = {}; // 桌面单文件构建时内嵌 MP3
const clips=new Map();
let audio, speaking, player, generation=0, activeCue='', retryAfter=0;
// 试听使用面板的临时值，关卡只读取已保存的音量。
const volumeOf=(channel,settings=saved)=>settings[channel]?settings[channel+'Volume']/100:0;
const effectPeak=level=>.08*level;
function unlockAudio(){
  try {
    const AudioContext=window.AudioContext||window.webkitAudioContext;
    if(!AudioContext)return;
    audio ||= new AudioContext();
    if(audio.state!=='running')audio.resume().catch(()=>{});
  } catch {}
}
document.addEventListener('pointerdown',unlockAudio,{passive:true});
let playlist=[];
const bounds=new WeakMap();
function hush(){
  generation++;
  activeCue='';
  playlist=[];
  if(speaking){
    const {nodes,gain}=speaking;
    const now=audio.currentTime;
    gain.gain.cancelScheduledValues(now);
    gain.gain.setTargetAtTime(0,now,.009);
    // 后续片段也已排进音频时钟，退出时要一并取消。
    for(const node of nodes)node.stop(now+.045);
    speaking=null;
  }
  if(player){player.pause();player=null;}
}
const urlFor=cue=>samples[cue]||'voice/'+cue+'.mp3';
function decodeClip(cue){
  let promise=clips.get(cue);
  if(!promise){
    promise=fetch(urlFor(cue)).then(r=>{
      if(!r.ok)throw Error('没有语音资源');
      return r.arrayBuffer();
    }).then(data=>audio.decodeAudioData(data));
    promise.catch(()=>{if(clips.get(cue)===promise)clips.delete(cue);});
  }
  clips.delete(cue);
  clips.set(cue,promise);
  // 只保留最近用过的解码数据，长时间游玩也不需要将整套语音放进内存。
  if(clips.size>40)clips.delete(clips.keys().next().value);
  return promise;
}
function prepareSpeech(keys){
  if(!audio||!volumeOf('voice')||document.hidden)return;
  for(const key of new Set(keys))if(prompts[key]&&!clips.has(key))decodeClip(key);
}
function voiceSpan(buffer){
  if(bounds.has(buffer))return bounds.get(buffer);
  // 只去掉首尾静音。保留气声、轻辅音、句中停顿和自然收尾。
  const pcm=buffer.getChannelData(0),rate=buffer.sampleRate;
  let a=0,b=pcm.length;
  while(a<b&&Math.abs(pcm[a])<.005)a++;
  while(b>a&&Math.abs(pcm[b-1])<.005)b--;
  const start=Math.max(0,a/rate-.046);
  const end=Math.min(buffer.duration,b/rate+.065);
  const part=end-start>.12?{start,duration:end-start}:{start:0,duration:buffer.duration};
  bounds.set(buffer,part);
  return part;
}
function mediaQueue(keys,level,current){
  if(!window.Audio){activeCue='';playlist=[];return;}
  const files=keys.map(key=>{const f=new Audio(urlFor(key));f.preload='auto';f.volume=level;return f;});
  function play(i){
    if(current!==generation||document.hidden)return;
    const file=files[i];
    if(!file){activeCue='';playlist=[];return;}
    player=file;activeCue=keys[i];playlist=keys.slice(i);
    const advance=()=>{
      if(current!==generation||player!==file)return;
      player=null;play(i+1);
    };
    file.onended=file.onerror=advance;
    file.play().catch(advance);
  }
  play(0);
}
function encourageRetry(){
  if(activeCue || performance.now()<retryAfter)return;
  retryAfter=performance.now()+4200;
  narrate('retry');
}
async function narrate(cue,level=volumeOf('voice'),nextCue){
  if(!level||!prompts[cue]||document.hidden)return;
  const keys=[cue].concat(nextCue||[]).filter(k=>prompts[k]);
  if(keys.length===playlist.length&&keys.every((key,i)=>key===playlist[i]))return;
  hush();
  playlist=keys;activeCue=cue;
  unlockAudio();
  const current=generation;
  if(!audio)return mediaQueue(keys,level,current);
  try{
    // 先并行解码整句，再一次性安排播放。主线程忙或正在绘制动画都不影响接句。
    const buffers=await Promise.all(keys.map(decodeClip));
    if(current!==generation||document.hidden)return;
    const parts=buffers.map(voiceSpan);
    const gain=audio.createGain();
    gain.gain.value=level;
    gain.connect(audio.destination);
    const nodes=buffers.map(buffer=>{
      const source=audio.createBufferSource();
      source.buffer=buffer;source.connect(gain);
      return source;
    });
    const session=speaking={node:nodes[0],nodes,gain};
    let at=audio.currentTime+.009;
    let ended=0;
    nodes.forEach((node,i)=>{
      const part=parts[i];
      node.onended=()=>{
        node.disconnect();
        if(++ended===nodes.length)gain.disconnect();
        if(current!==generation||speaking!==session)return;
        // onended 仅更新界面状态，不负责启动下一段。
        if(i+1===nodes.length){activeCue='';playlist=[];speaking=null;}
        else {activeCue=keys[i+1];playlist=keys.slice(i+1);session.node=nodes[i+1];}
      };
      node.start(at,part.start,part.duration);
      // 片段已保留约 110 毫秒首尾余量。“水，水滴，喝水，河水”这类点读略多留一点时间。
      const wordPair=/^hz-[cw]\d+[bc]?$/.test(keys[i])&&/^hz-w\d+/.test(keys[i+1]||'');
      at+=part.duration+(wordPair ? .069 : .024);
    });
  }catch{
    if(current!==generation||document.hidden)return;
    hush();mediaQueue(keys,level,generation);
  }
}

function sound(kind = 'tap',level=volumeOf('effects')) {
  if (!level) return;
  try {
    const Audio = window.AudioContext || window.webkitAudioContext;
    if (!Audio) return;
    audio ||= new Audio();
    if (audio.state !== 'running') audio.resume().catch(() => {});
    const [start, end, length] = {
      tap: [340, 650, .09], turn: [510, 810, .11], oops: [315, 205, .17],
      hit: [550, 1320, .15], win: [480, 1650, .32]
    }[kind];
    const t = audio.currentTime;
    const wave = audio.createOscillator();
    const volume = audio.createGain();
    wave.frequency.setValueAtTime(start, t);
    wave.frequency.exponentialRampToValueAtTime(end, t + length);
    volume.gain.setValueAtTime(0, t);
    volume.gain.linearRampToValueAtTime(effectPeak(level), t + .009);
    volume.gain.exponentialRampToValueAtTime(.0001*level, t + length);
    wave.connect(volume).connect(audio.destination);
    wave.start(t);
    wave.stop(t + length);
  } catch { /* 静音设备 */ }
}

function celebrate(target) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const rect = target.getBoundingClientRect();
  for (let i = 0; i < 9; i++) {
    const dot = document.createElement('i');
    const angle = i * 2 * Math.PI / 9;
    const distance = Math.min(105, rect.width / 2 + 36);
    dot.style.left = rect.left + rect.width / 2 + 'px';
    dot.style.top = rect.top + rect.height / 2 + 'px';
    dot.style.setProperty('--x', Math.cos(angle) * distance + 'px');
    dot.style.setProperty('--y', Math.sin(angle) * distance - 25 + 'px');
    $('#effects').append(dot);
    setTimeout(() => dot.remove(), 700);
  }
}
