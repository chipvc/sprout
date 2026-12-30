'use strict';
// Learning flow (v15). Each skill moves through stages, like a Montessori presentation
// followed by step-by-step independent practice:
//   👀 Watch (lesson video, first time) → 🔁 Warm-up (a mastered skill) → 🧑‍🏫 Teacher shows
//   → 🤝 Together (hint on screen) → ⭐ My turn (counts for mastery) → 🏆 Challenge → 🧸 Hands-on
// Teacher shows / Together appear while a skill is new (no strong round yet).

// ---------- video: first time only; new levels have no video and start with "Teacher shows" ----------
function videoSeen(kid,area,level){if(!hasLessonVideo(kid,area,level))return true;const r=state[kid]?.curriculumVideos?.[curriculumVideoId(kid,area,level)];return !!(r&&(r.watched||r.started>0))}
function startButtonHTML(area,level,attr,icon,margin){
 const style=' style="margin-top:'+margin+'px"';
 if(!hasLessonVideo(child,area,level))return '<button class="primary wide" '+attr+style+'>'+T('Start','Bắt đầu')+' '+icon+'</button>';
 if(!videoSeen(child,area,level))return '<button class="primary wide" '+attr+style+'>'+T('Watch lesson & practice','Xem bài học và luyện tập')+' '+icon+'</button>';
 return '<button class="primary wide" '+attr+style+'>'+T('Practice','Luyện tập')+' '+icon+'</button><button class="plain" data-curr-video="'+area+':'+level+'" style="margin-top:10px">▶ '+T('Watch the lesson again','Xem lại bài học')+'</button>';
}

// ---------- plan the stages of one round ----------
function soloCount(id,area,level){if(area==='math')return id==='k4'?(level>=10?7:6):4;return id==='k4'?5:3}
function isNewSkill(id,area,level){const p=areaProgress(id,area);return !p.mastered?.includes(level)&&!(p.streak?.[level]>0)}
function planSession(s,area){
 const id=child,plan=[];
 if(s.reviewLevel!=null)plan.push('warm');
 if(isNewSkill(id,area,s.level)){if(area!=='writing')plan.push('show');if(id==='k4')plan.push('together')}
 for(let i=0;i<soloCount(id,area,s.level);i++)plan.push('solo');
 if(id==='k4')plan.push('challenge');
 s.plan=plan;s.total=plan.length;s.results=[];
}
const stageInfo={watch:['👀','Watch','Xem'],warm:['🔁','Warm-up','Khởi động'],show:['🧑‍🏫','Teacher shows','Cô làm mẫu'],together:['🤝','Together','Cùng làm'],solo:['⭐','My turn','Con tự làm'],challenge:['🏆','Challenge','Thử thách'],hands:['🧸','Hands-on','Thực hành']};
function stageStrip(current,plan){const order=['watch','warm','show','together','solo','challenge','hands'],have=new Set(plan||order);return '<div class="step-indicator stage-strip">'+order.filter(k=>k==='watch'||k==='hands'||have.has(k)).map(k=>{const [i,en,vi]=stageInfo[k];return '<span class="'+(k===current?'active':'')+'">'+i+' '+T(en,vi)+'</span>'}).join('')+'</div>'}
function stageOf(s){return s?.plan?.[s.i]||(s?.q?.review?'warm':'solo')}
function stageBadge(s,q){if(!s?.plan)return '';const st=stageOf(s);return stageStrip(st,s.plan)}

// ---------- Warm-up and small steps ----------
function planReview(id,area,level){const p=areaProgress(id,area),pool=(p.mastered||[]).filter(l=>l<level).sort((a,b)=>a-b).slice(-3);return pool.length?pool[Math.floor(Math.random()*pool.length)]:null}
// Start point: 0 after a hard round (<50 %), 0.25 for a new skill, +0.25 per strong round, 1 once mastered.
function rampStart(id,area,level){const p=areaProgress(id,area);if(p.mastered?.includes(level))return 1;const last=p.lastAcc?.[level];if(last!==undefined&&last<.5)return 0;return Math.min(.75,.25+.25*(p.streak?.[level]||0))}
// Solo questions climb from the start point to the full range. Example: start 0.25 with 6 solo
// questions → 0.25, 0.46, 0.68, 0.89, 1, 1. "Teacher shows" and "Together" use the easiest numbers.
function rampScale(s){const start=s.ramp??1;if(!s.plan)return start;const st=s.plan[s.i];if(st==='show'||st==='together')return Math.min(start,.25);if(st==='challenge')return 1;const k=s.plan.slice(0,s.i).filter(x=>x==='solo').length,n=s.plan.filter(x=>x==='solo').length;return Math.min(1,start+(1-start)*k/Math.max(1,(n-1)*.7))}
function sessionQuestion(s,area){
 if(s.ms)return msQuestion(s);
 const st=stageOf(s);let q;
 if(st==='warm'){q=variedQuestion(child,area,s.reviewLevel);q.review=true}
 else if(st==='challenge'){const next=s.level+1<skillsFor(child,area).length?s.level+1:s.level;q=variedQuestion(child,area,next,Math.random,null,1);q.challengeLevel=next}
 else q=variedQuestion(child,area,s.level,Math.random,null,rampScale(s));
 if(s.plan)q.stage=st;
 return q;
}
// Only "My turn" answers count toward mastering the skill.
function logResult(s){const st=s.q.stage||(s.q.review?'warm':'solo'),first=!s.attempted;(s.results??=[]).push({stage:st,first});if(st==='challenge'&&first){s.earned++;s.challengeWon=true}
 if(s.ms){if(st==='solo'&&!first)msRememberMiss(s.q);if(st==='warm'&&first&&s.q.fromMiss)msForgetMiss(s)}}
function masteryAccuracyOf(s){const r=(s.results||[]).filter(x=>x.stage==='solo');if(!s.plan){const n=s.total;return n?s.first/n:0}return r.length?r.filter(x=>x.first).length/r.length:0}
function recordAccuracy(id,area,level,acc){const p=areaProgress(id,area);p.lastAcc??={};p.lastAcc[level]=Math.round(acc*100)/100}
function helpAfter(q){if(learnSession?.ms&&settingsOf().challenge==='gentle'&&q?.stage!=='warm')return 1;return q?.stage==='together'||q?.stage==='challenge'?1:2}

// ---------- feedback ----------
const praiseLines=[['Wonderful! You did it!','Tuyệt vời! Con làm được rồi!'],['Yay, that’s right!','Đúng rồi! Giỏi quá!'],['Super job!','Con giỏi lắm!'],['You’re a star!','Con là ngôi sao!'],['Brilliant thinking!','Con nghĩ hay lắm!']];
function praise(s){const st=s?.q?.stage;if(st==='show')return T('Yes! Now you know how.','Đúng rồi! Giờ con biết cách làm rồi.');if(st==='challenge'&&!s.attempted)return T('Challenge solved! Bonus star!','Con vượt qua thử thách! Thêm một ngôi sao!');if(s.showMe)return T('You found it! Well done.','Con tìm ra rồi! Giỏi lắm.');const p=praiseLines[(s.i+s.earned)%praiseLines.length];return T(p[0],p[1])}
function showLine(){return T('Here is the answer. Now you tap it!','Đáp án ở đây. Con chạm vào nhé!')}
function showMeText(q){return q?.type==='trace'?T('Let’s go slowly together. Follow the dots from the green start.','Mình tô chậm cùng nhau nhé. Đi theo các chấm từ điểm xanh.'):T('Look, it’s glowing! Tap the glowing one.','Nhìn kìa, đáp án đang sáng lên! Con chạm vào nhé.')}
function glowAnswer(s,q){return s.showMe||q.stage==='show'}
function feedbackNote(s,q,hint){
 if(q.stage==='show'&&!s.attempted)return '🧑‍🏫 '+(q.type==='trace'?showMeText(q):T('Watch: the teacher shows the answer.','Con xem cô làm mẫu nhé.')+' '+showLine());
 if(s.showMe)return '💛 '+showMeText(q);
 if(q.stage==='together'&&!s.attempted)return '💡 '+(q.hint?tr(q.hint):T('Look carefully, then choose.','Con nhìn kỹ rồi chọn nhé.'));
 if(q.stage==='challenge'&&!s.attempted)return '🏆 '+T('A peek at the next level. Have a go!','Thử sức với cấp tiếp theo nhé!');
 return s.attempted?'💛 '+hint:'';
}
function speakFeedback(s,correct,hint){if(correct){const w=whyParts(s);if(w.length){say([...speechParts(praise(s)),...w]);return}}speak(correct?praise(s):s.showMe?showMeText(s.q):hint)}
function celebrate(s){if(!s?.party)return '';s.party=false;const pieces=[...themeObjects(child).slice(0,5),'⭐','✨','🌟'];return '<div class="confetti" aria-hidden="true">'+Array.from({length:16},(_,i)=>'<span style="left:'+((i*37+5)%96)+'%;animation-delay:'+((i%5)*.08).toFixed(2)+'s">'+pieces[i%pieces.length]+'</span>').join('')+'</div>'}
function countBadge(s,q,i){if(s.counted?.includes(i))return '<span class="count-badge">'+(s.counted.indexOf(i)+1)+'</span>';if(q.stage==='show'&&!s.correct)return '<span class="count-badge demo" style="animation-delay:'+(0.6+i*0.75).toFixed(2)+'s">'+(i+1)+'</span>';return ''}

// ---------- stickers ----------
function stickerCount(id){return stickerGoals.filter(g=>state[id].stars>=g).length}
function newStickers(id,before){return rewardsNames[id].slice(before,stickerCount(id))}
function newStickerHTML(s){if(!s?.newStickers?.length)return '';return '<div class="new-sticker" role="status"><span class="new-sticker-emoji">'+s.newStickers.map(x=>x[0]).join(' ')+'</span><b>'+T('New sticker!','Nhãn dán mới!')+' '+esc(s.newStickers.map(x=>T(x[1],x[2])).join(', '))+'</b></div>'}

// ---------- end of a round ----------
function masteryNote(s,area){
 const ap=areaProgress(child,area),need=masteryRounds(child),st=ap.streak?.[s.level]||0;
 let note;
 if(s.advanced)note=T('🎉 New level unlocked!','🎉 Con đã mở khóa cấp độ mới!');
 else if(ap.mastered?.includes(s.level))note=T('Skill mastered. Extra practice keeps it strong!','Đã thành thạo. Luyện thêm để nhớ lâu nhé!');
 else if(masteryAccuracyOf(s)<.5)note=T('Next time we start with smaller steps. Every try helps!','Lần sau mình bắt đầu với bước nhỏ hơn. Mỗi lần thử đều giúp con tiến bộ!');
 else note=T(st+' of '+need+' strong rounds toward the next level.','Đã đạt '+st+'/'+need+' lượt tốt để lên cấp mới.');
 return note+(s.challengeWon?' '+T('🏆 Challenge solved!','🏆 Con đã vượt qua thử thách!'):'');
}
function handsOnHTML(area){const marks=dailyRecord(child),text=tr(variedPhysical(child,area,new Date()));return '<div class="hands-on"><b>🧸 '+T('Now try it with real things','Giờ mình thử với đồ vật thật nhé')+'</b><p>'+esc(text)+'</p><button class="plain daily-check" data-daily-check="physical" aria-pressed="'+!!marks.physical+'">'+(marks.physical?'✓ '+T('Done','Đã xong'):T('We did it','Đã làm xong'))+'</button></div>'}
function nextStepHTML(s,area){
 const ap=areaProgress(child,area),names=skillsFor(child,area),marks=dailyRecord(child),done=['physical','play','practice'].filter(x=>marks[x]).length;
 const main=s.advanced?'<button class="primary" data-again="'+area+':'+ap.level+'">▶ '+T('Next level: ','Cấp tiếp theo: ')+esc(tr(names[ap.level]))+'</button>':'<button class="primary" data-again="'+area+':'+s.level+'">🔁 '+T('One more round','Chơi thêm một lượt')+'</button>';
 return (s.plan?stageStrip('hands',s.plan)+handsOnHTML(area):'')+'<div class="complete-buttons">'+main+'<button class="plain" data-go="child">☀️ '+T('Today’s adventure','Hành trình hôm nay')+' · '+done+'/3</button><button class="plain" data-go="rewards">⭐ '+T('My stickers','Nhãn dán')+'</button></div>';
}

// ---------- Montessori naming step for new English words ----------
function wordEntry(w){return allVocab().find(x=>x[1]===w)}
function prepareIntro(s){
 if(!s||s.diagnostic||s.area!=='english'||!s.q?.english||!wordEntry(s.q.english))return;
 const L=state.learning[child];L.seenWords??=[];if(L.seenWords.includes(s.q.english))return;
 L.seenWords.push(s.q.english);save();s.intro=true;
}
function cueOrIntro(s){if(s?.intro){const e=wordEntry(s.q.english);say([...(state.lang==='vi'?speechParts('Đây là','vi'):speechParts('This is','en')),{lang:'en',text:s.q.english}])}else cueLearn(s.q)}
function wordIntroHTML(s){
 const w=s.q.english,e=wordEntry(w),a=areaInfo(s.area);
 return '<div class="game-head"><button class="plain" data-go="'+(s.ms?'child':'bonus-movies')+'">✕ '+T('Close','Đóng')+'</button><div class="game-progress"><b>'+T('New word','Từ mới')+'</b></div><span class="stars">⭐ '+(state[child].stars+s.earned)+'</span></div><section class="game-card learning-game word-intro"><span class="tag">'+kids[child].animal+' '+a.icon+' '+T('Meet a new word','Làm quen từ mới')+'</span><button class="intro-picture" data-word="'+esc(w)+'" aria-label="'+esc(w)+'">'+esc(e[0])+'</button><div class="intro-word">'+esc(w)+'</div>'+(state.lang==='vi'?'<p class="muted">'+esc(e[2])+'</p>':'')+'<div class="voice-status" id="voice-status" role="status">'+esc(voiceMessage)+'</div><p class="muted">'+T('Tap the picture to hear it again, then say it together.','Chạm vào hình để nghe lại, rồi cùng nói theo nhé.')+'</p><button class="primary" data-intro-done="1">👍 '+T('Got it! Let’s play','Con biết rồi! Chơi thôi')+'</button></section>';
}

function handleFlowButton(d){
 if(d.introDone){if(learnSession){learnSession.intro=false;render();cueLearn(learnSession.q)}return true}
 if(d.again){const [area,l]=d.again.split(':');dailyOrigin=null;if(area==='math'){activeArea='math';start(Number(l))}else startArea(area,Number(l));window.scrollTo(0,0);return true}
 return false;
}
