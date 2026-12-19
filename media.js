/* الشربيني فارما — رسومات توعوية وفيديوهات شرح حسب الشكل الدوائي */
(function(){
"use strict";
/* معرّف محرك بحث جوجل المخصص (cx). لو فاضي، يظهر زر بحث جوجل بدل الصور. */
var GOOGLE_CX="55b7d9b4b22414a2b";
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}

/* ===== 1) تحديد نوع الإرشاد من الشكل الدوائي ===== */
function groupOf(form,name,cls){
 var f=String(form||"").toLowerCase(),n=String(name||"").toLowerCase();cls=cls||[];
 function has(k){return cls.indexOf(k)>-1}
 if(has("anesg")||has("nmb")||/vapour|dialysis|haemofiltration|sealant|irrigation|implant|intravesical|endotracheo|intrauterine/.test(f))return "pro";
 if(has("insulin"))return "insulin";
 if(/pre-filled pen/.test(f))return "pen";
 if(/inject|infusion|parenteral|intravenous|lyophilized/.test(f))return "inj";
 if(/^(solution|suspension|gel|powder)$/.test(f)&&/injection|\binj\b|\bvial\b/.test(n))return "inj";
 if(f==="gel"&&/\beye\b/.test(n))return "eyeoint";
 if(/vaginal|pessary/.test(f)||/vaginal/.test(n))return /delivery/.test(f)?"generic":"vag";
 if(/suppositor/.test(f))return "supp";
 if(/rectal|enema/.test(f))return "generic";
 if(/ear\/eye/.test(f))return "generic";
 if(/^eye drops|^ophthalmic/.test(f))return "eye";
 if(/^eye /.test(f))return "eyeoint";
 if(/^ear /.test(f))return "ear";
 if(/nasal spray/.test(f)||(f==="spray"&&/nasal/.test(n)))return "nasal";
 if(/nasal/.test(f))return "generic";
 if(/pressurised inhalation/.test(f))return "mdi";
 if(/inhalation powder/.test(f))return "dpi";
 if(/nebuliser/.test(f)||(/inhalation solution/.test(f)&&!/respimat/.test(n)))return "neb";
 if(/transdermal patch|cutaneous patch|medicated plaster/.test(f))return "patch";
 if(/shampoo|scalp|oral gel|mouthwash|oromucosal|chewing-gum/.test(f))return "generic";
 if(/^(cream|ointment|gel|lotion)$|^cutaneous/.test(f))return "cream";
 if(/sublingual/.test(f))return "subl";
 if(/orodispers|orally disintegrating|oral lyophilisate/.test(f))return "odt";
 if(/effervescent|^dispersible|soluble/.test(f))return "eff";
 if(/chewable/.test(f))return "chew";
 if(/lozenge/.test(f))return "loz";
 if(/tablet|capsule|caplet/.test(f))return "tab";
 if(/syrup|^oral (solution|suspension|drops|liquid)|^(powder|granules) for oral (solution|suspension)/.test(f))return "liq";
 return "generic";
}

/* ===== 2) نصوص الإرشاد (عامة، والمرجع نشرة العبوة) ===== */
var G={
 tab:["كيف تتناول الحبوب والكبسولات","tab",["ابلعها كاملة مع كوب ماء وأنت جالس أو واقف.","لا تكسرها أو تمضغها أو تفتحها إلا بعد سؤال الصيدلي، فبعض الأنواع يتأثر بذلك.","التزم بتعليمات الطعام (قبله أو بعده) المكتوبة على العبوة.","إذا نسيت جرعة فلا تضاعف التالية، وراجع النشرة."]],
 chew:["كيف تتناول الأقراص القابلة للمضغ","tongue",["امضغ القرص جيدًا قبل البلع، ما لم تذكر النشرة غير ذلك.","اشرب بعده ماءً إذا أوصت النشرة.","احفظه بعيدًا عن الأطفال، فطعمه قد يشبه الحلوى.","إذا نسيت جرعة فلا تضاعف التالية، وراجع النشرة."]],
 loz:["كيف تستخدم أقراص الاستحلاب","tongue",["ضع القرص في فمك واتركه يذوب ببطء.","لا تمضغه ولا تبلعه كاملًا.","لا تتجاوز عدد الأقراص اليومي المكتوب على العبوة.","قد يسبب الاختناق للأطفال الصغار، فاسأل الصيدلي عن العمر المناسب."]],
 eff:["كيف تحضّر الدواء الفوّار أو القابل للذوبان","eff",["ضع الجرعة في كمية الماء المذكورة على العبوة.","انتظر حتى تذوب أو تتفكك، ثم اشربها كلها.","لا تبلع القرص الفوّار جافًا ولا تضعه في فمك.","الأنواع الفوّارة قد تحتوي على صوديوم، فاسأل الصيدلي إن كنت تعاني من الضغط أو القلب أو الكلى."]],
 odt:["كيف تستخدم الأقراص الذائبة في الفم","tongue",["جفّف يديك قبل لمس القرص.","أخرجه من الشريط برفق وقت الاستخدام فقط.","ضعه على اللسان واتركه يذوب، ثم ابلع ريقك.","راجع النشرة لمعرفة هل يلزم شرب الماء معه."]],
 subl:["كيف تستخدم الأقراص تحت اللسان","under",["ضع القرص تحت اللسان، ولا تمضغه أو تبلعه.","اتركه حتى يذوب تمامًا.","لا تأكل أو تشرب حتى يذوب.","لا تتجاوز الجرعة التي حددها الطبيب."]],
 liq:["كيف تقيس الدواء السائل","liq",["رُجّ الزجاجة إذا كان مكتوبًا عليها ذلك.","استخدم الملعقة المدرّجة أو السرنجة الفموية المرفقة، وليس ملعقة المطبخ.","لو كان بودرة تُحضّر بالماء، فاطلب من الصيدلي تحضيرها أو شرح الطريقة.","اكتب تاريخ الفتح، وتخلّص منه بعد المدة المذكورة في النشرة."]],
 inj:["الأدوية التي تُعطى بالحقن","inj",["يعطيها ممرض أو طبيب، ولا تحقنها لنفسك إلا إذا درّبك فريقك الطبي على ذلك.","أخبرهم بأي حساسية سابقة وبكل أدويتك الحالية.","اطلب المساعدة فورًا عند ضيق التنفس أو تورم الوجه أو الطفح الشديد.","لا تُستخدم الإبرة إلا مرة واحدة، وتُرمى في حاوية الأدوات الحادة."]],
 pen:["كيف تستخدم القلم المعبّأ مسبقًا","pen",["لا تستخدمه لأول مرة إلا بعد تدريب من الطبيب أو الصيدلي.","تأكد من اسم الدواء والجرعة وتاريخ الصلاحية قبل كل حقنة.","غيّر مكان الحقن في كل مرة داخل المنطقة الموصوفة لك.","لا تشارك القلم مع أي شخص، وتخلّص منه أو من إبرته في حاوية الأدوات الحادة."]],
 insulin:["أساسيات استخدام الإنسولين","pen",["تأكد من اسم نوع الإنسولين وجرعتك قبل كل حقنة، فالأنواع تتشابه.","استخدم إبرة جديدة كل مرة، وغيّر مكان الحقن.","لا تشارك القلم أو الإبرة مع أي شخص حتى لو غيّرت الإبرة.","اعرف علامات هبوط السكر (رجفة، تعرّق، دوخة) واتفق مع طبيبك على خطة التصرف."]],
 cream:["كيف تستخدم الدواء الموضعي على الجلد","cream",["اغسل يديك، ونظّف المكان وجفّفه.","ضع الكمية الموصوفة على المكان المصاب فقط.","تجنّب العين والفم، ولا تغطِّ المكان بضمادة إلا بتوجيه الطبيب.","اغسل يديك بعدها، إلا إذا كانت اليد هي المكان المعالَج."]],
 eye:["كيف تضع قطرة العين","eye",["اغسل يديك، وانزع العدسات اللاصقة إلا إذا ذكرت النشرة غير ذلك.","أمِل رأسك للخلف واسحب الجفن السفلي لتكوين جيب صغير.","ضع قطرة واحدة دون أن يلمس طرف العبوة العين أو الرموش.","أغمض عينك واضغط برفق على زاويتها جهة الأنف نحو دقيقة."]],
 eyeoint:["كيف تضع مرهم أو جل العين","eyeoint",["اغسل يديك، وانزع العدسات اللاصقة.","اسحب الجفن السفلي وضع الكمية الموصوفة داخله.","لا تدع طرف الأنبوب يلمس العين أو الجفن.","أغمض عينك قليلًا. قد تتشوش الرؤية مؤقتًا، فلا تقد السيارة حتى تصفو."]],
 ear:["كيف تضع قطرة الأذن","ear",["دفّئ العبوة بين يديك بضع دقائق، فالقطرة الباردة قد تسبب دوخة.","استلقِ على جنبك والأذن المصابة للأعلى.","ضع عدد القطرات الموصوف دون إدخال الطرف في الأذن.","ابقَ على جنبك بضع دقائق. ولا تستخدمها مع ثقب الطبلة إلا بموافقة الطبيب."]],
 nasal:["كيف تستخدم بخاخ الأنف","nasal",["نظّف أنفك برفق، ورُجّ العبوة إذا ذكرت النشرة ذلك.","أمِل رأسك قليلًا للأمام، ووجّه البخاخ بعيدًا عن الحاجز الأوسط.","بُخّ مع شهيق خفيف، ولا تستنشق بقوة.","بخاخات الاحتقان لها مدة استخدام قصيرة، فلا تتجاوز المدة المكتوبة في النشرة."]],
 mdi:["كيف تستخدم بخاخ الصدر المضغوط","mdi",["انزع الغطاء ورُجّ البخاخ جيدًا، ثم أخرج الزفير بعيدًا عنه.","أطبق شفتيك على الفوهة، واضغط مرة واحدة مع بداية شهيق بطيء وعميق.","احبس نفسك نحو 10 ثوانٍ أو قدر ما تستطيع براحة.","تمضمض بالماء وابصقه إذا كان البخاخ يحتوي على كورتيزون. واسأل عن القمع (السبيسر)، خصوصًا للأطفال."]],
 dpi:["كيف تستخدم بخاخ البودرة الجافة","dpi",["جهّز الجرعة بحسب نوع جهازك، فكل جهاز له طريقة مختلفة.","أخرج الزفير بعيدًا عن الجهاز، ولا تنفخ داخله.","أطبق شفتيك وخذ شهيقًا قويًا وعميقًا، ثم احبس نفسك بضع ثوانٍ.","كبسولات الاستنشاق توضع في الجهاز ولا تُبلع. وتمضمض بعد الأنواع المحتوية على كورتيزون."]],
 neb:["كيف تستخدم محلول جهاز البخار","neb",["اغسل يديك، وضع الجرعة الموصوفة في كوب الجهاز.","اجلس معتدلًا وثبّت القناع أو قطعة الفم جيدًا.","تنفّس بهدوء حتى ينتهي البخار.","نظّف القطع وجفّفها بعد كل استخدام بحسب تعليمات الجهاز."]],
 supp:["كيف تستخدم اللبوس (التحاميل)","supp",["اغسل يديك وأزل الغلاف كاملًا.","استلقِ على جنبك واثنِ ركبتك العليا نحو صدرك.","أدخل التحميلة برفق من فتحة الشرج، ثم ابقَ مستلقيًا بضع دقائق.","إذا كانت لينة فبرّدها في الثلاجة قليلًا قبل إزالة الغلاف."]],
 vag:["كيف تستخدمين المستحضر المهبلي","night",["اغسلي يديك قبل الاستخدام وبعده.","استخدمي أداة الإدخال المرفقة بحسب الرسم في النشرة.","كثير من الأنواع يُفضّل استخدامه قبل النوم.","أكملي المدة الموصوفة، واستشيري الطبيبة في الحمل."]],
 patch:["كيف تستخدم اللصقة الدوائية","patch",["ضعها على جلد نظيف وجاف وسليم، في المكان الذي تحدده النشرة.","اضغط عليها براحة يدك حتى تثبت جيدًا، ولا تقصّها إلا إذا سمحت النشرة.","انزع القديمة قبل وضع الجديدة إن كانت تُستبدل، وغيّر المكان.","أبعدها عن الحرارة المباشرة، واطوِ المستعملة على نفسها وتخلّص منها بعيدًا عن الأطفال."]],
 pro:["دواء يستخدمه الفريق الطبي","pro",["يُستخدم هذا النوع داخل المستشفى أو بإشراف فريق طبي مختص.","أخبر الفريق بأي حساسية أو مرض مزمن لديك.","أخبرهم بكل أدويتك ومكملاتك الحالية.","اسأل عن الأعراض التي تستدعي إبلاغهم بعد العلاج."]],
 generic:["قبل استخدام الدواء","leaf",["اقرأ طريقة الاستخدام في نشرة العبوة.","تأكد من الاسم والتركيز وتاريخ الصلاحية.","اسأل الصيدلي عن الطريقة والمدة المناسبة لك.","احفظه بعيدًا عن متناول الأطفال وبحسب تعليمات التخزين."]]
};

/* ===== 3) الرسومات (SVG أصلية) ===== */
var B="#0b6fa8",D="#0a4f7a",T="#12a38a",L="#cfe6f3",W="#ffffff",Y="#f5b942",S="#f0c9a8",S2="#d9a37c";
function svg(b){return '<svg viewBox="0 0 320 180" aria-hidden="true" focusable="false"><rect width="320" height="180" fill="#e6f3f9"/><circle cx="262" cy="40" r="62" fill="#d4ebf3"/><circle cx="48" cy="156" r="54" fill="#d6f0ea"/>'+b+'</svg>'}
function drop(x,y,s){return '<path transform="translate('+x+' '+y+') scale('+s+')" d="M0-14C6-5 9 0 9 5A9 9 0 0 1-9 5C-9 0-6-5 0-14Z" fill="'+B+'"/>'}
function glass(x,y){return '<path d="M'+x+' '+y+'h64l-7 92a8 8 0 0 1-8 7h-34a8 8 0 0 1-8-7z" fill="'+W+'" stroke="'+D+'" stroke-width="4" stroke-linejoin="round"/><path d="M'+(x+5)+' '+(y+30)+'h54l-4.500 58a5 5 0 0 1-5 5h-35a5 5 0 0 1-5-5z" fill="#8fcbe8"/>'}
function caps(x,y,r){return '<g transform="translate('+x+' '+y+') rotate('+r+')"><rect x="-34" y="-14" width="68" height="28" rx="14" fill="'+W+'"/><path d="M0-14h20a14 14 0 0 1 0 28H0z" fill="'+T+'"/><rect x="-34" y="-14" width="68" height="28" rx="14" fill="none" stroke="'+D+'" stroke-width="4"/></g>'}
function pill(x,y){return '<circle cx="'+x+'" cy="'+y+'" r="19" fill="'+W+'" stroke="'+D+'" stroke-width="4"/><path d="M'+(x-11)+' '+y+'h22" stroke="'+D+'" stroke-width="3" stroke-linecap="round"/>'}
var head='<path d="M150 180v-30c-22-8-36-30-36-58 0-34 24-58 58-58 32 0 52 20 54 50l14 24c2 4 0 7-4 7h-10v17c0 10-7 16-16 16h-12v32z" fill="'+S+'"/><path d="M114 96c-8-44 22-72 60-70 26 1 44 14 51 34-26 8-52 4-66-6-4 18-14 24-18 42z" fill="'+D+'"/><circle cx="212" cy="86" r="4" fill="'+D+'"/>';
var A={
 tab:function(){return glass(176,42)+caps(98,72,-24)+pill(86,124)+pill(134,118)},
 eff:function(){var b="";[[196,128,5],[214,112,7],[206,92,4],[222,82,5],[190,104,4],[212,62,4],[198,48,3]].forEach(function(c){b+='<circle cx="'+c[0]+'" cy="'+c[1]+'" r="'+c[2]+'" fill="'+W+'" opacity=".95"/>'});return glass(176,42)+b+pill(98,88)+'<path d="M128 88h30m-9-9 9 9-9 9" fill="none" stroke="'+T+'" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>'},
 tongue:function(){return '<path d="M84 78c30-34 58-30 76-16 18-14 46-18 76 16-12 48-42 72-76 72s-64-24-76-72z" fill="#c95b62"/><path d="M100 80c34 10 86 10 120 0-12 32-32 46-60 46s-48-14-60-46z" fill="#5d2530"/><path d="M118 108c10-20 74-20 84 0 2 24-18 38-42 38s-44-14-42-38z" fill="#ee8c90"/><path d="M160 102v34" stroke="#d66f76" stroke-width="3" stroke-linecap="round"/>'+pill(160,112)},
 under:function(){return '<path d="M84 72c30-34 58-30 76-16 18-14 46-18 76 16-10 62-42 92-76 92s-66-30-76-92z" fill="#c95b62"/><path d="M100 74c34 8 86 8 120 0-10 48-32 72-60 72s-50-24-60-72z" fill="#5d2530"/><path d="M116 78c30 5 58 5 88 0 0 22-22 34-44 34s-44-12-44-34z" fill="#ee8c90"/><path d="M160 84v22" stroke="#d66f76" stroke-width="3" stroke-linecap="round"/><ellipse cx="160" cy="130" rx="17" ry="8" fill="'+W+'" stroke="'+D+'" stroke-width="4"/>'},
 eyeoint:function(){return A.eye().replace(drop(160,72,.75),'<path d="M160 50c8 8-8 14 0 22s-8 12 0 20" fill="none" stroke="'+Y+'" stroke-width="6" stroke-linecap="round"/>')},
 liq:function(){return '<rect x="92" y="30" width="44" height="22" rx="5" fill="'+D+'"/><path d="M96 52h36v12c16 5 22 14 22 28v54a10 10 0 0 1-10 10H84a10 10 0 0 1-10-10V92c0-14 6-23 22-28z" fill="#c98642" stroke="'+D+'" stroke-width="4"/><rect x="82" y="96" width="64" height="40" rx="5" fill="'+W+'"/><path d="M92 108h44M92 120h28" stroke="'+B+'" stroke-width="4" stroke-linecap="round"/><g transform="translate(220 92)"><rect x="-14" y="-46" width="28" height="84" rx="5" fill="'+W+'" stroke="'+D+'" stroke-width="4"/><rect x="-11" y="-4" width="22" height="39" fill="#c98642"/><path d="M-12-30h10M-12-16h10M-12-2h10M-12 12h10M-12 26h10" stroke="'+D+'" stroke-width="2.500"/><path d="M0 38v16" stroke="'+D+'" stroke-width="7" stroke-linecap="round"/><path d="M0-46v-18M-14-64h28" stroke="'+D+'" stroke-width="6" stroke-linecap="round"/></g>'},
 inj:function(){return '<g transform="translate(150 92) rotate(-28)"><rect x="-50" y="-17" width="100" height="34" rx="5" fill="'+W+'" stroke="'+D+'" stroke-width="4"/><rect x="-18" y="-13" width="65" height="26" fill="#8fcbe8"/><path d="M-30-17v12M-10-17v12M10-17v12M30-17v12" stroke="'+D+'" stroke-width="3"/><path d="M-50 0h-36M-86-17v34" stroke="'+D+'" stroke-width="7" stroke-linecap="round"/><path d="M50 0h14" stroke="'+T+'" stroke-width="12"/><path d="M64 0h38" stroke="'+D+'" stroke-width="3" stroke-linecap="round"/></g><g transform="translate(252 122)"><path d="M0-32 26-22v20C26 16 14 28 0 34-14 28-26 16-26-2v-20z" fill="'+T+'"/><path d="M0-14v28M-14 0h28" stroke="'+W+'" stroke-width="7" stroke-linecap="round"/></g>'},
 pen:function(){return '<g transform="translate(156 88) rotate(-18)"><rect x="-96" y="-17" width="130" height="34" rx="9" fill="'+B+'"/><rect x="-108" y="-11" width="16" height="22" rx="4" fill="'+Y+'"/><rect x="-74" y="-9" width="30" height="18" rx="4" fill="'+W+'"/><path d="M-66 0h14" stroke="'+D+'" stroke-width="4" stroke-linecap="round"/><rect x="-26" y="-10" width="52" height="20" rx="4" fill="'+L+'"/><path d="M34-13h26l14 8v10l-14 8H34z" fill="'+W+'" stroke="'+D+'" stroke-width="4" stroke-linejoin="round"/><path d="M74 0h24" stroke="'+D+'" stroke-width="3" stroke-linecap="round"/></g><g transform="translate(246 134)"><path d="M-24-16h48l-5 42h-38z" fill="'+Y+'"/><rect x="-28" y="-24" width="56" height="11" rx="4" fill="'+D+'"/><path d="M0-6v14" stroke="'+D+'" stroke-width="5" stroke-linecap="round"/><circle cy="17" r="3" fill="'+D+'"/></g>'},
 cream:function(){return '<path d="M0 128c60-22 120-24 178-14 50 8 100 6 142-6v72H0z" fill="'+S+'"/><g transform="translate(178 70) rotate(146)"><path d="M-70-22v44L26 14v-28z" fill="'+W+'" stroke="'+D+'" stroke-width="4" stroke-linejoin="round"/><path d="M-58-14v28L-8 10v-20z" fill="'+T+'"/><rect x="-80" y="-24" width="12" height="48" rx="3" fill="'+D+'"/><rect x="26" y="-10" width="16" height="20" rx="3" fill="'+D+'"/></g><path d="M92 118c8-14 22-12 28-22 6 12 22 10 28 24 4 12-58 12-56-2z" fill="'+W+'" stroke="'+L+'" stroke-width="3"/>'},
 eye:function(){return '<path d="M70 112c32-42 148-42 180 0-32 42-148 42-180 0z" fill="'+W+'" stroke="'+S2+'" stroke-width="6" stroke-linejoin="round"/><circle cx="160" cy="112" r="28" fill="'+B+'"/><circle cx="160" cy="112" r="13" fill="#0f2a3d"/><circle cx="169" cy="103" r="5" fill="'+W+'"/><path d="M82 156c46 18 110 18 156 0" fill="none" stroke="'+S2+'" stroke-width="5" stroke-linecap="round"/><g transform="translate(160 26)"><rect x="-17" y="-34" width="34" height="42" rx="5" fill="'+T+'"/><path d="M-11 8h22l-6 17h-10z" fill="'+W+'" stroke="'+D+'" stroke-width="3"/></g>'+drop(160,72,.75)},
 ear:function(){return '<path d="M130 164c-30-6-30-34-38-50C76 78 100 44 140 44s62 32 52 66c-6 20-26 24-30 40-4 12-16 18-32 14z" fill="'+S+'" stroke="'+S2+'" stroke-width="5"/><path d="M116 106c-10-24 4-42 26-42 20 0 32 16 26 32-6 14-24 14-24 30" fill="none" stroke="'+S2+'" stroke-width="6" stroke-linecap="round"/><g transform="translate(232 48) rotate(52)"><rect x="-17" y="-34" width="34" height="42" rx="5" fill="'+T+'"/><path d="M-11 8h22l-6 18h-10z" fill="'+W+'" stroke="'+D+'" stroke-width="3"/></g>'+drop(194,80,.7)},
 nasal:function(){return '<g transform="translate(-34 0)">'+head+'</g><g transform="translate(238 128) rotate(-14)"><path d="M-7-28h14l5 24h-24z" fill="'+W+'" stroke="'+D+'" stroke-width="4" stroke-linejoin="round"/><rect x="-22" y="-5" width="44" height="10" rx="4" fill="'+D+'"/><rect x="-17" y="5" width="34" height="44" rx="6" fill="'+T+'"/></g><g fill="'+B+'"><circle cx="222" cy="92" r="3"/><circle cx="214" cy="84" r="3"/><circle cx="228" cy="82" r="3"/></g>'},
 mdi:function(){return '<g transform="translate(-46 0)">'+head+'</g><g transform="translate(236 116)"><rect x="-8" y="-66" width="32" height="40" rx="6" fill="#9db4c2" stroke="'+D+'" stroke-width="3"/><path d="M-14-34h44v60a8 8 0 0 1-8 8h-56V8h20z" fill="'+B+'"/><rect x="-42" y="8" width="10" height="26" rx="3" fill="'+D+'"/></g><path d="M252 22v18m-8-8 8 8 8-8" fill="none" stroke="'+T+'" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>'},
 dpi:function(){return '<circle cx="152" cy="94" r="56" fill="'+W+'" stroke="'+D+'" stroke-width="5"/><path d="M152 38a56 56 0 0 1 0 112z" fill="'+T+'"/><rect x="60" y="78" width="44" height="32" rx="8" fill="'+D+'"/><rect x="134" y="80" width="36" height="28" rx="5" fill="'+W+'" stroke="'+D+'" stroke-width="3"/><path d="M144 94h16" stroke="'+D+'" stroke-width="4" stroke-linecap="round"/><path d="M226 70c18 0 18-22 4-22M226 94h34c16 0 16 22 2 22M226 118h14" fill="none" stroke="'+B+'" stroke-width="6" stroke-linecap="round"/>'},
 neb:function(){return '<g transform="translate(-46 0)">'+head+'</g><path d="M162 92c20-4 36 2 38 18 0 18-16 30-34 28z" fill="#a9dcef" stroke="'+D+'" stroke-width="4" opacity=".95"/><path d="M196 124c28 8 20 34 50 34" fill="none" stroke="'+D+'" stroke-width="5"/><rect x="238" y="122" width="62" height="44" rx="8" fill="'+T+'"/><circle cx="256" cy="144" r="7" fill="'+W+'"/><path d="M274 138h14M274 150h14" stroke="'+W+'" stroke-width="4" stroke-linecap="round"/><g fill="'+W+'"><circle cx="222" cy="92" r="9"/><circle cx="236" cy="82" r="12"/><circle cx="252" cy="90" r="9"/></g>'},
 supp:function(){function s(x){return '<path d="M'+x+' 130V88c0-22 12-38 20-46 8 8 20 24 20 46v42a8 8 0 0 1-8 8h-24a8 8 0 0 1-8-8z" fill="'+W+'" stroke="'+D+'" stroke-width="4"/><path d="M'+(x+10)+' 120V92" stroke="'+L+'" stroke-width="6" stroke-linecap="round"/>'}return '<rect x="72" y="30" width="176" height="122" rx="14" fill="'+T+'" opacity=".35"/><path d="M72 152h176" stroke="'+D+'" stroke-width="4" stroke-dasharray="3 9" stroke-linecap="round"/>'+s(88)+s(140)+s(192)},
 night:function(){return '<path d="M218 30a36 36 0 1 0 34 50 30 30 0 0 1-34-50z" fill="'+Y+'"/><rect x="70" y="66" width="104" height="78" rx="8" fill="'+W+'" stroke="'+D+'" stroke-width="4"/><path d="M70 92h104" stroke="'+T+'" stroke-width="12"/><path d="M88 116h50M88 128h32" stroke="'+L+'" stroke-width="5" stroke-linecap="round"/><g fill="'+B+'"><circle cx="196" cy="126" r="4"/><circle cx="250" cy="112" r="3"/><circle cx="178" cy="40" r="3"/></g>'},
 patch:function(){return '<path d="M60 180c0-70 14-118 58-128 36-8 88-8 124 4 34 12 44 60 46 124z" fill="'+S+'"/><g transform="rotate(-12 172 108)"><rect x="118" y="78" width="108" height="62" rx="14" fill="'+W+'" stroke="'+D+'" stroke-width="4"/><rect x="142" y="92" width="60" height="34" rx="6" fill="'+T+'"/><path d="M172 99v20M162 109h20" stroke="'+W+'" stroke-width="5" stroke-linecap="round"/></g>'},
 pro:function(){return '<path d="M98 180c0-38 24-56 62-56s62 18 62 56z" fill="'+W+'" stroke="'+D+'" stroke-width="4"/><path d="M140 124l20 24 20-24" fill="'+T+'"/><circle cx="160" cy="78" r="38" fill="'+S+'"/><path d="M122 76c-4-34 18-48 38-48s42 14 38 48c-8-12-14-20-20-22-14 8-40 8-56 22z" fill="'+D+'"/><circle cx="147" cy="84" r="3.500" fill="'+D+'"/><circle cx="173" cy="84" r="3.500" fill="'+D+'"/><path d="M150 98c6 5 14 5 20 0" fill="none" stroke="'+D+'" stroke-width="3" stroke-linecap="round"/><g transform="translate(252 112)"><rect x="-26" y="-26" width="52" height="52" rx="12" fill="'+T+'"/><path d="M0-14v28M-14 0h28" stroke="'+W+'" stroke-width="8" stroke-linecap="round"/></g>'},
 leaf:function(){return '<rect x="60" y="52" width="92" height="96" rx="8" fill="'+T+'"/><rect x="60" y="76" width="92" height="34" fill="'+W+'"/><path d="M106 82v22M95 93h22" stroke="'+B+'" stroke-width="6" stroke-linecap="round"/><path d="M174 34h62l22 22v92h-84z" fill="'+W+'" stroke="'+D+'" stroke-width="4" stroke-linejoin="round"/><path d="M236 34v22h22" fill="'+L+'" stroke="'+D+'" stroke-width="4" stroke-linejoin="round"/><path d="M190 76h50M190 92h50M190 108h50M190 124h30" stroke="'+B+'" stroke-width="5" stroke-linecap="round"/>'}
};

/* ===== 4) الفيديوهات ===== */
/* فيديوهات رسمية من صفحة «كيف تستخدم؟» بموقع وزارة الصحة السعودية */
var MOH="وزارة الصحة السعودية";
var EMBED={
 mdi:["IcS-AMn4dCc","الطريقة الصحيحة لاستخدام بخاخ الربو الإسعافي",MOH],
 insulin:["7SLD3YQtNoE","طريقة استخدام قلم الإنسولين",MOH]
};
var AL="https://www.asthmaandlung.org.uk/living-with/inhaler-videos";
var LINKS={
 mdi:[[AL+"/pmdi","استخدام البخاخ المضغوط — Asthma + Lung UK (إنجليزي)"],[AL+"/spacer-with-mask","استخدام القمع للأطفال — Asthma + Lung UK (إنجليزي)"]],
 dpi:[[AL,"اختر نوع جهازك وشاهد طريقته — Asthma + Lung UK (إنجليزي)"]],
 nasal:[[AL+"/nasal-spray","استخدام بخاخ الأنف — Asthma + Lung UK (إنجليزي)"]],
 eye:[["https://eyedoctors.ie/your-eye-health/how-to-use-eyedrops.asp","وضع قطرة العين — مستشفى King's College (إنجليزي)"]]
};
function searchUrl(m,g){
 var one=m.ings&&m.ings.length===1?m.ings[0]:"",q="دواء "+(one||m.name||m.ing||"")+(g==="inj"||g==="pro"?" معلومات للمرضى":" طريقة الاستخدام");
 return "https://www.youtube.com/results?search_query="+encodeURIComponent(q.replace(/\s+/g," ").trim());
}

/* ===== 5) صور العبوات الحقيقية: photos/index.json = {رقم التسجيل: [أسماء الصور]} ===== */
var BASE=(document.currentScript&&document.currentScript.src||"media.js").replace(/media\.js.*$/,"");
var PH=fetch(BASE+"photos/index.json",{cache:"no-cache"}).then(function(r){return r.ok?r.json():{}}).catch(function(){return {}});
function fillPhotos(){
 PH.then(function(all){
  [].forEach.call(document.querySelectorAll(".shph[data-r]"),function(el){
   var reg=el.getAttribute("data-r"),t=el.getAttribute("data-n"),list=Object.prototype.hasOwnProperty.call(all,reg)?all[reg]:[];
   el.removeAttribute("data-r");
   if(!list.length)return;
   el.querySelector("h4").insertAdjacentHTML("afterend",'<div class="shg">'+list.map(function(f,i){var u=esc(BASE+"photos/"+encodeURIComponent(f));
    return '<a href="'+u+'" target="_blank" rel="noopener"><img src="'+u+'" loading="lazy" alt="صورة عبوة '+esc(t)+(list.length>1?" ("+(i+1)+")":"")+'"></a>'}).join("")+'</div><p>قد يختلف شكل العبوة باختلاف الإصدار أو الحجم. تأكد دائمًا من الاسم والتركيز المكتوبين على علبتك.</p>');
  })})}
/* اسم الدواء بدون التركيز والشكل، لأن النتائج به أدق. إذا بدأ الاسم برقم يُستخدم كاملًا */
function brand(n){
 n=String(n||"").replace(/[\\\/-]+/g," ").replace(/\s+/g," ").trim();
 var b=n.split(/\s(?=[\d.,]*\d\s?(?:%|mg|mcg|µg|ug|g|gm|ml|iu|i\.?u|u|units?|mmol|meq)\b|[\d.,]+\s?%)|\s(?:f\.?c\.?|film|tablets?|tabs?|caps?|capsules?|caplets?|syrup|susp|suspension|injection|inj|vials?|amp|ampoules?|cream|ointment|gel|drops|solution|powder)\b/i)[0].trim();
 return /[a-z]{3}/i.test(b)?b:n;
}
/* صور جوجل تُعرض بأداة جوجل الرسمية (Programmable Search Element)، ولا تُنسخ إلى الموقع */
var gReady=null,gN=0;
function loadGoogle(){
 if(gReady)return gReady;
 gReady=new Promise(function(ok,no){
  window.__gcse={parsetags:"explicit",initializationCallback:function(){ok()}};
  var s=document.createElement("script");s.async=true;s.src="https://cse.google.com/cse.js?cx="+encodeURIComponent(GOOGLE_CX);s.onerror=no;document.head.appendChild(s);
 });
 return gReady;
}
function fillGoogle(){
 [].forEach.call(document.querySelectorAll(".shgo[data-q]"),function(el){
  var q=el.getAttribute("data-q");el.removeAttribute("data-q");
  loadGoogle().then(function(){
   if(!document.body.contains(el))return;
   var id="shgo"+(++gN);el.id=id;el.textContent="";
   google.search.cse.element.render({div:id,tag:"searchresults-only",gname:id,attributes:{enableImageSearch:true,defaultToImageSearch:true,disableWebSearch:true,imageSearchLayout:"popup",safeSearch:"active",autoSearchOnLoad:false}});
   google.search.cse.element.getElement(id).execute(q);
  }).catch(function(){el.textContent="تعذّر تحميل صور جوجل. استخدم الزر بالأسفل."});
 });
}
function photos(m){
 var u="https://www.google.com/search?udm=2&q="+encodeURIComponent((m.name||"")+" علبة دواء السعودية");
 setTimeout(fillPhotos,0);
 var gq=brand(m.name),g="";
 if(GOOGLE_CX&&gq){g='<div class="shgo" data-q="'+esc(gq)+'">جارٍ تحميل الصور من جوجل…</div>';setTimeout(fillGoogle,0)}
 return '<div class="shph" data-r="'+esc(m.reg||"")+'" data-n="'+esc(m.name||"")+'"><h4>صور العبوة</h4>'+(g?'<h5>صور حسب جوجل</h5>':'')+g+'<a class="shl yt" href="'+esc(u)+'" target="_blank" rel="noopener">'+(g?'المزيد من الصور في جوجل':'صور الدواء حسب جوجل')+'</a><p>الصور حسب نتائج جوجل ومن مواقع مختلفة، ولم يراجعها الموقع. قد تكون لتركيز أو شركة أو بلد آخر، فلا تعتمد عليها للتعرّف على دواء.</p></div>';
}

/* ===== 6) المشاركة ===== */
var SITE="https://sleem20262026-cpu.github.io/sherbini-pharma-site/";
function share(m){
 var c=document.querySelector('link[rel="canonical"]'),url=document.getElementById("shm-root")&&c?c.href:SITE+"?q="+encodeURIComponent(m.reg||m.name||"");
 var t="معلومات عن "+(m.ar||m.name||"الدواء")+" من الشربيني فارما";
 return '<div class="shs"><h4>شارك صفحة الدواء</h4><div><a class="wa" href="https://wa.me/?text='+encodeURIComponent(t+"\n"+url)+'" target="_blank" rel="noopener">واتساب</a><a class="tg" href="https://t.me/share/url?url='+encodeURIComponent(url)+"&text="+encodeURIComponent(t)+'" target="_blank" rel="noopener">تيليجرام</a><button type="button" class="shc" data-u="'+esc(url)+'">نسخ الرابط</button></div></div>';
}

function html(m){
 var g=groupOf(m.form,m.name,m.cls),x=G[g],v=EMBED[g],h;
 if(g==="insulin"&&!/pen|solostar/i.test(m.name+" "+m.form))v=null;
 /* فيديو الوزارة عن البخاخ الإسعافي، فلا يظهر مع البخاخات الوقائية حتى لا يُفهم أنها للنوبات */
 var rescue=/salbutamol|albuterol|terbutaline/i.test(m.ing||"")&&!/,|\+/.test(m.ing||"");
 if(g==="mdi"&&!rescue)v=null;
 h='<section class="shm" aria-label="صور وفيديوهات">'+photos(m)+'<figure>'+svg(A[x[1]]())+'<figcaption><h4>'+x[0]+'</h4><ol>'+x[2].map(function(t){return "<li>"+t+"</li>"}).join("")+'</ol></figcaption></figure>';
 h+='<div class="shv"><h4>فيديوهات شرح</h4>';
 if(v)h+='<button type="button" class="shp" data-yt="'+v[0]+'" data-t="'+esc(v[1])+'"><span class="shi" aria-hidden="true"></span><span><b>'+v[1]+'</b><small>'+v[2]+' · يعمل عبر يوتيوب</small></span></button>';
 (LINKS[g]||[]).forEach(function(l){h+='<a class="shl" href="'+l[0]+'" target="_blank" rel="noopener">'+l[1]+'</a>'});
 h+='<a class="shl yt" href="'+esc(searchUrl(m,g))+'" target="_blank" rel="noopener">ابحث عن فيديوهات هذا الدواء على يوتيوب</a>';
 h+='<p>نتائج بحث يوتيوب من مصادر مختلفة لم يراجعها الموقع، وقد تكون غير دقيقة. لا تغيّر علاجك بناءً عليها. الإرشادات أعلاه عامة، والمرجع نشرة العبوة والصيدلي.</p></div>'+share(m)+'</section>';
 return h;
}

var css='.shm{margin:16px 0;border:1px solid var(--line,#dbe6ee);border-radius:18px;overflow:hidden;background:var(--card,#fff);color:var(--ink,#0f2a3d);line-height:1.7}'+
'.shm figure{margin:0}.shm svg{display:block;width:100%;height:auto;max-height:240px;background:#e6f3f9}'+
'.shm figcaption,.shv,.shph{padding:14px 16px}.shm h4{margin:0 0 8px;font-size:1.08rem;color:var(--pri,#0b6fa8)}'+
'.shm ol{margin:0;padding:0;list-style:none;counter-reset:s}.shm li{counter-increment:s;position:relative;padding-inline-start:38px;margin:9px 0}'+
'.shm li:before{content:counter(s);position:absolute;inset-inline-start:0;top:1px;width:26px;height:26px;border-radius:50%;background:#0f7f6c;color:#fff;font-weight:700;font-size:.85rem;display:flex;align-items:center;justify-content:center}'+
'.shph{border-bottom:1px solid var(--line,#dbe6ee)}.shg{display:flex;gap:10px;overflow-x:auto;margin:0 0 8px}.shg a{flex:0 0 auto;max-width:100%}.shg img{display:block;height:220px;max-width:100%;object-fit:contain;background:#fff;border:1px solid var(--line,#dbe6ee);border-radius:12px}'+
'.shgo{min-height:60px;max-height:420px;overflow:auto;background:#fff;color:#333;border-radius:12px;margin:0 0 8px}.shm h5{margin:0 0 6px;font-size:.95rem}'+
'.shgo .gsc-results-wrapper-overlay{position:static!important;inset:auto!important;width:auto!important;height:auto!important;margin:0!important;padding:8px!important;box-shadow:none!important;overflow:visible!important;opacity:1!important}'+
'.gsc-modal-background-image{display:none!important}.gsc-overflow-hidden{overflow:visible!important}.shgo .gsc-results-close-btn{display:none!important}'+
'.shs{border-top:1px solid var(--line,#dbe6ee);padding:14px 16px}.shs div{display:flex;gap:8px;flex-wrap:wrap}.shs a,.shs button{flex:1 1 90px;text-align:center;border:0;border-radius:12px;padding:10px 14px;font:inherit;font-weight:600;color:#fff;text-decoration:none;cursor:pointer}.shs .wa{background:#0f7a43}.shs .tg{background:#1478ab}.shs .shc{background:#0a4f7a}'+
'.shv{border-top:1px solid var(--line,#dbe6ee)}.shp{display:flex;align-items:center;gap:14px;width:100%;border:0;border-radius:14px;background:#0a4f7a;color:#fff;font:inherit;text-align:start;padding:16px;cursor:pointer;margin-bottom:10px}'+
'.shp:hover{background:#0b6fa8}.shp small{display:block;opacity:.9}.shi{flex:none;width:46px;height:46px;border-radius:50%;background:#fff;position:relative}'+
'.shi:after{content:"";position:absolute;left:18px;top:13px;border-style:solid;border-width:10px 0 10px 15px;border-color:transparent transparent transparent #0a4f7a}'+
'.shm .shl{display:block;border:1px solid var(--line,#dbe6ee);border-radius:12px;padding:10px 14px;margin:8px 0;color:var(--pri,#0b6fa8);text-decoration:none;font-weight:600}.shm .shl:hover{border-color:var(--pri,#0b6fa8)}'+
'.shm .shl.yt{background:var(--chip,#e6f1f8)}.shv p,.shph p{margin:10px 0 0;font-size:.84rem;color:var(--mut,#5b7283)}'+
'.shf{position:relative;padding-top:56.25%;border-radius:14px;overflow:hidden;background:#000;margin-bottom:10px}.shf iframe{position:absolute;inset:0;width:100%;height:100%;border:0}'+
'@media(min-width:640px){.shm figure{display:grid;grid-template-columns:2fr 3fr;align-items:stretch}.shm figure svg{height:100%;max-height:none;object-fit:cover}}';
var st=document.createElement("style");st.textContent=css;document.head.appendChild(st);

document.addEventListener("click",function(e){
 var b=e.target.closest&&e.target.closest(".shc");if(!b)return;
 var u=b.getAttribute("data-u"),ok=function(){b.textContent="تم النسخ";setTimeout(function(){b.textContent="نسخ الرابط"},2000)},no=function(){window.prompt("انسخ الرابط:",u)};
 if(navigator.clipboard)navigator.clipboard.writeText(u).then(ok,no);else no();
});
/* الفيديو لا يُحمَّل من يوتيوب إلا بعد ضغط الزائر */
document.addEventListener("click",function(e){
 var b=e.target.closest&&e.target.closest(".shp");if(!b)return;
 var d=document.createElement("div");d.className="shf";
 var f=document.createElement("iframe");
 f.src="https://www.youtube-nocookie.com/embed/"+b.getAttribute("data-yt")+"?autoplay=1&rel=0&hl=ar";
 f.title=b.getAttribute("data-t");f.allow="autoplay; encrypted-media; picture-in-picture; fullscreen";f.allowFullscreen=true;
 f.referrerPolicy="strict-origin-when-cross-origin";
 d.appendChild(f);b.replaceWith(d);
});

window.SHERBINI_MEDIA={html:html,group:groupOf,guides:function(){return Object.keys(G).filter(function(k){return k!=="pro"&&k!=="generic"}).map(function(k){return{id:k,title:G[k][0],steps:G[k][2],svg:svg(A[G[k][1]]()).replace(/<circle[^>]*fill="#d(?:4ebf3|6f0ea)"\/>/g,"").replace("<svg ",'<svg xmlns="http://www.w3.org/2000/svg" width="960" height="540" ')}})}};

/* صفحات الأدوية الثابتة داخل مجلد drugs */
function mount(){
 var el=document.getElementById("shm-root");if(!el)return;
 try{el.innerHTML=html(JSON.parse(el.getAttribute("data-m")))}catch(x){}
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",mount);else mount();
})();
