// On-screen Vietnamese wording for the advanced instructions (spoken via voice.js).
window.VI_EXACT_PROMPTS={"seq":"Con tìm số còn thiếu trong dãy nhé!","calc":"Con tìm số còn thiếu trong phép tính nhé!","greater":"Con chọn số lớn hơn nhé!","smaller":"Con chọn số nhỏ hơn nhé!","sum":"Con tính xem tất cả có bao nhiêu nhé!","sub":"Con tính xem còn lại bao nhiêu nhé!","lower":"Con tìm chữ thường tương ứng với chữ in hoa nhé!","first":"Từ này bắt đầu bằng chữ cái nào?","listen":"Con nghe từ tiếng Anh rồi chọn hình tương ứng nhé!","word":"Con chọn từ tiếng Anh tương ứng với hình nhé!","trace":"Con bắt đầu từ chấm xanh rồi tô theo đường chấm nhé!","sort":"Con kéo hình vào đúng nhóm nhé!","pattern":"Hình nào đứng tiếp theo?","gap":"Con tìm hình còn thiếu trong dãy nhé!","color":"Con tìm màu giống màu mẫu nhé!","shape":"Con tìm hình giống hình mẫu nhé!","both":"Con ghép đúng cả màu sắc và hình dạng nhé!","shade":"Con tìm đúng màu giống màu mẫu nhé!","object_shape":"Đồ vật này có hình dạng giống hình nào?","tool":"Con chọn đồ dùng phù hợp với việc trong hình nhé!","next_step":"Con xem các hình rồi chọn việc cần làm tiếp theo nhé!","missing_step":"Con tìm việc còn thiếu trong dãy hình nhé!","place":"Con cất đồ vật này vào đâu?"};
'use strict';
// Extended original curriculum. Stable legacy level indices preserve progress.
const olderMathExpansion=[
 ['🦋','Count in twos','Đếm cách hai','skip2',2],
 ['🌸','Count in fives','Đếm cách năm','skip5',5],
 ['🏰','Count in tens','Đếm cách mười','skip10',10],
 ['🔢','Before, between & after','Số liền trước, liền sau và số ở giữa','neighbors',100],
 ['👑','Make ten','Ghép số để được 10','bond10',10],
 ['🎀','Addition within 20','Cộng trong phạm vi 20','add20',20],
 ['💎','Subtraction within 20','Trừ trong phạm vi 20','sub20',20],
 ['🪄','Find the missing addend','Tìm số hạng còn thiếu','missingadd',20],
 ['🌷','Find the missing part','Tìm số còn thiếu trong phép trừ','missingsub',20],
 ['🦄','Doubles & near doubles','Cộng hai số bằng nhau hoặc gần bằng nhau','doubles',20],
 ['🔢','Compare numbers to 100','So sánh các số trong phạm vi 100','compare100',100],
 ['🏰','Tens and ones','Hàng chục và hàng đơn vị','tens',100],
 ['🎁','Three groups together','Gộp ba nhóm','triple',20],
 ['🌟','Mixed math adventure','Thử thách toán tổng hợp','mixed',20]
];
const olderSkillExpansion={
 english:[['Match uppercase & lowercase','Ghép chữ hoa với chữ thường'],['Listen and recognize words','Nghe và nhận ra từ'],['First-letter challenge','Thử thách chữ cái đầu tiên'],['Match words to pictures','Ghép từ với hình'],['Mixed English challenge','Thử thách tiếng Anh tổng hợp']],
 writing:[['Zigzags & loops','Nét gấp khúc và nét móc'],['More numbers','Tập tô các chữ số'],['Capital letters','Tập tô chữ in hoa'],['Curves & letter forms','Nét cong và dáng chữ'],['Mixed pencil challenge','Thử thách tô nét tổng hợp']],
 logic:[['AAB & ABB patterns','Quy luật AAB và ABB'],['Three-item patterns','Quy luật ba hình'],['Find a missing pattern item','Tìm hình còn thiếu trong dãy'],['Sort into three groups','Phân loại thành ba nhóm'],['Mixed logic challenge','Thử thách tư duy tổng hợp']],
 colors:[['New shades and shapes','Thêm màu sắc và hình dạng'],['Match two features','Ghép theo hai đặc điểm'],['Compare close color shades','Phân biệt các sắc độ gần nhau'],['Shapes in everyday objects','Nhận ra hình dạng của đồ vật'],['Mixed visual challenge','Thử thách quan sát tổng hợp']],
 life:[['Tools and their uses','Đồ dùng và công dụng'],['Order more routines','Sắp xếp các việc hằng ngày'],['Fill a missing step','Tìm bước còn thiếu'],['Match objects to places','Ghép đồ vật với nơi cất'],['Mixed daily-life challenge','Thử thách kỹ năng sống tổng hợp']]
};
function skillsFor(id,area){return area==='math'?courses[id].map(x=>x[1]):[...(id==='k4'?[...skillNames[area],...olderSkillExpansion[area].map(x=>L2(...x))]:skillNames[area]),...extSkillNames(id,area)]}
function masteryRounds(id){return id==='k4'?3:2}
function masteryAccuracy(id){return id==='k4'?.85:.8}
function advanceSkill(id,area,level,accuracy){
 const p=areaProgress(id,area),needed=masteryRounds(id);p.streak??={};p.mastered??=[];
 if(!p.mastered.includes(level))p.streak[level]=accuracy>=masteryAccuracy(id)?Math.min(needed,(p.streak[level]||0)+1):0;
 if(p.streak[level]>=needed&&!p.mastered.includes(level))p.mastered.push(level);
 if(p.level===level&&p.mastered.includes(level)&&level<skillsFor(id,area).length-1){p.level++;return true}
 return false;
}
function curriculumMigration(){
 ensureLearning();
 // Migration runs once; advance an old maximum already marked mastered.
 for(const id of ['k4','k2'].filter(x=>kids[x]&&state[x])){
  const p=state[id];p.recent??={};p.mastered??=[];
  for(const area of learningAreas){
   const ap=areaProgress(id,area.id);ap.recent??={};ap.mastered??=[];ap.streak??={};
   let cap=skillsFor(id,area.id).length-1;ap.level=Math.max(0,Math.min(cap,Number(ap.level)||0));
   if(id==='k4'&&!p.expandedCurriculum&&((area.id==='math'&&ap.level===9)||(area.id!=='math'&&ap.level===2))&&ap.mastered.includes(ap.level))ap.level++;
  }
  p.expandedCurriculum=true;
 }
 save();
}
function signature(q){
 if(q.type==='trace')return 'trace:'+q.path.label+':'+q.path.points.map(p=>p.join(',')).join(';');
 if(q.novelty)return q.novelty;
 return [q.kind||q.type,q.prompt.en,q.visual||'',q.visualLabel||'',q.item?.id||'',q.item?.color||'',q.item?.visual||'',q.answer].join('|');
}
function variedQuestion(id,area,level,rng=Math.random,history=null,scale=1){
 const make=()=>area==='math'?question(id,level,rng,scale):learnQuestion(id,area,level,rng);
 const p=history===null?areaProgress(id,area):null;let recent=history??(p.recent??={})[level]??[];
 let candidate,key,oldest=-Infinity,backup;
 // Prefer a fresh semantic exercise; if a finite skill is exhausted, take its least recent item.
 for(let i=0;i<100;i++){
  candidate=make();key=signature(candidate);let pos=recent.lastIndexOf(key);
  if(pos===-1){backup=candidate;break}
  if(-pos>oldest&&key!==recent.at(-1)){oldest=-pos;backup=candidate}
 }
 candidate=backup||candidate;key=signature(candidate);recent.push(key);if(recent.length>48)recent.splice(0,recent.length-48);
 if(p){p.recent[level]=recent;save()}
 return candidate;
}
function uniqueSheet(id,area,level,count,rng){let history=[];return Array.from({length:count},()=>variedQuestion(id,area,level,rng,history))}
function exactPrompt(en,key){const line=window.VI_EXACT_PROMPTS?.[key];if(!line)throw Error('Missing exact instruction '+key);return L(en,line)}
function matchExpandedMathVoice(q){
 const kind=q.kind,k=['skip2','skip5','skip10','neighbors'].includes(kind)?'seq':kind==='compare100'?(q.viCue[0]==='compare_big'?'greater':'smaller'):['bond10','missingadd','missingsub'].includes(kind)?'calc':kind==='sub20'?'sub':'sum';
 q.prompt=exactPrompt(q.prompt.en,k);
 // Keep equation and sequence operands in the exact order shown, from the original voice library.
 const words=q.visual.match(/\d+|[+−= ?]/g).filter(x=>x.trim());
 const keys=words.map(x=>({'?':'blank','+':'plus','−':'minus','=':'equals'}[x]||'num_'+x));
 if(kind==='compare100')keys.splice(1,0,'and');
 q.viCue=['exact_'+k,...keys];
 q.exactVoice='exact_'+k;
 q.viHint=q.exactVoice; q.hint=q.prompt;
 q.spoken=L(q.spoken?.en||q.prompt.en,q.prompt.vi);
 return q;
}
function expandedMath(level,rng){
 const row=courses.k4[level],kind=row[2],rand=(a,b)=>Math.floor(rng()*(b-a+1))+a,pick=a=>a[rand(0,a.length-1)],shuffle=a=>shuffled(a,rng),num=n=>'num_'+n;
 if(kind==='mixed')return expandedMath(rand(10,courses.k4.length-2),rng);
 let q={kind,label:row[1],visual:'',choices:[],prompt:L('Find the missing number.','Con tìm số còn thiếu nhé!'),hint:L('Look carefully and try again.','Con nhìn kỹ rồi thử lại nhé!'),viHint:'try'},a,b,c,n;
 const numbers=(answer,hi=100,lo=0)=>shuffle([answer,...shuffle(Array.from({length:hi-lo+1},(_,i)=>lo+i).filter(x=>x!==answer).sort((a,b)=>Math.abs(a-answer)-Math.abs(b-answer)).slice(0,8)).slice(0,3)]);
 if(['skip2','skip5','skip10','neighbors'].includes(kind)){
  let step=kind==='neighbors'?1:row[3];let first=kind==='neighbors'?rand(1,96):step*rand(0,Math.floor((100-4*step)/step));const pos=rand(0,4),seq=Array.from({length:5},(_,i)=>first+i*step);
  n=seq[pos];q.visual=seq.map((x,i)=>i===pos?'?':x).join('   ');q.answer=n;q.choices=numbers(n,100);q.viCue=['missing',...seq.map((x,i)=>i===pos?'blank':num(x))];q.viHint='hint_missing';q.hint=L('Find the step between the other numbers.','Con xem các số cách nhau bao nhiêu rồi tìm số còn thiếu nhé!');return q
 }
 if(kind==='compare100'){
  a=rand(0,99);b=rand(a+1,100);const greater=rng()<.5;n=greater?b:a;
  q.prompt=greater?L('Which number is greater?','Số nào lớn hơn?'):L('Which number is smaller?','Số nào nhỏ hơn?');q.visual=shuffle([a,b]).join('   ');q.answer=n;q.choices=shuffle([a,b]);q.viCue=[greater?'compare_big':'compare_small',num(a),'and',num(b)];q.viHint=greater?'hint_compare_big':'hint_compare_small';return q
 }
 if(kind==='bond10'){a=rand(0,10);n=10-a;q.visual=a+' + ? = 10';q.answer=n;q.viCue=[num(a),'plus','blank','equals',num(10)];q.hint=L('Count up until you reach ten.','Con đếm thêm cho đủ mười nhé!');q.viHint='hint_add'}
 else if(kind==='missingadd'){c=rand(5,20);a=rand(0,c);n=c-a;const left=rng()<.5;q.visual=left?'? + '+a+' = '+c:a+' + ? = '+c;q.answer=n;q.viCue=left?['blank','plus',num(a),'equals',num(c)]:[num(a),'plus','blank','equals',num(c)];q.viHint='hint_add'}
 else if(kind==='missingsub'){a=rand(4,20);c=rand(0,a);n=a-c;q.visual=a+' − ? = '+c;q.answer=n;q.viCue=[num(a),'minus','blank','equals',num(c)];q.viHint='hint_subtract'}
 else if(kind==='triple'){a=rand(1,6);b=rand(1,6);c=rand(1,20-a-b);n=a+b+c;q.visual=a+' + '+b+' + '+c+' = ?';q.answer=n;q.viCue=[num(a),'plus',num(b),'plus',num(c),'equals','add'];q.prompt=L('How many altogether?','Tất cả có bao nhiêu?');q.viHint='hint_add'}
 else if(kind==='tens'){a=rand(1,9)*10;b=rand(0,9);n=a+b;q.visual=a+' + '+b+' = ?';q.answer=n;q.viCue=[num(a),'plus',num(b),'equals','add'];q.prompt=L('How many altogether?','Gộp lại được bao nhiêu?');q.viHint='hint_add'}
 else if(kind==='sub20'){a=rand(1,20);b=rand(0,a);n=a-b;q.visual=a+' − '+b+' = ?';q.answer=n;q.viCue=[num(a),'minus',num(b),'equals','subtract'];q.prompt=L('How many are left?','Còn lại bao nhiêu?');q.viHint='hint_subtract';}
 else {a=kind==='doubles'?rand(1,10):rand(1,19);b=kind==='doubles'?Math.max(0,Math.min(20-a,a+rand(-1,1))):rand(1,20-a);n=a+b;q.visual=a+' + '+b+' = ?';q.answer=n;q.viCue=[num(a),'plus',num(b),'equals','add'];q.prompt=L('How many altogether?','Tất cả có bao nhiêu?');q.viHint='hint_add'}
 q.choices=numbers(q.answer,kind==='tens'?100:20);q.spoken=L(q.visual.replace('−',' minus ').replaceAll('+',' plus ').replace('=',' equals ').replace('?',' what'),'');return q;
}
const extraVocab=[
 ['🦋','butterfly','con bướm'],['🐰','rabbit','con thỏ'],['🐻','bear','con gấu'],['🦉','owl','con cú'],['🐢','turtle','con rùa'],['🐟','fish','con cá'],['🐦','bird','con chim'],['🍓','strawberry','quả dâu tây'],['🍇','grapes','quả nho'],['🍐','pear','quả lê'],['🍊','orange','quả cam'],['🥕','carrot','củ cà rốt'],['🍉','watermelon','quả dưa hấu'],['🌈','rainbow','cầu vồng'],['🌙','moon','mặt trăng'],['☁️','cloud','đám mây'],['🪁','kite','cái diều'],['📚','books','sách'],['🧸','teddy bear','gấu bông'],['🎁','gift','món quà'],['🪄','wand','đũa thần'],['👗','dress','váy'],['👟','shoe','giày'],['🧢','cap','mũ lưỡi trai'],['🚲','bicycle','xe đạp'],['🚀','rocket','tên lửa'],['🚌','bus','xe buýt'],['🛶','boat','thuyền'],['🧁','cupcake','bánh nhỏ'],['🧃','juice','nước hoa quả'],['🧩','puzzle','trò ghép hình'],['🪴','plant','cây cảnh']
];
const extraPaths=[
 ['W','Zigzag','Nét gấp khúc',[[.12,.2],[.3,.8],[.5,.3],[.7,.8],[.88,.2]]],
 ['S','Letter S','Chữ S',[[.73,.22],[.55,.12],[.35,.2],[.25,.35],[.37,.49],[.65,.58],[.75,.73],[.63,.86],[.38,.86],[.22,.75]]],
 ['∩','Arch','Nét vòng cung',[[.18,.85],[.18,.45],[.28,.24],[.5,.15],[.72,.24],[.82,.45],[.82,.85]]],
 ['∿∿','Double wave','Hai nét lượn sóng',[[.08,.5],[.18,.22],[.28,.5],[.38,.78],[.48,.5],[.58,.22],[.68,.5],[.78,.78],[.9,.5]]],
 ['3','Number 3','Số 3',[[.26,.18],[.62,.15],[.76,.25],[.62,.43],[.45,.48],[.65,.5],[.78,.67],[.65,.82],[.43,.86],[.23,.77]]],
 ['5','Number 5','Số 5',[[.75,.16],[.3,.16],[.27,.49],[.53,.43],[.75,.55],[.79,.7],[.66,.83],[.42,.87],[.23,.76]]],
 ['6','Number 6','Số 6',[[.72,.17],[.48,.2],[.29,.42],[.22,.65],[.32,.83],[.57,.86],[.76,.72],[.69,.55],[.47,.48],[.29,.56]]],
 ['8','Number 8','Số 8',[[.5,.5],[.3,.32],[.32,.19],[.5,.12],[.72,.18],[.74,.32],[.5,.5],[.27,.68],[.3,.83],[.5,.9],[.72,.83],[.75,.68],[.5,.5]]],
 ['9','Number 9','Số 9',[[.67,.45],[.43,.5],[.25,.39],[.25,.22],[.44,.12],[.66,.16],[.76,.36],[.69,.62],[.5,.82],[.35,.87]]],
 ['0','Number 0','Số 0',Array.from({length:32},(_,i)=>[.5+.2*Math.sin(i*2*Math.PI/31),.5-.37*Math.cos(i*2*Math.PI/31)])],
 ['C','Letter C','Chữ C',[[.78,.24],[.62,.13],[.36,.15],[.2,.34],[.18,.58],[.32,.79],[.58,.87],[.78,.75]]],
 ['M','Letter M','Chữ M',[[.2,.85],[.2,.15],[.5,.52],[.8,.15],[.8,.85]]],
 ['N','Letter N','Chữ N',[[.25,.85],[.25,.15],[.75,.85],[.75,.15]]],
 ['Z','Letter Z','Chữ Z',[[.2,.15],[.8,.15],[.2,.85],[.8,.85]]],
 ['J','Letter J','Chữ J',[[.69,.15],[.69,.64],[.62,.8],[.45,.86],[.28,.8],[.22,.65]]],
 ['G','Letter G','Chữ G',[[.77,.22],[.62,.13],[.35,.17],[.19,.41],[.19,.65],[.37,.84],[.63,.86],[.77,.7],[.77,.54],[.54,.54]]],
 ['O','Letter O','Chữ O',Array.from({length:32},(_,i)=>[.5+.23*Math.sin(i*2*Math.PI/31),.5-.36*Math.cos(i*2*Math.PI/31)])],
 ['🌀','Spiral','Nét xoắn ốc',Array.from({length:45},(_,i)=>{let a=i*2*Math.PI/22,r=.31-i*.0055;return [.5+r*.75*Math.cos(a),.5+r*Math.sin(a)]})]
].map(([label,en,vi,points])=>({label,name:{en,vi},points}));
const advancedColors=[['orange','cam','#ef9941'],['brown','nâu','#976544'],['teal','xanh ngọc','#37a5a2'],['grey','xám','#8c929d'],['white','trắng','#f9f9f6'],['black','đen','#272a32']];
const advancedShapes=[['diamond','hình thoi','◆'],['oval','hình bầu dục','⬭'],['rectangle','hình chữ nhật','▬'],['heart','hình trái tim','♥'],['hexagon','hình lục giác','⬢'],['crescent','hình trăng khuyết','☾']];
const lifePlaces=[
 ['🪥','🚿','Bathroom','Phòng tắm'],['🧼','🚿','Bathroom','Phòng tắm'],['🧴','🚿','Bathroom','Phòng tắm'],['🥄','🍽️','Kitchen','Nhà bếp'],['🍴','🍽️','Kitchen','Nhà bếp'],['🥣','🍽️','Kitchen','Nhà bếp'],['🛏️','🛌','Bedroom','Phòng ngủ'],['🧸','🛌','Bedroom','Phòng ngủ'],['🧦','👕','Clothes drawer','Ngăn đựng quần áo'],['👚','👕','Clothes drawer','Ngăn đựng quần áo'],['📖','📚','Bookshelf','Giá sách'],['📕','📚','Bookshelf','Giá sách'],['🧩','🧺','Toy basket','Giỏ đồ chơi'],['🚗','🧺','Toy basket','Giỏ đồ chơi']
];
const lifePairs=[['🪥','🦷','Brush teeth','Đánh răng'],['🧼','👐','Wash hands','Rửa tay'],['🥄','🥣','Eat soup','Ăn súp'],['🖍️','📄','Draw','Vẽ tranh'],['🧹','🧽','Clean','Dọn dẹp'],['👟','🧦','Get dressed','Mặc quần áo'],['🌂','🌧️','Stay dry','Che mưa'],['🫗','🥤','Pour a drink','Rót nước'],['🪮','💇','Comb hair','Chải tóc'],['🪴','💧','Water a plant','Tưới cây'],['📚','📖','Read','Đọc sách'],['🧺','🧸','Put toys away','Cất đồ chơi']];
const moreRoutines=[
 ['Set the table','Dọn bàn ăn',[['🍽️','Put down a plate','Đặt đĩa'],['🥄','Put down a spoon','Đặt thìa'],['🥤','Put down a cup','Đặt cốc'],['🪑','Sit down','Ngồi vào bàn']]],
 ['Get ready for bed','Chuẩn bị đi ngủ',[['🛁','Have a bath','Tắm'],['🪥','Brush teeth','Đánh răng'],['👕','Put on pajamas','Mặc đồ ngủ'],['📖','Read a story','Đọc truyện'],['🛏️','Get into bed','Lên giường']]],
 ['Care for a plant','Chăm sóc cây',[['🪴','Look at the plant','Quan sát cây'],['💧','Water gently','Tưới nhẹ'],['☀️','Set by the window','Đặt gần cửa sổ']]],
 ['Get ready to paint','Chuẩn bị vẽ',[['📄','Put out paper','Lấy giấy'],['🎨','Choose colors','Chọn màu'],['🖌️','Paint','Vẽ'],['🧽','Clean up','Dọn dẹp']]],
 ['Put on outdoor clothes','Mặc đồ ra ngoài',[['👕','Put on shirt','Mặc áo'],['🧦','Put on socks','Đi tất'],['👟','Put on shoes','Đi giày'],['🧢','Put on hat','Đội mũ']]],
 ['Have a snack','Ăn bữa phụ',[['👐','Wash hands','Rửa tay'],['🍎','Choose a snack','Chọn đồ ăn'],['🍽️','Put on a plate','Đặt lên đĩa'],['🧺','Clean up','Dọn dẹp']]]
].map(([en,vi,steps])=>({en,vi,steps}));
function advancedLearn(id,area,lev,rng){
 let level=lev===7?3+Math.floor(rng()*4):lev;
 const pick=a=>randPick(a,rng),choose=(target,pool,n=4)=>makeChoices(target,pool,n,rng),shuffle=a=>shuffled(a,rng),choice=(prompt,visual,target,pool,cue,extra={})=>({type:'choice',prompt:exactPrompt(prompt.en,cue),visual,cue:'exact_'+cue,exactVoice:'exact_'+cue,answer:target.id,choices:choose(target,pool),...extra}),drag=(prompt,item,target,pool,cue)=>({type:'drag',prompt:exactPrompt(prompt.en,cue),item,cue:'exact_'+cue,exactVoice:'exact_'+cue,answer:target.id,choices:choose(target,pool)});
 if(area==='writing'){
  let pool=level===3?[...extraPaths.slice(0,4),tracePaths[2],tracePaths[3],extraPaths[17]]:level===4?[...extraPaths.slice(4,10),tracePaths[6],tracePaths[7],tracePaths[9]]:level===5?[...extraPaths.slice(10,17),tracePaths[5],tracePaths[8],extraPaths[1]]:[extraPaths[1],extraPaths[2],...extraPaths.slice(14),tracePaths[4],tracePaths[5],tracePaths[3]];
  let path=pick(pool);return {type:'trace',path,title:path.name,cue:'exact_trace',exactVoice:'exact_trace',prompt:exactPrompt('Start at the green dot and trace the whole path.','trace')}
 }
 if(area==='english'){
  let pool=[...vocab.k4,...extraVocab],word=pick(pool);
  if(level===3){let letters='ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split(''),letter=pick(letters),options=letters.map(x=>opt(x,x.toLowerCase()));return choice(L2('Find the matching lowercase letter.','Con tìm chữ thường tương ứng với chữ in hoa nhé!'),letter,options.find(x=>x.id===letter),options,'lower')}
  if(level===5){let letters='ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').map(x=>opt(x,x));let first=word[1][0].toUpperCase();return choice(L2('Which letter starts this word?','Từ này bắt đầu bằng chữ cái nào?'),word[0],letters.find(x=>x.id===first),letters,'first',{english:word[1]})}
  let options=pool.map(x=>opt(x[1],level===4?x[0]:'',level===6?x[1]:''));let target=options.find(x=>x.id===word[1]);
  if(level===4)return choice(L2('Listen and choose the picture.','Con nghe từ tiếng Anh rồi chọn hình tương ứng nhé!'),'🔊',target,options,'listen',{english:word[1],listenOnly:true});
  return choice(L2('Match the picture to its English word.','Con chọn từ tiếng Anh tương ứng với hình nhé!'),word[0],target,options,'word',{english:word[1]})
 }
 if(area==='logic'){
  let theme=themeObjects('k4').concat(['🎁','🎈','🐰','🍓','🌙','⭐','🐻','🌈']);
  if(level===6){
   const cats=[['flowers','🌸','Flowers','Hoa',['🌷','🌻','🌹','🪻']],['animals','🐰','Animals','Động vật',['🐻','🐱','🐶','🦋']],['fruit','🍎','Fruit','Trái cây',['🍓','🍐','🍉','🍇']],['toys','🧸','Toys','Đồ chơi',['🪁','🧩','🎈','🪀']],['clothes','👗','Clothes','Quần áo',['🧦','👚','🧢','🧤']]];
   let cat=pick(cats),options=cats.map(x=>opt(x[0],x[1],state.lang==='vi'?x[3]:x[2])),item=opt('object',pick(cat[4]));return drag(L2('Sort the item into the correct group.','Con kéo hình vào đúng nhóm nhé!'),item,options.find(x=>x.id===cat[0]),options,'sort')
  }
  let a=pick(theme),b=pick(theme.filter(x=>x!==a)),c=pick(theme.filter(x=>x!==a&&x!==b)),pattern=level===3?pick([[a,a,b],[a,b,b]]):level===4?pick([[a,b,c],[a,b,a,c],[a,a,b,c]]):pick([[a,b,c],[a,a,b],[a,b,b],[a,b,a,c]]);
  let seq=Array.from({length:pattern.length*2+1},(_,i)=>pattern[i%pattern.length]),pos=level===5?Math.floor(rng()*(seq.length-2))+1:seq.length-1,target=seq[pos],options=theme.map(x=>opt(x,x));return choice(level===5?L2('Find the missing picture in the pattern.','Con tìm hình còn thiếu trong dãy nhé!'):L2('What comes next?','Hình nào đứng tiếp theo?'),seq.map((x,i)=>i===pos?'?':x).join(' '),options.find(x=>x.id===target),options,level===5?'gap':'pattern')
 }
 if(area==='colors'){
  let colors=[...colorSet,...advancedColors],shapes=[...shapeSet,...advancedShapes],c=pick(colors),s=pick(shapes);
  let co=x=>opt(x[0],'',state.lang==='vi'?x[1]:x[0],x[2]),so=x=>opt(x[0],x[2],state.lang==='vi'?x[1]:x[0]);
  if(level===3)return rng()<.5?drag(L2('Match the color.','Con ghép hai màu giống nhau nhé!'),opt(c[0],'','',c[2]),co(c),colors.map(co),'color'):choice(L2('Find the matching shape.','Con tìm hình giống hình mẫu nhé!'),s[2],so(s),shapes.map(so),'shape');
  if(level===4){let combo=(x,y)=>opt(x[0]+'-'+y[0],y[2],state.lang==='vi'?y[1]+' màu '+x[1]:x[0]+' '+y[0],x[2]);let target=combo(c,s),otherColor=pick(colors.filter(x=>x!==c)),otherShape=pick(shapes.filter(x=>x!==s));return {type:'drag',prompt:exactPrompt('Match both color and shape.','both'),item:opt(target.id,s[2],'',c[2]),cue:'exact_both',exactVoice:'exact_both',answer:target.id,choices:shuffle([target,combo(c,otherShape),combo(otherColor,s),combo(otherColor,otherShape)])}}
  if(level===5){
   let family=pick([['#f6c8dd','#ec8abd','#ce5a97','#a63a72'],['#c0e4f6','#83bce8','#5594dc','#3865a5'],['#d2edbc','#9ad394','#72b76e','#41834e'],['#f9e5a3','#f2ce55','#e0b63e','#c89a2e'],['#ebd9ff','#c9a3ee','#ab86df','#8158b6'],['#f6d6ba','#efa86e','#e88d40','#c46f2e']]);let selected=pick(family),opts=family.map(x=>opt(x,'','',x));return drag(L2('Match the exact shade.','Con tìm đúng sắc độ của màu mẫu nhé!'),opt(selected,'','',selected),opts.find(x=>x.id===selected),opts,'shade')
  }
  let objects=[['🪙','circle'],['⚽','circle'],['🍕','triangle'],['🔺','triangle'],['📱','rectangle'],['📕','rectangle'],['🥚','oval'],['💎','diamond'],['⭐','star'],['❤️','heart'],['🟩','square'],['🪟','square']],selected=pick(objects);let options=shapes.map(y=>opt(y[0],y[2]));return choice(L2('Find the shape that looks like the object.','Con tìm hình có dạng giống đồ vật này nhé!'),selected[0],options.find(o=>o.id===selected[1]),options,'object_shape')
 }
 if(area==='life'){
  if(level===3){let p=pick(lifePairs),pool=lifePairs.map(x=>opt(x[0],x[0]));return choice(L2('Choose the object that helps with the pictured activity.',''),p[1],pool.find(x=>x.id===p[0]),pool,'tool',{visualLabel:T(p[2],p[3])})}
  if(level===6){let pair=pick(lifePlaces),pool=[...new Map(lifePlaces.map(x=>[x[1],opt(x[1],x[1],state.lang==='vi'?x[3]:x[2])])).values()];return drag(L2('Where does this belong?','Con cất đồ vật này vào đâu?'),opt('object',pair[0]),pool.find(x=>x.id===pair[1]),pool,'place')}
  let routine=pick([...routines,...moreRoutines]),pos=level===5?1+Math.floor(rng()*(routine.steps.length-2)):1+Math.floor(rng()*(routine.steps.length-1)),target=routine.steps[pos],pool=routine.steps.map(x=>opt(x[0],x[0],state.lang==='vi'?x[2]:x[1]));
  return choice(L2(level===5?'Find the missing step in the pictures.':'Look at the pictures and choose the next step.',''),level===5?routine.steps.map((x,i)=>i===pos?'?':x[0]).join(' '):routine.steps.slice(0,pos).map(x=>x[0]).join(' '),pool.find(x=>x.id===target[0]),pool,level===5?'missing_step':'next_step',{visualLabel:T(routine.en,routine.vi)})
 }
 throw Error('Unknown advanced skill');
}
// Rotate hands-on activities by the calendar rather than repeating one weekly script.
const dailyVariations={
 math:{k4:[
 ['Use 20 large blocks. Build two towers, count them and find their total.','Dùng 20 khối đồ chơi lớn. Xây hai tháp, đếm từng tháp rồi tìm tổng số khối.'],
 ['Put ten large toys on a mat. Hide some beneath a cloth. Work out how many are hidden.','Đặt 10 đồ chơi lớn trên thảm. Che một vài món bằng khăn rồi tìm xem có bao nhiêu món bị che.'],
 ['Arrange objects in pairs, then count by twos. Try groups of five when ready.','Xếp đồ vật thành từng đôi rồi đếm cách hai. Khi con đã quen, thử xếp nhóm năm.'],
 ['Use two bowls and move five objects from one to the other. Talk about the total, what remains and how many moved.','Dùng hai chiếc bát và chuyển năm đồ vật từ bát này sang bát kia. Cùng nói về tổng số, số còn lại và số đã chuyển.'],
 ['Bundle craft sticks into tens with a grown-up, then count leftover sticks.','Cùng người lớn bó que thủ công thành từng bó mười rồi đếm các que còn lẻ.']
 ],k2:[
 ['Park two toy cars in a box. Add one more and count together.','Đỗ hai ô tô đồ chơi vào hộp. Thêm một chiếc rồi cùng đếm.'],
 ['Build a tower of three large blocks, then take it apart one block at a time.','Xây tháp bằng ba khối lớn rồi tháo từng khối một.'],
 ['Make two groups of toy animals. Point to the bigger group.','Chia các con vật đồ chơi thành hai nhóm rồi chỉ nhóm có nhiều hơn.']
 ]},
 english:{k4:[
 ['Find five objects beginning with different English sounds. Say their names and group matching first letters.','Tìm năm đồ vật có âm đầu tiếng Anh khác nhau. Gọi tên và ghép các chữ cái đầu giống nhau.'],
 ['Choose three picture books. Point to a letter and find another word with the same first letter.','Chọn ba quyển sách tranh. Chỉ một chữ cái rồi tìm từ khác bắt đầu bằng chữ đó.'],
 ['Draw four familiar objects, label them with a grown-up, then match the labels to the drawings.','Vẽ bốn đồ vật quen thuộc, cùng người lớn viết tên bằng tiếng Anh rồi ghép tên với tranh.']
 ],k2:[
 ['Point to a car, train or dinosaur when a grown-up says its English name.','Chỉ ô tô, tàu hỏa hoặc khủng long khi người lớn gọi tên tiếng Anh.'],
 ['Name three soft toys in English. Match each one to a picture if you have one.','Gọi tên ba đồ chơi mềm bằng tiếng Anh. Ghép từng món với tranh nếu có.']
 ]},
 writing:{k4:[
 ['Draw a winding road on paper for a toy car. Trace it slowly, then draw your own path.','Vẽ đường uốn lượn trên giấy cho ô tô đồ chơi. Tô theo đường rồi tự vẽ một đường mới.'],
 ['Use a finger to write large numbers in a tray of sand. Try 2, 3, 5 and 8.','Dùng ngón tay viết các số lớn trên khay cát. Thử số 2, 3, 5 và 8.'],
 ['Draw arches, loops and zigzags on paper. Help your child start from a dot and follow the path.','Vẽ nét vòng cung, nét móc và nét gấp khúc trên giấy. Giúp con bắt đầu từ một chấm rồi tô theo nét.']
 ],k2:[
 ['Make long lines with a chunky crayon and draw circles together.','Dùng bút sáp to vẽ nét dài rồi cùng vẽ hình tròn.'],
 ['Trace a big road with one finger and drive a toy car along it.','Dùng một ngón tay tô theo con đường lớn rồi cho ô tô chạy trên đường.']
 ]},
 logic:{k4:[
 ['Create an AAB pattern with large objects, then cover one item and ask what is missing.','Xếp đồ vật theo quy luật AAB, che một món rồi hỏi con thiếu món nào.'],
 ['Sort household items by use, then choose a new way to group the same objects.','Phân loại đồ dùng theo công dụng rồi tìm một cách phân nhóm khác.'],
 ['Make a pattern using three different objects and let your child continue it. Then swap roles.','Xếp một dãy có quy luật với ba đồ vật khác nhau, để con xếp tiếp rồi đổi vai.']
 ],k2:[
 ['Sort large cars by two colors. Let your child pick where each belongs.','Phân loại ô tô lớn theo hai màu. Để con chọn chỗ đặt từng chiếc.'],
 ['Make a short car–dinosaur–car line. Ask your child to find what comes next.','Xếp ô tô – khủng long – ô tô. Hỏi con hình nào đứng tiếp theo.']
 ]},
 colors:{k4:[
 ['Find objects with the same color but different shapes. Sort again by shape instead.','Tìm các đồ vật cùng màu nhưng khác hình dạng. Sau đó phân loại lại theo hình dạng.'],
 ['Make picture cards for circles, rectangles, triangles and ovals, then hunt for each around the room.','Vẽ thẻ hình tròn, chữ nhật, tam giác và bầu dục rồi tìm đồ vật có hình tương ứng trong phòng.'],
 ['Compare light and dark shades of pink, blue and green. Sort them from light to dark.','So sánh các sắc độ nhạt và đậm của màu hồng, xanh da trời và xanh lá cây. Xếp từ nhạt đến đậm.']
 ],k2:[
 ['Find two things of the same color in the room, then point to a different color.','Tìm hai đồ vật cùng màu trong phòng rồi chỉ một màu khác.'],
 ['Match a round toy or ball to a round picture and a block to a square picture.','Ghép quả bóng với hình tròn và khối vuông với hình vuông.']
 ]},
 life:{k4:[
 ['With a grown-up, set a place at the table: plate, spoon, cup. Put everything back after the meal.','Cùng người lớn dọn một chỗ ăn: đĩa, thìa, cốc. Cất lại mọi thứ sau bữa ăn.'],
 ['Water a plant with a small cup. Wipe up any spills and return the cup.','Dùng cốc nhỏ tưới cây. Lau nước đổ rồi cất cốc.'],
 ['Sort a few clean socks into matching pairs, fold them together and put them away.','Ghép đôi vài chiếc tất sạch, gấp lại rồi cất vào ngăn.']
 ],k2:[
 ['Put three big toys into their basket, one at a time.','Cất lần lượt ba đồ chơi lớn vào giỏ.'],
 ['Practice wiping a small table with a damp cloth together.','Cùng dùng khăn ẩm lau một chiếc bàn nhỏ.']
 ]}
};
function variedPhysical(id,area,date){let options=[exploreCopy[area][id],...dailyVariations[area][id].map(x=>L2(...x))];let epoch=Math.floor(Date.UTC(date.getFullYear(),date.getMonth(),date.getDate())/86400000);return options[Math.floor(epoch/7)%options.length]}
