const S=[];
const INFO={
"الفاتحة":["مكية","حوار بين العبد وربه: ثناء، ثم عهد «إياك نعبد»، ثم دعاء بالهداية. تدبّر: ما أحوجك للهداية في كل ركعة."],
"الإخلاص":["مكية","تعريف بالله: أحد، صمد تقصده الخلائق في حوائجها، لا والد ولا ولد ولا نظير. تدبّر: توحيد صافٍ يُغني عن كل تعلّق."],
"الفلق":["مكية","استعاذة برب الفلق من شر المخلوقات والليل والسحر والحسد. تدبّر: الذي يفلق الظلمة بالنور قادر على كشف كل شدة."],
"الناس":["مكية","تحصين من وسوسة الخنّاس بثلاث صفات: ربّ الناس، ملك الناس، إله الناس. تدبّر: رعاية وحكم وعبادة تجتمع لله وحده."],
"الكوثر":["مكية","عطاء الله الكثير، وشكره بالصلاة والنحر، ومبغضك هو المقطوع. تدبّر: النعمة تُقابَل بالشكر العملي."],
"العصر":["مكية","الزمن رأس مالك، والنجاة بأربع: إيمان، عمل صالح، تواصٍ بالحق، تواصٍ بالصبر. تدبّر: لا نجاة فردية بلا مجتمع صالح."],
"الكافرون":["مكية","براءة من الشرك ووضوح في العقيدة مع احترام: لكم دينكم ولي دين. تدبّر: الثبات على المبدأ دون عدوان."],
"النصر":["مدنية","النصر يُقابَل بالتسبيح والاستغفار لا بالغرور. تدبّر: كلما عظمت النعمة زاد التواضع."],
"المسد":["مكية","العداوة للحق لا يغني عنها مال ولا نسب. تدبّر: القرابة لا تنفع بلا إيمان."],
"قريش":["مكية","نعمة الرزق والأمن توجب عبادة رب هذا البيت. تدبّر: اذكر نعمة الأمن والطعام كل يوم."],
"الفيل":["مكية","حماية الله لبيته وإبطال كيد المعتدين بما لا يخطر على بال. تدبّر: القوة المادية ضعيفة أمام قدرته."],
"الماعون":["مكية","الدين ليس شعائر فقط: إكرام اليتيم وإطعام المسكين والإخلاص في الصلاة. تدبّر: العبادة تظهر آثارها في السلوك."],
"الهمزة":["مكية","ذمّ الهمز واللمز وجمع المال ظنًا أنه يخلّد صاحبه. تدبّر: المال وسيلة لا خلود."]};
Object.assign(INFO,{"الشمس":["مكية",""],"الليل":["مكية",""],"الضحى":["مكية",""],"الشرح":["مكية",""],"التين":["مكية",""],"العلق":["مكية",""],"القدر":["مكية",""],"البينة":["مدنية",""],"الزلزلة":["مدنية",""],"العاديات":["مكية",""],"القارعة":["مكية",""],"التكاثر":["مكية",""]});
const LG={q:["قلقلة","#2f74c9"],m:["مدّ","#e8552a"],g:["غنّة","#3a8a1e"],i:["إدغام","#8f9096"],b:["إقلاب","#3a8a1e"],z:["إظهار","#9aa5a0"],k:["إخفاء","#3a8a1e"],s:["ميم ساكنة","#3a8a1e"]};
// دليل الألوان (نفس ترتيب مصحف التجويد الملوّن)
const TJL=[["lz","مدّ لازم ٦ حركات"],["mt","مدّ واجب متصل ٤–٥"],["mj","مدّ جائز ٢/٤/٦ (منفصل وعارض)"],["gn","إخفاء ومواضع الغنّة"],["gr","إدغام وما لا يُلفظ"],["ql","قلقلة"],["ra","تفخيم الراء"]];
function legendHtml(){return TJL.map(([k,n])=>`<span class="lg"><i style="background:var(--tj-${k})"></i>${n}</span>`).join("")}
const $=id=>document.getElementById(id);
const AR=n=>String(n).replace(/\d/g,d=>"٠١٢٣٤٥٦٧٨٩"[d]);
const norm=w=>w.replace(/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g,"").replace(/[أإآٱءا]/g,"").replace(/[ىئ]/g,"ي").replace(/ة/g,"ه").replace(/ؤ/g,"و");
function lev(a,b){const m=a.length,n=b.length,d=[];for(let i=0;i<=m;i++)d[i]=[i];for(let j=1;j<=n;j++)d[0][j]=j;
for(let i=1;i<=m;i++)for(let j=1;j<=n;j++)d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]===b[j-1]?0:1));return d[m][n];}
const cf=w=>w.replace(/[ظذثط]/g,c=>({ظ:"ض",ذ:"ز",ث:"س",ط:"ت"})[c]);
const same=(a,b)=>{if(a===b)return true;const m=Math.min(a.length,b.length),x=typeof cfg==="undefined"||cfg.sx==null?1:cfg.sx;
 if(x===0)return m>=6&&lev(a,b)<=1;
 if(x===2){a=cf(a);b=cf(b);if(a===b)return true;return (m>=4&&lev(a,b)<=1)||(m>=6&&lev(a,b)<=2)}
 return (m>=4&&lev(a,b)<=1)||(m>=7&&lev(a,b)<=2)};
const G=[];S.forEach((s,si)=>{let i=0;s.a.forEach((t,ai)=>t.split(" ").forEach(w=>G.push({n:norm(w),s:si,a:ai,i:i++})))});
const BSM="بسم الله الرحمن الرحيم".split(" ").map(norm);
const ld=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d}};
const sv=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const dk=d=>new Date(d-d.getTimezoneOffset()*6e4).toISOString().slice(0,10),today=()=>dk(new Date());
let cfg=Object.assign({theme:"auto",fs:30,goal:100,tj:true},ld("tilawati-cfg",{})),stats=ld("tilawati-stats",{days:{},total:0}),best=ld("tilawati-best",{}),weak=ld("tilawati-weak",{});
let tStart=0,auto=true,locked=false,base=0,skipN=0,cur=0,ay=-1,words=[],st=[],ptr=0,mode="read",listening=false,rec=null,finals="",finBase="",done=true;
$("legend").innerHTML=legendHtml();
// أحكام التجويد المبسّطة (تُستنتج من النص نفسه)
// التعرّف على السورة من أول كلمات التلاوة
function fillSel(){$("sel").innerHTML=S.map((s,i)=>`<option value="${i}">${s.n}</option>`).join("");$("sel").value=cur;
$("ay").innerHTML='<option value="-1">السورة كاملة</option>'+S[cur].a.map((_,i)=>`<option value="${i}">الآية ${AR(i+1)}</option>`).join("");$("ay").value=ay;}
function load(i,keepAy,keepRec){if(!keepRec||i!==cur){hideFix();told={};pend=new Set()}if(!keepRec){endSession();stop();pStop(1)}cur=i;if(!keepAy)ay=-1;base=0;skipN=0;words=[];
 S[i].a.forEach((t,ai)=>{if(ay>=0&&ai!==ay)return;const p=t.split(" ");p.forEach((w,k)=>words.push({t:w,n:norm(w),a:ai,r:rules(w,p[k+1]||""),nx:p[k+1]||"",pv:p[k-1]||"",f:k===0}));});
 fillSel();st=words.map(()=>"");ptr=0;finals="";$("res").textContent="";$("msg").textContent="";$("mis").innerHTML="";draw();}
function start(){const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
 if(!SR){$("msg").textContent="المتصفح لا يدعم التعرف على الصوت. افتح الرابط في Chrome أو Edge أو Safari.";return}
 if(auto){locked=false;words=[];skipN=0}base=auto?0:base;st=words.map(()=>"");ptr=base;finals="";finBase="";done=false;$("res").textContent="";$("mis").innerHTML="";
 rec=new SR();rec.lang=cfg.lang||"ar-EG";rec.continuous=true;rec.interimResults=true;
 rec.onresult=e=>{if(!listening)return;let f="",it="";for(let i=0;i<e.results.length;i++){const t=e.results[i][0].transcript;if(e.results[i].isFinal)f+=" "+t;else it+=" "+t}
  finals=(finBase+" "+f).trim();handle((finals+" "+it).trim().split(/\s+/))};
 rec.onerror=e=>{if(e.error==="not-allowed"||e.error==="service-not-allowed"){$("msg").textContent="لازم تسمح للمتصفح باستخدام الميكروفون، وافتح الصفحة في تبويب مستقل.";stop()}
  else if(e.error==="network"){$("msg").textContent="التعرّف على الصوت محتاج إنترنت. تأكد من الاتصال وجرّب تاني.";stop()}
  else if(e.error==="audio-capture"){$("msg").textContent="مش لاقي ميكروفون شغّال على الجهاز.";stop()}};
 rec.onend=()=>{if(listening){finBase=finals;try{rec.start()}catch(e){}}};
 try{rec.start();listening=true;wlOn();tStart=Date.now();$("tmr").lastChild.textContent="٠٠:٠٠";document.body.classList.add("listening");$("mic").textContent="⏹️";$("mic").setAttribute("aria-label","إيقاف");$("mic").className="btn rec";$("msg").textContent=auto?"أنا أسمعك… ابدأ التلاوة من أي سورة.":"جارٍ الاستماع… ابدأ التلاوة.";draw()}catch(e){$("msg").textContent="تعذر تشغيل الميكروفون."}}
function stop(){listening=false;wlOff();try{rec&&rec.stop()}catch(e){}rec=null;document.body.classList.remove("listening");$("mic").textContent="🎙️";$("mic").setAttribute("aria-label","ابدأ التلاوة");$("mic").className="btn main"}
function streakN(){let s=0,d=new Date();if(!stats.days[dk(d)])d.setDate(d.getDate()-1);while(stats.days[dk(d)]){s++;d.setDate(d.getDate()-1)}return s}
function applyCfg(){const r=document.documentElement;cfg.theme==="auto"?r.removeAttribute("data-theme"):r.dataset.theme=cfg.theme;
 [...$("th").children].forEach(b=>b.classList.toggle("on",b.dataset.t===cfg.theme));$("fsr").value=cfg.fs;$("gr").value=cfg.goal;$("fv").textContent=AR(cfg.fs);$("gv").textContent=AR(cfg.goal)+" كلمة";$("tjc").checked=cfg.tj;sv("tilawati-cfg",cfg);showStreak();if(words.length||!auto)draw()}
$("mic").onclick=()=>listening?(endSession(),draw()):start();
$("reset").onclick=()=>{endSession();stop();if(auto){locked=false;words=[];$("msg").textContent=""}else load(cur,true);draw();$("res").textContent="";$("mis").innerHTML=""};
$("nav").onclick=e=>{const b=e.target.closest("button");if(b)show(b.dataset.v)};
$("am").onclick=e=>{const b=e.target.closest("button");if(!b)return;endSession();stop();auto=b.dataset.a==="1";[...$("am").children].forEach(x=>x.classList.toggle("on",x===b));$("manual").hidden=auto;locked=false;
 if(auto){words=[];st=[];ptr=0;base=0;$("res").textContent=$("msg").textContent=$("mis").innerHTML="";draw()}else load(cur)};
$("mode").onclick=e=>{const b=e.target.closest("button");if(!b)return;mode=b.dataset.m;[...$("mode").children].forEach(x=>x.classList.toggle("on",x===b));draw()};
$("text").onclick=e=>{const w=e.target.closest(".w");if(w&&mode==="hide")w.classList.add("peek")};
$("sel").onchange=e=>load(+e.target.value);$("ay").onchange=e=>{ay=+e.target.value;load(cur,true)};
$("q").oninput=e=>renderLib(e.target.value);
$("lib").onclick=e=>{const b=e.target.closest(".li");if(!b)return;auto=false;[...$("am").children].forEach(x=>x.classList.toggle("on",x.dataset.a==="0"));$("manual").hidden=false;load(+b.dataset.i);show("rec")};
$("th").onclick=e=>{const b=e.target.closest("button");if(b){cfg.theme=b.dataset.t;applyCfg()}};
$("fsr").oninput=e=>{cfg.fs=+e.target.value;applyCfg()};$("gr").oninput=e=>{cfg.goal=+e.target.value;applyCfg()};$("tjc").onchange=e=>{cfg.tj=e.target.checked;applyCfg()};
let wp=0;$("wipe").onclick=()=>{if(!wp){wp=1;$("wipe").textContent="اضغط مرة أخرى للتأكيد";return}
 stats={days:{},total:0};best={};weak={};rev={};hist=[];bm=[];ayw={};delete cfg.last;
 ["tilawati-stats","tilawati-best","tilawati-weak","tilawati-rev","tilawati-hist","tilawati-bm","tilawati-ayw","tilawati-tjw","tilawati-vox","tilawati-mast","tilawati-quiz"].forEach(k=>{try{localStorage.removeItem(k)}catch(e){}});sv("tilawati-cfg",cfg);wp=0;tjw={};vox={};mast={};quizStat={tot:0,ok:0,by:{}};syncVox();$("wipe").textContent="تم المسح ✓";showStreak();renderDue();renderBmk()};
// ===== v3: كل السور، مساعد التجويد، واجهة =====
const NAMES="الفاتحة البقرة آل_عمران النساء المائدة الأنعام الأعراف الأنفال التوبة يونس هود يوسف الرعد إبراهيم الحجر النحل الإسراء الكهف مريم طه الأنبياء الحج المؤمنون النور الفرقان الشعراء النمل القصص العنكبوت الروم لقمان السجدة الأحزاب سبأ فاطر يس الصافات ص الزمر غافر فصلت الشورى الزخرف الدخان الجاثية الأحقاف محمد الفتح الحجرات ق الذاريات الطور النجم القمر الرحمن الواقعة الحديد المجادلة الحشر الممتحنة الصف الجمعة المنافقون التغابن الطلاق التحريم الملك القلم الحاقة المعارج نوح الجن المزمل المدثر القيامة الإنسان المرسلات النبأ النازعات عبس التكوير الانفطار المطففين الانشقاق البروج الطارق الأعلى الغاشية الفجر البلد الشمس الليل الضحى الشرح التين العلق القدر البينة الزلزلة العاديات القارعة التكاثر العصر الهمزة الفيل قريش الماعون الكوثر الكافرون النصر المسد الإخلاص الفلق الناس".split(" ").map(s=>s.replace("_"," "));
const RD={
q:{n:"قلقلة",l:"ق ط ب ج د",d:"اضطراب خفيف في الحرف الساكن من حروف «قطب جد» حتى يُسمع له نبرة.",t:"انبر الحرف بلا حركة واضحة؛ وتقوى عند الوقف."},
m:{n:"مدّ",l:"",d:"إطالة الصوت بحرف المد، ويختلف مقداره بحسب سببه: طبيعي حركتان، متصل ومنفصل ٤–٥، لازم ٦ حركات.",t:"أطِل الصوت ولا تقطعه قبل مقداره."},
g:{n:"غنّة",l:"ن م (مشددتان)",d:"صوت لطيف يخرج من الخيشوم في النون والميم المشددتين، ومقدارها حركتان.",t:"أمسك الصوت في الأنف مقدار حركتين."},
i:{n:"إدغام",l:"ي ر م ل و ن",d:"إدخال النون الساكنة أو التنوين فيما بعدهما من حروف «يرملون»؛ بغنة في «ينمو» وبلا غنة في اللام والراء.",t:"لا تُظهر النون؛ اندمج في الحرف التالي."},
b:{n:"إقلاب",l:"ب",d:"قلب النون الساكنة أو التنوين ميمًا مخفاة عند الباء مع غنة.",t:"أطبق الشفتين بلطف مع غنة حركتين."},
z:{n:"إظهار",l:"ء ه ع ح غ خ",d:"نطق النون الساكنة أو التنوين واضحة عند حروف الحلق بلا غنة.",t:"انطق النون صافية بلا غنة."},
k:{n:"إخفاء",l:"ت ث ج د ذ ز س ش ص ض ط ظ ف ق ك",d:"نطق النون الساكنة أو التنوين بصفة بين الإظهار والإدغام، مع غنة.",t:"أخفِ النون بغنة قريبة من مخرج الحرف التالي."},
s:{n:"ميم ساكنة",l:"ب (إخفاء)، م (إدغام)، وباقي الحروف (إظهار)",d:"إخفاء شفوي عند الباء، وإدغام مثلين صغير عند الميم، وإظهار شفوي عند باقي الحروف.",t:"أطبق الشفتين بلطف عند الباء مع غنة، وأدغم الميمين، وأظهر الميم صافية عند الباقي."}};
const WSY={q:"اجعل القلقلة نبرة خفيفة عند السكون، ولا تُحرّك الحرف بحركة كاملة.",m:"أعطِ المد مقداره، فلا تقطعه ولا تزد عليه، واجعل مدّك في المواضع المتشابهة واحدًا.",g:"الغنة صفة لازمة للنون والميم المشددتين، فأعطها حقها حركتين من غير مبالغة.",i:"في الإدغام اجعل الحرفين حرفًا واحدًا مشددًا، وانتبه إلى ما فيه غنة وما لا غنة فيه.",b:"اقلب النون ميمًا خفيفة مع إطباق الشفتين برفق، وأمسِك الغنة.",z:"الإظهار أن تُخرج النون من مخرجها صافية عند حروف الحلق، دون غنة زائدة.",k:"الإخفاء حالٌ بين الإظهار والإدغام، فأخفِ النون مع الغنة وقرّب لسانك من مخرج الحرف التالي دون أن تلصقه.",s:"الميم الساكنة تُخفى عند الباء، وتُدغم في الميم، وتُظهر عند غيرهما؛ فلا تُطبق الشفتين بشدة عند الإظهار."};
Object.keys(WSY).forEach(k=>{if(RD[k])RD[k].w=WSY[k]});
const IDX=new Map();
function rebuildG(){G.length=0;IDX.clear();S.forEach((s,si)=>{let i=0;s.a.forEach((t,ai)=>t.split(" ").forEach(w=>{const n=norm(w);G.push({n,s:si,a:ai,i:i++});const l=IDX.get(n);l?l.push(G.length-1):IDX.set(n,[G.length-1])}))})}
function applyQ(A){S.length=0;A.forEach((a,i)=>S.push({n:NAMES[i],a}));rebuildG();cur=0;ay=-1}
let lockSc=0,lockP=-1,prev=[],lh="";
function hint(){const H=$("hint");let r=null,w;
 if(listening&&words.length)for(let j=ptr;j<Math.min(ptr+3,words.length);j++)if(words[j].r[0]){w=words[j];r=w.r[0];break}
 if(!r){H.hidden=true;lh="";return}const k=w.t+r[0];if(k===lh)return;lh=k;H.hidden=false;H.style.borderColor=LG[r[0]][1];H.innerHTML=`<b>${w.t}</b> · ${RD[r[0]].n}: ${RD[r[0]].t}`}
function showStreak(){const t=stats.days[today()]||0,p=Math.min(1,t/cfg.goal),C=2*Math.PI*18;
 $("streak").innerHTML=`<svg width="54" height="54" viewBox="0 0 44 44"><circle cx="22" cy="22" r="18" class="rb"/><circle cx="22" cy="22" r="18" class="rf" style="stroke-dasharray:${C*p} ${C}"/></svg><div><b>🔥 ${AR(streakN())} يوم متواصل</b><small>اليوم ${AR(t)} / ${AR(cfg.goal)} كلمة · الإجمالي ${AR(stats.total)}</small></div>`}
function renderTjRules(){const ex={};
 outer:for(const s of S)for(const t of s.a){const p=t.split(" ");for(let k=0;k<p.length;k++){rules(p[k],p[k+1]||"").forEach(x=>{if(!ex[x[0]])ex[x[0]]=[p[k],s.n,p[k+1]||"",p[k-1]||"",k===0]});if(Object.keys(ex).length===Object.keys(RD).length)break outer}}
 return '<div class="card"><h3 style="margin-top:0">دليل الألوان</h3><p class="msg" style="margin:0 0 8px">التلوين على الحرف نفسه، زي مصحف التجويد الملوّن:</p><div class="legend" style="margin:0">'+legendHtml()+'</div></div><p class="msg" style="margin:6px 4px">الأحكام التي يشرحها التطبيق، مع مثال من النص:</p>'+Object.entries(RD).map(([k,r],i)=>`<div class="card tjc" style="border-right:6px solid ${LG[k][1]};animation-delay:${i*60}ms"><h3 style="margin-top:0">${r.n}</h3><p style="margin:4px 0">${r.d}</p>${r.l?`<p class="msg" style="margin:4px 0">الحروف: <b>${r.l}</b></p>`:""}<div class="tad">🎯 ${r.t}</div>${ex[k]?`<div class="exm"><span class="mw" style="color:var(--ink)">${tjHtml(ex[k][0],ex[k][2],ex[k][3],ex[k][4])}</span><small class="msg">سورة ${ex[k][1]}</small></div>`:""}</div>`).join("")}
function openSheet(i){const w=words[i];if(!w)return;
 $("shc").innerHTML=`<div class="shw">${w.t}</div>${st[i]==="wrong"?`<p class="msg" style="text-align:center">سُمعت: ${hw(heard[i])}</p>`:""}`+(w.r.length?w.r.map(x=>{const d=RD[x[0]];return `<div class="rb2" style="border-color:${LG[x[0]][1]}"><b>${d.n}</b> <small>${x[1]}</small><p>${d.d}</p><div class="tad">🎯 ${d.t}</div></div>`}).join(""):'<p class="msg">لا حكم بارز في هذه الكلمة؛ اقرأ حروفها من مخارجها الصحيحة.</p>');$("sheet").hidden=false}
$("sheet").onclick=e=>{if(e.target.id==="sheet"||e.target.closest(".x")){$("sheet").hidden=true;return}
 if(e.target.closest("[data-act]")){$("sheet").hidden=true;actClick(e);return}
 const it=e.target.closest(".erri");if(it){$("sheet").hidden=true;gotoWord(+it.dataset.i)}};
document.addEventListener("keydown",e=>{if(e.key==="Escape")$("sheet").hidden=true});
$("text").onclick=e=>{const w=e.target.closest(".w");if(!w)return;
 if(mode==="hide"&&!/\b(peek|ok|miss)\b/.test(w.className)){w.classList.add("peek");return}openSheet(+w.dataset.i)};
function importQ(txt){const A=[];let c=0;
 txt.split(/\r?\n/).forEach(l=>{const m=l.match(/^(\d+)\|(\d+)\|(.+)$/);if(!m||+m[1]>114)return;const s=m[1]-1,a=m[2]-1,tk=[];
  m[3].replace(/[\u06DE\u06E9]/g,"").split(/\s+/).forEach(w=>{if(!w)return;
   if(/^[\u06D6-\u06DC]+$/.test(w)){if(tk.length)tk[tk.length-1]+=w}else if(/[\u0621-\u063A\u0641-\u064A\u0671]/.test(w))tk.push(w)});
  (A[s]=A[s]||[])[a]=tk.join(" ");c++});
 if(c<6200||A.length!==114)return false;
 A.forEach((ar,s)=>{if(s&&s!==8){const w=ar[0].split(" ");if(w.length>4&&BSM.every((b,i)=>norm(w[i])===b))ar[0]=w.slice(4).join(" ")}});
 applyQ(A);return true}
const ban=new Set();let lastRw=[],foundUntil=0;
function detect(rw){const cs=[{c:rw,lead:0}];
 if(rw.length>4&&BSM.every((b,i)=>same(rw[i],b)))cs.push({c:rw.slice(4),lead:4});
 let b1={sc:0},b2={sc:0};
 for(const o of cs){const q=o.c.slice(0,24),seen=new Set();
  for(let a=0;a<4&&a<q.length;a++)for(const p0 of IDX.get(q[a])||[])for(let d=-1;d<=1;d++){const p=p0-a+d;if(p<0||seen.has(p)||ban.has(G[p].s))continue;seen.add(p);
   let k=p,m=0,x=0,fs=0;
   for(let i=0;i<q.length;i++){const r=q[i];
    if(k<G.length&&same(r,G[k].n)){m++;k++;if(!i)fs=.05}
    else if(i+1<q.length&&k<G.length&&same(r+q[i+1],G[k].n)){m+=2;k++;i++;if(i===1)fs=.05}
    else if(k+1<G.length&&same(r,G[k+1].n)){m++;k+=2}
    else if(k+1<G.length&&same(r,G[k].n+G[k+1].n)){m++;k+=2}
    else x++}
   const sc=m-x*.6+fs,far=Math.abs(p-b1.p)>3;if(sc>b1.sc){if(far)b2=b1;b1={sc,p,lead:o.lead}}else if(far&&sc>b2.sc)b2={sc,p}}}
 if(b1.sc<2.4)return null;
 if(b2.sc>=b1.sc-.01&&rw.length<24)return null;
 return b1}
let rawHeard={};const hw=n=>rawHeard[n]||n;
function handle(rw){rawHeard={};rw.forEach(w=>{const n=norm(w);if(n)rawHeard[n]=w});rw=rw.map(norm).filter(Boolean);lastRw=rw;
 if(auto&&(!locked||rw.length-skipN<=24)){const d=detect(rw);
  if(!d&&!locked){$("msg").textContent=rw.length<3?"أنا أسمعك…":"جارٍ التعرّف على السورة…";return}
  if(d&&(!locked||(d.p!==lockP&&d.sc>lockSc+.7))){const g=G[d.p],k=finals;load(g.s,false,true);finals=k;locked=true;base=g.i;ptr=base;skipN=d.lead;lockSc=d.sc;lockP=d.p;foundUntil=Date.now()+1100;if(cfg.teacher)say(`تعرّفتُ على السورة: ${S[g.s].n}، من الآية ${AR(g.a+1)}. ${gm("تابع","تابعي")} وأنا أسمعك.`);
   $("msg").innerHTML=`✅ ${S[g.s].n} – الآية ${AR(g.a+1)} <button class="lk" id="wrong">ليست هذه؟</button>`}}
 align(rw.slice(skipN));tlive()}
$("mic").onclick=()=>{if(listening){endSession();draw()}else{ban.clear();start()}};
$("msg").onclick=e=>{if(e.target.id!=="wrong")return;ban.add(G[lockP].s);locked=false;words=[];st=[];ptr=0;base=0;$("msg").textContent="حسنًا، أبحث من جديد…";draw();handle(lastRw)};
// ===== مميزات بريميوم: كشف الأخطاء، استماع وتكرار، مراجعة متباعدة، علامات، سجل، إنجازات =====
let rev=ld("tilawati-rev",{}),hist=ld("tilawati-hist",[]),bm=ld("tilawati-bm",[]),ayw=ld("tilawati-ayw",{}),heard={},playAyah=-1,pl=null,sheetAyah=0;
cfg.rc=cfg.rc||"alafasy";
// مصادر الصوت: كل قارئ له مصدران احتياطيان، وتُعدَّل القائمة بسهولة من هنا
const AU={alafasy:{n:"مشاري العفاسي",e:"Alafasy_128kbps",i:"ar.alafasy"},husary:{n:"محمود الحصري (مناسب للتعلّم)",e:"Husary_128kbps",i:"ar.husary"},
 minshawi:{n:"المنشاوي (مرتل، مناسب للتعلّم)",e:"Minshawy_Murattal_128kbps",i:"ar.minshawi"},basit:{n:"عبد الباسط (مرتل)",e:"Abdul_Basit_Murattal_192kbps",i:"ar.abdulbasitmurattal"},
 sudais:{n:"عبد الرحمن السديس",e:"Abdurrahmaan_As-Sudais_192kbps",i:"ar.abdurrahmaansudais"},shuraym:{n:"سعود الشريم",e:"Saood_ash-Shuraym_128kbps",i:"ar.saoodshuraym"},
 husaryM:{n:"الحصري (مجوّد)",e:"Husary_128kbps_Mujawwad",i:"ar.husarymujawwad"},minshawiM:{n:"المنشاوي (مجوّد)",e:"Minshawy_Mujawwad_192kbps",i:"ar.minshawimujawwad"},basitM:{n:"عبد الباسط (مجوّد)",e:"Abdul_Basit_Mujawwad_128kbps"},
 hudhaify:{n:"علي الحذيفي",e:"Hudhaify_128kbps",i:"ar.hudhaify"},shaatree:{n:"أبو بكر الشاطري",e:"Abu_Bakr_Ash-Shaatree_128kbps"},tablawi:{n:"محمد الطبلاوي",e:"Mohammad_al_Tablaway_128kbps"},
 ayyoub:{n:"محمد أيوب",e:"Muhammad_Ayyoub_128kbps",i:"ar.muhammadayyoub"},rifai:{n:"هاني الرفاعي",e:"Hani_Rifai_192kbps"},basfar:{n:"عبد الله بصفر",e:"Abdullah_Basfar_192kbps",i:"ar.abdullahbasfar"},ghamadi:{n:"سعد الغامدي",e:"Ghamadi_40kbps"}};
const pad=(n,w)=>String(n).padStart(w,"0"),gl=(s,a)=>S.slice(0,s).reduce((t,x)=>t+x.a.length,0)+a+1;
const auUrls=(r,s,a)=>[`https://everyayah.com/data/${AU[r].e}/${pad(s+1,3)}${pad(a+1,3)}.mp3`,...(AU[r].i?[`https://cdn.islamic.network/quran/audio/128/${AU[r].i}/${gl(s,a)}.mp3`]:[])];
const au=new Audio();au.preload="auto";
function pGo(a,k){pl.a=a;pl.k=k;pl.u=0;pl.src=auUrls(AU[$("prc").value]?$("prc").value:"alafasy",pl.s,a);au.src=pl.src[0];au.playbackRate=+$("pspd").value;au.play().catch(()=>{});
 playAyah=a;$("pstat").textContent=`الآية ${AR(a+1)} · المرة ${AR(k)} من ${AR($("prep").value)}`;draw();markPlay()}
function pStop(quiet){au.pause();pl=null;playAyah=-1;cmPlaying=-1;$("pplay").textContent="▶ استمع";if(!quiet){$("pstat").textContent="";draw()}cmMark();markPlay()}
au.onended=()=>{if(!pl)return;if(pl.k<+$("prep").value)pGo(pl.a,pl.k+1);else if(pl.a<pl.a1)pGo(pl.a+1,1);else pStop()};
au.onerror=()=>{if(!pl)return;if(pl.u<pl.src.length-1){au.src=pl.src[++pl.u];au.play().catch(()=>{})}else{pStop(true);$("pstat").textContent="تعذّر تحميل الصوت. تحقق من الاتصال بالإنترنت."}};
function curAyah(){return auto&&!locked?-1:ay>=0?ay:words[Math.min(ptr,words.length-1)].a}
$("pplay").onclick=()=>{if(pl){pStop();return}const a=curAyah();if(a<0){$("pstat").textContent="اختر سورة من تبويب السور، أو ابدأ التلاوة ليتعرّف عليها.";return}if(listening)endSession();pStart(a)};
$("pprev").onclick=()=>{if(pl){pl.a1=Math.max(pl.a1,pl.a);pGo(Math.max(0,pl.a-1),1)}};
$("pnext").onclick=()=>{if(pl){pl.a1=Math.max(pl.a1,pl.a+1);pGo(Math.min(S[pl.s].a.length-1,pl.a+1),1)}};
$("pspd").onchange=()=>{au.playbackRate=+$("pspd").value};
$("prc").onchange=()=>{cfg.rc=$("prc").value;sv("tilawati-cfg",cfg);if(pl)pGo(pl.a,1)};
// كشف الأخطاء: نسيان / كلمة مختلفة
const fl=t=>{const m=t.match(/^\u0671?[\u0621-\u064A][\u064B-\u065F\u0670\u06D6-\u06ED\u0640]*/);return m?m[0]:t.slice(0,1)};
const numH=a=>`<span class="num${bm.includes(cur+":"+a)?" bk":""}" data-a="${a}">${AR(a+1)}</span>`;
function draw(){const T=$("text"),sh=$("shd");
 if(auto&&!locked){sh.hidden=true;T.className="text";T.innerHTML='<div class="empty">🎧<br>ابدأ التلاوة من أي سورة (حتى من منتصفها، مع البسملة أو بدونها) وسأتعرّف عليها تلقائيًا.</div>';
  $("sOk").textContent=$("sMiss").textContent=$("sAll").textContent="٠";$("pb").style.width="0";syncDock([],0);prev=[];panel();hint();return}
 sh.hidden=false;sh.textContent="سورة "+S[cur].n;
 let lo=0,hi=words.length-1;
 if(words.length>120){const a=words[Math.min(ptr,words.length-1)].a;lo=-1;hi=0;words.forEach((w,i)=>{if(lo<0&&w.a>=a-1)lo=i;if(w.a<=a+3)hi=i})}
 let h=lo>0?'<div class="more">⋯</div>':"",last=-1;const eL=errList(),eN={};eL.forEach((x,k)=>eN[x]=k+1);
 const ca=words.length?words[Math.min(ptr,words.length-1)].a:-1;for(let i=lo;i<=hi;i++){const w=words[i];if(w.a!==last&&last>=0)h+=numH(last)+" ";last=w.a;
  const c=mode==="hint"&&!st[i]?fl(w.t)+'<span class="rest">'+w.t.slice(fl(w.t).length)+"</span>":(cfg.tj?(w.h||(w.h=tjHtml(w.t,w.nx,w.pv,w.f))):w.t);
  h+=`<span class="w ${st[i]} ${st[i]&&prev[i]!==st[i]?"fx":""} ${i===ptr&&listening?"cur":""} ${listening&&w.a===ca?"ca":""} ${w.a===playAyah&&pl&&pl.s===cur?"play":""}" data-i="${i}"${eN[i]?` data-e="${AR(eN[i])}"`:""}>${c}</span> `}
 h+=numH(last)+(hi<words.length-1?'<div class="more">⋯</div>':"");
 T.innerHTML=h;T.className="text"+(mode==="hide"?" hide":mode==="hint"?" hint1":"")+(cfg.tj?" tjon":"")+(Date.now()<foundUntil?" found":"");T.style.fontSize=cfg.fs+"px";prev=st.slice();
 const n=words.length-base;$("sOk").textContent=AR(st.filter(x=>x==="ok").length);$("sMiss").textContent=AR(st.filter(x=>x==="miss"||x==="wrong").length);$("sAll").textContent=AR(n);
 $("pb").style.width=Math.max(0,(ptr-base)/n*100)+"%";syncDock(eL,n);panel();hint()}
function endSession(){if(done)return;done=true;stop();hideFix();const at=ptr-base;if(at<=0)return;
 const ok=st.filter(x=>x==="ok").length,acc=Math.round(ok/at*100),full=ptr>=words.length,bad=[],nm=S[cur].n;
 stats.days[today()]=(stats.days[today()]||0)+ok;stats.total+=ok;sv("tilawati-stats",stats);
 words.forEach((w,i)=>{if(st[i]==="miss"||st[i]==="wrong"){weak[w.t]=(weak[w.t]||0)+1;bad.push(i);const k=cur+":"+w.a;ayw[k]=(ayw[k]||0)+1}});sv("tilawati-weak",weak);sv("tilawati-ayw",ayw);
 hist.unshift({d:today(),n:nm,s:cur,a:words[base].a,acc,w:at});hist.length=Math.min(hist.length,30);sv("tilawati-hist",hist);masteryUpdate(acc);
 if(at>=Math.min(words.length-base,6)){const k=nm+"|"+(ay>=0?ay:-1),b=acc>=90?Math.min((rev[k]?rev[k].b:-1)+1,4):0,d=new Date();d.setDate(d.getDate()+[1,3,7,14,30][b]);rev[k]={b,d:dk(d)};sv("tilawati-rev",rev)}
 cfg.last={s:cur,a:words[Math.min(ptr,words.length-1)].a};sv("tilawati-cfg",cfg);
 $("res").textContent=full&&acc===100?`ما شاء الله! تلاوة كاملة بدقة ${AR(acc)}٪ 🌟`:`${full?"انتهت التلاوة":"توقفت"} – الدقة ${AR(acc)}٪`;
 if(full&&ay<0&&base===0&&(best[nm]==null||acc>best[nm])){best[nm]=acc;sv("tilawati-best",best)}
 $("mis").innerHTML=bad.length?"<div>كلمات تحتاج مراجعة:</div>"+bad.map(i=>`<span class="mw">${words[i].t}${st[i]==="wrong"?`<small>سُمع: ${hw(heard[i])}</small>`:""}</span>`).join(""):"";
 const tjs=tjRecord(at);showStreak();renderDue();tEnd(acc,full,bad,tjs)}
function goManual(i,a){auto=false;[...$("am").children].forEach(x=>x.classList.toggle("on",x.dataset.a==="0"));$("manual").hidden=false;locked=false;ay=a;load(i,a>=0);show("rec")}
function startFrom(s,a){goManual(s,-1);const i=words.findIndex(w=>w.a===a);base=ptr=Math.max(0,i);st=words.map(()=>"");draw()}
function renderDue(){renderVotd();const t=today(),it=Object.entries(rev).filter(([k,v])=>v.d<=t).slice(0,6);
 let h=cfg.last&&S[cfg.last.s]?`<button class="chip" data-r="1">▶ تابع: ${S[cfg.last.s].n} · آية ${AR(cfg.last.a+1)}</button>`:"";
 h+=it.map(([k])=>{const[n,a]=k.split("|");return `<button class="chip" data-k="${k}">📚 ${n}${+a>=0?" · آية "+AR(+a+1):""}</button>`}).join("");
 $("due").innerHTML=h?`<div class="duet">${it.length?"للمراجعة اليوم":"للمتابعة"}</div>`+h:""}
$("due").onclick=e=>{const b=e.target.closest(".chip");if(!b)return;if(b.dataset.r)startFrom(cfg.last.s,cfg.last.a);else{const[n,a]=b.dataset.k.split("|");goManual(S.findIndex(s=>s.n===n),+a)}};
function renderBmk(){$("bmk").innerHTML=bm.length?"<h3>⭐ العلامات المرجعية</h3>"+bm.map(k=>{const[s,a]=k.split(":");return `<button class="chip" data-s="${s}" data-a="${a}">${S[s].n} · آية ${AR(+a+1)}</button>`}).join(""):""}
$("text").onclick=e=>{const n=e.target.closest(".num");if(n){openAyah(+n.dataset.a);return}const w=e.target.closest(".w");if(!w)return;
 if((mode==="hide"||mode==="hint")&&!/\b(peek|ok|miss|wrong)\b/.test(w.className)){w.classList.add("peek");return}openSheet(+w.dataset.i)};
$("fsb").onclick=()=>document.body.classList.toggle("focus");
document.addEventListener("keydown",e=>{if(e.key==="Escape")document.body.classList.remove("focus")});
function renderProg(){const g=cfg.goal,t=stats.days[today()]||0,cells=[];
 for(let i=34;i>=0;i--){const d=new Date();d.setDate(d.getDate()-i);const v=stats.days[dk(d)]||0;cells.push(`<i class="hm l${v?v<g/2?1:v<g?2:v<g*2?3:4:0}" title="${dk(d)}: ${v}"></i>`)}
 const W=Object.entries(weak).sort((a,b)=>b[1]-a[1]).slice(0,10),A=Object.entries(ayw).sort((a,b)=>b[1]-a[1]).slice(0,6),sn=streakN(),done2=Object.keys(best).length;
 const B=[["أول تلاوة",stats.total>0],["٧ أيام متواصلة",sn>=7],["١٠٠٠ كلمة",stats.total>=1000],["١٠ آلاف كلمة",stats.total>=1e4],["أول سورة كاملة",done2>=1],["٥ سور كاملة",done2>=5],["دقة ١٠٠٪",Object.values(best).includes(100)]];
 $("prog").innerHTML=followUp()+masteryMap()+`<div class="card"><div class="kpis"><div><b>${AR(sn)}</b>🔥 يوم متواصل</div><div><b>${AR(stats.total)}</b>كلمة إجمالًا</div><div><b>${AR(done2)}</b>سور مكتملة</div></div>
 <h3>هدف اليوم</h3><div class="prog"><i style="width:${Math.min(100,t/g*100)}%"></i></div><div class="msg" style="margin:0">${AR(t)} / ${AR(g)} كلمة</div></div>
 <div class="card"><h3 style="margin-top:0">آخر ٣٥ يومًا</h3><div class="heat">${cells.join("")}</div></div>
 <div class="card"><h3 style="margin-top:0">الإنجازات</h3>${B.map(b=>`<span class="bdg${b[1]?" on":""}">${b[1]?"🏅":"🔒"} ${b[0]}</span>`).join("")}</div>
 <div class="card"><h3 style="margin-top:0">آيات تحتاج مراجعة</h3>${A.length?A.map(([k,n])=>{const[s,a]=k.split(":");return `<button class="chip" data-s="${s}" data-a="${a}">${S[s].n} · آية ${AR(+a+1)} <small>×${AR(n)}</small></button>`}).join(""):'<p class="msg">لا أخطاء مسجّلة بعد.</p>'}
 <h3>كلمات تتعثر فيها</h3>${W.map(w=>`<span class="mw">${w[0]} <small>×${AR(w[1])}</small></span>`).join("")||'<p class="msg">—</p>'}</div>
 <div class="card"><h3 style="margin-top:0">آخر الجلسات</h3>${hist.slice(0,8).map(h=>`<div class="sess"><span>${h.n} · من آية ${AR(h.a+1)}</span><b>${AR(h.acc)}٪</b><small>${AR(h.w)} كلمة · ${h.d}</small></div>`).join("")||'<p class="msg">ابدأ أول تلاوة لتظهر هنا.</p>'}</div>`}
$("prog").onclick=e=>{const b=e.target.closest("[data-s]");if(b)startFrom(+b.dataset.s,+b.dataset.a)};
$("prc").innerHTML=Object.entries(AU).map(([k,v])=>`<option value="${k}">${v.n}</option>`).join("");$("prc").value=cfg.rc;
// ===== v6: المعلم بالمصري، قراءة المصحف، بيانات أغنى، تسميع أدق =====
const MAD=new Set([2,3,4,5,8,9,13,22,24,33,47,48,49,55,57,58,59,60,61,62,63,64,65,66,76,98,99,110]);
const place=i=>MAD.has(i+1)?"مدنية":"مكية";
const JZ=[[1,1],[2,142],[2,253],[3,93],[4,24],[4,148],[5,82],[6,111],[7,88],[8,41],[9,93],[11,6],[12,53],[15,2],[17,1],[18,75],[21,1],[23,1],[25,21],[27,56],[29,46],[33,31],[36,28],[39,32],[41,47],[46,1],[51,31],[58,1],[67,1],[78,1]];
const juzOf=(s,a)=>{let j=1;JZ.forEach((x,i)=>{if(x[0]-1<s||(x[0]-1===s&&x[1]<=a+1))j=i+1});return j};
Object.assign(INFO,{
"البقرة":["","أطول السور، تؤسس لمنهج الاستخلاف: الإيمان والتشريع وقصة بني إسرائيل، وفيها آية الكرسي وخواتيمها."],
"آل عمران":["","الثبات على الحق وبيان حقيقة التوحيد، ودروس غزوة أحد."],
"النساء":["","أحكام الأسرة والمجتمع، والعدل وحقوق الضعفاء."],
"المائدة":["","الوفاء بالعقود، وإكمال الدين، وأحكام الحلال والحرام."],
"الأنعام":["","إثبات التوحيد والرد على الشرك ببراهين من الكون والنفس."],
"يوسف":["","قصة الصبر والعفة والتمكين، وُصفت بأنها أحسن القصص."],
"الكهف":["","أربع فتن وعلاجها: الدين (أصحاب الكهف) والمال (صاحب الجنتين) والعلم (موسى والخضر) والسلطان (ذو القرنين)."],
"مريم":["","الرحمة والدعاء في قصة زكريا ومريم وعيسى وإبراهيم عليهم السلام."],
"يس":["","تقرير الرسالة والبعث والتوحيد، بأدلة من الكون وأحوال الأمم."],
"الرحمن":["","تعداد نعم الله، وتكرار «فَبِأَيِّ ءَالَآءِ رَبِّكُمَا تُكَذِّبَانِ» تذكيرًا بالشكر."],
"الواقعة":["","أحوال الناس يوم القيامة: السابقون وأصحاب اليمين وأصحاب الشمال."],
"الملك":["","التأمل في الخلق وتذكير بالملك الحق والحساب."],
"الحجرات":["","آداب المجتمع المسلم والأخوة وحسن الظن."]});
// ---- تجويد أدق: أنواع المد + أحكام الميم الساكنة
function rules(t,nx){t=t.replace(/[\u06D6-\u06DC]+$/,"");const r=[],D="\u064B-\u065F\u0670\u06D6-\u06ED\u0640",fc=w=>(w||"").replace(new RegExp("["+D+"ٱ]","g",""),"")[0]||"";
 if(/[قطبجد]\u0652/.test(t)||(!nx&&/[قطبجد][\u064B-\u065F\u0670\u06D6-\u06ED]*$/.test(t)))r.push(["q","قلقلة"]);
 const mi=t.indexOf("\u0653");
 if(mi>=0){const rest=t.slice(mi+1).replace(new RegExp("^["+D+"]*"),""),c=rest[0]||"",dc=(rest.slice(1).match(new RegExp("^["+D+"]*"))||[""])[0];
  let l="مدّ";if(/^[يه]\u064E?\u0640?\u0670\u0653/.test(t))l="مدّ منفصل";else if(!c){if(nx&&/^[ءأإؤئ]/.test(nx.replace(/^ٱ/,"")))l="مدّ منفصل"}
  else if(/[ءأإؤئ]/.test(c))l="مدّ متصل";else if(/[\u0651\u0652]/.test(dc))l="مدّ لازم";r.push(["m",l])}
 if(/[نم]\u0651/.test(t))r.push(["g","غنّة"]);
 if(nx&&(/[\u064B-\u064D][\u06E2\u06ED]?[اى]?$/.test(t)||/ن[\u0652\u06E2]?$/.test(t))){const c=fc(nx);
  const k="يمنو".includes(c)?["i","إدغام بغنة"]:"لر".includes(c)?["i","إدغام بلا غنة"]:c==="ب"?["b","إقلاب"]:"ءأإهعحغخ".includes(c)?["z","إظهار"]:["k","إخفاء"];
  r.push([k[0],k[1]+" ("+c+")"])}
 if(nx&&/م\u0652?$/.test(t)&&t.length>1){const c=fc(nx);r.push(["s",c==="ب"?"إخفاء شفوي":c==="م"?"إدغام مثلين صغير":"إظهار شفوي"])}
 return r}
// ===== تلوين التجويد على مستوى الحرف (زي مصحف التجويد الملوّن) =====
const TJM="\u064B-\u065F\u0670\u06D6-\u06ED\u0640",TJR=new RegExp("[^"+TJM+"]["+TJM+"]*","g"),TJS=/\u0652/,TJV=/[\u064B-\u0650\u0656\u0657\u0670]/,
 tjFc=x=>(x||"").replace(new RegExp("["+TJM+"ٱ]","g"),"")[0]||"",
 nsEnd=w=>{const c=(w||"").replace(/[\u06D6-\u06DC]+$/,"");return !!c&&(/[\u064B-\u064D][\u06E2\u06ED]?[اى]?$/.test(c)||/ن[\u0652\u06E2]?$/.test(c))};
function tjHtml(t,nx,pv,first){
 const cs=t.match(TJR);if(!cs)return t;
 const n=cs.length,L=cs.map(c=>({b:c[0],m:c.slice(1)})),cls=new Array(n).fill(""),stop=!nx,tc=t.replace(/[\u06D6-\u06DC]+$/,"");
 const mad=(rules(t,nx).find(x=>x[0]==="m")||[])[1];
 // مدّ بعلامة المد
 L.forEach((x,k)=>{if(x.m.includes("\u0653"))cls[k]=(!"اويى".includes(x.b)||mad==="مدّ لازم")?"lz":mad==="مدّ متصل"?"mt":"mj"});
 // مدّ عارض للسكون في آخر الآية
 if(stop&&n>=3){const k=n-2,x=L[k],p=L[k-1];
  if(!cls[k]&&!x.m.replace(/\u0640/g,"")&&((x.b==="ي"&&/\u0650/.test(p.m))||(x.b==="و"&&/\u064F/.test(p.m))||(x.b==="ا"&&/\u064E/.test(p.m)))&&!/[\u064B-\u064D]/.test(L[n-1].m))cls[k]="mj"}
 // ما لا يُلفظ: ألف الوصل، لام الشمسية، الألف المحذوفة
 L.forEach((x,k)=>{if(cls[k])return;
  if(/[\u06DF\u06E0]/.test(x.m))cls[k]="gr";
  else if(x.b==="ٱ"&&(k>0||!first))cls[k]="gr";
  else if(x.b==="ل"&&k>0&&L[k-1].b==="ٱ"&&!/[\u064B-\u0652\u0670]/.test(x.m)&&k+1<n&&L[k+1].m.includes("\u0651"))cls[k]="gr"});
 // نون ساكنة/تنوين في آخر الكلمة
 const c1=tjFc(nx);
 if(nx&&nsEnd(t)){let ni=-1;for(let k=n-1;k>=Math.max(0,n-2);k--)if(/[\u064B-\u064D]/.test(L[k].m)){ni=k;break}
  if(ni<0&&L[n-1].b==="ن")ni=n-1;
  if(ni>=0&&!cls[ni]){if("يمنولر".includes(c1))cls[ni]="gr";else if(!"ءأإهعحغخ".includes(c1))cls[ni]="gn"}}
 // ميم ساكنة: إخفاء شفوي (ب) وإدغام مثلين (م)
 if(nx&&/م\u0652?$/.test(tc)&&n>1&&L[n-1].b==="م"&&!/[\u0651\u064B-\u0650]/.test(L[n-1].m)&&!cls[n-1]){if(c1==="ب")cls[n-1]="gn";else if(c1==="م")cls[n-1]="gr"}
 // أول حرف بعد إدغام بغنة (ينمو)
 if(pv&&nsEnd(pv)&&"يمنو".includes(tjFc(t))){const f0=L.findIndex(x=>x.b!=="ٱ");if(f0>=0&&!cls[f0])cls[f0]="gn"}
 // غنّة، إخفاء داخل الكلمة، قلقلة، تفخيم الراء
 L.forEach((x,k)=>{if(cls[k])return;
  if((x.b==="ن"||x.b==="م")&&x.m.includes("\u0651"))cls[k]="gn";
  else if(x.b==="ن"&&!TJV.test(x.m)&&k+1<n&&"تثجدذزسشصضطظفقكب".includes(L[k+1].b))cls[k]="gn";
  else if("قطبجد".includes(x.b)&&(TJS.test(x.m)||(stop&&k===n-1)))cls[k]="ql";
  else if(x.b==="ر"){let f=false;
   if(/[\u064E\u064F\u064B\u064C\u0670]/.test(x.m))f=true;
   else if(TJS.test(x.m)&&k>0){const pm=L[k-1].m;if(/[\u064E\u064F]/.test(pm))f=true;else if(/\u0650/.test(pm)&&k+1<n&&"خصضغطقظ".includes(L[k+1].b))f=true}
   if(f)cls[k]="ra"}});
 let o="",run="";L.forEach((x,k)=>{const c=x.b+x.m;if(cls[k]){o+=run+`<span class="c c-${cls[k]}">${c}</span>`;run=""}else run+=c});return o+run}
// ---- تسميع أدق: صرامة قابلة للضبط + حساب مستقل للأخطاء
cfg.sx=cfg.sx==null?1:cfg.sx;
let vox=ld("tilawati-vox",{});
const sm=(r,n)=>same(r,n)||(vox[n]&&vox[n].includes(r));
function comp(rw){const st2=words.map(()=>""),hd={};let p=base,lost=[];const len=cfg.sx===2,skip=k=>{st2[k]=len&&words[k].n.length<=2?"ok":"miss"};
 for(let x=0;x<rw.length&&p<words.length;x++){const r=rw[x];let f=-1,s0=0,adv=0;const hi=Math.min(p+4,words.length-1);
  for(let j=p;j<=hi&&f<0;j++){const w=words[j],nx=words[j+1];
   if(sm(r,w.n)){f=j;s0=j}
   else if(x+1<rw.length&&same(r+rw[x+1],w.n)){f=j;s0=j;adv=1}
   else if(nx&&same(r,w.n+nx.n)){f=j+1;s0=j}}
  if(f>=0){for(let k=p;k<s0;k++)skip(k);for(let k=s0;k<=f;k++)st2[k]="ok";p=f+1;x+=adv;lost=[]}
  else if(x+1<rw.length&&words[p+1]&&sm(rw[x+1],words[p+1].n)){st2[p]="wrong";hd[p]=r;p++;lost=[]}
  else{lost.push(r);if(lost.length>=3){const a=lost.slice(-2);
   for(let j=p+5;j<Math.min(p+60,words.length-1);j++)if(same(a[0],words[j].n)&&same(a[1],words[j+1].n)){for(let k=p;k<j;k++)skip(k);st2[j]=st2[j+1]="ok";p=j+2;lost=[];break}}}}
 return{st:st2,ptr:p,heard:hd}}
function align(rw){const o=comp(rw);st=o.st;ptr=o.ptr;heard=o.heard;draw();if(ptr>=words.length)endSession()}
// ---- المعلم (ردود بالمصري)
const pick=a=>a[Math.floor(Math.random()*a.length)],gm=(m,f)=>cfg.g==="f"?f:m;
let tjw=ld("tilawati-tjw",{}),tmsg=[],told={},tOk=0,tErr=0,sheetS=0,pend=new Set(),fixI=-1,fixT=0;
const tip=w=>w.r.length?` ${gm("وانتبه","وانتبهي")} إلى حكم ${RD[w.r[0][0]].n}: ${RD[w.r[0][0]].t}`:"";
function renderT(){const T=$("tchr");T.hidden=!cfg.teacher;if(!cfg.teacher)return;
 const m=tmsg.length?tmsg:[{t:`السلام عليكم ورحمة الله، أنا معلّمك في التلاوة. ${gm("اضغط على زر الميكروفون وابدأ التلاوة","اضغطي على زر الميكروفون وابدئي التلاوة")}، وسأتابعك وأصحّح لك.`}];
 $("tmsgs").innerHTML=m.map(x=>`<div class="tb"><span class="av">🧑‍🏫</span><div>${x.t}${x.acts?`<div class="ta">${x.acts.map(a=>`<button class="chip" data-act="${a[0]}" data-a="${a[1]}">${a[2]}</button>`).join("")}</div>`:""}</div></div>`).join("");
 const b=$("tmsgs");b.scrollTop=b.scrollHeight}
function say(t,acts){tmsg.push({t,acts});if(tmsg.length>7)tmsg.shift();renderT()}
// ===== تصحيح فوري وقت الخطأ: اهتزاز + وميض أحمر + الكلمة الصحيحة =====
const vib=p=>{if(cfg.vib!==false&&navigator.vibrate){try{navigator.vibrate(p)}catch(e){}}};
function flashErr(){const b=document.body;b.classList.remove("errf");void b.offsetWidth;b.classList.add("errf")}
function hideFix(){clearTimeout(fixT);fixI=-1;const F=$("fix");if(F)F.hidden=true}
function showFix(i,more){const w=words[i];if(!w||cfg.fix===false)return;fixI=i;const r=w.r[0],d=r&&RD[r[0]],ci=st[i]==="wrong"?confuse(w.n,heard[i]):-1;
 $("fix").innerHTML=`<button class="fxc" aria-label="إغلاق">✕</button><div class="fh">${st[i]==="wrong"?"❌ نُطقت خطأً":"❌ فاتتك كلمة"}${more?` <small>(+${AR(more)} غيرها)</small>`:""}</div><div class="fw">${w.t}</div>${st[i]==="wrong"&&heard[i]?`<div class="fs">سمعتك: ${hw(heard[i])}</div>`:""}${d?`<div class="tad" style="border-right:4px solid ${LG[r[0]][1]}">🎯 ${d.n}: ${d.t}</div>`:""}${ci>=0?`<div class="tad">⚠️ من الأخطاء الشائعة: ${CM[ci].t}. <button class="chip" data-act="cm" data-a="${ci}">🎓 اعرف أكثر</button></div>`:""}<div class="ta">${st[i]==="wrong"&&heard[i]?`<button class="chip" data-act="vox" data-a="${i}">✔ نطقتها صحيحة</button>`:""}<button class="chip" data-act="hear" data-a="${w.a}">🔊 اسمع الآية</button><button class="chip" data-act="redo" data-a="${w.a}">🔁 راجعها</button></div>`;
 $("fix").hidden=false;clearTimeout(fixT);fixT=setTimeout(hideFix,12000)}
function alertErr(nw){const i=nw[0],w=words[i];
 flashErr();vib(nw.length>1?[250,80,250]:[150,70,150]);showFix(i,nw.length-1);
 if(!cfg.teacher)return;
 if(nw.length>1)say(pick([`${gm("أخطأتَ","أخطأتِ")} في ${AR(nw.length)} كلمات متتالية. ${gm("تمهّل","تمهّلي")}، وسأعرضها عليك في النهاية للمراجعة.`,`${gm("تعثّرتَ","تعثّرتِ")} في عدة كلمات. لا بأس، ${gm("تابع","تابعي")} وسنراجعها معًا بعد الانتهاء.`]));
 else{const t=st[i]==="wrong"?pick([`انتبه: «${w.t}» نُطقت «${hw(heard[i])}». ${gm("أعدها","أعيديها")} بتأنٍّ.`.replace("انتبه:",gm("انتبه:","انتبهي:")),`ليست هذه الكلمة، والصواب «${w.t}». ${gm("أعدها","أعيديها")} من فضلك.`,`قريب جدًا! لكنّ الصواب «${w.t}» لا «${hw(heard[i])}». ${gm("استمع","استمعي")} إليها جيدًا ثم ${gm("كرّرها","كرّريها")}.`])
   :pick([`فاتتك كلمة «${w.t}». ${gm("ارجع","ارجعي")} إليها وأعدها.`.replace("وأعدها",gm("وأعدها","وأعيديها")),`${gm("نسيتَ","نسيتِ")} كلمة «${w.t}». لا بأس، ${gm("تابع","تابعي")} وسنراجعها بعد قليل.`,`سقطت منك كلمة «${w.t}». ${gm("انتبه","انتبهي")} إليها في المرة القادمة.`]);
  say(t+tip(w)+cmNote(i),[["hear",w.a,"🔊 اسمع الآية"],["redo",w.a,"🔁 راجعها"]].concat(cmAct(i)))}}
// الخطأ يُؤكَّد لما يظهر في قراءتين متتاليتين لنتيجة التعرّف (يمنع الإنذار الكاذب من النتائج المؤقتة)
function tlive(){if(!listening||!words.length)return;
 const cand=[];for(let i=base;i<ptr;i++)if((st[i]==="miss"||st[i]==="wrong")&&!told[i])cand.push(i);
 const nw=cand.filter(i=>pend.has(i));pend=new Set(cand);
 const okN=st.filter(x=>x==="ok").length;
 if(nw.length){nw.forEach(i=>told[i]=1);tErr=okN;alertErr(nw)}
 else if(cfg.teacher&&okN-tOk>=20&&okN-tErr>=20){tOk=okN;say(pick([gm("أحسنتَ","أحسنتِ")+"، بارك الله فيك. "+gm("تابع","تابعي")+" على هذا النحو.","ما شاء الله، تلاوة متقنة. زادك الله حرصًا 👏",gm("رتّل","رتّلي")+" ولا تتعجّل، فالترتيل أدعى للإتقان.",gm("استمر","استمري")+"، جعلك الله من أهل القرآن."]))}
 if(fixI>=0&&st[fixI]==="ok")hideFix()}
// تسجيل أخطاء التجويد لكل حكم (للمتابعة والتوجيه)
function tjRecord(at){const ss={};
 for(let i=base;i<base+at&&i<words.length;i++){const w=words[i],v=st[i];if(!w.r.length||!v)continue;const e=(v==="miss"||v==="wrong")?1:0;
  w.r.forEach(x=>{const k=x[0],a=ss[k]=ss[k]||{o:0,e:0},g=tjw[k]=tjw[k]||{o:0,e:0};if(e){a.e++;g.e++}else{a.o++;g.o++}})}
 sv("tilawati-tjw",tjw);return ss}
const dayTxt=d=>d===1?"يوم واحد":AR(d)+(d<=10?" أيام":" يومًا");
function tEnd(acc,full,bad,tjs){if(!cfg.teacher)return;const ays=[...new Set(bad.map(i=>words[i].a))],nm=S[cur].n;let t;
 if(acc>=98)t=pick(["ما شاء الله! تلاوة متقنة خالية من الأخطاء 🌟","بارك الله فيك! تسميع نظيف، "+gm("واصل","واصلي")+" على هذا المستوى."]);
 else if(acc>=90)t=pick([`أحسنت! دقتك ${AR(acc)}٪، وبقيت لمسات بسيطة للإتقان.`.replace("أحسنت!",gm("أحسنتَ!","أحسنتِ!")),`مستوى طيب جدًا، أنت قريب من الإتقان. ${gm("راجع","راجعي")} الكلمات التي أخطأت فيها وستصل بإذن الله.`.replace("أنت قريب",gm("أنت قريب","أنتِ قريبة"))]);
 else if(acc>=70)t=pick([`جيد، دقتك ${AR(acc)}٪. ${gm("تحتاج","تحتاجين")} إلى مراجعة الآيات التي أخطأت فيها حتى يثبت الحفظ.`,`المستوى مقبول، لكنه يحتاج إلى تثبيت. ${gm("استمع","استمعي")} إلى القارئ ثم ${gm("كرّر","كرّري")} هذه الآيات عدة مرات.`]);
 else t=pick([`لا بأس، الحفظ يحتاج إلى صبر وتدرّج. ${gm("ابدأ","ابدئي")} آية آية، و${gm("استمع","استمعي")} إلى القارئ ثم ${gm("كرّر","كرّري")} معه.`,`هذه بداية طيبة. ${gm("خذ","خذي")} الآيات واحدة واحدة حتى تثبت، وبعدها اجمعها.`]);
 const prev=hist.slice(1).find(h=>h.s===cur),dl=prev?acc-prev.acc:0;
 let x="";if(dl>0)x+=` دقتك أعلى من جلستك السابقة في هذه السورة بمقدار ${AR(dl)}٪.`;else if(dl<0)x+=` دقتك أقل من جلستك السابقة في هذه السورة بمقدار ${AR(-dl)}٪، فلا تتوقف عن المراجعة.`;
 const tk=Object.entries(tjs||{}).filter(([k,v])=>v.e>0).sort((a,b)=>b[1].e-a[1].e)[0];
 if(tk)x+=` ومن أحكام التجويد، أكثر ما ${gm("احتجتَ","احتجتِ")} إلى مراجعته: ${RD[tk[0]].n}. ${RD[tk[0]].w||RD[tk[0]].t}`;
 const ays2=ays.length?` الآيات التي تحتاج إلى مراجعة: ${ays.slice(0,5).map(a=>AR(a+1)).join("، ")}.`:"";
 const rk=nm+"|"+(ay>=0?ay:-1),rv=rev[rk],nx=rv?` موعد مراجعتها القادم بعد ${dayTxt([1,3,7,14,30][rv.b])}.`:"";
 const acts=ays.slice(0,2).flatMap(a=>[["hear",a,`🔊 آية ${AR(a+1)}`],["redo",a,`🔁 راجع آية ${AR(a+1)}`]]);
 const ci=tk?CM.findIndex(c=>c.rk===tk[0]):-1;if(ci>=0)acts.push(["cm",ci,"🎓 أخطاء شائعة في «"+RD[tk[0]].n+"»"]);
 say(t+x+ays2+nx+closing(acc),acts.length?acts:null);
 if(cfg.tv&&window.speechSynthesis){try{const u=new SpeechSynthesisUtterance((t+x).replace(/[«»]/g,""));u.lang="ar-SA";speechSynthesis.cancel();speechSynthesis.speak(u)}catch(e){}}}
// ===== متابعة المعلم: خطة اليوم + تقرير الأسبوع + دقة أحكام التجويد =====
function followUp(){const t=today(),ds=n=>{const d=new Date();d.setDate(d.getDate()-n);return dk(d)};
 let w1=0,w0=0;for(let i=0;i<7;i++){w1+=stats.days[ds(i)]||0;w0+=stats.days[ds(i+7)]||0}
 const wk=hist.filter(h=>h.d>=ds(6)),avg=wk.length?Math.round(wk.reduce((a,h)=>a+h.acc,0)/wk.length):null;
 const due=Object.keys(rev).filter(k=>rev[k].d<=t),td=stats.days[t]||0,rem=Math.max(0,cfg.goal-td);
 const rows=Object.entries(tjw).filter(([k,v])=>RD[k]&&v.o+v.e>=3).map(([k,v])=>[k,Math.round(v.o/(v.o+v.e)*100),v.o+v.e]).sort((a,b)=>a[1]-b[1]);
 const L=[];
 if(due.length)L.push(`📚 لديك ${AR(due.length)} ${due.length===1?"مراجعة مستحقة":"مراجعات مستحقة"} اليوم.`);
 if(cfg.last&&S[cfg.last.s])L.push(`▶ ${gm("تابع","تابعي")} من حيث توقفت: <button class="chip" data-s="${cfg.last.s}" data-a="${cfg.last.a}">${S[cfg.last.s].n} · آية ${AR(cfg.last.a+1)}</button>`);
 L.push(rem?`🎯 بقي ${AR(rem)} كلمة لبلوغ هدف اليوم.`:`✅ ${gm("أتممتَ","أتممتِ")} هدف اليوم، بارك الله فيك.`);
 if(rows.length&&rows[0][1]<85)L.push(`🔎 ${gm("ركّز","ركّزي")} اليوم على حكم «${RD[rows[0][0]].n}» (دقتك فيه ${AR(rows[0][1])}٪): ${RD[rows[0][0]].t}`);
 const top=Object.entries(ayw).sort((a,b)=>b[1]-a[1])[0];
 if(top){const[a1,b1]=top[0].split(":");if(S[a1])L.push(`📖 أكثر آية تعثّرت فيها: <button class="chip" data-s="${a1}" data-a="${b1}">${S[a1].n} · آية ${AR(+b1+1)}</button>`)}
 const wkTxt=wk.length||w1?`عدد الجلسات هذا الأسبوع: ${AR(wk.length)}، وعدد الكلمات: ${AR(w1)}${w0?` (${w1>=w0?"أكثر من":"أقل من"} الأسبوع الماضي بمقدار ${AR(Math.abs(w1-w0))})`:""}${avg!=null?`، ومتوسط الدقة: ${AR(avg)}٪`:""}.`:`${gm("لم تتلُ","لم تتلي")} هذا الأسبوع بعد. ابدأ بجلسة قصيرة اليوم.`.replace("ابدأ",gm("ابدأ","ابدئي"));
 return `<div class="card fu"><h3 style="margin-top:0">🧑‍🏫 متابعة المعلم</h3><ul>${L.map(x=>`<li>${x}</li>`).join("")}</ul><p class="msg" style="margin:8px 0 0">${wkTxt}</p></div>`
 +(rows.length?`<div class="card"><h3 style="margin-top:0">دقتك في أحكام التجويد</h3>${rows.map(([k,p,n])=>`<div class="tjr"><span>${RD[k].n}</span><div class="tjb"><i style="width:${p}%;background:${LG[k][1]}"></i></div><b>${AR(p)}٪</b><small>${AR(n)}</small></div>`).join("")}<p class="msg" style="margin:8px 0 0">تُحسب الدقة من الكلمات التي فيها حكم، بحسب ما سمعه التطبيق من تلاوتك. هذا تقدير تدريبي وليس بديلًا عن المعلّم.</p></div>`:"")}
function learnVox(i){const w=words[i],h=heard[i];if(!w||!h||st[i]!=="wrong")return;
 const l=vox[w.n]=vox[w.n]||[];if(!l.includes(h)&&l.length<6)l.push(h);sv("tilawati-vox",vox);
 st[i]="ok";delete heard[i];hideFix();draw();syncVox();
 if(cfg.teacher)say(`تمّ. تعلّمتُ نطقك لكلمة «${w.t}»، وسأقبلها منك في المرات القادمة.`)}
function syncVox(){const n=Object.keys(vox).length,e=$("voxn");if(e)e.textContent=AR(n)}
const actClick=e=>{const b=e.target.closest("[data-act]");if(!b)return;const a=+b.dataset.a;
 if(b.dataset.act==="vox"){learnVox(a);return}
 if(b.dataset.act==="cm"){tjTab="c";cmF={cat:"all",q:"",rk:""};show("tj");setTimeout(()=>{const el=$("cm"+a);if(el){el.scrollIntoView({block:"center",behavior:"smooth"});el.classList.add("hl")}},150);return}
 if(b.dataset.act==="hear"){if(listening)endSession();$("prep").value="1";$("pcnt").value="1";pStart(a,cur)}else startFrom(cur,a)};
$("tchr").onclick=actClick;$("fix").onclick=e=>{if(e.target.closest(".fxc")){hideFix();return}actClick(e)};
function syncT(){[...$("sxs").children].forEach(b=>b.classList.toggle("on",+b.dataset.x===cfg.sx));[...$("gsel").children].forEach(b=>b.classList.toggle("on",b.dataset.g===(cfg.g||"m")));
 $("tchc").checked=!!cfg.teacher;$("tvc").checked=!!cfg.tv;$("fixc").checked=cfg.fix!==false;$("vibc").checked=cfg.vib!==false;$("tchb").classList.toggle("on",!!cfg.teacher);renderT()}
const upd=()=>{sv("tilawati-cfg",cfg);syncT()};
$("sxs").onclick=e=>{const b=e.target.closest("button");if(b){cfg.sx=+b.dataset.x;upd()}};
$("gsel").onclick=e=>{const b=e.target.closest("button");if(b){cfg.g=b.dataset.g;upd()}};
$("tchc").onchange=e=>{cfg.teacher=e.target.checked;upd()};$("tvc").onchange=e=>{cfg.tv=e.target.checked;upd()};
$("fixc").onchange=e=>{cfg.fix=e.target.checked;if(!cfg.fix)hideFix();upd()};$("vibc").onchange=e=>{cfg.vib=e.target.checked;if(cfg.vib)vib(80);upd()};
$("tchb").onclick=()=>{cfg.teacher=!cfg.teacher;upd()};
$("mic").onclick=()=>{if(listening){endSession();draw()}else{ban.clear();pStop();told={};pend=new Set();tOk=0;tErr=0;start();
 if(cfg.teacher&&listening){const wk=[...new Set(words.filter(w=>(weak[w.t]||0)>=2).map(w=>w.t))].slice(0,4);
  say(pick([`بسم الله، ${gm("ابدأ","ابدئي")} التلاوة وأنا أسمعك 🎙️`,`أنا معك. ${gm("خذ","خذي")} نفسًا عميقًا و${gm("ابدأ","ابدئي")} على بركة الله.`])+(wk.length?` ${gm("انتبه","انتبهي")} إلى كلمات سبق أن أخطأت فيها: ${wk.map(x=>"«"+x+"»").join("، ")}.`:""))}}};
$("lgs").onclick=e=>{const b=e.target.closest("button");if(b){cfg.lang=b.dataset.l;upd();[...$("lgs").children].forEach(x=>x.classList.toggle("on",x.dataset.l===cfg.lang))}};
[...$("lgs").children].forEach(x=>x.classList.toggle("on",x.dataset.l===(cfg.lang||"ar-EG")));
$("voxr").onclick=()=>{vox={};sv("tilawati-vox",vox);syncVox()};syncVox();
syncT();
// ---- قراءة المصحف + بيانات
function pStart(a,s=cur){const c=$("pcnt").value;pl={s,a0:a,a1:c==="end"?S[s].a.length-1:Math.min(S[s].a.length-1,a+ +c-1)};$("pplay").textContent="⏸ إيقاف";pGo(a,1)}
function openAyah(a,s=cur){sheetAyah=a;sheetS=s;const b=bm.includes(s+":"+a);
 $("shc").innerHTML=`<div class="shw" style="font-size:30px">سورة ${S[s].n} · الآية ${AR(a+1)}</div><div class="acts"><button class="btn" data-act="play">▶ استمع لهذه الآية</button><button class="btn" data-act="rep">🔁 كرّر ٥ مرات</button><button class="btn" data-act="bm">${b?"★ إزالة العلامة":"☆ علامة مرجعية"}</button><button class="btn main" data-act="rec">🎙️ سمّع من هنا</button></div>`;$("sheet").hidden=false}
$("shc").onclick=e=>{const b=e.target.closest("[data-act]");if(!b)return;const a=sheetAyah,s=sheetS,k=s+":"+a;$("sheet").hidden=true;
 if(b.dataset.act==="play"){$("prep").value="1";$("pcnt").value="1";pStart(a,s)}
 else if(b.dataset.act==="rep"){$("prep").value="5";$("pcnt").value="1";pStart(a,s)}
 else if(b.dataset.act==="bm"){const i=bm.indexOf(k);i<0?bm.push(k):bm.splice(i,1);sv("tilawati-bm",bm);draw();if(!$("v-mus").hidden)renderMus()}
 else startFrom(s,a)};
const RPG=30;let rs=0,rp=0;
function openReader(s,a){rs=s;rp=Math.floor((a||0)/RPG);renderMus();show("mus")}
function renderMus(){const s=S[rs],n=s.a.length,lo=rp*RPG,hi=Math.min(n,lo+RPG);
 const aw=a=>{const t=s.a[a].split(" ");return t.map((w,k)=>{return `<span class="w" data-a="${a}">${cfg.tj?tjHtml(w,t[k+1]||"",t[k-1]||"",k===0):w}</span>`}).join(" ")+` <span class="num${bm.includes(rs+":"+a)?" bk":""}" data-a="${a}">${AR(a+1)}</span> `};
 let h=`<div class="card"><div class="mt">سورة ${s.n}</div><div class="msg" style="margin:2px 0 10px">${place(rs)} · ${AR(n)} آيات · الجزء ${AR(juzOf(rs,lo))}</div><div class="bar"><button class="btn main" id="mrec">🎙️ سمّع هذه السورة</button><button class="btn" id="mlis">🎧 استمع</button><button class="btn" id="mback">⬅ السور</button></div></div><div class="text mus" style="font-size:${cfg.fs}px">`;
 h+=`<div class="pghead"><span>سورة ${s.n}</span><select id="mgo" class="sel" aria-label="انتقال إلى صفحة">${Array.from({length:Math.ceil(n/RPG)},(_,p)=>`<option value="${p}"${p===rp?" selected":""}>صفحة ${AR(p+1)} · آية ${AR(p*RPG+1)}</option>`).join("")}</select><span>الجزء ${AR(juzOf(rs,lo))}</span></div>`;if(lo===0&&rs!==0&&rs!==8)h+=`<div class="bsm">${S[0].a[0]}</div>`;
 for(let a=lo;a<hi;a++)h+=aw(a);
 h+=`<div class="pgfoot">${AR(rp+1)}</div></div>${cfg.tj?'<div class="legend">'+legendHtml()+"</div>":""}<div class="bar pg">${rp>0?'<button class="btn" id="mprev">السابق</button>':""}<span class="msg" style="margin:0">${AR(rp+1)} / ${AR(Math.ceil(n/RPG))}</span>${hi<n?'<button class="btn main" id="mnext">التالي</button>':""}</div>`;
 $("mus").innerHTML=h;markPlay();$("mus").className=cfg.tj?"tjon":""}
$("mus").onclick=e=>{const n=e.target.closest(".num");if(n){openAyah(+n.dataset.a,rs);return}const b=e.target.closest("button");if(!b)return;
 if(b.id==="mprev"){rp--;renderMus();window.scrollTo(0,0)}else if(b.id==="mnext"){rp++;renderMus();window.scrollTo(0,0)}
 else if(b.id==="mback")show("lib");else if(b.id==="mrec")goManual(rs,-1);
 else if(b.id==="mlis"){if(pl){pStop();b.textContent="🎧 استمع"}else{$("pcnt").value="end";$("prep").value="1";pStart(rp*RPG,rs);b.textContent="⏸ إيقاف"}}};
function panel(){const P=$("panel");
 if(auto&&!locked){P.innerHTML=`<h3>🧠 كيف يعمل التعرّف التلقائي؟</h3><p class="msg" style="margin-top:0">يطابق التطبيق ما تتلوه مع نص المصحف كاملًا (${AR(S.length)} سورة) ثم يتابعك كلمة بكلمة. اضغط أي كلمة لشرح حكمها، أو رقم الآية لسماعها.</p>`;return}
 const a=words[Math.min(ptr,words.length-1)].a,s=S[cur],inf=INFO[s.n],rl=[];
 words.forEach(w=>{if(w.a===a)w.r.forEach(x=>rl.push(`<span class="rl" style="border-color:${LG[x[0]][1]}"><b>${w.t}</b> ${x[1]}</span>`))});
 P.innerHTML=`<h3>سورة ${s.n} · ${place(cur)} · ${AR(s.a.length)} آيات · الجزء ${AR(juzOf(cur,a))}</h3>${inf&&inf[1]?`<div class="tad">💡 ${inf[1]}</div>`:""}<h3>التجويد في الآية ${AR(a+1)}</h3>${rl.join("")||'<p class="msg">لا أحكام بارزة في هذه الآية.</p>'}`}
function renderLib0(q){q=norm(q||"");
 $("lib").innerHTML=S.map((s,i)=>[s,i]).filter(o=>!q||norm(o[0].n).includes(q)).map(([s,i])=>`<button class="li" data-i="${i}"><span class="bd"><b>${AR(i+1)}</b></span><span><b>${s.n}</b><small>${place(i)} · ${AR(s.a.length)} آيات · الجزء ${AR(juzOf(i,0))}${best[s.n]!=null?" · أفضل نتيجة "+AR(best[s.n])+"٪":""}</small></span></button>`).join("")||'<p class="msg">لا نتائج.</p>'}
function show(v){if(listening&&v!=="rec")endSession();["rec","lib","mus","tj","prog","set"].forEach(x=>$("v-"+x).hidden=x!==v);
 [...$("nav").children].forEach(b=>b.classList.toggle("on",b.dataset.v===(v==="mus"?"lib":v)));
 if(v==="lib"){renderLib($("q").value);renderBmk()}if(v==="prog")renderProg();if(v==="tj")renderTj();if(v==="set")syncT();window.scrollTo(0,0)}
$("lib").onclick=e=>{const b=e.target.closest(".li");if(b)openReader(+b.dataset.i)};
$("bmk").onclick=e=>{const b=e.target.closest("[data-s]");if(b)openReader(+b.dataset.s,+b.dataset.a)};
applyCfg();
// ===== شريط التحكم + مكان الأخطاء =====
function errList(){const L=[];for(let i=base;i<words.length;i++)if(st[i]==="miss"||st[i]==="wrong")L.push(i);return L}
function syncDock(L,n){const e=$("errn");if(!e)return;e.textContent=AR(L.length);$("errb").classList.toggle("has",L.length>0);$("stE").classList.toggle("has",L.length>0);
 $("pbt").innerHTML=n>0?L.map(i=>`<s style="right:${Math.min(99.2,(i-base)/n*100)}%"></s>`).join(""):"";
 $("eyeb").textContent=mode==="hide"?"🙈":"👁️";$("eyeb").classList.toggle("on",mode==="hide")}
function gotoWord(i){const el=document.querySelector('#text .w[data-i="'+i+'"]');if(!el)return;el.scrollIntoView({block:"center",behavior:"smooth"});el.classList.add("pulse");setTimeout(()=>el.classList.remove("pulse"),2600)}
function openErrs(){const L=errList();
 const it=L.map((i,k)=>{const w=words[i],r=w.r[0],d=r&&RD[r[0]];
  return `<div class="erri" data-i="${i}"><span class="en">${AR(k+1)}</span><div class="eb"><div class="ew">${w.t}</div><small>آية ${AR(w.a+1)} · ${st[i]==="wrong"?"نُطقت خطأً"+(heard[i]?" (سمعتك: "+hw(heard[i])+")":""):"فاتتك"}</small>${d?`<div class="tad">🎯 ${d.n}: ${d.t}</div>`:""}</div>${st[i]==="wrong"&&heard[i]?`<button class="chip" data-act="vox" data-a="${i}" aria-label="نطقتها صحيحة">✔</button>`:""}<button class="chip" data-act="hear" data-a="${w.a}" aria-label="اسمع الآية">🔊</button></div>`}).join("");
 $("shc").innerHTML=`<h3 style="margin:0 0 10px">أخطاء التلاوة (${AR(L.length)})</h3>`+(it||'<p class="msg">لا توجد أخطاء حتى الآن ✨</p>')+(L.length?'<p class="msg" style="margin:10px 0 0">اضغط على الخطأ لتصل إلى موضعه في الصفحة.</p>':"");
 $("sheet").hidden=false}
$("errb").onclick=openErrs;$("stE").onclick=openErrs;
$("eyeb").onclick=()=>document.querySelector('#mode [data-m="'+(mode==="hide"?"read":"hide")+'"]').click();
$("bookb").onclick=()=>{if(words.length&&(!auto||locked))openReader(cur,Math.max(0,curAyah()));else document.querySelector('#nav [data-v="lib"]').click()};
setInterval(()=>{const t=$("tmr");if(!t)return;t.classList.toggle("on",listening);if(listening){const x=Math.floor((Date.now()-tStart)/1000);t.lastChild.textContent=AR(pad(Math.floor(x/60),2))+":"+AR(pad(x%60,2))}},500);
const setNavH=()=>{const n=$("nav");document.documentElement.style.setProperty("--navh",((n&&n.offsetHeight)||58)+"px")};
addEventListener("resize",setNavH);setNavH();setTimeout(setNavH,600);
(window.QRAW?Promise.resolve(window.QRAW):fetch("quran-uthmani.txt").then(r=>{if(!r.ok)throw 0;return r.text()})).then(t=>{if(!importQ(t))throw 0;$("mic").disabled=false;fillSel();draw();renderDue();if($("v-lib").hidden===false)renderLib($("q").value)})
 .catch(()=>{$("text").innerHTML='<div class="empty">تعذّر تحميل نص المصحف. تأكد إن ملف quran-data.js موجود جنب index.html (ارفع كل الملفات في نفس المكان دون مجلدات).</div>'});
if("serviceWorker"in navigator&&location.protocol.startsWith("http"))addEventListener("load",()=>navigator.serviceWorker.register("sw.js").catch(()=>{}));

// ===== الأخطاء الشائعة بأصوات الشيوخ + وصايا المعلم =====
var cmPlaying=-1,wlk=null;let cmF={cat:"all",q:"",rk:""},tjTab=cfg.tjtab||"r";
const CMC=[["h","الحروف ومخارجها"],["m","المدود"],["t","التفخيم والترقيق"],["n","النون والميم"],["q","القلقلة"],["v","الحركات والشدّة"],["w","الوقف"]];
const CM=[
{c:"h",t:"إبدال الصاد سينًا",j:"جلي",e:"تُنطق «ص» كأنها «س» فيتغيّر حرف الكلمة.",r:"الصاد حرف مفخّم مطبَق مستعلٍ يمتلئ الفم بصوته، بخلاف السين المرقّقة.",s:1,a:6,wi:1,lt:"ص",w:"انطق الصاد وحدها مفتوحة ثم مكسورة، وأحسّ بارتفاع مؤخرة اللسان نحو الحنك، ثم اقرأ الكلمة ببطء."},
{c:"h",t:"إبدال الطاء تاءً",j:"جلي",e:"تُنطق «ط» تاءً مرقّقة.",r:"الطاء مفخّمة مطبقة مستعلية، وفيها قلقلة إذا سكنت، أما التاء فمهموسة مرقّقة.",s:52,a:1,wi:0,lt:"ط",w:"قابِل بين «تَ» و«طَ» مرارًا، وانتبه إلى امتلاء الفم عند الطاء."},
{c:"h",t:"إبدال الحاء هاءً",j:"جلي",e:"تُنطق «ح» كأنها «هـ» أو تُخرَج بنفخة قوية.",r:"الحاء تخرج من وسط الحلق، مهموسة رخوة، يجري معها النفَس باحتكاك لطيف بلا نفخة الهاء.",s:1,a:2,wi:0,lt:"ح",w:"جرّب الفرق بين «حَ» و«هَ»: الهاء يخرج معها هواء أكثر من أقصى الحلق، والحاء احتكاك خفيف في وسطه."},
{c:"h",t:"إبدال العين همزة",j:"جلي",e:"تُنطق «ع» همزة، أو تُسقَط فتضيع الكلمة.",r:"العين تخرج من وسط الحلق، وهي بين الشدة والرخاوة، يجري معها الصوت ولا ينقطع كما ينقطع مع الهمزة.",s:1,a:2,wi:3,lt:"ع",w:"درّب نفسك على «عَ... عَ...» بصوت عميق دون انقطاع، ثم اقرأ «ٱلْعَـٰلَمِينَ»."},
{c:"h",t:"الخلط بين الضاد والظاء أو الدال",j:"جلي",e:"تُنطق «ض» ظاءً أو دالًا مفخّمة.",r:"الضاد تخرج من حافة اللسان مع ما يحاذيها من الأضراس، وفيها استطالة، أما الظاء فمن طرف اللسان مع الثنايا العليا.",s:1,a:7,wi:5,lt:"ض",w:"فرّق بين «ضَلَّ» و«ظَلَّ» نطقًا، وانتبه إلى مخرج كل حرف."},
{c:"h",t:"إبدال الثاء سينًا أو فاءً",j:"جلي",e:"تُنطق «ث» سينًا أو فاءً.",r:"الثاء تخرج من طرف اللسان مع أطراف الثنايا العليا، وهي مهموسة رخوة مرقّقة.",s:108,a:1,wi:2,lt:"ث",w:"ضع طرف لسانك على أطراف الثنايا العليا برفق وأخرج الهواء، ثم انطق الكلمة."},
{c:"m",t:"قصر المدّ المتصل",j:"خفي",e:"يُقصَر المد المتصل فيُنطق كالمد الطبيعي.",r:"المد المتصل واجب، يُمدّ ٤ أو ٥ حركات عند حفص، وسببه همزة بعد حرف المد في كلمة واحدة.",s:110,a:1,wi:1,rk:"m",w:"عُدّ الحركات بأصابعك: حركتان للطبيعي، وأربع أو خمس للمتصل، وثبّت المقدار طوال تلاوتك."},
{c:"m",t:"قصر المدّ اللازم",j:"خفي",e:"يُقصَر المد اللازم إلى حركتين أو أربع.",r:"المد اللازم يُمدّ ٦ حركات، وسببه سكون أصلي لازم بعد حرف المد، كالشدة في «ٱلضَّآلِّينَ».",s:1,a:7,wi:8,rk:"m",w:"أطِل المد ٦ حركات بتأنٍّ، وحافظ على المقدار نفسه في كل موضع."},
{c:"m",t:"اختلاف مقدار المد العارض",j:"خفي",e:"يمدّ القارئ عند الوقف مرة بحركتين ومرة بست دون انتظام.",r:"عند الوقف على «ٱلرَّحِيمِ» ونحوه يجوز المد حركتين أو أربعًا أو ستًّا، والمهم أن تلتزم مقدارًا واحدًا.",s:1,a:3,wi:1,rk:"m",w:"اختر مقدارًا تُحسنه والتزمه في المقطع كله، فهذا من الضبط الذي يجمّل التلاوة."},
{c:"t",t:"ترقيق الراء المفخّمة",j:"خفي",e:"تُرقَّق الراء المفتوحة أو المضمومة كأنها مكسورة.",r:"الراء المفتوحة والمضمومة تُفخَّم، والمكسورة تُرقَّق، والساكنة يحكمها ما قبلها.",s:1,a:3,wi:0,w:"انطق «رَ» ثم «رِ» متتابعتين لتحسّ بالفرق بين امتلاء الفم وخفّته، ثم اقرأ الكلمة بالتفخيم."},
{c:"t",t:"الخطأ في تفخيم لفظ الجلالة وترقيقه",j:"خفي",e:"تُرقَّق لام «ٱللَّه» بعد الفتح أو الضم، أو تُفخَّم بعد الكسر.",r:"تُفخَّم لام لفظ الجلالة بعد فتح أو ضم كما في «هُوَ ٱللَّهُ»، وتُرقَّق بعد كسر كما في «بِسْمِ ٱللَّهِ».",s:112,a:1,wi:2,w:"قارن بين «بِسْمِ ٱللَّهِ» و«قُلْ هُوَ ٱللَّهُ» وأحسّ بالفرق في اللام."},
{c:"n",t:"ترك الغنّة في النون والميم المشدّدتين",j:"خفي",e:"تُنطق النون أو الميم المشددة كحرف عادي بلا غنة.",r:"الغنة صوت يخرج من الخيشوم، تلازم النون والميم المشددتين، ومقدارها حركتان.",s:2,a:6,wi:0,rk:"g",w:"أمسِك أنفك برفق وانطق «إِنَّ»؛ فإن تغيّر الصوت أو اهتزّ فالغنة موجودة."},
{c:"n",t:"إظهار النون عند حروف الإخفاء",j:"خفي",e:"تُظهَر النون الساكنة عند حروف الإخفاء نونًا واضحة.",r:"عند أحد حروف الإخفاء الخمسة عشر تُخفى النون الساكنة والتنوين بغنة، فلا يلتصق اللسان بمخرج النون.",s:2,a:6,wi:5,rk:"k",w:"اجعل لسانك قريبًا من مخرج الحرف التالي دون أن يلمسه، وأمسِك الغنة مقدار حركتين."},
{c:"n",t:"إظهار النون عند حروف الإدغام بغنة",j:"خفي",e:"تُظهَر النون عند الياء أو الواو أو الميم أو النون ولا تُدغَم.",r:"تُدغَم النون الساكنة والتنوين في حروف «ينمو» بغنة، فيصيران كحرف واحد مشدّد.",s:2,a:8,wi:2,rk:"i",w:"لا تقف عند النون في «مَن يَقُولُ»؛ اجعلها تذوب في الياء مع غنة."},
{c:"n",t:"إضافة غنة إلى الإدغام بلا غنة",j:"خفي",e:"تُضاف غنة عند إدغام النون في اللام أو الراء.",r:"تُدغَم النون الساكنة والتنوين في اللام والراء إدغامًا كاملًا بلا غنة.",s:2,a:5,wi:3,rk:"i",w:"في «مِّن رَّبِّهِمْ» اقلب النون راءً مشددة مباشرة دون أن يخرج صوت من الأنف."},
{c:"n",t:"ترك الإقلاب",j:"خفي",e:"تُظهَر النون أو تُدغَم عند الباء.",r:"تُقلب النون الساكنة والتنوين ميمًا مخفاة عند الباء مع غنة.",s:2,a:27,wi:4,rk:"b",w:"انطق «مِنۢ بَعْدِ» كأنها «مِمْ بَعْدِ» مع إطباق الشفتين برفق وغنة."},
{c:"n",t:"إظهار الميم عند الباء",j:"خفي",e:"تُنطق الميم الساكنة عند الباء بإطباق قويّ للشفتين دون إخفاء.",r:"تُخفى الميم الساكنة عند الباء بغنة، مع إطباق الشفتين برفق دون ضغط.",s:105,a:4,wi:0,rk:"s",w:"أطبق شفتيك كمن يهمّ بنطق الباء دون ضغط، وأمسِك الغنة."},
{c:"n",t:"إخفاء النون عند حروف الحلق",j:"خفي",e:"تُخفى النون الساكنة أو يُغَنّ بها عند حروف الحلق.",r:"عند حروف الحلق الستة (ء ه ع ح غ خ) تُظهَر النون الساكنة والتنوين واضحة بلا غنة.",s:1,a:7,wi:2,rk:"z",w:"اجعل النون صافية قبل العين، دون غنة ولا إخفاء."},
{c:"q",t:"ترك القلقلة أو المبالغة فيها",j:"خفي",e:"تُترك القلقلة عند السكون، أو يُبالَغ فيها فتصير حركة كاملة.",r:"حروف «قطب جد» إذا سكنت اهتزّت اهتزازة خفيفة يُسمع لها نبرة، وتقوى عند الوقف.",s:113,a:1,wi:3,rk:"q",w:"قِف على القاف بنبرة قصيرة واضحة، لا بحركة كاملة."},
{c:"v",t:"إسقاط الشدّة",j:"جلي",e:"تُقرأ الحروف المشددة مخففة، كأن تُقرأ «إِيَاكَ» بدل «إِيَّاكَ».",r:"الحرف المشدد حرفان: ساكن ثم متحرك، فلا تُسقط التشديد ولا تبالغ فيه.",s:1,a:5,wi:0,w:"توقّف لحظة على الياء الأولى الساكنة ثم انطق الثانية مفتوحة."},
{c:"v",t:"إشباع الحركات",j:"جلي",e:"تُطوَّل الفتحة أو الضمة أو الكسرة حتى تصير حرف مد.",r:"الحركات القصيرة تُنطق بمقدارها دون تطويل، فلا تتحول الضمة واوًا ولا الكسرة ياءً ولا الفتحة ألفًا.",s:1,a:2,wi:0,w:"اقطع الضمة على الدال سريعًا ولا تُتبعها واوًا."},
{c:"w",t:"الوقف على ما يتعلّق بما بعده",j:"وقف",e:"الوقف على كلمة لا يتم المعنى إلا بما بعدها، ثم الابتداء بما بعدها فيختلّ المعنى.",r:"يُوقف عند تمام المعنى أو عند رأس الآية، وإن ضاق النفَس فقِف على موضع يصلح ثم ارجع إلى ما قبله لتصل المعنى.",s:4,a:43,wi:5,w:"في هذه الآية لا تقف على «ٱلصَّلَوٰةَ»؛ فالنهي مقيّد بما بعده."}
];
function cmAyah(c){const s=S[c.s-1];if(!s||!s.a[c.a-1])return"";const t=s.a[c.a-1].split(" ");
 return t.map((w,k)=>`<span class="${k===c.wi?"cmw":""}">${cfg.tj?tjHtml(w,t[k+1]||"",t[k-1]||"",k===0):w}</span>`).join(" ")+` <span class="num">${AR(c.a)}</span>`}
function cmCard(c,i){return `<div class="card cmc" id="cm${i}"><div class="cmh"><b>${c.t}</b><span class="bdj ${c.j==="جلي"?"jl":"kh"}">${c.j==="جلي"||c.j==="خفي"?"لحن "+c.j:c.j}</span></div>
 <div class="cmx"><span class="cmbad">✗ الخطأ:</span> ${c.e}</div><div class="cmx"><span class="cmok">✓ الصواب:</span> ${c.r}</div>
 <div class="cmay tjon">${cmAyah(c)}</div><small class="msg">سورة ${S[c.s-1].n} · الآية ${AR(c.a)}</small>
 <div class="tad">🧑‍🏫 ${c.w}</div>
 <div class="ta"><button class="chip cmp" data-k="play" data-i="${i}">🔊 اسمع الصواب</button><button class="chip" data-k="try" data-i="${i}">🎙️ جرّب بنفسك</button></div></div>`}
function cmCards(){const q=cmF.q.trim();
 return CM.map((c,i)=>[c,i]).filter(([c])=>(cmF.cat==="all"||c.c===cmF.cat)&&(!cmF.rk||c.rk===cmF.rk)&&(!q||(c.t+" "+c.e+" "+c.r+" "+(c.lt||"")).includes(q))).map(([c,i])=>cmCard(c,i)).join("")||'<p class="msg">لا نتائج، جرّب كلمة أخرى.</p>'}
function renderCM(){const rows=Object.entries(tjw).filter(([k,v])=>RD[k]&&v.e>0).sort((a,b)=>b[1].e-a[1].e).slice(0,3);
 return `<div class="card"><h3 style="margin-top:0">الأخطاء الشائعة في التلاوة</h3><p class="msg" style="margin:0 0 8px">اللحن نوعان: <b>جليّ</b> وهو خطأ ظاهر في الحروف أو الحركات، و<b>خفيّ</b> وهو خطأ في صفات الحروف وأحكامها. وأكثر ما يقع في مخارج الحروف وصفاتها، وضبط المدود، والتفخيم والترقيق، والوقف والابتداء.</p>
 <div class="bar"><label class="msg" style="margin:0">الشيخ:</label><select id="cmrc" class="sel" aria-label="الشيخ">${Object.entries(AU).map(([k,v])=>`<option value="${k}"${k===cfg.rc?" selected":""}>${v.n}</option>`).join("")}</select></div>
 <p class="msg" style="margin:8px 0 0">اضغط «اسمع الصواب» لتسمع الآية بصوت الشيخ الذي تختاره، وأصغِ إلى الكلمة المظلّلة. للتعلّم يناسب الترتيل البطيء كالحصري والمنشاوي.</p></div>
 ${rows.length?`<div class="card"><h3 style="margin-top:0">الأكثر في تلاوتك</h3>${rows.map(([k,v])=>`<button class="chip${cmF.rk===k?" on":""}" data-rk="${k}">${RD[k].n} · ${AR(v.e)}</button>`).join("")}<button class="chip" data-rk="">الكل</button></div>`:""}
 <input id="cmq" placeholder="🔍 ابحث: ص، مد، غنّة، قلقلة…" value="${cmF.q}"><div class="cmcats"><button class="chip${cmF.cat==="all"?" on":""}" data-cat="all">الكل</button>${CMC.map(([k,n])=>`<button class="chip${cmF.cat===k?" on":""}" data-cat="${k}">${n}</button>`).join("")}</div>
 <div id="cml">${cmCards()}</div><p class="msg" style="margin:10px 4px">هذه أخطاء يكثر وقوعها عند المتعلّمين، وليست إحصائية دقيقة. التطبيق معين على التدريب، والتلقّي عن شيخ متقن هو الأصل.</p>`}
function renderTj(){$("tj").innerHTML=`<div class="seg" id="tjt"><button data-t="r"${tjTab==="r"?' class="on"':""}>الأحكام</button><button data-t="c"${tjTab==="c"?' class="on"':""}>الأخطاء الشائعة</button><button data-t="z"${tjTab==="z"?' class="on"':""}>اختبر نفسك</button></div><div id="tjb" style="margin-top:10px">${tjTab==="c"?renderCM():tjTab==="z"?renderQuiz():renderTjRules()}</div>`;cmMark()}
function cmMark(){document.querySelectorAll("#tj .cmp").forEach(b=>{const on=+b.dataset.i===cmPlaying;b.textContent=on?"⏹ إيقاف":"🔊 اسمع الصواب";b.classList.toggle("on",on)})}
function cmPlay(i){const c=CM[i];if(pl&&cmPlaying===i){pStop();return}
 if(listening)endSession();pStop(true);$("prc").value=cfg.rc;$("prep").value="1";$("pcnt").value="1";pStart(c.a-1,c.s-1);cmPlaying=i;cmMark()}
$("tj").onclick=e=>{const t=e.target.closest("[data-t]");if(t){tjTab=t.dataset.t;cfg.tjtab=tjTab;sv("tilawati-cfg",cfg);renderTj();return}
 const g=e.target.closest("[data-cat]");if(g){cmF.cat=g.dataset.cat;cmF.rk="";renderTj();return}
 const r=e.target.closest("[data-rk]");if(r){cmF.rk=r.dataset.rk;cmF.cat="all";renderTj();return}
 const b=e.target.closest("[data-k]");if(!b)return;const i=+b.dataset.i,c=CM[i];if(!c)return;
 if(b.dataset.k==="play")cmPlay(i);
 else{startFrom(c.s-1,c.a-1);if(cfg.teacher)say(`${gm("استمع","استمعي")} أولًا إلى الشيخ، ثم ${gm("اقرأ","اقرئي")} الآية، و${gm("انتبه","انتبهي")} إلى الكلمة المظلّلة في «${c.t}».`)}};
$("tj").oninput=e=>{if(e.target.id==="cmq"){cmF.q=e.target.value;$("cml").innerHTML=cmCards();cmMark()}};
$("tj").onchange=e=>{if(e.target.id==="cmrc"){cfg.rc=e.target.value;sv("tilawati-cfg",cfg);$("prc").value=cfg.rc;if(pl)pStop(true);cmMark()}};
// خطأ شائع محتمل من الفرق بين ما يجب وما سمعه التطبيق (حروف متقاربة)
const CFP=[["ص","س","ص"],["ط","ت","ط"],["ح","ه","ح"],["ض","ظ","ض"],["ض","د","ض"],["ث","س","ث"],["ث","ف","ث"]];
function confuse(n,h){if(!n||!h)return-1;for(const[a,b,k]of CFP){if(n.includes(a)&&!h.includes(a)&&h.includes(b)){const i=CM.findIndex(c=>c.lt===k);if(i>=0)return i}}return-1}
function cmNote(i){const w=words[i],ci=w&&st[i]==="wrong"?confuse(w.n,heard[i]):-1;return ci>=0?` وهذا من الأخطاء الشائعة: ${CM[ci].t}.`:""}
function cmAct(i){const w=words[i],ci=w&&st[i]==="wrong"?confuse(w.n,heard[i]):-1;return ci>=0?[["cm",ci,"🎓 اعرف أكثر"]]:[]}
// وصية المعلم في ختام الجلسة
function closing(acc){const q=(i,j,n)=>S[i]&&S[i].a[j]?`﴿${S[i].a[j]}﴾ <small>[${n}]</small>`:"";
 const hi=["«خيرُكم من تعلّم القرآنَ وعلّمه» <small>(رواه البخاري)</small>","«الماهرُ بالقرآنِ مع السَّفَرةِ الكرامِ البَرَرة» <small>(متفق عليه)</small>",q(72,3,"المزمل: ٤")].filter(Boolean);
 const lo=["«والذي يقرأ القرآنَ ويتتعتعُ فيه وهو عليه شاقٌّ له أجران» <small>(متفق عليه)</small>",q(53,16,"القمر: ١٧"),"«اقرؤوا القرآنَ فإنه يأتي يومَ القيامةِ شفيعًا لأصحابه» <small>(رواه مسلم)</small>"].filter(Boolean);
 return `<div class="wsy">${pick(acc>=90?hi:lo)}<small class="dua">بارك الله فيك وزادك علمًا وحرصًا.</small></div>`}
// إبقاء الشاشة مضاءة أثناء التلاوة
async function wlOn(){try{if(navigator.wakeLock&&!wlk){wlk=await navigator.wakeLock.request("screen");wlk.addEventListener("release",()=>{wlk=null})}}catch(e){}}
function wlOff(){try{wlk&&wlk.release()}catch(e){}wlk=null}
// تقليب صفحات القراءة بالسحب، والانتقال لصفحة، وإبراز الآية التي يُسمع صوتها
function markPlay(){document.querySelectorAll("#mus .w.play").forEach(x=>x.classList.remove("play"));
 if(pl&&pl.s===rs&&playAyah>=0&&!$("v-mus").hidden){const l=document.querySelectorAll('#mus .w[data-a="'+playAyah+'"]');l.forEach(x=>x.classList.add("play"));if(l[0])l[0].scrollIntoView({block:"center",behavior:"smooth"})}}
let tx0=0,ty0=0;$("mus").addEventListener("touchstart",e=>{tx0=e.touches[0].clientX;ty0=e.touches[0].clientY},{passive:true});
$("mus").addEventListener("touchend",e=>{const t=e.changedTouches[0],dx=t.clientX-tx0,dy=t.clientY-ty0;if(Math.abs(dx)<80||Math.abs(dy)>50)return;
 const mx=Math.ceil(S[rs].a.length/RPG)-1;if(dx>0&&rp<mx){rp++;renderMus();window.scrollTo(0,0)}else if(dx<0&&rp>0){rp--;renderMus();window.scrollTo(0,0)}},{passive:true});
$("mus").onchange=e=>{if(e.target.id==="mgo"){rp=+e.target.value;renderMus();window.scrollTo(0,0)}};
// ترحيب أول مرة
$("onb").hidden=!!cfg.seen;$("onbx").onclick=()=>{cfg.seen=1;sv("tilawati-cfg",cfg);$("onb").hidden=true};

// ===== v10: بحث الآيات، اختبار التجويد، خريطة الختمة، نسخ احتياطي، مشاركة، آية اليوم، اختصارات =====
let mast=ld("tilawati-mast",{}),quizStat=ld("tilawati-quiz",{tot:0,ok:0,by:{}}),qz={n:0,ok:0,q:null,ans:null,miss:{}},NA=null;
// --- بحث في نص الآيات ---
function ayahSearch(q){if(!NA||NA.length!==S.length)NA=S.map(s=>s.a.map(norm));const R=[];let tot=0;
 for(let i=0;i<S.length;i++)for(let a=0;a<NA[i].length;a++)if(NA[i][a].includes(q)){tot++;if(R.length<25)R.push([i,a])}
 if(!tot)return"";
 return `<p class="msg" style="margin:12px 4px 4px">نتائج في الآيات (${AR(tot)}${tot>25?"، تُعرض أول ٢٥":""}):</p>`+R.map(([i,a])=>`<button class="li ayr" data-s="${i}" data-a="${a}"><span class="bd"><b>${AR(a+1)}</b></span><span><b>${S[i].n}</b><small class="ayt">${S[i].a[a]}</small></span></button>`).join("")}
function renderLib(q){renderLib0(q);const n=norm(q||"");if(n.length<3)return;const h=ayahSearch(n);if(!h)return;const L=$("lib");if(!L.querySelector(".li"))L.innerHTML="";L.insertAdjacentHTML("beforeend",h)}
$("lib").onclick=e=>{const b=e.target.closest(".li");if(!b)return;
 if(b.dataset.s!==undefined){const a=+b.dataset.a;openReader(+b.dataset.s,a);setTimeout(()=>{const el=document.querySelector('#mus .num[data-a="'+a+'"]');if(el)el.scrollIntoView({block:"center"})},80)}else openReader(+b.dataset.i)};
// --- اختبر نفسك في التجويد ---
function quizGen(){for(let t=0;t<500;t++){const si=Math.floor(Math.random()*S.length),ai=Math.floor(Math.random()*S[si].a.length),p=S[si].a[ai].split(" ");
 if(p.length<3||p.length>14)continue;const ks=[];p.forEach((w,k)=>{const r=rules(w,p[k+1]||"");if(r.length===1&&RD[r[0][0]])ks.push([k,r[0]])});
 if(!ks.length)continue;const[k,r]=ks[Math.floor(Math.random()*ks.length)];
 const o=Object.keys(RD).filter(x=>x!==r[0]).sort(()=>Math.random()-.5).slice(0,3);return{s:si,a:ai,k,p,r,opts:[r[0],...o].sort(()=>Math.random()-.5)}}return null}
function renderQuiz(){
 if(qz.n>=5){const k=Object.entries(qz.miss).sort((a,b)=>b[1]-a[1])[0],m=qz.ok===5?"ما شاء الله، إجابة كاملة! 🌟":qz.ok>=3?"جيد، وبقي القليل للإتقان.":"لا بأس، راجع الأحكام ثم أعد المحاولة.";
  return `<div class="card"><h3 style="margin-top:0">نتيجتك: ${AR(qz.ok)} من ٥</h3><p>${m}</p>${k?`<p class="msg">أكثر ما أخطأت فيه: ${RD[k[0]].n}.</p>`:""}<div class="ta"><button class="chip on" data-qn="again">🔄 جولة جديدة</button><button class="chip" data-qn="rules">📚 راجع الأحكام</button></div><p class="msg" style="margin:8px 0 0">مجموع إجاباتك الصحيحة: ${AR(quizStat.ok)} من ${AR(quizStat.tot)}.</p></div>`}
 if(!qz.q)qz.q=quizGen();const q=qz.q;if(!q)return'<p class="msg">تعذّر توليد سؤال، حاول مرة أخرى.</p>';const a=qz.ans,ans=a!=null;
 let h=`<div class="card"><h3 style="margin-top:0">اختبر نفسك في التجويد</h3><p class="msg" style="margin:0 0 6px">السؤال ${AR(qz.n+1)} من ٥ · الصحيحة: ${AR(qz.ok)}</p><div class="cmay${ans?" tjon":""}">${q.p.map((w,k)=>`<span class="${k===q.k?"cmw":""}">${ans&&cfg.tj?tjHtml(w,q.p[k+1]||"",q.p[k-1]||"",k===0):w}</span>`).join(" ")}</div><small class="msg">سورة ${S[q.s].n} · الآية ${AR(q.a+1)}</small><p style="margin:10px 0 4px"><b>ما الحكم التجويدي في الكلمة المظلّلة؟</b></p>`;
 h+=q.opts.map(k=>`<button class="chip qo${ans?(k===q.r[0]?" ok":k===a?" bad":""):""}" data-q="${k}"${ans?" disabled":""}>${RD[k].n}</button>`).join("");
 if(ans){const ok=a===q.r[0],d=RD[q.r[0]];h+=`<div class="tad">${ok?"✅ أحسنت":"❌ ليست الإجابة الصحيحة"}. الحكم: <b>${d.n}</b>${q.r[1]&&q.r[1]!==d.n?` (${q.r[1]})`:""}. ${d.d}</div><div class="ta"><button class="chip" data-qn="hear">🔊 اسمع الآية</button><button class="chip on" data-qn="next">${qz.n>=4?"عرض النتيجة":"السؤال التالي ▶"}</button></div>`}
 return h+"</div>"}
function quizAns(k){if(qz.ans!=null||!qz.q)return;qz.ans=k;const r=qz.q.r[0],ok=k===r;quizStat.tot++;const b=quizStat.by[r]=quizStat.by[r]||{o:0,e:0};
 if(ok){qz.ok++;quizStat.ok++;b.o++}else{qz.miss[r]=(qz.miss[r]||0)+1;b.e++}sv("tilawati-quiz",quizStat);renderTj()}
const _tjc=$("tj").onclick;
$("tj").onclick=e=>{const o=e.target.closest("[data-q]");if(o){quizAns(o.dataset.q);return}
 const n=e.target.closest("[data-qn]");if(n){const k=n.dataset.qn;
  if(k==="next"){qz.n++;qz.q=null;qz.ans=null}else if(k==="again")qz={n:0,ok:0,q:null,ans:null,miss:{}};else if(k==="rules")tjTab="r";
  else if(k==="hear"&&qz.q){if(listening)endSession();pStop(true);$("prc").value=cfg.rc;$("prep").value="1";$("pcnt").value="1";pStart(qz.q.a,qz.q.s);return}
  renderTj();return}
 _tjc(e)};
// --- خريطة الختمة ---
function masteryUpdate(acc){if(!words.length)return;const m=mast[cur]||(mast[cur]={c:[],a:0}),cv=new Set(m.c);let ai=-1,okAll=true,full=false;
 for(let i=base;i<ptr&&i<words.length;i++){const w=words[i];if(w.a!==ai){if(ai>=0&&okAll&&full)cv.add(ai);ai=w.a;okAll=true;full=i===0||words[i-1].a!==w.a}if(st[i]!=="ok")okAll=false}
 if(ai>=0&&okAll&&full&&(ptr>=words.length||words[ptr].a!==ai))cv.add(ai);
 m.c=[...cv].sort((a,b)=>a-b);m.a=Math.max(m.a||0,acc);sv("tilawati-mast",mast)}
function tileSt(i){const s=S[i],m=mast[i],b=best[s.n],f=m&&m.c?m.c.length/s.a.length:0;
 if(f>=0.999||b!=null)return(m&&m.a>=90)||(b!=null&&b>=90)?"g":"y";return f>0?"l":""}
function masteryMap(){let n=0,g=0;const t=S.map((s,i)=>{const c=tileSt(i);if(c==="g"||c==="y")n++;if(c==="g")g++;return `<button class="mpt ${c}" data-s="${i}" data-a="-1" aria-label="${s.n}">${AR(i+1)}</button>`}).join("");
 return `<div class="card"><h3 style="margin-top:0">🗺️ خريطة الختمة</h3><p class="msg" style="margin:0 0 8px">${gm("أتممتَ","أتممتِ")} ${AR(n)} من ١١٤ سورة (منها ${AR(g)} متقنة). اضغط أي سورة لتبدأ بها.</p><div class="mapg">${t}</div><div class="legend"><span><i class="sw g"></i> متقنة (٩٠٪ فأكثر)</span><span><i class="sw y"></i> تمّت</span><span><i class="sw l"></i> جزئية</span></div><div class="ta"><button class="btn" id="shp">📤 شارك تقدّمك</button></div></div>`}
function shareProg(){const d=streakN(),n=S.filter((s,i)=>["g","y"].includes(tileSt(i))).length;
 const tx=`📖 تلاوتي: تلوتُ ${AR(stats.total)} كلمة${n?`، وأتممتُ ${AR(n)} من ١١٤ سورة`:""}${d>0?`، وسلسلتي ${dayTxt(d)} متواصلة`:""}.`;
 if(navigator.share)navigator.share({text:tx,url:location.href}).catch(()=>{});
 else if(navigator.clipboard)navigator.clipboard.writeText(tx+" "+location.href).then(()=>{const b=$("shp");if(b)b.textContent="✓ نُسخ النص"}).catch(()=>{})}
$("prog").addEventListener("click",e=>{if(e.target.closest("#shp"))shareProg()});
// --- آية اليوم ---
function renderVotd(){const E=$("votd");if(!E||!S.length)return;const tot=S.reduce((t,x)=>t+x.a.length,0);let idx=(Math.floor(Date.now()/864e5)*2654435761>>>0)%tot,si=0,ai=0;
 for(let t=0;t<80;t++,idx=(idx+1)%tot){let r=idx;si=0;while(r>=S[si].a.length){r-=S[si].a.length;si++}ai=r;const n=S[si].a[ai].split(" ").length;if(n>=4&&n<=22)break}
 const p=S[si].a[ai].split(" ");
 E.innerHTML=`<div class="card vtd"><small class="msg">🌿 آية اليوم</small><div class="cmay${cfg.tj?" tjon":""}">${p.map((w,k)=>cfg.tj?tjHtml(w,p[k+1]||"",p[k-1]||"",k===0):w).join(" ")} <span class="num">${AR(ai+1)}</span></div><small class="msg">سورة ${S[si].n}</small><div class="ta"><button class="chip" data-vk="hear">🔊 اسمعها</button><button class="chip" data-vk="rec">🎙️ سمّعها</button></div></div>`;E._v=[si,ai]}
$("votd").onclick=e=>{const b=e.target.closest("[data-vk]"),v=$("votd")._v;if(!b||!v)return;
 if(b.dataset.vk==="hear"){if(listening)endSession();pStop(true);$("prc").value=cfg.rc;$("prep").value="1";$("pcnt").value="1";pStart(v[1],v[0])}else startFrom(v[0],v[1])};
// --- نسخ احتياطي واستعادة ---
function bkExport(){const o={};for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k&&k.startsWith("tilawati-"))o[k]=localStorage.getItem(k)}
 const b=new Blob([JSON.stringify({app:"tilawati",v:1,at:new Date().toISOString(),keys:o})],{type:"application/json"}),a=document.createElement("a");
 a.href=URL.createObjectURL(b);a.download="tilawati-backup-"+today()+".json";document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},600);$("bkmsg").textContent="تم تجهيز الملف. احتفظ به في مكان آمن."}
function bkImport(f){const r=new FileReader();r.onload=()=>{try{const d=JSON.parse(r.result);if(d.app!=="tilawati"||!d.keys)throw 0;
 Object.entries(d.keys).forEach(([k,v])=>{if(k.startsWith("tilawati-")&&typeof v==="string")localStorage.setItem(k,v)});
 $("bkmsg").textContent="تمت الاستعادة، جارٍ إعادة التحميل…";setTimeout(()=>location.reload(),700)}catch(e){$("bkmsg").textContent="الملف غير صالح."}};r.readAsText(f)}
$("bkx").onclick=bkExport;$("bki").onclick=()=>$("bkf").click();$("bkf").onchange=e=>{const f=e.target.files[0];if(f)bkImport(f)};
// --- اختصارات لوحة المفاتيح (للحاسوب) ---
document.addEventListener("keydown",e=>{if(/^(INPUT|SELECT|TEXTAREA|BUTTON|A)$/.test(e.target.tagName)||e.ctrlKey||e.metaKey||e.altKey)return;
 const v=!$("v-rec").hidden?"rec":!$("v-mus").hidden?"mus":"";
 if(e.code==="Space"&&v==="rec"){e.preventDefault();$("mic").click()}
 else if(e.key==="Escape"){hideFix();$("sheet").hidden=true}
 else if(v==="mus"&&(e.key==="ArrowLeft"||e.key==="ArrowRight")){const mx=Math.ceil(S[rs].a.length/RPG)-1;
  if(e.key==="ArrowLeft"&&rp<mx){rp++;renderMus();window.scrollTo(0,0)}else if(e.key==="ArrowRight"&&rp>0){rp--;renderMus();window.scrollTo(0,0)}}
 else if(e.key==="h"&&v==="rec"){$("eyeb").click()}});
