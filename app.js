(function(){
var $=function(s){return document.querySelector(s)};
var DATA=[],KB=null,N=[];
var FORMS=[["حبوب وكبسولات","tablet|capsule|caplet|lozenge|chewable|effervescent|oral lyophilisate|orodispers"],["شراب ومحاليل فموية","syrup|oral solution|oral suspension|suspension$|oral drops|drops|elixir|oral liquid|powder for oral|granules|sachet"],["حقن وتسريب","injection|infusion|inject|vial|ampoule"],["كريمات ومراهم وجل","cream|ointment|gel|lotion|topical|shampoo|paste|foam"],["عيون وأذن وأنف","ophthalmic|eye|otic|ear|nasal"],["بخاخات واستنشاق","inhal|spray|aerosol|nebul"],["لبوس ومهبلي","suppositor|rectal|vaginal|pessary|enema"],["لصقات وغيرها","patch|transdermal|implant|solution|powder"]];
var ORALX=/injection|infusion|ophthalmic|eye|otic|ear |nasal|cream|ointment|gel|topical|inhal|spray|suppositor|rectal|vaginal|transdermal|patch|implant|lotion|shampoo|irrigat|haemodialysis|dialysis|enema|paste|foam|nebul|sublingual spray/i;
var ORALOK=/tablet|capsule|caplet|syrup|oral|chewable|effervescent|lozenge|granules|sachet|powder for oral|drops|suspension|solution$/i;
function fgroup(f){f=(f||"").toLowerCase();
 if(/injection|infusion|inject|vial|ampoule|dialysis|concentrate for solution/.test(f))return 2;
 if(/ophthalmic|eye|otic|ear|nasal/.test(f))return 4;
 if(/inhal|spray|aerosol|nebul/.test(f))return 5;
 if(/suppositor|rectal|vaginal|pessary|enema/.test(f))return 6;
 if(/cream|ointment|gel|lotion|topical|shampoo|paste|foam|irrigation|cutaneous/.test(f))return 3;
 if(/patch|transdermal|implant/.test(f))return 7;
 if(/tablet|capsule|caplet|lozenge|chewable|effervescent|lyophilisate|orodisp/.test(f))return 0;
 if(/syrup|oral|suspension|drops|elixir|granules|sachet|powder|solution/.test(f))return 1;
 return 7}
function isOral(f){f=(f||"").toLowerCase();var g=fgroup(f);return g===0||(g===1&&!ORALX.test(f)&&/oral|syrup|drops|suspension|sachet|granules|powder for oral/.test(f))}
function nz(s){return String(s||"").toLowerCase().replace(/[\u064B-\u065F\u0670\u0640]/g,"").replace(/[أإآٱ]/g,"ا").replace(/ى/g,"ي").replace(/ة/g,"ه").replace(/[ؤ]/g,"و").replace(/[ئ]/g,"ي").replace(/[٠-٩]/g,function(d){return d.charCodeAt(0)-1632}).replace(/[^a-z0-9\u0621-\u064A.% ]+/g," ").replace(/\s+/g," ").trim()}
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function ingAr(r){return r[9].map(function(k){return KB.ing[k].ar}).filter(Boolean).join(" + ")}
function build(){
 N=DATA.map(function(r,i){
  var ia=ingAr(r);
  var a=nz(r[1]+" "+r[2]), b=nz(r[3]+" "+ia), c=nz(r[7]);
  return {a:a,b:b,c:c,all:a+" "+b+" "+c,g:fgroup(r[5]),cls:r[9].map(function(k){return KB.ing[k].k})};
 });
 var ings={};DATA.forEach(function(r){String(r[3]||"").split(/[,;+\/]/).forEach(function(x){x=x.trim().toLowerCase();if(x)ings[x]=1})});
 
 
 
 var cov=0;DATA.forEach(function(r){if(r[9].length)cov++});
 
 var d="2026-12-15";$("#sd").textContent=d;
 var sf=$("#fForm");FORMS.forEach(function(f,i){var o=document.createElement("option");o.value=i;o.textContent=f[0];sf.appendChild(o)});
 var sc=$("#fCls");Object.keys(KB.classes).map(function(k){return[k,KB.classes[k][0]]}).filter(function(p){return N.some(function(n){return n.cls.indexOf(p[0])>-1})}).sort(function(a,b){return a[1].localeCompare(b[1],"ar")}).forEach(function(p){var o=document.createElement("option");o.value=p[0];o.textContent=p[1];sc.appendChild(o)});
 var ch=document.createElement("div");//["أدول","paracetamol","ضغط","metformin","مضاد حيوي","omeprazole","فيتامين د","amoxicillin","insulin","ibuprofen"].forEach(function(t){var b=document.createElement("button");b.className="chip";b.type="button";b.textContent=t;b.onclick=function(){$("#q").value=t;run(true)};ch.appendChild(b)});
 run(false);
}
var shown=0,res=[],PAGE=30;
function run(reset){
 var q=nz($("#q").value),toks=q?q.split(" "):[];
 var fg=$("#fForm").value,fc=$("#fCls").value;
 $("#clr").hidden=!q;
 var out=[];
 // synonyms: class words → class key search through class name
 for(var i=0;i<N.length;i++){var n=N[i];
  if(fg!==""&&n.g!==+fg)continue;
  if(fc&&n.cls.indexOf(fc)<0)continue;
  var sc=0;
  if(toks.length){
   var ok=true;
   for(var t=0;t<toks.length;t++){var w=toks[t];if(n.all.indexOf(w)<0){ok=false;break}
    sc+= n.a.indexOf(w)===0?30: (n.a.indexOf(" "+w)>-1?20: (n.a.indexOf(w)>-1?12: (n.b.indexOf(w)>-1?8:3)));}
   if(!ok){ok=classMatch(i,toks);if(!ok)continue;sc=1}
   if(n.a.indexOf(q)===0)sc+=40;
   if(DATA[i][8])sc+=2;
  }
  out.push([sc,i]);
 }
 if(toks.length)out.sort(function(x,y){return y[0]-x[0]||x[1]-y[1]});
 res=out.map(function(o){return o[1]});shown=0;$("#out").innerHTML="";
 if(!toks.length&&fg===""&&!fc){$("#cnt").textContent="";$("#more").hidden=true;$("#out").innerHTML='<div class="hint">اكتب اسم الدواء أو المادة الفعالة أو الحالة (مثل «ضغط» أو «سكر») ليظهر لك الناتج، أو اختر أحد الاقتراحات بالأعلى.</div>';return}
 $("#cnt").textContent=res.length.toLocaleString("en")+" نتيجة";
 if(!res.length){$("#out").innerHTML='<div class="empty">لا توجد نتائج مطابقة. جرّب كتابة جزء من الاسم أو المادة الفعالة بالإنجليزية.</div>';$("#more").hidden=true;return}
 page();
}
var cm={};
function classMatch(i,toks){var cl=N[i].cls;if(!cl.length)return false;
 for(var t=0;t<toks.length;t++){var hit=false;for(var c=0;c<cl.length;c++){var C=KB.classes[cl[c]];if(C&&nz(C[0]+" "+C[1]).indexOf(toks[t])>-1){hit=true;break}}
  if(!hit)return false}
 return true}
function page(){
 var h="",end=Math.min(res.length,shown+PAGE);
 for(var k=shown;k<end;k++){var r=DATA[res[k]];
  var ia=ingAr(r);var ar=r[2]||"";
  h+='<button class="item" data-i="'+res[k]+'"><div class="n1">'+esc(ar||r[1])+(r[8]?"":' <span class="tag" title="الاسم العربي تقريبي">تقريبي</span>')+'</div><div class="n2">'+esc(r[1])+'</div><div class="m"><span class="tag g">'+esc(r[3]||"—")+(ia?" — "+esc(ia):"")+'</span><span class="tag">'+esc(r[4]||"")+'</span><span class="tag">'+esc(r[5]||"")+'</span></div></button>'}
 $("#out").insertAdjacentHTML("beforeend",h);shown=end;$("#more").hidden=shown>=res.length;
}
function fmtPrice(p){return p&&p>0?(+p).toLocaleString("ar-SA",{maximumFractionDigits:2})+" ريال":"غير متوفر"}
function detail(i){
 var r=DATA[i],oral=isOral(r[5]);
 var h='<div class="dh"><div><h3 id="dt">'+esc(r[2]||r[1])+'</h3><div class="en">'+esc(r[1])+'</div></div><button class="x" id="cl" aria-label="إغلاق">✕</button></div>';
 if(!r[8])h+='<p class="note">الاسم العربي تقريبي (كتابة صوتية) وليس الاسم الرسمي المسجّل.</p>';
 h+='<div class="grid">'+kv("المادة الفعالة",r[3])+kv("التركيز",r[4])+kv("الشكل الدوائي",r[5])+kv("رقم التسجيل",r[7])+kv("السعر المسجّل للجمهور",fmtPrice(r[6]))+'</div>';
 h+='<p class="note">السعر هو المسجّل في قائمة الهيئة وقد يختلف عن سعر البيع الفعلي، وقد لا يشمل حجم العبوة.</p>';
 if(r[9].length){
  r[9].forEach(function(k){var e=KB.ing[k],C=KB.classes[e.k]||["","",""];
   h+='<div class="card"><h4>'+esc(e.ar||k)+' <small>'+esc(k)+'</small></h4>';
   h+='<div class="row"><b>الفئة:</b> '+esc(C[0])+'</div>';
   h+='<div class="row"><b>الاستخدام:</b> '+esc(e.u||C[1])+'</div>';
   if(oral&&e.d)h+='<div class="row"><b>الجرعة المعتادة للبالغين:</b> <span class="dose">'+esc(e.d)+'</span> <span class="note">(إرشاد عام، والجرعة الفعلية يحددها الطبيب)</span></div>';
   else if(!oral)h+='<div class="row"><b>الجرعة:</b> حسب نشرة العبوة وتوجيه الطبيب (شكل دوائي غير فموي).</div>';
   else h+='<div class="row"><b>الجرعة:</b> يحددها الطبيب بحسب الحالة ونشرة العبوة.</div>';
   var w=[C[2],e.w].filter(Boolean).join(" ");
   if(w)h+='<div class="row"><b>تنبيهات:</b> '+esc(w)+'</div>';
   h+='</div>'});
 }else h+='<div class="card"><div class="row">ملخص الاستخدام لهذه المادة لم يُضف بعد. راجع نشرة العبوة أو اسأل الصيدلي.</div></div>';
 if(window.SHERBINI_MEDIA)h+=SHERBINI_MEDIA.html({ar:r[2],reg:r[7],form:r[5],name:r[1],ing:r[3],cls:r[9].map(function(k){return KB.ing[k].k}),ings:r[9].map(function(k){return KB.ing[k].ar||k})});
 h+=tgLink();h+='<div class="warn"><b>تنبيه:</b> معلومات إرشادية عامة وليست وصفة طبية. اقرأ نشرة العبوة، واستشر الطبيب أو الصيدلي خصوصًا في الحمل والرضاعة والأطفال وأمراض الكلى والكبد، أو عند تناول أدوية أخرى.</div>';
 $("#dlg").innerHTML=h;$("#ov").classList.add("on");document.body.style.overflow="hidden";$("#cl").focus();
}
var TG=(function(v){v=String(v||"").trim();if(/^\+?\d{8,15}$/.test(v))return "+"+v.replace(/\D/g,"");return v.replace(/^@/,"").replace(/[^A-Za-z0-9_]/g,"")})(window.SHERBINI_TELEGRAM);
function tgLink(){return TG?'<a class="tgb" href="https://t.me/'+TG+'" target="_blank" rel="noopener">اسأل الصيدلي على تيليجرام</a>':""}
function kv(a,b){return b?'<div class="kv"><span>'+a+'</span><b>'+esc(b)+'</b></div>':""}
function close(){$("#ov").classList.remove("on");$("#dlg").innerHTML="";document.body.style.overflow=""}
var tm;$("#q").addEventListener("input",function(){clearTimeout(tm);tm=setTimeout(function(){run(true)},120)});
$("#clr").onclick=function(){$("#q").value="";run(true);$("#q").focus()};
$("#fForm").onchange=$("#fCls").onchange=function(){run(true)};
$("#more").onclick=page;
$("#out").addEventListener("click",function(e){var b=e.target.closest(".item");if(b)detail(+b.dataset.i)});
$("#ov").addEventListener("click",function(e){if(e.target===$("#ov")||e.target.id==="cl")close()});
document.addEventListener("keydown",function(e){if(e.key==="Escape")close()});
window.__ready=false;
var UPD=window.SHERBINI_UPDATE_URL||"",IS_APP=!!window.Capacitor,CK="sherbini-upd";
function getJ(u){return fetch(u).then(function(r){if(!r.ok)throw 0;return r.json()})}
function cachedJ(n){return (window.caches?caches.open(CK).then(function(c){return c.match(n)}).then(function(r){return r?r.json():null}):Promise.resolve(null)).catch(function(){return null})}
function loadAll(){
 return Promise.all([cachedJ("version.json"),getJ("version.json?t=1").catch(function(){return {v:1,date:"2026-12-15"}})]).then(function(vs){
  var useCache=vs[0]&&vs[0].v>vs[1].v;VER=useCache?vs[0]:vs[1];
  if(useCache)return Promise.all([cachedJ("data.json"),cachedJ("kb.min.json")]).then(function(a){if(a[0]&&a[1])return a;VER=vs[1];return bundled()});
  return bundled()})}
function bundled(){return Promise.all([getJ("data.json?v=1"),getJ("kb.min.json?v=1")])}
var VER={v:1,date:"2026-12-15"};
function checkUpdate(){
 if(!UPD||!window.caches)return;
 var base=UPD.replace(/\/?$/,"/");
 getJ(base+"version.json?t="+Date.now()).then(function(nv){
  if(!nv||!(nv.v>VER.v))return;
  return Promise.all([fetch(base+"data.json?v="+nv.v),fetch(base+"kb.min.json?v="+nv.v)]).then(function(rs){
   if(!rs[0].ok||!rs[1].ok)throw 0;
   return caches.open(CK).then(function(c){return Promise.all([c.put("data.json",rs[0]),c.put("kb.min.json",rs[1]),c.put("version.json",new Response(JSON.stringify(nv)))])})}).then(function(){
   var b=document.createElement("div");b.className="warn";b.innerHTML="تم تنزيل تحديث للبيانات. <a href=\"#\" id=\"rl\">اضغط هنا لتطبيقه الآن</a>";
   var m=document.querySelector("main");m.insertBefore(b,m.firstChild.nextSibling);document.getElementById("rl").onclick=function(e){e.preventDefault();location.reload()}})
 }).catch(function(){})}
if(TG){var tn=document.querySelector("nav.t");if(tn)tn.insertAdjacentHTML("afterbegin",'<a href="https://t.me/'+TG+'" target="_blank" rel="noopener">تيليجرام</a>')}
loadAll().then(function(a){DATA=a[0];KB=a[1];build();try{var _q=new URLSearchParams(location.search).get("q");if(_q){$("#q").value=_q;run(true);if(res.length===1&&String(DATA[res[0]][7])===_q)detail(res[0])}}catch(x){}$("#sd").textContent=VER.date||"2026-12-15";window.__ready=true;setTimeout(checkUpdate,1500)}).catch(function(){$("#out").innerHTML='<div class="empty">تعذّر تحميل البيانات. أعد تحميل الصفحة.</div>'});
})();
if(!window.Capacitor&&"serviceWorker" in navigator&&(location.protocol==="https:"||location.hostname==="localhost")){navigator.serviceWorker.register("sw.js").catch(function(){})}
