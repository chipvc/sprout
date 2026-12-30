'use strict';
// v21 🤖 Coding & AI area — picture-based, no typing, no internet, no real AI service.
// Sources 'x.code.AL' → activity A (1–12), level L (0 = ages 2–3 … 3 = ages 5–6). Every question is a normal
// choice question (rich html picture + tap an answer), carries its own hint and a "Here's why" line (q.why).
const CODE_AREA={id:'code',icon:'🤖',en:'Coding & AI',vi:'Lập trình & AI',desc:L2('Robots, steps, loops and smart helpers','Rô-bốt, các bước, vòng lặp và trợ lý thông minh'),color:'tech'};
const C_DIR={R:[0,1],L:[0,-1],U:[-1,0],D:[1,0]},C_ARW={R:'➡️',L:'⬅️',U:'⬆️',D:'⬇️'};
const C_DW={en:{R:'right',L:'left',U:'up',D:'down'},vi:{R:'phải',L:'trái',U:'lên',D:'xuống'}};
const C_HERO=[['🐰','🥕','bunny','carrot','bạn thỏ','củ cà rốt'],['🤖','⭐','robot','star','rô-bốt','ngôi sao'],['🐢','🍓','turtle','strawberry','bạn rùa','quả dâu'],['🐝','🌸','bee','flower','chú ong','bông hoa']];
function cDirs(p,lang){return p.map(d=>C_DW[lang][d]).join(', ')}
function cProgHTML(p){return '<span class="code-prog">'+p.map(d=>C_ARW[d]).join('')+'</span>'}
function cOpt(id,html,label){return {id,visual:'',html,label:label||'',color:'',size:0}}
function cEmo(id,label){return {id,visual:id,label:label||'',color:'',size:0}}
function cGrid(n,cells,cols){cols=cols||n;let h='<span class="code-grid" style="--c:'+cols+'">';for(let i=0;i<n*cols;i++){const c=cells[i]||{};h+='<i class="'+(c.cls||'')+'">'+(c.t||'')+'</i>'}return h+'</span>'}
function cSim(prog,start,rows,cols,rocks){let [r,c]=start;const trail=[];for(const d of prog){r+=C_DIR[d][0];c+=C_DIR[d][1];if(r<0||c<0||r>=rows||c>=cols||rocks.has(r*cols+c))return {ok:false,end:null,trail,crash:true};trail.push(r*cols+c)}return {ok:true,end:[r,c],trail}}
function cBFS(start,goal,rows,cols,rocks){const key=(r,c)=>r*cols+c,prev=new Map([[key(...start),null]]),q=[start];
 while(q.length){const [r,c]=q.shift();if(r===goal[0]&&c===goal[1])break;for(const d of 'RDLU'){const nr=r+C_DIR[d][0],nc=c+C_DIR[d][1],k=key(nr,nc);if(nr<0||nc<0||nr>=rows||nc>=cols||rocks.has(k)||prev.has(k))continue;prev.set(k,[key(r,c),d]);q.push([nr,nc])}}
 if(!prev.has(key(...goal)))return null;const out=[];let k=key(...goal);while(prev.get(k)){out.unshift(prev.get(k)[1]);k=prev.get(k)[0]}return out}
function cMaze(rng,n,dmin,dmax,nRocks){const ri=(a,b)=>a+Math.floor(rng()*(b-a+1));
 for(let t=0;t<200;t++){const s=[ri(0,n-1),ri(0,n-1)],g=[ri(0,n-1),ri(0,n-1)],dist=Math.abs(s[0]-g[0])+Math.abs(s[1]-g[1]);if(dist<dmin||dist>dmax)continue;
  const rocks=new Set();let guard=0;while(rocks.size<nRocks&&guard++<50){const k=ri(0,n*n-1);if(k!==s[0]*n+s[1]&&k!==g[0]*n+g[1])rocks.add(k)}
  const p=cBFS(s,g,n,n,rocks);if(!p||p.length<dmin||p.length>dmax+2)continue;if(nRocks&&p.length===dist&&rng()<.6)continue;return {n,s,g,rocks,p}}
 return null}
function cMazeHTML(m,hero,trail=[],bad=null){const cells={};for(const k of m.rocks)cells[k]={t:'🪨',cls:'rock'};for(const k of trail)cells[k]={t:'',cls:'trail'};if(bad!==null&&bad!==undefined)cells[bad]={t:'✖️',cls:'bad'};
 cells[m.s[0]*m.n+m.s[1]]={t:hero[0],cls:'start'};cells[m.g[0]*m.n+m.g[1]]={t:hero[1],cls:'goal'};return cGrid(m.n,cells)}
function cValid(m,p){const r=cSim(p,m.s,m.n,m.n,m.rocks);return r.ok&&r.end[0]===m.g[0]&&r.end[1]===m.g[1]}
const C_ACT=[['👏','clap','vỗ tay'],['🦘','jump','nhảy'],['🦶','stomp','dậm chân'],['👋','wave','vẫy tay']];
const C_TASKS=[[['🌰','💧','🌻'],'grow a flower','trồng một bông hoa',['plant the seed','water it','it grows'],['gieo hạt','tưới nước','hoa nở']],
 [['🚰','🧼','🧻'],'wash your hands','rửa tay',['wet your hands','use soap','dry your hands'],['làm ướt tay','xoa xà phòng','lau khô tay']],
 [['🍞','🧀','🥪'],'make a sandwich','làm bánh mì kẹp',['take the bread','add cheese','close the sandwich'],['lấy bánh mì','thêm phô mai','gập bánh lại']],
 [['🛁','📖','😴'],'get ready for bed','chuẩn bị đi ngủ',['have a bath','read a story','go to sleep'],['tắm','đọc truyện','đi ngủ']],
 [['🥚','🍳','🥞'],'make pancakes','làm bánh kếp',['crack the egg','cook it','eat the pancakes'],['đập trứng','nấu bánh','ăn bánh kếp']],
 [['✏️','✉️','📮'],'send a letter','gửi một lá thư',['write the letter','put it in the envelope','post it'],['viết thư','cho vào phong bì','bỏ vào hòm thư']]];
const C_CATS=[['🍎🍌🍇🍓🍐🍊🍉🍒','fruits','trái cây'],['🧸⚽🪀🪁🎲🧩🎈🪆','toys','đồ chơi'],['🐶🐱🐰🐻🦁🐮🐷🐸','animals','con vật'],['🚗🚌🚲🚂✈️🚁🚜🛴','vehicles','xe cộ'],
 ['🐟🐙🐳🦀🐬🦈🐠🦞','sea animals','con vật dưới biển'],['🐦🦋🦅🐝🦉🕊️🐞🦜','flying animals','con vật biết bay'],['🔥☕🌞🌶️🍲♨️','hot things','đồ nóng'],['❄️🧊⛄🍦🥶🐧','cold things','đồ lạnh'],['👕👖🧦🧢👗🧥','clothes','quần áo']];
const C_PAIRS=[[0,1],[2,3],[4,5],[6,7],[8,1],[0,8]];
function cItems(i){return [...new Intl.Segmenter('en',{granularity:'grapheme'}).segment(C_CATS[i][0])].map(x=>x.segment)}
const C_COLORS=[['🍎🍓❤️🚒🌹🍅','red','màu đỏ'],['🍌⭐🌻🧀🐥🍋','yellow','màu vàng'],['💙🐳🫐🧢🦋🐋','blue','màu xanh dương'],['🥦🐸🍀🌲🥒🍏','green','màu xanh lá']];
const C_RULES2=[['🚗🚲🛴🚌🛻🚜','things with wheels','đồ vật có bánh xe','🍎🐶🌳🎈🧸⭐'],['🐦✈️🦋🐝🦅🦉','things that fly','những thứ biết bay','🐟🐢🚗🌳🐶🍌']];
function cSeg(s){return [...new Intl.Segmenter('en',{granularity:'grapheme'}).segment(s)].map(x=>x.segment)}
// [cond emoji, rule en, rule vi, action emoji, action en, action vi, "now" en, "now" vi]
const C_IF=[[['🌧️','it rains','trời mưa','☂️','take an umbrella','mang ô','it is raining','trời đang mưa'],['☀️','it is sunny','trời nắng','🧢','wear a hat','đội mũ','it is sunny','trời đang nắng'],['❄️','it snows','tuyết rơi','🧣','wear a scarf','quàng khăn','it is snowing','tuyết đang rơi']],
 [['🐰','the bunny comes','bạn thỏ đến','🥕','give a carrot','cho cà rốt','the bunny is here','bạn thỏ đang đến'],['🐶','the dog comes','bạn chó đến','🦴','give a bone','cho khúc xương','the dog is here','bạn chó đang đến'],['🐱','the cat comes','bạn mèo đến','🐟','give a fish','cho con cá','the cat is here','bạn mèo đang đến']],
 [['🔴','the light is red','đèn đỏ','✋','stop','dừng lại','the light is red','đèn đang đỏ'],['🟢','the light is green','đèn xanh','🚶','walk','đi tiếp','the light is green','đèn đang xanh']],
 [['🌙','it is night','trời tối','💡','turn the lamp on','bật đèn','it is night','trời đã tối'],['🌞','it is morning','trời sáng','🪟','open the curtains','mở rèm','it is morning','trời đã sáng']]];
const C_CHAR=[['🐱','cat','bạn mèo'],['🐶','dog','bạn chó'],['🐸','frog','bạn ếch'],['🐤','chick','gà con'],['🐵','monkey','bạn khỉ']];
const C_DO=[['⬆️','jumps','nhảy lên','jump'],['🔊','makes a sound','kêu to','make a sound'],['🔄','spins','xoay vòng','spin'],['💤','sleeps','đi ngủ','sleep'],['💃','dances','nhảy múa','dance']];
const C_SAFE=[
 [['A smart speaker gives an answer that sounds wrong. What should you do?','Loa thông minh trả lời nghe có vẻ sai. Con nên làm gì?'],[['👪','Ask a grown-up','Hỏi người lớn'],['😀','Just believe it','Cứ tin luôn'],['😡','Shout at it','Hét vào nó']],'Computers can be wrong. A grown-up helps you check.','Máy tính có thể sai. Người lớn giúp con kiểm tra lại.'],
 [['A game asks for your home address. What do you do?','Trò chơi hỏi địa chỉ nhà con. Con làm gì?'],[['👪','Ask a grown-up first','Hỏi người lớn trước'],['⌨️','Type it in','Gõ vào luôn'],['📣','Tell everyone','Nói cho mọi người']],'Your address is private. Always ask a grown-up first.','Địa chỉ nhà là bí mật. Con luôn hỏi người lớn trước nhé.'],
 [['Is a robot alive like a puppy?','Rô-bốt có sống giống cún con không?'],[['⚙️','No, it is a machine','Không, nó là máy móc'],['🐶','Yes, like a puppy','Có, giống cún con'],['🌳','It is a tree','Nó là cái cây']],'A robot is a machine. People build it and write its steps.','Rô-bốt là máy móc. Con người làm ra nó và viết các bước cho nó.'],
 [['Who makes the steps a computer follows?','Ai viết các bước cho máy tính làm theo?'],[['🧑‍💻','People write them','Con người viết'],['✨','Magic','Phép thuật'],['🌧️','The rain','Cơn mưa']],'People write the steps. That is called coding!','Con người viết các bước. Việc đó gọi là lập trình!'],
 [['A drawing helper made a hand with six fingers. Why?','Máy vẽ tranh vẽ bàn tay có sáu ngón. Vì sao?'],[['🤖','Computers make mistakes','Máy tính cũng có lúc sai'],['✋','Hands have six fingers','Bàn tay có sáu ngón'],['🙈','Nobody knows anything','Không ai biết gì cả']],'Computers can make mistakes. We look carefully and check.','Máy tính có thể sai. Mình nhìn kỹ và kiểm tra lại.'],
 [['How does a robot learn to tell a cat from a dog?','Rô-bốt học phân biệt mèo và chó bằng cách nào?'],[['🖼️','From lots of example pictures','Xem thật nhiều tranh ví dụ'],['🍭','By eating candy','Ăn kẹo'],['💤','By sleeping','Đi ngủ']],'Robots learn from many examples, just like you learn by practising.','Rô-bốt học từ rất nhiều ví dụ, giống như con học bằng cách luyện tập.'],
 [['You have played on the tablet for a long time. What is a good idea?','Con đã chơi máy tính bảng lâu rồi. Con nên làm gì?'],[['🏃','Take a break and play outside','Nghỉ và ra ngoài chơi'],['📱','Keep playing all night','Chơi tiếp cả đêm'],['🙈','Hide the tablet','Giấu máy đi']],'Screens need breaks. Moving and playing helps your body and brain.','Mắt và cơ thể cần nghỉ. Vận động giúp con khỏe và thông minh.']];
function codeQuestion(param,rng=Math.random,scale=1){
 const A=Math.floor(param/10),Lv=param%10,s=Math.min(1,Math.max(0,scale)),ri=(a,b)=>a+Math.floor(rng()*(b-a+1)),pick=a=>a[Math.floor(rng()*a.length)];
 const base={type:'choice',codeQ:true,src:'x.code.'+param};
 if(A===1){ // one arrow: which way to the goal?
  const h=pick(C_HERO),dirs=Lv===0?['L','R']:['L','R','U','D'],d=pick(dirs),n=3,s0=[1,1],g=[s0[0]+C_DIR[d][0],s0[1]+C_DIR[d][1]];
  const cells={[s0[0]*n+s0[1]]:{t:h[0],cls:'start'},[g[0]*n+g[1]]:{t:h[1],cls:'goal'}};
  const html=Lv===0?cGrid(1,{[g[1]]:{t:h[1],cls:'goal'},1:{t:h[0],cls:'start'}},3):cGrid(n,cells);
  const opts=shuffled([d,...shuffled(['L','R','U','D'].filter(x=>x!==d),rng).slice(0,Lv===0?1:2)],rng);
  return {...base,prompt:L2('Which arrow takes the '+h[2]+' to the '+h[3]+'?','Mũi tên nào đưa '+h[4]+' đến '+h[5]+'?'),html,answer:d,choices:opts.map(x=>cOpt(x,'<span class="code-prog">'+C_ARW[x]+'</span>',T(cap(C_DW.en[x]),cap(C_DW.vi[x])))),novelty:'c1'+h[0]+d,
   hint:L2('Look where the '+h[3]+' is. Is it left, right, up or down?','Con nhìn xem '+h[5]+' ở đâu: bên trái, bên phải, ở trên hay ở dưới?'),
   why:L2('The '+h[3]+' is '+(d==='U'||d==='D'?C_DW.en[d]:'to the '+C_DW.en[d])+' of the '+h[2]+'. So we press the '+C_DW.en[d]+' arrow.',h[5]+' ở '+({R:'bên phải',L:'bên trái',U:'phía trên',D:'phía dưới'})[d]+' '+h[4]+'. Vậy mình chọn mũi tên '+C_DW.vi[d]+'.')}}
 if(A===2){ // steps in order (a tiny program)
  const t=pick(C_TASKS),cards=(miss)=>'<span class="code-steps">'+t[0].map((e,i)=>'<span class="code-card'+(i===miss?' miss':'')+'"><small>'+(i+1)+'</small>'+(i===miss?'?':e)+'</span>').join('')+'</span>';
  if(Lv>=2&&s>.4){const orders=[[0,1,2],[2,1,0],[1,0,2],[0,2,1]],wrong=shuffled(orders.slice(1),rng).slice(0,2),opts=shuffled([orders[0],...wrong],rng);
   return {...base,prompt:L2('The robot wants to '+t[1]+'. Which order is right?','Rô-bốt muốn '+t[2]+'. Thứ tự nào đúng?'),html:'<span class="code-big">🤖</span>',answer:'o012',choices:opts.map(o=>cOpt('o'+o.join(''),'<span class="code-prog">'+o.map(i=>t[0][i]).join('')+'</span>')),novelty:'c2o'+t[1]+wrong.map(w=>w.join('')).join(''),
    hint:L2('What do we do first? Then next? Then last?','Mình làm gì đầu tiên? Rồi tiếp theo? Rồi cuối cùng?'),why:L2('First '+t[3][0]+', next '+t[3][1]+', last '+t[3][2]+'. Steps must go in the right order.','Đầu tiên '+t[4][0]+', tiếp theo '+t[4][1]+', cuối cùng '+t[4][2]+'. Các bước phải đúng thứ tự.')}}
  const miss=Lv===0?2:ri(0,2),others=C_TASKS.filter(x=>x!==t),distract=Lv===0?shuffled(others,rng).slice(0,2).map(x=>x[0][miss]):t[0].filter((_,i)=>i!==miss);
  const opts=shuffled([t[0][miss],...distract],rng);const which=[['first','đầu tiên'],['next','tiếp theo'],['last','cuối cùng']][miss];
  return {...base,prompt:L2('The robot wants to '+t[1]+'. What is the '+which[0]+' step?','Rô-bốt muốn '+t[2]+'. Bước '+which[1]+' là gì?'),html:cards(miss),answer:t[0][miss],choices:opts.map(x=>cEmo(x)),novelty:'c2'+t[1]+miss+Lv,
   hint:L2('Say the steps in order: first, next, last.','Con nói các bước theo thứ tự: đầu tiên, tiếp theo, cuối cùng.'),why:L2('First '+t[3][0]+', next '+t[3][1]+', last '+t[3][2]+'.','Đầu tiên '+t[4][0]+', tiếp theo '+t[4][1]+', cuối cùng '+t[4][2]+'.')}}
 if(A===3){ // loops
  const a=pick(C_ACT),seq=(e,k)=>'<span class="code-prog">'+e.repeat(k)+'</span>',loop=(k,e)=>'<span class="loop-card">🔁 <b>'+k+'</b> × '+e+'</span>';
  if(Lv<=1||(Lv===2&&s<.35)){const k=ri(2,Lv===0?3:4),opts=shuffled([k,k+1,Math.max(1,k-1)===k?k+2:k-1],rng);
   return {...base,prompt:L2('Repeat '+k+' times: '+a[1]+'! Which one shows that?','Lặp lại '+k+' lần: '+a[2]+'! Hình nào đúng?'),html:loop(k,a[0]),answer:'n'+k,choices:opts.map(n=>cOpt('n'+n,seq(a[0],n))),novelty:'c3a'+a[0]+k,
    hint:L2('Repeat '+k+' times means do it '+k+' times. Count them.','Lặp lại '+k+' lần nghĩa là làm '+k+' lần. Con đếm nhé.'),why:L2('Repeat '+k+' times means '+Array(k).fill(a[1]).join(', ')+'. That is '+k+'.','Lặp lại '+k+' lần là '+Array(k).fill(a[2]).join(', ')+'. Tất cả là '+k+' lần.')}}
  if(Lv===2){const k=ri(3,6),opts=shuffled([k,k-1,k+1],rng);
   return {...base,prompt:L2('Which loop makes this?','Vòng lặp nào tạo ra dãy này?'),html:seq(a[0],k),answer:'l'+k,choices:opts.map(n=>cOpt('l'+n,loop(n,a[0]))),novelty:'c3b'+a[0]+k,
    hint:L2('Count the pictures. That is how many times we repeat.','Con đếm số hình. Đó là số lần lặp lại.'),why:L2('There are '+k+' pictures, so we repeat '+k+' times. A loop is a short way to say it!','Có '+k+' hình, nên mình lặp lại '+k+' lần. Vòng lặp là cách nói ngắn gọn!')}}
  const b=pick(C_ACT.filter(x=>x!==a)),k=ri(2,3),good=(a[0]+b[0]).repeat(k),bad1=a[0].repeat(k)+b[0].repeat(k),bad2=(a[0]+b[0]).repeat(k-1)+a[0];
  return {...base,prompt:L2('Repeat '+k+' times: '+a[1]+', '+b[1]+'. Which one shows that?','Lặp lại '+k+' lần: '+a[2]+', '+b[2]+'. Hình nào đúng?'),html:'<span class="loop-card">🔁 <b>'+k+'</b> × ( '+a[0]+' '+b[0]+' )</span>',answer:'g',choices:shuffled([cOpt('g','<span class="code-prog">'+good+'</span>'),cOpt('b1','<span class="code-prog">'+bad1+'</span>'),cOpt('b2','<span class="code-prog">'+bad2+'</span>')],rng),novelty:'c3c'+a[0]+b[0]+k,
   hint:L2('Do the two moves together, then do them again.','Con làm hai động tác liền nhau, rồi làm lại.'),why:L2('Each time we do '+a[1]+' then '+b[1]+'. We do the pair '+k+' times.','Mỗi lần mình '+a[2]+' rồi '+b[2]+'. Mình làm cặp đó '+k+' lần.')}}
 if(A===4||A===5){ // mazes: plan a path / find the bug
  const cfg=[[3,2,2,0],[3,2,3,0],[4,3,4,s>.5?2:1],[5,4,6,3]][Math.min(3,Lv+(A===5?1:0))],h=pick(C_HERO);let m=null;for(let t=0;t<20&&!m;t++)m=cMaze(rng,...cfg);
  if(!m)m={n:3,s:[0,0],g:[0,2],rocks:new Set(),p:['R','R']};
  if(A===4){const bad=new Map(),p=m.p;for(let t=0;t<60&&bad.size<2;t++){let q=[...p];const r=rng();if(r<.5){const i=ri(0,q.length-1);q[i]=pick('RLUD'.split('').filter(x=>x!==q[i]))}else if(r<.75)q.pop();else{const i=ri(0,q.length-2);[q[i],q[i+1]]=[q[i+1],q[i]]}if(q.length&&!cValid(m,q)&&q.join('')!==p.join(''))bad.set(q.join(''),q)}
   while(bad.size<2){const q=[...p,pick('RLUD'.split(''))];if(!cValid(m,q))bad.set(q.join(''),q)}
   const opts=shuffled([p,...[...bad.values()].slice(0,2)],rng);
   return {...base,prompt:L2('Which arrows take the '+h[2]+' to the '+h[3]+'?','Những mũi tên nào đưa '+h[4]+' đến '+h[5]+'?'),html:cMazeHTML(m,h),answer:p.join(''),choices:opts.map(q=>cOpt(q.join(''),cProgHTML(q))),novelty:'c4'+m.s+m.g+[...m.rocks].join(','),
    hint:L2('Put your finger on the '+h[2]+'. Follow each arrow one square at a time.'+(m.rocks.size?' Go around the rocks!':''),'Con đặt ngón tay lên '+h[4]+'. Đi theo từng mũi tên, mỗi lần một ô.'+(m.rocks.size?' Nhớ đi vòng qua đá nhé!':'')),
    why:L2('Follow the arrows: '+cDirs(p,'en')+'. The '+h[2]+' lands on the '+h[3]+'!','Đi theo mũi tên: '+cDirs(p,'vi')+'. '+cap(h[4])+' đến đúng '+h[5]+'!'),whyVis:cMazeHTML(m,h,cSim(p,m.s,m.n,m.n,m.rocks).trail.slice(0,-1))}}
  // debug: one arrow is wrong and only fixing that one works
  const p=m.p;let bug=null;
  for(let t=0;t<80&&!bug&&p.length>=2;t++){const k=ri(0,p.length-1),d=pick('RLUD'.split('').filter(x=>x!==p[k])),q=[...p];q[k]=d;if(cValid(m,q))continue;
   let unique=true;for(let j=0;j<q.length&&unique;j++){if(j===k)continue;for(const e of 'RLUD'){if(e===q[j])continue;const z=[...q];z[j]=e;if(cValid(m,z)){unique=false;break}}}if(unique)bug={k,q}}
  if(!bug)return codeQuestion(40+Math.min(3,Lv),rng,scale);
  const run=cSim(bug.q,m.s,m.n,m.n,m.rocks);
  return {...base,prompt:L2('Oh no, a bug! One arrow is wrong. Which step is the bug?','Ôi, có lỗi! Một mũi tên bị sai. Bước nào bị lỗi?'),html:cMazeHTML(m,h)+'<span class="code-steps">'+bug.q.map((d,i)=>'<span class="code-card"><small>'+(i+1)+'</small>'+C_ARW[d]+'</span>').join('')+'</span>',answer:'s'+bug.k,
   choices:bug.q.map((d,i)=>cOpt('s'+i,'<span class="code-card"><small>'+(i+1)+'</small>'+C_ARW[d]+'</span>',T('Step '+(i+1),'Bước '+(i+1)))),novelty:'c5'+m.s+m.g+bug.q.join(''),
   hint:L2('Move your finger one arrow at a time. Where does the '+h[2]+' go the wrong way?','Con di ngón tay theo từng mũi tên. '+cap(h[4])+' đi sai ở đâu?'),
   why:L2('Step '+(bug.k+1)+' says '+C_DW.en[bug.q[bug.k]]+', but the '+h[2]+' needs to go '+C_DW.en[p[bug.k]]+'. Fix that arrow and it reaches the '+h[3]+'!','Bước '+(bug.k+1)+' đi '+C_DW.vi[bug.q[bug.k]]+', nhưng '+h[4]+' cần đi '+C_DW.vi[p[bug.k]]+'. Sửa mũi tên đó là đến được '+h[5]+'!'),whyVis:cMazeHTML(m,h,run.trail)}}
 if(A===6){ // if… then… / if… else…
  const set=pick(C_IF);
  if(Lv>=3&&s>.3){const [a,b]=shuffled(set,rng).slice(0,2),yes=rng()<.5,sit=yes?a:b;
   const html='<span class="rule-card"><b>'+T('IF','NẾU')+'</b> '+a[0]+' → '+a[3]+'<br><b>'+T('ELSE','KHÔNG THÌ')+'</b> → '+b[3]+'</span><span class="code-big">'+sit[0]+'</span>';
   return {...base,prompt:L2('Robot rule: if '+a[1]+', then '+a[4]+'. If not, '+b[4]+'. Now '+sit[6]+'. What does the robot do?','Quy tắc: nếu '+a[2]+' thì '+a[5]+'. Nếu không thì '+b[5]+'. Bây giờ '+sit[7]+'. Rô-bốt làm gì?'),html,answer:sit[3],choices:shuffled(set,rng).map(x=>cEmo(x[3],T(cap(x[4]),cap(x[5])))),novelty:'c6e'+a[0]+sit[0],
    hint:L2('Does the first rule match? If yes, do it. If not, do the else part.','Quy tắc đầu có đúng không? Nếu đúng thì làm theo. Nếu không thì làm phần “không thì”.'),why:L2(yes?'The first rule matches, so the robot does: '+a[4]+'.':'The first rule does not match, so the robot does the else part: '+b[4]+'.',yes?'Quy tắc đầu đúng, nên rô-bốt làm: '+a[5]+'.':'Quy tắc đầu không đúng, nên rô-bốt làm phần “không thì”: '+b[5]+'.')}}
  const rules=set.slice(0,Lv>=2?set.length:2),sit=pick(rules);
  const html='<span class="rule-card">'+rules.map(r=>'<b>'+T('IF','NẾU')+'</b> '+r[0]+' → '+r[3]).join('<br>')+'</span><span class="code-big">'+sit[0]+'</span>';
  return {...base,prompt:L2('Robot rules: '+rules.map(r=>'if '+r[1]+', '+r[4]).join('. ')+'. Now '+sit[6]+'. What does the robot do?','Quy tắc: '+rules.map(r=>'nếu '+r[2]+' thì '+r[5]).join('. ')+'. Bây giờ '+sit[7]+'. Rô-bốt làm gì?'),html,answer:sit[3],choices:shuffled(set,rng).map(x=>cEmo(x[3],T(cap(x[4]),cap(x[5])))),novelty:'c6'+sit[0]+rules.length,
   hint:L2('Find the rule that starts with the same picture.','Con tìm quy tắc bắt đầu bằng hình giống vậy.'),why:L2('The rule says: if '+sit[1]+', then '+sit[4]+'.','Quy tắc nói: nếu '+sit[2]+' thì '+sit[5]+'.')}}
 if(A===7){ // events: when I tap…
  const ch=shuffled(C_CHAR,rng).slice(0,3),dos=shuffled(C_DO,rng).slice(0,3),k=ri(0,2),rev=Lv>=3&&s>.5;
  const html='<span class="rule-card">'+ch.map((c,i)=>'👆 '+c[0]+' → '+dos[i][0]).join('<br>')+'</span>';
  const rules=L2(ch.map((c,i)=>'When you tap the '+c[1]+', it '+dos[i][1]).join('. ')+'.',ch.map((c,i)=>'Khi con chạm '+c[2]+', nó '+dos[i][2]).join('. ')+'.');
  if(rev)return {...base,prompt:L2('Which one did you tap to make it '+dos[k][3]+'?','Con đã chạm bạn nào để nó '+dos[k][2]+'?'),spoken:L2(rules.en+' Something '+dos[k][1]+'. Which one did you tap?',rules.vi+' Có bạn vừa '+dos[k][2]+'. Con đã chạm bạn nào?'),html,answer:ch[k][0],choices:shuffled(ch,rng).map(c=>cEmo(c[0])),novelty:'c7r'+ch.map(c=>c[0]).join('')+k,
   hint:L2('Find that action in the rules, then look to its left.','Con tìm hình “'+dos[k][2]+'” rồi nhìn sang bên trái.'),why:L2('The rule says: when you tap the '+ch[k][1]+', it '+dos[k][1]+'.','Quy tắc nói: khi con chạm '+ch[k][2]+', nó '+dos[k][2]+'.')};
  return {...base,prompt:L2('You tap the '+ch[k][1]+'. What happens?','Con chạm '+ch[k][2]+'. Chuyện gì xảy ra?'),spoken:L2(rules.en+' You tap the '+ch[k][1]+'. What happens?',rules.vi+' Con chạm '+ch[k][2]+'. Chuyện gì xảy ra?'),html,answer:dos[k][0],choices:shuffled(dos,rng).map(d=>cEmo(d[0],T(cap(d[1]),cap(d[2])))),novelty:'c7'+ch.map(c=>c[0]).join('')+k,
   hint:L2('Find the '+ch[k][1]+' and follow its arrow.','Con tìm '+ch[k][2]+' rồi đi theo mũi tên.'),why:L2('When you tap the '+ch[k][1]+', it '+dos[k][1]+'. That is an event: a tap makes something happen!','Khi con chạm '+ch[k][2]+', nó '+dos[k][2]+'. Đó là sự kiện: một cú chạm làm điều gì đó xảy ra!')}}
 if(A===8){ // teach the robot with examples, then sort a new picture
  const [i,j]=C_PAIRS[Lv===0?ri(0,1):ri(0,C_PAIRS.length-1)],sw=rng()<.5,ca=cItems(sw?j:i),cb=cItems(sw?i:j),ia=sw?j:i,ib=sw?i:j;
  const ea=shuffled(ca,rng),eb=shuffled(cb,rng),toA=rng()<.5,item=toA?ea[3]:eb[3];
  const box=(e,c)=>'<span class="code-box"><span class="code-prog">'+e.slice(0,3).join('')+'</span><small>'+T(C_CATS[c][1],C_CATS[c][2])+'</small></span>';
  return {...base,prompt:L2('We taught the robot with these examples. Where should the new picture go?','Mình đã dạy rô-bốt bằng các ví dụ này. Hình mới nên vào hộp nào?'),html:'<span class="code-big">'+item+'</span>',answer:toA?'A':'B',choices:[cOpt('A',box(ea,ia),T(cap(C_CATS[ia][1]),cap(C_CATS[ia][2]))),cOpt('B',box(eb,ib),T(cap(C_CATS[ib][1]),cap(C_CATS[ib][2])))],novelty:'c8'+item+ia+ib,
   hint:L2('Is the new picture more like the first box or the second box?','Hình mới giống hộp thứ nhất hay hộp thứ hai hơn?'),why:L2('The new picture is one of the '+C_CATS[toA?ia:ib][1]+', like the examples in that box. The robot learns from examples!','Hình mới thuộc nhóm '+C_CATS[toA?ia:ib][2]+', giống các ví dụ trong hộp đó. Rô-bốt học từ ví dụ!')}}
 if(A===9){ // find the robot's secret rule from YES / NO examples
  let yesSet,noPool,name;
  if(Lv>=3&&rng()<.5){const r=pick(C_RULES2);yesSet=cSeg(r[0]);noPool=cSeg(r[3]);name=[r[1],r[2]]}
  else{const k=ri(0,C_COLORS.length-1);yesSet=cSeg(C_COLORS[k][0]);noPool=C_COLORS.filter((_,i)=>i!==k).flatMap(c=>cSeg(c[0]));name=[C_COLORS[k][1]+' things','đồ '+C_COLORS[k][2]]}
  const y=shuffled(yesSet,rng),n=shuffled(noPool,rng),ex=Lv===0?2:3,ans=y[ex],opts=shuffled([ans,n[ex],n[ex+1]],rng);
  const html='<span class="rule-card">👍 '+y.slice(0,ex).join(' ')+'<br>👎 '+n.slice(0,ex).join(' ')+'</span>';
  return {...base,prompt:L2('The robot says yes to some pictures and no to others. Which new picture gets a yes?','Rô-bốt nói “có” với vài hình và “không” với hình khác. Hình mới nào được “có”?'),html,answer:ans,choices:opts.map(x=>cEmo(x)),novelty:'c9'+y.slice(0,ex+1).join(''),
   hint:L2('What is the same about all the yes pictures?','Các hình “có” giống nhau ở điểm nào?'),why:L2('All the yes pictures are '+name[0]+'. The robot found that rule from the examples, and this one fits it!','Tất cả hình “có” đều là '+name[1]+'. Rô-bốt tìm ra quy tắc từ các ví dụ, và hình này hợp quy tắc!')}}
 if(A===10){ // bad training data: find the wrong example
  const [i,j]=pick(C_PAIRS),good=shuffled(cItems(i),rng).slice(0,3),bad=pick(cItems(j)),row=shuffled([...good,bad],rng);
  return {...base,prompt:L2('We are teaching the robot what '+C_CATS[i][1]+' look like. One picture is a mistake. Which one?','Mình đang dạy rô-bốt nhận biết '+C_CATS[i][2]+'. Một hình bị nhầm. Hình nào?'),html:'<span class="code-big">🤖🏷️</span>',answer:bad,choices:row.map(x=>cEmo(x)),novelty:'c10'+row.join(''),
   hint:L2('Which picture is not one of the '+C_CATS[i][1]+'?','Hình nào không thuộc nhóm '+C_CATS[i][2]+'?'),why:L2('That picture is not one of the '+C_CATS[i][1]+'. Wrong examples teach the robot wrong things, so we take it out.','Hình đó không thuộc nhóm '+C_CATS[i][2]+'. Ví dụ sai sẽ dạy rô-bốt điều sai, nên mình bỏ nó ra.')}}
 if(A===11){ // pixels
  if(Lv>=3&&s>.3){const bits=Array.from({length:4},()=>rng()<.5?1:0);if(bits.every(b=>b===bits[0]))bits[ri(0,3)]^=1;const flip=k=>bits.map((b,i)=>i===k?1-b:b),v1=flip(ri(0,3));let v2=flip(ri(0,3));while(v2.join('')===v1.join(''))v2=v2.map(b=>1-b);
   const row=b=>'<span class="pix-row">'+b.map(x=>'<i class="'+(x?'on':'')+'"></i>').join('')+'</span>',opts=shuffled([bits,v1,v2],rng);
   return {...base,prompt:L2('Black square means 1. White square means 0. Which row says '+bits.join(' ')+'?','Ô đen là 1. Ô trắng là 0. Hàng nào là '+bits.join(' ')+'?'),html:'<span class="rule-card"><span class="pix-row"><i class="on"></i></span> = 1 &nbsp; <span class="pix-row"><i></i></span> = 0<br><b class="pix-code">'+bits.join(' ')+'</b></span>',answer:bits.join(''),choices:opts.map(b=>cOpt(b.join(''),row(b))),novelty:'c11c'+bits.join(''),
    hint:L2('Read the numbers one at a time: 1 is black, 0 is white.','Con đọc từng số: 1 là ô đen, 0 là ô trắng.'),why:L2('1 is black and 0 is white, so '+bits.join(' ')+' is '+bits.map(b=>b?'black':'white').join(', ')+'. Computers store pictures as numbers like this!','1 là đen, 0 là trắng, nên '+bits.join(' ')+' là '+bits.map(b=>b?'đen':'trắng').join(', ')+'. Máy tính lưu hình ảnh bằng những con số như vậy!')}}
  const col=pick(['#e0565b','#3d7fd6','#3f9d5a','#e9a23b']),cells=Array.from({length:9},()=>rng()<.45);if(cells.filter(Boolean).length<3){cells[0]=cells[4]=cells[8]=true}
  const variant=()=>{const c=[...cells];c[ri(0,8)]^=true;return c},v1=variant();let v2=variant();while(v2.join()===v1.join())v2=variant();
  const g=c=>'<span class="pix-grid">'+c.map(x=>'<i style="'+(x?'background:'+col:'')+'"></i>').join('')+'</span>',key=c=>c.map(Number).join('');
  return {...base,prompt:L2('Screens make pictures with tiny squares called pixels. Which picture is the same?','Màn hình tạo hình ảnh bằng những ô vuông nhỏ gọi là điểm ảnh. Hình nào giống hệt?'),html:g(cells),answer:key(cells),choices:shuffled([cells,v1,v2],rng).map(c=>cOpt(key(c),g(c))),novelty:'c11'+key(cells),
   hint:L2('Check the squares one by one, row by row.','Con so từng ô, từng hàng một.'),why:L2('Every square matches in this picture. In the others, one square is different.','Hình này giống từng ô một. Các hình kia có một ô khác.')}}
 // A===12: smart helpers & safety
 const it=pick(C_SAFE),opts=shuffled(it[1],rng);
 return {...base,prompt:L2(it[0][0],it[0][1]),spoken:L2(it[0][0]+' '+opts.map(o=>o[1]).join('? ')+'?',it[0][1]+' '+opts.map(o=>o[2]).join('? ')+'?'),html:'<span class="code-big">💡</span>',answer:it[1][0][0],choices:opts.map(o=>cEmo(o[0],T(o[1],o[2]))),novelty:'c12'+it[0][0],
  hint:L2('Which choice keeps you safe and smart?','Lựa chọn nào giúp con an toàn và thông minh?'),why:L2(it[2],it[3])};
}
const CODE_TASKS=[
 ['Be a robot! A grown-up says the steps: step, step, jump. You do exactly that. Then swap and you give the steps.','Làm rô-bốt nào! Người lớn nói các bước: bước, bước, nhảy. Con làm đúng như vậy. Rồi đổi vai, con ra lệnh nhé.'],
 ['Make a floor maze with cushions. Put a toy at the end. Use paper arrows to show the path, then walk it.','Làm mê cung bằng gối trên sàn. Đặt đồ chơi ở cuối. Dùng mũi tên giấy chỉ đường rồi đi theo.'],
 ['Draw your own robot. Give it a name and a job. Tell a grown-up what steps it follows.','Vẽ rô-bốt của riêng con. Đặt tên và giao việc cho nó. Kể cho người lớn nghe nó làm theo các bước nào.'],
 ['Robot chef: tell a grown-up the steps to make a snack, one step at a time. Did they follow every step?','Đầu bếp rô-bốt: con nói từng bước làm món ăn nhẹ cho người lớn. Họ có làm đúng từng bước không?'],
 ['Make a clap and stomp loop. Repeat it 3 times and teach it to your family.','Tạo vòng lặp vỗ tay và dậm chân. Lặp lại 3 lần rồi dạy cả nhà.'],
 ['Sort toys into two boxes with a secret rule. Can a grown-up guess your rule?','Phân đồ chơi vào hai hộp theo quy tắc bí mật. Người lớn có đoán được quy tắc của con không?'],
 ['Make a pixel picture with blocks or coloured paper squares. Can someone copy it from your code?','Làm hình điểm ảnh bằng khối gỗ hoặc giấy màu. Có ai chép lại được hình từ mã của con không?']];
function codeTask(m,date=new Date()){const epoch=Math.floor(Date.UTC(date.getFullYear(),date.getMonth(),date.getDate())/86400000),i=(m.k+Math.floor(epoch/7))%CODE_TASKS.length;return L2(...CODE_TASKS[i])}
// ---------- Playroom: Robot maze (free play, no score) ----------
const MAZE_SAY={R:L2('Right','Phải'),L:L2('Left','Trái'),U:L2('Up','Lên'),D:L2('Down','Xuống')};
function mazeNew(st){const m=cMaze(Math.random,5,3,6,3)||{n:5,s:[4,0],g:[0,4],rocks:new Set(),p:['U','U','U','U','R','R','R','R']};st.maze={n:m.n,s:m.s,g:m.g,rocks:[...m.rocks]};st.prog=[];st.pos=null;st.trail=[];st.result=null}
function mazePlayHTML(st){if(!st.maze)mazeNew(st);const m={...st.maze,rocks:new Set(st.maze.rocks)},h=['🤖','⭐'],pos=st.pos||m.s;
 const cells={};for(const k of m.rocks)cells[k]={t:'🪨',cls:'rock'};for(const k of st.trail)cells[k]={t:'',cls:'trail'};cells[m.g[0]*m.n+m.g[1]]={t:st.result==='win'?'🎉':h[1],cls:'goal'};
 if(st.result==='crash'&&st.bad!==undefined)cells[st.bad]={t:'✖️',cls:'bad'};cells[pos[0]*m.n+pos[1]]={t:h[0],cls:'start'};
 const msg=st.result==='win'?T('You did it! The robot reached the star!','Con làm được rồi! Rô-bốt đã đến ngôi sao!'):st.result==='crash'?T('Oops! Find the bug and try again.','Ôi! Con tìm lỗi rồi thử lại nhé.'):st.result==='short'?T('Not there yet. Add more arrows!','Chưa tới. Con thêm mũi tên nhé!'):T('Tap arrows to make a program, then press Run.','Chạm mũi tên để viết chương trình, rồi bấm Chạy.');
 return '<p class="maze-msg" role="status">'+msg+'</p><div class="maze-board">'+cGrid(m.n,cells)+'</div>'+
  '<div class="maze-prog" aria-label="'+T('My program','Chương trình của con')+'">'+(st.prog.map((d,i)=>'<span class="code-card'+(st.step===i?' run':'')+'"><small>'+(i+1)+'</small>'+C_ARW[d]+'</span>').join('')||'<span class="muted">'+T('No arrows yet','Chưa có mũi tên')+'</span>')+'</div>'+
  '<div class="maze-pad">'+['U','L','D','R'].map(d=>'<button class="maze-arrow" data-maze-add="'+d+'" aria-label="'+T(MAZE_SAY[d].en,MAZE_SAY[d].vi)+'" '+(st.running||st.prog.length>=12?'disabled':'')+'>'+C_ARW[d]+'</button>').join('')+'</div>'+
  '<div class="inline maze-actions"><button class="primary" data-maze-run="1" '+(st.running||!st.prog.length?'disabled':'')+'>▶ '+T('Run','Chạy')+'</button><button class="plain" data-maze-undo="1" '+(st.running||!st.prog.length?'disabled':'')+'>⌫ '+T('Undo','Xoá bớt')+'</button><button class="plain" data-maze-new="1" '+(st.running?'disabled':'')+'>🎲 '+T('New maze','Mê cung mới')+'</button></div>'}
function mazeRun(st){const m={...st.maze,rocks:new Set(st.maze.rocks)};st.pos=null;st.trail=[];st.result=null;st.running=true;st.step=-1;let [r,c]=m.s,i=0;
 const instant=typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches;
 const tick=()=>{if(page!=='play'||playKind!=='maze'){st.running=false;return}
  if(i>=st.prog.length){st.running=false;st.step=-1;st.result=(r===m.g[0]&&c===m.g[1])?'win':'short';render();speak(st.result==='win'?T('You did it! The robot reached the star!','Con làm được rồi! Rô-bốt đã đến ngôi sao!'):T('Not there yet. Add more arrows!','Chưa tới. Con thêm mũi tên nhé!'));return}
  const d=st.prog[i];const nr=r+C_DIR[d][0],nc=c+C_DIR[d][1];st.step=i;
  if(nr<0||nc<0||nr>=m.n||nc>=m.n||m.rocks.has(nr*m.n+nc)){st.running=false;st.result='crash';st.bad=(nr>=0&&nc>=0&&nr<m.n&&nc<m.n)?nr*m.n+nc:undefined;render();speak(T('Oops! Find the bug and try again.','Ôi! Con tìm lỗi rồi thử lại nhé.'));return}
  st.trail.push(r*m.n+c);r=nr;c=nc;st.pos=[r,c];i++;
  if(instant){tick();return}render();setTimeout(tick,450)};
 tick()}
function handleMazeButton(d){if(page!=='play'||playKind!=='maze')return false;const st=playState;if(!st)return false;
 if(d.mazeAdd){if(st.running||st.prog.length>=12)return true;st.prog.push(d.mazeAdd);st.result=null;st.pos=null;st.trail=[];render();speak(tr(MAZE_SAY[d.mazeAdd]));return true}
 if(d.mazeUndo){if(!st.running){st.prog.pop();st.result=null;st.pos=null;st.trail=[];render()}return true}
 if(d.mazeNew){if(!st.running){mazeNew(st);render();speak(T('Tap arrows to make a program, then press Run.','Chạm mũi tên để viết chương trình, rồi bấm Chạy.'))}return true}
 if(d.mazeRun){if(!st.running&&st.prog.length)mazeRun(st);return true}
 return false}
