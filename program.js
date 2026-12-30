'use strict';
// Age-band programs (v16). Each band has ~5 focused milestones per area. A milestone joins a few existing
// question sets as small steps, adds a challenge, and ends with a real-world task (hands-on).
// Source codes: 'b.math.3' = younger-track (k2) math level 3, 'c.english.9' = older-track (k4) English level 9,
// 'x.tenfill.10' = hands-on manipulative (see manip.js).
const PROGRAM_DEF={
 b2:{
  math:[['🚗','Count 1, 2, 3','Đếm 1, 2, 3',['b.math.0','x.tenfill.3']],['🎲','Numbers and dots to 5','Số và chấm đến 5',['b.math.2','b.math.10','b.math.3']],['🦕','Big, small, long, short','To, nhỏ, dài, ngắn',['b.math.5','b.math.12']],['➕','More, fewer, one more','Nhiều hơn, ít hơn, thêm một',['b.math.6','b.math.11'],'b.math.9']],
  english:[['🚂','My first words','Những từ đầu tiên',['b.english.0','b.english.5']],['🐶','Animals and my body','Con vật và cơ thể',['b.english.3','b.english.4']],['👂','First sounds','Âm đầu tiên',['b.english.1']],['🔤','Find the letter','Tìm chữ cái',['b.english.2'],'c.english.3']],
  writing:[['➖','Straight lines','Nét thẳng',['b.writing.0']],['⭕','Circles and spirals','Vòng tròn và xoắn ốc',['b.writing.1','b.writing.3']],['🔺','Big shapes','Hình lớn',['b.writing.4']],['✏️','Letters and numbers','Chữ và số',['b.writing.2'],'c.writing.2']],
  logic:[['🧦','Find the pair','Tìm cặp giống nhau',['b.logic.0','b.math.1']],['👀','Same or different?','Giống hay khác?',['b.logic.3']],['🧺','Sort it out','Phân loại',['b.logic.2']],['🔁','First patterns','Quy luật đầu tiên',['b.logic.1','b.math.7'],'c.logic.3']],
  colors:[['🎨','Colors','Màu sắc',['b.colors.0','b.colors.3']],['🔷','Shapes','Hình dạng',['b.colors.1','b.math.4']],['🟥','Color and shape','Màu và hình',['b.colors.2']],['🔍','Find the color','Tìm màu',['b.colors.4'],'c.colors.3']],
  life:[['🪥','Everyday things','Đồ dùng hằng ngày',['b.life.0']],['🧸','Where does it go?','Cất vào đâu?',['b.life.3']],['🌅','My routines','Việc hằng ngày',['b.life.1','b.life.2']],['😊','Happy or sad?','Vui hay buồn?',['b.life.4'],'c.life.8']],
  code:[['🐰','Robot steps','Bước đi của rô-bốt',['x.code.10']],['➡️','Which way?','Đi hướng nào?',['x.code.11']],['🔢','First, next, last','Đầu tiên, tiếp theo, cuối cùng',['x.code.20']],['🧺','Teach the robot to sort','Dạy rô-bốt phân loại',['x.code.80'],'x.code.81']]
 },
 b3:{
  math:[['🔟','Count to 10','Đếm đến 10',['b.math.8','x.tenfill.10','b.math.13']],['🖐️','Match number and group','Ghép số với nhóm',['b.math.9','c.math.0']],['🔢','Numbers to 20','Số đến 20',['c.math.1','c.math.2']],['⚖️','Compare','So sánh',['b.math.6','c.math.4']],['➕','Add one and two','Cộng một, cộng hai',['c.math.6','c.math.7'],'c.math.8']],
  english:[['🔤','Letters','Chữ cái',['c.english.2']],['🅰️','Big and small letters','Chữ hoa và chữ thường',['c.english.3']],['👂','First sounds','Âm đầu',['c.english.1','c.english.5']],['🎧','Listen for words','Nghe từ',['c.english.0','c.english.4']],['🖼️','Words and pictures','Từ và hình',['c.english.6'],'c.english.7']],
  writing:[['〰️','Lines and zigzags','Nét thẳng và nét gấp khúc',['c.writing.0','c.writing.3']],['🌀','Curves','Nét cong',['c.writing.1','c.writing.6']],['1️⃣','Numbers','Chữ số',['c.writing.2','c.writing.4']],['🔠','Capital letters','Chữ in hoa',['c.writing.5']],['🏅','Pencil challenge','Thử thách bút chì',['c.writing.7']]],
  logic:[['🧦','Match and odd one out','Ghép đôi và tìm hình khác',['c.logic.0','c.logic.8']],['🔁','AB patterns','Quy luật AB',['c.logic.1']],['🔂','AAB and ABB','Quy luật AAB, ABB',['c.logic.3','c.logic.4']],['🧺','Sort into groups','Phân nhóm',['c.logic.2','c.logic.6']],['🧩','The missing piece','Mảnh còn thiếu',['c.logic.5'],'c.logic.7']],
  colors:[['🎨','Colors and shapes','Màu và hình',['c.colors.0','c.colors.1','c.colors.2']],['🌈','Shades','Sắc độ màu',['c.colors.3','c.colors.5']],['🔍','Two things at once','Hai đặc điểm',['c.colors.4']],['🏠','Shapes around us','Hình quanh ta',['c.colors.6']],['⭐','Colors challenge','Thử thách màu sắc',['c.colors.7']]],
  life:[['🌅','Steps of my day','Các bước trong ngày',['c.life.1','c.life.2','c.life.4']],['🧰','Tools','Dụng cụ',['c.life.3']],['🧩','The missing step','Bước còn thiếu',['c.life.5']],['🗄️','Where things live','Đồ vật ở đâu',['c.life.6']],['💗','Feelings','Cảm xúc',['c.life.8'],'c.life.7']],
  code:[['🤖','Arrow moves','Mũi tên di chuyển',['x.code.11','x.code.40']],['📋','Steps in order','Các bước theo thứ tự',['x.code.21']],['🔁','Repeat it!','Lặp lại nào!',['x.code.30','x.code.31']],['🗺️','Robot paths','Đường đi của rô-bốt',['x.code.40']],['🧺','Teach the robot','Dạy rô-bốt',['x.code.81']],['👍','The robot’s rule','Quy tắc của rô-bốt',['x.code.90'],'x.code.92']]
 },
 b4:{
  math:[['🔢','Number order','Thứ tự số',['c.math.5','c.math.13']],['🔟','Ten frames','Khung mười ô',['x.tenfill.20','c.math.24']],['➕','Add within 10','Cộng trong phạm vi 10',['c.math.8','c.math.25']],['➖','Take away within 10','Trừ trong phạm vi 10',['c.math.9','c.math.26']],['🤝','Make ten and doubles','Tạo số 10 và gấp đôi',['c.math.14','c.math.19']],['🦘','Count in 2s, 5s, 10s','Đếm cách 2, 5, 10',['c.math.10','c.math.11','c.math.12']],['🧱','Tens and ones','Chục và đơn vị',['x.rods.50','c.math.21'],'c.math.15']],
  english:[['🎵','Rhymes','Vần',['c.english.8']],['🔡','First letters','Chữ cái đầu',['c.english.5','c.english.7']],['🧩','Build a word','Ghép từ',['x.build.3']],['📖','Read short words','Đọc từ ngắn',['c.english.9']],['👁️','Sight words','Từ thường gặp',['c.english.10'],'c.english.11']],
  writing:[['🔡','Lowercase letters','Chữ thường',['c.writing.8']],['🔠','Capitals with lifts','Chữ hoa nhiều nét',['c.writing.9']],['🌀','Letter shapes','Nét chữ',['c.writing.6']],['🔢','Numbers to 20','Số đến 20',['c.writing.11']],['📛','My name','Tên của con',['c.writing.10'],'c.writing.12']],
  logic:[['🙃','Odd one out','Hình khác loại',['c.logic.8']],['⬆️','Above, below, left, right','Trên, dưới, trái, phải',['c.logic.9']],['🔳','Complete the grid','Hoàn thành bảng',['c.logic.10']],['🌱','What grows next?','Cái gì lớn tiếp?',['c.logic.11']],['🔁','Longer patterns','Quy luật dài hơn',['c.logic.4','c.logic.5'],'c.logic.12']],
  colors:[['🎨','Mix colors','Pha màu',['c.colors.8']],['🧊','3D shapes','Khối 3D',['c.colors.9']],['📐','Count the sides','Đếm cạnh',['c.colors.10']],['🔍','Shapes in a picture','Hình trong tranh',['c.colors.11']],['🌈','Close shades','Màu gần giống',['c.colors.5'],'c.colors.12']],
  life:[['💗','Feelings','Cảm xúc',['c.life.8']],['🌙','Morning, day, night','Sáng, trưa, tối',['c.life.9']],['☔','Dress for the weather','Mặc theo thời tiết',['c.life.10']],['🦺','Staying safe','An toàn',['c.life.11']],['🌅','Daily-life challenge','Thử thách cuộc sống',['c.life.7'],'c.life.12']],
  code:[['🗺️','Plan a path','Lập đường đi',['x.code.41']],['🐞','Find the bug','Tìm lỗi',['x.code.51']],['🔁','Loops','Vòng lặp',['x.code.32']],['🌧️','If… then…','Nếu… thì…',['x.code.62']],['🪨','Around the rocks','Đi vòng qua đá',['x.code.42']],['🧠','Learning from examples','Học từ ví dụ',['x.code.82','x.code.91']],['🟥','Pixel pictures','Hình điểm ảnh',['x.code.112']],['🏅','Coding challenge','Thử thách lập trình',['x.code.42','x.code.52','x.code.33'],'x.code.43']]
 },
 b5:{
  math:[['➕','Add and subtract to 20','Cộng trừ đến 20',['c.math.15','c.math.16','c.math.28']],['❓','Missing parts','Số còn thiếu',['c.math.17','c.math.18']],['🧱','Tens and ones to 100','Chục và đơn vị đến 100',['x.rods.99','c.math.29','c.math.30']],['⚖️','Compare to 100','So sánh đến 100',['c.math.20','c.math.31']],['🔢','Odd, even and patterns','Chẵn, lẻ và quy luật',['c.math.32','c.math.33']],['🕒','Tell the time','Xem giờ',['x.clock.12','c.math.34']],['🍓','Stories and sharing','Bài toán và chia đều',['c.math.27','c.math.22']],['🏆','Big math challenge','Thử thách toán lớn',['c.math.35','c.math.23']]],
  english:[['🧩','Build words','Ghép từ',['x.build.4']],['📖','Read words','Đọc từ',['c.english.9']],['👁️','Sight words','Từ thường gặp',['c.english.10']],['🎵','Rhymes','Vần',['c.english.8']],['🏅','Reading challenge','Thử thách đọc',['c.english.11','c.english.7']]],
  writing:[['🔡','Lowercase letters','Chữ thường',['c.writing.8']],['🔠','Capital letters','Chữ in hoa',['c.writing.9']],['🔢','Numbers 10–20','Số 10–20',['c.writing.11']],['📛','My name','Tên của con',['c.writing.10']],['🏅','Writing challenge','Thử thách viết',['c.writing.12']]],
  logic:[['🔳','Complete the grid','Hoàn thành bảng',['c.logic.10']],['🌱','What grows next?','Cái gì lớn tiếp?',['c.logic.11']],['⬆️','Position words','Từ chỉ vị trí',['c.logic.9']],['🧺','Sort into three groups','Phân ba nhóm',['c.logic.6']],['🏅','Thinking challenge','Thử thách tư duy',['c.logic.12']]],
  colors:[['📐','Count the sides','Đếm cạnh',['c.colors.10']],['🧊','3D shapes','Khối 3D',['c.colors.9']],['🔍','Shapes in a picture','Hình trong tranh',['c.colors.11']],['🎨','Mix colors','Pha màu',['c.colors.8']],['🏅','Shapes challenge','Thử thách hình',['c.colors.12']]],
  life:[['🦺','Staying safe','An toàn',['c.life.11']],['☔','Weather','Thời tiết',['c.life.10']],['🌙','Times of day','Các buổi trong ngày',['c.life.9']],['💗','Feelings','Cảm xúc',['c.life.8']],['🏅','Everyday challenge','Thử thách cuộc sống',['c.life.12']]],
  code:[['🗺️','Longer programs','Chương trình dài hơn',['x.code.43']],['🐞','Debug it','Sửa lỗi',['x.code.53']],['🔁','Loop patterns','Vòng lặp quy luật',['x.code.33']],['👆','When I tap…','Khi con chạm…',['x.code.73']],['🔀','If… else…','Nếu… không thì…',['x.code.63']],['🧠','Find the robot’s rule','Tìm quy tắc của rô-bốt',['x.code.92']],['🏷️','Good and bad examples','Ví dụ đúng và sai',['x.code.103']],['🟦','Pixel code','Mã điểm ảnh',['x.code.113']],['💡','Smart helpers, safe kids','Trợ lý thông minh, bé an toàn',['x.code.123']]]
 }
};
// v21 phase 2: new stops appended after the originals (saved ids never move). Sources 'x.more.AL' → more.js
const MORE_DEF={
 b2:{math:[['⚖️','Heavy or light','Nặng hay nhẹ',['x.more.10']],['🏁','First and last','Đầu tiên và cuối cùng',['x.more.20']]],
  english:[['🔁','Opposites','Từ trái nghĩa',['x.more.110']],['🏃','Action words','Từ chỉ hành động',['x.more.120']],['🍞','Food words','Từ về đồ ăn',['x.more.130']],['👕','Clothes and home words','Từ về quần áo và nhà cửa',['x.more.131']]],
  writing:[['〰️','Straight, curvy, zigzag','Thẳng, cong, gấp khúc',['x.more.540']]],
  logic:[['🌑','Find the shadow','Tìm cái bóng',['x.more.210']],['🔍','What is missing?','Cái gì bị thiếu?',['x.more.220']],['📏','Big to small','Từ to đến nhỏ',['x.more.230']],['💥','What happens next?','Điều gì xảy ra tiếp?',['x.more.240']]],
  colors:[['🌿','Colors of things','Màu của đồ vật',['x.more.340']],['⚪','Light and dark','Sáng và tối',['x.more.310']]],
  life:[['🏠','Animal homes','Nhà của con vật',['x.more.410']],['🐣','Animal babies','Con vật con',['x.more.420']],['💞','Being kind','Tử tế',['x.more.440']],['🥦','Healthy food','Đồ ăn lành mạnh',['x.more.460']]]},
 b3:{math:[['🥇','First to fifth','Thứ nhất đến thứ năm',['x.more.21']],['⚖️','Balance scale','Cân thăng bằng',['x.more.11']],['📏','Measure with blocks','Đo bằng khối',['x.more.30']]],
  english:[['🔁','More opposites','Thêm từ trái nghĩa',['x.more.111']],['🏊','More action words','Thêm từ hành động',['x.more.121']],['📦','In, on, under','Trong, trên, dưới',['x.more.140']]],
  writing:[['✏️','Lines and shapes','Nét và hình',['x.more.541']]],
  logic:[['🌑','Shadow match','Ghép bóng',['x.more.211']],['🔍','Find what is missing','Tìm hình bị thiếu',['x.more.221']],['📏','Order by size','Xếp theo kích thước',['x.more.231']]],
  colors:[['🌈','Rainbow order','Thứ tự cầu vồng',['x.more.320']],['⭕','Corners','Góc của hình',['x.more.330']]],
  life:[['👃','My five senses','Năm giác quan',['x.more.430']],['🚒','Community helpers','Người giúp đỡ cộng đồng',['x.more.450']]]},
 b4:{math:[['📏','Measure length','Đo độ dài',['x.more.31']],['🧮','Tally marks','Que đếm',['x.more.40']],['📊','Picture graphs','Biểu đồ tranh',['x.more.50']],['📅','Days of the week','Các ngày trong tuần',['x.more.60']]],
  english:[['🔚','Ending sounds','Âm cuối',['x.more.150']],['🐱','One or many?','Một hay nhiều?',['x.more.160']],['📦','Next to, in, on, under','Bên cạnh, trong, trên, dưới',['x.more.141']]],
  writing:[['📐','Tall and short letters','Chữ cao và chữ thấp',['x.more.530']]],
  logic:[['🔎','Spot the difference','Tìm điểm khác',['x.more.250']],['📏','Order four things','Xếp bốn thứ',['x.more.232']]],
  colors:[['🦋','Symmetry','Đối xứng',['x.more.350']]],
  life:[['🍂','Seasons','Các mùa',['x.more.470']],['🌱','What plants need','Cây cần gì',['x.more.480']]]},
 b5:{math:[['🪙','Count coins','Đếm tiền xu',['x.more.70']],['📊','Read a graph','Đọc biểu đồ',['x.more.51']],['🍕','Halves and quarters','Một nửa và một phần tư',['x.more.80','x.more.81']],['📅','Days before and after','Ngày trước và sau',['x.more.61']]],
  english:[['🔤','Missing middle sound','Âm giữa còn thiếu',['x.more.170']],['📝','Read a sentence','Đọc một câu',['x.more.180']],['🔚','More ending sounds','Thêm âm cuối',['x.more.151']]],
  writing:[['🔄','b, d, p, q','b, d, p, q',['x.more.510','x.more.511']],['🧩','Missing letter','Chữ còn thiếu',['x.more.520']]],
  logic:[['🔗','Goes together','Đi cùng nhau',['x.more.260']],['🍎','Picture puzzle grid','Ô đố hình',['x.more.270']],['🔎','Harder differences','Tìm điểm khác khó hơn',['x.more.251']]],
  colors:[['🔥','Warm and cool colors','Màu nóng và màu lạnh',['x.more.360']],['🦋','Finish the picture','Hoàn thành hình đối xứng',['x.more.351']],['❓','Shape riddles','Câu đố hình',['x.more.370']]],
  life:[['♻️','Recycle it','Tái chế',['x.more.490']],['💞','Kind choices','Lựa chọn tử tế',['x.more.442']],['🚑','Helpers','Người giúp đỡ',['x.more.451']]]}
};
for(const [b,areas] of Object.entries(MORE_DEF))for(const [a,list] of Object.entries(areas))PROGRAM_DEF[b][a].push(...list);
// Build the milestone table once: MS[id] = {id, band, area, k, icon, name, src[], challenge}
const MS={},BAND_MS={};
for(const [band,areas] of Object.entries(PROGRAM_DEF)){BAND_MS[band]={};for(const [area,list] of Object.entries(areas)){BAND_MS[band][area]=list.map(([icon,en,vi,src,challenge],k)=>{const m={id:band+'-'+area+'-'+k,band,area,k,icon,name:L2(en,vi),src,challenge:challenge||null};MS[m.id]=m;return m})}}
// v21: stops with their own teaching video (level-videos/<stop id>.mp4 + -en.mp4)
const MS_OWN_VIDEO=new Set(Object.values(MS).filter(m=>m.area==='code'||!m.src.some(s=>srcVideoId(s))).map(m=>m.id));
// Stops that repeat a lower band's stop (same sources) count as done when that stop is mastered — no repeats when a child moves up.
const MS_EQUIV={};{const key=m=>[...m.src].sort().join('|'),ord=['b2','b3','b4','b5'];for(const m of Object.values(MS)){const lower=Object.values(MS).filter(x=>ord.indexOf(x.band)<ord.indexOf(m.band)&&x.area===m.area&&key(x)===key(m)).map(x=>x.id);if(lower.length)MS_EQUIV[m.id]=lower}}for(const id of MS_OWN_VIDEO)EN_VIDEO_IDS.add(id);
function msVideoId(m){return MS_OWN_VIDEO.has(m.id)?m.id:m.src.map(srcVideoId).find(Boolean)||null}
function parseSrc(s){const [t,a,b]=s.split('.');if(t==='x')return {kind:'X',type:a,param:Number(b)};return {kind:a==='math'?'M':'A',track:t==='b'?'k2':'k4',area:a,level:Number(b)}}
function srcVideoId(s){const p=parseSrc(s);if(p.kind==='X'||!hasLessonVideo(p.track,p.area,p.level))return null;return p.track+'-'+p.area+'-'+p.level}

// ---------- progress ----------
function programState(id=child){state.program??={};const P=state.program[id]??={ms:{},missed:[],videos:{},today:{},recent:{}};P.ms??={};P.missed??=[];P.videos??={};P.today??={};P.recent??={};
 for(const [m,lower] of Object.entries(MS_EQUIV))if(!P.ms[m]?.mastered&&lower.some(x=>P.ms[x]?.mastered))P.ms[m]={...P.ms[m],mastered:true,streak:2,rounds:P.ms[m]?.rounds||0,carried:true};return P}
function msProg(id,msId){const P=programState(id);return P.ms[msId]??={streak:0,mastered:false,rounds:0}}
function enabledAreas(id=child){const p=profileOf(id);return PROGRAM_AREAS.filter(a=>p?.areas?.[a]!==false)}
function bandMilestones(id=child,all=false){const b=bandOf(id).id;return (all?PROGRAM_AREAS:enabledAreas(id)).flatMap(a=>BAND_MS[b][a])}
function msUnlocked(id,m){if(profileOf(id)?.free||m.k===0)return true;const prev=BAND_MS[m.band][m.area][m.k-1];return !!programState(id).ms[prev.id]?.mastered}
function currentMs(id,area){const list=BAND_MS[bandOf(id).id][area];return list.find(m=>!programState(id).ms[m.id]?.mastered&&msUnlocked(id,m))||null}
function programSummary(id){const list=bandMilestones(id),P=programState(id);return {done:list.filter(m=>P.ms[m.id]?.mastered).length,total:list.length}}
// Old progress → new milestones: a milestone is done when every original level it uses was mastered.
function legacyMastered(id,p){if(p.kind==='X')return null;const own=trackOf(id);if(p.track!==own)return p.track==='k2'&&own==='k4';const rec=p.area==='math'?state[id]:state.learning?.[id]?.areas?.[p.area];return !!rec?.mastered?.includes(p.level)}
function programMigration(){
 for(const id of profileIds()){const P=programState(id);if(P.migrated)continue;const old=state[id];if(!(old?.history?.length||old?.mastered?.length||Object.values(state.learning?.[id]?.areas||{}).some(a=>a.mastered?.length))){P.migrated=true;continue}
  for(const m of Object.values(MS)){const res=m.src.map(s=>legacyMastered(id,parseSrc(s))).filter(x=>x!==null);if(res.length&&res.every(Boolean))P.ms[m.id]={streak:2,mastered:true,rounds:0,migrated:true}}
  P.migrated=true}
}

// ---------- questions ----------
function mathToLearn(q){if(q.type)return q;return {...q,type:'choice',mathQ:true,answer:String(q.answer),choices:q.choices.map(v=>({id:String(v),visual:'',html:answerContent(v),label:''}))}}
function srcQuestion(s,rng=Math.random,scale=1){
 const p=parseSrc(s);let q;
 if(p.kind==='X')q=manipQuestion(p.type,p.param,rng,scale);
 else if(p.kind==='M')q=mathToLearn(question(p.track,p.level,rng,scale));
 else q=learnQuestion(p.track,p.area,p.level,rng);
 q.src=s;return q;
}
function freshQuestion(s,src,scale){const P=programState(),recent=P.recent[s.ms]??=[];let q;
 for(let t=0;t<10;t++){q=srcQuestion(src,Math.random,scale);const sig=signature(q);if(!s.seen.includes(sig)&&!recent.includes(sig)){s.seen.push(sig);recent.push(sig);if(recent.length>30)recent.splice(0,recent.length-30);break}}
 return q}
function challengeSources(id,m){const set=settingsOf(id).challenge,list=BAND_MS[m.band][m.area],out=[];
 out.push(m.challenge||list[m.k+1]?.src[0]||m.src[m.src.length-1]);
 if(set==='stretch'){const nb=BANDS[bandIdx(id)+1];const nxt=nb&&BAND_MS[nb.id][m.area];out.push(nxt?(nxt[Math.min(m.k,nxt.length-1)].src[0]):m.src[m.src.length-1])}
 return out}
function pickReview(id,m){const P=programState(id);
 // v28: the warm-up stays in the round's own area (a Numbers round never opens with a Logic question)
 const own=P.missed.map((q,i)=>MS[q.ms]?.area===m.area?i:-1).filter(i=>i>=0);
 if(own.length&&Math.random()<.6){return {miss:own[Math.floor(Math.random()*own.length)]}}
 const done=Object.values(MS).filter(x=>P.ms[x.id]?.mastered&&x.id!==m.id&&x.area===m.area&&BANDS.findIndex(b=>b.id===x.band)<=bandIdx(id));
 if(!done.length)return null;const r=done[Math.floor(Math.random()*done.length)];return {src:r.src[Math.floor(Math.random()*r.src.length)]}}
function msQuestion(s){
 const m=MS[s.ms],st=stageOf(s);let q;
 if(st==='warm'){const r=s.review;if(r.miss!==undefined&&programState().missed[r.miss]){q=JSON.parse(JSON.stringify(programState().missed[r.miss]));q.fromMiss=true}else q=srcQuestion(r.src||m.src[0],Math.random,1);q.review=true}
 else if(st==='challenge'){const n=s.plan.slice(0,s.i).filter(x=>x==='challenge').length;q=srcQuestion(s.challengeSrc[Math.min(n,s.challengeSrc.length-1)],Math.random,1)}
 else{const solos=s.plan.filter(x=>x==='solo').length,k=st==='solo'?s.plan.slice(0,s.i).filter(x=>x==='solo').length:0;
  const src=m.src[Math.min(m.src.length-1,Math.floor(k*m.src.length/Math.max(1,solos)))];
  q=freshQuestion(s,src,Math.min(CHALLENGES[settingsOf().challenge].cap,rampScale(s)))}
 q.stage=st;q.ms=s.ms;return q;
}
function msRememberMiss(q){if(q.fromMiss||q.stage==='challenge')return;const P=programState(),copy=JSON.parse(JSON.stringify(q));delete copy.stage;delete copy.review;delete copy._enPrepared;P.missed.push(copy);if(P.missed.length>12)P.missed.splice(0,P.missed.length-12)}
function msForgetMiss(s){const r=s.review;if(r?.miss!==undefined){programState().missed.splice(r.miss,1);r.miss=undefined}}

// ---------- a round ----------
let msVideo=null;
function planMs(s,m,P){
 const b=bandIdx(),set=settingsOf(),plan=[];
 if(s.review)plan.push('warm');
 const fresh=!P.mastered&&!(P.streak>0),struggling=P.lastAcc!==undefined&&P.lastAcc<.5;
 if(fresh||struggling||set.challenge==='gentle'&&!P.mastered){if(m.area!=='writing')plan.push('show');if(b>=1||set.challenge==='gentle')plan.push('together')}
 const n=Math.max(3,Math.round(bandOf().solo*LENGTHS[set.length].f));for(let i=0;i<n;i++)plan.push('solo');
 if(set.challenge!=='gentle'&&(b>=1||set.challenge==='stretch'))plan.push('challenge');
 if(set.challenge==='stretch'&&s.challengeSrc.length>1)plan.push('challenge');
 s.plan=plan;s.total=plan.length;s.results=[];
}
function msStart(id,{skipVideo=false,origin=null}={}){
 const m=MS[id];if(!m||!kids[child])return;stopSpeech();
 const vid=msVideoId(m);
 if(!skipVideo&&vid&&!programState().videos[vid]){msVideo={id,vid,origin};page='ms-video';render();window.scrollTo(0,0);return}
 const P=msProg(child,id),set=settingsOf();
 const s={ms:id,area:m.area,level:0,i:0,first:0,earned:0,attempted:false,correct:false,selected:false,wrong:null,done:false,seen:[],origin};
 s.review=pickReview(child,m);s.challengeSrc=challengeSources(child,m);
 let ramp=P.mastered?1:P.lastAcc!==undefined&&P.lastAcc<.5?0:Math.min(.75,.25+.25*(P.streak||0));if(set.challenge==='stretch')ramp=Math.max(ramp,.5);s.ramp=ramp;
 planMs(s,m,P);learnSession=s;s.q=msQuestion(s);traceState=null;dailyOrigin=null;page='learning-game';prepareIntro(s);render();window.scrollTo(0,0);cueOrIntro(s);
}
function msFinish(s){
 const P=msProg(child,s.ms),set=settingsOf(),acc=masteryAccuracyOf(s),m=MS[s.ms];s.done=true;
 P.rounds=(P.rounds||0)+1;P.lastAcc=Math.round(acc*100)/100;P.last=day();
 if(acc>=CHALLENGES[set.challenge].pass)P.streak=(P.streak||0)+1;else if(acc<.5)P.streak=Math.max(0,(P.streak||0)-1);
 if(!P.mastered&&P.streak>=2){P.mastered=true;s.advanced=true}
 const before=stickerCount(child),pr=state[child];pr.stars+=s.earned;pr.answers=(pr.answers||0)+s.results.length;pr.first=(pr.first||0)+s.results.filter(r=>r.first).length;s.newStickers=newStickers(child,before);
 const L=state.learning[child];L.history.unshift({date:day(),area:s.area,ms:s.ms,first:s.results.filter(r=>r.first).length,total:s.results.length});L.history=L.history.slice(0,100);
 const T0=programState().today;T0[day()]??=[];if(!T0[day()].includes(s.ms))T0[day()].push(s.ms);for(const k of Object.keys(T0))if(k<day().slice(0,8))delete T0[k];
 save();page='ms-complete';render();window.scrollTo(0,0);speak(s.advanced?T('Milestone complete! Wonderful!','Con đã hoàn thành chặng này! Tuyệt vời!'):T('Wonderful work today!','Hôm nay con làm tốt lắm!'));
}
function msNote(s){const P=msProg(child,s.ms);let note;
 if(s.advanced)note=T('🎉 Milestone complete! A new stop is open on your map.','🎉 Hoàn thành chặng! Một điểm dừng mới đã mở trên bản đồ.');
 else if(P.mastered)note=T('Milestone done. Extra practice keeps it strong!','Đã xong chặng này. Luyện thêm để nhớ lâu nhé!');
 else if(masteryAccuracyOf(s)<.5)note=T('Next time we start with smaller steps. Every try helps!','Lần sau mình bắt đầu với bước nhỏ hơn. Mỗi lần thử đều giúp con tiến bộ!');
 else note=T((P.streak||0)+' of 2 strong rounds to finish this milestone.','Đã đạt '+(P.streak||0)+'/2 lượt tốt để hoàn thành chặng này.');
 return note+(s.challengeWon?' '+T('🏆 Challenge solved!','🏆 Con đã vượt qua thử thách!'):'')}
function msTask(m){return m.area==='code'?codeTask(m):variedPhysical(trackOf(),m.area,new Date())}
function msCompletePage(){
 const s=learnSession,m=MS[s.ms],next=s.advanced?currentMs(child,m.area):m,marks=dailyRecord(child);
 return '<section class="card complete">'+celebrateBig(s)+avatarHTML(child)+'<h1>'+T('You did it!','Con làm được rồi!')+'</h1><div class="reward-stage">'+Array(s.earned).fill('⭐').join('')+'</div><h2>'+T('You earned '+s.earned+' stars!','Con nhận được '+s.earned+' ngôi sao!')+'</h2><p class="muted">'+msNote(s)+'</p>'+newStickerHTML(s)+
 stageStrip('hands',s.plan)+'<div class="hands-on"><b>🧸 '+T('Now try it with real things','Giờ mình thử với đồ vật thật nhé')+'</b><p>'+esc(tr(msTask(m)))+'</p><button class="plain daily-check" data-daily-check="physical" aria-pressed="'+!!marks.physical+'">'+(marks.physical?'✓ '+T('Done','Đã xong'):T('We did it','Đã làm xong'))+'</button></div>'+
 (m.area==='english'&&sayItSupported()?sayItHTML(T('Say a new word you learned today!','Con nói một từ mới hôm nay nhé!')):'')+
 '<div class="complete-buttons">'+(next?'<button class="primary" data-ms-open="'+next.id+'">'+(next.id===m.id?'🔁 '+T('One more round','Chơi thêm một lượt'):'▶ '+T('Next: ','Tiếp theo: ')+esc(tr(next.name)))+'</button>':'')+'<button class="plain" data-go="child">🗺️ '+T('My map','Bản đồ của con')+'</button><button class="plain" data-go="playroom">🧸 '+T('Playroom','Phòng chơi')+'</button></div></section>'}
function celebrateBig(s){return s.advanced?'<div class="confetti big" aria-hidden="true">'+Array.from({length:24},(_,i)=>'<span style="left:'+((i*41+7)%96)+'%;animation-delay:'+((i%6)*.1).toFixed(2)+'s">'+['⭐','✨','🌟',...themeOf().objects.slice(0,4)][i%7]+'</span>').join('')+'</div>':''}

// ---------- video step (first time only) ----------
function msVideoPage(){if(!msVideo)return mapPage();const m=MS[msVideo.id];
 return '<button class="plain" data-go="'+(msVideo.origin==='videos'?'bonus-movies':'child')+'">← '+(msVideo.origin==='videos'?T('Videos','Video'):T('My map','Bản đồ của con'))+'</button><section class="card lesson-player-card"><div class="lesson-player-heading"><div><span class="tag">'+areaInfo(m.area).icon+' '+esc(tr(bandOf()))+'</span><h1>'+m.icon+' '+esc(tr(m.name))+'</h1></div>'+avatarHTML(child,'tiny')+'</div>'+stageStrip('watch',null)+videoNarrationControls(msVideo.vid)+'<video id="teaching-video" class="teaching-video" controls playsinline webkit-playsinline preload="metadata" poster="level-videos/'+msVideo.vid+'.jpg" src="'+videoNarrationSource('level-videos',msVideo.vid)+'"></video><div class="lesson-practice-box"><div><span class="tag">'+T('Your turn','Đến lượt con')+'</span><h2>'+T('Now you try!','Con thử làm nhé!')+'</h2></div><button class="primary" data-ms-video-done="1">'+T('Start practice','Bắt đầu luyện tập')+' '+kids[child].animal+'</button></div></section>'}

// ---------- today's choices (the child chooses the work) ----------
function todayPlan(id=child){const P=programState(id),d=day();if(P.plan?.date===d&&P.plan.ids.every(x=>MS[x]))return P.plan.ids;
 const areas=enabledAreas(id),cur=areas.map(a=>currentMs(id,a)).filter(Boolean);
 const weight=m=>(m.area==='math'||m.area==='english'?1.6:1)/(1+Math.max(0,daysSince(msProg(id,m.id).last)===null?3:3-daysSince(msProg(id,m.id).last)));
 const order=cur.map(m=>[m,weight(m)*(0.6+Math.random()*.8)]).sort((a,b)=>b[1]-a[1]).map(x=>x[0]);
 const ids=[];for(const m of order){if(ids.length>=2)break;if(!ids.some(x=>MS[x].area===m.area))ids.push(m.id)}
 const done=Object.values(MS).filter(x=>P.ms[x.id]?.mastered&&x.band===bandOf(id).id&&areas.includes(x.area));
 if(done.length)ids.push(done[Math.floor(Math.random()*done.length)].id);else if(order[2])ids.push(order[2].id);
 P.plan={date:d,ids};save();return ids}
function daysSince(d){if(!d)return null;return Math.round((new Date(day())-new Date(d))/86400000)}
function todayHTML(){const ids=todayPlan(),doneToday=programState().today[day()]||[],P=programState();
 return '<section class="today card"><div class="sectionhead no-margin"><h2>☀️ '+T('Choose your work for today','Hôm nay con chọn bài nào?')+'</h2><span class="muted">'+ids.filter(x=>doneToday.includes(x)).length+' / '+ids.length+' ✓</span></div><div class="today-grid">'+ids.map((x,i)=>{const m=MS[x],a=areaInfo(m.area),rev=P.ms[x]?.mastered;return '<button class="today-card '+a.color+(doneToday.includes(x)?' done':'')+'" data-ms-open="'+x+'"><span class="today-icon">'+m.icon+'</span><span class="today-area">'+a.icon+' '+T(a.en,a.vi)+'</span><b>'+esc(tr(m.name))+'</b><small>'+(doneToday.includes(x)?'✓ '+T('Done today','Hôm nay đã làm'):rev?'🔁 '+T('Review','Ôn tập'):'⭐ '+T('New steps','Bước mới'))+'</small></button>'}).join('')+'<button class="today-card play" data-go="playroom"><span class="today-icon">🧸</span><span class="today-area">'+T('Free play','Chơi tự do')+'</span><b>'+T('Playroom','Phòng chơi')+'</b><small>'+T('Explore without scores','Khám phá không chấm điểm')+'</small></button></div></section>'}

// ---------- the adventure map ----------
function mapOrder(id=child){const b=bandOf(id).id,areas=enabledAreas(id),max=Math.max(...areas.map(a=>BAND_MS[b][a].length)),out=[];for(let k=0;k<max;k++)for(const a of areas)if(BAND_MS[b][a][k])out.push(BAND_MS[b][a][k]);return out}
function mapPage(){
 if(!kids[child])child=profileIds()[0];
 const k=kids[child],t=themeOf(),list=mapOrder(),P=programState(),sum=programSummary(child),cur=new Set(enabledAreas().map(a=>currentMs(child,a)?.id).filter(Boolean));
 const lastDone=list.map(m=>P.ms[m.id]?.mastered).lastIndexOf(true);
 const stops=list.map((m,i)=>{const pr=P.ms[m.id]||{},open=msUnlocked(child,m),a=areaInfo(m.area),cls=pr.mastered?'done':cur.has(m.id)?'current':open?'open':'locked';
  return '<button class="map-stop '+cls+' '+a.color+'" data-ms-open="'+m.id+'" '+(open?'':'disabled')+' aria-label="'+esc(tr(m.name))+'">'+(i===Math.max(0,lastDone+1)?'<span class="map-me">'+k.animal+'</span>':'')+'<span class="map-icon">'+(open?m.icon:'🔒')+'</span><span class="map-name">'+esc(tr(m.name))+'</span><span class="map-stars">'+(pr.mastered?'⭐⭐':'⭐'.repeat(Math.min(1,pr.streak||0))+'☆'.repeat(2-Math.min(1,pr.streak||0)))+'</span></button>'});
 const rows=[];for(let i=0;i<stops.length;i+=4)rows.push('<div class="map-row'+((i/4)%2?' rev':'')+'">'+stops.slice(i,i+4).join('')+'</div>');
 return tabs()+'<section class="intro '+t.css+'"><div class="intro-main">'+avatarHTML(child)+'<div><h1>'+T('Hi, ','Chào ')+esc(k.name)+'!</h1><p>'+bandOf().icon+' '+esc(tr(bandOf()))+' · '+bandOf().ages+' '+T('years','tuổi')+' · '+t.scene+'</p></div></div><span class="stars">⭐ '+state[child].stars+'</span></section>'+todayHTML()+
 '<section class="card map-card '+t.css+'"><div class="sectionhead no-margin"><h2>🗺️ '+T('My adventure map','Bản đồ phiêu lưu của con')+'</h2><span class="muted">'+sum.done+' / '+sum.total+' '+T('stops','điểm dừng')+'</span></div><div class="progress"><span style="width:'+(sum.total?sum.done/sum.total*100:0)+'%"></span></div><div class="map-path"><div class="map-end start">'+t.start+' '+T('Start','Xuất phát')+'</div>'+rows.join('')+'<div class="map-end finish">'+t.end+' '+(sum.done===sum.total?T('You reached the treasure!','Con đã tới kho báu!'):T('Treasure','Kho báu'))+'</div></div>'+
 '<div class="map-legend">'+enabledAreas().map(a=>{const i=areaInfo(a);return '<span class="'+i.color+'">'+i.icon+' '+T(i.en,i.vi)+'</span>'}).join('')+'</div></section>'}

// ---------- navigation tabs ----------
function tabs(){return '<nav class="tabs" aria-label="'+T('Learning','Học tập')+'">'+[['child','🗺️ '+T('Map','Bản đồ')],['playroom','🧸 '+T('Playroom','Phòng chơi')],['rewards','⭐ '+T('Stickers','Nhãn dán')],['ms-sheet','✏️ '+T('Worksheets','Bài tập')],['bonus-movies','🎬 '+T('Movies','Phim')]].map(([p,l])=>'<button class="navbutton '+(page===p?'on':'')+'" data-go="'+p+'">'+l+'</button>').join('')+'</nav>'}

// ---------- worksheets from the current milestones ----------
let sheetMs=null,sheetKey=false;
function msSheetItems(m){const rng=rngSeed(day()+child+m.id),out=[],seen=new Set();for(let t=0;out.length<6&&t<40;t++){const src=m.src[t%m.src.length];if(parseSrc(src).kind==='X')continue;const q=srcQuestion(src,rng,.8),sig=signature(q);if(seen.has(sig))continue;seen.add(sig);out.push(q)}return out}
function msSheetHTML(m){const qs=msSheetItems(m);return '<div class="worksheet-preview"><div class="sheet-head"><div><h2>🌱 Sprout</h2><p>'+esc(kids[child].name)+' · '+m.icon+' '+esc(tr(m.name))+'</p></div><div>'+day()+'<p>'+T('Name','Tên')+': __________</p></div></div><div class="worksheet-items">'+qs.map((q,i)=>{const head='<b>'+(i+1)+'. '+esc(tr(q.printPrompt||q.prompt))+'</b>';if(q.type==='trace')return '<div class="sheet-item">'+head+traceSheetSVG(q.path)+'</div>';const vis=q.html?'<div class="sheet-rich">'+q.html+'</div>':q.type==='drag'?optHTML(q.item):esc(q.visual||'');return '<div class="sheet-item">'+head+'<div class="sheet-visual">'+vis+(q.visualLabel?' '+esc(q.visualLabel):'')+'</div><div class="sheet-options">'+q.choices.map(o=>'<span class="sheet-option">○ '+optHTML(o)+'</span>').join('')+'</div></div>'}).join('')+'</div>'+(sheetKey?'<div class="answer-key">'+T('Answers: ','Đáp án: ')+qs.map((q,i)=>(i+1)+'. '+esc(q.type==='trace'?'✓':(q.choices.find(o=>o.id===q.answer)?.label||q.choices.find(o=>o.id===q.answer)?.visual||q.answer))).join(' · ')+'</div>':'')+'</div>'}
function msSheetPage(){const cur=enabledAreas().map(a=>currentMs(child,a)||BAND_MS[bandOf().id][a].at(-1)).filter(Boolean);if(!sheetMs||!MS[sheetMs]||MS[sheetMs].band!==bandOf().id)sheetMs=cur[0]?.id;const m=MS[sheetMs];
 return tabs()+'<section class="card"><h2>✏️ '+T('Practice on paper','Luyện tập trên giấy')+'</h2><p class="muted">'+T('A fresh sheet every day from the milestone your child is working on. Hands-on activities stay on screen.','Mỗi ngày một bài mới từ chặng con đang học. Hoạt động thao tác vẫn làm trên màn hình.')+'</p><div class="fields"><select data-sheet-ms="1">'+cur.map(x=>'<option value="'+x.id+'" '+(x.id===sheetMs?'selected':'')+'>'+areaInfo(x.area).icon+' '+esc(tr(x.name))+'</option>').join('')+'</select><button class="primary" data-ms-print="1">🖨️ '+T('Print','In')+'</button><button class="plain" data-ms-key="1">'+(sheetKey?T('Hide answers','Ẩn đáp án'):T('Show answers','Hiện đáp án'))+'</button></div>'+(m?msSheetHTML(m):'')+'</section>'}
document.addEventListener('change',e=>{if(e.target?.dataset?.sheetMs){sheetMs=e.target.value;render()}});

// ---------- parent dashboard ----------
function parent(){return '<section class="intro"><div><h1>'+T('Parent dashboard','Góc phụ huynh')+'</h1><p>'+T('Choose each child’s program, see progress and adjust the challenge.','Chọn chương trình cho từng bé, xem tiến độ và điều chỉnh mức thử thách.')+'</p></div><div class="avatar">🌿</div></section>'+
 '<section class="card" style="margin-bottom:20px"><h2>'+T('How the program works','Chương trình hoạt động thế nào')+'</h2><p class="muted" style="margin-top:8px">'+T('Four age programs (2–3, 3–4, 4–5, 5–6) with about five milestones in each of six areas. Every round follows a hands-on presentation and small practice steps: 🔁 warm-up (often a question your child missed earlier) → 🧑‍🏫 teacher shows → 🤝 together → ⭐ my turn (numbers grow step by step) → 🏆 challenge → 🧸 a real-world task. Two strong rounds finish a milestone. Each day your child chooses from three suggested activities, or plays freely in the Playroom.','Bốn chương trình theo tuổi (2–3, 3–4, 4–5, 5–6), mỗi lĩnh vực khoảng năm chặng. Mỗi lượt theo cách giới thiệu thực hành và các bước luyện tập nhỏ: 🔁 khởi động (thường là câu con từng sai) → 🧑‍🏫 cô làm mẫu → 🤝 cùng làm → ⭐ con tự làm (số tăng dần) → 🏆 thử thách → 🧸 thực hành với đồ vật thật. Hai lượt tốt là hoàn thành một chặng. Mỗi ngày con tự chọn một trong ba hoạt động gợi ý, hoặc chơi tự do trong Phòng chơi.')+'</p><p class="muted" style="margin-top:8px">'+T('Progress and voice recordings stay only on this device. Nothing is uploaded.','Tiến độ và bản ghi giọng nói chỉ lưu trên thiết bị này. Không có gì được tải lên.')+'</p></section>'+
 profileEditorHTML()+'<div class="parent-grid">'+profileIds().map(parentChildCard).join('')+'</div>'+offlineSettings()+photoSettings()+ipadCheckPanel()+voiceSettingHTML()}
function parentChildCard(id){const p=state[id],P=programState(id),b=bandOf(id),hist=state.learning[id]?.history||[];
 return '<section class="card"><div class="inline">'+avatarHTML(id,'tiny')+'<div><h2>'+esc(kids[id].name)+'</h2><p class="muted">'+b.icon+' '+esc(tr(b))+' · '+T(CHALLENGES[settingsOf(id).challenge].en,CHALLENGES[settingsOf(id).challenge].vi)+'</p></div></div><div class="statrow"><div class="metric"><b>'+p.stars+'</b><small>'+T('Stars','Sao')+'</small></div><div class="metric"><b>'+(p.answers?Math.round(p.first/p.answers*100)+'%':'—')+'</b><small>'+T('First-try accuracy','Đúng lần đầu')+'</small></div><div class="metric"><b>'+P.missed.length+'</b><small>'+T('Items to revisit','Câu cần ôn')+'</small></div></div>'+
 '<div class="area-bars">'+enabledAreas(id).map(a=>{const list=BAND_MS[b.id][a],n=list.filter(m=>P.ms[m.id]?.mastered).length,cur=currentMs(id,a),info=areaInfo(a);return '<div class="area-bar"><span>'+info.icon+' '+T(info.en,info.vi)+'</span><div class="progress"><span style="width:'+(n/list.length*100)+'%"></span></div><small>'+n+'/'+list.length+(cur?' · '+esc(tr(cur.name)):' ✓')+'</small></div>'}).join('')+'</div>'+
 '<h3 style="margin-top:16px">'+T('Recent rounds','Lượt gần đây')+'</h3>'+(hist.length?'<table class="history"><tbody>'+hist.filter(h=>h.ms&&MS[h.ms]).slice(0,6).map(h=>'<tr><td>'+h.date+'</td><td>'+MS[h.ms].icon+' '+esc(tr(MS[h.ms].name))+'</td><td>'+h.first+'/'+h.total+'</td></tr>').join('')+'</tbody></table>':'<p class="muted">'+T('No rounds yet.','Chưa có lượt nào.')+'</p>')+'</section>'}

// ---------- buttons ----------
function handleProgramButton(d){
 if(d.msOpen){const m=MS[d.msOpen];if(m&&msUnlocked(child,m))msStart(d.msOpen);return true}
 if(d.msVideoDone){if(msVideo){programState().videos[msVideo.vid]=true;save();const id=msVideo.id;msVideo=null;msStart(id,{skipVideo:true})}return true}
 if(d.msPrint){const m=MS[sheetMs];if(m){$('#print-sheet').innerHTML=msSheetHTML(m);window.print()}return true}
 if(d.msKey){sheetKey=!sheetKey;render();return true}
 return false;
}
function afterProgramRender(){const v=$('#teaching-video');if(page==='ms-video'&&v&&msVideo){v.onended=()=>{programState().videos[msVideo.vid]=true;save()}}}
