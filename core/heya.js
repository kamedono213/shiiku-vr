// へやんぽの部屋づくり: 店の品物・作れる物・置ける所の決まり。画面は ここをよむだけ
// 品物: w,d=床の広さ h=高さ sol=通れない所[x,z,w,d] top=乗れる台[x,z,w,d,高さ] hole=くぐれる所{w,l,h}(向きは z) hide=中で休める{}(入口は +z)
import{PARTS}from'./species.js';
export const W=2.8,D=1.6,MAX=12,GATE={x:-.78,z:.42,r:.3},DISH={x:.62,z:.78,r:.1};
const F={
 table:{name:'ひくい テーブル',yen:60,w:.5,d:.32,h:.17,sol:[[-.22,-.13,.04,.04],[.22,-.13,.04,.04],[-.22,.13,.04,.04],[.22,.13,.04,.04]],under:.145,top:[[0,0,.46,.28,.17]]},
 sofa:{name:'ソファ',yen:120,w:.62,d:.34,h:.32,top:[[0,.04,.44,.2,.15]]},
 books:{name:'本だな',yen:90,w:.46,d:.2,h:.4,top:[[0,0,.42,.16,.4]]},
 tower:{name:'3だん タワー',yen:140,w:.5,d:.36,h:.45,top:[[-.15,.07,.2,.2,.14],[.14,-.02,.2,.2,.29],[-.12,-.08,.2,.18,.45]]},
 tent:{name:'テント',yen:70,w:.36,d:.34,h:.3,hide:{w:.15}},
 tunl:{name:'長い トンネル',yen:50,w:.2,d:.56,h:.18,hole:{w:.15,l:.56,h:.15}},
 stump:{name:'切りかぶ',yen:30,w:.2,d:.2,h:.1,top:[[0,0,.17,.17,.1]]},
 blocks:{name:'つみ木の おか',yen:40,w:.34,d:.22,h:.14,top:[[-.1,.01,.13,.2,.065],[.07,0,.18,.2,.13]]},
 kuma:{name:'くまの ぬいぐるみ',yen:50,w:.2,d:.2,h:.26},
 tree:{name:'つくりものの 木',yen:60,w:.2,d:.2,h:.62},
 stand:{name:'ゆかの ライト',yen:80,w:.18,d:.18,h:.5},
 castle:{name:'おしろ',yen:160,w:.5,d:.24,h:.34,hole:{w:.17,l:.24,h:.155},top:[[0,0,.2,.2,.19]]}};
for(const k in F){F[k].fur=1;PARTS[k]={name:F[k].name,kind:'fur',r:Math.hypot(F[k].w,F[k].d)/2*.8}}
PARTS.diy={name:'手作り',kind:'fur',r:.22};
export const TOY={cush:25,step:20,tunnel:25,hay:15,sand:25};
export const FUR=F;
// 部屋の はりかえ
export const SKIN={wall:{cream:['クリーム',0],sky:['空と 雲',40],leaf:['森の 葉',40],star:['星の 夜',50],line:['しましま',40],brick:['れんが',50]},
 floor:{wood:['木の ゆか',0],light:['明るい 木',40],tile:['白い タイル',40],grass:['しばふの マット',50],tatami:['たたみ',50]},
 cur:{none:['なし',0],lace:['白い レース',30],blue:['青い カーテン',30],sun:['ひまわり',40],night:['星の カーテン',40]},
 lamp:{none:['なし',0],ball:['まるい あかり',40],paper:['ちょうちん',40],star:['星の あかり',50]},
 rug:{ring:['丸の しきもの',0],wave:['なみの しきもの',30],daisy:['お花の しきもの',30],check:['チェック',30]}};
export const MAT={wood:['木の 板',12],dan:['ダンボール',5]};
// 店のならび
export const SHOP=[['fur','家具',['table','sofa','books','tree','stand','kuma']],['play','あそび道具',['tower','tent','tunl','stump','blocks','castle',...Object.keys(TOY)]],['wall','かべ紙'],['floor','ゆか'],['cur','カーテン'],['lamp','あかり'],['rug','しきもの'],['mat','木と 紙',['wood','dan']]];
export const goods=c=>{const s=SHOP.find(q=>q[0]===c);return(s[2]||Object.keys(SKIN[c]).filter(k=>SKIN[c][k][1])).map(k=>({c,k,id:SKIN[c]?c+':'+k:k,name:SKIN[c]?.[k][0]||MAT[k]?.[0]||F[k]?.name||PARTS[k].name,yen:SKIN[c]?.[k][1]||MAT[k]?.[1]||F[k]?.yen||TOY[k]}))};
const ALL={};for(const s of SHOP)for(const g of goods(s[0]))ALL[g.id]=g;export const good=id=>ALL[id];
// ---- 記録(S.room)
export const room0=()=>({wall:'cream',floor:'wood',cur:'none',lamp:'none',rug:'ring',skin:[],own:{},box:[],diy:[],wd:2,cb:1,n:0,made:0,use:{}});
export const fixRoom=(r,pets)=>{const o={...room0(),...(r&&typeof r==='object'?r:{})};for(const k in SKIN)if(!SKIN[k][o[k]])o[k]=Object.keys(SKIN[k])[0];const num=(v,d,m)=>Number.isFinite(v)&&v>=0?Math.min(m,Math.floor(v)):d;o.diy=(Array.isArray(o.diy)?o.diy:[]).filter(d=>d&&RCP[d.t]&&d.c>=0&&d.c<=1);for(const d of o.diy)if(!Array.isArray(d.p))d.p=[];o.wd=num(o.wd,2,99);o.cb=num(o.cb,1,99);o.made=num(o.made,o.diy.length,1e6);o.n=Math.max(num(o.n,0,1e6),...o.diy.map(d=>num(d.id,0,1e6)));o.skin=[...new Set((Array.isArray(o.skin)?o.skin:[]).filter(k=>ALL[k]&&SKIN[ALL[k].c]))];o.use=o.use&&typeof o.use==='object'?{...o.use}:{};o.box=(Array.isArray(o.box)?o.box:[]).filter(k=>ALL[k]);o.own={...o.own};for(const k in o.own)if(!ALL[k]||!(o.own[k]>0))delete o.own[k];return o};
export function buy(S,id){const g=ALL[id];if(!g||S.room.box.length>=3&&!MAT[id])return'full';if(SKIN[g.c]&&(S.room.skin.includes(id)||S.room.box.includes(id)))return'have';if((S.coin||0)<g.yen)return'coin';S.coin-=g.yen;if(id==='wood')S.room.wd++;else if(id==='dan')S.room.cb++;else S.room.box.push(id);return'ok'}
// 箱を あける。中身の名前を返す
export function unbox(S){const id=S.room.box.shift();if(!id)return null;S.room.cb=Math.min(9,S.room.cb+1);if(SKIN[ALL[id].c])S.room.skin.push(id);else S.room.own[id]=(S.room.own[id]||0)+1;return id}
// ---- 手作り。c=0〜1(線を引く所)で 大きさが かわる。板の数 n・長さ L、parts=[x,y,z,w,h,d]
const T=.014,Z=.2,mm=(a,b,c)=>a+(b-a)*c;
export const RCP={
 dai:{name:'台',n:1,mat:'wd',L:.84,a:[.26,.66],f(a){const l=(.84-a)/2,x=a/2-.025;return{cuts:[a,a+l],w:a,d:Z,h:l+T,parts:[[0,l,0,a,T,Z],[-x,0,0,T,l,Z],[x,0,0,T,l,Z]],top:[[0,0,a,Z,l+T]],hole:{w:a-.06,l:Z,h:l},scr:[[-x,-.06],[-x,.06],[x,-.06],[x,.06]]}}},
 tana:{name:'たな',n:2,mat:'wd',L:.7,a:[.24,.46],f(a){const s=.7-a,x=a/2-T/2,m=s*.48;return{cuts:[a],w:a,d:.32,oz:.06,h:s+T,parts:[[0,s,0,a,T,Z],[0,m,.12,a,T,Z],[-x,0,0,T,s,Z],[x,0,0,T,s,Z]],top:[[0,.15,a,.14,m+T],[0,0,a,Z,s+T]],scr:[[-x,-.06],[-x,.06],[x,-.06],[x,.06]]}}},
 kai:{name:'ステップ',n:2,mat:'wd',L:.7,a:[.2,.42],f(a){const r=.7-a,t=r*.68,s=r*.32,x=a/2-.02;return{cuts:[a,a+t],w:a,d:.4,h:t+T,parts:[[0,t,-.1,a,T,Z],[0,s,.1,a,T,Z],[-x,0,-.1,T,t,Z],[x,0,-.1,T,t,Z],[-x,0,.1,T,s,Z],[x,0,.1,T,s,Z]],top:[[0,.1,a,Z,s+T],[0,-.1,a,Z,t+T]],scr:[[-x,-.1],[x,-.1],[-x,.1,1],[x,.1,1]]}}},
 ton:{name:'トンネル',n:3,mat:'wd',L:.6,a:[.22,.5],f(a){return{cuts:[a],w:Z,d:a,h:Z+T,parts:[[0,Z,0,Z,T,a],[-.093,0,0,T,Z,a],[.093,0,0,T,Z,a]],top:[[0,0,Z,a,Z+T]],hole:{w:.17,l:a,h:Z},scr:[[-.093,-a/2+.04],[-.093,a/2-.04],[.093,-a/2+.04],[.093,a/2-.04]]}}},
 ie:{name:'ダンボールの家',n:1,mat:'cb',L:.5,a:[.16,.28],f(a){return{cuts:[],w:.3,d:.28,h:a,box:a,hide:{w:.16},scr:[[-.14,-.1],[-.14,.1],[.14,-.1],[.14,.1]]}}}};
const SH={};export const shape=(t,c)=>SH[t+c.toFixed(3)]??=(()=>{const R=RCP[t];return{t,c,...R.f(Math.round(mm(R.a[0],R.a[1],c)*100)/100)}})();
export const needN=t=>[RCP[t].mat,RCP[t].n],canMake=(S,t)=>S.room[RCP[t].mat]>=RCP[t].n&&S.room.diy.length<16;
export function make(S,t,c,p){if(!canMake(S,t))return null;S.room[RCP[t].mat]-=RCP[t].n;const d={id:++S.room.n,t,c:+c.toFixed(3),p:p||[]};S.room.diy.push(d);S.room.made++;return d}
// 手作りを ほどいて 板にもどす
export function undo(S,id){const d=S.room.diy.find(q=>q.id===id);if(!d)return;S.room.diy=S.room.diy.filter(q=>q!==d);S.room[RCP[d.t].mat]+=RCP[d.t].n;for(const p of Object.values(S.pets))if(p.rm)p.rm=p.rm.filter(q=>!(q.k==='diy'&&q.i===id))}
// 置いた物 d={k,x,z,r,i} の 形
const OLD={};export const spec=(d,S,hs=1)=>{if(F[d.k])return F[d.k];if(d.k==='diy'){const q=S.room.diy.find(q=>q.id===d.i);return q?shape(q.t,q.c):null}if(typeof hs==='function')hs=hs(d.k);const r=(PARTS[d.k]?.r||.12)*hs;return OLD[d.k+hs]??={w:r*1.7,d:r*1.7,h:.1,old:1}};
export const toL=(d,x,z)=>{const c=Math.cos(d.r||0),s=Math.sin(d.r||0),a=x-d.x,b=z-d.z;return[a*c-b*s,a*s+b*c]},toW=(d,u,v)=>{const c=Math.cos(d.r||0),s=Math.sin(d.r||0);return[d.x+u*c+v*s,d.z-u*s+v*c]};
// しまってある物: この子の はじめの道具(base)+買った物+作った物 から、置いてある物を引く
export function stock(S,base,L){const n={};for(const k of base)n[k]=(n[k]||0)+1;for(const k in S.room.own)n[k]=(n[k]||0)+S.room.own[k];for(const d of L)if(d.k!=='diy'&&n[d.k])n[d.k]--;const o=[];for(const k in n)if(n[k]>0)o.push({k,n:n[k]});for(const q of S.room.diy)if(!L.some(d=>d.k==='diy'&&d.i===q.id))o.push({k:'diy',i:q.id,n:1});for(const id of S.room.skin){const[c,k]=id.split(':');if(S.room[c]!==k)o.push({k:id,skin:1,n:1})}for(const c in SKIN){const k0=Object.keys(SKIN[c])[0];if(S.room[c]!==k0)o.push({k:c+':'+k0,skin:1,n:1})}return o}
// 記録の中の 置いた物で、もう持っていない物を のぞく
export const owned=(S,base,L)=>{const n={};for(const k of base)n[k]=(n[k]||0)+1;for(const k in S.room.own)n[k]=(n[k]||0)+S.room.own[k];const ids=new Set();return L.filter(d=>{if(d.k==='diy'){if(ids.has(d.i)||!S.room.diy.some(q=>q.id===d.i))return false;ids.add(d.i);return true}return n[d.k]>0&&n[d.k]--}).slice(0,MAX)};
// ---- 置ける所
const ext=(s,r)=>{const c=Math.abs(Math.cos(r)),n=Math.abs(Math.sin(r));return[(s.w*c+s.d*n)/2,(s.w*n+s.d*c)/2]};
const mid=(d,s)=>s.oz?toW(d,0,s.oz):[d.x,d.z];
// 2つの 四角の 重なり(すきま g をとる)
export function hit(a,sa,b,sb,g=.012){const A=mid(a,sa),B=mid(b,sb),dx=B[0]-A[0],dz=B[1]-A[1];for(const[r]of[[a.r||0],[b.r||0]])for(const q of[0,Math.PI/2]){const ux=Math.cos(r+q),uz=-Math.sin(r+q),p=(d,s)=>{const c=Math.cos(d.r||0),n=Math.sin(d.r||0);return Math.abs(ux*c-uz*n)*s.w/2+Math.abs(ux*n+uz*c)*s.d/2};if(Math.abs(dx*ux+dz*uz)>p(a,sa)+p(b,sb)+g)return false}return true}
// 点(x,z)が 物に当たるか。m=よゆう open=いま入っている物 tall=動物の背の高さ
export function solid(d,s,x,z,m,tall=.1,open){const[u,v0]=toL(d,x,z),v=v0-(s.oz||0);if(Math.abs(u)>s.w/2+m||Math.abs(v)>s.d/2+m)return false;if(s.sol&&s.under>tall+.01)return s.sol.some(q=>Math.abs(u-q[0])<Math.max(q[2]/2,.03)+m&&Math.abs(v-q[1])<Math.max(q[3]/2,.03)+m);if(open===d){if(s.hole)return Math.abs(u)>s.hole.w/2;if(s.hide)return Math.abs(u)>s.w/2-.02||v<-s.d/2+.02||v>s.d/2-.03&&Math.abs(u)>s.hide.w/2}return true}
// 物の まわりの 近づく所(くぐる物は 両はし、中で休む物は 入口)
export const doors=(d,s,q=.13)=>s.hole?[toW(d,0,s.hole.l/2+q),toW(d,0,-s.hole.l/2-q)]:s.hide?[toW(d,0,s.d/2+q)]:[];
// 置けるか。L=ほかの物 P=動物[{x,z,R}] free(x,z)=通れるか
export function fits(d,s,L,P,S,hs){const[a,b]=ext(s,d.r||0),[x,z]=mid(d,s);if(Math.abs(x)+a>W/2-.004||Math.abs(z)+b>D/2-.004)return false;for(const g of[GATE,DISH]){const[u,v]=toL(d,g.x,g.z),e=Math.hypot(Math.max(0,Math.abs(u)-s.w/2),Math.max(0,Math.abs(v-(s.oz||0))-s.d/2));if(e<g.r*(g===GATE?.85:1))return false}for(const o of L){const q=spec(o,S,hs);if(q&&o.k!=='gate'&&hit(d,s,o,q))return false}for(const p of P){const[u,v]=toL(d,p.x,p.z);if(Math.hypot(Math.max(0,Math.abs(u)-s.w/2),Math.max(0,Math.abs(v-(s.oz||0))-s.d/2))<p.R)return false}
 const A=[...L.filter(o=>o.k!=='gate').map(o=>[o,spec(o,S,hs)]).filter(q=>q[1]),[d,s]],bl=(x,z)=>Math.abs(x)>W/2-.05||Math.abs(z)>D/2-.05||A.some(([o,q])=>solid(o,q,x,z,.035));for(const[o,q]of A)for(const[x,z]of doors(o,q))if(bl(x,z))return false;
 // 入り口から 動物・出入口へ 歩いて行けるか
 const c=.07,nx=W/c|0,nz=D/c|0,X=i=>(i+.5)*c-W/2,Y=j=>(j+.5)*c-D/2,B=new Uint8Array(nx*nz);for(let j=0;j<nz;j++)for(let i=0;i<nx;i++)B[j*nx+i]=bl(X(i),Y(j))?1:0;const at=(x,z)=>{let b=-1,q=9;for(let j=0;j<nz;j++)for(let i=0;i<nx;i++)if(B[j*nx+i]!==1){const e=(X(i)-x)**2+(Y(j)-z)**2;if(e<q){q=e;b=j*nx+i}}return b},Q=[at(GATE.x+.25,GATE.z-.05)];if(Q[0]<0)return false;B[Q[0]]=2;let n=1;while(Q.length){const k=Q.pop(),i=k%nx,j=k/nx|0;for(const[u,v]of[[1,0],[-1,0],[0,1],[0,-1]]){const p=i+u,q=j+v;if(p<0||q<0||p>=nx||q>=nz)continue;const e=q*nx+p;if(!B[e]){B[e]=2;n++;Q.push(e)}}}if(n<nx*nz*.3)return false;for(const[o,q]of A)for(const[x,z]of doors(o,q))if(B[at(x,z)]!==2)return false;for(const p of P)if(B[at(p.x,p.z)]!==2)return false;return true}
// いちばん近い 置ける所。無ければ null
export function spot(d,s,L,P,S,hs){const[a,b]=ext(s,d.r||0),lim=(x,z)=>{const q={...d,x:0,z:0},[ox,oz]=mid(q,s);return[Math.max(-W/2+a+.006-ox,Math.min(W/2-a-.006-ox,x)),Math.max(-D/2+b+.006-oz,Math.min(D/2-b-.006-oz,z))]},t=(x,z)=>{const[u,v]=lim(x,z),q={...d,x:+u.toFixed(3),z:+v.toFixed(3)};return fits(q,s,L,P,S,hs)?q:null};let q=t(d.x,d.z);if(q)return q;for(let R=.06;R<1.5;R+=.07){const n=Math.ceil(R*26);let b=null;for(let i=0;i<n;i++){const e=i/n*Math.PI*2,x=d.x+Math.cos(e)*R,z=d.z+Math.sin(e)*R;if(Math.abs(x)>W/2+.1||Math.abs(z)>D/2+.1)continue;const g=t(x,z);if(g){const k=Math.hypot(g.x-d.x,g.z-d.z);if(!b||k<b.k)b={g,k}}}if(b)return b.g}return null}
// 動物の とべる高さ・背の高さ(長さに かける)
export const JUMP={chin:.47,rat:.32,ham:.105,gp:.1,leo:.16,bd:.135,skink:.03,bp:0},TALL={rod:.42,liz:.2};
// 登れる台を 下から順に
export const climb=(s,sp)=>{const J=JUMP[sp]||0,o=[];let y=0;for(const t of s.top||[]){if(t[4]-y>J)break;o.push(t);y=t[4]}if(!o.length&&s.top){const t=s.top.find(q=>q[4]<=J);if(t)o.push(t)}return o};
