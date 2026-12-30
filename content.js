'use strict';
// v15 content: new levels appended after the original ones, so saved level numbers never move.
// Original levels have an animated lesson video; new levels start with the in-app "Teacher shows" step.
const LEGACY={k4:{math:24,area:8},k2:{math:10,area:3}};
function legacyCount(id,area){return area==='math'?LEGACY[id].math:LEGACY[id].area}
// v20: every maths level has a step-by-step teaching video (k2 14, k4 36).
const TEACH_MATH={k2:14,k4:36};
function hasLessonVideo(id,area,level){return area==='math'&&TEACH_MATH[id]?level<TEACH_MATH[id]:level<legacyCount(id,area)}

// ---------- shared helpers ----------
const rint=(rng,a,b)=>a+Math.floor(rng()*(b-a+1));
const pickR=(rng,a)=>a[Math.floor(rng()*a.length)];
function nearNumbers(answer,rng,lo=0,hi=100,size=3){const c=[];for(let d=1;c.length<8&&d<60;d++){if(answer-d>=lo)c.push(answer-d);if(answer+d<=hi)c.push(answer+d)}return shuffled([answer,...shuffled(c.slice(0,5),rng).slice(0,size-1)],rng)}
function dotsHTML(n,cls=''){return '<span class="dots '+cls+'">'+Array.from({length:n},()=>'<i></i>').join('')+'</span>'}

// ---------- older track (k4): new math levels ----------
const EXT_MATH={
 k4:[
  ['🔟','Ten frames to 20','Khung mười ô đến 20','x_tenframe'],
  ['🐰','Hop on the number line','Nhảy trên tia số','x_numline'],
  ['📖','Story problems','Bài toán có lời','x_story'],
  ['🍓','Share fairly (halves)','Chia đều cho hai bạn','x_half'],
  ['🎯','Make 20','Ghép số để được 20','x_bond20'],
  ['🧮','Add tens and ones to 100','Cộng chục và đơn vị đến 100','x_add2d'],
  ['🍭','Take away within 100','Trừ trong phạm vi 100','x_sub2d'],
  ['⚖️','Greater, less or equal (<, >, =)','So sánh bằng dấu <, >, =','x_symbols'],
  ['👯','Odd and even','Số chẵn và số lẻ','x_oddeven'],
  ['🔁','Number patterns','Quy luật dãy số','x_numpattern'],
  ['🕐','Tell the time','Xem đồng hồ','x_clock'],
  ['🏆','Big math challenge','Thử thách toán lớn','x_mixed']
 ],
 k2:[
  ['🎲','Quick look: how many dots?','Nhìn nhanh: mấy chấm?','x_subitize'],
  ['🚗','One more car','Thêm một chiếc xe','x_onemore'],
  ['🚂','Long and short trains','Tàu dài và tàu ngắn','x_longshort'],
  ['🔟','Numbers 1–10','Số từ 1 đến 10','recognize',10]
 ]
};
const storyNouns=[['bows','nơ','chiếc','🎀'],['crowns','vương miện','chiếc','👑'],['flowers','hoa','bông','🌸'],['strawberries','dâu','quả','🍓']];
function clockSVG(h,m){const ha=((h%12)+m/60)*30*Math.PI/180,ma=m*6*Math.PI/180,hx=50+24*Math.sin(ha),hy=50-24*Math.cos(ha),mx=50+36*Math.sin(ma),my=50-36*Math.cos(ma);
 const nums=Array.from({length:12},(_,i)=>{const a=(i+1)*30*Math.PI/180;return '<text x="'+(50+40*Math.sin(a)).toFixed(1)+'" y="'+(53.5-40*Math.cos(a)).toFixed(1)+'">'+(i+1)+'</text>'}).join('');
 return '<svg class="clock" viewBox="0 0 100 100" role="img" aria-label="clock"><circle cx="50" cy="50" r="47"/>'+nums+'<line class="hour" x1="50" y1="50" x2="'+hx.toFixed(1)+'" y2="'+hy.toFixed(1)+'"/><line class="minute" x1="50" y1="50" x2="'+mx.toFixed(1)+'" y2="'+my.toFixed(1)+'"/><circle class="pin" cx="50" cy="50" r="3"/></svg>'}
function tenFrameHTML(n){let frames='';for(let f=0;f<Math.max(1,Math.ceil(n/10));f++){let cells='';for(let i=0;i<10;i++)cells+='<i class="'+(f*10+i<n?'on':'')+'"></i>';frames+='<span class="tenframe">'+cells+'</span>'}return '<span class="tenframes">'+frames+'</span>'}
function numberLineHTML(a,b,hi,start=a,back=false){let ticks='',hops='';for(let i=0;i<=hi;i++)ticks+='<span class="tick '+(i===start?'start':'')+'"><b>'+i+'</b></span>';for(let k=a;k<b;k++)hops+='<span class="hop'+(back?' back':'')+'" style="--from:'+k+';--len:1"></span>';return '<div class="numline" style="--n:'+(hi+1)+'">'+hops+ticks+'</div>'}
function extMath(who,kind,rng,scale=1,row=null){
 const s=Math.min(1,Math.max(0,scale)),obj=themeObjects(who),item=pickR(rng,obj);
 let q={kind,label:row?row[1]:L2('',''),visual:'',choices:[],answer:null,prompt:L2('Find the answer.','Con tìm đáp án nhé!'),hint:L2('Look carefully and try again.','Con nhìn kỹ rồi thử lại nhé!')};
 let a,b,n;
 switch(kind){
  case 'x_tenframe': n=rint(rng,Math.round(3+7*s),Math.round(10+10*s));q.html=tenFrameHTML(n);q.answer=n;q.choices=nearNumbers(n,rng,1,20,3);q.prompt=L2('How many dots are in the ten frames?','Trong khung mười ô có bao nhiêu chấm?');q.hint=L2('A full frame is ten. Count on from ten.','Một khung đầy là mười. Con đếm tiếp từ mười nhé.');q.novelty='tf'+n;break;
  case 'x_numline': {const back=s>.5&&rng()<.4;b=rint(rng,1,Math.round(2+3*s));a=back?rint(rng,b,15):rint(rng,0,15-b);n=back?a-b:a+b;q.html=numberLineHTML(Math.min(a,n),Math.max(a,n),15,a,back);q.visual=a+(back?' − ':' + ')+b+' = ?';q.answer=n;q.choices=nearNumbers(n,rng,0,15,3);q.prompt=back?L2('The bunny hops back. Where does it land?','Thỏ nhảy lùi lại. Thỏ dừng ở số nào?'):L2('The bunny hops forward. Where does it land?','Thỏ nhảy về phía trước. Thỏ dừng ở số nào?');q.hint=L2('Start at the first number and count each hop.','Con bắt đầu từ số đầu tiên rồi đếm từng bước nhảy nhé.');q.novelty='nl'+q.visual;break}
  case 'x_story': {const sub=rng()<.45,[en,vi,unit,emo]=pickR(rng,storyNouns);if(sub){a=rint(rng,3,Math.round(5+5*s));b=rint(rng,1,a-1);n=a-b}else{a=rint(rng,1,Math.round(4+4*s));b=rint(rng,1,Math.min(10-a,Math.round(3+3*s)));n=a+b}
   const [fe,fv]=themeOf().friend||['Bunny','Thỏ con'];q.prompt=sub?L2(fe+' has '+a+' '+en+'. '+fe+' gives '+b+' to a friend. How many '+en+' are left?',fv+' có '+a+' '+unit+' '+vi+'. '+fv+' tặng bạn '+b+' '+unit+'. '+fv+' còn lại bao nhiêu '+unit+' '+vi+'?'):L2(fe+' has '+a+' '+en+'. '+fe+' gets '+b+' more. How many '+en+' are there now?',fv+' có '+a+' '+unit+' '+vi+'. '+fv+' được thêm '+b+' '+unit+' nữa. Bây giờ '+fv+' có tất cả bao nhiêu '+unit+' '+vi+'?');
   q.support=sub?Array(n).fill(emo).join(' ')+'   ✕ '+Array(b).fill(emo).join(' '):Array(a).fill(emo).join(' ')+'  +  '+Array(b).fill(emo).join(' ');q.answer=n;q.choices=nearNumbers(n,rng,0,10,3);q.hint=sub?L2('Start with '+a+' and take away '+b+'.','Con đếm '+a+' trước, rồi bớt đi '+b+' nhé!'):L2('Count both groups together.','Con gộp hai nhóm lại rồi đếm nhé!');q.novelty='st'+sub+a+b+en;q.story=true;break}
  case 'x_half': n=2*rint(rng,1,Math.round(4+6*s));q.support=Array(n).fill('🍓').join(' ');q.answer=n/2;q.choices=nearNumbers(n/2,rng,1,10,3);q.prompt=L2('Share '+n+' strawberries fairly between 2 friends. How many does each friend get?','Chia đều '+n+' quả dâu cho 2 bạn. Mỗi bạn được mấy quả?');q.hint=L2('Give one to each friend, again and again.','Con chia cho mỗi bạn một quả, lần lượt từng quả nhé.');q.novelty='hf'+n;break;
  case 'x_bond20': a=rint(rng,Math.round(10-8*s),19);n=20-a;q.visual=a+' + ? = 20';q.answer=n;q.choices=nearNumbers(n,rng,0,20,3);q.prompt=L2('Find the missing number.','Con tìm số còn thiếu nhé!');q.hint=L2('Count up until you reach twenty.','Con đếm thêm cho đủ hai mươi nhé!');break;
  case 'x_add2d': {const t=rng();if(t<.33){a=10*rint(rng,1,8);b=10*rint(rng,1,9-a/10)}else if(t<.66){a=rint(rng,11,88);if(a%10===9)a--;b=rint(rng,1,9-a%10)}else{a=rint(rng,11,79);b=10*rint(rng,1,Math.floor((99-a)/10))}if(b<0)b=0;n=a+b;q.visual=a+' + '+b+' = ?';q.answer=n;q.choices=nearNumbers(n,rng,0,100,3).map(x=>x);q.prompt=L2('How many altogether?','Tất cả có bao nhiêu?');q.hint=L2('Add the tens, then add the ones.','Con cộng hàng chục, rồi cộng hàng đơn vị nhé.');if(rng()<.5&&n%10){q.choices=shuffled([n,n+10,n-10>0?n-10:n+1],rng)}break}
  case 'x_sub2d': {const t=rng();if(t<.33){a=10*rint(rng,2,9);b=10*rint(rng,1,a/10-1)}else if(t<.66){a=rint(rng,12,99);if(a%10===0)a++;b=rint(rng,1,a%10)}else{a=rint(rng,21,99);b=10*rint(rng,1,Math.floor(a/10)-1)}n=a-b;q.visual=a+' − '+b+' = ?';q.answer=n;q.choices=rng()<.5&&n>=10?shuffled([n,n+10,n-10<0?n+1:n-10],rng):nearNumbers(n,rng,0,100,3);q.prompt=L2('How many are left?','Còn lại bao nhiêu?');q.hint=L2('Take away the tens, then the ones.','Con bớt hàng chục, rồi bớt hàng đơn vị nhé.');break}
  case 'x_symbols': {a=rint(rng,1,Math.round(20+80*s));b=rng()<.15?a:rint(rng,1,Math.round(20+80*s));if(rng()<.3&&a!==b)b=a%10*10+Math.floor(a/10)||b;n=a>b?'>':a<b?'<':'=';q.visual=a+'  ◯  '+b;q.answer=n;q.choices=['<','=','>'];q.prompt=L2('Which sign goes in the circle?','Dấu nào điền vào hình tròn?');q.hint=L2('The open mouth faces the bigger number.','Miệng mở luôn quay về phía số lớn hơn.');q.read=L2(a+' and '+b,a+' và '+b);q.novelty='sy'+a+'-'+b;break}
  case 'x_oddeven': n=rint(rng,1,Math.round(10+10*s));q.html='<span class="pairs">'+Array.from({length:Math.ceil(n/2)},(_,i)=>'<span class="pair">'+dotsHTML(i*2+1<n?2:1)+'</span>').join('')+'</span>';q.visual=String(n);q.answer=n%2?T('odd','lẻ'):T('even','chẵn');q.choices=[T('odd','lẻ'),T('even','chẵn')];q.prompt=L2('Is '+n+' odd or even?','Số '+n+' là số chẵn hay số lẻ?');q.hint=L2('Make pairs. If one is left alone, the number is odd.','Con ghép từng đôi. Nếu còn thừa một chấm thì đó là số lẻ.');q.novelty='oe'+n;break;
  case 'x_numpattern': {const steps=s<.4?[2,5,10]:[2,3,5,10,-1,-2];const st=pickR(rng,steps);const len=5;const first=st>0?rint(rng,0,Math.max(0,50-st*4)):rint(rng,Math.abs(st)*4+1,30);const seq=Array.from({length:len},(_,i)=>first+i*st);const pos=rint(rng,1,len-1);n=seq[pos];q.visual=seq.map((x,i)=>i===pos?'?':x).join('   ');q.answer=n;q.choices=nearNumbers(n,rng,0,100,3);q.prompt=L2('Find the missing number in the pattern.','Con tìm số còn thiếu trong dãy nhé!');q.hint=L2('How much does each number change?','Mỗi lần các số thay đổi bao nhiêu?');break}
  case 'x_clock': {const h=rint(rng,1,12),half=s>.4&&rng()<.5,m=half?30:0;q.html=clockSVG(h,m);const f=(hh,mm)=>hh+':'+(mm?'30':'00');n=f(h,m);const set=new Set([n,f(((h+rint(rng,1,10))%12)||12,m),half?f(h,0):f(((h+5)%12)||12,0)]);while(set.size<3)set.add(f(rint(rng,1,12),m));q.answer=n;q.choices=shuffled([...set],rng);q.prompt=L2('What time does the clock show?','Đồng hồ chỉ mấy giờ?');q.hint=half?L2('The long hand points to 6. That means half past.','Kim dài chỉ số 6 nghĩa là giờ rưỡi.'):L2('The long hand points to 12. The short hand shows the hour.','Kim dài chỉ số 12. Kim ngắn chỉ giờ.');q.novelty='ck'+n;q.readAnswer=true;break}
  case 'x_subitize': n=rint(rng,1,Math.round(2+2*s));q.html='<span class="dice d'+n+'">'+dotsHTML(n)+'</span>';q.answer=n;q.choices=nearNumbers(n,rng,1,5,n<=1?2:3);q.prompt=L2('How many dots? Look quickly!','Có mấy chấm? Con nhìn nhanh nhé!');q.hint=L2('Point to each dot and count.','Con chỉ vào từng chấm rồi đếm nhé!');q.novelty='sb'+n;break;
  case 'x_onemore': n=rint(rng,1,Math.round(2+2*s));q.support=Array(n).fill('🚗').join(' ')+'  +  🚙';q.answer=n+1;q.choices=nearNumbers(n+1,rng,1,6,3);q.prompt=L2('One more car is coming! How many cars now?','Thêm một chiếc xe nữa! Bây giờ có mấy chiếc?');q.hint=L2('Count all the cars together.','Con đếm tất cả các xe nhé!');q.novelty='om'+n;break;
  case 'x_longshort': {const longer=rng()<.5;a=rint(rng,1,3);b=a+rint(rng,2,3);const tr=k=>'🚂'+'🚃'.repeat(k);q.answer=longer?tr(b):tr(a);q.choices=shuffled([tr(a),tr(b)],rng);q.prompt=longer?L2('Which train is longer?','Tàu nào dài hơn?'):L2('Which train is shorter?','Tàu nào ngắn hơn?');q.hint=L2('Count the carriages on each train.','Con đếm số toa của mỗi tàu nhé.');q.novelty='ls'+longer+a+b;break}
  case 'x_mixed': {const pool=EXT_MATH.k4.filter(r=>r[3]!=='x_mixed');const r=pickR(rng,pool);return {...extMath(who,r[3],rng,1,[r[0],L2(r[1],r[2])]),mixedFrom:r[3]}}
 }
 return q;
}

// ---------- vocabulary used by new English levels ----------
const extVocab={
 animals:[['🐱','cat','con mèo'],['🐶','dog','con chó'],['🐟','fish','con cá'],['🐦','bird','con chim'],['🐮','cow','con bò'],['🦆','duck','con vịt'],['🐷','pig','con heo'],['🐴','horse','con ngựa'],['🐑','sheep','con cừu'],['🐸','frog','con ếch']],
 body:[['👃','nose','cái mũi'],['👂','ear','cái tai'],['👀','eyes','đôi mắt'],['✋','hand','bàn tay'],['🦶','foot','bàn chân'],['👄','mouth','cái miệng'],['🦷','tooth','cái răng']],
 vehicles:[['🚌','bus','xe buýt'],['⛵','boat','thuyền'],['✈️','plane','máy bay'],['🚁','helicopter','trực thăng'],['🚲','bicycle','xe đạp'],['🚀','rocket','tên lửa'],['🚓','police car','xe cảnh sát'],['🚑','ambulance','xe cứu thương']],
 cvc:[['🐱','cat'],['🐶','dog'],['🐷','pig'],['☀️','sun'],['🚌','bus'],['🛏️','bed'],['🎩','hat'],['📦','box'],['🦊','fox'],['🐔','hen'],['🐛','bug'],['☕','mug'],['🖊️','pen'],['🕸️','web'],['🥅','net'],['🗺️','map']],
 rhymes:[['at',[['🐱','cat'],['🎩','hat'],['🦇','bat']]],['og',[['🐶','dog'],['🐸','frog'],['🪵','log']]],['ee',[['🐝','bee'],['🌳','tree'],['🔑','key']]],['ar',[['🚗','car'],['⭐','star'],['🫙','jar']]],['oat',[['⛵','boat'],['🐐','goat'],['🧥','coat']]],['ing',[['💍','ring'],['🤴','king'],['🪽','wing']]],['ake',[['🎂','cake'],['🐍','snake'],['🌊','lake']]],['un',[['☀️','sun'],['🍔','bun'],['🏃','run']]]],
 sight:['the','and','I','see','my','is','go','can','we','me','you','it','in','up','look','like']
};
function allVocab(){return [...vocab.k4,...vocab.k2,...extraVocab,...extVocab.animals,...extVocab.body,...extVocab.vehicles]}

// ---------- tracing: glyphs drawn in a unit square, then placed on the canvas ----------
function arcPts(cx,cy,rx,ry,d0,d1,steps){steps=steps||Math.max(8,Math.round(Math.abs(d1-d0)/12));return Array.from({length:steps+1},(_,i)=>{const t=(d0+(d1-d0)*i/steps)*Math.PI/180;return [cx+rx*Math.cos(t),cy-ry*Math.sin(t)]})}
const A_=(cx,cy,r,d0,d1)=>arcPts(cx,cy,r,r,d0,d1);
const GLYPHS={
 a:[A_(.47,.7,.27,40,400),[[.76,.42],[.76,1]]], b:[[[.26,0],[.26,1]],A_(.53,.72,.27,180,540)], c:[A_(.52,.7,.3,50,310)], d:[A_(.47,.7,.27,40,400),[[.76,0],[.76,1]]],
 e:[[[.22,.7],[.8,.7],...A_(.51,.7,.29,0,300)]], h:[[[.3,0],[.3,1],[.3,.62],...A_(.5,.62,.2,180,0),[.7,1]]], i:[[[.5,.42],[.5,1]],[[.5,.17],[.5,.21]]], l:[[[.5,0],[.5,1]]],
 m:[[[.2,.4],[.2,1],[.2,.62],...A_(.35,.62,.15,180,0),[.5,1],[.5,.62],...A_(.65,.62,.15,180,0),[.8,1]]], n:[[[.3,.4],[.3,1],[.3,.62],...A_(.5,.62,.2,180,0),[.7,1]]],
 o:[A_(.5,.7,.3,90,450)], r:[[[.32,.4],[.32,1],[.32,.66],...A_(.52,.62,.2,180,70)]], s:[[...A_(.5,.56,.16,20,270),...A_(.5,.86,.14,90,-160)]],
 t:[[[.5,.08],[.5,.92],[.6,1],[.7,.98]],[[.3,.4],[.72,.4]]], u:[[[.3,.4],[.3,.78],...A_(.5,.78,.2,180,360),[.7,.4],[.7,1]]],
 A:[[[.18,1],[.5,0],[.82,1]],[[.32,.62],[.68,.62]]], B:[[[.25,0],[.25,1]],[[.25,0],[.55,0],...A_(.55,.25,.25,90,-90),[.25,.5],[.58,.5],...A_(.58,.75,.25,90,-90),[.25,1]]],
 C:[arcPts(.55,.5,.35,.5,55,305)], D:[[[.25,0],[.25,1]],[[.25,0],[.45,0],...arcPts(.45,.5,.32,.5,90,-90),[.25,1]]], E:[[[.75,0],[.25,0],[.25,1],[.75,1]],[[.25,.5],[.65,.5]]],
 F:[[[.75,0],[.25,0],[.25,1]],[[.25,.5],[.65,.5]]], H:[[[.25,0],[.25,1]],[[.75,0],[.75,1]],[[.25,.5],[.75,.5]]], I:[[[.3,0],[.7,0]],[[.5,0],[.5,1]],[[.3,1],[.7,1]]],
 K:[[[.27,0],[.27,1]],[[.75,0],[.27,.55],[.78,1]]], P:[[[.27,0],[.27,1]],[[.27,0],[.52,0],...A_(.52,.25,.25,90,-90),[.27,.5]]],
 R:[[[.27,0],[.27,1]],[[.27,0],[.52,0],...A_(.52,.25,.25,90,-90),[.27,.5],[.78,1]]], T:[[[.18,0],[.82,0]],[[.5,0],[.5,1]]],
 X:[[[.2,0],[.8,1]],[[.8,0],[.2,1]]], Y:[[[.2,0],[.5,.5],[.8,0]],[[.5,.5],[.5,1]]],
 G:[[...arcPts(.55,.5,.35,.5,55,360),[.62,.5]]], J:[[[.3,0],[.8,0]],[[.62,0],[.62,.72],...A_(.42,.72,.2,0,-180)]], L:[[[.28,0],[.28,1],[.75,1]]],
 M:[[[.18,1],[.18,0],[.5,.6],[.82,0],[.82,1]]], N:[[[.25,1],[.25,0],[.75,1],[.75,0]]], O:[arcPts(.5,.5,.32,.5,90,450)], Q:[arcPts(.5,.5,.32,.5,90,450),[[.58,.72],[.85,1]]],
 S:[[...arcPts(.5,.26,.27,.25,20,270),...arcPts(.5,.75,.27,.25,90,-160)]], U:[[[.25,0],[.25,.65],...arcPts(.5,.65,.25,.35,180,360),[.75,0]]],
 V:[[[.2,0],[.5,1],[.8,0]]], W:[[[.12,0],[.32,1],[.5,.4],[.68,1],[.88,0]]], Z:[[[.22,0],[.78,0],[.22,1],[.78,1]]],
 0:[arcPts(.5,.5,.3,.5,90,450)], 1:[[[.32,.2],[.55,0],[.55,1]]], 2:[[...A_(.5,.28,.26,160,-20),[.22,1],[.8,1]]], 3:[[...A_(.48,.26,.24,150,-90),...A_(.48,.74,.26,90,-150)]],
 4:[[[.62,1],[.62,0],[.16,.68],[.84,.68]]], 5:[[[.75,0],[.32,0],[.28,.46],...A_(.48,.7,.28,135,-160)]], 6:[[[.7,.02],[.45,.12],[.28,.38],[.22,.65],...A_(.5,.7,.28,180,540)]],
 7:[[[.2,0],[.8,0],[.42,1]]], 8:[[...A_(.5,.27,.22,-90,270),...A_(.5,.74,.26,90,-270)]], 9:[[...A_(.48,.3,.27,0,360),[.75,.3],[.72,1]]]
};
// Place one or more glyphs side by side on the 1500×720 canvas (normalised 0–1 coordinates).
function glyphPath(text,name){const chars=[...text],n=chars.length,w=Math.min(.34,.82/n),gap=w*1.18;
 const strokes=chars.flatMap((ch,i)=>{const cx=.5+(i-(n-1)/2)*gap;return GLYPHS[ch].map(st=>st.map(([u,v])=>[cx+(u-.5)*w,.12+v*.76]))});
 return {label:text,name,strokes,points:strokes.flat()}}

// ---------- new learning-area levels ----------
const faceOpts=[['happy','😀','Happy','Vui'],['sad','😢','Sad','Buồn'],['angry','😠','Angry','Tức giận'],['scared','😨','Scared','Sợ'],['sleepy','😴','Sleepy','Buồn ngủ'],['surprised','😲','Surprised','Ngạc nhiên']];
const feelingStories=[['You get a big hug from Mummy.','Con được mẹ ôm thật chặt.','happy'],['Your ice cream falls on the floor.','Que kem của con rơi xuống đất.','sad'],['Someone takes your toy without asking.','Có bạn lấy đồ chơi của con mà không hỏi.','angry'],['There is a loud thunderstorm.','Trời có sấm sét rất to.','scared'],['It is late at night after a busy day.','Trời đã khuya sau một ngày vui chơi.','sleepy'],['You open a surprise present.','Con mở một món quà bất ngờ.','surprised'],['Your friend shares a cookie with you.','Bạn chia bánh quy cho con.','happy'],['Your block tower falls down.','Tháp xếp hình của con bị đổ.','sad']];
const timeItems=[['🥣','Eat breakfast','Ăn sáng','morning'],['⏰','Wake up','Thức dậy','morning'],['🏫','Go to school','Đi học','morning'],['🛝','Play at the park','Chơi ở công viên','day'],['🥪','Eat lunch','Ăn trưa','day'],['🌟','Look at the stars','Ngắm sao','night'],['😴','Go to sleep','Đi ngủ','night'],['📖','Bedtime story','Nghe truyện trước khi ngủ','night']];
const timeOpts=[['morning','🌅','Morning','Buổi sáng'],['day','☀️','Daytime','Ban ngày'],['night','🌙','Night','Buổi tối']];
const weatherItems=[['🌧️','It is raining.','Trời đang mưa.','☂️','Umbrella','Ô'],['❄️','It is snowy and cold.','Trời có tuyết và rất lạnh.','🧤','Mittens','Găng tay'],['☀️','It is very sunny.','Trời nắng chói chang.','🕶️','Sunglasses','Kính râm'],['🌬️','It is cold and windy.','Trời lạnh và có gió.','🧥','Warm coat','Áo khoác ấm'],['🏖️','We go to the beach.','Mình đi biển.','🩴','Flip-flops','Dép xỏ ngón']];
const safetyItems=[['🚸','We cross the road.','Mình qua đường.',[['hand','🤝','Hold a grown-up’s hand','Nắm tay người lớn'],['run','🏃','Run across fast','Chạy thật nhanh qua'],['phone','📱','Look at a phone','Vừa đi vừa xem điện thoại']]],['🔥','The stove is hot.','Bếp đang nóng.',[['away','🚫','Stay away and don’t touch','Tránh xa, không chạm vào'],['touch','✋','Touch it','Sờ thử'],['cook','🍳','Cook by myself','Tự nấu một mình']]],['🛒','You can’t see your grown-up in the shop.','Con không thấy ba mẹ trong cửa hàng.',[['helper','🧍','Stand still and ask a shop helper','Đứng yên và nhờ cô chú nhân viên'],['outside','🚪','Walk outside','Đi ra ngoài'],['hide','🙈','Hide','Trốn đi']]],['💊','You find some medicine.','Con thấy thuốc để trên bàn.',[['tell','🙋','Tell a grown-up','Báo cho người lớn'],['eat','😋','Eat it','Ăn thử'],['share','🤲','Share it with a friend','Chia cho bạn']]],['🏊','We are at the pool.','Mình đang ở hồ bơi.',[['watch','👀','Swim only when a grown-up watches','Chỉ bơi khi có người lớn trông'],['alone','🤽','Jump in alone','Tự nhảy xuống một mình'],['push','🤾','Push a friend in','Đẩy bạn xuống nước']]]];
const oddSets=[['🍎','🍌','🍇','🍓','🍐'],['🐶','🐱','🐰','🐻','🦊'],['🚗','🚌','🚲','🚂','🚕'],['👗','👕','🧦','🧢','👟'],['🌸','🌷','🌻','🌹','🪻'],['🐟','🐙','🐬','🦀','🐳'],['☁️','🌙','⭐','☀️','🌈']];
const lifeCycles=[['🥚','🐣','🐥','🐔'],['🌰','🌱','🌿','🌳'],['👶','🧒','🧑','👵'],['🌑','🌓','🌕']];
const colorMix=[['red','yellow','orange','#e45555','#f2ce55','#ef9941'],['blue','yellow','green','#5594dc','#f2ce55','#72b76e'],['red','blue','purple','#e45555','#5594dc','#ab86df'],['red','white','pink','#e45555','#f9f9f6','#ec8abd'],['black','white','grey','#272a32','#f9f9f6','#8c929d']];
const colorNames={red:'đỏ',yellow:'vàng',orange:'cam',blue:'xanh dương',green:'xanh lá',purple:'tím',pink:'hồng',white:'trắng',black:'đen',grey:'xám'};
const colorHex={red:'#e45555',yellow:'#f2ce55',orange:'#ef9941',blue:'#5594dc',green:'#72b76e',purple:'#ab86df',pink:'#ec8abd',grey:'#8c929d'};
const solids=[['sphere','hình cầu',['⚽','🏀','🌍','🔮']],['cube','hình lập phương',['🎲','🧊','📦']],['cone','hình nón',['🍦','🥳','🔺']],['cylinder','hình trụ',['🥫','🥁','🧻']]];
const polyNames=[[3,'triangle'],[4,'square'],[5,'pentagon'],[6,'hexagon'],[8,'octagon']];
function polygonSVG(n,color){const pts=Array.from({length:n},(_,i)=>{const a=(i/n)*2*Math.PI-Math.PI/2+(n===4?Math.PI/4:0);return (50+40*Math.cos(a)).toFixed(1)+','+(50+40*Math.sin(a)).toFixed(1)}).join(' ');return '<svg class="poly" viewBox="0 0 100 100" role="img" aria-label="shape"><polygon points="'+pts+'" fill="'+color+'" stroke="#2c3d36" stroke-width="2.5"/></svg>'}
const colorThings=[['🍎','red'],['🍓','red'],['🍌','yellow'],['🌽','yellow'],['🫐','blue'],['🐳','blue'],['🥦','green'],['🐸','green'],['🍊','orange'],['🥕','orange'],['🍆','purple'],['🍇','purple']];
const placesYoung=[['🧸','🧺','Toy basket','Giỏ đồ chơi'],['🚗','🧺','Toy basket','Giỏ đồ chơi'],['🛁','🚿','Bathroom','Phòng tắm'],['🧼','🚿','Bathroom','Phòng tắm'],['🥄','🍽️','Kitchen','Nhà bếp'],['🍼','🍽️','Kitchen','Nhà bếp'],['🧸','🛌','Bed','Giường ngủ']];

function vocabListen(list,rng,n=3){const w=pickR(rng,list),pool=list.map(v=>opt(v[1],v[0],'')),target=pool.find(x=>x.id===w[1]);return {type:'choice',prompt:L2('Listen and find: '+w[1],'Nghe và tìm: '+w[1]),visual:'🔊',english:w[1],listenOnly:true,answer:w[1],choices:makeChoices(target,pool,n,rng)}}
const EXT_AREAS={
 k4:{
  english:[
   {name:L2('Rhyming words','Từ có vần giống nhau'),gen:rng=>{const fam=pickR(rng,extVocab.rhymes),[t,r]=shuffled(fam[1],rng),others=shuffled(extVocab.rhymes.filter(f=>f!==fam),rng).slice(0,2).map(f=>pickR(rng,f[1]));const pool=[r,...others].map(w=>opt(w[1],w[0],w[1]));return {type:'choice',prompt:L2('Which word rhymes with '+t[1]+'?','Từ nào có vần giống từ '+t[1]+'?'),visual:t[0],visualLabel:t[1],english:t[1],answer:r[1],choices:shuffled(pool,rng),hearChoices:true,novelty:'rh'+t[1]+r[1]}}},
   {name:L2('Read short words','Đọc từ ngắn'),gen:rng=>{const w=pickR(rng,extVocab.cvc),pool=extVocab.cvc.map(v=>opt(v[1],v[0],'')),target=pool.find(x=>x.id===w[1]);return {type:'choice',prompt:L2('Read the word. Which picture is it?','Con đọc từ này. Đó là hình nào?'),visual:w[1],visualLabel:w[1].split('').join(' · '),wordVisual:true,english:w[1],answer:w[1],choices:makeChoices(target,pool,3,rng),novelty:'cvc'+w[1]}}},
   {name:L2('Sight words','Từ thường gặp'),gen:rng=>{const w=pickR(rng,extVocab.sight),pool=extVocab.sight.map(x=>opt(x,x,'')),target=pool.find(x=>x.id===w);return {type:'choice',prompt:L2('Listen and find the word.','Con nghe rồi tìm từ đó nhé.'),visual:'🔊',english:w,listenOnly:true,textChoices:true,answer:w,choices:makeChoices(target,pool,3,rng),novelty:'sw'+w}}},
   {name:L2('Reading challenge','Thử thách đọc'),mixed:true}
  ],
  writing:[
   {name:L2('Lowercase letters','Chữ thường'),gen:rng=>{const ch=pickR(rng,'abcdehilmnorstu'.split(''));return traceQ(glyphPath(ch,L2('Letter '+ch,'Chữ '+ch)))}},
   {name:L2('Capital letters with lifts','Chữ in hoa nhiều nét'),gen:rng=>{const ch=pickR(rng,'ABDEFHIKPRTXY'.split(''));return traceQ(glyphPath(ch,L2('Letter '+ch,'Chữ '+ch)),true)}},
   {name:L2('Write my name','Viết tên của con'),gen:()=>{const nm=[...String(kids[child]?.name||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/Đ/g,'D').replace(/đ/g,'d').toUpperCase()].filter(c=>GLYPHS[c]).join('').slice(0,8)||'ME';return {...traceQ(glyphPath(nm,L2('My name: '+nm,'Tên con: '+nm)),true),prompt:L2('Write your name! Trace each letter from the green dots.','Con viết tên mình nhé! Tô từng chữ từ chấm xanh.')}}},
   {name:L2('Numbers 10–20','Số từ 10 đến 20'),gen:rng=>{const n=rint(rng,10,20);return traceQ(glyphPath(String(n),L2('Number '+n,'Số '+n)),true)}},
   {name:L2('Writing challenge','Thử thách viết'),mixed:true}
  ],
  logic:[
   {name:L2('Odd one out','Tìm hình khác nhóm'),gen:rng=>{const [setA,setB]=shuffled(oddSets,rng),three=shuffled(setA,rng).slice(0,3),odd=pickR(rng,setB);const pool=shuffled([...three,odd],rng).map(x=>opt(x,x));return {type:'choice',prompt:L2('Which one does not belong?','Hình nào không cùng nhóm?'),answer:odd,choices:pool,novelty:'oo'+three.join('')+odd}}},
   {name:L2('Above, below, left, right','Trên, dưới, trái, phải'),gen:rng=>{const items=shuffled(['🐱','🌸','⭐','🎈','🦋','🍎'],rng).slice(0,4),pos=['above','below','left','right'],ask=rint(rng,0,3);const cell=p=>items[pos.indexOf(p)];const grid='<span class="pos-grid"><i></i><i>'+cell('above')+'</i><i></i><i>'+cell('left')+'</i><i class="home">🏠</i><i>'+cell('right')+'</i><i></i><i>'+cell('below')+'</i><i></i></span>';const words=[L2('What is above the house?','Cái gì ở phía trên ngôi nhà?'),L2('What is below the house?','Cái gì ở phía dưới ngôi nhà?'),L2('What is to the left of the house?','Cái gì ở bên trái ngôi nhà?'),L2('What is to the right of the house?','Cái gì ở bên phải ngôi nhà?')];const target=items[ask];return {type:'choice',prompt:words[ask],html:grid,answer:target,choices:shuffled([target,...shuffled(items.filter(x=>x!==target),rng).slice(0,2)],rng).map(x=>opt(x,x)),novelty:'po'+ask+items.join('')}}},
   {name:L2('Complete the grid','Hoàn thành bảng'),gen:rng=>{const shapes=shuffled([['●','circle','hình tròn'],['■','square','hình vuông'],['▲','triangle','hình tam giác'],['★','star','ngôi sao']],rng).slice(0,3),cols=shuffled(['red','blue','yellow','green','purple'],rng).slice(0,3),miss=rint(rng,0,8);let cells='';for(let i=0;i<9;i++){const sh=shapes[Math.floor(i/3)],c=cols[i%3];cells+=i===miss?'<i class="miss">?</i>':'<i style="color:'+colorHex[c]+'">'+sh[0]+'</i>'}const ms=shapes[Math.floor(miss/3)],mc=cols[miss%3];const mk=(s,c)=>opt(s[1]+'-'+c,s[0],'',colorHex[c]);const target=mk(ms,mc),pool=[target,mk(ms,cols[(miss+1)%3]),mk(shapes[(Math.floor(miss/3)+1)%3],mc),mk(shapes[(Math.floor(miss/3)+2)%3],cols[(miss+2)%3])];return {type:'choice',prompt:L2('Which piece is missing from the grid?','Mảnh nào còn thiếu trong bảng?'),html:'<span class="grid3">'+cells+'</span>',answer:target.id,choices:shuffled(pool,rng),coloredGlyphs:true,novelty:'gr'+shapes.map(s=>s[1]).join()+cols.join()+miss}}},
   {name:L2('What grows next?','Điều gì xảy ra tiếp theo?'),gen:rng=>{const seq=pickR(rng,lifeCycles),pos=rint(rng,1,seq.length-1),target=seq[pos],others=shuffled(lifeCycles.flat().filter(x=>!seq.includes(x)),rng).slice(0,2);return {type:'choice',prompt:pos===seq.length-1?L2('What comes next?','Hình nào đứng tiếp theo?'):L2('Find the missing picture.','Con tìm hình còn thiếu nhé!'),visual:seq.map((x,i)=>i===pos?'?':x).slice(0,pos===seq.length-1?pos+1:seq.length).join(' ➜ '),answer:target,choices:shuffled([target,...others],rng).map(x=>opt(x,x)),novelty:'lc'+seq.join('')+pos}}},
   {name:L2('Thinking challenge','Thử thách tư duy'),mixed:true}
  ],
  colors:[
   {name:L2('Mix two colors','Pha hai màu'),gen:rng=>{const m=pickR(rng,colorMix),pool=colorMix.map(x=>opt(x[2],'',T(x[2],colorNames[x[2]]),x[5]));const target=pool.find(o=>o.id===m[2]);return {type:'choice',prompt:L2('Mix '+m[0]+' and '+m[1]+'. What color do you get?','Pha màu '+colorNames[m[0]]+' với màu '+colorNames[m[1]]+'. Con được màu gì?'),html:'<span class="mix"><i style="background:'+m[3]+'"></i>+<i style="background:'+m[4]+'"></i>= ?</span>',answer:m[2],choices:makeChoices(target,pool,3,rng),novelty:'mx'+m[2]}}},
   {name:L2('3D shapes','Hình khối'),gen:rng=>{const sd=pickR(rng,solids),thing=pickR(rng,sd[2]),pool=solids.map(x=>opt(x[0],pickR(rng,x[2]),T(x[0],x[1])));const target=opt(sd[0],thing,T(sd[0],sd[1]));return {type:'choice',prompt:L2('Which object is a '+sd[0]+'?','Đồ vật nào có dạng '+sd[1]+'?'),answer:sd[0],choices:makeChoices(target,pool.filter(o=>o.id!==sd[0]).concat(target),3,rng),novelty:'3d'+sd[0]+thing}}},
   {name:L2('Count the sides','Đếm số cạnh'),gen:rng=>{const [n]=pickR(rng,polyNames),c=pickR(rng,Object.values(colorHex));return {type:'choice',prompt:L2('How many sides does this shape have?','Hình này có mấy cạnh?'),html:polygonSVG(n,c),answer:String(n),choices:shuffled([n,...shuffled([3,4,5,6,8].filter(x=>x!==n),rng).slice(0,2)],rng).map(x=>opt(String(x),String(x))),novelty:'sd'+n+c}}},
   {name:L2('Count the shapes in a picture','Đếm hình trong tranh'),gen:rng=>{const types=[['●','circles','hình tròn'],['▲','triangles','hình tam giác'],['■','squares','hình vuông'],['★','stars','ngôi sao']],t=pickR(rng,types),n=rint(rng,2,7),others=Array.from({length:rint(rng,3,6)},()=>pickR(rng,types.filter(x=>x!==t))[0]),all=shuffled([...Array(n).fill(t[0]),...others],rng);return {type:'choice',prompt:L2('How many '+t[1]+' can you find?','Con tìm được bao nhiêu '+t[2]+'?'),html:'<span class="scatter">'+all.map((x,i)=>'<i style="color:'+Object.values(colorHex)[i%8]+'">'+x+'</i>').join('')+'</span>',answer:String(n),choices:nearNumbers(n,rng,1,9,3).map(x=>opt(String(x),String(x))),novelty:'cs'+t[1]+all.join('')}}},
   {name:L2('Shapes and colors challenge','Thử thách màu và hình'),mixed:true}
  ],
  life:[
   {name:L2('Feelings','Cảm xúc'),gen:rng=>{const st=pickR(rng,feelingStories),pool=faceOpts.map(f=>opt(f[0],f[1],T(f[2],f[3])));return {type:'choice',prompt:L2(st[0]+' How do you feel?',st[1]+' Con cảm thấy thế nào?'),answer:st[2],choices:makeChoices(pool.find(o=>o.id===st[2]),pool,3,rng),novelty:'fe'+st[0]}}},
   {name:L2('Morning, day or night?','Sáng, trưa hay tối?'),gen:rng=>{const it=pickR(rng,timeItems);return {type:'choice',prompt:L2('When do we do this?','Mình làm việc này vào lúc nào?'),visual:it[0],visualLabel:T(it[1],it[2]),answer:it[3],choices:timeOpts.map(o=>opt(o[0],o[1],T(o[2],o[3]))),novelty:'td'+it[1]}}},
   {name:L2('Dress for the weather','Mặc đồ hợp thời tiết'),gen:rng=>{const w=pickR(rng,weatherItems),pool=weatherItems.map(x=>opt(x[3],x[3],T(x[4],x[5])));return {type:'choice',prompt:L2(w[1]+' What do we need?',w[2]+' Mình cần mang gì?'),visual:w[0],answer:w[3],choices:makeChoices(pool.find(o=>o.id===w[3]),pool,3,rng),novelty:'we'+w[3]}}},
   {name:L2('Staying safe','Giữ an toàn'),gen:rng=>{const s=pickR(rng,safetyItems);return {type:'choice',prompt:L2(s[1]+' What should we do?',s[2]+' Mình nên làm gì?'),visual:s[0],answer:s[3][0][0],choices:shuffled(s[3].map(c=>opt(c[0],c[1],T(c[2],c[3]))),rng),novelty:'sf'+s[1]}}},
   {name:L2('Everyday life challenge','Thử thách kỹ năng sống'),mixed:true}
  ]
 },
 k2:{
  english:[
   {name:L2('Animal words','Từ chỉ con vật'),gen:rng=>vocabListen(extVocab.animals,rng)},
   {name:L2('My body','Cơ thể của con'),gen:rng=>vocabListen(extVocab.body,rng)},
   {name:L2('More vehicles','Thêm các loại xe'),gen:rng=>vocabListen(extVocab.vehicles,rng)}
  ],
  writing:[
   {name:L2('Circles and spirals','Vòng tròn và xoắn ốc'),gen:rng=>traceQ(pickR(rng,[tracePaths[4],extraPaths[17],extraPaths[16]]))},
   {name:L2('Big shapes','Hình lớn'),gen:rng=>traceQ(pickR(rng,[{label:'■',name:L2('Square','Hình vuông'),points:[[.35,.15],[.65,.15],[.65,.85],[.35,.85],[.35,.15]]},{label:'▲',name:L2('Triangle','Hình tam giác'),points:[[.5,.12],[.72,.86],[.28,.86],[.5,.12]]},{label:'+',name:L2('Cross','Dấu cộng'),strokes:[[[.5,.15],[.5,.85]],[[.3,.5],[.7,.5]]],points:[[.5,.15],[.5,.85],[.3,.5],[.7,.5]]}]),true)}
  ],
  logic:[
   {name:L2('Same or different?','Giống hay khác?'),gen:rng=>{const a=pickR(rng,themeObjects('k2')),same=rng()<.5,b=same?a:pickR(rng,themeObjects('k2').filter(x=>x!==a));return {type:'choice',prompt:L2('Are these two pictures the same?','Hai hình này có giống nhau không?'),visual:a+'   '+b,answer:same?'same':'diff',choices:[opt('same','✅',T('Same','Giống')),opt('diff','❌',T('Different','Khác'))],novelty:'sd'+a+b}}},
   {name:L2('Big, middle, small','To, vừa, nhỏ'),gen:rng=>{const e=pickR(rng,['🦖','🦕','🚚','🐘']),big=rng()<.5,pool=[opt('big',e,'','',4.6),opt('mid',e,'','',3),opt('small',e,'','',1.7)];return {type:'choice',prompt:big?L2('Touch the biggest one.','Con chạm vào hình to nhất.'):L2('Touch the smallest one.','Con chạm vào hình nhỏ nhất.'),answer:big?'big':'small',choices:shuffled(pool,rng),novelty:'bm'+e+big}}}
  ],
  colors:[
   {name:L2('More colors','Thêm màu sắc'),gen:rng=>{const c=pickR(rng,colorSet),pool=colorSet.map(x=>opt(x[0],'',T(x[0],x[1]),x[2]));return {type:'drag',prompt:L2('Match the color.','Con tìm màu giống với màu mẫu nhé!'),item:opt(c[0],'','',c[2]),answer:c[0],choices:makeChoices(pool.find(x=>x.id===c[0]),pool,3,rng)}}},
   {name:L2('Find the color','Tìm đồ vật theo màu'),gen:rng=>{const [thing,col]=pickR(rng,colorThings),others=shuffled(colorThings.filter(x=>x[1]!==col),rng).filter((x,i,a)=>a.findIndex(y=>y[1]===x[1])===i).slice(0,2);return {type:'choice',prompt:L2('Find something '+col+'.','Con tìm đồ vật màu '+colorNames[col]+'.'),visual:'',html:'<span class="swatch" style="background:'+colorHex[col]+'"></span>',answer:thing,choices:shuffled([thing,...others.map(x=>x[0])],rng).map(x=>opt(x,x)),novelty:'fc'+thing}}}
  ],
  life:[
   {name:L2('Where does it go?','Cất vào đâu?'),gen:rng=>{const p=pickR(rng,placesYoung),pool=[...new Map(placesYoung.map(x=>[x[1],opt(x[1],x[1],T(x[2],x[3]))])).values()];return {type:'drag',prompt:L2('Where does this belong?','Con cất đồ vật này vào đâu?'),item:opt('object',p[0]),answer:p[1],choices:makeChoices(pool.find(o=>o.id===p[1]),pool,3,rng),novelty:'pb'+p[0]+p[1]}}},
   {name:L2('Happy or sad?','Vui hay buồn?'),gen:rng=>{const f=pickR(rng,faceOpts.slice(0,2)),pool=faceOpts.slice(0,4).map(x=>opt(x[0],x[1],T(x[2],x[3])));return {type:'choice',prompt:L2('Find the '+f[2].toLowerCase()+' face.','Con tìm khuôn mặt '+f[3].toLowerCase()+'.'),answer:f[0],choices:makeChoices(pool.find(o=>o.id===f[0]),pool,3,rng),novelty:'hs'+f[0]}}}
  ]
 }
};
function traceQ(path,lifts=false){return {type:'trace',path,title:path.name,prompt:lifts?L2('Trace each stroke from its green dot.','Con tô từng nét, bắt đầu từ chấm xanh nhé!'):L2('Start at the green dot and trace the whole path.','Con bắt đầu từ chấm xanh rồi tô theo đường chấm nhé!')}}
function extLearn(id,area,level,rng){
 const list=EXT_AREAS[id][area],i=level-legacyCount(id,area),entry=list[i];
 if(entry.mixed){
  // Mix the new levels with the harder original ones of this area (older-track levels 3–6).
  const r=rng(),pool=list.filter(x=>!x.mixed);
  if(r<.6)return pickR(rng,pool).gen(rng);
  return learnQuestion(id,area,rint(rng,3,6),rng);
 }
 return entry.gen(rng);
}
function extSkillNames(id,area){return (EXT_AREAS[id][area]||[]).map(x=>x.name)}
