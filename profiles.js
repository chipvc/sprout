'use strict';
// Profiles (v16): any number of children. Each child follows one age-band program (2–3, 3–4, 4–5, 5–6)
// with a theme and parent settings. Profiles are created by the parent on first run (ui.js setupPage).

const THEMES={
 garden:{css:'k4',friend:['Bunny','Thỏ con'],animal:'🐰',en:'Pink Princess Garden',vi:'Vườn công chúa hồng',scene:'🏰 🎀',start:'🌷',end:'🏰',
  objects:['👑','🎀','💎','🌸','🩷','🪄','🦋','🦄','🐷'],rewards:'k4',treasure:['My princess treasures','Kho báu công chúa']},
 dino:{css:'k2',friend:['Little Bear','Gấu con'],animal:'🐻',en:'Dino, Car & Train Adventure',vi:'Khám phá khủng long, xe và tàu',scene:'🚗 🚂',start:'🚦',end:'🌋',
  objects:['🚗','🚂','🦖','🦕','🚙','🚚','🚜','🚒','🐶'],rewards:'k2',treasure:['My dino & vehicle collection','Bộ sưu tập khủng long và xe']},
 ocean:{css:'ocean',friend:['Dolphin','Cá heo'],animal:'🐬',en:'Ocean Friends',vi:'Bạn bè đại dương',scene:'🐠 🌊',start:'⛵',end:'🏝️',
  objects:['🐠','🐙','🐳','🐢','🦀','🐚','🐬','🦭','🐟'],rewards:'ocean',treasure:['My ocean treasures','Kho báu đại dương']},
 space:{css:'space',friend:['Astronaut','Phi hành gia'],animal:'🧑‍🚀',en:'Space Rocket Trip',vi:'Du hành vũ trụ',scene:'🚀 🪐',start:'🌍',end:'🪐',
  objects:['🚀','🪐','⭐','🌙','🛸','☄️','🛰️','👽','🌟'],rewards:'space',treasure:['My space collection','Bộ sưu tập vũ trụ']}
};
const THEME_NOUNS={'🐠':['fish','con cá',''],'🐙':['octopuses','con bạch tuộc',''],'🐳':['whales','con cá voi',''],'🐢':['turtles','con rùa',''],
 '🦀':['crabs','con cua',''],'🐚':['shells','vỏ sò','chiếc'],'🐬':['dolphins','con cá heo',''],'🦭':['seals','con hải cẩu',''],'🐟':['fish','con cá',''],
 '🚀':['rockets','tên lửa','chiếc'],'🪐':['planets','hành tinh',''],'⭐':['stars','ngôi sao',''],'🌙':['moons','mặt trăng',''],'🛸':['flying saucers','đĩa bay','chiếc'],
 '☄️':['comets','sao chổi',''],'🛰️':['satellites','vệ tinh',''],'👽':['aliens','bạn ngoài hành tinh',''],'🌟':['shining stars','ngôi sao sáng','']};
const THEME_REWARDS={
 ocean:[['🐚','Shell','Vỏ sò'],['🐠','Clownfish','Cá hề'],['🦀','Crab','Con cua'],['🐢','Sea turtle','Rùa biển'],['🐙','Octopus','Bạch tuộc'],['🐬','Dolphin','Cá heo'],['🦭','Seal','Hải cẩu'],['🐳','Whale','Cá voi'],['🪸','Coral','San hô'],['🧜','Mermaid','Nàng tiên cá'],['⛵','Sailboat','Thuyền buồm'],['🏝️','Treasure island','Đảo kho báu']],
 space:[['⭐','Star','Ngôi sao'],['🌙','Moon','Mặt trăng'],['🚀','Rocket','Tên lửa'],['🛰️','Satellite','Vệ tinh'],['☄️','Comet','Sao chổi'],['🪐','Ringed planet','Sao Thổ'],['🛸','Flying saucer','Đĩa bay'],['👽','Space friend','Bạn ngoài hành tinh'],['🔭','Telescope','Kính thiên văn'],['🧑‍🚀','Astronaut','Phi hành gia'],['🌌','Galaxy','Thiên hà'],['🌞','Sun','Mặt trời']]
};

// Age bands. solo = "My turn" questions in a normal round; young = gentler UI (2 choices, wider trace tolerance).
const BANDS=[
 {id:'b2',ages:'2–3',en:'Little Sprouts',vi:'Mầm nhỏ',icon:'🌱',solo:4,young:true},
 {id:'b3',ages:'3–4',en:'Seedlings',vi:'Chồi xanh',icon:'🌿',solo:5,young:true},
 {id:'b4',ages:'4–5',en:'Explorers',vi:'Nhà thám hiểm',icon:'🧭',solo:6,young:false},
 {id:'b5',ages:'5–6',en:'Champions',vi:'Nhà vô địch',icon:'🏆',solo:7,young:false}
];
const CHALLENGES={
 gentle:{en:'Gentle',vi:'Nhẹ nhàng',desc:['More teacher-shows, smaller numbers, help after one miss.','Cô làm mẫu nhiều hơn, số nhỏ hơn, gợi ý sau một lần sai.'],pass:.7,cap:.8},
 standard:{en:'Standard',vi:'Vừa sức',desc:['Balanced steps; a challenge question each round.','Các bước vừa sức; mỗi lượt có một câu thử thách.'],pass:.8,cap:1},
 stretch:{en:'Stretch',vi:'Thử thách',desc:['Starts harder; two challenges, one from the next age band.','Bắt đầu khó hơn; hai câu thử thách, một câu từ nhóm tuổi tiếp theo.'],pass:.85,cap:1}
};
const LENGTHS={short:{en:'Short (≈3 min)',vi:'Ngắn (≈3 phút)',f:.67},normal:{en:'Normal (≈5 min)',vi:'Vừa (≈5 phút)',f:1},long:{en:'Long (≈8 min)',vi:'Dài (≈8 phút)',f:1.5}};
const STATE_KEYS=['lang','videoLang','voicePrefs','englishTeacherVersion','teacherVoice','learning','avatarPhotos','ipadTests','profiles','program'];
const PROGRAM_AREAS=['math','english','writing','logic','colors','life','code'];

function bandFromAge(age){const n=parseFloat(String(age).replace('½','.5'));if(!(n>=0))return 'b4';return n<3?'b2':n<4?'b3':n<5?'b4':'b5'}
function defaultProfile(id,name,age,theme){return {id,name,age:String(age),band:bandFromAge(age),theme,challenge:'standard',length:'normal',areas:Object.fromEntries(PROGRAM_AREAS.map(a=>[a,true])),free:false}}
function profileOf(id=child){return state.profiles?.[id]}
function bandIdx(id=child){const b=profileOf(id)?.band;const i=BANDS.findIndex(x=>x.id===b);return i<0?2:i}
function bandOf(id=child){return BANDS[bandIdx(id)]}
function themeOf(id=child){return THEMES[profileOf(id)?.theme]||THEMES.garden}
function settingsOf(id=child){const p=profileOf(id)||{};return {challenge:CHALLENGES[p.challenge]?p.challenge:'standard',length:LENGTHS[p.length]?p.length:'normal'}}
// Older generators and the original video library are keyed by a "track": k2 (younger levels) or k4 (older levels).
function trackOf(id=child){return bandIdx(id)<=1?'k2':'k4'}
function youngChild(id=child){return bandOf(id).young}
function themeObjects(who){return kids[child]?.objects||kids[who]?.objects||THEMES.garden.objects}
function profileIds(){return Object.keys(state.profiles||{})}

// Build the runtime `kids` entries from the saved profiles (theme decides avatar, objects and stickers).
function syncKids(){
 for(const id of Object.keys(kids))if(!state.profiles[id])delete kids[id];
 for(const [id,p] of Object.entries(state.profiles)){
  const t=THEMES[p.theme]||THEMES.garden;
  kids[id]={name:p.name||'Explorer',age:p.age||'',animal:t.animal,theme:t.en,themeVi:t.vi,scene:t.scene,objects:t.objects};
  rewardsNames[id]=rewardsBase[t.rewards]||THEME_REWARDS[t.rewards]||rewardsBase.k4;
  state[id]={...defaultProgress(),...(state[id]||{})};
 }
}
let rewardsBase=null;
function ensureProfiles(){
 Object.assign(objectNames,THEME_NOUNS);
 rewardsBase??={k4:rewardsNames.k4,k2:rewardsNames.k2};
 if(!state.profiles){
  // Data from older versions: one progress record per child, older child first. Names come from the saved data.
  state.profiles={};
  const legacy=Object.keys(state).filter(k=>!STATE_KEYS.includes(k)&&state[k]&&typeof state[k]==='object'&&Array.isArray(state[k].history));
  legacy.forEach((k,i)=>{const nm=k.charAt(0).toUpperCase()+k.slice(1);state.profiles[k]=i===0?defaultProfile(k,nm,'4','garden'):defaultProfile(k,nm,'2½','dino')});
 }
 for(const p of Object.values(state.profiles)){const d=defaultProfile(p.id,p.name,p.age,p.theme);for(const k of Object.keys(d))p[k]??=d[k];for(const a of PROGRAM_AREAS)p.areas[a]??=true}
 syncKids();ensureLearning();
 if(!state.profiles[child])child=profileIds()[0]||null;
 programMigration();
 save();
}

// ---------- parent: children & programs ----------
function profileEditorHTML(){
 const ids=profileIds();
 return '<section class="card profile-editor" style="margin-bottom:20px"><div class="sectionhead no-margin"><h2>👨‍👩‍👧 '+T('Children & programs','Các con và chương trình học')+'</h2><button class="plain" data-prof-add="1">➕ '+T('Add a child','Thêm bé')+'</button></div>'+
 '<p class="muted" style="margin-top:8px">'+T('Each child follows the program for an age band. Pick the band that feels just right: easy enough to succeed, hard enough to grow. You can move a child up or down at any time; progress in each band is kept.','Mỗi bé học theo chương trình của một nhóm tuổi. Hãy chọn nhóm vừa sức: đủ dễ để con thành công, đủ khó để con tiến bộ. Ba mẹ có thể chuyển nhóm bất cứ lúc nào; tiến độ của từng nhóm vẫn được giữ.')+'</p>'+
 '<div class="profile-edit-grid">'+ids.map(id=>{const p=state.profiles[id],sum=programSummary(id);
  const sel=(field,opts)=>'<select data-prof-field="'+id+':'+field+'">'+opts.map(([v,l])=>'<option value="'+v+'" '+(p[field]===v?'selected':'')+'>'+esc(l)+'</option>').join('')+'</select>';
  return '<div class="profile-edit '+themeOf(id).css+'"><div class="inline">'+avatarHTML(id,'tiny')+'<div><b>'+esc(p.name)+'</b><p class="muted">'+esc(tr(bandOf(id)))+' · '+sum.done+'/'+sum.total+' '+T('milestones','chặng')+'</p></div></div>'+
  '<div class="prof-fields"><label>'+T('Name','Tên')+'<input type="text" maxlength="20" value="'+esc(p.name)+'" data-prof-field="'+id+':name"></label>'+
  '<label>'+T('Age','Tuổi')+'<input type="text" maxlength="4" value="'+esc(p.age)+'" data-prof-field="'+id+':age"></label>'+
  '<label>'+T('Program','Chương trình')+sel('band',BANDS.map(b=>[b.id,b.icon+' '+b.ages+' · '+T(b.en,b.vi)]))+'</label>'+
  '<label>'+T('Challenge','Mức thử thách')+sel('challenge',Object.entries(CHALLENGES).map(([k,c])=>[k,T(c.en,c.vi)]))+'</label>'+
  '<label>'+T('Round length','Độ dài lượt')+sel('length',Object.entries(LENGTHS).map(([k,c])=>[k,T(c.en,c.vi)]))+'</label>'+
  '<label>'+T('Theme','Chủ đề')+sel('theme',Object.entries(THEMES).map(([k,t])=>[k,t.scene+' '+T(t.en,t.vi)]))+'</label></div>'+
  '<p class="muted small-note">'+esc(tr(L2(...CHALLENGES[settingsOf(id).challenge].desc)))+'</p>'+
  '<div class="area-toggles">'+PROGRAM_AREAS.map(a=>{const info=areaInfo(a);return '<label class="toggle"><input type="checkbox" data-prof-area="'+id+':'+a+'" '+(p.areas[a]?'checked':'')+'> '+info.icon+' '+T(info.en,info.vi)+'</label>'}).join('')+'</div>'+
  '<label class="toggle"><input type="checkbox" data-prof-field="'+id+':free" '+(p.free?'checked':'')+'> '+T('Open all milestones (child may choose freely)','Mở tất cả các chặng (con tự do chọn)')+'</label>'+
  (sum.done===sum.total&&bandIdx(id)<BANDS.length-1?'<p class="band-ready">🎉 '+T('All milestones done — ready for the next program!','Đã xong tất cả các chặng — sẵn sàng lên chương trình tiếp theo!')+' <button class="primary" data-prof-up="'+id+'">'+T('Move up','Lên nhóm tiếp')+'</button></p>':'')+
  '<div class="inline" style="margin-top:10px"><button class="plain danger" data-prof-reset="'+id+'">'+T('Reset this program','Làm lại chương trình này')+'</button>'+'<button class="plain danger" data-prof-remove="'+id+'">'+T('Remove child','Xoá bé')+'</button>'+'</div></div>'}).join('')+'</div></section>';
}
function newProfileId(){let n=1;while(state.profiles['kid'+n])n++;return 'kid'+n}
function handleProfileButton(d){
 if(d.profAdd){const id=newProfileId(),themes=Object.keys(THEMES),t=themes[(profileIds().length)%themes.length];state.profiles[id]=defaultProfile(id,T('New explorer','Bé mới'),'4',t);state[id]=defaultProgress();syncKids();ensureLearning();save();render();return true}
 if(d.profRemove){const id=d.profRemove,last=profileIds().length<=1;if(kids[id]&&confirm(T('Remove '+kids[id].name+' and all of their progress?','Xoá '+kids[id].name+' và toàn bộ tiến độ?')+(last?'\n\n'+T('This is the only child, so Sprout will go back to the start screen.','Đây là bé duy nhất, Sprout sẽ quay về màn hình bắt đầu.'):''))){delete state.profiles[id];delete state[id];if(state.learning)delete state.learning[id];delete state.program?.[id];if(state.avatarPhotos)delete state.avatarPhotos[id];if(child===id)child=profileIds()[0]||null;syncKids();if(last){child=null;page='home';gateUntil=0}save();render()}return true}
 if(d.profReset){const id=d.profReset;if(confirm(T('Start '+tr(bandOf(id))+' again for '+kids[id].name+'? Stars and stickers are kept.','Làm lại '+tr(bandOf(id))+' cho '+kids[id].name+'? Sao và nhãn dán vẫn được giữ.'))){const P=programState(id);for(const m of bandMilestones(id,true))delete P.ms[m.id];save();render()}return true}
 if(d.profUp){const p=state.profiles[d.profUp],i=bandIdx(d.profUp);if(i<BANDS.length-1){p.band=BANDS[i+1].id;save();render()}return true}
 return false;
}
document.addEventListener('change',e=>{
 const t=e.target,f=t?.dataset?.profField,a=t?.dataset?.profArea;
 if(f){const [id,field]=f.split(':'),p=state.profiles[id];if(!p)return;
  if(field==='free')p.free=t.checked;
  else if(field==='name')p.name=String(t.value).trim().slice(0,20)||p.name;
  else if(field==='age'){p.age=String(t.value).trim().slice(0,4);if(parseFloat(p.age.replace('½','.5'))>=0)p.band=bandFromAge(p.age)}
  else p[field]=t.value;
  syncKids();save();render()}
 if(a){const [id,area]=a.split(':'),p=state.profiles[id];if(!p)return;p.areas[area]=t.checked;if(!PROGRAM_AREAS.some(x=>p.areas[x]))p.areas.math=true;save();render()}
});
