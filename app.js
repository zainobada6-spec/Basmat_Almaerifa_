const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const vocational=[['💻','تكنولوجيا المعلومات','التعرّف إلى الحوسبة والتطبيقات الرقمية وحل المشكلات التقنية.'],['🏗️','الهندسة','المهارات الهندسية والتطبيقات العملية والتقنيات المرتبطة بالتصميم والتنفيذ.'],['📊','الأعمال','أساسيات الأعمال والإدارة والتسويق وخدمة العملاء وريادة المبادرات.'],['🎨','التصميم والفنون التطبيقية','التصميم الإبداعي والتطبيقات الفنية وإنتاج الأعمال المرئية.'],['🌱','الزراعة والمجالات المرتبطة بها','الإنتاج الزراعي والممارسات المستدامة والتقنيات المرتبطة بالزراعة.'],['🏨','السياحة والضيافة','خدمات الضيافة والسياحة والتواصل وتجربة الزائر.']];
const academic=[['🔬','العلوم والرياضيات','الاستكشاف العلمي، التحليل، التجريب، والتفكير المنطقي.'],['📚','اللغات والعلوم الإنسانية','القراءة والكتابة والتاريخ واللغات وفهم المجتمعات.'],['📈','الأعمال والاقتصاد','الإدارة والاقتصاد والمحاسبة وريادة الأعمال.'],['🩺','العلوم الصحية','التعرّف إلى العلوم المرتبطة بالصحة والرعاية.'],['🏗️','الهندسة والتكنولوجيا','التصميم والتحليل وبناء الحلول التقنية.'],['🌍','العلوم الاجتماعية','فهم السلوك الإنساني والمجتمع والمؤسسات.'],['🗞️','الإعلام والاتصال','التعبير والبحث وإنتاج الرسائل الإعلامية.'],['💡','الحوسبة والتقنية','الأنظمة الرقمية والبيانات ومبادئ الحوسبة.']];
const pathDetails={
'العلوم والرياضيات':{about:'مجال يدرس الظواهر الطبيعية والكمية، ويعزز التفكير المنطقي والتحليل والاستدلال العلمي.',learn:'الرياضيات، مبادئ العلوم، التجريب، تحليل البيانات، حل المشكلات.',skills:'التفكير النقدي، الدقة، الاستنتاج، البحث، التعامل مع البيانات.',activities:'إجراء تجربة بسيطة، حل مسألة واقعية، أو جمع بيانات وتمثيلها بيانيًا.',next:'راجع المواد التي تستمتع بها، وتحدث مع معلمك أو المرشد التربوي حول خيارات الدراسة اللاحقة.'},
'اللغات والعلوم الإنسانية':{about:'مجال يساعد على فهم اللغة والثقافة والتاريخ والأفكار والتواصل بين الناس.',learn:'القراءة والكتابة، اللغات، التاريخ، الأدب، تحليل النصوص والمصادر.',skills:'التواصل، التعبير، البحث، التحليل، فهم وجهات النظر المختلفة.',activities:'إعداد عرض عن حدث تاريخي، أو كتابة مقال قصير، أو ممارسة لغة جديدة.',next:'استكشف اللغات والموضوعات الإنسانية التي تثير فضولك واطلع على متطلبات التخصصات المرتبطة بها.'},
'الأعمال والاقتصاد':{about:'مجال يهتم بكيفية عمل المؤسسات والأسواق واتخاذ القرارات وإدارة الموارد.',learn:'مبادئ الاقتصاد، الإدارة، المحاسبة، التسويق، ريادة الأعمال.',skills:'التخطيط، حل المشكلات، الحساب، التواصل، اتخاذ القرار.',activities:'إعداد ميزانية لمشروع صغير أو دراسة فكرة تجارية وخدمة يحتاجها المجتمع.',next:'ابحث في التخصصات المتاحة وشروط القبول، وناقش اهتماماتك مع المرشد التربوي.'},
'العلوم الصحية':{about:'مجال يعرّف بالعلوم التي تسهم في فهم صحة الإنسان والوقاية والرعاية الصحية.',learn:'مبادئ الأحياء والصحة، التوعية الصحية، السلامة، أساسيات البحث العلمي.',skills:'الدقة، التعاطف، التواصل، الالتزام بالسلامة، التعلم المستمر.',activities:'إعداد حملة توعوية عن النوم الصحي أو التغذية المتوازنة بالاستناد إلى مصادر موثوقة.',next:'تحقق من متطلبات البرامج الصحية وشروطها الرسمية قبل اختيار أي مسار مستقبلي.'},
'الهندسة والتكنولوجيا':{about:'مجال يجمع العلوم والتصميم والتقنيات لتطوير حلول للمشكلات العملية.',learn:'مبادئ التصميم، النمذجة، الرياضيات والعلوم التطبيقية، التقنيات الحديثة.',skills:'التصميم، التفكير المنظومي، التعاون، الاختبار والتحسين.',activities:'تصميم نموذج أولي لجسر ورقي أو ابتكار حل بسيط لمشكلة في المدرسة.',next:'استكشف الفروع الهندسية والتقنية ومتطلبات الدراسة والتدريب لكل منها.'},
'العلوم الاجتماعية':{about:'مجال يدرس الإنسان والمجتمع والمؤسسات والسلوك والعلاقات الاجتماعية.',learn:'مبادئ المجتمع، السلوك، المؤسسات، البحث والملاحظة.',skills:'الاستماع، التحليل، البحث، الحوار، فهم البيانات الاجتماعية.',activities:'إجراء استبيان مدرسي بسيط بموافقة المعلم وتحليل نتائجه دون جمع بيانات شخصية حساسة.',next:'تعرّف إلى التخصصات الاجتماعية ومجالات العمل ومتطلبات الالتحاق بها.'},
'الإعلام والاتصال':{about:'مجال يهتم بإنتاج الرسائل والمحتوى وتقديم المعلومات والتواصل مع الجمهور بمسؤولية.',learn:'الكتابة، التحقق من المعلومات، التصوير، التصميم، التواصل الرقمي.',skills:'السرد، الإبداع، التحقق، العمل الجماعي، أخلاقيات النشر.',activities:'إعداد خبر مدرسي قصير والتحقق من معلوماته قبل نشره.',next:'استكشف مجالات الإعلام الرقمي والصحافة والاتصال والتصميم الإعلامي.'},
'الحوسبة والتقنية':{about:'مجال يركز على الحوسبة والأنظمة والبيانات والبرمجيات واستخدام التقنية لحل المشكلات.',learn:'مبادئ البرمجة، البيانات، الأنظمة الرقمية، الأمن الرقمي الأساسي.',skills:'التفكير الحاسوبي، المنطق، التجريب، حل الأخطاء، التعلم الذاتي.',activities:'إنشاء صفحة ويب بسيطة أو حل تمرين برمجي مناسب للمبتدئين.',next:'جرّب أنشطة برمجية تعليمية، واطلع على المسارات والتخصصات المتاحة رسميًا.'},
'تكنولوجيا المعلومات':{about:'مجال مهني وتقني يركز على استخدام الأنظمة والأجهزة والبرمجيات لإدارة المعلومات وحل الاحتياجات الرقمية.',learn:'أساسيات الحاسوب، الشبكات، البرمجيات، البيانات، السلامة الرقمية.',skills:'حل المشكلات التقنية، التفكير المنطقي، التنظيم، دعم المستخدمين.',activities:'إنشاء صفحة ويب تعليمية بسيطة أو تنظيم بيانات في جدول.',next:'تحقق من المسارات والوحدات التدريبية المتاحة في مدرستك وفق أحدث تعليمات الوزارة.'},
'الهندسة':{about:'مجال تطبيقي يستخدم مبادئ العلوم والرياضيات والتصميم لإنشاء الحلول والمنتجات والأنظمة.',learn:'الرسم والتصميم، المواد، القياس، النمذجة، السلامة المهنية.',skills:'الدقة، قراءة المخططات، العمل الجماعي، اختبار الحلول.',activities:'تصميم نموذج أولي من مواد آمنة ومتاحة واختبار قدرته على أداء وظيفة محددة.',next:'اطلع على الفروع والوحدات العملية المتاحة وشروطها لدى الجهات التعليمية الرسمية.'},
'الأعمال':{about:'مجال يعرّف بإدارة الأنشطة التجارية والخدمات والتسويق وريادة الأعمال.',learn:'خدمة العملاء، مبادئ الإدارة، التسويق، التخطيط، الميزانية.',skills:'التواصل، التنظيم، الحساب، المبادرة، العمل ضمن فريق.',activities:'إعداد خطة مبسطة لمشروع طلابي تشمل الفكرة والتكلفة والجمهور المستهدف.',next:'راجع المواد العملية ومتطلبات المسار المتاح في مدرستك.'},
'التصميم والفنون التطبيقية':{about:'مجال يجمع الإبداع والمهارة التطبيقية لتصميم منتجات ورسومات وحلول بصرية ووظيفية.',learn:'مبادئ التصميم، اللون، التكوين، الرسم، أدوات التصميم الرقمية.',skills:'الإبداع، الملاحظة، حل المشكلات، عرض الأفكار وتطويرها.',activities:'تصميم ملصق توعوي أو نموذج منتج مع توضيح الفكرة والجمهور المستهدف.',next:'استكشف مجالات التصميم والفنون التطبيقية وتأكد من البرامج المتاحة رسميًا.'},
'الزراعة والمجالات المرتبطة بها':{about:'مجال تطبيقي يتناول الإنتاج الزراعي والموارد الطبيعية والممارسات المستدامة.',learn:'النبات والتربة، المياه، الإنتاج، السلامة، الاستدامة.',skills:'الملاحظة، العناية، التخطيط، إدارة الموارد، العمل العملي.',activities:'إنبات بذور ومتابعة نموها وتسجيل الملاحظات مع مراعاة السلامة.',next:'تحقق من المجالات الزراعية المتاحة ومتطلبات التدريب لدى الجهات التعليمية.'},
'السياحة والضيافة':{about:'مجال يهتم بخدمات الزوار والضيافة وتجربة العملاء والتعريف بالمواقع والثقافة المحلية.',learn:'خدمة الضيوف، التواصل، تنظيم الخدمات، الثقافة المحلية، السلامة.',skills:'التواصل، اللغات، التنظيم، حل المشكلات، العمل الجماعي.',activities:'تصميم مسار تعريفي قصير لمعْلم محلي مع معلومات موثوقة وإرشادات للزائر.',next:'راجع التخصصات والفرص التدريبية المتاحة وشروطها الرسمية.'}
};
function showPathDetails(name,desc,track){const d=pathDetails[name]||{about:desc,learn:'مبادئ المجال ومفاهيمه الأساسية وتطبيقاته العملية.',skills:'التفكير النقدي، التواصل، حل المشكلات، والتعلم المستمر.',activities:'اختر نشاطًا بسيطًا مرتبطًا بالمجال ونفذه بإشراف معلمك.',next:'راجع المصادر الرسمية وتحدث مع المرشد التربوي للتأكد من الخيارات المتاحة.'};openModal('اكتشف أكثر: '+name,`<div class="path-detail-page"><span class="detail-track">${track}</span><h3>${name}</h3><p>${d.about}</p><h4>ماذا ستتعلم؟</h4><p>${d.learn}</p><h4>المهارات التي يمكنك تطويرها</h4><p>${d.skills}</p><h4>فكرة نشاط للاستكشاف</h4><p>${d.activities}</p><h4>خطوتك التالية</h4><p>${d.next}</p><p class="small-muted">المعلومات للتعريف والاستكشاف؛ تحقق من التخصصات وشروطها المتاحة رسميًا قبل اتخاذ القرار.</p><div class="form-actions"><button class="btn btn-outline" type="button" onclick="document.getElementById('modalClose').click()">إغلاق</button></div></div>`)}
function renderPaths(id,items,track){$(id).innerHTML=items.map(x=>`<article class="path-card"><div class="path-icon">${x[0]}</div><h3>${x[1]}</h3><p>${x[2]}</p><button class="btn btn-primary discover-path" type="button" data-path="${x[1]}" data-desc="${x[2]}" data-track="${track}">اكتشف أكثر</button></article>`).join('')};renderPaths('#vocationalGrid',vocational,'التعليم المهني');renderPaths('#academicGrid',academic,'التعليم الأكاديمي');
document.addEventListener('click',e=>{const b=e.target.closest('.discover-path');if(b)showPathDetails(b.dataset.path,b.dataset.desc,b.dataset.track)});
const quiz=[{q:'أي عبارة تصف التعليم المهني والتقني بشكل أفضل؟',o:['تعلم يعتمد على التطبيق والمهارات العملية','تعلم لا يتضمن أي تدريب','مسار لا يسمح بتطوير المهارات','تعلم يقتصر على الحفظ'],a:0,e:'يركز التعليم المهني والتقني على المهارات والتطبيق العملي، وقد يتضمن مشروعات وتدريبًا.'},{q:'ما أفضل نقطة بداية لاختيار المسار التعليمي؟',o:['اتباع اختيار الأصدقاء فقط','معرفة الميول والقدرات والاطلاع على الخيارات','اختيار المسار الأسرع دون بحث','تجاهل شروط القبول'],a:1,e:'يساعد فهم الميول والقدرات ومقارنة الخيارات على اتخاذ قرار مدروس.'},{q:'أي مهارة مفيدة في المسارات الأكاديمية والمهنية معًا؟',o:['تجنب العمل الجماعي','التفكير وحل المشكلات','الاعتماد على التخمين دائمًا','رفض التعلم المستمر'],a:1,e:'التفكير وحل المشكلات والتواصل والتعلم المستمر مهارات مفيدة في مسارات متعددة.'},{q:'ما الذي ينبغي فعله عند استخدام دليل لمنصة تعليمية؟',o:['إدخال كلمة المرور في أي رابط','اتباع رابط رسمي وتعليمات الجهة التعليمية','مشاركة كلمة المرور مع الآخرين','تجاهل التنبيهات الأمنية'],a:1,e:'استخدم الروابط الرسمية واتبع إرشادات الجهة التعليمية لحماية حسابك.'},{q:'هل نتيجة اختبار الميول المهني قرار نهائي بشأن المستقبل؟',o:['نعم دائمًا','لا، هي نتيجة استرشادية تساعد على الاستكشاف','نعم إذا كانت النتيجة قصيرة','لا يمكن أن تقدم أي فائدة'],a:1,e:'اختبار الميول استرشادي، ومن الأفضل جمع معلومات إضافية ومشاورة المرشدين.'},{q:'ما المقصود بالتعلم المستمر؟',o:['التوقف بعد إنهاء المدرسة','تطوير المعرفة والمهارات على مدار الوقت','دراسة موضوع واحد فقط','تجنب التقنيات الحديثة'],a:1,e:'التعلم المستمر يعني تحديث المعارف والمهارات مع تغير الاحتياجات والفرص.'},{q:'ما الاستخدام الأكثر أمانًا لكلمة المرور؟',o:['مشاركتها مع الأصدقاء','استخدام كلمة مرور قوية وعدم مشاركتها','كتابة كلمة المرور في منشور عام','استخدام كلمة واحدة لكل الحسابات'],a:1,e:'استخدم كلمة مرور قوية وفريدة، ولا تشاركها مع الآخرين.'},{q:'ما الهدف من قراءة مجلة تعليمية ثم إجراء اختبار؟',o:['قياس الفهم وتعزيز التعلم','استبدال جميع أشكال التعلم','إثبات أن كل معلومة سهلة','منع طرح الأسئلة'],a:0,e:'يساعد الاختبار على مراجعة الفهم وتحديد الجوانب التي تحتاج إلى مزيد من التعلم.'}];
let quizIndex=0,quizScore=0,quizAnswered=false;
const userKey='bm_user',scoreKey='bm_best';
let currentUser=null;
let supabaseClient=null;
function toast(t){let el=$('#toast');el.textContent=t;el.classList.add('show');setTimeout(()=>el.classList.remove('show'),2700)}
function openModal(title,html){$('#modalTitle').textContent=title;$('#modalContent').innerHTML=html;$('#modal').classList.remove('hidden')}
function closeModal(){$('#modal').classList.add('hidden')}
$('#modalClose').onclick=closeModal;
$('#modal').addEventListener('click',e=>{if(e.target.id==='modal')closeModal()});
function refreshUser(){
 const badge=$('#userBadge');
 if(currentUser){
   const displayName=currentUser.name||currentUser.email?.split('@')[0]||'الطالب';
   badge.textContent='مرحبًا، '+displayName.split(' ')[0];
   badge.classList.remove('hidden');$('#loginBtn').classList.add('hidden');$('#signupBtn').classList.add('hidden');
 }else{badge.classList.add('hidden');$('#loginBtn').classList.remove('hidden');$('#signupBtn').classList.remove('hidden')}
}
function cacheAuthUser(user){
 if(!user){currentUser=null;localStorage.removeItem(userKey);refreshUser();return}
 currentUser={name:user.user_metadata?.full_name||user.user_metadata?.name||user.email?.split('@')[0]||'الطالب',email:user.email};
 localStorage.setItem(userKey,JSON.stringify(currentUser));refreshUser();
}
function authReady(){
 if(!window.supabase||!window.BASMAT_SUPABASE_URL||!window.BASMAT_SUPABASE_ANON_KEY||
    window.BASMAT_SUPABASE_ANON_KEY.includes('PASTE_')) return false;
 if(!supabaseClient)supabaseClient=window.supabase.createClient(window.BASMAT_SUPABASE_URL,window.BASMAT_SUPABASE_ANON_KEY);
 return true;
}
function showLogin(){
 openModal('تسجيل الدخول إلى بصمة المعرفة',`
 <div class="auth-methods">
  <button type="button" class="btn btn-outline" id="googleLoginBtn">🔵 المتابعة باستخدام Google</button>
  <div class="auth-divider">أو عبر البريد الإلكتروني</div>
  <form id="otpRequestForm">
   <label class="form-field">البريد الإلكتروني<input name="email" type="email" required autocomplete="email" placeholder="name@example.com"></label>
   <button class="btn btn-primary" type="submit">إرسال رمز التحقق OTP</button>
  </form>
  <p class="small-muted">سنرسل رمز تحقق إلى بريدك الإلكتروني. لا تحتاج إلى كلمة مرور.</p>
 </div>`);
}
function showSignup(){
 openModal('إنشاء حساب طالب',`
 <div class="auth-methods">
  <button type="button" class="btn btn-outline" id="googleLoginBtn">🔵 إنشاء حساب باستخدام Google</button>
  <div class="auth-divider">أو أنشئ حسابًا بالبريد الإلكتروني</div>
  <form id="otpRequestForm">
   <label class="form-field">الاسم الكامل<input name="name" required minlength="2" autocomplete="name" placeholder="الاسم الكامل"></label>
   <label class="form-field">البريد الإلكتروني<input name="email" type="email" required autocomplete="email" placeholder="name@example.com"></label>
   <button class="btn btn-primary" type="submit">إرسال رمز التحقق</button>
  </form>
  <p class="small-muted">بإرسال الرمز، توافق على استخدام البريد لتسجيل الدخول إلى المنصة.</p>
 </div>`);
}
$('#loginBtn').onclick=showLogin;
$('#signupBtn').onclick=showSignup;
$('#modalContent').addEventListener('click',async e=>{
 if(e.target.id==='googleLoginBtn'){
   if(!authReady()){toast('أكمل إعداد بيانات Supabase في ملف config.js أولًا.');return}
   const {error}=await supabaseClient.auth.signInWithOAuth({provider:'google',options:{redirectTo:window.location.origin+window.location.pathname}});
   if(error)toast('تعذر بدء تسجيل Google: '+error.message);
 }
 if(e.target.id==='logoutBtn'){
   if(authReady()){const {error}=await supabaseClient.auth.signOut();if(error){toast('تعذر تسجيل الخروج: '+error.message);return}}
   cacheAuthUser(null);closeModal();toast('تم تسجيل الخروج بنجاح.');
 }
 if(e.target.id==='resendOtp'){
   const email=e.target.dataset.email;
   if(!authReady())return;
   const {error}=await supabaseClient.auth.signInWithOtp({email,options:{shouldCreateUser:true}});
   toast(error?'تعذر إعادة إرسال الرمز: '+error.message:'تم إرسال رمز جديد إلى بريدك.');
 }
});
$('#modalContent').addEventListener('submit',async e=>{
 if(e.target.id!=='otpRequestForm'&&e.target.id!=='otpVerifyForm')return;
 e.preventDefault();
 if(!authReady()){toast('أكمل إعداد بيانات Supabase في ملف config.js أولًا.');return}
 const fd=new FormData(e.target);
 if(e.target.id==='otpRequestForm'){
   const email=String(fd.get('email')||'').trim().toLowerCase();
   const name=String(fd.get('name')||'').trim();
   const {error}=await supabaseClient.auth.signInWithOtp({email,options:{shouldCreateUser:true,data:name?{full_name:name}:{}}});
   if(error){toast('تعذر إرسال الرمز: '+error.message);return}
   openModal('التحقق من البريد الإلكتروني',`
    <p>أرسلنا رمز التحقق إلى <b>${escapeHtml(email)}</b>.</p>
    <form id="otpVerifyForm">
     <input type="hidden" name="email" value="${escapeHtml(email)}">
     <label class="form-field">رمز التحقق OTP<input name="token" inputmode="numeric" autocomplete="one-time-code" pattern="[0-9]*" maxlength="8" minlength="6" required placeholder="أدخل الرمز الذي وصلك"></label>
     <button class="btn btn-primary" type="submit">تأكيد الرمز وتسجيل الدخول</button>
    </form>
    <button type="button" class="text-btn" id="resendOtp" data-email="${escapeHtml(email)}">إعادة إرسال الرمز</button>
    <p class="small-muted">إذا وصلتك رسالة تحتوي رابطًا بدل الرمز، أخبرنا؛ يلزم تعديل قالب رسالة OTP في Supabase ليعرض {{ .Token }}.</p>`);
 }else{
   const email=String(fd.get('email')||'').trim().toLowerCase();
   const token=String(fd.get('token')||'').trim();
   const {data,error}=await supabaseClient.auth.verifyOtp({email,token,type:'email'});
   if(error){toast('رمز التحقق غير صحيح أو انتهت صلاحيته: '+error.message);return}
   cacheAuthUser(data.user);closeModal();toast('تم التحقق وتسجيل الدخول بنجاح. أهلًا بك!');
 }
});
$('#userBadge').onclick=()=>{
 if(!currentUser)return;
 openModal('حساب الطالب',`<p>مرحبًا <b>${escapeHtml(currentUser.name)}</b></p><p class="small-muted">${escapeHtml(currentUser.email)}</p><div class="form-actions"><button class="btn btn-outline" id="logoutBtn">تسجيل الخروج</button></div>`);
};
function initializeSupabaseAuth(){
 if(!authReady()){refreshUser();return}
 supabaseClient.auth.getSession().then(({data})=>cacheAuthUser(data.session?.user||null));
 supabaseClient.auth.onAuthStateChange((_event,session)=>cacheAuthUser(session?.user||null));
}
initializeSupabaseAuth();
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function startQuiz(){quizIndex=0;quizScore=0;quizAnswered=false;$('#quizPanel').innerHTML='';$('#quizPanel').classList.remove('hidden');renderQuestion();$('#challenges').scrollIntoView({behavior:'smooth',block:'start'})};$('#startChallenge').onclick=startQuiz;$('#magQuizBtn').onclick=startQuiz;
function renderQuestion(){quizAnswered=false;let q=quiz[quizIndex];$('#quizPanel').innerHTML=`<div class="quiz-top"><span>السؤال ${quizIndex+1} من ${quiz.length}</span><span>النقاط: ${quizScore}</span></div><div class="quiz-question">${q.q}</div><div class="quiz-options">${q.o.map((o,i)=>`<button class="quiz-option" data-answer="${i}">${o}</button>`).join('')}</div><div id="quizFeedback" class="quiz-feedback" aria-live="polite"></div><button id="quizNext" class="btn btn-primary quiz-next hidden">${quizIndex===quiz.length-1?'عرض النتيجة':'السؤال التالي ←'}</button>`};$('#quizPanel').addEventListener('click',e=>{let b=e.target.closest('[data-answer]');if(b&&!quizAnswered){quizAnswered=true;let q=quiz[quizIndex],answer=+b.dataset.answer;$$('.quiz-option').forEach(x=>{x.disabled=true;if(+x.dataset.answer===q.a)x.classList.add('correct')});if(answer===q.a)quizScore++;else b.classList.add('wrong');$('#quizFeedback').textContent=q.e;$('#quizNext').classList.remove('hidden')}if(e.target.id==='quizNext'){quizIndex++;if(quizIndex<quiz.length)renderQuestion();else finishQuiz()}});
function finishQuiz(){let pct=Math.round(quizScore/quiz.length*100);let passed=pct>=70;let html=`<div style="text-align:center;padding:15px"><div style="font-size:46px">${passed?'🏆':'📘'}</div><h3 style="color:var(--navy)">${passed?'أحسنت! اجتزت التحدي':'محاولة جيدة، واصل التعلّم'}</h3><p>نتيجتك <b>${quizScore} من ${quiz.length}</b> — ${pct}%</p><p class="small-muted">هذا تحدٍّ معرفي عام، وليس اختبارًا رسميًا أو تقييمًا معتمدًا.</p><button id="retryQuiz" class="btn btn-primary">أعد المحاولة</button></div>`;$('#quizPanel').innerHTML=html;let best=Number(localStorage.getItem(scoreKey)||0);if(pct>best){localStorage.setItem(scoreKey,pct);best=pct}$('#bestScore').textContent=best+'%';$('#quizPanel').onclick=e=>{if(e.target.id==='retryQuiz')startQuiz()}};
// أدوات سهولة الوصول داخل الدائرة العائمة.
(()=>{
 const byId=id=>document.getElementById(id), body=document.body, panel=byId('accessibilityPanel'), toggle=byId('accessibilityToggle');
 let scale=Number(localStorage.getItem('bm_font_scale')||1);
 function applyScale(){body.style.zoom='';body.style.fontSize=(16*scale)+'px';body.dataset.fontScale=String(scale);localStorage.setItem('bm_font_scale',String(scale))}
 function syncThemeButtons(){let dark=body.classList.contains('dark'),contrast=body.classList.contains('access-high-contrast');byId('accessThemeLight').setAttribute('aria-pressed',String(!dark&&!contrast));byId('accessThemeDark').setAttribute('aria-pressed',String(dark&&!contrast));byId('accessThemeContrast').setAttribute('aria-pressed',String(contrast))}
 function setTheme(theme){body.classList.remove('dark','access-high-contrast');if(theme==='dark')body.classList.add('dark');if(theme==='contrast')body.classList.add('access-high-contrast');localStorage.setItem('bm_theme',theme==='light'?'light':'dark');localStorage.setItem('bm_access_theme',theme);syncThemeButtons()}
 function openPanel(open){panel.hidden=!open;toggle.setAttribute('aria-expanded',String(open));if(open)byId('accessibilityClose').focus()}
 applyScale(); toggle.addEventListener('click',()=>openPanel(panel.hidden));byId('accessibilityClose').addEventListener('click',()=>{openPanel(false);toggle.focus()});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.hidden){openPanel(false);toggle.focus()}});
 byId('fontIncrease').addEventListener('click',()=>{scale=Math.min(1.5,Math.round((scale+.1)*10)/10);applyScale()});byId('fontDecrease').addEventListener('click',()=>{scale=Math.max(.8,Math.round((scale-.1)*10)/10);applyScale()});byId('fontReset').addEventListener('click',()=>{scale=1;applyScale()});
 byId('accessThemeLight').addEventListener('click',()=>setTheme('light'));byId('accessThemeDark').addEventListener('click',()=>setTheme('dark'));byId('accessThemeContrast').addEventListener('click',()=>setTheme('contrast'));
 const sel=byId('translateSelect');sel.addEventListener('change',()=>{if(!sel.value)return;if(sel.value==='ar'){document.cookie='googtrans=/ar/ar;path=/';location.reload();return}if(!window.google?.translate){window.googleTranslateElementInit=()=>{new google.translate.TranslateElement({pageLanguage:'ar',includedLanguages:'en,ar',autoDisplay:false},'google_translate_element');setTimeout(()=>{const combo=document.querySelector('.goog-te-combo');if(combo){combo.value=sel.value;combo.dispatchEvent(new Event('change'))}},700)};const script=document.createElement('script');script.src='https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';script.async=true;document.head.appendChild(script)}else{const combo=document.querySelector('.goog-te-combo');if(combo){combo.value=sel.value;combo.dispatchEvent(new Event('change'))}}});
 byId('accessReadPage').addEventListener('click',()=>{if(!('speechSynthesis'in window)){toast('القراءة الصوتية غير مدعومة في هذا المتصفح.');return}speechSynthesis.cancel();let utter=new SpeechSynthesisUtterance((document.querySelector('main')?.innerText||document.body.innerText).slice(0,5000));utter.lang='ar';speechSynthesis.speak(utter)});byId('accessStopRead').addEventListener('click',()=>{if('speechSynthesis'in window)speechSynthesis.cancel()});
 const saved=localStorage.getItem('bm_access_theme');if(saved)setTheme(saved);else syncThemeButtons();
})();

$('#listenBtn').onclick=()=>{$('#audioBox').classList.toggle('hidden');if(!('speechSynthesis'in window)){ $('#audioStatus').textContent='عذرًا، ميزة القراءة الصوتية غير مدعومة في هذا المتصفح.';return}toast('ميزة الصوت تستخدم إمكانات المتصفح وقد تختلف جودة العربية حسب الجهاز.')};let speechText='مجلة بصمة المعرفة. من المعرفة إلى المهارة، ومن المدرسة إلى المستقبل. التعليم رحلة لبناء الإنسان واكتشاف المواهب وتنمية القدرات. يتناول هذا العدد التعليم الأكاديمي والتعليم المهني والتقني، وكيفية استكشاف الميول والقدرات واختيار المسار التعليمي المناسب. تذكر أن اختيار المسار يحتاج إلى البحث والسؤال والتحقق من الشروط الرسمية.';$('#audioPlay').onclick=()=>{if(!('speechSynthesis'in window)){toast('المتصفح لا يدعم القراءة الصوتية.');return}speechSynthesis.cancel();let utter=new SpeechSynthesisUtterance(speechText);utter.lang='ar';utter.rate=Number($('#audioRate').value);utter.onstart=()=>$('#audioStatus').textContent='يجري تشغيل النص التعريفي للمجلة…';utter.onend=()=>$('#audioStatus').textContent='انتهت قراءة النص التعريفي.';speechSynthesis.speak(utter)};$('#audioStop').onclick=()=>{if('speechSynthesis'in window)speechSynthesis.cancel();$('#audioStatus').textContent='تم إيقاف القراءة الصوتية.'};
if((localStorage.getItem('bm_access_theme')||localStorage.getItem('bm_theme'))==='dark')document.body.classList.add('dark');if(localStorage.getItem('bm_access_theme')==='contrast')document.body.classList.add('access-high-contrast');$('#menuToggle').onclick=()=>$('#mainNav').classList.toggle('open');$$('#mainNav a').forEach(a=>a.addEventListener('click',()=>$('#mainNav').classList.remove('open')));
$('#aboutBtn').onclick=()=>openModal('عن بصمة المعرفة','<p>بصمة المعرفة منصة تعليمية تفاعلية تجريبية تهدف إلى تعريف الطلبة بالمسارات التعليمية والمهنية، وتقديم المجلات والتحديات والألعاب المعرفية.</p><p class="small-muted">تم إعداد هذه النسخة الأولية لعرض تجربة الاستخدام. يلزم ربط خلفية وقاعدة بيانات آمنتين قبل استخدامها مع حسابات طلاب حقيقية.</p>');$('#privacyBtn').onclick=()=>openModal('الخصوصية في النسخة التجريبية','<p>تُحفظ بيانات الحسابات والنتائج في التخزين المحلي للمتصفح على هذا الجهاز فقط. لا تستخدم بيانات حساسة أو كلمة مرور تستعملها في خدمات أخرى.</p><p class="small-muted">هذه ليست سياسة خصوصية قانونية نهائية. يلزم اعتماد سياسة رسمية وتطبيق ضوابط حماية البيانات قبل النشر العام.</p>');


// مقدمة بصمة المعرفة: محاولة تشغيل الصوت تلقائياً، والتخطي بالنقر أو Space.
(()=>{
 const splash=document.getElementById('introSplash');
 const audio=document.getElementById('introAudio');
 if(!splash||!audio)return;
 document.body.classList.add('intro-active');
 let dismissed=false;
 const finish=()=>{
   if(dismissed)return; dismissed=true;
   audio.pause(); try{audio.currentTime=0}catch(e){}
   splash.classList.add('is-leaving'); document.body.classList.remove('intro-active');
   window.setTimeout(()=>splash.remove(),600);
 };
 splash.addEventListener('click',()=>finish());
 document.addEventListener('keydown',e=>{
   if(!dismissed&&(e.code==='Space'||e.key==='Escape'||e.key==='Enter')){
     e.preventDefault(); finish();
   }
 });
 audio.addEventListener('ended',finish);
 // يبدأ التشغيل تلقائياً عند السماح به من المتصفح؛ سيمنع بعض المتصفحات الصوت التلقائي.
 const attemptPlay=()=>audio.play().catch(()=>{
   // إعادة المحاولة عند أول تفاعل لا يخص التخطي، إن توفر.
   const retry=()=>{ if(!dismissed) audio.play().catch(()=>{}); cleanup(); };
   const cleanup=()=>{document.removeEventListener('pointerdown',retry);document.removeEventListener('keydown',retry)};
   document.addEventListener('pointerdown',retry,{once:true});
   document.addEventListener('keydown',retry,{once:true});
 });
 attemptPlay();
})();


// صفحات تفاصيل المسارات الأكاديمية والمهنية: إزالة زر «الصفحة الرئيسية» فقط.
// يظل زر العودة إلى المسار/المجال موجوداً، ولا نمسّ روابط القائمة الرئيسية.
(function removeHomeButtonOnlyOnPathDetailPages(){
  const norm = el => (el?.innerText || el?.textContent || '').replace(/\s+/g, ' ').trim();
  const clean = () => {
    const candidates = [...document.querySelectorAll('a, button, [role="button"]')];
    const hasAcademicBack = candidates.some(el => norm(el).includes('العودة إلى المسار الأكاديمي'));
    const hasVocationalBack = candidates.some(el => norm(el).includes('العودة إلى المجال المهني'));
    // لا نغيّر أي صفحة أخرى؛ نعمل فقط عندما تكون صفحة شرح لمسار.
    if (!hasAcademicBack && !hasVocationalBack) return;
    candidates.forEach(el => {
      if (el.closest('header, nav, .topbar, #mainNav, footer')) return;
      const label = norm(el);
      if (label === 'الصفحة الرئيسية' || label.replace(/[🏠⌂←→]/g, '').trim() === 'الصفحة الرئيسية') {
        el.remove();
      }
    });
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', clean, {once:true});
  clean();
  new MutationObserver(clean).observe(document.documentElement, {childList:true, subtree:true});
})();


// مساعد بصمة المعرفة: إرشاد فوري مبني على محتوى الموقع، دون ادعاء اتصال بخدمة ذكاء اصطناعي خارجية.
(()=>{
 const panel=document.getElementById('chatPanel'),toggle=document.getElementById('chatToggle'),close=document.getElementById('chatClose'),messages=document.getElementById('chatMessages'),form=document.getElementById('chatForm'),input=document.getElementById('chatInput');
 if(!panel||!toggle||!messages||!form||!input)return;
 const escapeChat=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const open=state=>{panel.hidden=!state;toggle.setAttribute('aria-expanded',String(state));if(state)input.focus()};
 toggle.addEventListener('click',()=>open(panel.hidden));close.addEventListener('click',()=>{open(false);toggle.focus()});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.hidden){open(false);toggle.focus()}});
 function answer(raw){const q=raw.toLowerCase();
  if(/سلام|مرحبا|أهل|هلا|هاي/.test(q))return 'أهلًا فيك! 😊 أنا هنا لمساعدتك في التعرّف إلى المسارات والمجلة والألعاب وكيفية استخدام الموقع.';
  if(/فرق|مقارنة|أكاديمي.*مهني|مهني.*أكاديمي/.test(q))return 'التعليم الأكاديمي يركّز غالبًا على المعرفة النظرية والتحليل والبحث، بينما التعليم المهني والتقني يركّز على المهارات التطبيقية والتدريب والمشروعات. اختيارك يعتمد على ميولك وقدراتك وشروط القبول والفرص المتاحة. يمكنك فتح قسمي «التعليم الأكاديمي» و«التعليم المهني» من القائمة.';
  if(/مهني|btec|تخصص|تخصصات|مهنة/.test(q))return 'تجد في قسم التعليم المهني والتقني مجالات مثل تكنولوجيا المعلومات، والهندسة، والأعمال، والتصميم والفنون التطبيقية، والزراعة، والسياحة والضيافة. التخصصات المتاحة وشروطها قد تتغير؛ لذلك تحقّق من أحدث منشورات وزارة التربية والتعليم والجهة التعليمية المعنية.';
  if(/أكاديمي|علوم|رياضيات|علمي|أدبي|تخصص جامعي/.test(q))return 'افتح قسم «التعليم الأكاديمي» في الصفحة الرئيسية لاستعراض المجالات وصفحات شرحها. إذا أخبرتني باسم المجال الذي يهمك، أساعدك في العثور على القسم المناسب.';
  if(/مجلة|قراءة|pdf|ملف/.test(q))return 'ستجد قسم «المجلة» ضمن القائمة الرئيسية. افتحه لقراءة الإصدار المتاح، ويمكنك استخدام أدوات الموقع لتكبير النص أو تشغيل القراءة الصوتية.';
  if(/امتحان|اختبار|تحدي|أسئلة|نتيجة/.test(q))return 'اذهب إلى قسم «التحديات» واضغط «ابدأ التحدي الآن». أجب عن الأسئلة، وستظهر لك النتيجة مع توضيح الإجابات. التحدي تجريبي وليس امتحانًا رسميًا.';
  if(/إعدادات|تكبير|تصغير|ترجمة|داكن|مظهر|تباين|صوت|إعاقة/.test(q))return 'اضغط الدائرة الموجودة أسفل الشاشة والمسمّاة «الإعدادات». ستجد فيها تكبير النص وتصغيره، وخيارات المظهر، والترجمة، والقراءة الصوتية.';
  if(/أجيال|سراج|منصة/.test(q))return 'افتح قسم «دليل المنصات» في القائمة الرئيسية للوصول إلى معلومات منصتي أجيال وسراج وروابطهما. استخدم الروابط الرسمية للتحقق من أحدث الخدمات.';
  if(/حساب|دخول|تسجيل/.test(q))return 'يمكنك استخدام زري «دخول» أو «إنشاء حساب» أعلى الصفحة. تنبيه: في نسخة العرض الحالية تُحفظ بيانات الحساب محليًا على الجهاز فقط؛ لا تستخدم كلمة مرور حساسة.';
  if(/ألعاب|لعبة|ترفيه/.test(q))return 'افتح قسم «الألعاب» من القائمة الرئيسية، واختر النشاط الذي يعجبك، ثم اتبع التعليمات الظاهرة.';
  if(/مساعدة|كيف أستخدم|شو أعمل|ماذا أفعل/.test(q))return 'يسعدني أساعدك! يمكنك أن تسألني عن المسار الأكاديمي أو المهني، أو المجلة والاختبار، أو إعدادات سهولة الوصول. جرّب أحد الاقتراحات أو اكتب سؤالك بشكل أوضح.';
  return 'شكرًا على سؤالك! أستطيع حاليًا المساعدة في استخدام موقع بصمة المعرفة، والمسارات الأكاديمية والمهنية، والمجلة والتحديات، والإعدادات. اكتب اسم القسم أو التخصص الذي تبحث عنه لأرشدك بشكل أدق.';
 }
 function addMessage(text,type){const div=document.createElement('div');div.className='chat-message '+(type==='user'?'user-message':'bot-message');div.textContent=text;messages.appendChild(div);messages.scrollTop=messages.scrollHeight}
 function send(text){const clean=String(text||'').trim();if(!clean)return;messages.querySelector('.chat-suggestions')?.remove();addMessage(clean,'user');input.value='';window.setTimeout(()=>addMessage(answer(clean),'bot'),180)}
 form.addEventListener('submit',e=>{e.preventDefault();send(input.value)});messages.addEventListener('click',e=>{const b=e.target.closest('[data-chat]');if(b)send(b.dataset.chat)});
})();


// منتدى الطلاب: نموذج تجريبي محلي؛ يحتاج خادمًا وقاعدة بيانات لتعدد المستخدمين الفعلي.
(function studentForum(){
 const $f=(s)=>document.querySelector(s); if(!$f('#studentForum')) return;
 const postsKey='bm_forum_posts_v1';
 const seed=[{id:'welcome-1',title:'أهلًا بكم في المنتدى الطلابي',category:'نقاش عام',body:'هذه مساحة لطرح الأسئلة وطلب المساعدة وتبادل الخبرات باحترام. شاركوا أسئلتكم دون نشر معلومات شخصية.',author:'إدارة بصمة المعرفة',email:'admin@basma.local',createdAt:Date.now(),likes:[],comments:[],reports:[]}];
 function load(){try{return JSON.parse(localStorage.getItem(postsKey)||'null')||seed}catch{return seed}}
 function save(posts){localStorage.setItem(postsKey,JSON.stringify(posts))}
 function user(){return JSON.parse(localStorage.getItem('bm_user')||'null')}
 function requireLogin(){if(user())return true;openModal('تسجيل الدخول مطلوب',`<p>للمشاركة في المنتدى، يرجى تسجيل الدخول أولًا أو إنشاء حساب جديد.</p><div class="form-actions"><button type="button" class="btn btn-primary" id="forumLoginNow">تسجيل الدخول</button><button type="button" class="btn btn-outline" id="forumSignupNow">إنشاء حساب</button></div>`);return false}
 document.addEventListener('click',e=>{if(e.target.id==='forumLoginNow')showLogin();if(e.target.id==='forumSignupNow')showSignup()});
 const categoryFilter=$f('#forumFilter');
 function filterValue(cat){if(categoryFilter.value==='help')return cat==='طلب مساعدة';if(categoryFilter.value==='academic')return cat==='التعليم الأكاديمي';if(categoryFilter.value==='vocational')return cat==='التعليم المهني';return true}
 function render(){const feed=$f('#forumFeed'),posts=load().filter(p=>filterValue(p.category)).sort((a,b)=>b.createdAt-a.createdAt);if(!posts.length){feed.innerHTML='<div class="forum-empty">لا توجد منشورات في هذا التصنيف بعد.</div>';return}
 feed.innerHTML=posts.map(p=>{const liked=user()&&p.likes.includes(user().email);return `<article class="forum-post" data-post="${escapeHtml(p.id)}"><div class="forum-post-top"><div><span class="forum-category">${escapeHtml(p.category)}</span><h4>${escapeHtml(p.title)}</h4><div class="forum-post-meta">${escapeHtml(p.author)} · ${new Date(p.createdAt).toLocaleString('ar-JO')}</div></div></div><p class="forum-post-body">${escapeHtml(p.body)}</p><div class="forum-actions"><button type="button" data-forum-action="like" data-id="${escapeHtml(p.id)}">${liked?'♥ أعجبني':'♡ إعجاب'} (${p.likes.length})</button><button type="button" data-forum-action="comments" data-id="${escapeHtml(p.id)}">💬 التعليقات (${p.comments.length})</button><button type="button" data-forum-action="report" data-id="${escapeHtml(p.id)}">⚑ إبلاغ</button></div><div class="forum-comments" id="comments-${escapeHtml(p.id)}"><div>${p.comments.map(c=>`<div class="forum-comment"><strong>${escapeHtml(c.author)}:</strong>${escapeHtml(c.text)}</div>`).join('')}</div><form class="forum-comment-form" data-comment-form="${escapeHtml(p.id)}"><input name="comment" maxlength="500" required placeholder="اكتب تعليقًا محترمًا…" aria-label="اكتب تعليقًا"><button type="submit">إرسال</button></form></div><p class="forum-report-note">تُراجع البلاغات من إدارة الموقع عند ربط المنتدى بنظام إدارة فعلي.</p></article>`}).join('')}
 $f('#forumPostForm').addEventListener('submit',e=>{e.preventDefault();if(!requireLogin())return;const title=$f('#forumPostTitle').value.trim(),body=$f('#forumPostBody').value.trim();if(!title||!body)return;const u=user(),posts=load();posts.push({id:'p-'+Date.now()+'-'+Math.random().toString(36).slice(2,7),title,category:$f('#forumPostCategory').value,body,author:u.name,email:u.email,createdAt:Date.now(),likes:[],comments:[],reports:[]});save(posts);e.target.reset();render();toast('تم نشر موضوعك في المنتدى.')});
 categoryFilter.addEventListener('change',render);
 $f('#forumFeed').addEventListener('click',e=>{const b=e.target.closest('[data-forum-action]');if(!b)return;if(!requireLogin())return;const posts=load(),p=posts.find(x=>x.id===b.dataset.id);if(!p)return;const u=user();if(b.dataset.forumAction==='like'){if(p.likes.includes(u.email))p.likes=p.likes.filter(x=>x!==u.email);else p.likes.push(u.email);save(posts);render()}else if(b.dataset.forumAction==='report'){if(p.reports.includes(u.email)){toast('سبق أن أبلغت عن هذا المنشور.');return}p.reports.push(u.email);save(posts);toast('وصل البلاغ التجريبي. ستتم مراجعته عند ربط المنتدى بخادم إدارة.')}else if(b.dataset.forumAction==='comments'){$f('#comments-'+p.id)?.scrollIntoView({behavior:'smooth',block:'center'});$f('#comments-'+p.id+' input')?.focus()}});
 $f('#forumFeed').addEventListener('submit',e=>{const form=e.target.closest('[data-comment-form]');if(!form)return;e.preventDefault();if(!requireLogin())return;const input=form.elements.comment,text=input.value.trim();if(!text)return;const posts=load(),p=posts.find(x=>x.id===form.dataset.commentForm),u=user();if(!p)return;p.comments.push({author:u.name,email:u.email,text,createdAt:Date.now()});save(posts);render();toast('تمت إضافة تعليقك.')});
 render();
})();
