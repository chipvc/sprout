// v20: "Here's why" — a short worked explanation shown after a child missed and then found the answer.
// explainQ(q) -> {en, vi, vis} or null. Text is spoken through speak() (recorded clips; numbers read one by one).
const EX_MAX_DOTS=20;
const exNum=s=>s==='?'?'?':Number(s);
function exEquation(v){const m=String(v||'').trim().match(/^(\d+|\?)\s*([+−-])\s*(\d+|\?)(?:\s*\+\s*(\d+))?\s*=\s*(\d+|\?)$/);if(!m)return null;return {a:exNum(m[1]),op:m[2]==='+'?'+':'-',b:exNum(m[3]),c3:m[4]!==undefined?Number(m[4]):null,r:exNum(m[5])}}
function exSequence(v){const t=String(v||'').trim().split(/\s+/);if(t.length<3||!t.includes('?')||!t.every(x=>x==='?'||/^\d+$/.test(x)))return null;return t.map(exNum)}
function exList(from,to){const o=[];if(from<=to)for(let i=from;i<=to;i++)o.push(i);else for(let i=from;i>=to;i--)o.push(i);return o.join(', ')}
function exDots(groups){// groups: [{n,cls}] ; numbers 1..total under the dots
 let k=0;return '<div class="why-dots">'+groups.map(g=>'<span class="why-group">'+Array.from({length:g.n},()=>{k++;return '<i class="'+(g.cls||'')+'"><small>'+(g.cls==='gone'?'':k)+'</small></i>'}).join('')+'</span>').join('<b class="why-plus">'+(groups.length>1&&groups[1].cls==='gone'?'':'+')+'</b>')+'</div>'}
const exEq=t=>'<div class="why-eq">'+esc(t)+'</div>';
const exChips=(nums,hi)=>'<div class="why-seq">'+nums.map(n=>'<span class="'+(n===hi?'hi':'')+'">'+n+'</span>').join('')+'</div>';
function exAdd(a,b,c){
 if(a===0||b===0){const n=a||b;return {en:'Adding 0 keeps the number the same. '+a+' plus '+b+' is '+c+'.',vi:'Cộng với 0 thì số vẫn giữ nguyên. '+a+' cộng '+b+' bằng '+c+'.',vis:exEq(a+' + '+b+' = '+c)}}
 if(a>=20||b>=20)return {en:'Add the tens, then the ones. '+a+' plus '+b+' is '+c+'.',vi:'Cộng hàng chục, rồi cộng hàng đơn vị. '+a+' cộng '+b+' bằng '+c+'.',vis:exEq(a+' + '+b+' = '+c)};
 if(c>10&&b<=5&&a>=b)return {en:'Start at '+a+'. Count on '+b+' more: '+exList(a+1,c)+'. So '+a+' plus '+b+' is '+c+'.',vi:'Bắt đầu từ '+a+'. Đếm thêm '+b+': '+exList(a+1,c)+'. Vậy '+a+' cộng '+b+' bằng '+c+'.',vis:exChips(Array.from({length:b+1},(_,i)=>a+i),c)+exEq(a+' + '+b+' = '+c)};
 if(c>10&&a<=5&&b>a)return {en:'Start at the bigger number, '+b+'. Count on '+a+' more: '+exList(b+1,c)+'. So '+a+' plus '+b+' is '+c+'.',vi:'Bắt đầu từ số lớn hơn là '+b+'. Đếm thêm '+a+': '+exList(b+1,c)+'. Vậy '+a+' cộng '+b+' bằng '+c+'.',vis:exChips(Array.from({length:a+1},(_,i)=>b+i),c)+exEq(a+' + '+b+' = '+c)};
 return {en:a+' and '+b+' make '+c+'. Count them all: '+exList(1,c)+'.',vi:a+' thêm '+b+' là '+c+'. Con đếm tất cả: '+exList(1,c)+'.',vis:(c<=EX_MAX_DOTS?exDots([{n:a,cls:'a'},{n:b,cls:'b'}]):'')+exEq(a+' + '+b+' = '+c)}}
function exSub(a,b,c){
 if(b===0)return {en:'Taking away 0 leaves the same number. '+a+' minus 0 is '+c+'.',vi:'Bớt đi 0 thì số vẫn giữ nguyên. '+a+' trừ 0 bằng '+c+'.',vis:exEq(a+' − 0 = '+c)};
 if(b===a)return {en:'Taking away all of them leaves 0. '+a+' minus '+b+' is 0.',vi:'Bớt đi hết thì còn 0. '+a+' trừ '+b+' bằng 0.',vis:exEq(a+' − '+b+' = 0')};
 if(a>=20&&b>=10)return {en:'Take away the tens, then the ones. '+a+' minus '+b+' is '+c+'.',vi:'Bớt hàng chục, rồi bớt hàng đơn vị. '+a+' trừ '+b+' bằng '+c+'.',vis:exEq(a+' − '+b+' = '+c)};
 if(a>10&&b<=5)return {en:'Start at '+a+'. Count back '+b+': '+(b?exList(a-1,c):a)+'. So '+a+' minus '+b+' is '+c+'.',vi:'Bắt đầu từ '+a+'. Đếm lùi '+b+': '+(b?exList(a-1,c):a)+'. Vậy '+a+' trừ '+b+' bằng '+c+'.',vis:exChips(Array.from({length:b+1},(_,i)=>a-i),c)+exEq(a+' − '+b+' = '+c)};
 return {en:'Start with '+a+'. Take away '+b+'. That leaves '+c+'.',vi:'Có '+a+', bớt đi '+b+', còn lại '+c+'.',vis:(a<=EX_MAX_DOTS?exDots([{n:c,cls:'a'},{n:b,cls:'gone'}]):'')+exEq(a+' − '+b+' = '+c)}}
function exFromEquation(e,ans){
 const A=Number(ans);
 if(e.c3!==null&&e.op==='+'&&e.r==='?'){const ab=e.a+e.b;return {en:'First '+e.a+' plus '+e.b+' is '+ab+'. Then '+ab+' plus '+e.c3+' is '+A+'.',vi:'Trước hết '+e.a+' cộng '+e.b+' bằng '+ab+'. Rồi '+ab+' cộng '+e.c3+' bằng '+A+'.',vis:exEq(e.a+' + '+e.b+' + '+e.c3+' = '+A)}}
 if(e.op==='+'){
  if(e.r==='?'){if(e.a===e.b&&e.a>=2)return {en:'Double '+e.a+' is '+A+'. '+e.a+' plus '+e.a+' is '+A+'.',vi:e.a+' cộng '+e.a+' bằng '+A+', gấp đôi '+e.a+'.',vis:exEq(e.a+' + '+e.b+' = '+A)};
   if(Math.abs(e.a-e.b)===1&&Math.min(e.a,e.b)>=3){const m=Math.min(e.a,e.b);return {en:m+' plus '+m+' is '+(2*m)+', and one more is '+A+'.',vi:m+' cộng '+m+' bằng '+(2*m)+', thêm 1 là '+A+'.',vis:exEq(e.a+' + '+e.b+' = '+A)}}
   return exAdd(e.a,e.b,A)}
  const known=e.a==='?'?e.b:e.a,total=e.r;// ? + b = r  or  a + ? = r
  if(A===0)return {en:known+' is already '+total+', so we add 0. '+known+' plus 0 is '+total+'.',vi:known+' đã bằng '+total+' rồi, nên thêm 0. '+known+' cộng 0 bằng '+total+'.',vis:exEq(known+' + 0 = '+total)};
  if(total-known<=6)return {en:'Start at '+known+' and count up to '+total+': '+exList(known+1,total)+'. That is '+A+' more. '+known+' plus '+A+' is '+total+'.',vi:'Bắt đầu từ '+known+' và đếm đến '+total+': '+exList(known+1,total)+'. Vậy là thêm '+A+'. '+known+' cộng '+A+' bằng '+total+'.',vis:exChips(Array.from({length:A+1},(_,i)=>known+i),total)+exEq((e.a==='?'?A:e.a)+' + '+(e.b==='?'?A:e.b)+' = '+total)};
  return {en:total+' take away '+known+' is '+A+'. So '+known+' plus '+A+' is '+total+'.',vi:total+' trừ '+known+' bằng '+A+'. Vậy '+known+' cộng '+A+' bằng '+total+'.',vis:exEq((e.a==='?'?A:e.a)+' + '+(e.b==='?'?A:e.b)+' = '+total)}}
 if(e.r==='?')return exSub(e.a,e.b,A);
 if(e.b==='?')return {en:e.a+' take away '+A+' leaves '+e.r+'. Check: '+e.r+' plus '+A+' is '+e.a+'.',vi:e.a+' bớt đi '+A+' còn '+e.r+'. Thử lại: '+e.r+' cộng '+A+' bằng '+e.a+'.',vis:(e.a<=EX_MAX_DOTS?exDots([{n:e.r,cls:'a'},{n:A,cls:'gone'}]):'')+exEq(e.a+' − '+A+' = '+e.r)};
 return {en:e.r+' plus '+e.b+' is '+A+'. So '+A+' minus '+e.b+' is '+e.r+'.',vi:e.r+' cộng '+e.b+' bằng '+A+'. Vậy '+A+' trừ '+e.b+' bằng '+e.r+'.',vis:exEq(A+' − '+e.b+' = '+e.r)}}
function exFromSequence(t,ans){
 const A=Number(ans),i=t.indexOf('?');const k=[];for(let j=1;j<t.length;j++)if(t[j]!=='?'&&t[j-1]!=='?')k.push(t[j]-t[j-1]);const step=k[0]||1,full=t.map(x=>x==='?'?A:x);
 if(i>0)return {en:'Each number goes up by '+step+'. '+t[i-1]+' and '+step+' more is '+A+'.',vi:'Mỗi số tăng thêm '+step+'. '+t[i-1]+' thêm '+step+' là '+A+'.',vis:exChips(full,A)};
 return {en:'Each number goes up by '+step+'. '+A+' and '+step+' more is '+t[1]+'.',vi:'Mỗi số tăng thêm '+step+'. '+A+' thêm '+step+' là '+t[1]+'.',vis:exChips(full,A)}}
function exCompare(x,y,ans,smaller){
 const other=Number(ans)===x?y:x,A=Number(ans);
 if(Math.max(x,y)>=20&&Math.floor(x/10)!==Math.floor(y/10)){const ta=Math.floor(A/10),to=Math.floor(other/10);return {en:'Look at the tens first. '+ta+' tens is '+(smaller?'less':'more')+' than '+to+' tens, so '+A+' is '+(smaller?'smaller':'bigger')+'.',vi:'Con nhìn hàng chục trước. '+ta+' chục '+(smaller?'ít hơn':'nhiều hơn')+' '+to+' chục, nên '+A+' '+(smaller?'nhỏ hơn':'lớn hơn')+'.',vis:exChips([Math.min(x,y),Math.max(x,y)],A)}}
 if(Math.max(x,y)>=20){return {en:'The tens are the same. Look at the ones: '+(A%10)+' is '+(smaller?'less':'more')+' than '+(other%10)+', so '+A+' is '+(smaller?'smaller':'bigger')+'.',vi:'Hàng chục bằng nhau. Con nhìn hàng đơn vị: '+(A%10)+' '+(smaller?'nhỏ hơn':'lớn hơn')+' '+(other%10)+', nên '+A+' '+(smaller?'nhỏ hơn':'lớn hơn')+'.',vis:exChips([Math.min(x,y),Math.max(x,y)],A)}}
 return smaller?{en:'When we count, '+A+' comes before '+other+', so '+A+' is smaller.',vi:'Khi đếm, '+A+' đến trước '+other+', nên '+A+' nhỏ hơn.',vis:exChips([A,other],A)}:{en:'When we count, '+A+' comes after '+other+', so '+A+' is bigger.',vi:'Khi đếm, '+A+' đến sau '+other+', nên '+A+' lớn hơn.',vis:exChips([other,A],A)}}
const exItems=v=>[...String(v||'').matchAll(/\p{Extended_Pictographic}/gu)].length;
function exCount(n,emoji){return {en:'Touch each one and count: '+exList(1,n)+'. The last number is '+n+'.',vi:'Con chạm từng hình và đếm: '+exList(1,n)+'. Số cuối cùng là '+n+'.',vis:'<div class="why-items">'+Array.from({length:n},(_,i)=>'<span>'+esc(emoji||'●')+'<small>'+(i+1)+'</small></span>').join('')+'</div>'}}
function explainQ(q){
 if(!q)return null;
 try{
  if(q.why)return {en:q.why.en,vi:q.why.vi,vis:q.whyVis||'',split:true};
  const ans=String(q.answer??''),v=q.visual;
  if(q.type==='manip'){if(q.manip==='tenfill'){const n=Number(q.target);return n>5?{en:'Fill the top row with 5, then '+(n-5)+' more. 5 and '+(n-5)+' make '+n+'.',vi:'Con xếp đủ 5 ở hàng trên, rồi thêm '+(n-5)+'. 5 thêm '+(n-5)+' là '+n+'.',vis:exDots([{n:5,cls:'a'},{n:n-5,cls:'b'}])}:exCount(n,'●')}
   return q.hint?{en:q.hint.en,vi:q.hint.vi,vis:''}:null}
  const e=exEquation(v);if(e&&q.kind==='x_numline'&&e.op==='+'&&typeof e.a==='number'&&typeof e.b==='number'){const A=Number(ans);return {en:'Start at '+e.a+' and hop '+e.b+' times: '+exList(e.a+1,A)+'. You land on '+A+'.',vi:'Bắt đầu ở '+e.a+' và nhảy '+e.b+' bước: '+exList(e.a+1,A)+'. Con dừng ở '+A+'.',vis:exChips(Array.from({length:e.b+1},(_,i)=>e.a+i),A)}}
  if(e&&/^\d+$/.test(ans))return exFromEquation(e,ans);
  const t=exSequence(v);if(t&&/^\d+$/.test(ans))return exFromSequence(t,ans);
  const k=q.kind||'';
  if(k==='x_symbols'){const m=String(v).match(/(\d+)\D+(\d+)/);if(m){const x=+m[1],y=+m[2];return x<y?{en:x+' is less than '+y+'. The open mouth faces '+y+'.',vi:x+' nhỏ hơn '+y+'. Miệng mở quay về phía '+y+'.',vis:exEq(x+' < '+y)}:x>y?{en:x+' is more than '+y+'. The open mouth faces '+x+'.',vi:x+' lớn hơn '+y+'. Miệng mở quay về phía '+x+'.',vis:exEq(x+' > '+y)}:{en:x+' is the same as '+y+'.',vi:x+' bằng '+y+'.',vis:exEq(x+' = '+y)}}}
  if(k==='compare'||k==='compare100'){const m=String(v).match(/(\d+)\s+(\d+)/);if(m){const smaller=/small|nhỏ/i.test(q.prompt?.en||'')||/small/i.test(q.spoken?.en||'');return exCompare(+m[1],+m[2],ans,smaller)}}
  if(k==='count'){const n=Number(ans);return exCount(n,[...String(v).matchAll(/\p{Extended_Pictographic}/gu)][0]?.[0])}
  if(k==='x_subitize'){const n=Number(ans);return exCount(n,'●')}
  if(k==='x_tenframe'){const n=Number(ans);return n>=10?{en:'A full frame is 10. 10 and '+(n-10)+' more is '+n+'.',vi:'Một khung đầy là 10. 10 thêm '+(n-10)+' là '+n+'.',vis:exEq('10 + '+(n-10)+' = '+n)}:exCount(n,'●')}
  if(k==='recognize'){return {en:'This is '+ans+'.',vi:'Đây là số '+ans+'.',vis:'<div class="why-eq big">'+esc(ans)+'</div>'}}
  if(k==='quantity'){const n=exItems(ans);return {en:'Count the group: '+exList(1,n)+'. It has '+n+'.',vi:'Con đếm nhóm này: '+exList(1,n)+'. Nhóm có '+n+'.',vis:'<div class="why-items">'+esc(ans)+'</div>'}}
  if(k==='more'){const c=(q.choices||[]).map(o=>exItems(o.id)),n=exItems(ans),o=c.find(x=>x!==n)??n,fewer=n<o;return {en:'This group has '+n+' and the other has '+o+'. '+n+' is '+(fewer?'fewer':'more')+' than '+o+'.',vi:'Nhóm này có '+n+', nhóm kia có '+o+'. '+n+' '+(fewer?'ít hơn':'nhiều hơn')+' '+o+'.',vis:exChips([n,o],n)}}
  if(k==='size'){const big=/big/.test(ans);return {en:big?'This one is bigger.':'This one is smaller.',vi:big?'Hình này lớn hơn.':'Hình này nhỏ hơn.',vis:'<div class="why-items">'+esc(String(v||ans).split(' ')[0])+'</div>'}}
  if(k==='x_longshort'){const c=(q.choices||[]).map(o=>[...String(o.id)].filter(ch=>ch==='🚃').length),n=[...ans].filter(ch=>ch==='🚃').length,o=c.find(x=>x!==n)??n,shorter=n<o;return {en:'Count the carriages: '+n+' and '+o+'. The train with '+n+' is '+(shorter?'shorter':'longer')+'.',vi:'Con đếm toa: '+n+' và '+o+'. Tàu có '+n+' toa '+(shorter?'ngắn hơn':'dài hơn')+'.',vis:'<div class="why-items">'+esc(ans)+'</div>'}}
  if(k==='x_oddeven'){const n=Number(String(v).match(/\d+/)?.[0]),p=Math.floor(n/2);return n%2?{en:'Make pairs. '+n+' makes '+p+' pairs and 1 left over, so '+n+' is odd.',vi:'Con ghép đôi. '+n+' được '+p+' đôi và thừa 1, nên '+n+' là số lẻ.',vis:exEq(p+' + '+p+' + 1 = '+n)}:{en:'Make pairs. '+n+' makes '+p+' pairs and none left over, so '+n+' is even.',vi:'Con ghép đôi. '+n+' được '+p+' đôi, không thừa, nên '+n+' là số chẵn.',vis:exEq(p+' + '+p+' = '+n)}}
  if(k==='x_half'){const A=Number(ans);return {en:A+' and '+A+' make '+(2*A)+', so each friend gets '+A+'.',vi:A+' cộng '+A+' bằng '+(2*A)+', nên mỗi bạn được '+A+'.',vis:exEq(A+' + '+A+' = '+(2*A))}}
  if(k==='x_clock'){const [h,m]=ans.split(':').map(Number);return m===30?{en:'The long hand points to 6, so it is half past '+h+'.',vi:'Kim dài chỉ số 6, nên bây giờ là '+h+' giờ 30 phút.',vis:exEq(ans)}:{en:'The long hand points to 12 and the short hand points to '+h+'. It is '+h+' o’clock.',vi:'Kim dài chỉ số 12, kim ngắn chỉ số '+h+'. Bây giờ là '+h+' giờ.',vis:exEq(ans)}}
  if(k==='x_onemore'){const A=Number(ans);return {en:A-1+' and 1 more make '+A+'.',vi:(A-1)+' thêm 1 là '+A+'.',vis:exDots([{n:A-1,cls:'a'},{n:1,cls:'b'}])}}
  if(k==='x_story'){const n=(q.prompt?.en||'').match(/\d+/g)?.map(Number)||[],A=Number(ans);if(n.length>=2)return n[0]+n[1]===A?exAdd(n[0],n[1],A):exSub(n[0],n[1],A)}
  const ansOpt=(q.choices||[]).find(o=>String(o.id)===ans),pic=ansOpt?'<div class="why-pic">'+optHTML(ansOpt)+'</div>':'',w=q.english,P=q.prompt?.en||'';
  if(w&&/^[A-Z]$/.test(ans)&&q.cue!=='exact_lower')return {en:w+' starts with '+ans+'.',vi:'Từ '+w+' bắt đầu bằng chữ '+ans+'.',vis:'<div class="why-eq big">'+ans+' '+ans.toLowerCase()+'</div>',foreign:w};
  if(q.cue==='exact_lower'&&/^[A-Z]$/.test(ans))return {en:'Big '+ans+' and small '+ans.toLowerCase()+' are the same letter.',vi:'Chữ '+ans+' hoa và chữ '+ans.toLowerCase()+' thường là cùng một chữ.',vis:'<div class="why-eq big">'+ans+' = '+ans.toLowerCase()+'</div>'};
  if(/rhymes/.test(P)&&w)return {en:w+' and '+ans+' end with the same sound.',vi:w+' và '+ans+' có vần giống nhau.',vis:'<div class="why-eq">'+esc(w)+' · '+esc(ans)+'</div>',foreign:null,enOnly:true};
  if(w&&ans===w)return {en:'This is '+w+'.',vi:'Đây là '+w+'.',vis:pic,foreign:w};
  if(/\?/.test(String(v||''))&&/next|missing|tiếp theo|thiếu/i.test(P+(q.prompt?.vi||''))&&ansOpt){const life=q.choices.some(o=>o.label);return life?{en:'Think about what we do first and what comes next. This step fits.',vi:'Con nghĩ xem mình làm gì trước và làm gì tiếp theo. Bước này phù hợp.',vis:pic}:{en:'The pictures repeat in the same order, so this one comes next.',vi:'Các hình lặp lại theo đúng thứ tự, nên hình này đứng tiếp theo.',vis:'<div class="why-items">'+esc(String(v).replace('?',ans))+'</div>'}}
  if(/does not belong/.test(P))return {en:'The others go together. This one is different.',vi:'Các hình kia cùng một nhóm. Hình này khác.',vis:pic};
  if(/same\?/.test(P))return ans==='same'?{en:'Look at both pictures. They are the same.',vi:'Con nhìn cả hai hình. Hai hình giống nhau.',vis:''}:{en:'Look at both pictures. They are different.',vi:'Con nhìn cả hai hình. Hai hình khác nhau.',vis:'<div class="why-items">'+esc(String(v||''))+'</div>'};
  if(/^Match|matching|Find the matching/.test(P)&&ansOpt)return {en:'Look closely. This one is exactly the same.',vi:'Con nhìn kỹ nhé. Hình này giống hệt hình mẫu.',vis:pic};
  if(/How many sides/.test(P)&&/^\d+$/.test(ans))return {en:'Count the sides: '+exList(1,+ans)+'. It has '+ans+' sides.',vi:'Con đếm các cạnh: '+exList(1,+ans)+'. Hình có '+ans+' cạnh.',vis:''};
  if(/How many stars/.test(P)&&/^\d+$/.test(ans))return {en:'Touch each star and count: '+exList(1,+ans)+'. There are '+ans+'.',vi:'Con chạm từng ngôi sao và đếm: '+exList(1,+ans)+'. Có '+ans+' ngôi sao.',vis:''};
  if(q.hint)return {en:'Remember: '+q.hint.en,vi:'Con nhớ nhé: '+q.hint.vi,vis:'',tip:true};
 }catch(e){}
 return null}
function whyHTML(s){const x=s&&s.correct&&s.attempted&&!s.diagnostic&&explainQ(s.q);if(!x)return '';
 return '<div class="why-card" role="note"><div class="why-head">💡 '+(x.tip?T('Tip','Mẹo nhỏ'):T('Here’s why','Vì sao nhỉ?'))+'</div>'+(x.vis||'')+'<p>'+esc(T(x.en,x.vi))+'</p><button class="plain why-listen" data-why-listen="1">🔊 '+T('Hear it again','Nghe lại')+'</button></div>'}
function whyText(s){const x=s&&s.attempted&&!s.diagnostic&&explainQ(s.q);return x?(x.enOnly?x.en:T(x.en,x.vi)):''}
function whyParts(s){const x=s&&s.attempted&&!s.diagnostic&&explainQ(s.q);if(!x)return [];return x.enOnly?speechParts(x.en,'en'):x.split?splitPhrases(T(x.en,x.vi)).flatMap(t=>speechParts(t,state.lang)):speechParts(T(x.en,x.vi),state.lang,state.lang==='vi'?x.foreign:null)}
function splitPhrases(t){return String(t).split(/(?<=[.!?:,])\s+/).filter(Boolean)}
