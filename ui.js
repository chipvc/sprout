'use strict';
// v18 interface for families: first-run setup, a parent gate, a short kid navigation,
// the adventure map grouped by area, a tabbed parent corner and backup / restore.
let parentTab='children',gateState=null,gateUntil=0,setupDraft=null,greeted=null;

// ---------- parent gate: a sum for grown-ups before Parents, adding or removing children ----------
function gate(fn){if(Date.now()<gateUntil){fn();return}const a=3+Math.floor(Math.random()*6),b=4+Math.floor(Math.random()*6);gateState={a,b,entry:'',fn,shake:false};render()}
function gateHTML(){if(!gateState)return '';const g=gateState;
 return '<div class="gate-backdrop" role="dialog" aria-modal="true" aria-labelledby="gate-title"><div class="gate-card'+(g.shake?' shake':'')+'"><h2 id="gate-title">🔒 '+T('For grown-ups','Dành cho người lớn')+'</h2><p>'+T('Type the answer:','Nhập kết quả:')+' <b class="nowrap">'+g.a+' × '+g.b+'</b></p><div class="gate-entry" aria-live="polite">'+(g.entry?esc(g.entry):'&nbsp;')+'</div><div class="gate-pad">'+['1','2','3','4','5','6','7','8','9','⌫','0','✕'].map(k=>'<button class="gate-key'+(k==='✕'?' cancel':'')+'" data-gate-key="'+k+'" aria-label="'+(k==='⌫'?T('Delete','Xoá'):k==='✕'?T('Cancel','Huỷ'):k)+'">'+k+'</button>').join('')+'</div></div></div>'}
function gateKey(k){const g=gateState;if(!g)return;
 if(k==='✕'){gateState=null;render();return}
 if(k==='⌫'){g.entry=g.entry.slice(0,-1);g.shake=false;render();return}
 g.entry+=k;const want=String(g.a*g.b);
 if(g.entry.length<want.length){g.shake=false;render();return}
 if(g.entry===want){gateState=null;gateUntil=Date.now()+5*60000;g.fn()}else{g.entry='';g.shake=true;render()}}

// ---------- header + kid navigation ----------
function header(){const kid=kids[child]&&!['home','setup','parent','ipad-help','guide'].includes(page);
 return '<header class="top"><button class="brand" data-go="home" aria-label="'+T('Home','Trang chủ')+'"><span class="brand-icon">🌱</span><span>Sprout<small>'+T('GROW A LITTLE EVERY DAY','MỖI NGÀY HỌC MỘT CHÚT')+'</small></span></button><div class="topright">'+(kid?'':'<div class="lang-switch" role="group" aria-label="'+T('Language','Ngôn ngữ')+'"><button class="lang '+(state.lang==='en'?'on':'')+'" data-lang="en" aria-pressed="'+(state.lang==='en')+'">EN</button><button class="lang '+(state.lang==='vi'?'on':'')+'" data-lang="vi" aria-pressed="'+(state.lang==='vi')+'">VI</button></div>')+(kid?'<button class="plain who-chip" data-go="home" aria-label="'+T('Change explorer','Đổi bé')+'">'+kids[child].animal+' '+esc(kids[child].name)+'</button>':'')+'<button class="plain" data-parent="1">🔒 <span class="parent-label">'+T('Parents','Phụ huynh')+'</span></button></div></header>'}
function tabs(){return '<nav class="tabs kid-tabs" aria-label="'+T('Learning','Học tập')+'">'+[['child','🗺️',T('Map','Bản đồ')],['playroom','🧸',T('Playroom','Phòng chơi')],['rewards','⭐',T('Stickers','Nhãn dán')],['bonus-movies','📺',T('Videos','Video')]].map(([p,i,l])=>'<button class="navbutton '+(page===p?'on':'')+'" data-go="'+p+'"><span class="nav-icon">'+i+'</span>'+l+'</button>').join('')+'</nav>'}

// ---------- home: welcome on first run, then "who's exploring" ----------
const trustChips=()=>[T('No ads','Không quảng cáo'),T('No accounts','Không cần tài khoản'),T('Works offline','Dùng ngoại tuyến'),T('Stays on this device','Dữ liệu ở trên máy')];
function home(){
 if(!profileIds().length)return welcomeHTML();
 return '<section class="hero compact-hero"><div><div class="eyebrow">'+T('Welcome back','Chào mừng trở lại')+'</div><h1>'+T('Who’s exploring today?','Hôm nay ai khám phá?')+'</h1></div><div class="hero-emoji" aria-hidden="true">🦖 🏰 🐬 🚀</div></section><div class="profiles">'+profileIds().map(profile).join('')+'<button class="profile add-profile" data-add-child="1"><span class="add-plus">＋</span><b>'+T('Add a child','Thêm bé')+'</b><small>'+T('For grown-ups','Dành cho người lớn')+'</small></button></div><p class="mini-note home-help">🌿 '+T('No rush and no wrong-answer penalties. A little every day!','Không vội, không trừ điểm. Mỗi ngày một chút!')+'</p>'}
function welcomeHTML(){
 const friends=['🐰','🦕','🐬','🚀'],steps=[['👶',T('Add your child','Thêm bé'),T('Name and age','Tên và tuổi'),'peach'],['▶️',T('Tap Let’s play','Bấm Chơi thôi'),T('5 minutes a day','5 phút mỗi ngày'),'lav'],['⭐',T('Collect stars','Sưu tầm sao'),T('Grow step by step','Lớn lên từng bước'),'yellow']],
 skills=[['🔢',T('Numbers','Số')],['🔤',T('Letters','Chữ cái')],['✏️',T('Tracing','Tô nét')],['🎨',T('Colors','Màu sắc')],['🧩',T('Patterns','Quy luật')],['🌍',T('Everyday life','Kỹ năng sống')],['🗣️',T('English & Tiếng Việt','Tiếng Anh & Tiếng Việt')]];
 return '<section class="hero welcome kid-welcome"><div class="welcome-friends" aria-hidden="true">'+friends.map((f,i)=>'<span style="--d:'+i*0.25+'s">'+f+'</span>').join('')+'</div><h1>'+T('Big discoveries, little steps.','Khám phá lớn, bước nhỏ.')+'</h1><p class="welcome-sub">'+T('Learning games for ages 2–6','Trò chơi học tập cho bé 2–6 tuổi')+'</p>'+
 '<button class="big-play welcome-play" data-setup-start="1"><span class="big-play-go" aria-hidden="true">▶</span><span class="big-play-text"><b>'+T('Let’s start!','Bắt đầu nào!')+'</b><small>'+T('Add your child','Thêm bé của bạn')+'</small></span></button>'+
 '<button class="plain guide-link" data-go="guide">🎬 '+T('1-minute guide for parents','Hướng dẫn 1 phút cho bố mẹ')+'</button></section>'+
 '<section class="picture-steps" aria-labelledby="how-h"><h2 id="how-h" class="sr-only">'+T('How it works','Cách sử dụng')+'</h2><ol>'+steps.map(([e,t,d,c],i)=>'<li class="pstep '+c+'"><span class="pstep-n">'+(i+1)+'</span><span class="pstep-pic" aria-hidden="true">'+e+'</span><b>'+t+'</b><small>'+d+'</small></li>').join('')+'</ol></section>'+
 '<section class="skill-bubbles" aria-label="'+T('What’s inside','Bé sẽ học gì')+'">'+skills.map(([e,t])=>'<span><i aria-hidden="true">'+e+'</i>'+t+'</span>').join('')+'</section>'}

// ---------- add-a-child setup (3 quick choices) ----------
const AGE_CHOICES=[['2','2'],['3','3'],['4','4'],['5','5'],['6','6']];
function setupPage(){const d=setupDraft??={name:'',age:'4',theme:'garden'},b=BANDS.find(x=>x.id===bandFromAge(d.age));
 return '<section class="card setup-card"><h1>'+T('Add a child','Thêm bé')+'</h1>'+
 '<label class="setup-field"><b>1. '+T('Name or nickname','Tên hoặc tên gọi ở nhà')+'</b><input type="text" maxlength="20" autocomplete="off" value="'+esc(d.name)+'" data-setup-name="1" placeholder="'+T('e.g. Alex','ví dụ: Bông')+'"></label>'+
 '<div class="setup-field"><b>2. '+T('Age','Tuổi')+'</b><div class="age-row">'+AGE_CHOICES.map(([v,l])=>'<button class="age-btn '+(d.age===v?'on':'')+'" data-setup-age="'+v+'" aria-pressed="'+(d.age===v)+'">'+l+'</button>').join('')+'</div><p class="muted">'+b.icon+' '+T('Program','Chương trình')+': <b>'+esc(tr(b))+'</b> ('+b.ages+' '+T('years','tuổi')+') · '+T('you can change it later','có thể đổi sau')+'</p></div>'+
 '<div class="setup-field"><b>3. '+T('Favourite world','Thế giới yêu thích')+'</b><div class="theme-row">'+Object.entries(THEMES).map(([k,t])=>'<button class="theme-tile '+t.css+(d.theme===k?' on':'')+'" data-setup-theme="'+k+'" aria-pressed="'+(d.theme===k)+'"><span>'+t.animal+' '+t.scene+'</span>'+T(t.en,t.vi)+'</button>').join('')+'</div></div>'+
 '<div class="complete-buttons"><button class="primary" data-setup-save="1">'+T('Start exploring','Bắt đầu khám phá')+' →</button>'+(profileIds().length?'<button class="plain" data-go="'+(gateUntil>Date.now()?'parent':'home')+'">'+T('Cancel','Huỷ')+'</button>':'')+'</div></section>'}
function setupSave(){const d=setupDraft||{name:'',age:'4',theme:'garden'};state.profiles??={};const id=newProfileId();
 state.profiles[id]=defaultProfile(id,(d.name||'').trim().slice(0,20)||T('Explorer','Bé'),d.age,d.theme);state[id]=defaultProgress();
 syncKids();ensureLearning();save();setupDraft=null;child=id;page='child';render();window.scrollTo(0,0);greet()}

// ---------- spoken greeting: the name is read by the device voice ----------
function greet(){const n=kids[child]?.name;if(!n)return;greeted=child;say([...speechParts(T('Hi','Chào'),state.lang),{lang:state.lang,text:n,tts:true},...speechParts(T('Choose your work for today','Hôm nay con chọn bài nào?'),state.lang)])}

// ---------- adventure map: one trail per area ----------
function mapPage(){
 if(!kids[child])child=profileIds()[0];
 const k=kids[child],t=themeOf(),P=programState(),sum=programSummary(child),b=bandOf();
 const trails=enabledAreas().map(a=>{const list=BAND_MS[b.id][a],info=areaInfo(a),cur=currentMs(child,a),n=list.filter(m=>P.ms[m.id]?.mastered).length;
  return '<div class="trail '+info.color+'"><div class="trail-label"><span class="trail-icon">'+info.icon+'</span><b>'+T(info.en,info.vi)+'</b><small>'+n+'/'+list.length+'</small></div><div class="trail-stops">'+list.map(m=>{const pr=P.ms[m.id]||{},open=msUnlocked(child,m),cls=pr.mastered?'done':cur?.id===m.id?'current':open?'open':'locked';
   return '<button class="map-stop '+cls+'" data-ms-open="'+m.id+'" '+(open?'':'disabled')+' aria-label="'+esc(tr(m.name))+(pr.mastered?' ✓':'')+'">'+(cur?.id===m.id?'<span class="map-me">'+k.animal+'</span>':'')+'<span class="map-icon">'+(open?m.icon:'🔒')+'</span><span class="map-name">'+esc(tr(m.name))+'</span><span class="map-stars">'+(pr.mastered?'⭐⭐':(pr.streak?'⭐☆':'☆☆'))+'</span></button>'}).join('')+'<span class="trail-end" aria-hidden="true">'+(n===list.length?'🏆':t.end)+'</span></div></div>'}).join('');
 return tabs()+'<section class="intro '+t.css+'"><div class="intro-main">'+avatarHTML(child)+'<div><h1>'+T('Hi, ','Chào ')+esc(k.name)+'!</h1><p>'+b.icon+' '+esc(tr(b))+' · '+sum.done+'/'+sum.total+' '+T('stops','điểm dừng')+'</p></div></div><div class="intro-side"><span class="stars">⭐ '+state[child].stars+'</span><button class="voice" data-greet="1" aria-label="'+T('Listen','Nghe')+'">🔊</button></div></section>'+bigPlayHTML()+todayHTML()+
 '<section class="card map-card"><div class="sectionhead no-margin"><h2>🗺️ '+T('My adventure map','Bản đồ phiêu lưu của con')+'</h2></div><div class="progress"><span style="width:'+(sum.total?sum.done/sum.total*100:0)+'%"></span></div><div class="trails">'+trails+'</div></section>'}

// ---------- parent corner ----------
const PARENT_TABS=[['children','👨‍👩‍👧','Children','Các con'],['progress','📊','Progress','Tiến độ'],['print','🖨️','Print','In bài'],['settings','⚙️','Settings','Cài đặt']];
function parent(){
 const nav='<nav class="tabs parent-tabs" aria-label="'+T('Parent corner','Góc phụ huynh')+'">'+PARENT_TABS.map(([k,i,en,vi])=>'<button class="navbutton '+(parentTab===k?'on':'')+'" data-ptab="'+k+'">'+i+' '+T(en,vi)+'</button>').join('')+'</nav>';
 let body='';
 if(parentTab==='children')body=programHowHTML()+profileEditorHTML();
 else if(parentTab==='progress')body=profileIds().length?'<div class="parent-grid">'+profileIds().map(parentChildCard).join('')+'</div>':'<p class="muted">'+T('Add a child first.','Hãy thêm bé trước.')+'</p>';
 else if(parentTab==='print')body=printPanelHTML();
 else body=privacyHTML()+backupHTML()+offlineSettings()+voiceSettingHTML()+photoSettings()+ipadCheckPanel()+'<p><button class="plain" data-go="ipad-help">📱 '+T('Install on a tablet or phone','Cài trên máy tính bảng hoặc điện thoại')+'</button></p>';
 return '<section class="intro parent-intro"><div><h1>'+T('Parent corner','Góc phụ huynh')+'</h1><p>'+T('Programs, progress, printing and settings.','Chương trình, tiến độ, in bài và cài đặt.')+'</p></div><button class="primary" data-go="home">'+T('Done','Xong')+'</button></section>'+nav+body}
function programHowHTML(){return '<details class="card how-details"><summary><b>'+T('How the program works','Chương trình hoạt động thế nào')+'</b></summary><p class="muted">'+T('Four age programs, about five milestones in each of six areas. Every round: 🔁 warm-up (often a question missed earlier) → 🧑‍🏫 teacher shows → 🤝 together → ⭐ my turn, with numbers growing step by step → 🏆 challenge → 🧸 a real-world task. Two strong rounds finish a milestone. Gentle: more demos, help after one miss, no challenge. Stretch: harder start and a challenge from the next age program.','Bốn chương trình theo tuổi, mỗi lĩnh vực khoảng năm chặng. Mỗi lượt: 🔁 khởi động (thường là câu con từng sai) → 🧑‍🏫 cô làm mẫu → 🤝 cùng làm → ⭐ con tự làm, số tăng dần → 🏆 thử thách → 🧸 thực hành với đồ vật thật. Hai lượt tốt là xong một chặng. Nhẹ nhàng: làm mẫu nhiều hơn, gợi ý sau một lần sai, không có thử thách. Thử thách: bắt đầu khó hơn, có câu từ chương trình tuổi tiếp theo.')+'</p></details>'}
function printPanelHTML(){if(!profileIds().length)return '<p class="muted">'+T('Add a child first.','Hãy thêm bé trước.')+'</p>';
 const cur=enabledAreas().map(a=>currentMs(child,a)||BAND_MS[bandOf().id][a].at(-1)).filter(Boolean);if(!sheetMs||!MS[sheetMs]||MS[sheetMs].band!==bandOf().id)sheetMs=cur[0]?.id;const m=MS[sheetMs];
 return '<section class="card"><h2>🖨️ '+T('Practice on paper','Luyện tập trên giấy')+'</h2><p class="muted">'+T('A fresh sheet each day from the milestone your child is working on.','Mỗi ngày một bài mới từ chặng bé đang học.')+'</p><div class="fields">'+(profileIds().length>1?'<select data-print-child="1" aria-label="'+T('Child','Bé')+'">'+profileIds().map(id=>'<option value="'+id+'" '+(id===child?'selected':'')+'>'+esc(kids[id].name)+'</option>').join('')+'</select>':'')+'<select data-sheet-ms="1" aria-label="'+T('Milestone','Chặng')+'">'+cur.map(x=>'<option value="'+x.id+'" '+(x.id===sheetMs?'selected':'')+'>'+areaInfo(x.area).icon+' '+esc(tr(x.name))+'</option>').join('')+'</select><button class="primary" data-ms-print="1">🖨️ '+T('Print','In')+'</button><button class="plain" data-ms-key="1">'+(sheetKey?T('Hide answers','Ẩn đáp án'):T('Show answers','Hiện đáp án'))+'</button></div>'+(m?msSheetHTML(m):'')+'</section>'}

// ---------- backup: move progress to another device or browser ----------
const BACKUP_TAG='little-learning-explorers';
function backupHTML(){return guideCardHTML()+'<section class="card" style="margin-bottom:20px"><h2>💾 '+T('Backup & move','Sao lưu & chuyển máy')+'</h2><p class="muted">'+T('Progress lives only in this browser. Save a backup file to keep it safe or to move to another device or web address, then open it there with “Restore”.','Tiến độ chỉ lưu trong trình duyệt này. Lưu một tệp sao lưu để giữ an toàn hoặc chuyển sang máy hay địa chỉ khác, rồi mở tệp đó ở nơi mới bằng “Khôi phục”.')+'</p><div class="inline"><button class="primary" data-backup-save="1">⬇️ '+T('Save backup file','Lưu tệp sao lưu')+'</button><label class="plain file-btn">⬆️ '+T('Restore from file','Khôi phục từ tệp')+'<input type="file" accept="application/json,.json" data-backup-file="1" hidden></label></div><p class="muted small-note" id="backup-status" role="status"></p></section>'}
function backupData(){return JSON.stringify({app:BACKUP_TAG,version:19,savedAt:new Date().toISOString(),state})}
function backupSave(){try{const url=URL.createObjectURL(new Blob([backupData()],{type:'application/json'})),a=document.createElement('a');a.href=url;a.download='learning-explorers-backup-'+day()+'.json';document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(url);a.remove()},2000)}catch(e){}}
function backupRestoreText(text){let data;try{const o=JSON.parse(text);data=o&&o.app===BACKUP_TAG?o.state:o}catch{data=null}
 const okData=data&&typeof data==='object'&&(data.profiles||Object.values(data).some(v=>v&&typeof v==='object'&&Array.isArray(v.history)));
 const st=$('#backup-status');if(!okData){if(st)st.textContent=T('This file is not a Learning Explorers backup.','Tệp này không phải bản sao lưu của ứng dụng.');return false}
 if(!confirm(T('Replace the progress on this device with the backup?','Thay tiến độ trên máy này bằng bản sao lưu?')))return false;
 try{localStorage.setItem('little-math-explorers-v1',JSON.stringify(data))}catch{return false}
 try{location.reload()}catch{}return true}
document.addEventListener('change',e=>{const t=e.target;
 if(t?.dataset?.backupFile){const f=t.files?.[0];if(!f)return;const r=new FileReader();r.onload=()=>backupRestoreText(String(r.result));r.readAsText(f)}
 else if(t?.dataset?.printChild){child=t.value;sheetMs=null;render()}});
document.addEventListener('input',e=>{const t=e.target;if(t?.dataset?.setupName){setupDraft??={name:'',age:'4',theme:'garden'};setupDraft.name=t.value}});

// ---------- buttons ----------
function handleUiButton(d){if(d.msRewatch){const m=MS[d.msRewatch],vid=m&&msVideoId(m);if(vid){stopSpeech();msVideo={id:m.id,vid,origin:'videos'};page='ms-video';render();window.scrollTo(0,0)}return true}
 if(d.gateKey!==undefined){gateKey(d.gateKey);return true}
 if(d.parent||d.go==='parent'){if(page==='parent'&&d.go==='parent'){render();return true}gate(()=>{page='parent';stopSpeech();render();window.scrollTo(0,0)});return true}
 if(d.ptab){parentTab=d.ptab;render();return true}
 if(d.setupStart){setupDraft={name:'',age:'4',theme:'garden'};page='setup';render();window.scrollTo(0,0);return true}
 if(d.addChild||d.profAdd){gate(()=>{setupDraft={name:'',age:'4',theme:'garden'};page='setup';render();window.scrollTo(0,0)});return true}
 if(d.setupAge){setupDraft.age=d.setupAge;render();return true}
 if(d.setupTheme){setupDraft.theme=d.setupTheme;render();return true}
 if(d.setupSave){setupSave();return true}
 if(d.child){if(!kids[d.child])return true;child=d.child;dailyOrigin=null;page='child';render();window.scrollTo(0,0);greet();return true}
 if(d.greet){greet();return true}
 if(d.backupSave){backupSave();return true}
 if(d.go==='home'&&page==='setup'&&!profileIds().length){page='home';render();return true}
 return false;
}

// v19: page title for the hidden h1 on screens without a visible heading
function pageTitle(){const n=kids[child]?.name||'';return ({play:T('Playroom','Phòng chơi'),playroom:T('Playroom','Phòng chơi'),rewards:T('Stickers','Nhãn dán'),'bonus-movies':T('Videos','Video'),'ms-video':T('Lesson video','Video bài học'),game:T('Practice','Luyện tập'),'learning-game':T('Practice','Luyện tập'),complete:T('Well done','Giỏi lắm'),'ms-complete':T('Well done','Giỏi lắm'),'video-lesson':T('Movie','Phim')}[page]||'Sprout')+(n?' · '+n:'')}

// v19: one giant button = the next activity for today (or the playroom when today is done)
function nextToday(id=child){const done=programState(id).today[day()]||[];return todayPlan(id).find(x=>!done.includes(x))||null}
function bigPlayHTML(){const x=nextToday(),m=x&&MS[x];
 return '<button class="big-play" '+(m?'data-ms-open="'+x+'"':'data-go="playroom"')+' aria-label="'+(m?T('Let’s play: ','Chơi thôi: ')+esc(tr(m.name)):T('All done! Playroom','Xong rồi! Phòng chơi'))+'"><span class="big-play-go" aria-hidden="true">▶</span><span class="big-play-text"><b>'+(m?T('Let’s play!','Chơi thôi!'):T('All done! 🎉','Xong rồi! 🎉'))+'</b><small>'+(m?m.icon+' '+esc(tr(m.name)):'🧸 '+T('Playroom','Phòng chơi'))+'</small></span><span class="big-play-pic" aria-hidden="true">'+(m?m.icon:'🧸')+'</span></button>'}

// v19: parent guide (1-minute narrated video + the same steps as text)
const GUIDE_STEPS=[['Add your child: name, age and a favourite world.','Thêm bé: tên, tuổi và thế giới yêu thích.'],['Each day your child taps the big ▶ Let’s play button (about 5 minutes).','Mỗi ngày bé bấm nút lớn ▶ Chơi thôi (khoảng 5 phút).'],['Every activity goes: short video → together → alone. No timers, no penalties.','Mỗi bài: video ngắn → cùng làm → tự làm. Không đếm giờ, không trừ điểm.'],['🔒 Parents opens with a quick sum: progress, printing, language and backup.','🔒 Phụ huynh mở bằng một phép tính nhỏ: tiến độ, in bài, ngôn ngữ và sao lưu.'],['In your browser, tap Share (or the menu) → Add to Home Screen to use it like an app, even offline.','Trong trình duyệt, bấm Chia sẻ (hoặc menu) → Thêm vào Màn hình chính để dùng như app, kể cả khi không có mạng.']];
function guidePage(){const l=state.lang==='vi'?'vi':'en';
 return '<section class="card guide-card"><h1>▶ '+T('1-minute guide for parents','Hướng dẫn 1 phút cho bố mẹ')+'</h1><video class="guide-video" controls playsinline preload="metadata" poster="guide/guide-'+l+'.jpg" src="guide/guide-'+l+'.mp4" aria-label="'+T('Parent guide video','Video hướng dẫn cho bố mẹ')+'"></video><h2>'+T('The steps','Các bước')+'</h2><ol class="guide-steps">'+GUIDE_STEPS.map(([en,vi])=>'<li>'+esc(T(en,vi))+'</li>').join('')+'</ol><div class="complete-buttons"><button class="primary" data-go="'+(profileIds().length?'home':'home')+'">'+(profileIds().length?T('Done','Xong'):T('Add your child','Thêm bé của bạn')+' →')+'</button></div></section>'}
function guideCardHTML(){return '<section class="card guide-mini" style="margin-bottom:20px"><h2>▶ '+T('Parent guide','Hướng dẫn cho bố mẹ')+'</h2><p class="muted">'+T('A narrated 1-minute walk-through: setup, daily play, the lock, backup and Add to Home Screen.','Video 1 phút có lời: cài đặt, chơi mỗi ngày, khoá phụ huynh, sao lưu và thêm vào Màn hình chính.')+'</p><button class="plain" data-go="guide">▶ '+T('Watch the guide','Xem hướng dẫn')+'</button></section>'}

// v19: privacy notes on the welcome page
const PRIVACY_NOTES=[
 ['🙈','No accounts, no sign-up','A first name or nickname is all Sprout needs.','Không tài khoản, không đăng ký','Chỉ cần tên hoặc tên gọi ở nhà của bé.'],
 ['📱','Everything stays on this device','Progress, names and photos are saved only in this browser. Nothing is uploaded.','Mọi thứ ở trên máy này','Tiến độ, tên và ảnh chỉ lưu trong trình duyệt này. Không có gì được tải lên.'],
 ['🚫','No ads, no tracking','No analytics, no ads and no links that leave the app.','Không quảng cáo, không theo dõi','Không thống kê, không quảng cáo, không có liên kết ra ngoài ứng dụng.'],
 ['🎤','Microphone only when tapped','“Say it” records 3 seconds, plays it back once, then it is gone. Never saved or sent.','Micrô chỉ bật khi bấm','“Nói thử” ghi 3 giây, phát lại một lần rồi xoá. Không lưu, không gửi đi.'],
 ['🔒','Grown-up lock','Settings, reset and backups open only after a quick sum.','Khoá phụ huynh','Cài đặt, xoá dữ liệu và sao lưu chỉ mở sau một phép tính nhỏ.'],
 ['💾','You keep the backup','A backup is a file you save yourself. Clearing the browser’s website data erases progress, so keep one.','Bạn giữ bản sao lưu','Bản sao lưu là tệp do bạn tự lưu. Xoá dữ liệu trang web trong trình duyệt sẽ mất tiến độ, nên hãy giữ một bản.']];
function privacyHTML(){return '<section class="card privacy-card" aria-labelledby="privacy-h"><h2 id="privacy-h">🛡️ '+T('Your family’s privacy','Quyền riêng tư của gia đình bạn')+'</h2><ul class="privacy-list">'+PRIVACY_NOTES.map(([i,en,enD,vi,viD])=>'<li><span class="privacy-icon" aria-hidden="true">'+i+'</span><span><b>'+T(en,vi)+'</b><small>'+T(enD,viD)+'</small></span></li>').join('')+'</ul></section>'}

// v20: the Videos tab = rewatch every map lesson the child has opened, plus the extra lessons
function myLessonVideos(id=child){const out=[],seen=new Set();for(const m of mapOrder(id)){if(!msUnlocked(id,m))continue;const vid=msVideoId(m);if(!vid||seen.has(vid))continue;seen.add(vid);out.push({m,vid})}return out}
function videoLessonsPage(){const mine=myLessonVideos(),P=programState(),total=new Set(mapOrder().map(msVideoId).filter(Boolean)).size;
 const tile=(x)=>'<button class="lesson-tile" data-ms-rewatch="'+x.m.id+'"><div class="lesson-poster"><img src="level-videos/'+x.vid+'.jpg" alt=""><span class="lesson-play-symbol">▶</span></div><div class="lesson-tile-copy"><h3>'+x.m.icon+' '+esc(tr(x.m.name))+'</h3><small>'+(P.ms[x.m.id]?.mastered?'⭐ '+T('Learned','Đã thuộc'):P.videos[x.vid]?'✓ '+T('Watched','Đã xem'):'🆕 '+T('New','Mới'))+'</small></div></button>';
 return tabs()+'<section class="intro '+themeOf().css+'"><div class="intro-main">'+avatarHTML(child)+'<div><h1>📺 '+T('Videos','Video')+'</h1><p>'+T('Watch a lesson again any time, then try it.','Xem lại bài học bất cứ lúc nào, rồi thử làm nhé.')+'</p></div></div><span class="stars">⭐ '+state[child].stars+'</span></section>'+
 '<section class="card video-shelf"><h2>🗺️ '+T('My lessons','Bài học của con')+' <small class="muted">'+mine.length+' / '+total+'</small></h2>'+(mine.length?'<div class="lesson-grid">'+mine.map(tile).join('')+'</div>':'<p class="muted">'+T('Open a stop on the map to add its video here.','Mở một điểm trên bản đồ để thêm video vào đây.')+'</p>')+(mine.length<total?'<p class="muted small-note">🔒 '+T('More videos unlock as you move along the map.','Thêm video sẽ mở khi con đi tiếp trên bản đồ.')+'</p>':'')+'</section>'+
 '<section class="card video-shelf"><h2>⭐ '+T('Extra lessons','Bài học thêm')+'</h2><p class="muted">'+T('A short video, then a few new questions.','Một video ngắn, rồi vài câu hỏi mới.')+'</p><div class="lesson-grid">'+childLessons().map(id=>{const l=lessonInfo(id),r=lessonRecord(id);return '<button class="lesson-tile" data-video-open="'+id+'"><div class="lesson-poster"><img src="lessons/'+id+'.jpg" alt=""><span class="lesson-play-symbol">▶</span></div><div class="lesson-tile-copy"><h3>'+l.icon+' '+tr(l.title)+'</h3><p>'+tr(l.desc)+'</p><small>'+(r.rounds?'✓ '+T('Practice completed','Đã luyện tập'):r.watched?T('Watched · practice next','Đã xem · luyện tập tiếp'):T('Short video + practice','Video ngắn + luyện tập'))+'</small></div></button>'}).join('')+'</div></section>'}
