/* 匯出：HTML 單檔 / PPTX / PDF(列印) / JSON / AI 接力包 */
{const {DL,TL,FL}=window;
const save=(name,data,type)=>{const u=URL.createObjectURL(data instanceof Blob?data:new Blob([data],{type}));const a=document.createElement('a');a.href=u;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),20000)};
const fname=d=>(d.title||'簡報').replace(/[\\/:*?"<>|\n]/g,' ').trim().slice(0,60)||'簡報';
const safe=s=>s.replace(/</g,'\\u003c').replace(/\u2028|\u2029/g,' ');
const html=d=>`<!DOCTYPE html>
<html lang="zh-Hant"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${DL.esc(d.title)}</title><style>html,body{margin:0;height:100%;background:#000;overflow:hidden}</style></head><body><div id="app"></div>
<!-- 播放：→／空白鍵／簡報筆 下一步，← 上一頁，F 全螢幕，O 總覽，B 黑幕，N 講稿視窗，Home／End -->
<script id="deck-data" type="application/json">${safe(JSON.stringify(d))}<\/script>
<script>window.ThemePack=${ThemePack};window.ThemeWorlds=${ThemeWorlds};window.ThemeAcad=${ThemeAcad};window.ThemeMega=${ThemeMega};window.LayPack=${LayPack};window.LayAcad=${LayAcad};(${ThemeLib})(window);(${FxLib})(window);(${DeckLib})(window);
DL.injectCss();new DL.Player(document.getElementById('app'),DL.clean(JSON.parse(document.getElementById('deck-data').textContent)));<\/script></body></html>`;
const ready=async()=>{await new Promise(r=>setTimeout(r,60));await Promise.race([document.fonts.ready,new Promise(r=>setTimeout(r,6000))])};
/* SVG 字串 → PNG dataURL */
const png=(svg,w,h,k=1.5)=>new Promise((ok,no)=>{const i=new Image();i.onload=()=>{const c=document.createElement('canvas');c.width=w*k;c.height=h*k;c.getContext('2d').drawImage(i,0,0,c.width,c.height);ok(c.toDataURL('image/png'))};i.onerror=()=>no(Error('圖片轉換失敗'));i.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg)});
const pc=document.createElement('canvas');pc.width=pc.height=1;const px=pc.getContext('2d',{willReadFrequently:true});
const col=s=>{px.clearRect(0,0,1,1);px.fillStyle='#000';px.fillStyle=s;px.fillRect(0,0,1,1);const[r,g,b,a]=px.getImageData(0,0,1,1).data;return{hex:[r,g,b].map(v=>v.toString(16).padStart(2,'0')).join('').toUpperCase(),a:a/255}};
const lib=()=>window.PptxGenJS?Promise.resolve():new Promise((ok,no)=>{const s=document.createElement('script');s.src='vendor/pptxgen.bundle.js';s.onload=ok;s.onerror=()=>no(Error('找不到 vendor/pptxgen.bundle.js'));document.head.append(s)});
/* 量測 DOM → 可編輯的 PPTX 文字框與圖形（1280px = 13.333 吋，1px = 0.75pt） */
async function pptx(deck,prog=()=>{}){await lib();const P=new PptxGenJS(),W=document.getElementById('work');P.layout='LAYOUT_WIDE';P.title=deck.title;const cache={};
 for(let i=0;i<deck.slides.length;i++){prog(i+1);W.innerHTML='';const e=DL.renderSlide(deck,i);W.append(e);await ready();DL.fit(e);const lk=e._lk,F=TL.F[lk.font],sl=P.addSlide(),B=e.getBoundingClientRect(),ang=n=>{let a=0;for(;n&&n!=e;n=n.parentElement){const m=getComputedStyle(n).transform.match(/^matrix\(([^,]+),([^,]+)/);if(m)a+=Math.atan2(+m[2],+m[1])*180/Math.PI}return Math.abs(a)<.05?0:a},
   box=n=>{const r=n.getBoundingClientRect(),a=ang(n);if(a&&n.offsetWidth){const w=n.offsetWidth,h=n.offsetHeight;return{x:(r.left+r.width/2-w/2-B.left)/96,y:(r.top+r.height/2-h/2-B.top)/96,w:w/96,h:h/96,rotate:Math.round((a+360)%360*10)/10}}return{x:(r.left-B.left)/96,y:(r.top-B.top)/96,w:r.width/96,h:r.height/96}};
  const kind=DL.L[deck.slides[i].layout].k=='cover'?'cover':'page',key=lk.t.id+kind+lk.v+JSON.stringify(lk.c);cache[key]??=await png(e.querySelector('.art').innerHTML,1280,720);sl.background={data:cache[key]};
  for(const n of e.querySelectorAll('.ct *')){const s=getComputedStyle(n);if(s.display=='none'||s.visibility=='hidden')continue;
   if(n.matches('.tk')){const l=getComputedStyle(n,'::before'),k=box(n);sl.addShape('rect',{x:k.x,y:k.y+(parseFloat(l.top)||0)/96,w:parseFloat(l.width)/96||k.w,h:Math.max(1,parseFloat(l.height)||2)/96,fill:{color:col(l.backgroundColor).hex}})}
   if(n.matches('svg')){const r=n.getBoundingClientRect();if(!r.width)continue;const q=n.cloneNode(true);q.setAttribute('xmlns','http://www.w3.org/2000/svg');q.setAttribute('width',r.width);q.setAttribute('height',r.height);q.setAttribute('style','color:'+s.color+';fill:'+s.fill);sl.addImage({data:await png(new XMLSerializer().serializeToString(q),r.width,r.height,2),...box(n)});continue}
   if(n.matches('img')){const r=n.getBoundingClientRect();try{await n.decode();const c=document.createElement('canvas');c.width=r.width*1.5;c.height=r.height*1.5;const k=Math.max(c.width/n.naturalWidth,c.height/n.naturalHeight),w=n.naturalWidth*k,h=n.naturalHeight*k;c.getContext('2d').drawImage(n,(c.width-w)/2,(c.height-h)/2,w,h);sl.addImage({data:c.toDataURL('image/jpeg',.88),...box(n)})}catch{}continue}
   const f=col(s.backgroundColor==='rgba(0, 0, 0, 0)'&&/gradient/.test(s.backgroundImage)&&n.matches('.bx')?s.getPropertyValue('--card').trim():s.backgroundColor),bw=parseFloat(s.borderLeftWidth)||0,bc=col(s.borderLeftColor),bt=parseFloat(s.borderTopWidth)||0,b=box(n);
   /* 剪裁形狀（六角、斜切、緞帶、箭頭）→ 圖片 */
   const cp=s.clipPath.match(/^polygon\((.*)\)$/);const ra=parseFloat(s.borderTopLeftRadius)||0;
   if(n.matches('.bx')&&ra>40&&!/%/.test(s.borderTopLeftRadius)&&(parseFloat(s.borderBottomLeftRadius)||0)<20){const w=n.offsetWidth,h=n.offsetHeight,R=Math.min(ra,w/2,h),ln=col(s.borderTopColor),bb=parseFloat(s.borderBottomWidth)||0,o=bt/2,A=`M${o} ${h-o}V${R}A${R-o} ${R-o} 0 0 1 ${R} ${o}H${w-R}A${R-o} ${R-o} 0 0 1 ${w-o} ${R}V${h-o}Z`;sl.addImage({data:await png(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><path d="${A}" fill="#${f.hex}" fill-opacity="${f.a}" stroke="#${ln.hex}" stroke-opacity="${bt?ln.a:0}" stroke-width="${bt}"/><path d="M0 ${h-bb}H${w}V${h}H0Z" fill="#${col(s.borderBottomColor).hex}" fill-opacity="${bb?1:0}"/></svg>`,w,h,2),...b})}else if(cp&&f.a>.02){const w=n.offsetWidth,h=n.offsetHeight,cv=(t,z)=>[...t.replace(/calc|[()]/g,'').matchAll(/([-+]?)\s*([\d.]+)(%|px)?/g)].reduce((v,m)=>v+(m[1]=='-'?-1:1)*(m[3]=='%'?+m[2]*z/100:+m[2]),0),pt=cp[1].split(',').map(t=>{const m=t.trim().match(/^(calc\(.*?\)|\S+)\s+(.+)$/);return cv(m[1],w).toFixed(1)+' '+cv(m[2],h).toFixed(1)});sl.addImage({data:await png(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><path d="M${pt.join('L')}Z" fill="#${f.hex}" fill-opacity="${f.a}"/></svg>`,w,h,2),...b})}else{
   const sd=['Top','Right','Bottom','Left'].map(k=>[parseFloat(s['border'+k+'Width'])||0,col(s['border'+k+'Color'])]),one=sd.some(v=>v[0]!=sd[0][0]);if(one&&!b.rotate&&!n.matches('i,svg,img,.bars'))sd.forEach(([w,k],j)=>{if(w>0&&k.a>.05)sl.addShape('rect',{x:j==1?b.x+b.w-w/96:b.x,y:j==2?b.y+b.h-w/96:b.y,w:j%2?w/96:b.w,h:j%2?b.h:w/96,fill:{color:k.hex}})});
   if(b.w>0&&b.h>0&&(f.a>.02||(bw>0&&!one&&n.matches('.bx,.y-bd')))){const rr=parseFloat(s.borderTopLeftRadius)||0,pcn=/%/.test(s.borderTopLeftRadius),o=pcn||n.dataset.shape=='o',opt={...b,fill:f.a>.02?{color:f.hex,transparency:Math.round((1-f.a)*100)}:{type:'none'}};if(bw>0&&!one)opt.line={color:bc.hex,width:bw*.75};if(!o&&rr>2)opt.rectRadius=Math.min(rr/96,b.h/2,b.w/2);sl.addShape(o?'ellipse':rr>2?'roundRect':'rect',opt)}
   }
   if(n.matches('.tx,.nb,.pc,.tmv')&&n.textContent.trim()){const head=n.matches('.ti,.h1,.h2,.h3,.huge,.bigv,.nb,.tmv,.qx'),L=parseFloat(s.paddingLeft)||0,T0=parseFloat(s.paddingTop)||0,mid=n.matches('.nb');const vt=/vertical/.test(s.writingMode);sl.addText(n.textContent,{...(vt&&{vert:'eaVert'}),...(b.rotate&&{rotate:b.rotate}),...(+s.opacity<1&&{transparency:Math.round((1-s.opacity)*100)}),x:b.x+L/96-(mid?.1:0),y:b.y+(mid?0:T0/96),w:b.w-L/96+(mid?.2:.12),h:mid?b.h:Math.max(.2,b.h-T0/96),margin:0,fontFace:F.o[head?0:1],fontSize:Math.round(parseFloat(s.fontSize)*.75*10/F.s*(F.s>1.05?1.02:1))/10,bold:+s.fontWeight>=600||(head&&F.w<600),color:col(s.color).hex,align:mid||s.textAlign=='center'?'center':s.textAlign=='right'?'right':'left',valign:mid?'middle':'top',lineSpacingMultiple:Math.min(1.4,Math.max(.9,parseFloat(s.lineHeight)/parseFloat(s.fontSize)*.8)),wrap:true})}}
  if(deck.slides[i].notes)sl.addNotes(deck.slides[i].notes)}
 W.innerHTML='';return P.write({outputType:'blob'})}
async function print(deck){const p=document.getElementById('print');p.innerHTML='';p.style.cssText='display:block;position:fixed;left:0;top:0;width:1280px;opacity:0;pointer-events:none;z-index:-9';deck.slides.forEach((_,i)=>{const d=document.createElement('div');d.className='pg';d.style.cssText='position:relative;width:1280px;height:720px;overflow:hidden';const s=DL.renderSlide(deck,i);d.append(s);p.append(d);DL.fit(s)});await ready();p.querySelectorAll('.sl').forEach(DL.fit);p.style.cssText='';window.print();setTimeout(()=>p.innerHTML='',1500)}
/* AI 接力包：規格＋可用選項＋目前內容，AI 回 JSON 就能貼回來 */
function aiPack(deck,topic=''){const slim=JSON.parse(JSON.stringify(deck));let im=0;slim.slides.forEach(s=>{if(s.data.imgs)s.data.imgs=s.data.imgs.map(v=>v&&v.startsWith('data:')?(im++,null):v)});const li=(o)=>Object.entries(o).map(([k,v])=>`${k}（${v.n||v}）`).join('、'),by={};TL.T.forEach(t=>(by[t.cat]??=[]).push(`${t.id}（${t.n}）`));/* 每類最多列 25 款，間隔取樣，避免接力包太長；目前用的款式本來就在簡報 JSON 裡 */
 for(const k in by){const a=by[k],n=a.length;if(n>25)by[k]=Array.from({length:25},(_,i)=>a[Math.floor(i*n/25)]).concat(`…共 ${n} 款`)}
return`# 簡報接力包：請接手完成這份簡報

你是簡報設計師兼內容編輯。下面有這份簡報目前的內容，以及你可以使用的版型、模板與動效。請完成任務，並只回傳一個 JSON 程式碼區塊，我會把它貼回「簡報配配看」網站自動產生畫面。

## 我的任務
${topic.trim()||'把目前的內容補完整、修順，並視需要增加頁面。（可以把這行改成你的主題、對象、時間長度）'}

## 規則
1. 只輸出一個 \`\`\`json 區塊，格式與「目前的簡報」相同，不要加註解。
2. 使用繁體中文與台灣用語。一頁只講一個重點，不放空話。
3. 字數上限：封面 title 18 字、內頁 title 20 字、項目 t 12 字、項目 d 28 字、body 90 字。詳細說明放在 notes（講稿）。
4. 數據不可捏造；不確定就寫「待補」，並在 notes 註明需要查證。
5. 版型要有變化，連續兩頁不要用同一種。第一頁用 cover，最後一頁用 end。
6. 沒有指定時，保留原本的 theme 與 look。想改風格，只能從下方清單挑代號。
7. imgs 一律填 []，圖片由我自己放；需要什麼圖請寫在 notes。

## 版型（layout）
items 欄位：t＝標題、d＝說明、v＝數值（字串）。
${Object.entries(DL.L).map(([k,v])=>`- ${k}：${v.n}。欄位 ${[...v.f,v.it&&`items[${v.min}～${v.max} 個，用 ${[...v.it].join('/')}]`,v.rows&&'rows（二維陣列，第一列是表頭）',v.im&&'imgs',v.ans&&'answer（正解索引，從 0 算）',k=='discuss'&&'minutes（倒數分鐘）'].filter(Boolean).join('、')}`).join('\n')}

## 整體設定
- theme 模板：
${Object.entries(by).map(([k,v])=>`  - ${k}：${v.join('、')}`).join('\n')}
- look 可覆寫：palette 配色、font 字型、st 版面骨架、ar 項目排法、rh 頁面節奏、card 卡片、ti 標題樣式、fx 背景特效、tr 轉場、en 進場、level 特效強度（0.3～2）、size 字級（0.7～1.4）。沒寫就用模板預設。
  - font：${li(TL.F)}
  - st 版面骨架（標題放哪）：${li(DL.ST)}
  - ar 項目排法（卡片怎麼排）：${li(DL.AR)}
  - rh 頁面節奏（底色怎麼換）：${li(DL.RH)}
  - card：${li(DL.CARDS)}
  - ti：${li(DL.TITLES)}
  - fx：${li(FL.FX)}
  - tr：${li(FL.TR)}
  - en：${li(FL.EN)}
  - palette：任何模板代號，或 ${Object.entries(TL.PAL).filter(([,v])=>!v.t).map(([k,v])=>`${k}（${v.n}）`).join('、')}
- 單頁也能加 "theme"、"st"、"ar"、"fx"、"tr"、"en" 來覆寫整份設定。
- step：true 代表每按一下出現一個重點。
${im?`\n注意：有 ${im} 張圖片因檔案太大沒有附上，貼回時會依頁次自動補回；請不要調動有圖片那幾頁的順序。\n`:''}
## 目前的簡報
\`\`\`json
${JSON.stringify(slim,null,1)}
\`\`\`
`}
const parse=t=>{const m=[...t.matchAll(/```(?:json)?\s*([\s\S]*?)```/g)].map(x=>x[1]).filter(x=>/slides|layout/.test(x));let s=m.length?m[m.length-1]:t;const a=s.search(/[{[]/),b=Math.max(s.lastIndexOf('}'),s.lastIndexOf(']'));if(a<0||b<a)throw Error('沒有找到 JSON 內容');s=s.slice(a,b+1);try{return DL.clean(JSON.parse(s))}catch(e){try{return DL.clean(JSON.parse(s.replace(/,\s*([}\]])/g,'$1')))}catch{throw Error('JSON 格式有誤：'+e.message)}}};
/* 大綱文字 → 簡報 */
function outline(txt,base){const S=[];let cur=null,title='';const it=l=>{const m=l.match(/^(.{1,24}?)[：:]\s*(.+)$/);return m?{t:m[1],d:m[2]}:{t:l,d:''}};
 for(const raw of txt.split(/\r?\n/)){const l=raw.trim();if(!l)continue;let m;if(m=l.match(/^#\s+(.+)/)){if(!title){title=m[1];S.push(cur={layout:'cover',data:{title,sub:''},b:[],i:[]})}else S.push(cur={layout:'section',data:{title:m[1],sub:'',kicker:''},b:[],i:[]})}else if(m=l.match(/^#{2,6}\s+(.+)/))S.push(cur={data:{title:m[1]},b:[],i:[]});else{const b=l.match(/^(?:[-*•‧・]|\d+[.、)])\s*(.+)/);if(!cur||(!b&&!raw.startsWith(' ')&&!/#/.test(txt)&&cur.i.length))S.push(cur={data:{title:b?'重點':l},b:[],i:[]}),b&&cur.i.push(it(b[1]));else b?cur.i.push(it(b[1])):cur.b.push(l)}}
 let last='';const out=[];for(const s of S){if(s.layout){s.data.sub=[...s.b,...s.i.map(x=>x.t)].join('　').slice(0,80);out.push({layout:s.layout,data:s.data,notes:''});last=s.layout;continue}
  const all=s.i;if(!all.length){out.push({layout:'text',data:{title:s.data.title,body:s.b.join('\n')},notes:''});last='text';continue}
  for(let k=0;k<all.length;k+=6){const a=all.slice(k,k+6),n=a.length,op=n==1?['bullets']:n==2?['two','bullets']:n==3?['cards','bullets']:n==4?['grid','cards','bullets']:['bullets','grid'],ly=op.find(x=>x!=last)||op[0];last=ly;out.push({layout:ly,data:{title:s.data.title+(k?'（續）':''),items:a},notes:s.b.join('\n')})}}
 if(!out.length)throw Error('沒有讀到內容');if(out[0].layout!='cover')out.unshift({layout:'cover',data:{title:title||out[0].data.title,sub:''},notes:''});out.push({layout:'end',data:{title:'謝謝聆聽',sub:'歡迎提問與交流'},notes:''});return DL.clean({...base,title:title||out[0].data.title,slides:out})}
window.EX={save,fname,html,pptx,print,aiPack,parse,outline};}
