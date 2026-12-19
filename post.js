(function(){
"use strict";
var $=function(s){return document.querySelector(s)},SITE="https://sleem20262026-cpu.github.io/sherbini-pharma-site/";

/* أفكار جاهزة: عنوان، نقاط، هاشتاج. راجعها وعدّلها من هنا */
var IDEAS=[
["هل تتناول الباراسيتامول مرتين دون أن تعرف؟",["كثير من أدوية البرد تحتوي على الباراسيتامول.","اقرأ المادة الفعالة على كل علبة قبل الجمع بينها.","الجرعة الزائدة قد تضر الكبد بشدة.","اسأل الصيدلي إذا كنت تستخدم أكثر من دواء."],"باراسيتامول"],
["المضاد الحيوي لا يعالج نزلة البرد",["نزلات البرد والإنفلونزا سببها فيروسات.","المضاد الحيوي يعمل على البكتيريا فقط.","استخدامه دون حاجة يزيد مقاومة البكتيريا له.","لا تستخدمه إلا بوصفة من الطبيب."],"مضاد_حيوي"],
["لا تقس دواء طفلك بملعقة المطبخ",["ملاعق المطبخ أحجامها مختلفة، فالجرعة قد تزيد أو تنقص.","استخدم السرنجة الفموية أو الكوب المدرّج.","تأكد أن الجرعة بالملليلتر (مل) كما كُتبت لك.","اسأل الصيدلي إذا لم تجد أداة قياس في العلبة."],"صحة_الطفل"],
["قبل أن تكسر الحبة أو تفتح الكبسولة",["بعض الأقراص مصممة لتخرج المادة منها ببطء.","كسرها قد يعطيك الجرعة كلها مرة واحدة.","بعضها مغلّف لحماية المعدة أو الدواء نفسه.","اسأل الصيدلي أولًا، فقد يوجد شكل أسهل في البلع."],"صيدلي"],
["الحمّام ليس مكانًا لتخزين الأدوية",["الرطوبة والحرارة قد تفسدان الدواء.","احفظه في مكان جاف وبارد بعيدًا عن الشمس.","لا تضعه في الثلاجة إلا إذا ذكرت النشرة ذلك.","أبعده دائمًا عن متناول الأطفال."],"تخزين_الأدوية"],
["تستخدم بخاخ كورتيزون للصدر؟",["تمضمض بالماء وابصقه بعد كل استخدام.","هذا يقلل احتمال فطريات الفم وبحّة الصوت.","لا توقفه من نفسك عند تحسّن الأعراض.","اطلب من الصيدلي مراجعة طريقة استخدامك."],"الربو"],
["علبتان مختلفتان والمادة الفعالة واحدة",["الاسم التجاري يختلف من شركة إلى أخرى.","ابحث عن المادة الفعالة والتركيز على العلبة.","الجمع بينهما قد يعني جرعة مضاعفة.","لا تبدّل دواءك المزمن قبل سؤال الطبيب أو الصيدلي."],"المادة_الفعالة"],
["بخاخ احتقان الأنف ليس للاستخدام الطويل",["استخدامه أيامًا كثيرة قد يزيد الانسداد.","التزم بالمدة المكتوبة في النشرة، وهي عادة أيام قليلة.","محلول الملح خيار ألطف لكثير من الناس.","راجع الطبيب إذا استمر الانسداد."],"احتقان_الأنف"],
["متى فتحت قطرة العين؟",["اكتب تاريخ الفتح على العبوة.","كثير من القطرات يُتخلّص منها بعد 28 يومًا من الفتح، فراجع النشرة.","لا تلمس عينك بطرف العبوة.","لا تشارك قطرتك مع أي شخص."],"صحة_العين"],
["عندك ضغط وتحتاج إلى مسكّن؟",["بعض المسكنات المضادة للالتهاب قد ترفع الضغط.","وقد تؤثر في الكلى، خصوصًا مع بعض أدوية الضغط.","أخبر الصيدلي بمرضك وأدويتك قبل الشراء.","لا توقف دواء الضغط من نفسك."],"ضغط_الدم"]
];
/* مواد شائعة للاقتراح العشوائي */
var COMMON=["paracetamol","ibuprofen","cetirizine","loratadine","desloratadine","fexofenadine","omeprazole","diclofenac","salbutamol","metformin","amlodipine","atorvastatin","levothyroxine","amoxicillin","lactulose","folic acid"];
/* متاح غالبًا دون وصفة: ما عداها يظهر له تنبيه */
var OTC={apap:1,antih:1,antac:1,vit:1,vitd:1,min:1,omega:1,lax:1};
/* فئات حساسة لا تُعرض في الأداة */
var HIDE={opioid:1,sed:1,gabap:1,adhd:1,anesg:1,nmb:1,onc:1,pde5:1,pe:1,stim:1,glp1:1};

var KB=null,GUIDES=SHERBINI_MEDIA.guides(),mode="idea",H=1920,theme="blue",art=null,artFor="",tag="",link=SITE,logo=new Image(),byName={};
var TH={blue:["#0a4f7a","#0b6fa8","#0f8a76","#ffffff","#ffffff","#0f2a3d","#0f7f6c"],teal:["#075748","#0f8a76","#0b6fa8","#ffffff","#ffffff","#0f2a3d","#0a4f7a"],light:["#f4f8fb","#e3f1f8","#d8f0ea","#0a4f7a","#ffffff","#0f2a3d","#0f7f6c"]};

function say(m){$("#msg").textContent=m}
function lines(){return $("#b").value.split("\n").map(function(x){return x.trim()}).filter(Boolean)}
function press(box,attr,val){[].forEach.call(document.querySelectorAll(box+" button"),function(b){b.setAttribute("aria-pressed",b.getAttribute(attr)===String(val))})}

function caption(){
 $("#cap").value=$("#t").value.replace(/\s+/g," ").trim()+"\n\n"+lines().map(function(x){return "• "+x}).join("\n")+
 "\n\nابحث عن دوائك في دليل الشربيني فارما:\n"+link+"\n\nمعلومة للتثقيف فقط، ولا تغني عن الطبيب أو الصيدلي.\n\n#الشربيني_فارما #صيدلي #توعية_صحية"+(tag?" #"+tag:"");
}
function setText(t,b,g,l){$("#t").value=t;$("#b").value=b.join("\n");tag=g||"";link=l||SITE;caption();draw()}

function wrap(x,text,w){
 var out=[],cur="";
 text.split(/\s+/).forEach(function(word){var n=cur?cur+" "+word:word;if(cur&&x.measureText(n).width>w){out.push(cur);cur=word}else cur=n});
 if(cur)out.push(cur);return out;
}
function rr(x,a,b,w,h,r){x.beginPath();x.moveTo(a+r,b);x.arcTo(a+w,b,a+w,b+h,r);x.arcTo(a+w,b+h,a,b+h,r);x.arcTo(a,b+h,a,b,r);x.arcTo(a,b,a+w,b,r);x.closePath()}
function font(x,w,s){x.font=w+" "+s+"px Cairo, Tahoma, sans-serif"}

function draw(){
 var c=$("#c"),x=c.getContext("2d"),W=1080,k=TH[theme],P=72,tall=H===1920;
 c.width=W;c.height=H;x.direction="rtl";x.textAlign="right";x.textBaseline="alphabetic";
 var g=x.createLinearGradient(0,0,W,H);g.addColorStop(0,k[0]);g.addColorStop(.55,k[1]);g.addColorStop(1,k[2]);x.fillStyle=g;x.fillRect(0,0,W,H);
 /* مساحة آمنة: أزرار تيك توك وستوري تغطي أعلى الصورة وأسفلها */
 var top=tall?210:56,bot=tall?H-330:H-52,L=tall?110:P,R=W-P,cw=R-L;
 if(logo.complete&&logo.naturalWidth){x.save();rr(x,R-84,top,84,84,20);x.fillStyle="#fff";x.fill();x.clip();x.drawImage(logo,R-82,top+2,80,80);x.restore()}
 x.fillStyle=k[3];font(x,800,38);x.fillText("الشربيني فارما",R-104,top+56);
 var fy=bot;font(x,600,27);x.textAlign="center";x.fillText("معلومة للتثقيف فقط. استشر الطبيب أو الصيدلي",(L+R)/2,fy);x.textAlign="right";
 var y0=top+84+34,y1=fy-58,items=lines(),title=$("#t").value.replace(/\s+/g," ").trim(),img=art&&mode==="use"&&H>1080?art:null;
 var s,ts,tl,il,ch,th,ah,ok=false,total;
 for(s=tall?48:44;s>=24;s-=2){
  ts=Math.round(s*1.6);font(x,800,ts);tl=wrap(x,title,cw);th=tl.length*ts*1.4;
  font(x,700,s);il=items.map(function(t){return wrap(x,t,cw-80-74)});
  ch=il.reduce(function(a,l){return a+l.length*s*1.5+s*.62},0)+64;ah=img?cw*9/16*(tall?.82:.6):0;
  total=th+26+(ah?ah+26:0)+ch;if(total<=y1-y0){ok=true;break}
 }
 var y=y0+Math.max(0,(y1-y0-total)/2);
 x.fillStyle=k[3];font(x,800,ts);tl.forEach(function(l){y+=ts*1.4;x.fillText(l,R,y-ts*.4)});y+=26;
 if(ah){x.save();rr(x,L,y,cw,ah,34);x.clip();x.fillStyle="#e6f3f9";x.fillRect(L,y,cw,ah);var iw=ah*16/9;x.drawImage(img,L+(cw-iw)/2,y,iw,ah);x.restore();y+=ah+26}
 x.fillStyle=k[4];rr(x,L,y,cw,ch,34);x.fill();y+=32;
 il.forEach(function(ls,i){
  y+=s*.31;x.fillStyle=k[6];x.beginPath();x.arc(R-40-24,y+s*.75,24,0,7);x.fill();
  x.fillStyle="#fff";x.textAlign="center";font(x,800,26);x.fillText(String(i+1),R-64,y+s*.75+9);x.textAlign="right";
  x.fillStyle=k[5];font(x,700,s);ls.forEach(function(l){y+=s*1.5;x.fillText(l,R-40-74+6,y-s*.42)});y+=s*.31;
 });
 say(ok?"":"النص أطول من الصورة. احذف نقطة أو اختصر.");$("#dl").disabled=$("#sh").disabled=!ok;
}

function loadArt(gd){
 if(artFor===gd.id)return;artFor=gd.id;art=null;
 var i=new Image();i.onload=function(){if(artFor===gd.id){art=i;draw()}};i.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(gd.svg);
}
function apply(){
 $("#rx").hidden=true;
 if(mode==="idea"){var d=IDEAS[+$("#sel").value||0];setText(d[0],d[1],d[2])}
 else if(mode==="use"){var gd=GUIDES[+$("#sel").value||0];loadArt(gd);setText(gd.title,gd.steps,"طريقة_استخدام_الدواء")}
 else ing();
}
function ing(){
 var key=byName[$("#pick").value.trim()];
 if(!key){say("اختر مادة فعالة من القائمة.");return}
 var e=KB.ing[key],C=KB.classes[e.k]||["","",""],use=e.u||C[1],pts=[];
 if(C[0])pts.push("الفئة: "+C[0]+".");if(use)pts.push("يُستخدم في: "+use);
 [C[2],e.w].filter(Boolean).join(" ").split(/\.\s+/).map(function(z){return z.replace(/\.$/,"").trim()}).filter(Boolean).slice(0,4).forEach(function(z){pts.push(z+".")});
 if(pts.length<5)pts.push("الجرعة والمدة يحددهما الطبيب أو الصيدلي.");
 var ar=(e.ar||key).replace(/\s*\(.*?\)/g,"");
 setText("ماذا تعرف عن "+ar+"؟",pts,ar.trim().replace(/\s+/g,"_"),SITE+"?q="+encodeURIComponent(key));
 if(!OTC[e.k]){$("#rx").textContent="قد تكون هذه المادة وصفية. الإعلان عن الأدوية الوصفية للجمهور محظور في السعودية، فاجعل البوست للتوعية فقط: دون اسم تجاري أو سعر أو مكان بيع أو تشجيع على الاستخدام.";$("#rx").hidden=false}
}
function setMode(m){
 mode=m;press("#modes","data-m",m);var isIng=m==="ing";$("#pick").hidden=!isIng;$("#sel").hidden=isIng;
 $("#pickL").textContent=isIng?"اكتب اسم المادة الفعالة":m==="use"?"اختر الشكل الدوائي":"اختر الفكرة";$("#pickL").htmlFor=isIng?"pick":"sel";
 if(!isIng){$("#sel").innerHTML="";(m==="use"?GUIDES.map(function(q){return q.title}):IDEAS.map(function(q){return q[0]})).forEach(function(t,i){$("#sel").add(new Option(t,i))})}
 else if(!$("#pick").value)randomIng();
 apply();
}
function nameOf(k){return KB.ing[k].ar+" — "+k}
function randomIng(){var l=COMMON.filter(function(k){return KB&&KB.ing[k]&&byName[nameOf(k)]});if(l.length)$("#pick").value=nameOf(l[Math.floor(Math.random()*l.length)])}

function blob(cb){$("#c").toBlob(cb,"image/png")}
function fname(){return "sherbini-post-"+new Date().toISOString().slice(0,10)+"-"+H+".png"}
$("#modes").onclick=function(e){var m=e.target.getAttribute("data-m");if(m&&(m!=="ing"||KB))setMode(m)};
$("#sizes").onclick=function(e){var s=e.target.getAttribute("data-s");if(s){H=+s;press("#sizes","data-s",s);draw()}};
$("#themes").onclick=function(e){var s=e.target.getAttribute("data-c");if(s){theme=s;press("#themes","data-c",s);draw()}};
$("#sel").onchange=apply;$("#pick").onchange=apply;
$("#next").onclick=function(){if(mode==="ing")randomIng();else{var s=$("#sel"),n=s.options.length,i;do{i=Math.floor(Math.random()*n)}while(n>1&&i===s.selectedIndex);s.selectedIndex=i}apply()};
$("#t").oninput=$("#b").oninput=function(){caption();draw()};
$("#copy").onclick=function(){var t=$("#cap");(navigator.clipboard?navigator.clipboard.writeText(t.value):Promise.reject()).then(function(){say("تم نسخ الكلام.")},function(){t.select();document.execCommand("copy");say("تم نسخ الكلام.")})};
$("#dl").onclick=function(){blob(function(b){var a=document.createElement("a");a.href=URL.createObjectURL(b);a.download=fname();a.click();setTimeout(function(){URL.revokeObjectURL(a.href)},5000);say("نزلت الصورة.")})};
try{if(navigator.canShare&&navigator.canShare({files:[new File([""],"a.png",{type:"image/png"})]}))$("#sh").hidden=false}catch(x){}
$("#sh").onclick=function(){blob(function(b){navigator.share({files:[new File([b],fname(),{type:"image/png"})],text:$("#cap").value}).catch(function(){})})};

press("#sizes","data-s",H);press("#themes","data-c",theme);logo.onload=draw;logo.src="logo.png";setMode("idea");
fetch("kb.min.json?v=1").then(function(r){return r.json()}).then(function(j){
 KB=j;Object.keys(j.ing).sort().forEach(function(k){var e=j.ing[k];if(!e.ar||HIDE[e.k]||!j.classes[e.k])return;byName[nameOf(k)]=k;var o=document.createElement("option");o.value=nameOf(k);$("#ings").appendChild(o)});
}).catch(function(){say("تعذّر تحميل المواد الفعالة. الأفكار الجاهزة تعمل.")});
if(document.fonts)Promise.all(["600","700","800"].map(function(w){return document.fonts.load(w+" 40px Cairo","اب12ab")})).then(draw,draw);
})();
