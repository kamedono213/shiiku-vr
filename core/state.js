// 1人分の記録と、育ち方の決まり。画面はここをよむだけ。時計は now を外からわたす(点検しやすいように)
import{SP,IDS,PARTS,HALL,NOFIT}from'./species.js';import{room0,fixRoom}from'./heya.js';
// 今の時刻(点検の時だけ window.__now でかえられる)
export const now=()=>globalThis.__now?.()??Date.now();
const D=864e5,H=36e5,cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
export const fresh=()=>({v:1,at:0,id:null,cloudAt:0,cloudOf:0,start:0,heya:{},coin:100,room:room0(),pets:{},fav:null,op:null,days:0,dayK:'',ach:{},st:{meal:0,clean:0,water:0,photo:0,hk:0,hp:0},set:{bgm:.35,se:.8,turn:30,th:0}});
const env0=sp=>({sub:null,temp:SP[sp]?.lamp===undefined?26:24,L:[]});
// food=おなかの もち(日) wat=水のきれいさ moss=しめり気 g=育った日数 tr=なつき top=いちばん なついた時
export const pet=(sp,now)=>({sp,in:0,t:now,g:0,food:1,last:0,wat:0,moss:0,mist:0,poo:0,pooAt:0,tr:0,top:0,trD:'',trN:0,shed:0,shedN:1.6,see:{},pl:{},env:env0(sp)});
export const fill=o=>{const f=fresh(),r={...f,...o};for(const k of['ach','st','set'])r[k]={...f[k],...(o?.[k]||{})};r.pets={};for(const[k,p]of Object.entries(o?.pets||{}))if(SP[k]&&p&&typeof p==='object')r.pets[k]={...pet(k,p.t||0),...p,env:{...env0(k),...p.env}};for(const k in r.pets){const e=r.pets[k].env;e.L=(e.L||[]).filter(d=>PARTS[d.k]&&!NOFIT[k].includes(d.k))}r.room=fixRoom(o?.room);/* 前の版の記録: それまでの 世話の分の お金を 先に わたす */if(o&&o.coin===undefined)r.coin=Math.min(400,100+(r.st.meal+r.st.clean+r.st.water+r.st.photo)*6);r.coin=Math.max(0,Math.min(99999,Math.round(+r.coin||0)));if(o)opFill(r);else r.op=null;return r};
export let S=fresh();let onSave=()=>{};
export const bind=f=>onSave=f,load=o=>{S=fill(o);return S},save=()=>{S.at=Date.now();onSave(S)};
// ゲームの中だけの お金。世話と へやんぽで もらえる
let onEarn=()=>{};export const bindEarn=f=>onEarn=f,earn=n=>{S.coin=Math.min(99999,(S.coin||0)+n);onEarn(n)};
// へやの物を はじめて つかった(動物ごとに 1回)
export const used=(sp,k)=>{const u=S.room.use,i=sp+':'+k;if(u[i])return false;u[i]=1;earn(15);save();return true};
export const day=t=>{const d=new Date(t);return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()};
export const G01=p=>cl(p.g/SP[p.sp].days);
export const adult=p=>p.g>=SP[p.sp].days-1e-9;
export const kg=p=>{const[a,b]=SP[p.sp].kg,k=G01(p);return a+(b-a)*k*k*(3-2*k)};
// ---- 温度。部屋は23℃。ライトの真下が env.temp、はなれるほど すずしい
export const ROOM=23;
export const lampOf=p=>p.env.L.find(i=>PARTS[i.k]?.kind==='lamp');
export const tempAt=(p,x)=>{if(!SP[p.sp].lamp)return p.env.temp;const l=lampOf(p),w=SP[p.sp].cage[0];if(!l||p.env.temp<=ROOM)return ROOM;return ROOM+(p.env.temp-ROOM)*(.12+.88*Math.exp(-Math.pow((x-l.x)/(w*.3),2)*1.1))};
export const hot=p=>{if(!SP[p.sp].lamp)return p.env.temp;const l=lampOf(p);return l?tempAt(p,l.x):ROOM},cool=p=>{const w=SP[p.sp].cage[0]/2-.06;return Math.min(tempAt(p,-w),tempAt(p,w))};
export const hum=p=>Math.round(32+(p.env.sub==='coco'?14:0)+p.moss*6+(p.mist||0)*(SP[p.sp].hum[0]>45?38:30))+(SP[p.sp].lamp?0:12);
// ---- 合っているか(need の名前 → true/false)
const has=(p,f)=>p.env.L.some(f),side=(p,i)=>{const l=lampOf(p);return l&&Math.abs(l.x)>.01?i.x*l.x>0:null};
export const CHECK={
 sub:p=>SP[p.sp].sub.includes(p.env.sub),
 lamp:p=>{const l=lampOf(p);return!!l&&Math.abs(l.x)>SP[p.sp].cage[0]*.16},
 temp:p=>{const[a,b]=SP[p.sp].hot,t=hot(p);return t>=a-.5&&t<=b+.5},
 uv:p=>has(p,i=>PARTS[i.k]?.kind==='uv'&&SP[p.sp].uv.includes(PARTS[i.k].lv)),
 water:p=>has(p,i=>PARTS[i.k]?.kind==='water'),
 house:p=>has(p,i=>i.k==='house'),hide3:p=>p.env.L.filter(i=>['house','tunnel','hammock'].includes(i.k)).length>=3,hum:p=>{const[a,b]=SP[p.sp].hum,h=hum(p);return h>=a&&h<=b+15},
 ...Object.fromEntries(['slate','wood','leaf','wheel','sand','hay','tunnel','hammock','step'].map(k=>[k,p=>has(p,i=>i.k===k)])),
 hideW:p=>has(p,i=>i.k==='cave'&&side(p,i)===true),
 hideC:p=>has(p,i=>i.k==='cave'&&side(p,i)!==true),
 moss:p=>has(p,i=>i.k==='moss')};
export const needs=p=>SP[p.sp].need.map(k=>[k,!!CHECK[k](p)]),ready=p=>SP[p.sp].must.every(k=>CHECK[k](p));
// いまの気分(いちばん大事な物を1つ)。生き物の様子で見せる
export function mood(p){const s=SP[p.sp],t=hot(p);if(t<s.hot[0]-(s.lamp?1.5:3))return'cold';if(t>s.hot[1]+3)return'hot';if(!(s.lamp?CHECK.hideC(p)||CHECK.hideW(p):CHECK.house(p)))return'nohide';if(p.food<=0)return'hungry';if(p.wat<=0)return'thirsty';return'ok'}
// ---- 時間を進める。何日あいても、死なない・病気にならない。育つのが止まるだけ
const cap=p=>Math.max(3,SP[p.sp].meal[adult(p)?1:0]+1);
export function advance(p,now){if(!(now>0)||!isFinite(now))return p;if(!p.in){p.t=now;return p}const dt=(now-p.t)/D;
 if(dt<0){/* 時計がもどった: なにもへらさず、先の時刻だけ今に直す */p.t=now;if(p.last>now)p.last=now-12*H;if(p.pooAt>now+3*H)p.pooAt=now+3*H;return p}
 p.t=now;const f0=p.food,w0=p.wat;p.food=cl(p.food-dt,0,cap(p));p.wat=cl(p.wat-dt/3);p.moss=cl(p.moss-dt/5);p.mist=cl((p.mist||0)-dt*(SP[p.sp].hum[0]>45?.45:6));
 if(ready(p)&&!adult(p))p.g=Math.min(SP[p.sp].days,p.g+Math.max(0,Math.min(dt,f0,w0*3)));
 if(SP[p.sp].lamp&&p.g>=p.shedN&&!p.shed)p.shed=1;
 if(p.pooAt&&now>=p.pooAt){p.poo=Math.min(3,p.poo+1);p.pooAt=0}
 if(dt>4)p.tr=Math.max(Math.min(p.tr,p.top*.6),p.tr-(dt-4)*1.5);return p}
export const tick=now=>{for(const k in S.pets)advance(S.pets[k],now)};
// ---- 世話
export const hungry=(p,now)=>now-p.last>=(SP[p.sp].gap||.42)*D;
export const bite=p=>{p.food=cl(p.food+.75,0,cap(p))};
// 1回の食事が終わった
export function meal(p,now){p.food=cap(p);p.last=now;p.pooAt=p.pooAt||now+3*H;trust(p,5,now);S.st.meal++;earn(12);save()}
export const water=p=>{if(p.wat<.6)earn(4);p.wat=1;S.st.water++;save()},mist=(p,onMoss)=>{p.mist=cl((p.mist||0)+(SP[p.sp].hum[0]>45?.12:.05));if(onMoss)p.moss=cl(p.moss+.1)},scoop=p=>{if(p.poo<=0)return false;p.poo--;S.st.clean++;earn(6);save();return true};
// なつき: 1日に上がるのは 12 まで
export function trust(p,n,now){const d=day(now);if(p.trD!==d){p.trD=d;p.trN=0}const k=Math.min(n,12-(p.trN||0));if(k>0){p.trN=(p.trN||0)+k;p.tr=cl(p.tr+k,0,100);p.top=Math.max(p.top,p.tr)}return Math.max(0,k)}
export const shedDone=p=>{p.shed=0;p.shedN=p.g+(p.g<8?2.2:4);save()};
export const seen=(p,k,now)=>{if(p.see[k])return false;p.see[k]=now;S.st.photo++;earn(15);save();return true};
export const placed=(p,k,now)=>{if(p.pl[k])return false;p.pl[k]=now;S.st.photo++;earn(10);save();return true};
export function bring(p,now){p.in=now;p.t=now;p.food=1;p.wat=Math.max(p.wat,.6);p.last=0;save()}
// ひらいている動物(op): それぞれの館の1つ目から始まり、住みかが完成すると その場で 次が1つ ひらく。一度ひらいたら とじない
const H1=Object.values(HALL).map(h=>h.L[0]);
export const opens=()=>S.op||=[...H1],isOpen=sp=>opens().includes(sp)||!!S.pets[sp];
const nextIn=(op,sp)=>{const h=HALL[SP[sp].hall],o=Object.values(HALL).filter(q=>q!==h),f=L=>L.find(k=>!op.includes(k));return f(h.L)||o.map(q=>f(q.L)).find(Boolean)||null};
export const whole=p=>needs(p).every(n=>n[1]);
// 完成したか見る。いま完成したら、新しくひらいた動物の名前(もう全部ひらいていたら '')。まだなら undefined
export function built(p){if(p.full||!whole(p))return;p.full=1;const op=opens(),n=nextIn(op,p.sp);if(n)op.push(n);save();return n||''}
// 前の版の記録: 前にえらべた数と、もう完成している住みかの分を ひらく
function opFill(r){if(Array.isArray(r.op)){r.op=[...new Set([...H1,...r.op.filter(k=>SP[k])])];return}const L=Object.values(r.pets),op=r.op=[...new Set([...H1,...L.map(p=>p.sp)])],was=1+Math.floor((r.days||0)/2)+(L.some(p=>Object.keys(p.see||{}).length>=3)?1:0);for(let i=Math.max(1,L.length);i<was;i++)for(const h of H1){const n=HALL[SP[h].hall].L.find(k=>!op.includes(k));if(n)op.push(n)}for(const p of L)if(!p.full&&needs(p).every(n=>n[1]||n[0]==='hum')){p.full=1;const n=nextIn(op,p.sp);if(n)op.push(n)}}
export const start1=(sp,now)=>S.pets[sp]??=pet(sp,now);
export const careDay=now=>{const d=day(now);if(S.dayK!==d){S.dayK=d;S.days++;earn(20);save()}};
// まとめて世話: 世話をした日がふえると 1つずつ使えるようになる。生きている全部の子に きく
export const HELP=[[5,'water'],[8,'mist'],[12,'clean']];
export const helps=()=>HELP.filter(h=>S.days>=h[0]).map(h=>h[1]);
export const helpAll=now=>{const H=helps();let n=0;for(const p of Object.values(S.pets)){if(!p.in)continue;if(H.includes('water')&&p.wat<.95){p.wat=1;n++}if(H.includes('mist')&&SP[p.sp].lamp){if(p.moss<.95&&CHECK.moss(p)){p.moss=1;n++}if(SP[p.sp].hum[0]>45&&p.mist<.9){p.mist=1;n++}}if(H.includes('clean')&&p.poo){S.st.clean+=p.poo;p.poo=0;n++}}if(n){careDay(now);save()}return n};
const any=f=>Object.values(S.pets).some(p=>p.in&&f(p)),n1=()=>Object.values(S.pets).filter(p=>p.in).length;
export const ACH=[
 {id:'a1',name:'はじめての おむかえ',tx:'ケースを作って 1匹 むかえる',f:()=>n1()>=1},
 {id:'a2',name:'ぴったりの 家',tx:'その子に合う 環境を 全部 そろえる',f:()=>any(p=>needs(p).every(n=>n[1]))},
 {id:'a3',name:'ごはん係',tx:'食事を 10回',f:()=>S.st.meal>=10},
 {id:'a4',name:'おそうじ名人',tx:'ふんを 10回 かたづける',f:()=>S.st.clean>=10},
 {id:'a5',name:'なかよし',tx:'手に のってくれた',f:()=>any(p=>p.see.hand)},
 {id:'a6',name:'大きくなったね',tx:'1匹 大人まで 育てる',f:()=>any(adult)},
 {id:'a8',name:'4しゅるい',tx:'4しゅるい むかえる',f:()=>n1()>=4},
 {id:'a9',name:'ぜんぶの なかま',tx:'8しゅるい 全部 むかえる',f:()=>n1()>=8},
 {id:'a10',name:'りっぱな 飼育員',tx:'4しゅるい 大人まで 育てる',f:()=>Object.values(S.pets).filter(p=>p.in&&adult(p)).length>=4},
 {id:'a11',name:'日記が いっぱい',tx:'観察日記の写真を 40枚',f:()=>S.st.photo>=40},
 {id:'a12',name:'手から手へ',tx:'手から手へ 20回 わたす',f:()=>(S.st.hp||0)>=20},
 {id:'a13',name:'お気に入りの 場所',tx:'手から 10か所に おろす',f:()=>Object.values(S.pets).reduce((n,p)=>n+Object.keys(p.pl||{}).length,0)>=10},
 {id:'a14',name:'みんなと 手の上',tx:'4しゅるいが 手に のった',f:()=>Object.values(S.pets).filter(p=>p.see.hand||Object.keys(p.pl||{}).length).length>=4},
 {id:'a15',name:'大工さん',tx:'はじめて 手作りする',f:()=>S.room.made>=1},
 {id:'a16',name:'たなの 名人',tx:'5しゅるい 全部 作る',f:()=>new Set(S.room.diy.map(d=>d.t)).size>=5},
 {id:'a17',name:'すてきな 部屋',tx:'かべ紙・ゆか・カーテン・あかり・しきものを 全部 かえる',f:()=>['wall','floor','cur','lamp','rug'].every((k,i)=>S.room[k]!==['cream','wood','none','none','ring'][i])},
 {id:'a18',name:'みんなの 遊び場',tx:'動物が 新しい物で 10回 遊ぶ',f:()=>Object.keys(S.room.use).length>=10},
 {id:'a7',name:'観察する人',tx:'観察日記の写真を 8枚',f:()=>S.st.photo>=8}];
export const checkAch=()=>{const n=[];for(const a of ACH)if(!S.ach[a.id]&&a.f()){S.ach[a.id]=Date.now();n.push(a.name)}if(n.length)save();return n};
