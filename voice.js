'use strict';
// v15 teacher voice. Every spoken sentence is a bundled clip keyed by its exact text, so the
// voice always says what the screen shows. Numbers and + − = are read word by word from
// clean single-word clips. Clips are pre-made by _work/build_voice.py (no device speech).

// ---------- keys and number words ----------
function voiceKey(s){return String(s||'').normalize('NFC').trim().toLowerCase().replace(/[.!?…:,]+$/u,'').replace(/\s+/g,' ')}
function englishClipKey(s){return String(s||'').trim().toLowerCase().replace(/[.!?]+$/,'').replace(/\s+/g,' ')}
const enOnes=['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen'],enTens=['','','twenty','thirty','forty','fifty','sixty','seventy','eighty','ninety'];
function enNumber(n){n=Number(n);if(n<20)return enOnes[n];if(n===100)return 'one hundred';if(n>100)return String(n);const t=Math.floor(n/10),u=n%10;return enTens[t]+(u?'-'+enOnes[u]:'')}
function numberWord(n,lang){return lang==='vi'?viNumber(Number(n)):enNumber(n)}
const MATH_WORDS={
 vi:{'+':'cộng','−':'trừ','-':'trừ','=':'bằng','<':'bé hơn','>':'lớn hơn','◯':'ô trống','cộng':'cộng','trừ':'trừ','bằng':'bằng','và':'và','mấy':'mấy','ô trống':'ô trống'},
 en:{'+':'plus','−':'minus','-':'minus','=':'equals','<':'is less than','>':'is greater than','◯':'blank','plus':'plus','minus':'minus','equals':'equals','and':'and','blank':'blank','what':'what'}
};
// "3 + 4 = ?" → [ba, cộng, bốn, bằng, mấy]; "12, 14, ?, 18" → [mười hai, mười bốn, ô trống, mười tám]; ordinary text → null
function mathWords(text,lang){
 const s=String(text??'').replace(/ô trống/gu,'◯').replace(/[.!]+$/,'').trim();
 if(!/\d/.test(s))return null;
 const toks=s.replace(/,/g,' ').split(/\s+/).filter(Boolean),eq=toks.includes('=')||toks.includes('equals')||toks.includes('bằng'),out=[];
 for(const t of toks){
  if(/^\d+$/.test(t))out.push(numberWord(t,lang));
  else if(t==='?')out.push(eq?(lang==='vi'?'mấy':'what'):(lang==='vi'?'ô trống':'blank'));
  else if(MATH_WORDS[lang][t])out.push(MATH_WORDS[lang][t]);
  else return null;
 }
 return out;
}
const splitSentences=text=>String(text??'').split(/(?<=[.!?])\s+/u).map(x=>x.trim()).filter(Boolean);
// One utterance = a list of {lang,text} parts. English words inside a Vietnamese sentence are said in English.
function speechParts(text,lang=state.lang,foreign=null){
 const parts=[];
 for(const sen of splitSentences(text)){
  const words=mathWords(sen,lang);
  if(words){words.forEach(w=>parts.push({lang,text:w}));continue}
  const fm=lang==='vi'&&foreign?new RegExp('(^|[^\\p{L}])'+foreign.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'(?![\\p{L}])','iu').exec(sen):null;
  if(!/[\p{L}\d]/u.test(sen))continue;
  if(fm){
   const i=fm.index+fm[1].length,before=sen.slice(0,i).replace(/[:\s]+$/,''),after=sen.slice(i+foreign.length).replace(/^[\s,:]+/,'');
   if(before)parts.push({lang:'vi',text:before});parts.push({lang:'en',text:foreign});if(after&&/\p{L}/u.test(after))parts.push({lang:'vi',text:after});continue;
  }
  // A number inside an ordinary sentence: say the words around it, and the number on its own, clearly.
  if(/\d/.test(sen)){
   sen.split(/(\d+)/).forEach(chunk=>{const t=chunk.replace(/^[\s,:]+|[\s,:]+$/g,'');if(!t)return;if(/^\d+$/.test(t))parts.push({lang,text:numberWord(t,lang)});else if(/\p{L}/u.test(t))parts.push({lang,text:t})});
   continue;
  }
  parts.push({lang,text:sen});
 }
 return parts;
}
function clipFor(p){if(p.lang==='vi')return window.VI_TTS_CLIPS?.[voiceKey(p.text)]||null;const c=window.EN_TTS_CLIPS?.[voiceKey(p.text)]||window.EN_TEACHER_CLIPS?.[englishClipKey(p.text)]||null;return c&&state.teacherVoice==='male'?c.replace('voice-en-h/','voice-en-m/'):c}
function englishRecording(text){return clipFor({lang:'en',text})}
function voicePack(){return {}}

// ---------- playback (one native audio element; play() starts inside the child's tap) ----------
let nativeTeacher=null,nativeTeacherTimer=null,speechId=0,missingVoice=[];
function voiceStatus(message){voiceMessage=message;for(const id of ['#voice-status','#parent-voice-status']){const el=$(id);if(el)el.textContent=message}}
function stopSpeech(){speechId++;try{speechSynthesis?.cancel()}catch{};clearTimeout(nativeTeacherTimer);if(nativeTeacher){nativeTeacher.onended=nativeTeacher.onerror=nativeTeacher.onplaying=null;try{nativeTeacher.pause()}catch{}}voiceStatus('')}
function englishUnavailable(){voiceStatus(T('Recording unavailable. Read the instruction on screen together.','Chưa có bản ghi. Ba mẹ đọc hướng dẫn trên màn hình cùng con nhé.'))}
function playClips(files,token){
 if(!files.length||typeof Audio==='undefined')return;
 if(!nativeTeacher){nativeTeacher=new Audio();nativeTeacher.preload='auto';nativeTeacher.setAttribute('playsinline','');nativeTeacher.setAttribute('webkit-playsinline','')}
 const a=nativeTeacher;let i=0,failed=false,retried=false,cur=null;
 // v28: one retry straight from the network (a fresh URL the offline cache does not intercept) before giving up
 function retry(err){if(failed||token!==speechId)return;if(err?.name==='NotAllowedError'){failed=true;clearTimeout(nativeTeacherTimer);voiceStatus(T('Tap 🔊 Listen to hear the teacher.','Bấm 🔊 Nghe để nghe cô đọc.'));return}
  if(!retried&&typeof cur==='string'&&navigator.onLine!==false){retried=true;clearTimeout(nativeTeacherTimer);a.src=cur+(cur.includes('?')?'&':'?')+'n='+Date.now();nativeTeacherTimer=setTimeout(fail,20000);try{a.play()?.catch?.(fail)}catch{fail()}return}
  fail()}
 function fail(){if(failed||token!==speechId)return;failed=true;clearTimeout(nativeTeacherTimer);a.onended=a.onerror=a.onplaying=null;try{a.pause()}catch{};voiceStatus(T('Could not play the voice. Tap Listen again, or download offline files in Parents.','Chưa phát được giọng đọc. Bấm Nghe lại, hoặc tải dữ liệu ngoại tuyến trong mục Phụ huynh.'))}
 function next(){if(token!==speechId)return;clearTimeout(nativeTeacherTimer);if(i>=files.length){voiceStatus('');return}
  retried=false;a.onended=next;a.onerror=retry;a.onplaying=()=>{clearTimeout(nativeTeacherTimer);if(token===speechId)voiceStatus(T('Speaking…','Cô đang đọc…'))};
  const item=files[i++];if(typeof item==='object'){try{const lv=localVoice(item.lang);if(!lv){next();return}const u=new SpeechSynthesisUtterance(item.tts);u.voice=lv;u.lang=lv.lang;u.rate=.9;u.onend=u.onerror=()=>{if(token===speechId)next()};nativeTeacherTimer=setTimeout(next,6000);speechSynthesis.speak(u)}catch{next()}return}
  cur=item;a.src=item;a.muted=false;a.volume=1;nativeTeacherTimer=setTimeout(retry,15000);try{const p=a.play();p?.catch?.(retry)}catch(e){retry(e)}}
 next();
}
function say(parts){
 stopSpeech();const token=speechId,files=[];
 const tts=typeof speechSynthesis!=='undefined'&&typeof SpeechSynthesisUtterance!=='undefined';
 for(const p of parts){const f=clipFor(p);if(f)files.push(f);else{if(!p.tts)missingVoice.push(p.lang+': '+p.text);if(tts&&p.text)files.push({tts:p.text,lang:p.lang})}}
 if(!files.length){if(!parts.every(p=>p.tts))englishUnavailable();return}
 playClips(files,token);
}
function speak(text,lang=state.lang){say(speechParts(text,lang))}

// ---------- what the teacher says for a question ----------
function stripWord(prompt,word){return word&&prompt.toLowerCase().endsWith(word.toLowerCase())?prompt.slice(0,prompt.length-word.length).replace(/[:\s]+$/,''):prompt}
function questionSpeech(q,lang=state.lang,stage=q?.stage){
 if(!q)return [];
 const word=q.english||null;
 let base=tr(q.spoken||q.prompt);
 if(q.listenOnly&&word)base=stripWord(base,word);
 // v21: Coding & AI lines combine many small rules, so they are spoken as short fixed phrases (one clip each)
 let parts=q.codeQ?splitPhrases(base).flatMap(t=>speechParts(t,lang,word)):speechParts(base,lang,word);
 const said=/\d/.test(base); // numbers already in the sentence are not read twice
 const reading=q.read?tr(q.read):q.visual;
 if(!said&&reading&&mathWords(reading,lang))parts.push(...speechParts(reading,lang));
 if(word&&(q.listenOnly||(lang==='en'&&q.enReadWord))&&!parts.some(p=>p.lang==='en'&&p.text===word))parts.push({lang:'en',text:word});
 if(q.hearChoices)q.choices.forEach(o=>parts.push({lang:'en',text:o.label||o.id}));
 if(q.say)parts.push(...q.say);
 if(stage==='show'){
  if(q.kind==='count'&&Number.isInteger(q.answer))for(let n=1;n<=q.answer;n++)parts.push({lang,text:numberWord(n,lang)});
  parts.push(...speechParts(showLine(),lang));
 }
 if(stage==='together'&&q.hint)parts.push(...speechParts(tr(q.hint),lang));
 return parts;
}
function speakQuestion(){if(session)say(questionSpeech(session.q))}
function cueLearn(q){
 const parts=questionSpeech(q);
 if(q.type==='drag'&&learnSession&&!learnSession.dragExplained){learnSession.dragExplained=true;parts.push(...speechParts(T('Drag the picture, or tap the right box.','Con kéo hình vào ô đúng, hoặc chạm vào ô đó nhé.')))}
 say(parts);
}
const englishCountWords=enOnes;
function countFeedback(n){if(state.lang==='vi')speak(String(n),'vi');else speak('You counted '+enNumber(n)+' '+(n===1?'picture.':'pictures.'),'en')}

// English screen text: show the word as a label for letter questions; never reveal the answer early.
function prepareEnglishPractice(q,area){
 if(q._enPrepared)return;q._enPrepared=true;
 if(area==='english'&&q.english){
  const p=q.prompt.en;
  if(/^find the lowercase first letter of /i.test(p)){q.prompt={...q.prompt,en:'Find the lowercase first letter of the pictured word.'};q.enVisualLabel=q.english;q.enReadWord=true}
  else if(/^what letter begins /i.test(p)){q.prompt={...q.prompt,en:'What letter begins the pictured word?'};q.enVisualLabel=q.english;q.enReadWord=true}
  else if(/^which letter starts/i.test(p)){q.enVisualLabel=q.english;q.enReadWord=true}
 }
}
function speakEnglishActivity(q){say(questionSpeech(q,'en'))}

// ---------- parent voice panel ----------
const voiceSamples={vi:'Chào con! Hôm nay mình cùng học nhé.',en:'Hi! Let’s learn something new today. Ready?'};
function voiceTest(lang){say([...speechParts(voiceSamples[lang],lang),...speechParts('1 + 2 = 3',lang)])}
function voiceSettingHTML(){const nVi=Object.keys(window.VI_TTS_CLIPS||{}).length,nEn=Object.keys(window.EN_TTS_CLIPS||{}).length+Object.keys(window.EN_TEACHER_CLIPS||{}).length,greet=window.VI_TTS_CLIPS?.[voiceKey(voiceSamples.vi)]||'';
 return '<section class="card voice-panel" style="margin-bottom:20px"><h2>🔊 '+T('Teacher voices','Giọng cô giáo')+'</h2><div class="voice-teacher"><div class="voice-teacher-icon">👩🏻‍🏫</div><div><strong>'+T('One clear voice per language','Mỗi ngôn ngữ một giọng đọc rõ ràng')+'</strong><p class="muted">'+T('Every instruction is a whole recorded sentence that matches the words on screen. Numbers are read clearly one by one.','Mỗi câu hướng dẫn là một câu ghi âm trọn vẹn, khớp với chữ trên màn hình. Các số được đọc rõ từng số.')+'</p><p class="muted">'+nVi+' '+T('Vietnamese and','câu tiếng Việt và')+' '+nEn+' '+T('English recordings bundled.','câu tiếng Anh có sẵn.')+'</p></div></div><div class="inline"><button class="primary" data-voice-test="vi">🔊 '+T('Test Vietnamese voice','Nghe thử giọng tiếng Việt')+'</button><button class="plain" data-voice-test="en">🔊 '+T('Test English voice','Nghe thử giọng tiếng Anh')+'</button><button class="plain" data-voice-stop="1">'+T('Stop','Dừng')+'</button></div><div class="teacher-voice-pick" role="group" aria-label="'+T('English teacher voice','Giọng tiếng Anh')+'"><b>'+T('English teacher voice','Giọng cô/thầy tiếng Anh')+'</b><div class="inline">'+[['female','👩',T('Female','Giọng nữ')],['male','👨',T('Male','Giọng nam')]].map(([v,e,l])=>'<button class="'+((state.teacherVoice||'female')===v?'primary':'plain')+'" data-teacher-voice="'+v+'" aria-pressed="'+((state.teacherVoice||'female')===v)+'">'+e+' '+l+'</button>').join('')+'</div></div><div class="native-voice-test"><b>'+T('Sound test','Thử âm thanh')+'</b><p class="muted">'+T('Press play below. If you hear nothing, turn up the volume and check wireless headphones or speakers.','Bấm phát bên dưới. Nếu không nghe thấy, hãy tăng âm lượng và kiểm tra tai nghe hoặc loa không dây.')+'</p><audio id="native-voice-test-player" controls preload="none" playsinline src="'+esc(greet)+'"></audio><div class="inline" style="margin-top:10px"><button class="plain" data-sound-diag="1">🩺 '+T('Check sound','Kiểm tra âm thanh')+'</button></div><p class="muted sound-diag" id="sound-diag" role="status"></p></div><p class="voice-status" id="parent-voice-status" role="status" style="margin-top:10px">'+esc(voiceMessage)+'</p><div id="voice-options"></div></section>'}
function refreshVoiceOptions(){}

// v19: only on-device voices read names aloud, so nothing typed is sent to an online speech service
function localVoice(lang){try{const p=lang==='vi'?'vi':'en';return speechSynthesis.getVoices().find(v=>v.localService&&v.lang.toLowerCase().startsWith(p))||null}catch{return null}}
try{speechSynthesis.getVoices();speechSynthesis.addEventListener?.('voiceschanged',()=>speechSynthesis.getVoices())}catch{}

// v28: lesson videos and the sound test retry once from the network if the player reports an error
document.addEventListener('error',e=>{const m=e.target;if(!(m instanceof HTMLMediaElement)||m.dataset.retried)return;const src=m.getAttribute('src');if(!src||/^(blob|data):/.test(src)||navigator.onLine===false)return;m.dataset.retried='1';m.src=src+(src.includes('?')?'&':'?')+'n='+Date.now();m.load()},true);
// v28: "Check sound" — a plain-language readout parents can screenshot (nothing leaves the device)
async function soundDiag(){
 const out=$('#sound-diag');if(!out)return;const L=[],say=t=>{L.push(t);out.textContent=L.join('\n')};
 out.style.whiteSpace='pre-line';say(T('Checking…','Đang kiểm tra…'));L.length=0;
 const clip=window.VI_TTS_CLIPS?.[voiceKey(voiceSamples.vi)]||Object.values(window.VI_TTS_CLIPS||{})[0];
 const t0=()=>performance.now();
 const probe=async(u,label)=>{const s=t0();try{const r=await fetch(u,{cache:'no-store'});const b=await r.arrayBuffer();say(label+': '+r.status+' · '+Math.round(b.byteLength/1024)+' KB · '+Math.round(t0()-s)+' ms')}catch(e){say(label+': ✗ '+(e.message||e))}};
 say((navigator.onLine?'Online':'Offline')+' · '+(window.matchMedia?.('(display-mode: standalone)').matches?'Home Screen app':'browser tab'));
 await probe(clip,T('Voice file (app copy)','Tệp giọng (bản trong ứng dụng)'));
 if(navigator.onLine)await probe(clip+'?n='+Date.now(),T('Voice file (internet)','Tệp giọng (internet)'));
 await new Promise(res=>{const a=new Audio();let done=false;const end=t=>{if(done)return;done=true;say(t);res()};a.preload='auto';a.oncanplaythrough=()=>end(T('Player: can play ✓','Trình phát: phát được ✓'));a.onerror=()=>end(T('Player: error ','Trình phát: lỗi ')+(a.error?.code||''));setTimeout(()=>end(T('Player: no answer after 8 s','Trình phát: không phản hồi sau 8 giây')),8000);a.src=clip;a.load()});
 const sw=navigator.serviceWorker;
 if(sw?.controller){await new Promise(res=>{const ch=new MessageChannel(),tm=setTimeout(()=>{say('Offline helper: no answer');res()},6000);ch.port1.onmessage=e=>{clearTimeout(tm);const d=e.data||{};say('Offline helper '+String(d.version||'').replace(/.*-/,'')+': '+d.current+'/'+d.files+' files current'+(d.legacy?.length?' · old: '+d.legacy.join(', '):'')+(d.error?' · '+d.error:''));res()};sw.controller.postMessage({type:'DIAG'},[ch.port2])})}
 else say(T('Offline helper: not running yet','Bộ ngoại tuyến: chưa chạy'));
 if(sw){const r=await sw.getRegistration().catch(()=>null);if(r)say('Update: '+(r.installing?'installing':r.waiting?'waiting':'none'))}
 try{const e=await navigator.storage?.estimate?.();if(e)say(T('Storage used ','Bộ nhớ đã dùng ')+Math.round(e.usage/1e6)+' MB of '+Math.round(e.quota/1e6)+' MB')}catch{}
 say('Sprout '+(document.querySelector('script[src*="voice.js?v="]')?.getAttribute('src').split('v=')[1]||''));
}
document.addEventListener('click',e=>{if(e.target.closest?.('[data-sound-diag]'))soundDiag()});
