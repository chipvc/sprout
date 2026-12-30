'use strict';
// v21 phase 2 — new, non-repeating activities for every area so each age band lasts ~3 months.
// Sources 'x.more.AL' → activity A, level L. All are choice questions with hint + "Here's why" (q.why) and are
// spoken as short phrases (q.codeQ) so every line has a recorded clip.
const MO_ANIMALS=[['🐶','dog','bạn chó'],['🐱','cat','bạn mèo'],['🐰','rabbit','bạn thỏ'],['🐻','bear','bạn gấu'],['🐸','frog','bạn ếch'],['🐷','pig','bạn heo'],['🦊','fox','bạn cáo'],['🐼','panda','bạn gấu trúc']];
const MO_ORD={en:['first','second','third','fourth','fifth'],vi:['thứ nhất','thứ hai','thứ ba','thứ tư','thứ năm']};
const MO_DAYS={en:['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'],vi:['Thứ Hai','Thứ Ba','Thứ Tư','Thứ Năm','Thứ Sáu','Thứ Bảy','Chủ Nhật']};
const MO_RAINBOW=[['#e0484d','red','đỏ'],['#f08a2c','orange','cam'],['#f2c531','yellow','vàng'],['#43a356','green','xanh lá'],['#3a78d4','blue','xanh dương'],['#8b5bd1','purple','tím']];
function moSw(hex,cls){return '<span class="mo-swatch'+(cls?' '+cls:'')+'" style="background:'+hex+'"></span>'}
function moRow(list,cls){return '<span class="code-prog '+(cls||'')+'">'+list.join(' ')+'</span>'}
function moSay(en,vi){return L2(en,vi)}
function moreQuestion(param,rng=Math.random,scale=1){
 const A=Math.floor(param/10),Lv=param%10,s=Math.min(1,Math.max(0,scale)),ri=(a,b)=>a+Math.floor(rng()*(b-a+1)),pick=a=>a[Math.floor(rng()*a.length)],sh=a=>shuffled(a,rng);
 const base={type:'choice',codeQ:true,src:'x.more.'+param},Q=o=>({...base,...o});
 // ---------------- MATH ----------------
 if(A===1){ // heavy / light
  const heavy=[['🐘','an elephant','con voi'],['🚗','a car','chiếc ô tô'],['🪨','a rock','hòn đá'],['🐻','a bear','con gấu'],['🍉','a watermelon','quả dưa hấu']],light=[['🪶','a feather','chiếc lông vũ'],['🎈','a balloon','quả bóng bay'],['🍃','a leaf','chiếc lá'],['🦋','a butterfly','con bướm'],['🍓','a strawberry','quả dâu']];
  if(Lv===0){const h=pick(heavy),l=pick(light),askHeavy=rng()<.6,ans=askHeavy?h:l;
   return Q({prompt:askHeavy?L2('Which one is heavier?','Cái nào nặng hơn?'):L2('Which one is lighter?','Cái nào nhẹ hơn?'),html:'<span class="code-big">⚖️</span>',answer:ans[0],choices:sh([h,l]).map(x=>cEmo(x[0])),novelty:'m1'+h[0]+l[0]+askHeavy,
    hint:L2('Think: could you lift it easily?','Con nghĩ xem: con có nhấc lên dễ dàng không?'),why:L2(cap(h[1])+' is much heavier than '+l[1]+'.',cap(h[2])+' nặng hơn '+l[2]+' rất nhiều.')})}
  const boxes=sh(['🎁','📦','🧺']).slice(0,2),down=ri(0,1),askHeavy=rng()<.6,ans=askHeavy?boxes[down]:boxes[1-down];
  return Q({prompt:askHeavy?L2('The seesaw goes down on the heavy side. Which one is heavier?','Bập bênh hạ xuống ở bên nặng hơn. Cái nào nặng hơn?'):L2('The seesaw goes up on the light side. Which one is lighter?','Bập bênh nâng lên ở bên nhẹ hơn. Cái nào nhẹ hơn?'),
   html:'<span class="seesaw tilt-'+(down?'r':'l')+'"><span class="ss-l">'+boxes[0]+'</span><span class="ss-r">'+boxes[1]+'</span><i class="ss-beam"></i><i class="ss-base">▲</i></span>',answer:ans,choices:boxes.map(b=>cEmo(b)),novelty:'m1b'+boxes.join('')+down+askHeavy,
   hint:L2('Look at which side is down.','Con nhìn xem bên nào thấp xuống.'),why:askHeavy?L2('The heavy side goes down, so the one on the low side is heavier.','Bên nặng thì hạ xuống, nên cái ở bên thấp là nặng hơn.'):L2('The light side goes up, so the one on the high side is lighter.','Bên nhẹ thì nâng lên, nên cái ở bên cao là nhẹ hơn.')})}
 if(A===2){ // ordinal numbers
  const n=Lv===0?3:5,row=sh(MO_ANIMALS).slice(0,n),k=Lv===0?(rng()<.5?0:n-1):ri(0,4),word=Lv===0?(k===0?['first','đầu tiên']:['last','cuối cùng']):[MO_ORD.en[k],MO_ORD.vi[k]];
  const opts=sh([row[k],...sh(row.filter((_,i)=>i!==k)).slice(0,2)]);
  return Q({prompt:L2('Which animal is '+word[0]+' in line?','Bạn nào đứng '+word[1]+'?'),html:'<span class="code-prog ord-row">🏁 '+row.map(a=>a[0]).join(' ')+'</span>',answer:row[k][0],choices:opts.map(a=>cEmo(a[0])),novelty:'m2'+row.map(a=>a[0]).join('')+k,
   hint:L2('Start counting at the flag.','Con bắt đầu đếm từ lá cờ.'),why:Lv===0?L2('The '+word[0]+' one '+(k===0?'is next to the flag':'is at the end of the line')+'. It is the '+row[k][1]+'.','Bạn '+word[1]+(k===0?' đứng ngay cạnh lá cờ':' đứng ở cuối hàng')+'. Đó là '+row[k][2]+'.'):L2('Count from the flag: '+MO_ORD.en.slice(0,k+1).join(', ')+'. It is the '+row[k][1]+'.','Đếm từ lá cờ: '+MO_ORD.vi.slice(0,k+1).join(', ')+'. Đó là '+row[k][2]+'.')})}
 if(A===3){ // measure with blocks
  const n=Lv===0?ri(2,6):ri(4,10),col=pick(['#e0565b','#3d7fd6','#3f9d5a','#e9a23b']),obj=pick([['ribbon','dải ruy băng'],['snake','con rắn'],['train','đoàn tàu']]),e={ribbon:'🎀',snake:'🐍',train:'🚂'}[obj[0]];
  const html='<span class="measure" style="--n:'+n+'"><span class="m-bar" style="background:'+col+'">'+e+'</span><span class="m-blocks">'+'<i></i>'.repeat(n)+'</span></span>';
  const opts=sh([n,n+1,n-1>0?n-1:n+2]);
  return Q({prompt:L2('How many blocks long is the '+obj[0]+'?',cap(obj[1])+' dài bao nhiêu khối?'),html,answer:String(n),choices:opts.map(x=>cOpt(String(x),'<span class="mo-num">'+x+'</span>')),novelty:'m3'+n+obj[0]+col,
   hint:L2('Count the blocks under it, from one end to the other.','Con đếm các khối bên dưới, từ đầu này đến đầu kia.'),why:L2('Count the blocks under it: '+Array.from({length:n},(_,i)=>i+1).join(', ')+'. It is '+n+' blocks long.','Đếm các khối bên dưới: '+Array.from({length:n},(_,i)=>i+1).join(', ')+'. Nó dài '+n+' khối.')})}
 if(A===4){ // tally marks
  const n=ri(3,14),fives=Math.floor(n/5),rest=n%5,html='<span class="tally">'+'<span class="t5"><i></i><i></i><i></i><i></i><b></b></span>'.repeat(fives)+(rest?'<span class="t1">'+'<i></i>'.repeat(rest)+'</span>':'')+'</span>';
  const opts=sh([n,n+1,n-1]);const steps=[];for(let f=1;f<=fives;f++)steps.push(f*5);for(let r=1;r<=rest;r++)steps.push(fives*5+r);
  return Q({prompt:L2('How many tally marks?','Có bao nhiêu que đếm?'),html,answer:String(n),choices:opts.map(x=>cOpt(String(x),'<span class="mo-num">'+x+'</span>')),novelty:'m4'+n,
   hint:L2('A bundle with a line across is 5.','Một bó có gạch ngang là 5.'),why:fives?L2('Each bundle is 5. Count: '+steps.join(', ')+'. That makes '+n+'.','Mỗi bó là 5. Đếm: '+steps.join(', ')+'. Tất cả là '+n+'.'):L2('Count them: '+steps.join(', ')+'.','Con đếm: '+steps.join(', ')+'.')})}
 if(A===5){ // picture graph
  const fr=sh([['🍎','apples','táo'],['🍌','bananas','chuối'],['🍇','grapes','nho'],['🍓','strawberries','dâu']]).slice(0,3);let c=sh([1,2,3,4,5,6]).slice(0,3);
  const html='<span class="graph">'+fr.map((f,i)=>'<span class="g-row"><b>'+f[0]+'</b>'+'<i>●</i>'.repeat(c[i])+'</span>').join('')+'</span>';
  if(Lv===0){const most=rng()<.6,k=most?c.indexOf(Math.max(...c)):c.indexOf(Math.min(...c));
   return Q({prompt:most?L2('Which fruit did the children pick the most?','Các bạn hái loại quả nào nhiều nhất?'):L2('Which fruit did the children pick the least?','Các bạn hái loại quả nào ít nhất?'),html,answer:fr[k][0],choices:fr.map(f=>cEmo(f[0])),novelty:'m5'+fr.map(f=>f[0]).join('')+c.join('')+most,
    hint:L2(most?'Find the longest row.':'Find the shortest row.',most?'Con tìm hàng dài nhất.':'Con tìm hàng ngắn nhất.'),why:L2('The '+fr[k][1]+' row is the '+(most?'longest':'shortest')+'. It has '+c[k]+'.','Hàng '+fr[k][2]+' '+(most?'dài nhất':'ngắn nhất')+'. Có '+c[k]+'.')})}
  const [i,j]=c[0]===c[1]?[0,2]:[0,1],big=c[i]>c[j]?i:j,small=big===i?j:i,d=c[big]-c[small];if(!d)return moreQuestion(50,rng,scale);
  return Q({prompt:L2('How many more '+fr[big][1]+' than '+fr[small][1]+'?','Số '+fr[big][2]+' nhiều hơn số '+fr[small][2]+' bao nhiêu?'),html,answer:String(d),choices:sh([d,d+1,d>1?d-1:d+2]).map(x=>cOpt(String(x),'<span class="mo-num">'+x+'</span>')),novelty:'m5b'+fr.map(f=>f[0]).join('')+c.join(''),
   hint:L2('Count each row, then find the difference.','Con đếm từng hàng rồi tìm số chênh lệch.'),why:L2(c[big]+' '+fr[big][1]+' and '+c[small]+' '+fr[small][1]+'. '+c[big]+' take away '+c[small]+' is '+d+'.',c[big]+' '+fr[big][2]+' và '+c[small]+' '+fr[small][2]+'. '+c[big]+' trừ '+c[small]+' là '+d+'.')})}
 if(A===6){ // days of the week
  const d=ri(0,6),before=Lv>0&&rng()<.5,t=before?(d+6)%7:(d+1)%7,lang=state.lang==='vi'?'vi':'en';
  const strip='<span class="week">'+MO_DAYS[lang].map((x,i)=>'<i class="'+(i===d?'on':'')+(i===t?' q':'')+'">'+(i===t?'?':x.replace(/^Thứ /,'T.').slice(0,lang==='vi'?6:3))+'</i>').join('')+'</span>';
  const opts=sh([t,...sh([0,1,2,3,4,5,6].filter(x=>x!==t)).slice(0,2)]);
  return Q({prompt:before?L2('What day comes before '+MO_DAYS.en[d]+'?','Ngày nào đến trước '+MO_DAYS.vi[d]+'?'):L2('What day comes after '+MO_DAYS.en[d]+'?','Ngày nào đến sau '+MO_DAYS.vi[d]+'?'),html:strip,answer:'d'+t,choices:opts.map(x=>cOpt('d'+x,'<span class="mo-day">'+T(MO_DAYS.en[x],MO_DAYS.vi[x])+'</span>')),novelty:'m6'+d+before,
   hint:L2('Say the days in order: Monday, Tuesday, Wednesday…','Con đọc các ngày theo thứ tự: Thứ Hai, Thứ Ba, Thứ Tư…'),why:L2(before?MO_DAYS.en[t]+' comes just before '+MO_DAYS.en[d]+'.':MO_DAYS.en[t]+' comes just after '+MO_DAYS.en[d]+'.',before?MO_DAYS.vi[t]+' đến ngay trước '+MO_DAYS.vi[d]+'.':MO_DAYS.vi[t]+' đến ngay sau '+MO_DAYS.vi[d]+'.')})}
 if(A===7){ // coins
  const target=ri(4,10),coinHTML=v=>'<span class="coin">'+v+'</span>';
  const make=sum=>{const out=[];let left=sum;while(left>0){const v=[5,2,1].filter(x=>x<=left)[Math.floor(rng()*[5,2,1].filter(x=>x<=left).length)];out.push(v);left-=v}return out};
  const good=make(target),b1=make(target+ri(1,2)),b2=make(Math.max(1,target-ri(1,2)));if(b2.reduce((a,b)=>a+b,0)===target)b2.push(1);
  const opts=sh([['g',good],['a',b1],['b',b2]]);
  return Q({prompt:L2('Which purse makes '+target+'?','Ví nào cộng lại được '+target+'?'),html:'<span class="code-big">👛 '+target+'</span>',answer:'g',choices:opts.map(([id,c])=>cOpt(id,'<span class="coins">'+c.map(coinHTML).join('')+'</span>')),novelty:'m7'+good.join('')+b1.join('')+b2.join(''),
   hint:L2('Add the numbers on the coins.','Con cộng các số trên đồng xu.'),why:L2(good.join(' + ')+' = '+target+'.',good.join(' + ')+' = '+target+'.')})}
 if(A===8){ // halves and quarters
  const col=pick(['#e0565b','#3d7fd6','#3f9d5a','#e9a23b']),box=(cols,rows,shaded,unequal)=>'<span class="frac" style="grid-template-columns:'+(unequal?'1fr 2.2fr':'repeat('+cols+',1fr)')+';grid-template-rows:repeat('+rows+',1fr)">'+Array.from({length:cols*rows},(_,i)=>'<i style="'+(shaded.includes(i)?'background:'+col:'')+'"></i>').join('')+'</span>';
  if(Lv===0){const opts=sh([['h',box(2,1,[0])],['u',box(2,1,[0],true)],['t',box(3,1,[0])]]);
   return Q({prompt:L2('Which one is cut in half: 2 equal parts?','Hình nào được chia đôi: 2 phần bằng nhau?'),html:'<span class="code-big">✂️</span>',answer:'h',choices:opts.map(([id,h])=>cOpt(id,h)),novelty:'m8a'+col,
    hint:L2('Halves are 2 parts of the same size.','Một nửa là 2 phần to bằng nhau.'),why:L2('Half means 2 equal parts. Both parts are the same size.','Một nửa nghĩa là 2 phần bằng nhau. Hai phần to như nhau.')})}
  const opts=sh([['q',box(2,2,[ri(0,3)])],['h',box(2,2,[0,1])],['x',box(2,1,[0])]]);
  return Q({prompt:L2('Which one has one quarter colored?','Hình nào được tô một phần tư?'),html:'<span class="code-big">🍕</span>',answer:'q',choices:opts.map(([id,h])=>cOpt(id,h)),novelty:'m8b'+col+opts.map(o=>o[0]).join(''),
   hint:L2('A quarter is 1 of 4 equal parts.','Một phần tư là 1 trong 4 phần bằng nhau.'),why:L2('This one has 4 equal parts and 1 is colored. That is one quarter.','Hình này có 4 phần bằng nhau và 1 phần được tô. Đó là một phần tư.')})}
 // ---------------- ENGLISH ----------------
 if(A===11){ // opposites
  const P=[['🐘','big','🐭','small'],['🔥','hot','🧊','cold'],['😀','happy','😢','sad'],['🐆','fast','🐢','slow'],['🌞','day','🌙','night'],['⬆️','up','⬇️','down'],['📖','open','📕','closed']],p=pick(P),flip=rng()<.5,[e1,w1,e2,w2]=flip?[p[2],p[3],p[0],p[1]]:p;
  if(Lv===0)return Q({prompt:L2('Which one is '+w1+'?','Hình nào là '+w1+'?'),english:w1,html:'<span class="code-big">🔊</span>',answer:e1,choices:sh([e1,e2]).map(x=>cEmo(x)),novelty:'e11'+w1,
   hint:L2('Listen: '+w1+'.','Con nghe nhé: '+w1+'.'),why:L2(cap(w1)+' and '+w2+' are opposites. This one is '+w1+'.',cap(w1)+' và '+w2+' là hai từ trái nghĩa. Hình này là '+w1+'.')});
  const others=sh(P.filter(x=>x!==p)).slice(0,2).map(x=>pick([x[0],x[2]]));
  return Q({prompt:L2('What is the opposite of '+w1+'?','Từ trái nghĩa với '+w1+' là gì?'),english:w1,html:'<span class="code-big">'+e1+'</span>',answer:e2,choices:sh([e2,...others]).map(x=>cEmo(x)),novelty:'e11b'+w1,
   hint:L2('Opposites are as different as can be.','Từ trái nghĩa là khác nhau hoàn toàn.'),why:L2('The opposite of '+w1+' is '+w2+'.','Trái nghĩa với '+w1+' là '+w2+'.')})}
 if(A===12){ // action words
  const V=[['🏃','run'],['🏊','swim'],['😴','sleep'],['🚴','ride'],['💃','dance'],['📖','read'],['🧗','climb'],['🍳','cook']],n=Lv===0?3:4,set=sh(V).slice(0,n),t=set[0];
  return Q({prompt:L2('Who can '+t[1]+'? Find: '+t[1]+'.','Tìm hình: '+t[1]+'.'),english:t[1],html:'<span class="code-big">🔊</span>',answer:t[0],choices:sh(set).map(x=>cEmo(x[0])),novelty:'e12'+t[1]+n,
   hint:L2('Listen to the action word: '+t[1]+'.','Con nghe từ chỉ hành động: '+t[1]+'.'),why:L2(cap(t[1])+' is an action word. This picture shows '+t[1]+'.',cap(t[1])+' là từ chỉ hành động. Hình này là '+t[1]+'.')})}
 if(A===13){ // vocabulary sets
  const SETS=[[['🍞','bread'],['🥛','milk'],['🧀','cheese'],['🍚','rice'],['🥚','egg'],['🍪','cookie']],[['👕','shirt'],['👖','pants'],['🧦','socks'],['👗','dress'],['🧢','cap'],['👟','shoes']],[['🛏️','bed'],['🪑','chair'],['🚪','door'],['🛁','bath'],['🪟','window'],['💡','lamp']]];
  const set=Lv===0?SETS[0]:pick(SETS.slice(1)),opts=sh(set).slice(0,3),t=opts[0];
  return Q({prompt:L2('Listen and find: '+t[1]+'.','Nghe và tìm: '+t[1]+'.'),english:t[1],html:'<span class="code-big">🔊</span>',answer:t[0],choices:sh(opts).map(x=>cEmo(x[0])),novelty:'e13'+t[1],
   hint:L2('Say each word: '+opts.map(o=>o[1]).join(', ')+'.','Con nói từng từ: '+opts.map(o=>o[1]).join(', ')+'.'),why:L2('This is '+t[1]+'.','Đây là '+t[1]+'.')})}
 if(A===14){ // prepositions
  const W=Lv===0?['in','on','under']:['in','on','under','next to'],w=pick(W),vi={in:'ở trong',on:'ở trên',under:'ở dưới','next to':'ở bên cạnh'};
  const pic=x=>'<span class="prep prep-'+x.replace(' ','-')+'"><span class="p-box">📦</span><span class="p-cat">🐱</span></span>';
  const opts=sh([w,...sh(W.filter(x=>x!==w)).slice(0,2)]);
  return Q({prompt:L2('Find: the cat is '+w+' the box.','Tìm hình: con mèo '+w+' cái hộp.'),english:w,html:'<span class="code-big">🔊</span>',answer:w,choices:opts.map(x=>cOpt(x,pic(x))),novelty:'e14'+w+opts.join(''),
   hint:L2('Listen to the little word: '+w+'.','Con nghe từ nhỏ: '+w+'.'),why:L2(cap(w)+' the box: the cat is '+({in:'inside it',on:'on top of it',under:'below it','next to':'beside it'})[w]+'.',cap(w)+' nghĩa là '+vi[w]+'. Con mèo '+vi[w]+' cái hộp.')})}
 if(A===15){ // ending sounds
  const words=extVocab.cvc,t=pick(words),end=t[1].slice(-1),others=sh(words.filter(w=>w[1].slice(-1)!==end)).slice(0,Lv===0?1:2),opts=sh([t,...others]);
  return Q({prompt:L2('Which word ends with '+end.toUpperCase()+'?','Từ nào kết thúc bằng chữ '+end.toUpperCase()+'?'),html:'<span class="code-big">🔚 '+end+'</span>',answer:t[0],choices:opts.map(w=>cEmo(w[0],w[1])),say:opts.map(w=>({lang:'en',text:w[1]})),novelty:'e15'+t[1]+others.map(o=>o[1]).join(''),
   hint:L2('Say each word slowly. Listen to the last sound.','Con nói chậm từng từ. Nghe âm cuối cùng.'),why:L2(cap(t[1])+' ends with '+end.toUpperCase()+': '+t[1].split('').join('-')+'.',cap(t[1])+' kết thúc bằng chữ '+end.toUpperCase()+': '+t[1].split('').join('-')+'.')})}
 if(A===16){ // one or many
  const N=[['🐱','cat'],['🐶','dog'],['🐟','fish'],['🍎','apple'],['🚗','car'],['⭐','star']],t=pick(N),plural=rng()<.5,word=t[1]==='fish'?(plural?'fish':'fish'):(plural?t[1]+'s':t[1]);
  if(t[1]==='fish')return moreQuestion(160,rng,scale);
  return Q({prompt:L2('Find: '+word+'.','Tìm hình: '+word+'.'),english:word,html:'<span class="code-big">🔊</span>',answer:plural?'many':'one',choices:sh([cOpt('one','<span class="code-prog">'+t[0]+'</span>'),cOpt('many','<span class="code-prog">'+t[0]+t[0]+t[0]+'</span>')]),novelty:'e16'+word,
   hint:L2('Listen for the S at the end. S means more than one.','Con nghe âm S ở cuối. S nghĩa là nhiều hơn một.'),why:plural?L2(cap(word)+' has an S at the end, so it means more than one.',cap(word)+' có chữ S ở cuối, nên nghĩa là nhiều hơn một.'):L2(cap(word)+' has no S, so it means just one.',cap(word)+' không có chữ S, nên chỉ là một.')})}
 if(A===17){ // missing middle vowel
  const t=pick(extVocab.cvc),v=t[1][1],opts=sh([v,...sh('aeiou'.split('').filter(x=>x!==v)).slice(0,2)]);
  return Q({prompt:L2('Which sound is missing in the middle?','Âm nào bị thiếu ở giữa?'),english:t[1],html:'<span class="code-big">'+t[0]+'</span><span class="mo-word">'+t[1][0]+' _ '+t[1][2]+'</span>',answer:v,choices:opts.map(x=>cOpt(x,'<span class="mo-letter">'+x+'</span>')),say:[{lang:'en',text:t[1]}],novelty:'e17'+t[1],
   hint:L2('Say the word slowly: '+t[1]+'.','Con nói chậm từ: '+t[1]+'.'),why:L2(t[1].split('').join('-')+', '+t[1]+'. The middle sound is '+v+'.',t[1].split('').join('-')+', '+t[1]+'. Âm ở giữa là '+v+'.')})}
 if(A===18){ // read a sentence
  const S=[['🐶','dog'],['🐱','cat'],['🐻','bear'],['🐰','rabbit']],V=[['💤','is sleeping'],['🏃','is running'],['🍽️','is eating'],['🛁','is in the bath']],a=pick(S),v=pick(V),sent='The '+a[1]+' '+v[1]+'.';
  const pic=(x,y)=>'<span class="code-prog">'+x[0]+y[0]+'</span>',o1=[pick(S.filter(x=>x!==a)),v],o2=[a,pick(V.filter(x=>x!==v))];
  return Q({prompt:L2('Read it and find the picture.','Con đọc câu rồi tìm hình nhé.'),html:'<span class="mo-sentence">'+sent+'</span>',answer:'g',choices:sh([cOpt('g',pic(a,v)),cOpt('a',pic(...o1)),cOpt('b',pic(...o2))]),say:[{lang:'en',text:sent}],novelty:'e18'+sent+o1[0][1]+o2[1][1],
   hint:L2('Who is it? What is it doing?','Đó là ai? Bạn ấy đang làm gì?'),why:L2('The sentence says: '+sent+' So we need the '+a[1]+' and the right action.','Câu nói: '+sent+' Vậy mình cần đúng con vật và đúng hành động.')})}
 // ---------------- LOGIC ----------------
 if(A===21){ // shadow match
  const pool=['🐘','🦒','🐇','🦕','🐈','🐓','🦋','🐌','🚲','✈️','🎸','☂️','🍐','🪑'],n=Lv===0?2:4,set=sh(pool).slice(0,n),t=set[0];
  return Q({prompt:L2('Which picture matches the shadow?','Hình nào khớp với cái bóng?'),html:'<span class="code-big shadow">'+t+'</span>',answer:t,choices:sh(set).map(x=>cEmo(x)),novelty:'l21'+set.join(''),
   hint:L2('Look at the outline: the edges and the bumps.','Con nhìn đường viền: các cạnh và chỗ lồi lõm.'),why:L2('The shadow has exactly the same shape as this picture.','Cái bóng có hình dạng giống hệt hình này.')})}
 if(A===22){ // what is missing
  const pool=['🍎','🧸','⚽','🌸','🚗','🎈','🐟','⭐','🍌','🧦'],n=Lv===0?3:5,set=sh(pool).slice(0,n),miss=set[ri(0,n-1)],second=sh(set.filter(x=>x!==miss));
  const opts=sh([miss,...sh(second).slice(0,2)]);
  return Q({prompt:L2('Which picture is missing from the second row?','Hình nào bị thiếu ở hàng thứ hai?'),html:'<span class="rule-card">1️⃣ '+set.join(' ')+'<br>2️⃣ '+second.join(' ')+'</span>',answer:miss,choices:opts.map(x=>cEmo(x)),novelty:'l22'+set.join('')+miss,
   hint:L2('Check each picture in the first row. Is it in the second row?','Con kiểm tra từng hình ở hàng một. Hình đó có ở hàng hai không?'),why:L2('All the others are in both rows. This one is only in the first row.','Các hình khác đều có ở cả hai hàng. Hình này chỉ có ở hàng một.')})}
 if(A===23){ // order by size
  const e=pick(['🐻','🌳','⭐','🍎','🐟','🏠']),n=Lv<2?3:4,sizes=[1.2,1.9,2.7,3.5].slice(0,n),asc=Lv>=1&&rng()<.5;
  const seq=o=>'<span class="sizes">'+o.map(i=>'<span style="font-size:'+sizes[i]+'rem">'+e+'</span>').join('')+'</span>',good=asc?sizes.map((_,i)=>i):sizes.map((_,i)=>n-1-i);
  const perms=a=>a.length<2?[a]:a.flatMap((x,i)=>perms([...a.slice(0,i),...a.slice(i+1)]).map(p=>[x,...p])),bad=sh(perms(good).filter(p=>p.join('')!==good.join(''))).slice(0,2);
  return Q({prompt:Lv===0?L2('Which row goes from big to small?','Hàng nào xếp từ to đến nhỏ?'):asc?L2('Which row goes from small to big?','Hàng nào xếp từ nhỏ đến to?'):L2('Which row goes from big to small?','Hàng nào xếp từ to đến nhỏ?'),html:'<span class="code-big">📏</span>',answer:'o'+good.join(''),choices:sh([good,...bad]).map(o=>cOpt('o'+o.join(''),seq(o))),novelty:'l23'+e+n+asc+bad.map(b=>b.join('')).join(),
   hint:L2('Find the '+(asc?'smallest':'biggest')+' one first. Is it at the start?','Con tìm hình '+(asc?'nhỏ nhất':'to nhất')+' trước. Nó có đứng đầu không?'),why:asc?L2('Small, bigger, biggest: each one is bigger than the one before.','Nhỏ, to hơn, to nhất: mỗi hình to hơn hình trước.'):L2('Big, smaller, smallest: each one is smaller than the one before.','To, nhỏ hơn, nhỏ nhất: mỗi hình nhỏ hơn hình trước.')})}
 if(A===24){ // cause and effect
  const C=[['🧊','☀️','💧','The sun is hot, so the ice melts into water.','Mặt trời nóng nên đá tan thành nước.'],['🥚','🔥','🍳','Heat cooks the egg.','Lửa làm chín quả trứng.'],['🎈','📌','💥','A pin pops the balloon.','Cây ghim làm bóng bay nổ.'],['☁️','🌧️','☔','Rain is coming, so we use an umbrella.','Trời sắp mưa nên mình dùng ô.'],['🌱','💧','🌷','Water helps the plant grow.','Nước giúp cây lớn lên.'],['🍦','🌞','🫠','The sun melts the ice cream.','Mặt trời làm kem tan chảy.']],c=pick(C),others=sh(C.filter(x=>x!==c)).slice(0,2).map(x=>x[2]);
  return Q({prompt:L2('What happens next?','Điều gì xảy ra tiếp theo?'),html:'<span class="code-prog">'+c[0]+' + '+c[1]+' → ❓</span>',answer:c[2],choices:sh([c[2],...others]).map(x=>cEmo(x)),novelty:'l24'+c[2],
   hint:L2('Think: what does the second picture do to the first?','Con nghĩ xem: hình thứ hai làm gì với hình thứ nhất?'),why:L2(c[3],c[4])})}
 if(A===25){ // spot the difference
  const pool=['🍎','🍌','🍇','🌸','⭐','🐟','🚗','🎈','🐞','🍄'],n=Lv===0?4:9,cols=Lv===0?2:3,a=Array.from({length:n},()=>pick(pool)),k=ri(0,n-1),nw=pick(pool.filter(x=>x!==a[k])),b=[...a];b[k]=nw;
  const g=arr=>'<span class="code-grid" style="--c:'+cols+'">'+arr.map(x=>'<i>'+x+'</i>').join('')+'</span>';
  const others=sh([...new Set(b.filter((x,i)=>i!==k&&x!==nw))]).slice(0,2);if(others.length<2)return moreQuestion(param,rng,scale);
  return Q({prompt:L2('One picture changed in the second box. Which new picture is it?','Một hình ở hộp thứ hai đã thay đổi. Đó là hình mới nào?'),html:'<span class="diff-pair">'+g(a)+g(b)+'</span>',answer:nw,choices:sh([nw,...others]).map(x=>cEmo(x)),novelty:'l25'+a.join('')+k+nw,
   hint:L2('Compare the squares one by one, in the same place.','Con so từng ô ở cùng một vị trí.'),why:L2('In that square, the picture changed. Everything else is the same.','Ở ô đó, hình đã thay đổi. Mọi thứ khác đều giống nhau.')})}
 if(A===26){ // analogies
  const AN=[['🐦','🪺','🐝','🍯','Each animal and its home.','Mỗi con vật và ngôi nhà của nó.'],['✋','🧤','🦶','🧦','Each body part and what it wears.','Mỗi bộ phận cơ thể và thứ nó mặc.'],['🌞','☀️','🌙','⭐','Day sky and night sky.','Bầu trời ban ngày và ban đêm.'],['🐄','🥛','🐔','🥚','Each animal and the food it gives us.','Mỗi con vật và thức ăn nó cho mình.'],['🌧️','☂️','☀️','🕶️','Each weather and what we use.','Mỗi kiểu thời tiết và thứ mình dùng.'],['🐟','🌊','🐦','☁️','Where each animal moves around.','Nơi mỗi con vật di chuyển.'],['✏️','📝','🖌️','🎨','Each tool and what it makes.','Mỗi dụng cụ và thứ nó tạo ra.']],a=pick(AN),others=sh(AN.filter(x=>x!==a)).slice(0,2).map(x=>x[3]);
  return Q({prompt:L2('These go together. Which picture finishes the pair?','Các hình này đi cùng nhau. Hình nào hoàn thành cặp?'),html:'<span class="rule-card">'+a[0]+' → '+a[1]+'<br>'+a[2]+' → ❓</span>',answer:a[3],choices:sh([a[3],...others]).map(x=>cEmo(x)),novelty:'l26'+a[0],
   hint:L2('How do the first two go together? Do the same for the next one.','Hai hình đầu đi cùng nhau thế nào? Làm giống vậy với hình tiếp theo.'),why:L2(a[4],a[5])})}
 if(A===27){ // picture sudoku 3×3
  const sym=sh(['🍎','🍌','🍇']),shift=sh([0,1,2]),grid=[];for(let r=0;r<3;r++)for(let c=0;c<3;c++)grid.push(sym[(c+shift[r])%3]);
  const k=ri(0,8),blank=new Set([k]);if(rng()<.5)blank.add(ri(0,8));const show=grid.map((x,i)=>i===k?'?':blank.has(i)?'':x);
  return Q({prompt:L2('Each row and each column has one of each fruit. What goes in the question square?','Mỗi hàng và mỗi cột có mỗi loại quả một lần. Ô dấu hỏi là quả gì?'),html:'<span class="code-grid" style="--c:3">'+show.map(x=>'<i class="'+(x==='?'?'goal':'')+'">'+x+'</i>').join('')+'</span>',answer:grid[k],choices:sym.map(x=>cEmo(x)),novelty:'l27'+grid.join('')+[...blank].join(''),
   hint:L2('Which fruit is not in that row yet?','Quả nào chưa có trong hàng đó?'),why:L2('That row and column already have the other two fruits, so this one is missing.','Hàng và cột đó đã có hai loại quả kia, nên còn thiếu quả này.')})}
 // ---------------- COLORS ----------------
 if(A===31){ // light and dark
  const hue=pick([[0,70],[210,65],[130,45],[280,50],[30,80]]),n=3,ls=[85,62,38],cols=ls.map(l=>'hsl('+hue[0]+','+hue[1]+'%,'+l+'%)');
  if(Lv===0){const light=rng()<.5,k=light?0:2,opts=sh([0,1,2]);
   return Q({prompt:light?L2('Which color is the lightest?','Màu nào sáng nhất?'):L2('Which color is the darkest?','Màu nào tối nhất?'),html:'<span class="code-big">'+(light?'☀️':'🌙')+'</span>',answer:'c'+k,choices:opts.map(i=>cOpt('c'+i,moSw(cols[i],'big'))),novelty:'c31'+hue[0]+light,
    hint:L2(light?'Light colors look close to white.':'Dark colors look close to black.',light?'Màu sáng gần với màu trắng.':'Màu tối gần với màu đen.'),why:L2(light?'This one is closest to white, so it is the lightest.':'This one is closest to black, so it is the darkest.',light?'Màu này gần màu trắng nhất, nên sáng nhất.':'Màu này gần màu đen nhất, nên tối nhất.')})}
  const good=[0,1,2],bads=[[1,0,2],[2,0,1],[0,2,1]],opts=sh([good,...sh(bads).slice(0,2)]);
  return Q({prompt:L2('Which row goes from light to dark?','Hàng nào xếp từ sáng đến tối?'),html:'<span class="code-big">🎨</span>',answer:'o012',choices:opts.map(o=>cOpt('o'+o.join(''),'<span class="sw-row">'+o.map(i=>moSw(cols[i])).join('')+'</span>')),novelty:'c31b'+hue[0]+opts.map(o=>o.join('')).join(),
   hint:L2('Find the lightest color first.','Con tìm màu sáng nhất trước.'),why:L2('Light, darker, darkest: each one gets a bit darker.','Sáng, tối hơn, tối nhất: mỗi màu tối hơn một chút.')})}
 if(A===32){ // rainbow order
  const k=ri(1,5),shown=MO_RAINBOW.slice(0,k),t=MO_RAINBOW[k],opts=sh([t,...sh(MO_RAINBOW.filter(x=>x!==t)).slice(0,2)]);
  return Q({prompt:L2('Which color comes next in the rainbow?','Màu nào tiếp theo trong cầu vồng?'),html:'<span class="sw-row">'+shown.map(c=>moSw(c[0])).join('')+'<span class="mo-swatch q">?</span></span>',answer:t[1],choices:opts.map(c=>cOpt(c[1],moSw(c[0],'big'),T(cap(c[1]),cap(c[2])))),novelty:'c32'+k,
   hint:L2('Rainbow order: red, orange, yellow, green, blue, purple.','Thứ tự cầu vồng: đỏ, cam, vàng, xanh lá, xanh dương, tím.'),why:L2('In the rainbow, '+t[1]+' comes after '+MO_RAINBOW[k-1][1]+'.','Trong cầu vồng, màu '+t[2]+' đứng sau màu '+MO_RAINBOW[k-1][2]+'.')})}
 if(A===33){ // corners
  const S=[['circle',0,'○'],['square',4,'□'],['triangle',3,'△']],ask=Lv===0?0:pick([0,3,4]),shape=x=>'<span class="mo-shape '+x+'"></span>',t=S.find(x=>x[1]===ask);
  return Q({prompt:ask===0?L2('Which shape has no corners?','Hình nào không có góc?'):L2('Which shape has '+ask+' corners?','Hình nào có '+ask+' góc?'),html:'<span class="code-big">📐</span>',answer:t[0],choices:sh(S).map(x=>cOpt(x[0],shape(x[0]))),novelty:'c33'+ask+rng(),
   hint:L2('A corner is a pointy part where two sides meet.','Góc là chỗ nhọn, nơi hai cạnh gặp nhau.'),why:ask===0?L2('A circle is round all the way. It has no corners.','Hình tròn tròn đều. Nó không có góc nào.'):L2('Count the pointy corners: this shape has '+ask+'.','Con đếm các góc nhọn: hình này có '+ask+' góc.')})}
 if(A===34){ // colors of real things
  const R=[['🌿','grass','cỏ','#43a356','green','xanh lá'],['🌤️','the sky','bầu trời','#5ca8e6','blue','xanh dương'],['🍓','a strawberry','quả dâu','#e0484d','red','đỏ'],['🥕','a carrot','củ cà rốt','#f08a2c','orange','cam'],['🍌','a banana','quả chuối','#f2c531','yellow','vàng'],['🍆','an eggplant','quả cà tím','#8b5bd1','purple','tím']],t=pick(R),opts=sh([t,...sh(R.filter(x=>x!==t)).slice(0,2)]);
  return Q({prompt:L2('What color is '+t[1]+'?',cap(t[2])+' màu gì?'),html:'<span class="code-big">'+t[0]+'</span>',answer:t[4],choices:opts.map(c=>cOpt(c[4],moSw(c[3],'big'),T(cap(c[4]),cap(c[5])))),novelty:'c34'+t[4],
   hint:L2('Think about what it looks like outside or at home.','Con nghĩ xem ngoài đời nó trông thế nào.'),why:L2(cap(t[1])+' is '+t[4]+'.',cap(t[2])+' màu '+t[5]+'.')})}
 if(A===35){ // symmetry: pick the mirror half
  const rows=Lv===0?2:3,col=pick(['#e0565b','#3d7fd6','#3f9d5a','#8b5bd1']),left=Array.from({length:rows},()=>[rng()<.5,rng()<.5]);if(left.flat().every(x=>!x))left[0][1]=true;
  const mirror=left.map(r=>[r[1],r[0]]),flipCell=m=>{const c=m.map(r=>[...r]);const i=ri(0,rows-1),j=ri(0,1);c[i][j]=!c[i][j];return c};
  const half=m=>'<span class="pix-grid" style="grid-template-columns:repeat(2,26px)">'+m.flat().map(x=>'<i style="'+(x?'background:'+col:'')+'"></i>').join('')+'</span>',key=m=>m.flat().map(Number).join('');
  const b1=flipCell(mirror);let b2=left.map(r=>[...r]);if(key(b2)===key(mirror)||key(b2)===key(b1))b2=flipCell(b1);if(key(b2)===key(mirror)||key(b2)===key(b1))return moreQuestion(param,rng,scale);
  return Q({prompt:L2('Finish the butterfly. Which side is the mirror of the first side?','Hoàn thành con bướm. Bên nào là hình soi gương của bên đầu?'),html:'<span class="sym">'+half(left)+'<i class="sym-line"></i><span class="pix-grid q" style="grid-template-columns:repeat(2,26px)">'+'<i></i>'.repeat(rows*2)+'</span></span>',answer:key(mirror),choices:sh([mirror,b1,b2]).map(m=>cOpt(key(m),half(m))),novelty:'c35'+key(left),
   hint:L2('A mirror flips it: the square next to the line stays next to the line.','Gương làm hình đảo lại: ô cạnh đường giữa vẫn ở cạnh đường giữa.'),why:L2('Each colored square has a partner the same distance from the middle line.','Mỗi ô màu có một ô bạn, cách đường giữa một khoảng như nhau.')})}
 if(A===36){ // warm and cool
  const warm=[MO_RAINBOW[0],MO_RAINBOW[1],MO_RAINBOW[2]],cool=[MO_RAINBOW[3],MO_RAINBOW[4],MO_RAINBOW[5]],askWarm=rng()<.5,t=pick(askWarm?warm:cool),others=sh(askWarm?cool:warm).slice(0,2);
  return Q({prompt:askWarm?L2('Which one is a warm color, like fire and sun?','Màu nào là màu nóng, giống lửa và mặt trời?'):L2('Which one is a cool color, like water and leaves?','Màu nào là màu lạnh, giống nước và lá cây?'),html:'<span class="code-big">'+(askWarm?'🔥':'💧')+'</span>',answer:t[1],choices:sh([t,...others]).map(c=>cOpt(c[1],moSw(c[0],'big'),T(cap(c[1]),cap(c[2])))),novelty:'c36'+t[1],
   hint:L2('Warm colors: red, orange, yellow. Cool colors: green, blue, purple.','Màu nóng: đỏ, cam, vàng. Màu lạnh: xanh lá, xanh dương, tím.'),why:L2(cap(t[1])+' is a '+(askWarm?'warm':'cool')+' color.','Màu '+t[2]+' là màu '+(askWarm?'nóng':'lạnh')+'.')})}
 if(A===37){ // shape riddles
  const R=[['triangle','I have 3 sides and 3 corners. What am I?','Tớ có 3 cạnh và 3 góc. Tớ là hình gì?','A triangle has 3 sides and 3 corners.','Hình tam giác có 3 cạnh và 3 góc.'],['square','I have 4 equal sides. What am I?','Tớ có 4 cạnh bằng nhau. Tớ là hình gì?','A square has 4 equal sides.','Hình vuông có 4 cạnh bằng nhau.'],['circle','I am round and I can roll. What am I?','Tớ tròn và lăn được. Tớ là hình gì?','A circle is round, so it can roll.','Hình tròn thì tròn, nên lăn được.'],['rect','I have 4 sides: 2 long and 2 short. What am I?','Tớ có 4 cạnh: 2 dài và 2 ngắn. Tớ là hình gì?','A rectangle has 2 long sides and 2 short sides.','Hình chữ nhật có 2 cạnh dài và 2 cạnh ngắn.']],t=pick(R);
  return Q({prompt:L2(t[1],t[2]),html:'<span class="code-big">❓</span>',answer:t[0],choices:sh([t,...sh(R.filter(x=>x!==t)).slice(0,2)]).map(x=>cOpt(x[0],'<span class="mo-shape '+x[0]+'"></span>')),novelty:'c37'+t[0],
   hint:L2('Count the sides and corners of each shape.','Con đếm cạnh và góc của từng hình.'),why:L2(t[3],t[4])})}
 // ---------------- PRACTICAL LIFE ----------------
 const lifeQ=(items,ask,hint,id)=>{const [t,...rest]=items;const opts=sh([t,...rest]);return Q({prompt:ask.p,html:ask.html,answer:t[0],choices:opts.map(x=>cEmo(x[0],x[1]?T(x[1],x[2]):'')),novelty:id,hint,why:ask.why})};
 if(A===41){const H=[['🐦','bird','chim','🪺','nest','tổ'],['🐝','bee','ong','🍯','hive','tổ ong'],['🐟','fish','cá','🌊','water','nước'],['🕷️','spider','nhện','🕸️','web','mạng nhện'],['🐶','dog','chó','🏠','kennel','chuồng chó'],['🐰','rabbit','thỏ','🕳️','burrow','hang']],t=pick(H),o=sh(H.filter(x=>x!==t)).slice(0,Lv===0?1:2);
  return lifeQ([[t[3],t[4],t[5]],...o.map(x=>[x[3],x[4],x[5]])],{p:L2('Where does the '+t[1]+' live?','Con '+t[2]+' sống ở đâu?'),html:'<span class="code-big">'+t[0]+'</span>',why:L2('The '+t[1]+' lives in a '+t[4]+'.','Con '+t[2]+' sống ở '+t[5]+'.')},L2('Think about where you see this animal.','Con nghĩ xem con thường thấy con vật này ở đâu.'),'f41'+t[0])}
 if(A===42){const H=[['🐔','hen','gà mái','🐥','chick','gà con'],['🦋','butterfly','bướm','🐛','caterpillar','sâu non'],['🐸','frog','ếch','🥚','eggs','trứng'],['🦆','duck','vịt','🐣','duckling','vịt con'],['🐄','cow','bò','🐮','calf','bê con']],t=pick(H),o=sh(H.filter(x=>x!==t)).slice(0,Lv===0?1:2);
  return lifeQ([[t[3],t[4],t[5]],...o.map(x=>[x[3],x[4],x[5]])],{p:L2('Which baby belongs to the '+t[1]+'?','Con nào là con của '+t[2]+'?'),html:'<span class="code-big">'+t[0]+'</span>',why:L2('A baby '+t[1]+' starts as a '+t[4]+'.','Con của '+t[2]+' lúc nhỏ là '+t[5]+'.')},L2('Babies grow up to look like their parents.','Con vật con lớn lên sẽ giống bố mẹ.'),'f42'+t[0])}
 if(A===43){const S=[['👀','eyes','mắt','see','nhìn','🌈','a rainbow','cầu vồng'],['👂','ears','tai','hear','nghe','🎵','music','tiếng nhạc'],['👃','nose','mũi','smell','ngửi','🌸','a flower','bông hoa'],['👅','tongue','lưỡi','taste','nếm','🍦','ice cream','kem'],['✋','hands','tay','touch','sờ','🧸','a soft teddy','gấu bông mềm']],t=pick(S),o=sh(S.filter(x=>x!==t)).slice(0,2);
  if(Lv===0)return lifeQ([[t[0],cap(t[1]),cap(t[2])],...o.map(x=>[x[0],cap(x[1]),cap(x[2])])],{p:L2('What do we use to '+t[3]+' '+t[6]+'?','Mình dùng gì để '+t[4]+' '+t[7]+'?'),html:'<span class="code-big">'+t[5]+'</span>',why:L2('We '+t[3]+' with our '+t[1]+'.','Mình '+t[4]+' bằng '+t[2]+'.')},L2('Which body part does that?','Bộ phận nào làm việc đó?'),'f43'+t[0]);
  return lifeQ([[t[5]],...o.map(x=>[x[5]])],{p:L2('What can we '+t[3]+' with our '+t[1]+'?','Mình có thể '+t[4]+' gì bằng '+t[2]+'?'),html:'<span class="code-big">'+t[0]+'</span>',why:L2('Our '+t[1]+' help us '+t[3]+'. We can '+t[3]+' '+t[6]+'.',cap(t[2])+' giúp mình '+t[4]+'. Mình có thể '+t[4]+' '+t[7]+'.')},L2('Think about what that body part does.','Con nghĩ xem bộ phận đó làm gì.'),'f43b'+t[0])}
 if(A===44){const K=[['Your friend falls down. What do you do?','Bạn con bị ngã. Con làm gì?',['🤝','Help them up','Đỡ bạn dậy'],['😂','Laugh','Cười bạn'],['🚶','Walk away','Bỏ đi']],['You have two cookies. Your friend has none.','Con có hai cái bánh. Bạn con không có cái nào.',['🍪','Share one','Chia cho bạn một cái'],['😋','Eat both','Ăn hết cả hai'],['🙈','Hide them','Giấu đi']],['You bump into someone by accident.','Con lỡ va vào một bạn.',['🙏','Say sorry','Xin lỗi'],['🏃','Run off','Chạy mất'],['😠','Get cross','Nổi cáu']],['Someone gives you a present.','Có người tặng quà cho con.',['💝','Say thank you','Nói cảm ơn'],['🤐','Say nothing','Không nói gì'],['😒','Frown','Nhăn mặt']],['A friend looks sad.','Một bạn trông buồn.',['🤗','Ask if they are OK','Hỏi bạn có ổn không'],['🙄','Ignore them','Lờ bạn đi'],['📢','Tease them','Trêu bạn']],['It is time to tidy up.','Đến giờ dọn dẹp rồi.',['🧺','Help tidy up','Giúp dọn dẹp'],['📺','Keep playing','Chơi tiếp'],['🛌','Hide in bed','Trốn lên giường']]],t=pick(K),opts=sh([t[2],...sh([t[3],t[4]]).slice(0,Lv===0?1:2)]);
  return Q({prompt:L2(t[0],t[1]),spoken:L2(t[0]+' '+opts.map(o=>o[1]).join('? ')+'?',t[1]+' '+opts.map(o=>o[2]).join('? ')+'?'),html:'<span class="code-big">💞</span>',answer:t[2][0],choices:opts.map(o=>cEmo(o[0],T(o[1],o[2]))),novelty:'f44'+t[0],
   hint:L2('Which choice would make everyone feel good?','Lựa chọn nào làm mọi người thấy vui?'),why:L2(t[2][1]+' is the kind thing to do.',t[2][2]+' là việc làm tử tế.')})}
 if(A===45){const P=[['🚒','firefighter','lính cứu hỏa','puts out fires','dập lửa'],['🚑','doctor','bác sĩ','helps sick people','chữa bệnh cho người ốm'],['🚓','police officer','cảnh sát','keeps us safe','giữ an toàn cho mọi người'],['📬','mail carrier','người đưa thư','brings letters','mang thư đến'],['🚜','farmer','bác nông dân','grows food','trồng thức ăn'],['🍞','baker','thợ làm bánh','bakes bread','nướng bánh mì']],t=pick(P),o=sh(P.filter(x=>x!==t)).slice(0,2);
  return lifeQ([[t[0],cap(t[1]),cap(t[2])],...o.map(x=>[x[0],cap(x[1]),cap(x[2])])],{p:L2('Who '+t[3]+'?','Ai '+t[4]+'?'),html:'<span class="code-big">🏘️</span>',why:L2('A '+t[1]+' '+t[3]+'.',cap(t[2])+' '+t[4]+'.')},L2('Think about each helper’s job.','Con nghĩ về công việc của từng người.'),'f45'+t[0])}
 if(A===46){const good=[['🥦','broccoli','bông cải'],['🍎','an apple','quả táo'],['🥕','a carrot','cà rốt'],['🍌','a banana','quả chuối'],['🥛','milk','sữa']],treat=[['🍭','a lollipop','kẹo mút'],['🍩','a doughnut','bánh rán'],['🍬','sweets','kẹo'],['🥤','fizzy drink','nước ngọt']],t=pick(good),o=sh(treat).slice(0,Lv===0?1:2);
  return lifeQ([[t[0]],...o.map(x=>[x[0]])],{p:L2('Which food helps you grow strong every day?','Món nào giúp con lớn khỏe mỗi ngày?'),html:'<span class="code-big">💪</span>',why:L2(cap(t[1])+' is healthy every day. Treats are just for sometimes.',cap(t[2])+' tốt cho sức khỏe mỗi ngày. Đồ ngọt chỉ thỉnh thoảng thôi.')},L2('Healthy food comes from plants, farms and the sea.','Đồ ăn lành mạnh đến từ cây cối, nông trại và biển.'),'f46'+t[0]+o.map(x=>x[0]).join(''))}
 if(A===47){const S=[['🌸','spring','mùa xuân','Flowers bloom','Hoa nở'],['🏖️','summer','mùa hè','It is hot and sunny','Trời nóng và nắng'],['🍂','autumn','mùa thu','Leaves fall','Lá rụng'],['⛄','winter','mùa đông','It is cold, maybe snowy','Trời lạnh, có khi có tuyết']],t=pick(S),o=sh(S.filter(x=>x!==t)).slice(0,2);
  return lifeQ([[t[0],cap(t[1]),cap(t[2])],...o.map(x=>[x[0],cap(x[1]),cap(x[2])])],{p:L2(t[3]+'. Which season is it?',t[4]+'. Đó là mùa nào?'),html:'<span class="code-big">🗓️</span>',why:L2(t[3]+' in '+t[1]+'.',t[4]+' vào '+t[2]+'.')},L2('Think about the weather and the trees.','Con nghĩ về thời tiết và cây cối.'),'f47'+t[0])}
 if(A===48){const N=[['💧','water','nước'],['☀️','sunlight','ánh nắng'],['🪴','soil','đất']],B=[['🍫','chocolate','sô-cô-la'],['📱','a phone','điện thoại'],['🧸','a teddy','gấu bông'],['🍕','pizza','pizza']],t=pick(N),o=sh(B).slice(0,2);
  return lifeQ([[t[0]],...o.map(x=>[x[0]])],{p:L2('What does a plant need to grow?','Cây cần gì để lớn lên?'),html:'<span class="code-big">🌱</span>',why:L2('Plants need water, sunlight and soil. '+cap(t[1])+' is one of them.','Cây cần nước, ánh nắng và đất. '+cap(t[2])+' là một trong số đó.')},L2('Think about what we give plants in a garden.','Con nghĩ xem mình chăm cây trong vườn bằng gì.'),'f48'+t[0]+o.map(x=>x[0]).join(''))}
 if(A===49){const I=[['🧴','the plastic bottle','chai nhựa','♻️'],['📰','the newspaper','tờ báo','♻️'],['🥫','the can','lon thiếc','♻️'],['🍌','the banana peel','vỏ chuối','🌱'],['🍎','the apple core','lõi táo','🌱'],['🥚','the eggshell','vỏ trứng','🌱']],t=pick(I),bins=[['♻️','Recycling','Tái chế'],['🌱','Compost','Phân hữu cơ'],['🗑️','Rubbish','Rác thường']],ans=bins.find(b=>b[0]===t[3]);
  return Q({prompt:L2('Where does '+t[1]+' go?',cap(t[2])+' bỏ vào thùng nào?'),html:'<span class="code-big">'+t[0]+'</span>',answer:ans[0],choices:bins.map(b=>cEmo(b[0],T(b[1],b[2]))),novelty:'f49'+t[0],
   hint:L2('Paper, plastic and cans can be made into new things. Food scraps feed the soil.','Giấy, nhựa và lon có thể làm thành đồ mới. Thức ăn thừa làm đất màu mỡ.'),why:t[3]==='♻️'?L2(cap(t[1])+' can be recycled into something new.',cap(t[2])+' có thể tái chế thành đồ mới.'):L2(cap(t[1])+' is food, so it goes in the compost to help the soil.',cap(t[2])+' là thức ăn, nên bỏ vào phân hữu cơ để nuôi đất.')})}
 // ---------------- WRITING (letter knowledge) ----------------
 if(A===51){ // b d p q / reversed numbers
  if(Lv===0||rng()<.6){const L='bdpq',t=L[ri(0,3)];
   return Q({prompt:L2('Find the letter '+t+'.','Tìm chữ '+t+'.'),html:'<span class="code-big">🔤 '+t+'</span>',answer:t,choices:sh(L.split('')).map(x=>cOpt(x,'<span class="mo-letter">'+x+'</span>')),say:[{lang:'en',text:t}],novelty:'w51'+t,
    hint:L2({b:'b: the line comes first, then the bump.',d:'d: the bump comes first, then the line.',p:'p: the line goes down, the bump is at the top.',q:'q: the bump comes first, the line goes down.'}[t],{b:'b: nét thẳng trước, rồi đến vòng tròn.',d:'d: vòng tròn trước, rồi đến nét thẳng.',p:'p: nét thẳng kéo xuống, vòng tròn ở trên.',q:'q: vòng tròn trước, nét thẳng kéo xuống.'}[t]),
    why:L2({b:'For b, the line comes first, then the round bump on the right.',d:'For d, the round bump comes first, then the tall line.',p:'For p, the line goes down below, and the bump is on the right.',q:'For q, the bump is on the left, and the line goes down below.'}[t],{b:'Chữ b: nét thẳng trước, vòng tròn ở bên phải.',d:'Chữ d: vòng tròn trước, rồi nét thẳng cao.',p:'Chữ p: nét thẳng kéo xuống dưới, vòng tròn ở bên phải.',q:'Chữ q: vòng tròn bên trái, nét thẳng kéo xuống dưới.'}[t])})}
  const d=pick(['2','3','4','5','7','9','S','E','J']);
  return Q({prompt:L2('Which one faces the right way?','Hình nào viết đúng chiều?'),html:'<span class="code-big">🪞</span>',answer:'ok',choices:sh([cOpt('ok','<span class="mo-letter">'+d+'</span>'),cOpt('flip','<span class="mo-letter flip">'+d+'</span>')]),novelty:'w51b'+d,
   hint:L2('Think how it looks in your books.','Con nghĩ xem nó trông thế nào trong sách.'),why:L2('The other one is flipped like in a mirror.','Hình kia bị lật ngược như trong gương.')})}
 if(A===52){ // missing first or last letter
  const t=pick(extVocab.cvc),first=rng()<.5,i=first?0:2,l=t[1][i],opts=sh([l,...sh('bcdfghmnpst'.split('').filter(x=>x!==l)).slice(0,2)]),shown=t[1].split('').map((c,j)=>j===i?'_':c).join(' ');
  return Q({prompt:first?L2('Which letter is missing at the start?','Chữ nào bị thiếu ở đầu?'):L2('Which letter is missing at the end?','Chữ nào bị thiếu ở cuối?'),english:t[1],html:'<span class="code-big">'+t[0]+'</span><span class="mo-word">'+shown+'</span>',answer:l,choices:opts.map(x=>cOpt(x,'<span class="mo-letter">'+x+'</span>')),say:[{lang:'en',text:t[1]}],novelty:'w52'+t[1]+i,
   hint:L2('Say the word slowly: '+t[1]+'.','Con nói chậm từ: '+t[1]+'.'),why:L2(t[1].split('').join('-')+'. The missing letter is '+l+'.',t[1].split('').join('-')+'. Chữ bị thiếu là '+l+'.')})}
 if(A===53){ // tall, short and tail letters
  const tall='bdfhklt',short='aceimnorsuvwxz',tail='gjpqy',kind=Lv===0?pick(['tall','short']):pick(['tall','short','tail']),pool={tall,short,tail}[kind],t=pool[ri(0,pool.length-1)];
  const others=[...(kind==='tall'?short:tall)].filter(x=>x!==t),opts=sh([t,...sh(others).slice(0,2)]);
  return Q({prompt:L2({tall:'Which letter is tall?',short:'Which letter is short?',tail:'Which letter has a tail below the line?'}[kind],{tall:'Chữ nào là chữ cao?',short:'Chữ nào là chữ thấp?',tail:'Chữ nào có đuôi xuống dưới dòng kẻ?'}[kind]),html:'<span class="code-big">📏</span>',answer:t,choices:opts.map(x=>cOpt(x,'<span class="mo-letter lined">'+x+'</span>')),novelty:'w53'+kind+t,
   hint:L2('Look at the lines: tall letters reach the top line.','Con nhìn dòng kẻ: chữ cao chạm tới dòng trên cùng.'),why:L2({tall:'This letter reaches up to the top line, so it is tall.',short:'This letter stays in the middle, so it is short.',tail:'This letter has a tail that goes below the line.'}[kind],{tall:'Chữ này cao tới dòng trên cùng, nên là chữ cao.',short:'Chữ này nằm ở giữa, nên là chữ thấp.',tail:'Chữ này có đuôi kéo xuống dưới dòng kẻ.'}[kind])})}
 if(A===54){ // line types
  const L=[['straight','thẳng','<svg viewBox="0 0 100 40" aria-hidden="true" focusable="false"><path d="M8 20 H92"/></svg>'],['curvy','cong','<svg viewBox="0 0 100 40" aria-hidden="true" focusable="false"><path d="M6 20 C 22 0, 38 40, 54 20 S 86 0, 94 20"/></svg>'],['zigzag','gấp khúc','<svg viewBox="0 0 100 40" aria-hidden="true" focusable="false"><path d="M6 32 L22 8 L38 32 L54 8 L70 32 L86 8"/></svg>'],['round','tròn','<svg viewBox="0 0 100 40" aria-hidden="true" focusable="false"><circle cx="50" cy="20" r="15"/></svg>']],set=Lv===0?L.slice(0,3):L,t=pick(set),opts=sh([t,...sh(set.filter(x=>x!==t)).slice(0,2)]);
  return Q({prompt:L2('Which line is '+t[0]+'?','Nét nào là nét '+t[1]+'?'),html:'<span class="code-big">✏️</span>',answer:t[0],choices:opts.map(x=>cOpt(x[0],'<span class="mo-line">'+x[2]+'</span>')),novelty:'w54'+t[0]+opts.map(o=>o[0]).join(''),
   hint:L2('Trace each line in the air with your finger.','Con dùng ngón tay vẽ từng nét trong không khí.'),why:L2({straight:'A straight line does not bend at all.',curvy:'A curvy line bends smoothly, like a wave.',zigzag:'A zigzag line goes up and down with sharp points.',round:'A round line goes all the way around.'}[t[0]],{straight:'Nét thẳng không cong chút nào.',curvy:'Nét cong uốn mềm như con sóng.',zigzag:'Nét gấp khúc đi lên xuống có góc nhọn.',round:'Nét tròn đi một vòng khép kín.'}[t[0]])})}
 return moreQuestion(10,rng,scale);
}
