'use strict';
// Hands-on materials (v17): Montessori-style manipulatives the child moves on screen.
//   tenfill – put N counters in ten frames      rods  – build N with tens rods and unit beads
//   clock   – set the hands to a time           build – moveable alphabet: spell the pictured word
// The same widgets run as scored questions (type 'manip') and as free play in the Playroom.

const PLAY_COLORS=['red','yellow','blue','white','black'];
const PLAY_HEX={red:'#e45555',yellow:'#f2ce55',blue:'#5594dc',white:'#f9f9f6',black:'#272a32'};
const ALPHABET='abcdefghijklmnopqrstuvwxyz'.split('');

function enTime(h,m){return m?'half past '+h:h+' o’clock'}
function viTime(h,m){return h+(m?' giờ rưỡi':' giờ')}
function timeText(h,m){return T(enTime(h,m),viTime(h,m))}
function sayNumber(n){say(speechParts(String(n),state.lang))}

// ---------- questions ----------
function manipQuestion(type,param,rng=Math.random,scale=1){
 if(type==='code')return codeQuestion(param,rng,scale);
 if(type==='more')return moreQuestion(param,rng,scale);
 const s=Math.min(1,Math.max(0,scale)),ri=(a,b)=>a+Math.floor(rng()*(b-a+1));
 if(type==='tenfill'){const hi=Math.max(2,Math.round(Math.min(param,Math.max(3,param*(.45+.55*s))))),n=ri(Math.min(hi,param<=3?1:Math.max(2,Math.round(hi/3))),hi);
  return {type:'manip',manip:'tenfill',target:n,cells:param>10?20:10,answer:String(n),novelty:'tf-fill'+n,prompt:L2('Put '+n+' counters in the ten frame.','Con đặt '+n+' hạt vào khung mười ô nhé.'),hint:L2('Fill the top row first, then the bottom row.','Con xếp hàng trên trước, rồi đến hàng dưới.')}}
 if(type==='rods'){const hi=Math.max(12,Math.round(param*(.4+.6*s))),n=ri(11,hi),t=Math.floor(n/10),o=n%10;
  return {type:'manip',manip:'rods',target:n,answer:String(n),novelty:'rods'+n,prompt:L2('Build the number '+n+' with tens and ones.','Con xếp số '+n+' bằng thanh chục và hạt đơn vị nhé.'),hint:L2(n+' is '+t+' tens and '+o+' ones.','Số '+n+' gồm '+t+' chục và '+o+' đơn vị.')}}
 if(type==='clock'){const h=ri(1,12),m=s>.4&&rng()<.5?30:0;
  return {type:'manip',manip:'clock',h,m,answer:h+':'+m,novelty:'clk'+h+':'+m,prompt:m?L2('Set the clock to half past '+h+'.','Con chỉnh đồng hồ thành '+h+' giờ rưỡi nhé.'):L2('Set the clock to '+h+' o’clock.','Con chỉnh đồng hồ thành '+h+' giờ nhé.'),hint:m?L2('Half past: the long hand points down to 6.','Giờ rưỡi: kim dài chỉ xuống số 6.'):L2('O’clock: the long hand points up to 12.','Giờ đúng: kim dài chỉ lên số 12.')}}
 // build: a CVC word from the picture; 1 extra letter (2 when param ≥ 4)
 const w=extVocab.cvc[Math.floor(rng()*extVocab.cvc.length)],word=w[1],extra=[];
 while(extra.length<(param>=4?2:1)){const c=ALPHABET[Math.floor(rng()*26)];if(!word.includes(c)&&!extra.includes(c))extra.push(c)}
 return {type:'manip',manip:'build',word,emoji:w[0],tiles:shuffled([...word.split(''),...extra],rng),answer:word,novelty:'build'+word,prompt:L2('Build the word for this picture.','Con ghép chữ cái thành từ cho hình này nhé.'),hint:L2('Say the word slowly. Which letter do you hear first?','Con nói chậm từ này. Con nghe thấy chữ nào đầu tiên?'),say:[{lang:'en',text:word}]}
}
function mp(q){return q._mp??={cells:[],t:0,o:0,h:q.manip==='clock'&&q.h===12&&q.m===0?3:12,m:0,used:[]}}// the clock never starts on the answer
function guide(s,q){return !s.correct&&(q.stage==='show'||s.showMe)}

// ---------- widgets ----------
function tenfillHTML(st,cells,target=null,ghost=false,done=false){
 let html='<div class="mp-frames">';for(let f=0;f<cells/10;f++){html+='<div class="mp-frame">';for(let i=f*10;i<f*10+10;i++){const on=st.cells.includes(i);html+='<button class="mp-cell'+(on?' on':'')+(ghost&&!on&&i<target?' ghost':'')+'" data-mp-cell="'+i+'" '+(done?'disabled':'')+' aria-label="'+(i+1)+'">'+(on?'<span></span>':'')+'</button>'}html+='</div>'}
 return html+'</div><p class="mp-count">'+st.cells.length+'</p>'}
function rodsHTML(st,done=false,ghost=null){
 const rods=Array.from({length:st.t},()=>'<span class="mp-rod">'+'<i></i>'.repeat(10)+'</span>').join(''),beads=Array.from({length:st.o},()=>'<span class="mp-bead"></span>').join('');
 return '<div class="mp-rods-area"><div class="mp-rods">'+(rods||'<span class="muted">'+T('tens','chục')+'</span>')+'</div><div class="mp-beads">'+(beads||'<span class="muted">'+T('ones','đơn vị')+'</span>')+'</div></div>'+
 '<div class="mp-controls"><div><b>'+T('Tens','Chục')+'</b><button class="plain" data-mp-rod="t-" aria-label="'+T('Fewer tens','Bớt chục')+'" '+(done||!st.t?'disabled':'')+'>−</button><span class="mp-n">'+st.t+'</span><button class="plain" data-mp-rod="t+" aria-label="'+T('More tens','Thêm chục')+'" '+(done||st.t>=9?'disabled':'')+'>＋</button></div><div><b>'+T('Ones','Đơn vị')+'</b><button class="plain" data-mp-rod="o-" aria-label="'+T('Fewer ones','Bớt đơn vị')+'" '+(done||!st.o?'disabled':'')+'>−</button><span class="mp-n">'+st.o+'</span><button class="plain" data-mp-rod="o+" aria-label="'+T('More ones','Thêm đơn vị')+'" '+(done||st.o>=9?'disabled':'')+'>＋</button></div></div>'+(ghost?'<p class="mp-ghost-note">💡 '+esc(ghost)+'</p>':'')}
function clockSetHTML(st,done=false,ghost=null){
 let svg=clockSVG(st.h,st.m);if(ghost){const g=clockSVG(ghost.h,ghost.m).replace('class="clock"','class="clock ghost-clock"');svg='<div class="mp-clock-stack">'+svg+g+'</div>'}
 return '<div class="mp-clock">'+svg+'</div><div class="mp-controls"><div><b>'+T('Hour','Giờ')+'</b><button class="plain" data-mp-hour="-1" aria-label="'+T('Hour back','Lùi giờ')+'" '+(done?'disabled':'')+'>◀</button><button class="plain" data-mp-hour="1" aria-label="'+T('Hour forward','Tiến giờ')+'" '+(done?'disabled':'')+'>▶</button></div><div><b>'+T('Minutes','Phút')+'</b><button class="'+(st.m===0?'primary':'plain')+'" data-mp-min="0" '+(done?'disabled':'')+'>:00</button><button class="'+(st.m===30?'primary':'plain')+'" data-mp-min="30" '+(done?'disabled':'')+'>:30</button></div></div>'}
function buildHTML(st,q,s){
 const word=q.word,next=word[st.used.length],g=guide(s,q);
 const slots=word.split('').map((_,i)=>{const t=st.used[i];return '<button class="mp-slot'+(t!==undefined?' filled':'')+'" data-mp-slot="'+i+'" aria-label="'+T('Letter ','Chữ ')+(i+1)+'" '+(s.correct||t===undefined?'disabled':'')+'>'+(t!==undefined?esc(q.tiles[t]):'')+'</button>'}).join('');
 let glowDone=false;const tiles=q.tiles.map((c,i)=>{const used=st.used.includes(i),glow=g&&!used&&!glowDone&&c===next;if(glow)glowDone=true;return '<button class="mp-tile'+(glow?' show-me':'')+'" data-mp-tile="'+i+'" '+(used||s.correct?'disabled':'')+'>'+esc(c)+'</button>'}).join('');
 return '<div class="mp-word-pic">'+esc(q.emoji)+'</div><div class="mp-slots">'+slots+'</div><div class="mp-tiles">'+tiles+'</div>'}

function manipHTML(s,q){
 const st=mp(q),g=guide(s,q);let body='',check=true;
 if(q.manip==='tenfill')body=tenfillHTML(st,q.cells,q.target,g,s.correct);
 else if(q.manip==='rods')body=rodsHTML(st,s.correct,g?tr(q.hint):null);
 else if(q.manip==='clock')body=clockSetHTML(st,s.correct,g?{h:q.h,m:q.m}:null);
 else{body=buildHTML(st,q,s);check=false}
 return '<div class="manip manip-'+q.manip+'">'+body+(check&&!s.correct?'<button class="primary mp-check" data-mp-check="1">✓ '+T('Check','Kiểm tra')+'</button>':'')+'</div>'}

function manipValueOK(q,st){if(q.manip==='tenfill')return st.cells.length===q.target;if(q.manip==='rods')return st.t*10+st.o===q.target;if(q.manip==='clock')return st.h===q.h&&st.m===q.m;return st.used.map(i=>q.tiles[i]).join('')===q.word}

// ---------- the Playroom (free work, nothing is scored) ----------
let playKind=null,playState=null;
const PLAY_TILES=[['counters','🔟','Counters','Hạt đếm','Fill ten frames and hear the number.','Xếp khung mười ô và nghe số.'],['rods','🧱','Tens & ones','Chục và đơn vị','Build big numbers with rods and beads.','Xếp số lớn bằng thanh và hạt.'],['mixer','🎨','Paint mixer','Pha màu','Mix two colors to make a new one.','Pha hai màu thành màu mới.'],['letters','🔤','Moveable alphabet','Bảng chữ cái','Tap letters, hear them, build words.','Chạm chữ, nghe đọc, ghép từ.'],['clock','🕒','Clock','Đồng hồ','Move the hands and hear the time.','Xoay kim và nghe giờ.'],['draw','🖍️','Drawing','Vẽ tranh','Draw anything you like.','Vẽ bất cứ thứ gì con thích.'],['sayit','🎙️','Say it','Nói thử','Record your voice and hear it back.','Ghi giọng con rồi nghe lại.'],['maze','🤖','Robot maze','Mê cung rô-bốt','Tap arrows to program the robot.','Chạm mũi tên để lập trình rô-bốt.']];
function playTiles(){return PLAY_TILES.filter(t=>t[0]!=='sayit'||sayItSupported()).filter(t=>t[0]!=='rods'||bandIdx()>=2||profileOf()?.free).filter(t=>t[0]!=='clock'||bandIdx()>=1)}
function playroomPage(){return tabs()+'<section class="intro '+themeOf().css+'"><div class="intro-main">'+avatarHTML(child)+'<div><h1>🧸 '+T('Playroom','Phòng chơi')+'</h1><p>'+T('Free choice: pick any material and explore. No scores, no rush.','Tự do lựa chọn: con chọn đồ chơi nào cũng được. Không chấm điểm, không vội.')+'</p></div></div></section><div class="play-grid">'+playTiles().map(([k,i,en,vi,den,dvi])=>'<button class="play-tile" data-play="'+k+'"><span class="play-icon">'+i+'</span><b>'+T(en,vi)+'</b><small>'+T(den,dvi)+'</small></button>').join('')+'</div>'}
function playPage(){
 const tile=PLAY_TILES.find(t=>t[0]===playKind);if(!tile)return playroomPage();const st=playState??={cells:[],t:0,o:0,h:12,m:0,used:[],letters:[],mix:[]};let body='';
 if(playKind==='counters')body=tenfillHTML(st,20);
 else if(playKind==='rods')body=rodsHTML(st)+'<p class="mp-count">'+(st.t*10+st.o)+'</p>';
 else if(playKind==='clock')body=clockSetHTML(st)+'<p class="mp-count">'+esc(timeText(st.h,st.m))+'</p>';
 else if(playKind==='mixer'){const res=mixResult(st.mix);body='<div class="mix-pots">'+PLAY_COLORS.map(c=>'<button class="mix-pot'+(st.mix.includes(c)?' on':'')+'" style="--pot:'+PLAY_HEX[c]+'" data-play-color="'+c+'" aria-label="'+T(c,colorNames[c])+'"><span></span>'+T(c,colorNames[c])+'</button>').join('')+'</div><div class="mix-bowl" style="--mix:'+(res?res[5]:st.mix.length===1?PLAY_HEX[st.mix[0]]:'#fff')+'">'+(res?T(res[2],colorNames[res[2]]):st.mix.length===2?'🤔':'')+'</div><p class="muted">'+T('Tap two colors.','Chạm vào hai màu.')+'</p>'}
 else if(playKind==='letters'){const w=st.letters.join(''),hit=wordPicture(w);body='<div class="mp-slots letters-tray">'+(st.letters.map((c,i)=>'<button class="mp-slot filled" data-play-del="'+i+'">'+esc(c)+'</button>').join('')||'<span class="muted">'+T('Tap letters to build a word.','Chạm chữ để ghép từ.')+'</span>')+'</div>'+(hit?'<div class="mp-word-pic">'+esc(hit)+'</div>':'')+'<div class="inline"><button class="primary" data-play-read="1" '+(w?'':'disabled')+'>🔊 '+T('Read my word','Đọc từ của con')+'</button><button class="plain" data-play-clear="1">'+T('Clear','Xoá')+'</button></div><div class="mp-tiles alphabet">'+ALPHABET.map(c=>'<button class="mp-tile'+('aeiou'.includes(c)?' vowel':'')+'" data-play-letter="'+c+'">'+c+'</button>').join('')+'</div>'}
 else if(playKind==='draw')body='<div class="draw-tools">'+['#272a32','#e45555','#f2ce55','#5594dc','#72b76e','#ec8abd','#ab86df'].map((c,i)=>'<button class="swatch-btn'+(i===(st.pen||0)?' on':'')+'" style="--c:'+c+'" data-play-pen="'+i+'" aria-label="pen"></button>').join('')+'<button class="plain" data-play-clear="1">'+T('Clear','Xoá')+'</button></div><canvas id="play-canvas" width="1200" height="760"></canvas>'
 else if(playKind==='maze')body=mazePlayHTML(st);
 else if(playKind==='sayit')body=sayItHTML(T('Say a word, a number, or sing a little song!','Con nói một từ, một số, hoặc hát một câu nhé!'));
 return '<div class="game-head"><button class="plain" data-go="playroom">← '+T('Playroom','Phòng chơi')+'</button><div class="game-progress"><b>'+tile[1]+' '+T(tile[2],tile[3])+'</b></div><span class="stars">⭐ '+state[child].stars+'</span></div><section class="game-card play-card manip manip-'+playKind+'">'+body+'</section>'}
function mixResult(pair){if(pair.length!==2)return null;return colorMix.find(x=>(x[0]===pair[0]&&x[1]===pair[1])||(x[0]===pair[1]&&x[1]===pair[0]))||null}
function mixLine(r){return L2(cap(r[0])+' and '+r[1]+' make '+r[2]+'.',cap(colorNames[r[0]])+' và '+colorNames[r[1]]+' thành màu '+colorNames[r[2]]+'.')}
function cap(s){return s.charAt(0).toUpperCase()+s.slice(1)}
function wordPicture(w){if(!w)return null;const e=extVocab.cvc.find(x=>x[1]===w)||allVocab().find(x=>x[1]===w);return e?e[0]:null}

// ---------- drawing canvas (playroom) ----------
function initPlayCanvas(){const c=$('#play-canvas');if(!c)return;const ctx=c.getContext('2d'),st=playState,pens=['#272a32','#e45555','#f2ce55','#5594dc','#72b76e','#ec8abd','#ab86df'];
 if(st.img){const im=new Image();im.onload=()=>ctx.drawImage(im,0,0);im.src=st.img}else{ctx.fillStyle='#fffefb';ctx.fillRect(0,0,c.width,c.height)}
 let drawing=false,last=null;const pt=e=>{const r=c.getBoundingClientRect();return [(e.clientX-r.left)*c.width/r.width,(e.clientY-r.top)*c.height/r.height]};
 c.onpointerdown=e=>{drawing=true;last=pt(e);try{c.setPointerCapture(e.pointerId)}catch{}};
 c.onpointermove=e=>{if(!drawing)return;const p=pt(e);ctx.strokeStyle=pens[st.pen||0];ctx.lineWidth=14;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(...last);ctx.lineTo(...p);ctx.stroke();last=p};
 c.onpointerup=c.onpointercancel=()=>{if(drawing){drawing=false;try{st.img=c.toDataURL('image/png')}catch{}}}}

// ---------- say-it recorder: stays in memory, plays back once, never saved or uploaded ----------
let sayRec=null;
function sayItSupported(){return !!(typeof navigator!=='undefined'&&navigator.mediaDevices?.getUserMedia&&typeof MediaRecorder!=='undefined'&&(typeof isSecureContext==='undefined'||isSecureContext))}
function sayItHTML(promptText){return '<div class="say-it"><b>🎙️ '+esc(promptText)+'</b><div class="inline"><button class="primary" data-say-rec="1">🎙️ '+T('Record 3 seconds','Ghi âm 3 giây')+'</button></div><p class="muted small-note" id="say-status">'+T('Your voice stays on this device and is not saved.','Giọng của con chỉ ở trên máy này và không được lưu.')+'</p></div>'}
async function sayItRecord(){if(sayRec)return;const status=$('#say-status');
 try{const stream=await navigator.mediaDevices.getUserMedia({audio:true}),rec=new MediaRecorder(stream),chunks=[];sayRec=rec;stopSpeech();
  rec.ondataavailable=e=>chunks.push(e.data);
  rec.onstop=()=>{stream.getTracks().forEach(t=>t.stop());sayRec=null;const url=URL.createObjectURL(new Blob(chunks,{type:rec.mimeType||'audio/mp4'})),a=new Audio(url);a.onended=()=>URL.revokeObjectURL(url);if(status)status.textContent='🔊 '+T('Listen to yourself!','Con nghe lại giọng mình nhé!');a.play().catch(()=>{})};
  if(status)status.textContent='🔴 '+T('Recording… speak now!','Đang ghi… con nói đi!');rec.start();setTimeout(()=>{if(rec.state!=='inactive')rec.stop()},3000)}
 catch(e){sayRec=null;if(status)status.textContent=T('The microphone is not available. Ask a grown-up to allow it in Settings.','Micrô chưa được bật. Nhờ ba mẹ cho phép trong Cài đặt nhé.')}}

// ---------- buttons ----------
function handleManipButton(d){
 if(handleMazeButton(d))return true;
 if(d.sayRec){sayItRecord();return true}
 if(d.mcount!==undefined&&learnSession&&!learnSession.correct){const i=Number(d.mcount),s=learnSession;s.counted??=[];if(!s.counted.includes(i)){s.counted.push(i);render();countFeedback(s.counted.length)}return true}
 if(d.play){playKind=d.play;playState=null;page='play';stopSpeech();render();window.scrollTo(0,0);return true}
 const inGame=page==='learning-game'&&learnSession?.q?.type==='manip'&&!learnSession.correct,q=inGame?learnSession.q:null,st=inGame?mp(q):page==='play'?playState:null;
 if(!st)return false;
 if(d.mpCell!==undefined){const i=Number(d.mpCell),k=st.cells.indexOf(i);if(k>=0)st.cells.splice(k,1);else st.cells.push(i);render();sayNumber(st.cells.length);return true}
 if(d.mpRod){const [w,op]=[d.mpRod[0],d.mpRod[1]];st[w]=Math.max(0,Math.min(9,st[w]+(op==='+'?1:-1)));render();sayNumber(st.t*10+st.o);return true}
 if(d.mpHour){st.h=((st.h-1+Number(d.mpHour)+12)%12)+1;render();speak(timeText(st.h,st.m));return true}
 if(d.mpMin!==undefined){st.m=Number(d.mpMin);render();speak(timeText(st.h,st.m));return true}
 if(d.mpTile!==undefined&&q){const i=Number(d.mpTile);if(st.used.includes(i))return true;st.used.push(i);say([{lang:'en',text:q.tiles[i]}]);
  if(st.used.length===q.word.length){const ok=manipValueOK(q,st);if(!ok)st.used=[];acceptLearn(ok)}else render();return true}
 if(d.mpSlot!==undefined&&q){st.used.splice(Number(d.mpSlot));render();return true}
 if(d.mpCheck&&q){const ok=manipValueOK(q,st);acceptLearn(ok);return true}
 if(page!=='play')return false;
 if(d.playColor){const c=d.playColor;if(st.mix.includes(c))st.mix=st.mix.filter(x=>x!==c);else{if(st.mix.length>=2)st.mix=[];st.mix.push(c)}render();const r=mixResult(st.mix);if(r)speak(tr(mixLine(r)));else if(st.mix.length===2)speak(T('Try another pair!','Con thử cặp màu khác nhé!'));else speak(T(c,colorNames[c]));return true}
 if(d.playLetter){if(st.letters.length<8)st.letters.push(d.playLetter);render();say([{lang:'en',text:d.playLetter}]);return true}
 if(d.playDel!==undefined){st.letters.splice(Number(d.playDel),1);render();return true}
 if(d.playRead){const w=st.letters.join('');if(wordPicture(w))say([{lang:'en',text:w}]);else speak(T('Let’s try a word like cat!','Mình thử ghép từ như cat nhé!'));return true}
 if(d.playClear){st.letters=[];st.img=null;render();return true}
 if(d.playPen!==undefined){st.pen=Number(d.playPen);render();return true}
 return false;
}
function afterManipRender(){if(page==='play'&&playKind==='draw')initPlayCanvas()}
