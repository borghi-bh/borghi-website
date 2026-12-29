'use strict';
const D = window.BORGHI_DATA;
const $view = document.getElementById('view');

/* ================= تعدد اللغات — عربي (افتراضي) / English / اردو / हिन्दी / বাংলা =================
   نظام i18n خفيف داخل البناء نفسه: العربية افتراضية، والاختيار يُحفظ محليًا ويُستعاد.
   التسلسل الهرمي (يوسف 2026-12-29): الرئيسيتان في المبدّل مباشرة: العربية والإنجليزية — والأردو
   والهندية والبنغالية خلف «المزيد». العربية والأردو RTL — الباقي LTR. البيانات (data.js) لا تُترجم
   ولا تُمسّ: أسماء الأنشطة في لغات LTR تُعرض بجزئها اللاتيني الموجود أصلًا في حقل الاسم إن وُجد،
   وإلا تبقى عربية كما هي — وفي الأردو تظهر كما هي (خط عربي مقروء للقارئ الأردي). */
const LANGS = [
  {code:'ar', name:'العربية', short:'عربي'},
  {code:'en', name:'English', short:'EN'},
  {code:'ur', name:'اردو', short:'اردو'},
  {code:'hi', name:'हिन्दी', short:'हिन्दी'},
  {code:'bn', name:'বাংলা', short:'বাংলা'},
];
/* لغتان رئيسيتان في المبدّل مباشرة — والباقي خلف «المزيد» (يوسف 2026-12-29) */
const LANG_PRIMARY = ['ar', 'en'];
const LANG_MORE = ['ur', 'hi', 'bn'];
const isRTL = () => LANG === 'ar' || LANG === 'ur';
let drawerLangMoreOpen = false, langMoreOpenHdr = false;
let LANG = 'ar';
try { const saved = localStorage.getItem('borghi_lang'); if(LANGS.some(l => l.code === saved)) LANG = saved; } catch(e){}
const LOCALES = {ar:'ar-BH', en:'en-GB', ur:'ur-PK', hi:'hi-IN', bn:'bn-BD'};

/* رابط نموذج «نبّهني عند نزول التطبيق» — يُملأ عند إنشاء النموذج؛ ما دام فارغًا لا يظهر الشريط في الموجز */
const NOTIFY_FORM_URL = '';

const STR = {
ar: {
  docTitle:'برغي | Borghi',
  brandTag:'كل ما تحتاجه سيارتك.. موجود عندنا',
  drawerTag:'منصة السيارات في البحرين',
  drawerFoot:'الدفع مباشرة لكل نشاط: بنفت بي / تحويل بنكي / كاش / POS',
  menu:'القائمة', search:'بحث', language:'اللغة',
  searchPh:'ابحث عن قطعة، كراج، خدمة…',
  nav_feed:'الموجز', pressBackExit:'تريد الخروج؟ اضغط رجوع مرة ثانية', nav_garages:'الكراجات', nav_scrap:'التشليح', nav_more:'المزيد',
  langMore:'المزيد',
  installTitle:'ثبّت تطبيق برغي على شاشتك',
  installText:'افتح برغي مثل أي تطبيق — بدون متجر وبدون تحميل',
  installBtn:'ثبّت برغي',
  installIosText:'لتثبيت برغي على شاشتك: اضغط زر «المشاركة» في المتصفح، ثم اختر «إضافة إلى الشاشة الرئيسية».',
  installClose:'إغلاق',
  notifyTitle:'تطبيق برغي بينزل قريبًا في المتاجر',
  notifyText:'سجّل رقم جوالك أو إيميلك، ونعلمك أول ما ينزل التطبيق في متجر أبل وجوجل بلاي.',
  notifyBtn:'نبّهني عند النزول',
  d_search:'البحث الموحّد عن قطعة',
  d_broadcast:'بث طلب قطعة للتشليح',
  d_my:'طلباتي على هذا الجهاز',
  d_pay:'الدفع', d_about:'عن برغي', d_verify:'كيف نتحقق؟',
  d_privacy:'سياسة الخصوصية', d_terms:'شروط الاستخدام', privTitle:'سياسة الخصوصية', termsTitle:'شروط الاستخدام',
  vStageNote:'تنبيه مرحلة الإطلاق: التسجيل الذاتي داخل التطبيق، وطلب التوثيق من داخل التطبيق، والدردشة الداخلية، وكوبونات الموثّقين — كلها تُفتح مع مرحلة الحسابات المقبلة. حاليًا يتم الانضمام وطلب التوثيق عبر فريق المنصة.',
  privBody:'آخر تحديث: 2026-12-20<br><br><b>١) لا حسابات ولا تسجيل:</b> يعمل التطبيق كاملًا دون إنشاء حساب أو كلمة سر، ولا نجمع بيانات تسجيل.<br><br><b>٢) طلباتك تبقى على جهازك:</b> ما تكتبه في نماذج الطلب/الحجز و«بث طلب قطعة» (الاسم، رقم الهاتف، سيارتك، واحتياجك) يُحفظ داخل التطبيق على جهازك فقط في قسم «طلباتي» — لا يوجد خادم للمنصة يستقبل هذه البيانات أو يخزّنها في هذا الإصدار.<br><br><b>٣) الإرسال عبر واتساب بيدك أنت:</b> عند ضغطك زر الواتساب يُفتح تطبيق واتساب بنص طلبك جاهزًا، وأنت من يرسله للنشاط الذي اخترته؛ وبعد خروجك إلى واتساب تسري سياسة خصوصية واتساب/ميتا. أزرار الاتصال تفتح تطبيق الهاتف مباشرة — لا يمرّ أي تواصل عبر برغي.<br><br><b>٤) بيانات الأنشطة التجارية:</b> نعرض بيانات الأنشطة المعلنة للجمهور (الاسم التجاري، نوع النشاط، الخدمات، الأسعار كما يزوّدنا بها النشاط، المنطقة، ورقم التواصل التجاري المعلن). الأنشطة المسجّلة تقبل ضمن الشروط ظهور رقمها علنًا، ويحق لأي نشاط طلب تعديل بياناته أو إزالتها بالتواصل معنا.<br><br><b>٥) الدفع:</b> يتم مباشرة بينك وبين النشاط خارج التطبيق (بنفت بي / تحويل بنكي / كاش / POS) — لا نجمع ولا نعالج ولا نخزّن أي بيانات بطاقات أو دفع إلكتروني أبدًا.<br><br><b>٦) ما لا نفعله:</b> لا إعلانات، ولا تتبّع إعلاني، ولا بيع للبيانات، ولا مشاركة لأغراض تسويقية. لا نطلب إذن الوصول إلى جهات اتصالك أو صورك أو موقعك — إذن التطبيق الوحيد هو الإنترنت، ويُستخدم لفتح الروابط الخارجية التي تختارها بنفسك.<br><br><b>٧) الاحتفاظ والحذف:</b> بياناتك المحفوظة داخل التطبيق موجودة على جهازك فقط؛ حذفها يكون بمسح بيانات التطبيق أو إزالته من جهازك فتُحذف نهائيًا. ما أرسلته بنفسك عبر واتساب يخضع لواتساب وللنشاط المستلم، وحذفه من محادثتك هناك.<br><br><b>٨) الأطفال:</b> برغي موجّه للبالغين (خدمات وأنشطة سيارات) وليس موجّهًا للأطفال، ولا نجمع عمدًا بيانات من أطفال.<br><br><b>٩) التواصل معنا:</b> البريد borghi.bh@outlook.com — واتساب +973 3645 5224.<br><br><b>١٠) تغييرات السياسة:</b> عند أي تغيير جوهري نحدّث هذه السياسة وتاريخها داخل التطبيق.',
  termsBody:'<b>١) طبيعة المنصة:</b> برغي دليل ومنصة وسيطة تجمع أنشطة خدمات السيارات في البحرين. المنصة ليست طرفًا في أي اتفاق أو خدمة أو عملية دفع تتم بينك وبين أي نشاط، ولا ضامنة لها.<br><br><b>٢) المحتوى والمسؤولية:</b> كل نشاط مسؤول وحده عن دقة بياناته وخدماته وأسعاره وصوره وتوفّرها، وهي كما يزوّدنا بها النشاط وقابلة للتغيير من عنده.<br><br><b>٣) شارة «✓ موثّق»:</b> تعني فقط أننا زرنا النشاط في محلّه واتفقنا معه ووقّعنا شروط التوثيق وقت تفعيل الشارة (انظر صفحة «كيف نتحقق؟») — وليست ضمانًا لجودة أي خدمة.<br><br><b>٤) التواصل والدفع:</b> التواصل يتم مباشرة بينك وبين النشاط عبر واتساب أو الاتصال، والدفع يتم مباشرة له بالوسائل التي يعرضها؛ المنصة لا تستلم أموالًا ولا بيانات بطاقات.<br><br><b>٥) الأرقام المعلنة:</b> أرقام الأنشطة الظاهرة أرقام تواصل تجارية معلنة بموافقة أصحابها ضمن شروط التسجيل أو التوثيق.<br><br><b>٦) الاستخدام المقبول:</b> يُمنع إساءة استخدام المنصة أو انتحال شخصية أي نشاط أو إرسال طلبات وهمية؛ وللمنصة إيقاف أو إزالة أي صفحة عند ثبوت مخالفة أو تلقّي بلاغ صحيح.<br><br><b>٧) الاعتراض والإزالة:</b> أي نشاط أو صاحب حق يرى بيانات غير صحيحة أو منتهكة لحقوقه يتواصل معنا على borghi.bh@outlook.com لمراجعتها وتعديلها أو إزالتها.<br><br><b>٨) مرحلة الإطلاق:</b> هذا الإصدار يعمل بدون حسابات؛ التسجيل الذاتي والدردشة الداخلية والحسابات تُطلق مع مرحلة الحسابات المقبلة، وتسري عليها عندها شروطها المحدّثة.<br><br><b>٩) القانون الواجب:</b> يخضع استخدام المنصة لقوانين مملكة البحرين.',
  sec_garages:'الكراجات والورش', sec_scrap:'التشليح والسكراب', sec_showrooms:'معارض السيارات',
  sec_tow:'السطحات ونقل السيارات', sec_spaces:'خدمات أخرى',
  sec_plates:'أرقام للبيع', sec_insurance:'التأمينات',
  sec_dealers:'وكالات السيارات',
  govBadge:'خدمة حكومية رسمية', govTitle:'الاستعلام عن سجل المركبة والحوادث',
  govDesc:'خدمة رسمية من الإدارة العامة للمرور — تأكد من سجل أي سيارة مستعملة وحوادثها قبل الشراء.',
  govBtn:'افتح الخدمة الحكومية',
  govNote:'تحتاج: نوع التسجيل + رقم اللوحة + رقم الشاصي (VIN) — والاستعلام يتم بالكامل على موقع الحكومة، برغي لا يطّلع على بياناتك ولا يحفظها.',
  platesTitle:'أرقام سيارات للبيع', platesTileSub:'لوحات سيارات معروضة من الأعضاء',
  platesIntro:'لوحات سيارات يعرضها الأعضاء أنفسهم للبيع — تتصفح الأرقام المعروضة وتتواصل مع صاحب الرقم مباشرة. وكل إعلان يوضح نوع الرقم من الفئات القابلة للبيع والتملّك وإعادة البيع في البحرين: خصوصي، نقل خاص، نقل مشترك خاص، ودراجات نارية — عشان تعرف من البداية الرقم يناسب أي مركبة.',
  platesWhoTitle:'من يقدر ينشر رقم للبيع؟', platesBadge:'للأعضاء المسجّلين',
  platesWho1:'النشر للأعضاء المسجّلين والموثّقين برقم الهاتف — أي عضو يقدر يعرض رقم سيارة للبيع هنا.',
  platesWho2:'ما تحتاج تكون نشاطاً تجارياً ولا موثّقاً بشارة — يكفي حساب عادي برقم هاتف تم التأكد منه، وتنشر رقمك بنفسك من حسابك.',
  platesStep1:'سجّل حسابك برقم هاتفك وأكّد الرقم برمز التحقق.',
  platesStep2:'انشر إعلانك: رقم اللوحة، ونوع الرقم من الخيارات تحت (خصوصي، نقل خاص، نقل مشترك خاص، دراجات نارية)، والسعر المطلوب، وصورة للوحة إن حبيت.',
  platesStep3:'المشتري يتواصل معك مباشرة داخل برغي أو واتساب — بدون وسيط وبدون رسوم نشر.',
  platesPostBtn:'+ انشر رقم سيارة للبيع',
  platesSoonToast:'نشر أرقام للبيع يفتح مع إطلاق الحسابات — سجّل برقم هاتفك أول ما تتوفر الحسابات وانشر رقمك من هنا.',
  platesEmptyTitle:'قريباً مع إطلاق الحسابات — لا إعلانات بعد',
  platesEmptyBody:'هذا القسم جاهز للنشر، وأول ما تُطلق مرحلة الحسابات والتحقق برقم الهاتف بيقدر أي عضو يعرض رقمه هنا، وبتظهر الإعلانات الحقيقية من الأعضاء في هذا المكان.',
  platesField1:'رقم اللوحة', platesField2:'نوع الرقم', platesField3:'السعر المطلوب', platesField4:'تواصل مع البائع',
  platesFieldsNote:'هذي هي بيانات كل إعلان لما يبدأ النشر — ولا تُعرض هنا أي إعلانات وهمية.',
  platesNote:'<b>ملاحظة:</b> برغي لوحة إعلانات فقط — نقل ملكية الرقم يتم رسمياً عند الإدارة العامة للمرور. تأكد من إتمام النقل الرسمي قبل دفع أي مبلغ، وبرغي لا يتدخل في البيع ولا يضمن الأسعار المعلنة من الأعضاء.',
  platesTypesTitle:'نوع الرقم — شنو نوع لوحتك؟', platesTypesBadge:'اختر واحداً عند النشر',
  platesTypesIntro:'لما تنزّل رقم للبيع تختار نوعه من هذي الخيارات الأربعة فقط — وهي الفئات القابلة فعلياً للتملّك وإعادة البيع حسب اللائحة التنفيذية لقانون المرور وقرار التملّك وإعادة البيع. جنب كل نوع أيقونة بشكل لوحته الرسمي وألوانها الصحيحة. اختر النوع كما هو مكتوب في ملكية مركبتك، لأنه يحدد على أي مركبة يركب الرقم ومن يبحث عنه.',
  ptype_private:'خصوصي', ptype_transport:'نقل خاص', ptype_joint:'نقل مشترك خاص', ptype_bike:'دراجات نارية',
  ptype_privateD:'للسيارات الخاصة — اللوحة البيضاء بأرقام زرقاء وعلم البحرين، وهي أكثر الأرقام عرضاً وتداولاً للبيع في البحرين.',
  ptype_transportD:'للبيك أب والشاحنات ونقل البضائع الخاص — لوحتها بشريط برتقالي وأرقام سوداء، وتُعرض بالسوق باسم «بيك أب / نقل خاص».',
  ptype_jointD:'لمركبات النقل المشترك الخاص المسجّلة بهذا التصنيف عند المرور — بنفس تصميم عائلة النقل الخاص: شريط برتقالي وأرقام سوداء.',
  ptype_bikeD:'أرقام الدراجات النارية — لوحتها بأرقام زرقاء ورمز دراجة، وتُباع وتُنقل ملكيتها بنفس إجراءات المرور.',
  platesTypeSelected:'النوع المختار حالياً: {type} — جرّب الضغط على أي نوع فوق لتشوف كيف يظهر اختيارك على إعلانك.',
  platesTypesNote:'أرقام النقل العام (الأجرة والحافلات) خارج نطاق بيع الأرقام قانوناً، واللوحة الكلاسيكية لا تنتقل لسيارة أخرى — عشان جذي ما تنعرض هنا. والأرقام الحكومية والدبلوماسية والشرطة والديوان الملكي أرقام رسمية ما تُباع ولا تُعرض هنا أيضاً.',
  sec_carsale:'سيارات للبيع',
  carsTitle:'سيارات للبيع — من الأفراد', carsTileSub:'من الأفراد — اعرض سيارتك مجاناً',
  carsIntro:'سوق الأفراد داخل برغي: أي شخص يبيع سيارته يقدر يعرضها هنا بصورها وسعرها ومواصفاتها، والمشتري يتواصل معه مباشرة — بدون معرض وبدون وسيط وبدون رسوم نشر.',
  carsWhoTitle:'من يقدر يعرض سيارته؟', carsBadge:'للأعضاء المسجّلين — مجاناً',
  carsWho1:'أي مستخدم مسجّل وموثّق برقم هاتفه يقدر يعرض سيارته للبيع هنا مجاناً — ما تحتاج تكون معرضاً ولا نشاطاً تجارياً.',
  carsWho2:'التواصل بين المشتري والبائع يتم عبر محادثة برغي داخل التطبيق. وإدارة برغي تقدر تخفي أو تحذف أي إعلان مخالف أو مضلّل أو مكرر في أي وقت.',
  carsStep1:'سجّل حسابك برقم هاتفك وأكّد الرقم برمز التحقق.',
  carsStep2:'عبّئ نموذج «اعرض سيارتك» تحت: اختر الماركة أولاً، ثم الموديل، ثم السنة — وأضف الممشى والسعر والصور.',
  carsStep3:'إعلانك يظهر هنا، والمشتري يراسلك بمحادثة التطبيق — وتقدر تعدّل إعلانك أو تحذفه متى ما بغيت من حسابك.',
  carsPostBtn:'+ اعرض سيارتك للبيع',
  carsListTitle:'السيارات المعروضة الآن',
  carsEmptyTitle:'لا إعلانات بعد — قريباً مع إطلاق الحسابات',
  carsEmptyBody:'هذا القسم جاهز، وأول ما تُطلق مرحلة الحسابات والتحقق برقم الهاتف بيقدر أي عضو يعرض سيارته هنا، وبتظهر إعلانات الأفراد الحقيقية في هذا المكان — بالصور والسعر والممشى والمنطقة.',
  carsField1:'صور السيارة', carsField2:'الماركة والموديل والسنة', carsField3:'الممشى', carsField4:'السعر', carsField5:'المنطقة', carsField6:'محادثة مع البائع',
  carsFormTitle:'اعرض سيارتك للبيع',
  carsFormSub:'اختر بالترتيب: الماركة أولاً، وبعدها يظهر موديلاتها، ثم سنة الصنع. كل الحقول اللي عليها * مطلوبة في التطبيق الكامل.',
  carsFormBadge:'نموذج عرض — جرّبه كاملاً',
  carsG1:'سيارتك — ماركة وموديل وسنة', carsG2:'المواصفات والحالة', carsG3:'السعر', carsG4:'صور السيارة — حتى ٨ صور', carsG5:'وصف السيارة',
  f_make:'الماركة', f_model:'الموديل', f_year:'سنة الصنع',
  makePh:'اختر الماركة أولاً…', modelPhFirst:'اختر الماركة أولاً…', modelPh:'اختر الموديل…',
  modelHint0:'اختر الماركة أولاً وبتظهر موديلاتها هنا.', modelHintN:'{n} موديلاً لـ{make} — اختر موديل سيارتك، وإذا مو موجود اختر «أخرى» أو اكتبه بالوصف.',
  yearPh:'اختر سنة الصنع…', summaryLine:'إعلانك بيظهر بعنوان: {title}',
  f_mileage:'الممشى (كم)', mileageHint:'اكتب الرقم الظاهر بعدّاد سيارتك كما هو.',
  f_area:'المنطقة', areaPh:'اختر المنطقة…', f_color:'لون السيارة', colorPh:'اختر اللون…',
  f_gear:'نوع القير', gearPh:'اختر نوع القير…', f_fuel:'الوقود', fuelPh:'اختر الوقود…',
  f_body:'عدد الأبواب / الهيكل (اختياري)', bodyPh:'اختر الهيكل…',
  priceFixed:'سعر محدد بالدينار', priceCall:'عند الاتصال', f_price:'السعر المطلوب (د.ب)',
  priceHint:'حط سعرك النهائي أو القابل للتفاوض — واذكر بالوصف إذا كان قابلاً.',
  priceCallNote:'بيظهر بإعلانك «السعر عند الاتصال» — والمشتري يسألك عن السعر بمحادثة التطبيق.',
  photosPick:'اضغط لاختيار صور سيارتك',
  photosHint:'من الأمام والخلف والجنب والداخلية والعداد — الصورة الأولى هي صورة الإعلان الرئيسية.',
  photosNote:'JPG أو PNG أو WEBP — معاينة محلية فقط في هذا الإصدار، ما تنرفع لأي مكان.',
  photosEmpty:'ما اخترت صوراً بعد — جرّب تختار صوراً من جهازك وبتظهر مصغّراتها هنا، وتقدر تحذف أي صورة بعلامة ×.',
  photoCount:'{n} / ٨ صور', photoMain:'الرئيسية', photoDel:'حذف الصورة', photosMaxToast:'وصلت للحد الأقصى: ٨ صور فقط لكل إعلان.',
  f_desc:'الوصف (اختياري لكنه يبيع أسرع)', descHint:'اذكر: عدد الملاك، الصيانة، الحوادث إن وجدت، الفحص والمرور، وسبب البيع.',
  carsWarn:'<b>قبل النشر:</b> تأكد إن الصور لسيارتك أنت، والسعر والممشى صحيحين. نشر إعلان بسيارة مو لك أو ببيانات مضللة يعرض حسابك للإيقاف — وإدارة برغي تخفي أو تحذف أي إعلان مخالف. نقل الملكية يتم رسمياً عند الإدارة العامة للمرور.',
  carsPublishBtn:'انشر إعلان سيارتي',
  carsPublishToast:'النشر يفتح مع إطلاق الحسابات — إعلانك{title} جاهز بالشكل هذا، وبأول إطلاق للحسابات والتحقق برقم الهاتف تقدر تنشره فعلياً من هنا. هذا الإصدار ما يحفظ ولا ينشر أي إعلان.',
  carsFormNote:'تعبئة النموذج واختيار الصور يشتغلان هنا للتجربة فقط — النشر الفعلي يفتح مع إطلاق الحسابات، ولا يُحفظ ولا يُنشر أي إعلان من هذا الإصدار.',
  carsBuyerTip:'<b>نصيحة للمشتري:</b> قبل ما تشتري أي سيارة من فرد، افحصها عند جهة فحص معتمدة واستعلم عن سجلها وحوادثها من خدمة الإدارة العامة للمرور الرسمية الموجودة بقسم «معارض السيارات» — وبرغي لوحة إعلانات فقط، لا يضمن حالة السيارات المعلنة من الأفراد ولا أسعارها.',
  feedTitle:'موجز {sec}',
  feedEmpty:'لا منشورات بعد في هذا القسم — هنا تظهر أحدث أخبار وعروض محلات القسم، والموثّقة أولاً',
  feedEmptySoon:'النشر يفتح مع إطلاق الحسابات',
  insTitle:'تأمينات السيارات', insTileSub:'تأمين سيارات — كل الشركات بروابطها الرسمية',
  insIntro:'خدمة ربط مجانية من برغي — كل شركات تأمين السيارات في البحرين بروابطها الرسمية المباشرة. الشراء والتجديد والأسعار عند شركة التأمين نفسها، وبرغي لا يبيع التأمين.',
  insHowTitle:'كيف تشتغل الخدمة؟', insBadge:'خدمة ربط مجانية',
  insHow1:'اختر شركة التأمين اللي تناسبك واضغط «الموقع الرسمي» — تنتقل مباشرة لصفحة تأمين السيارات عند الشركة نفسها، وتكمل معها هي: عرض السعر والشراء والتجديد والمطالبات، بدون أي وسيط.',
  insHow2:'برغي يوصّلك بس — بياناتك ووثيقتك ودفعك كلها عند شركة التأمين مباشرة، وبرغي لا يطّلع عليها ولا يحفظها.',
  insG_buy:'شراء وتجديد أونلاين', insG_buyD:'تكمل كل شيء عند الشركة نفسها: عرض السعر والشراء والتجديد أونلاين.',
  insG_online:'عرض سعر ومعلومات — مع خدمات أونلاين', insG_onlineD:'صفحة تأمين السيارات الرسمية، وبعض خدمات الشراء أو التجديد متاحة أونلاين كما هو موضّح بكل بطاقة.',
  insG_info:'صفحات معلومات — التواصل مع الشركة', insG_infoD:'تعرّف على التغطيات من الصفحة الرسمية، والشراء يتم بالتواصل مع الشركة مباشرة.',
  insG_site:'الموقع الرسمي فقط', insG_siteD:'هاتان الشركتان مسجّلتان لتأمين السيارات في البحرين، لكن لا صفحة سيارات مخصصة لهما بعد — الزر يفتح الموقع الرسمي فقط.',
  insTypeTakaful:'تكافل', insTypeConv:'تقليدي', insSiteOnly:'الموقع الرسمي فقط', insOfficialSite:'الموقع الرسمي',
  insBuyNew:'شراء وثيقة جديدة', insRenew:'تجديد التأمين', insRenewAppUIC:'التجديد عبر تطبيق المتحدة', insNoRenew:'لا تجديد أونلاين — تواصل مع الشركة',
  insAboutList:'<b>عن القائمة:</b> تشمل كل شركات تأمين السيارات العاملة في البحرين حسب سجل مصرف البحرين المركزي وقائمة جمعية التأمين البحرينية — 13 شركة بروابط رسمية تم التحقق منها بتاريخ 26 ديسمبر 2026. شركتان منهما (ميدغلف تكافل وأورينت) ما عندهما صفحة تأمين سيارات بحرينية مخصصة بعد، فزرّهما يفتح الموقع الرسمي للشركة فقط كما هو موضّح على بطاقتيهما.',
  dlTitle:'وكالات السيارات',
  dlIntro:'الدليل الكامل لوكالات السيارات الرسمية في البحرين — كل وكالة بماركاتها ومنطقتها وموقعها الرسمي. اختر الماركة اللي تدور عليها واضغط «الموقع الرسمي» — تنتقل مباشرة لموقع الوكالة نفسه.',
  dlSearchPh:'ابحث عن ماركة (تويوتا، نيسان…) أو اسم وكالة…',
  dlCount:'{n} وكالة',
  dlNoResults:'لا وكالات تطابق بحثك حالياً — جرّب اسم ماركة أو وكالة آخر.',
  dlNote:'<b>عن هذا الدليل:</b> خدمة ربط مجانية من برغي — الشراء وقطع الغيار والصيانة وكل تعامل يتم مباشرة بينك وبين الوكالة عبر موقعها الرسمي، وبرغي لا يبيع سيارات الوكالات ولا قطعها ولا يتدخل في تعاملك معها. الأسماء والروابط كما هي منشورة من الوكالات نفسها (تم التحقق منها بتاريخ 26 ديسمبر 2026).',
  dlNoteLincoln:'لينكون تُعرض عبر موقع فورد البحرين نفسه — لا موقع بحريني مستقل لها.',
  dlNoteGeely:'الأولى موتورز هي صالة العرض المعتمدة لجيلي وريدارا، وفيرست موتورز (من مجموعة الزياني نفسها) تعرض جيلي وريدارا أيضاً ضمن ماركات المجموعة.',
  dlNoDealer:'ماركات بلا وكيل رسمي في البحرين حالياً — استيراد خاص فقط: تسلا (Tesla)، نيو (NIO)، لوسيد (Lucid)، دايهاتسو (Daihatsu).',
  capBKIC:'شراء وتجديد أونلاين — عرض سعر فوري وتجديد سريع من صفحة الشركة',
  capSolidarity:'شراء وتجديد أونلاين — وثيقة جديدة أو تجديد من موقع الشركة وتطبيقها',
  capGIGGulf:'شراء وتجديد أونلاين — عرض سعر فوري ودفع وتجديد من موقع الشركة',
  capSNIC:'شراء وتجديد أونلاين — إصدار وثيقة جديدة أو تجديد من موقع الشركة',
  capUIC:'شراء أونلاين — موقع الشركة نفسه هو بوابة شراء تأمين السيارات',
  capLIVA:'طلب عرض سعر أونلاين من صفحة الشركة خلال دقائق',
  capTakafulIntl:'صفحة معلومات عن التغطية — والشراء والتجديد أونلاين عبر موقع الشركة وتطبيقها حسب ما تعلنه الشركة',
  capNewIndia:'صفحة معلومات عن الوثيقة — والشراء والتجديد أونلاين معلنان على الصفحة الرئيسية لموقع الشركة',
  capDamana:'صفحة معلومات عن التغطية — وللشركة بوابة شراء وتجديد منفصلة حسب إعلانها الخاص بالبحرين',
  capArabia:'صفحة معلومات — عرض السعر يتم عبر نموذج التواصل أو الهاتف عند الشركة مباشرة',
  capGulfUnion:'صفحة معلومات مفصّلة عن باقات التغطية — التواصل والشراء عند الشركة مباشرة',
  capMedgulf:'الموقع الرسمي فقط — لا توجد صفحة تأمين سيارات مخصصة بعد',
  capOrient:'الموقع الرسمي فقط — موقع مجموعة الشركة، ولا توجد صفحة تأمين سيارات بحرينية مخصصة بعد',
  verified:'✓ موثّق', openNow:'مفتوح الآن',
  feedSub:'منصة كل ما يخص سيارتك في البحرين',
  feedBody:'مو بس تحجز.. شوف السيارة والقطعة والكراج قبل ما تتحرك. كراجات، تشليح، قطع، معارض، سطحات وخدمات أخرى — كلها بمكان واحد.',
  newArrivals:'وصل حديثاً', garageWord:'كراج',
  acBody:'فحص وبرمجة كمبيوترات السيارات الأمريكية والألمانية واليابانية: ECU وSRS وTPMS وبرمجة المفاتيح.',
  garagePage:'صفحة الكراج', whatsapp:'واتساب',
  waGreetingAC:'مرحباً، أحتاج فحص/برمجة كمبيوتر سيارة',
  sectionsTitle:'الأقسام',
  activeNowPart:'{n} نشط الآن • ', registeredOnPlatform:'{n} مسجل لدى المنصة', registeredShort:'{n} مسجل',
  feedNote:'الأنشطة الظاهرة هي أنشطة مسجّلة لدى المنصة قبِل أصحابها الشروط (بدون شارة) أو أكملت التوثيق معنا (✓ موثّق) — لذلك قد ترى أقسامًا بلا أنشطة ظاهرة بعد، وستظهر تباعًا مع انضمام الأنشطة (التسجيل حاليًا عبر فريق المنصة). الظهور مجاني.',
  emptySec:'لا توجد أنشطة ظاهرة في هذا القسم بعد.<br>في سجلّنا الأولي {total} نشاطًا من قوائم عامة — أصحابها ليسوا مسجّلين عندنا بعد ولا تظهر صفحاتهم؛ تظهر الصفحة إذا سجّل صاحبها وقبِل الشروط (بدون شارة — التسجيل حاليًا عبر فريق المنصة، والتسجيل الذاتي يُفتح مع مرحلة الحسابات) أو أكمل التوثيق معنا (✓ موثّق). الظهور مجاني.',
  emptyCat:'لا توجد أنشطة ظاهرة في «{cat}» بعد — في سجلّنا الأولي {n} نشاطاً من قوائم عامة، أصحابها ليسوا مسجّلين عندنا بعد؛ تظهر الصفحة بتسجيل صاحبها (بدون شارة — حاليًا عبر فريق المنصة) أو بإكمال التوثيق معنا (✓ موثّق). الظهور مجاني.',
  carsArrived:'سيارات وصلت للتشليح',
  noCars:'لا توجد سيارات واصلة منشورة حالياً من تشليح نشط.',
  broadcastBtn:'ابث طلب قطعة',
  spacesIntro:'اختر نوع النشاط — كل مساحة تعرض موقع النشاط وخدماته مفصلة حسب فئته.',
  p_section:'القسم', p_area:'المنطقة', p_address:'العنوان', p_specialties:'التخصصات',
  p_carMakes:'أنواع السيارات', p_category:'الفئة', p_services:'الخدمات', p_brands:'الماركات',
  p_sells:'يبيع', p_truck:'نوع السطحة', p_24h:'تعمل 24 ساعة', p_hours:'ساعات العمل', p_phone:'الهاتف',
  yes:'نعم', closedPrefix:'مغلق: ',
  servicesTitle:'الخدمات', productsTitle:'القطع والمنتجات', priceLine:'السعر: {p} د.ب',
  profileNote:'الدفع مباشرة مع النشاط نفسه (بنفت بي / تحويل / كاش / POS) — لا تجمع المنصة بيانات بطاقات.',
  badgeLinkQ:'وش تعني شارة «موثّق»؟',
  call:'اتصال', sendRequest:'إرسال طلب / حجز',
  resultsFor:'نتائج «{q}»', matchingParts:'قطع مطابقة', srchSections:'الأقسام والأدلة', srchBiz:'الأنشطة التجارية', srchInsurers:'شركات التأمين', atWord:'عند:',
  noResults:'لا نتائج منشورة رسميًا تطابق بحثك حاليًا.<br>جرّب «بث طلب قطعة» — يُحفظ طلبك على جهازك في هذا الإصدار، ويعمل البث الفعلي للتشليحات وردودها عند إطلاق خادم المنصة.',
  myTitle:'طلباتي',
  myNote:'في هذا الإصدار الأول تُحفظ الطلبات على جهازك فقط، ولا تصل للنشاط إلا عبر واتساب. ستعمل الطلبات والدردشة الداخلية بكامل طاقتها عند إطلاق خادم المنصة.',
  myEmpty:'لا توجد طلبات محفوظة بعد.',
  kindRequest:'طلب / حجز', kindBroadcast:'بث طلب قطعة',
  payTitle:'الدفع',
  payBody:'الدفع في برغي مباشرة بينك وبين النشاط نفسه، بدون رسوم بوابة دفع على المنصة حالياً:',
  payBenefit:'بنفت بي', payTransfer:'تحويل بنكي', payTransferVal:'حسب بيانات النشاط',
  payCash:'كاش', payCashVal:'عند الاستلام', payPOS:'POS', payPOSVal:'شبكة عند النشاط',
  payNote:'الدفع داخل التطبيق غير متاح: لا توجد بوابة دفع مدمجة في برغي، والدفع دائمًا مباشرة بينك وبين النشاط نفسه بالوسائل أعلاه. المنصة لا تجمع ولا تخزّن بيانات بطاقات أبدًا.',
  about1:'<b>برغي | Borghi</b> — منصة بحرينية تجمع كل ما تحتاجه سيارتك: كراجات وورش، تشليح وسكراب، قطع غيار جديدة ومستعملة، معارض سيارات، سطحات، وخدمات أخرى للسيارات بكل أنواعها.',
  about2:'شعارنا: «مو بس تحجز.. شوف السيارة والقطعة والكراج قبل ما تتحرك».',
  about3:'الظهور في برغي مجاني ولا يحتاج توقيعًا: يسكّل صاحب النشاط ويضيف بياناته وصوره ويظهر بدون شارة (التسجيل الذاتي داخل التطبيق يُفتح مع مرحلة الحسابات، وحاليًا يتم التسجيل عبر فريق المنصة)، وشارة «✓ موثّق» لا تُمنح إلا بعد زيارتنا له في محلّه والاتفاق معه وتوقيع شروط التوثيق.',
  contact:'للتواصل', aboutBtn:'كيف نتحقق من الأنشطة؟',
  vTitle:'كيف نتحقق؟',
  vIntro1:'<b>نموذج برغي — طبقتان:</b> الظهور في برغي <b>مجاني ولا يحتاج توقيعًا</b>: صاحب النشاط يسكّل ويضيف بياناته وصوره ويستقبل طلبات العملاء — ويظهر عندها <b>بدون شارة</b> (التسجيل الذاتي داخل التطبيق يُفتح مع مرحلة الحسابات؛ وحاليًا يتم التسجيل عبر فريق المنصة). أما شارة «✓ موثّق» فلا تُمنح إلا بعد أن <b>نزور النشاط في محلّه بأنفسنا ونتفق معه على كل شيء ونوقّع معه شروط التوثيق</b>.',
  vIntro2:'وبرغي مجاني بالكامل حاليًا — لا رسوم تسجيل ولا اشتراك على الأنشطة ولا على العملاء، والدفع دائمًا مباشرة بين العميل والنشاط نفسه.',
  vTiersTitle:'الطبقتان باختصار',
  vTier1:'<b>١ — نشاط مسجّل (بدون شارة):</b> سجّل وقبِل الشروط وسياسة الخصوصية — ومنها أن <b>رقم هاتفه يظهر علنًا للجميع</b> — وأضاف بياناته وصوره وخدماته. هو وحده مسؤول عن دقة ما ينشره، والمنصة لم تراجعه ميدانيًا بعد.',
  vTier2:'<b>٢ — نشاط موثّق «✓»:</b> التوثيق يبدأ من النشاط نفسه: يطلب التوثيق ويرسل لنا موقعه واسم نشاطه (عبر فريق المنصة حاليًا، ومن داخل التطبيق عند إطلاق مرحلة الحسابات)، فنزوره شخصيًا في محلّه، ونطابق بياناته على الواقع، ونتفق معه على كل شيء — ومنه نسبة المنصة على الشغل الذي يصله منها — ونوقّع معه شروط التوثيق. عندها <b>نفعّل له الشارة من عندنا</b> فتظهر بجانب اسمه — التفعيل بيد المنصة فقط، وصاحب النشاط لا يفعّل شيئًا بنفسه أبدًا.',
  vWhyTitle:'ليش توثّق نشاطك؟',
  vWhyIntro:'التوثيق ما يغيّر أساسك: نشاطك ظاهر بصفحته الكاملة ويستقبل الطلبات سواء وثّقت أو لا (والدردشة الداخلية تُفتح مع مرحلة الحسابات). التوثيق <b>يضيف فوق الأساس</b> امتيازات ما يحصل عليها إلا الموثّق — وهذا يسري على كل نشاط بائع بأي قسم: كراج، تشليح، محل قطع غيار، معرض، سطحة، أو أي مساحة نشاط:',
  rowBadgeK:'الشارة', rowBadgeV:'موثّق: «✓ موثّق» بجانب اسمك في كل موضع • غير موثّق: بدون شارة',
  rowVisK:'الظهور', rowVisV:'موثّق: أولوية في قوائم الأقسام والبحث + خانات إبراز للموثّقين في الموجز • غير موثّق: ظهور أساسي كامل بالترتيب القياسي',
  rowChatK:'التواصل', rowChatV:'موثّق: رابط واتساب مباشر ظاهر في ملفك (قناة خاصة إضافية) + دردشة داخلية خاصة عند إطلاق مرحلة الحسابات • غير موثّق: الدردشة الداخلية عند إطلاقها',
  rowCouponsK:'الكوبونات والعروض', rowCouponsV:'موثّق: تصدرها من لوحتك لعملائك • غير موثّق: غير متاحة',
  rowSupportK:'التنبيهات والدعم', rowSupportV:'موثّق: تنبيه فوري لكل طلب + أولوية دعم • غير موثّق: تنبيهات ودعم قياسي',
  vWhyNote:'الشارة تعمل من البناء الحالي، وبقية الامتيازات تُفتح تباعًا مع إطلاق حسابات برغي وخادمها — وأولوية الظهور تُفعَّل مع تعدّد الأنشطة المنشورة. وغياب الشارة لا يحجب عنك أي أساس: الظهور والطلبات والدردشة الداخلية حقّ كل نشاط مسجّل. والتقسيم هذا يخص الأنشطة البائعة وحدها — العميل متصفّح وطالب خدمة، خارج الطبقتين أصلًا.',
  vJourneyTitle:'رحلة طلب التوثيق — خطوة بخطوة',
  vJ1:'<b>١ — الطلب:</b> صاحب النشاط المسجّل يطلب التوثيق عبر فريق المنصة (ومن داخل التطبيق عند إطلاق مرحلة الحسابات).',
  vJ2:'<b>٢ — الإرسال:</b> يرسل لنا موقعه واسم نشاطه مباشرة — فيصلنا طلبه ويُسجَّل عندنا.',
  vJ3:'<b>٣ — الزيارة:</b> نزوره شخصيًا في محلّه ونتأكد أن بياناته وصوره تطابق الواقع.',
  vJ4:'<b>٤ — الاتفاق والتوقيع:</b> نتفق معه على كل شيء — ومنه نسبة المنصة — ونوقّع شروط التوثيق.',
  vJ5:'<b>٥ — التفعيل من عندنا:</b> نفعّل له شارة «✓ موثّق» من جهتنا، فيظهر موثّقًا عند الجميع — ويبقى تفعيل الشارة وإيقافها بيد المنصة وحدها.',
  vBadgeTitle:'وش تعني شارة «موثّق»؟',
  vBadge1:'تعني أن المنصة زارت هذا النشاط بنفسها واتفقت معه ووقّعت معه، وأن بيانات صفحته مراجعة منّا وقت التوثيق.',
  vBadge2:'وبأمانة: الشارة تثبت الزيارة والاتفاق الموقّع، وليست تقييمًا لجودة الشغل ولا ضمانًا له — تقييمات الجودة ستأتي لاحقًا من طلبات مكتملة فعلية عبر المنصة فقط، ولن يُنشر أي تقييم إلا من طلب تمّ فعلًا. وغياب الشارة لا يعني أن النشاط سيئ؛ يعني فقط أنه مسجّل ذاتيًا ولم يكمل التوثيق أو لم يطلبه.',
  vBadgeNote:'إذا ادّعى نشاط أنه «موثّق من برغي» ولم ترَ الشارة بجانب اسمه داخل التطبيق، فهو غير موثّق — الشارة لا تظهر إلا من المنصة نفسها.',
  vNumbers:'<b>أرقام اليوم بصدق:</b> في سجلّ المنصة الأولي {total} نشاطًا جمعناها من القوائم العامة — أصحابها <b>ليسوا بائعين مسجّلين عندنا</b> ولا تظهر صفحاتهم؛ لا يظهر أي نشاط إلا إذا سجّل صاحبه بنفسه وقبِل الشروط (يظهر بدون شارة)، أو أكمل التوثيق معنا (يظهر بالشارة). المنشور حاليًا {pub}.',
  vJoin:'<b>صاحب نشاط وتبغى تنضم؟</b> الانضمام مجاني: التسجيل الذاتي داخل التطبيق يُفتح مع إطلاق حسابات برغي، وطلب التوثيق يكون من داخل التطبيق بعد تسجيلك. ومن الحين، لطلب التوثيق أو الاستفسار أرسل لنا اسم نشاطك وموقعه على البريد التالي — نزورك ونتفق، وبعد التوقيع نفعّل لك الشارة من عندنا:',
  f_reqTitle:'طلب / حجز — {name}', f_name:'الاسم', f_phone:'رقم الهاتف',
  f_car:'سيارتك (النوع والموديل والسنة)', f_need:'وش تحتاج؟',
  f_reqNote:'سيُحفظ الطلب على جهازك ويُفتح واتساب النشاط لإرساله مباشرة — الدردشة الداخلية الكاملة تأتي مع إطلاق خادم المنصة.',
  f_sendReq:'حفظ وإرسال بالواتساب', cancel:'إلغاء',
  f_bTitle:'بث طلب قطعة', f_part:'اسم القطعة', f_notes:'ملاحظات',
  f_bNote:'في هذا الإصدار يُحفظ البث على جهازك. البث الفعلي لكل التشليحات النشطة وردودها يعملان عند إطلاق خادم المنصة.',
  f_sendB:'حفظ البث',
  f_privLine:'بإرسالك هذا النموذج أنت توافق على معالجة بياناته كما هو موضح في',
  reqDetails:'طلب من {name} ({phone}) — السيارة: {car} — الاحتياج: {need}',
  bDetails:'قطعة: {part} — السيارة: {car} — {name} ({phone}) {notes}',
  waGreet:'مرحباً {name}، {details}',
  toastSaved:'حُفظ طلبك على جهازك', partRequestDefault:'طلب قطعة', customerWord:'عميل',
},
en: {
  docTitle:'Borghi | برغي',
  brandTag:'Everything your car needs.. is here',
  drawerTag:"Bahrain's car platform",
  drawerFoot:'Payment is direct to each business: BenefitPay / bank transfer / cash / POS',
  menu:'Menu', search:'Search', language:'Language',
  searchPh:'Search for a part, garage, service…',
  nav_feed:'Feed', pressBackExit:'Want to exit? Press back again', nav_garages:'Garages', nav_scrap:'Scrap', nav_more:'More',
  langMore:'More',
  installTitle:'Install the Borghi app on your screen',
  installText:'Open Borghi like any app — no store, no download',
  installBtn:'Install Borghi',
  installIosText:'To install Borghi: tap the Share button in your browser, then choose "Add to Home Screen".',
  installClose:'Close',
  notifyTitle:'The Borghi app is coming soon to the stores',
  notifyText:'Leave your phone number or email and we will notify you the moment the app lands on the App Store and Google Play.',
  notifyBtn:'Notify me at launch',
  d_search:'Unified part search',
  d_broadcast:'Broadcast a part request to scrap yards',
  d_my:'My requests on this device',
  d_pay:'Payment', d_about:'About Borghi', d_verify:'How do we verify?',
  d_privacy:'Privacy Policy', d_terms:'Terms of Use', privTitle:'Privacy Policy', termsTitle:'Terms of Use',
  vStageNote:'Launch-phase note: in-app self-registration, in-app verification requests, in-app chat, and verified-business coupons all open with the upcoming accounts phase. For now, joining and verification requests run through the platform team.',
  privBody:'Last updated: 2026-12-20<br><br><b>1) No accounts, no sign-up:</b> the app works fully without creating an account or a password, and we collect no registration data.<br><br><b>2) Your requests stay on your device:</b> what you type into the request/booking forms and the "Broadcast a part request" form (name, phone number, your car, and what you need) is stored only on your own device inside the app under "My Requests" — this release has no platform server receiving or storing it.<br><br><b>3) Sending via WhatsApp is done by you:</b> when you tap the WhatsApp button, WhatsApp opens with your request pre-filled and you send it to the business you chose; once you are in WhatsApp, WhatsApp/Meta\'s privacy policy applies. Call buttons open your phone app directly — no communication passes through Borghi.<br><br><b>4) Business data:</b> we display business information that is publicly listed (trade name, business type, services, prices as provided by the business, area, and the advertised business contact number). Registered businesses accept, under the terms, that their number is shown publicly, and any business may ask us to amend or remove its data by contacting us.<br><br><b>5) Payments:</b> payment is made directly between you and the business, outside the app (BenefitPay / bank transfer / cash / POS) — we never collect, process, or store any card or electronic payment data.<br><br><b>6) What we do not do:</b> no ads, no advertising tracking, no selling of data, no sharing for marketing. We request no permission to access your contacts, photos, or location — the app\'s only permission is Internet, used to open the external links you choose yourself.<br><br><b>7) Retention and deletion:</b> data saved inside the app exists only on your device; delete it by clearing the app\'s data or uninstalling the app, which removes it permanently. Anything you sent yourself via WhatsApp is governed by WhatsApp and the receiving business, and is deleted from your chat there.<br><br><b>8) Children:</b> Borghi is intended for adults (car services and businesses) and is not directed at children; we do not knowingly collect data from children.<br><br><b>9) Contact us:</b> email borghi.bh@outlook.com — WhatsApp +973 3645 5224.<br><br><b>10) Changes:</b> if we make a material change, we will update this policy and its date inside the app.',
  termsBody:'<b>1) Nature of the platform:</b> Borghi is a directory and intermediary platform bringing together car-service businesses in Bahrain. The platform is not a party to any agreement, service, or payment made between you and any business, and does not guarantee them.<br><br><b>2) Content and responsibility:</b> each business is solely responsible for the accuracy of its details, services, prices, photos, and availability, which are as provided by the business and may change at its side.<br><br><b>3) The "✓ Verified" badge:</b> it means only that we visited the business at its premises, agreed with it, and signed the verification terms when the badge was activated (see the "How do we verify?" page) — it is not a guarantee of any service quality.<br><br><b>4) Contact and payment:</b> contact happens directly between you and the business via WhatsApp or a call, and payment is made directly to it by the methods it displays; the platform receives no money and no card data.<br><br><b>5) Displayed numbers:</b> the numbers shown for businesses are advertised business contact numbers displayed with their owners\' consent under the registration or verification terms.<br><br><b>6) Acceptable use:</b> you must not misuse the platform, impersonate any business, or send fake requests; the platform may suspend or remove any page upon a proven violation or a valid report.<br><br><b>7) Objections and removal:</b> any business or rights holder who finds inaccurate data or data infringing their rights can contact us at borghi.bh@outlook.com to have it reviewed, amended, or removed.<br><br><b>8) Launch phase:</b> this release works without accounts; self-registration, in-app chat, and accounts launch with the upcoming accounts phase, and their updated terms will apply then.<br><br><b>9) Governing law:</b> use of the platform is governed by the laws of the Kingdom of Bahrain.',
  sec_garages:'Garages & Workshops', sec_scrap:'Scrap Yards', sec_showrooms:'Car Showrooms',
  sec_tow:'Tow Trucks & Car Transport', sec_spaces:'Other Services',
  sec_plates:'Plates for Sale', sec_insurance:'Insurance',
  sec_dealers:'Car Dealerships',
  govBadge:'Official Government Service', govTitle:'Vehicle Record & Accident Inquiry',
  govDesc:'An official service from the General Directorate of Traffic — check the record and accidents of any used car before you buy it.',
  govBtn:'Open the Government Service',
  govNote:'You need: registration type + plate number + chassis number (VIN) — the inquiry runs entirely on the government website; Borghi does not see or store your data.',
  platesTitle:'Car Plates for Sale', platesTileSub:'Car plates listed by members',
  platesIntro:'Car plates listed for sale by the members themselves — browse the listed numbers and contact the plate owner directly. Every listing states its plate type from the categories that can legally be owned and resold in Bahrain: Private, Private Transport, Private Joint Transport, and Motorcycles — so you know from the start which vehicle the number fits.',
  platesWhoTitle:'Who can post a plate for sale?', platesBadge:'For Registered Members',
  platesWho1:'Posting is for members registered and verified with their phone number — any member can list a car plate for sale here.',
  platesWho2:'You do not need to be a business or hold a verified badge — a regular account with a verified phone number is enough, and you post your plate yourself from your account.',
  platesStep1:'Register your account with your phone number and confirm it with the verification code.',
  platesStep2:'Post your listing: the plate number, its type from the options below (Private, Private Transport, Private Joint Transport, Motorcycles), the asking price, and a photo of the plate if you like.',
  platesStep3:'The buyer contacts you directly inside Borghi or on WhatsApp — no middleman and no posting fees.',
  platesPostBtn:'+ Post a Car Plate for Sale',
  platesSoonToast:'Posting plates for sale opens with the accounts launch — register with your phone number as soon as accounts are available and post your plate from here.',
  platesEmptyTitle:'Coming soon with the accounts launch — no listings yet',
  platesEmptyBody:'This section is ready for posting, and as soon as the accounts and phone-verification phase launches, any member will be able to list their plate here, and real listings from members will appear in this place.',
  platesField1:'Plate Number', platesField2:'Plate Type', platesField3:'Asking Price', platesField4:'Contact the Seller',
  platesFieldsNote:'These are the details of every listing once posting starts — and no fake listings are shown here.',
  platesNote:'<b>Note:</b> Borghi is only a listings board — transferring plate ownership is done officially at the General Directorate of Traffic. Make sure the official transfer is completed before paying any amount; Borghi does not take part in the sale and does not guarantee prices listed by members.',
  platesTypesTitle:'Plate Type — What Type Is Your Plate?', platesTypesBadge:'Choose one when posting',
  platesTypesIntro:'When you list a plate for sale you choose its type from these four options only — the categories that can actually be owned and resold under the Executive Regulation of the Traffic Law and the ownership-and-resale decision. Beside each type is an icon in its official plate design and correct colours. Choose the type exactly as written in your vehicle ownership, because it decides which vehicle the number fits and who searches for it.',
  ptype_private:'Private', ptype_transport:'Private Transport', ptype_joint:'Private Joint Transport', ptype_bike:'Motorcycles',
  ptype_privateD:'For private cars — the white plate with blue digits and the Bahrain flag; the most listed and traded plates for sale in Bahrain.',
  ptype_transportD:'For pickups, trucks and private goods transport — its plate has an orange strip and black digits, and it is marketed as "Pickup / Private Transport".',
  ptype_jointD:'For private joint-transport vehicles registered under this classification at Traffic — the same design family as Private Transport: an orange strip and black digits.',
  ptype_bikeD:'Motorcycle numbers — its plate has blue digits and a motorcycle symbol, and it is sold and transferred under the same Traffic procedures.',
  platesTypeSelected:'Currently selected type: {type} — tap any type above to see how your choice appears on your listing.',
  platesTypesNote:'Public transport numbers (taxis and buses) are outside the legal scope of plate sales, and a classic plate does not transfer to another car — that is why they are not listed here. Government, diplomatic, police and Royal Court numbers are official numbers that are never sold or listed here either.',
  sec_carsale:'Cars for Sale',
  carsTitle:'Cars for Sale — From Individuals', carsTileSub:'From individuals — list your car free',
  carsIntro:'The individuals market inside Borghi: anyone selling their car can list it here with its photos, price and specs, and the buyer contacts them directly — no showroom, no middleman, no posting fees.',
  carsWhoTitle:'Who can list a car?', carsBadge:'For Registered Members — Free',
  carsWho1:'Any user registered and verified with their phone number can list their car for sale here for free — you do not need to be a showroom or a business.',
  carsWho2:'Contact between buyer and seller happens through Borghi chat inside the app. Borghi admin can hide or delete any violating, misleading or duplicate listing at any time.',
  carsStep1:'Register your account with your phone number and confirm it with the verification code.',
  carsStep2:'Fill the "List Your Car" form below: choose the make first, then the model, then the year — and add mileage, price and photos.',
  carsStep3:'Your listing appears here, and the buyer messages you through the app chat — and you can edit or delete your listing any time from your account.',
  carsPostBtn:'+ List Your Car for Sale',
  carsListTitle:'Cars Listed Now',
  carsEmptyTitle:'No listings yet — coming soon with the accounts launch',
  carsEmptyBody:'This section is ready, and as soon as the accounts and phone-verification phase launches, any member will be able to list their car here, and real listings from individuals will appear in this place — with photos, price, mileage and area.',
  carsField1:'Car Photos', carsField2:'Make, Model & Year', carsField3:'Mileage', carsField4:'Price', carsField5:'Area', carsField6:'Chat with the Seller',
  carsFormTitle:'List Your Car for Sale',
  carsFormSub:'Choose in order: the make first, then its models appear, then the year. All fields marked * are required in the full app.',
  carsFormBadge:'Demo form — try it fully',
  carsG1:'Your Car — Make, Model & Year', carsG2:'Specs & Condition', carsG3:'Price', carsG4:'Car Photos — up to 8 photos', carsG5:'Car Description',
  f_make:'Make', f_model:'Model', f_year:'Year',
  makePh:'Choose the make first…', modelPhFirst:'Choose the make first…', modelPh:'Choose the model…',
  modelHint0:'Choose the make first and its models will appear here.', modelHintN:'{n} models for {make} — choose your car model; if it is not there, choose "Other" or write it in the description.',
  yearPh:'Choose the year…', summaryLine:'Your listing will appear titled: {title}',
  f_mileage:'Mileage (km)', mileageHint:'Write the number shown on your car odometer exactly as it is.',
  f_area:'Area', areaPh:'Choose the area…', f_color:'Car Colour', colorPh:'Choose the colour…',
  f_gear:'Gearbox', gearPh:'Choose the gearbox…', f_fuel:'Fuel', fuelPh:'Choose the fuel…',
  f_body:'Doors / Body (optional)', bodyPh:'Choose the body…',
  priceFixed:'Fixed price in BHD', priceCall:'On contact', f_price:'Asking Price (BHD)',
  priceHint:'Put your final or negotiable price — and mention in the description if it is negotiable.',
  priceCallNote:'Your listing will show "Price on contact" — and the buyer will ask you about the price through the app chat.',
  photosPick:'Tap to choose photos of your car',
  photosHint:'Front, back, side, interior and odometer — the first photo is the listing main photo.',
  photosNote:'JPG, PNG or WEBP — local preview only in this release; nothing is uploaded anywhere.',
  photosEmpty:'You have not chosen photos yet — try choosing photos from your device and their thumbnails will appear here; you can delete any photo with the × mark.',
  photoCount:'{n} / 8 photos', photoMain:'Main', photoDel:'Delete photo', photosMaxToast:'You reached the maximum: 8 photos only per listing.',
  f_desc:'Description (optional, but it sells faster)', descHint:'Mention: number of owners, maintenance, any accidents, inspection & registration, and the reason for selling.',
  carsWarn:'<b>Before posting:</b> make sure the photos are of your own car, and that the price and mileage are correct. Posting a listing for a car that is not yours, or with misleading details, may get your account suspended — and Borghi admin hides or deletes any violating listing. Ownership transfer is done officially at the General Directorate of Traffic.',
  carsPublishBtn:'Post My Car Listing',
  carsPublishToast:'Posting opens with the accounts launch — your listing{title} is ready in this shape, and at the first launch of accounts and phone verification you will be able to actually post it from here. This release does not save or publish any listing.',
  carsFormNote:'Filling the form and choosing photos work here for trying only — actual posting opens with the accounts launch, and no listing is saved or published from this release.',
  carsBuyerTip:'<b>Buyer tip:</b> before buying any car from an individual, inspect it at a certified inspection centre and inquire about its record and accidents through the official General Directorate of Traffic service in the "Car Showrooms" section — Borghi is only a listings board and does not guarantee the condition or prices of cars listed by individuals.',
  feedTitle:'{sec} Feed',
  feedEmpty:'No posts yet in this section — the latest news and offers from the businesses of this section will appear here, verified ones first',
  feedEmptySoon:'Posting opens when accounts launch',
  insTitle:'Car Insurance', insTileSub:'Car insurance — all companies with their official links',
  insIntro:'A free linking service from Borghi — all car insurance companies in Bahrain with their direct official links. Quoting, buying and renewal are with the insurance company itself, and Borghi does not sell insurance.',
  insHowTitle:'How does the service work?', insBadge:'Free Linking Service',
  insHow1:'Choose the insurer that suits you and tap "Official Website" — you go straight to the car insurance page at the company itself, and continue with it: quote, purchase, renewal and claims, with no middleman.',
  insHow2:'Borghi only connects you — your data, policy and payment are all directly with the insurance company, and Borghi does not see or store them.',
  insG_buy:'Buy & Renew Online', insG_buyD:'Complete everything at the company itself: quote, purchase and renewal online.',
  insG_online:'Quote & Info — with Online Services', insG_onlineD:'The official car insurance page, with some purchase or renewal services available online as noted on each card.',
  insG_info:'Information Pages — Contact the Company', insG_infoD:'Learn about the coverages from the official page; purchase is by contacting the company directly.',
  insG_site:'Official Website Only', insG_siteD:'These two companies are registered for car insurance in Bahrain, but have no dedicated car page yet — the button opens the official website only.',
  insTypeTakaful:'Takaful', insTypeConv:'Conventional', insSiteOnly:'Official Website Only', insOfficialSite:'Official Website',
  insBuyNew:'Buy a New Policy', insRenew:'Renew Insurance', insRenewAppUIC:'Renewal via the UIC app', insNoRenew:'No online renewal — contact the company',
  insAboutList:'<b>About the list:</b> it includes all car insurance companies operating in Bahrain per the Central Bank of Bahrain register and the Bahrain Insurance Association list — 13 companies with official links verified on 26 December 2026. Two of them (Medgulf Takaful and Orient) do not yet have a dedicated Bahraini car insurance page, so their button opens the company\'s official website only, as noted on their cards.',
  dlTitle:'Car Dealerships',
  dlIntro:'The complete directory of official car dealerships in Bahrain — every dealership with its brands, area and official website. Pick the brand you are looking for and tap "Official Website" to go straight to the dealership\'s own site.',
  dlSearchPh:'Search for a brand (Toyota, Nissan…) or a dealership name…',
  dlCount:'{n} dealerships',
  dlNoResults:'No dealerships match your search right now — try another brand or dealership name.',
  dlNote:'<b>About this directory:</b> a free linking service from Borghi — buying, spare parts, servicing and every dealing happen directly between you and the dealership via its official website; Borghi does not sell the dealerships\' cars or parts and is not a party to your dealings with them. Names and links are as published by the dealerships themselves (verified on 26 December 2026).',
  dlNoteLincoln:'Lincoln is presented through Ford Bahrain\'s own website — it has no separate Bahrain website.',
  dlNoteGeely:'Aloula Motors is the Geely & Riddara showroom of record, and First Motors (of the same Alzayani group) also lists Geely & Riddara among the group\'s brands.',
  dlNoDealer:'Brands with no official dealer in Bahrain at present — private imports only: Tesla, NIO, Lucid, Daihatsu.',
  capBKIC:'Buy & renew online — instant quote and fast renewal from the company page',
  capSolidarity:'Buy & renew online — a new policy or renewal from the company website and app',
  capGIGGulf:'Buy & renew online — instant quote, payment and renewal from the company website',
  capSNIC:'Buy & renew online — issue a new policy or renew from the company website',
  capUIC:'Buy online — the company website itself is the car insurance purchase portal',
  capLIVA:'Request a quote online from the company page within minutes',
  capTakafulIntl:'Coverage information page — buying and renewal are online via the company website and app, as announced by the company',
  capNewIndia:'Policy information page — buying and renewal online are advertised on the company website homepage',
  capDamana:'Coverage information page — the company has a separate buy & renew portal per its Bahrain announcement',
  capArabia:'Information page — quotes are via the contact form or phone at the company directly',
  capGulfUnion:'Detailed information page about coverage packages — contact and purchase are at the company directly',
  capMedgulf:'Official website only — no dedicated car insurance page yet',
  capOrient:'Official website only — the company group website, and no dedicated Bahraini car insurance page yet',
  verified:'✓ Verified', openNow:'Open Now',
  feedSub:'Everything for your car in Bahrain, in one platform',
  feedBody:'Not just booking.. see the car, the part and the garage before you move. Garages, scrap yards, parts, showrooms, tow trucks and other services — all in one place.',
  newArrivals:'Newly arrived', garageWord:'Garage',
  acBody:'Computer check & programming for American, German and Japanese cars: ECU, SRS, TPMS and key programming.',
  garagePage:'Garage page', whatsapp:'WhatsApp',
  waGreetingAC:'Hello, I need a car computer check/programming',
  sectionsTitle:'Sections',
  activeNowPart:'{n} active now • ', registeredOnPlatform:'{n} registered on the platform', registeredShort:'{n} registered',
  feedNote:'Visible businesses are businesses registered with the platform whose owners accepted the terms (no badge), or that completed verification with us (✓ Verified) — so some sections may have no visible businesses yet; they will appear as businesses join (registration currently runs through the platform team). Listing is free.',
  emptySec:'No visible businesses in this section yet.<br>Our initial registry holds {total} businesses from public listings — their owners are not registered with us yet and their pages are not shown; a page appears when its owner registers and accepts the terms (no badge — registration currently runs through the platform team; self-registration opens with the accounts phase) or completes verification with us (✓ Verified). Listing is free.',
  emptyCat:'No visible businesses in "{cat}" yet — our initial registry holds {n} businesses from public listings whose owners are not registered with us yet; a page appears when its owner registers (no badge — currently via the platform team) or completes verification with us (✓ Verified). Listing is free.',
  carsArrived:'Cars arrived at scrap yards',
  noCars:'No arrived cars are currently published by an active scrap yard.',
  broadcastBtn:'Broadcast a part request',
  spacesIntro:'Choose a business type — each space shows the location of the business and its services in detail by category.',
  p_section:'Section', p_area:'Area', p_address:'Address', p_specialties:'Specialties',
  p_carMakes:'Car types', p_category:'Category', p_services:'Services', p_brands:'Brands',
  p_sells:'Sells', p_truck:'Tow truck type', p_24h:'Open 24 hours', p_hours:'Working hours', p_phone:'Phone',
  yes:'Yes', closedPrefix:'Closed: ',
  servicesTitle:'Services', productsTitle:'Parts & Products', priceLine:'Price: {p} BHD',
  profileNote:'Payment is direct with the business itself (BenefitPay / transfer / cash / POS) — the platform never collects card data.',
  badgeLinkQ:'What does the "Verified" badge mean?',
  call:'Call', sendRequest:'Send request / booking',
  resultsFor:'Results for "{q}"', matchingParts:'Matching parts', srchSections:'Sections & directories', srchBiz:'Businesses', srchInsurers:'Insurance companies', atWord:'At:',
  noResults:'No officially published results match your search right now.<br>Try "Broadcast a part request" — in this release your request is saved on your device; actual broadcasting to scrap yards and their replies will work when the platform server launches.',
  myTitle:'My requests',
  myNote:'In this first release, requests are saved only on your device and reach the business only via WhatsApp. Requests and in-app chat will work fully when the platform server launches.',
  myEmpty:'No saved requests yet.',
  kindRequest:'Request / Booking', kindBroadcast:'Part request broadcast',
  payTitle:'Payment',
  payBody:'Payment in Borghi is direct between you and the business itself, with no payment-gateway fees on the platform for now:',
  payBenefit:'BenefitPay', payTransfer:'Bank transfer', payTransferVal:"Per the business's details",
  payCash:'Cash', payCashVal:'On delivery', payPOS:'POS', payPOSVal:'Card machine at the business',
  payNote:'In-app payment is not available: Borghi has no built-in payment gateway, and payment is always made directly between you and the business itself using the methods above. The platform never collects or stores card data.',
  about1:'<b>Borghi | برغي</b> — a Bahraini platform bringing together everything your car needs: garages and workshops, scrap yards, new and used auto parts, car showrooms, tow trucks, and other services for cars of every kind.',
  about2:'Our slogan: "Not just booking.. see the car, the part and the garage before you move."',
  about3:'Listing on Borghi is free and needs no signature: a business owner registers, adds his details and photos, and appears without a badge (in-app self-registration opens with the accounts phase; registration currently runs through the platform team); the "✓ Verified" badge is granted only after we visit him at his premises, agree with him, and sign the verification terms.',
  contact:'Contact', aboutBtn:'How do we verify businesses?',
  vTitle:'How do we verify?',
  vIntro1:'<b>Borghi\'s model — two tiers:</b> listing on Borghi is <b>free and needs no signature</b>: a business owner registers, adds his details and photos, and receives customer requests — appearing <b>without a badge</b> (in-app self-registration opens with the accounts phase; registration currently runs through the platform team). The "✓ Verified" badge is granted only after <b>we visit the business at its premises ourselves, agree with it on everything, and sign the verification terms with it</b>.',
  vIntro2:'Borghi is completely free for now — no registration or subscription fees for businesses or customers, and payment is always direct between the customer and the business itself.',
  vTiersTitle:'The two tiers in short',
  vTier1:'<b>1 — Registered business (no badge):</b> registered and accepted the terms and privacy policy — including that <b>his phone number is shown publicly to everyone</b> — and added his own details, photos and services. He alone is responsible for the accuracy of what he publishes, and the platform has not yet reviewed him in the field.',
  vTier2:'<b>2 — Verified business "✓":</b> verification starts from the business itself: it requests verification and sends us its location and business name (through the platform team for now, and from inside the app when the accounts phase launches); we then visit it in person at its premises, match its details against reality, agree with it on everything — including the platform\'s percentage on work that comes through it — and sign the verification terms with it. Then <b>we activate the badge from our side</b> so it appears next to its name — activation is in the platform\'s hands only, and the business owner never activates anything himself.',
  vWhyTitle:'Why verify your business?',
  vWhyIntro:'Verification does not change your basics: your business appears with its full page and receives requests whether you verify or not (in-app chat opens with the accounts phase). Verification <b>adds on top of the basics</b> privileges that only verified businesses get — and this applies to every selling business in any section: garage, scrap yard, parts shop, showroom, tow truck, or any business space:',
  rowBadgeK:'Badge', rowBadgeV:'Verified: "✓ Verified" next to your name everywhere • Unverified: no badge',
  rowVisK:'Visibility', rowVisV:'Verified: priority in section lists and search + featured slots for verified businesses in the feed • Unverified: full basic visibility in standard order',
  rowChatK:'Contact', rowChatV:'Verified: a direct WhatsApp link shown on your profile (an extra private channel) + a private in-app chat when the accounts phase launches • Unverified: in-app chat when it launches',
  rowCouponsK:'Coupons & offers', rowCouponsV:'Verified: issue them from your dashboard to your customers • Unverified: not available',
  rowSupportK:'Alerts & support', rowSupportV:'Verified: instant alert for every request + priority support • Unverified: standard alerts and support',
  vWhyNote:'The badge works from the current build, and the rest of the privileges open progressively with the launch of Borghi accounts and its server — visibility priority activates as more businesses are published. And the absence of the badge never takes away any basic right: visibility, requests and in-app chat are the right of every registered business. This division concerns selling businesses only — the customer is a browser and service requester, outside the two tiers altogether.',
  vJourneyTitle:'The verification request journey — step by step',
  vJ1:'<b>1 — The request:</b> the registered business owner requests verification through the platform team (and from inside the app when the accounts phase launches).',
  vJ2:'<b>2 — Sending:</b> he sends us his location and business name directly — his request reaches us and is recorded.',
  vJ3:'<b>3 — The visit:</b> we visit him in person at his premises and make sure his details and photos match reality.',
  vJ4:'<b>4 — Agreement & signature:</b> we agree with him on everything — including the platform\'s percentage — and sign the verification terms.',
  vJ5:'<b>5 — Activation from our side:</b> we activate the "✓ Verified" badge for him from our side, so he appears verified to everyone — and activating or suspending the badge stays in the platform\'s hands alone.',
  vBadgeTitle:'What does the "Verified" badge mean?',
  vBadge1:'It means the platform visited this business itself, agreed with it and signed with it, and that its page details were reviewed by us at verification time.',
  vBadge2:'Honestly: the badge proves the visit and the signed agreement; it is not a rating of work quality nor a guarantee of it — quality ratings will come later from actual completed requests through the platform only, and no rating will ever be published except from a request that actually happened. And the absence of the badge does not mean a business is bad; it only means it is self-registered and has not completed verification or not requested it.',
  vBadgeNote:'If a business claims it is "verified by Borghi" and you do not see the badge next to its name inside the app, it is not verified — the badge only ever appears from the platform itself.',
  vNumbers:'<b>Today\'s numbers, honestly:</b> our initial platform registry holds {total} businesses we collected from public listings — their owners <b>are not registered sellers with us</b> and their pages are not shown; a business appears only if its owner registers himself and accepts the terms (appears without a badge), or completes verification with us (appears with the badge). Currently published: {pub}.',
  vJoin:'<b>Business owner and want to join?</b> Joining is free: self-registration inside the app opens with the launch of Borghi accounts, and the verification request is made from inside the app after you register. From now, to request verification or ask a question, send us your business name and location at the email below — we will visit you and agree, and after signing we activate the badge for you from our side:',
  f_reqTitle:'Request / Booking — {name}', f_name:'Name', f_phone:'Phone number',
  f_car:'Your car (make, model, year)', f_need:'What do you need?',
  f_reqNote:'The request will be saved on your device and the WhatsApp of the business will open to send it directly — full in-app chat comes with the platform server launch.',
  f_sendReq:'Save & send via WhatsApp', cancel:'Cancel',
  f_bTitle:'Broadcast a part request', f_part:'Part name', f_notes:'Notes',
  f_bNote:'In this release the broadcast is saved on your device. Actual broadcasting to all active scrap yards and their replies will work when the platform server launches.',
  f_sendB:'Save broadcast',
  f_privLine:'By submitting this form you agree to your data being handled as described in the',
  reqDetails:'Request from {name} ({phone}) — Car: {car} — Need: {need}',
  bDetails:'Part: {part} — Car: {car} — {name} ({phone}) {notes}',
  waGreet:'Hello {name}, {details}',
  toastSaved:'Your request was saved on your device', partRequestDefault:'Part request', customerWord:'a customer',
},
hi: {
  docTitle:'Borghi | برغي',
  brandTag:'आपकी कार को जो कुछ चाहिए.. सब यहीं है',
  drawerTag:'बहरीन का कार प्लेटफ़ॉर्म',
  drawerFoot:'भुगतान सीधे हर व्यवसाय को: BenefitPay / बैंक ट्रांसफर / नकद / POS',
  menu:'मेनू', search:'खोजें', language:'भाषा',
  searchPh:'पार्ट, गैराज, सेवा खोजें…',
  nav_feed:'फ़ीड', pressBackExit:'बाहर निकलना है? फिर से बैक दबाएँ', nav_garages:'गैराज', nav_scrap:'स्क्रैप', nav_more:'और',
  langMore:'और',
  installTitle:'Borghi ऐप को अपनी स्क्रीन पर लगाएँ',
  installText:'Borghi को किसी भी ऐप की तरह खोलें — न स्टोर, न डाउनलोड',
  installBtn:'Borghi इंस्टॉल करें',
  installIosText:'Borghi लगाने के लिए: ब्राउज़र में «शेयर» बटन दबाएँ, फिर «होम स्क्रीन पर जोड़ें» चुनें।',
  installClose:'बंद करें',
  notifyTitle:'Borghi ऐप जल्द ही स्टोर पर आ रहा है',
  notifyText:'अपना फ़ोन नंबर या ईमेल छोड़ें — जैसे ही ऐप App Store और Google Play पर आएगा, हम आपको बता देंगे।',
  notifyBtn:'लॉन्च पर बताएँ',
  d_search:'एकीकृत पार्ट खोज',
  d_broadcast:'स्क्रैप यार्ड्स को पार्ट अनुरोध भेजें',
  d_my:'इस डिवाइस पर मेरे अनुरोध',
  d_pay:'भुगतान', d_about:'Borghi के बारे में', d_verify:'हम सत्यापन कैसे करते हैं?',
  d_privacy:'गोपनीयता नीति', d_terms:'उपयोग की शर्तें', privTitle:'गोपनीयता नीति', termsTitle:'उपयोग की शर्तें',
  vStageNote:'लॉन्च चरण नोट: ऐप में स्वयं-पंजीकरण, ऐप से सत्यापन अनुरोध, इन-ऐप चैट और सत्यापित व्यवसायों के कूपन — ये सभी आगामी खाता चरण के साथ खुलेंगे। फ़िलहाल जुड़ना और सत्यापन अनुरोध प्लेटफ़ॉर्म टीम के माध्यम से होते हैं।',
  privBody:'अंतिम अद्यतन: 2026-12-20<br><br><b>1) कोई खाता नहीं, कोई पंजीकरण नहीं:</b> ऐप खाता या पासवर्ड बनाए बिना पूरी तरह काम करता है, और हम कोई पंजीकरण डेटा एकत्र नहीं करते।<br><br><b>2) आपके अनुरोध आपके डिवाइस पर ही रहते हैं:</b> अनुरोध/बुकिंग फ़ॉर्म और "पार्ट अनुरोध भेजें" फ़ॉर्म में आप जो लिखते हैं (नाम, फ़ोन नंबर, आपकी कार और आपकी ज़रूरत) वह सिर्फ़ आपके डिवाइस पर ऐप के अंदर "मेरे अनुरोध" में सहेजा जाता है — इस संस्करण में इसे प्राप्त या संग्रहीत करने वाला कोई प्लेटफ़ॉर्म सर्वर नहीं है।<br><br><b>3) WhatsApp से भेजना आपके हाथ में है:</b> WhatsApp बटन दबाने पर WhatsApp आपका अनुरोध तैयार करके खुलता है और आप ही उसे अपने चुने व्यवसाय को भेजते हैं; WhatsApp में जाने के बाद WhatsApp/Meta की गोपनीयता नीति लागू होती है। कॉल बटन सीधे आपका फ़ोन ऐप खोलते हैं — कोई संचार Borghi से होकर नहीं गुज़रता।<br><br><b>4) व्यावसायिक डेटा:</b> हम सार्वजनिक रूप से सूचीबद्ध व्यावसायिक जानकारी दिखाते हैं (व्यापार नाम, व्यवसाय का प्रकार, सेवाएँ, व्यवसाय द्वारा दी गई कीमतें, क्षेत्र और विज्ञापित व्यावसायिक संपर्क नंबर)। पंजीकृत व्यवसाय शर्तों के तहत स्वीकार करते हैं कि उनका नंबर सार्वजनिक रूप से दिखेगा, और कोई भी व्यवसाय हमसे संपर्क करके अपने डेटा में संशोधन या उसे हटाने का अनुरोध कर सकता है।<br><br><b>5) भुगतान:</b> भुगतान ऐप के बाहर सीधे आपके और व्यवसाय के बीच होता है (BenefitPay / बैंक ट्रांसफ़र / नकद / POS) — हम कभी कोई कार्ड या इलेक्ट्रॉनिक भुगतान डेटा एकत्र, संसाधित या संग्रहीत नहीं करते।<br><br><b>6) हम क्या नहीं करते:</b> कोई विज्ञापन नहीं, कोई विज्ञापन ट्रैकिंग नहीं, डेटा की कोई बिक्री नहीं, मार्केटिंग के लिए कोई साझाकरण नहीं। हम आपके संपर्कों, फ़ोटो या स्थान तक पहुँच की अनुमति नहीं माँगते — ऐप की एकमात्र अनुमति इंटरनेट है, जो आपके द्वारा चुने गए बाहरी लिंक खोलने के लिए उपयोग होती है।<br><br><b>7) प्रतिधारण और हटाना:</b> ऐप में सहेजा गया डेटा सिर्फ़ आपके डिवाइस पर होता है; ऐप का डेटा साफ़ करके या ऐप हटाकर इसे स्थायी रूप से हटा दें। WhatsApp से आपने जो खुद भेजा वह WhatsApp और प्राप्तकर्ता व्यवसाय के अधीन है, और वहाँ आपकी चैट से हटता है।<br><br><b>8) बच्चे:</b> Borghi वयस्कों के लिए है (कार सेवाएँ और व्यवसाय) और बच्चों के लिए निर्देशित नहीं है; हम जानबूझकर बच्चों का डेटा एकत्र नहीं करते।<br><br><b>9) हमसे संपर्क करें:</b> ईमेल borghi.bh@outlook.com — WhatsApp +973 3645 5224।<br><br><b>10) परिवर्तन:</b> कोई महत्वपूर्ण परिवर्तन होने पर हम इस नीति और इसकी तारीख़ को ऐप के अंदर अद्यतन करेंगे।',
  termsBody:'<b>1) प्लेटफ़ॉर्म की प्रकृति:</b> Borghi बहरीन में कार-सेवा व्यवसायों को एकत्र करने वाला एक डायरेक्टरी और मध्यस्थ प्लेटफ़ॉर्म है। प्लेटफ़ॉर्म आपके और किसी व्यवसाय के बीच किसी समझौते, सेवा या भुगतान का पक्ष नहीं है और उनकी गारंटी नहीं देता।<br><br><b>2) सामग्री और ज़िम्मेदारी:</b> प्रत्येक व्यवसाय अपनी जानकारी, सेवाओं, कीमतों, फ़ोटो और उपलब्धता की सटीकता के लिए स्वयं ज़िम्मेदार है, जो उसके द्वारा दी गई हैं और उसकी ओर से बदल सकती हैं।<br><br><b>3) "✓ सत्यापित" बैज:</b> इसका मतलब सिर्फ़ यह है कि बैज सक्रिय करते समय हमने व्यवसाय के परिसर में जाकर उससे मुलाकात की, सहमति बनाई और सत्यापन शर्तों पर हस्ताक्षर किए ("हम सत्यापन कैसे करते हैं?" पेज देखें) — यह किसी सेवा की गुणवत्ता की गारंटी नहीं है।<br><br><b>4) संपर्क और भुगतान:</b> संपर्क WhatsApp या कॉल से सीधे आपके और व्यवसाय के बीच होता है, और भुगतान उसके दिखाए तरीकों से सीधे उसे होता है; प्लेटफ़ॉर्म कोई पैसा या कार्ड डेटा प्राप्त नहीं करता।<br><br><b>5) दिखाए गए नंबर:</b> व्यवसायों के दिखाए गए नंबर विज्ञापित व्यावसायिक संपर्क नंबर हैं, जो पंजीकरण या सत्यापन शर्तों के तहत उनके मालिकों की सहमति से दिखाए जाते हैं।<br><br><b>6) स्वीकार्य उपयोग:</b> प्लेटफ़ॉर्म का दुरुपयोग, किसी व्यवसाय का प्रतिरूपण या नकली अनुरोध भेजना वर्जित है; सिद्ध उल्लंघन या वैध शिकायत पर प्लेटफ़ॉर्म कोई भी पेज निलंबित या हटा सकता है।<br><br><b>7) आपत्ति और हटाना:</b> कोई व्यवसाय या अधिकार-धारक जिसे गलत डेटा या अपने अधिकारों का उल्लंघन दिखे, वह borghi.bh@outlook.com पर संपर्क करके उसकी समीक्षा, संशोधन या हटाने का अनुरोध कर सकता है।<br><br><b>8) लॉन्च चरण:</b> यह संस्करण बिना खातों के काम करता है; स्वयं-पंजीकरण, इन-ऐप चैट और खाते आगामी खाता चरण के साथ लॉन्च होंगे, और तब उनकी अद्यतन शर्तें लागू होंगी।<br><br><b>9) लागू कानून:</b> प्लेटफ़ॉर्म का उपयोग बहरीन राज्य के कानूनों के अधीन है।',
  sec_garages:'गैराज और वर्कशॉप', sec_scrap:'स्क्रैप यार्ड', sec_showrooms:'कार शोरूम',
  sec_tow:'टो ट्रक और कार परिवहन', sec_spaces:'अन्य सेवाएँ',
  sec_plates:'बिक्री के लिए प्लेटें', sec_insurance:'बीमा',
  sec_dealers:'कार डीलरशिप',
  govBadge:'आधिकारिक सरकारी सेवा', govTitle:'वाहन रिकॉर्ड और दुर्घटना पूछताछ',
  govDesc:'यातायात महानिदेशालय की आधिकारिक सेवा — कोई भी पुरानी कार खरीदने से पहले उसका रिकॉर्ड और दुर्घटनाएँ जांचें।',
  govBtn:'सरकारी सेवा खोलें',
  govNote:'आपको चाहिए: पंजीकरण प्रकार + प्लेट नंबर + चेसिस नंबर (VIN) — पूछताछ पूरी तरह सरकारी वेबसाइट पर होती है; Borghi आपका डेटा न देखता है, न संग्रहीत करता है।',
  platesTitle:'बिक्री के लिए कार प्लेटें', platesTileSub:'सदस्यों द्वारा सूचीबद्ध कार प्लेटें',
  platesIntro:'सदस्यों द्वारा खुद बिक्री के लिए सूचीबद्ध कार प्लेटें — नंबर देखें और प्लेट मालिक से सीधे संपर्क करें। हर लिस्टिंग में प्लेट का प्रकार बताया जाता है — बहरीन में कानूनी रूप से स्वामित्व और पुनर्बिक्री योग्य श्रेणियों से: निजी, निजी परिवहन, निजी संयुक्त परिवहन और मोटरसाइकिल — ताकि आप शुरू से जान सकें कि नंबर किस वाहन के लिए उपयुक्त है।',
  platesWhoTitle:'प्लेट कौन बेचने के लिए डाल सकता है?', platesBadge:'पंजीकृत सदस्यों के लिए',
  platesWho1:'पोस्ट करना फ़ोन नंबर से पंजीकृत और सत्यापित सदस्यों के लिए है — कोई भी सदस्य यहाँ कार प्लेट बिक्री के लिए डाल सकता है।',
  platesWho2:'आपको व्यवसाय या सत्यापित बैज की ज़रूरत नहीं — सत्यापित फ़ोन नंबर वाला सामान्य खाता ही काफी है, और आप अपने खाते से खुद अपनी प्लेट डालते हैं।',
  platesStep1:'अपने फ़ोन नंबर से खाता पंजीकृत करें और सत्यापन कोड से नंबर की पुष्टि करें।',
  platesStep2:'अपनी लिस्टिंग डालें: प्लेट नंबर, नीचे के विकल्पों से उसका प्रकार (निजी, निजी परिवहन, निजी संयुक्त परिवहन, मोटरसाइकिल), मांगी गई कीमत, और चाहें तो प्लेट की फ़ोटो।',
  platesStep3:'खरीदार आपसे सीधे Borghi के अंदर या WhatsApp पर संपर्क करता है — कोई बिचौलिया नहीं, कोई पोस्टिंग शुल्क नहीं।',
  platesPostBtn:'+ बिक्री के लिए कार प्लेट डालें',
  platesSoonToast:'प्लेटें डालना खाता चरण के लॉन्च के साथ खुलेगा — खाते उपलब्ध होते ही अपने फ़ोन नंबर से पंजीकरण करें और यहीं से अपनी प्लेट डालें।',
  platesEmptyTitle:'जल्द आ रहा है खाता लॉन्च के साथ — अभी कोई लिस्टिंग नहीं',
  platesEmptyBody:'यह अनुभाग पोस्टिंग के लिए तैयार है; जैसे ही खाता और फ़ोन-सत्यापन चरण लॉन्च होगा, कोई भी सदस्य यहाँ अपनी प्लेट डाल सकेगा और सदस्यों की असली लिस्टिंग इस जगह दिखाई देंगी।',
  platesField1:'प्लेट नंबर', platesField2:'प्लेट का प्रकार', platesField3:'मांगी गई कीमत', platesField4:'विक्रेता से संपर्क करें',
  platesFieldsNote:'पोस्टिंग शुरू होने पर हर लिस्टिंग का विवरण यही होगा — यहाँ कोई नकली लिस्टिंग नहीं दिखाई जाती।',
  platesNote:'<b>नोट:</b> Borghi सिर्फ़ एक लिस्टिंग बोर्ड है — प्लेट स्वामित्व का हस्तांतरण आधिकारिक रूप से यातायात महानिदेशालय में होता है। कोई भी राशि देने से पहले आधिकारिक हस्तांतरण पूरा होना सुनिश्चित करें; Borghi बिक्री में शामिल नहीं होता और सदस्यों की कीमतों की गारंटी नहीं देता।',
  platesTypesTitle:'प्लेट का प्रकार — आपकी प्लेट किस प्रकार की है?', platesTypesBadge:'पोस्ट करते समय एक चुनें',
  platesTypesIntro:'जब आप बिक्री के लिए प्लेट डालते हैं तो उसका प्रकार इन्हीं चार विकल्पों में से चुनते हैं — ये वे श्रेणियाँ हैं जिनका स्वामित्व और पुनर्बिक्री वास्तव में यातायात कानून के कार्यकारी विनियमन और स्वामित्व-पुनर्बिक्री निर्णय के तहत संभव है। हर प्रकार के पास उसकी आधिकारिक प्लेट डिज़ाइन और सही रंगों वाली आइकन है। प्रकार बिल्कुल वैसा चुनें जैसा आपके वाहन स्वामित्व में लिखा है, क्योंकि यही तय करता है कि नंबर किस वाहन पर लगेगा और कौन उसे खोजेगा।',
  ptype_private:'निजी', ptype_transport:'निजी परिवहन', ptype_joint:'निजी संयुक्त परिवहन', ptype_bike:'मोटरसाइकिलें',
  ptype_privateD:'निजी कारों के लिए — नीले अंकों और बहरीन ध्वज वाली सफ़ेद प्लेट; बहरीन में बिक्री के लिए सबसे अधिक सूचीबद्ध और कारोबार की जाने वाली प्लेटें।',
  ptype_transportD:'पिकअप, ट्रकों और निजी माल परिवहन के लिए — इसकी प्लेट में नारंगी पट्टी और काले अंक होते हैं, और बाज़ार में इसे "पिकअप / निजी परिवहन" नाम से पेश किया जाता है।',
  ptype_jointD:'यातायात में इस वर्गीकरण के तहत पंजीकृत निजी संयुक्त-परिवहन वाहनों के लिए — निजी परिवहन परिवार जैसा ही डिज़ाइन: नारंगी पट्टी और काले अंक।',
  ptype_bikeD:'मोटरसाइकिल नंबर — इसकी प्लेट में नीले अंक और मोटरसाइकिल चिह्न होता है, और बिक्री व हस्तांतरण उन्हीं यातायात प्रक्रियाओं से होता है।',
  platesTypeSelected:'वर्तमान में चुना गया प्रकार: {type} — ऊपर किसी भी प्रकार पर टैप करके देखें कि आपकी पसंद आपकी लिस्टिंग पर कैसे दिखती है।',
  platesTypesNote:'सार्वजनिक परिवहन नंबर (टैक्सी और बसें) प्लेट बिक्री के कानूनी दायरे से बाहर हैं, और क्लासिक प्लेट दूसरी कार में हस्तांतरित नहीं होती — इसलिए वे यहाँ सूचीबद्ध नहीं हैं। सरकारी, राजनयिक, पुलिस और रॉयल कोर्ट नंबर आधिकारिक नंबर हैं जो यहाँ कभी बेचे या सूचीबद्ध नहीं किए जाते।',
  sec_carsale:'बिक्री के लिए कारें',
  carsTitle:'बिक्री के लिए कारें — व्यक्तियों से', carsTileSub:'व्यक्तियों से — अपनी कार मुफ़्त में डालें',
  carsIntro:'Borghi के अंदर व्यक्तियों का बाज़ार: अपनी कार बेचने वाला कोई भी व्यक्ति उसे यहाँ उसकी फ़ोटो, कीमत और विशेषताओं के साथ डाल सकता है, और खरीदार उससे सीधे संपर्क करता है — कोई शोरूम नहीं, कोई बिचौलिया नहीं, कोई पोस्टिंग शुल्क नहीं।',
  carsWhoTitle:'कार कौन डाल सकता है?', carsBadge:'पंजीकृत सदस्यों के लिए — मुफ़्त',
  carsWho1:'फ़ोन नंबर से पंजीकृत और सत्यापित कोई भी उपयोगकर्ता यहाँ अपनी कार बिक्री के लिए मुफ़्त में डाल सकता है — आपको शोरूम या व्यवसाय होने की ज़रूरत नहीं।',
  carsWho2:'खरीदार और विक्रेता के बीच संपर्क ऐप के अंदर Borghi चैट से होता है। Borghi प्रशासन किसी भी उल्लंघनकारी, भ्रामक या दोहराई गई लिस्टिंग को कभी भी छिपा या हटा सकता है।',
  carsStep1:'अपने फ़ोन नंबर से खाता पंजीकृत करें और सत्यापन कोड से नंबर की पुष्टि करें।',
  carsStep2:'नीचे "अपनी कार डालें" फ़ॉर्म भरें: पहले मेक चुनें, फिर मॉडल, फिर वर्ष — और माइलेज, कीमत और फ़ोटो जोड़ें।',
  carsStep3:'आपकी लिस्टिंग यहाँ दिखाई देती है, और खरीदार ऐप चैट से आपको संदेश भेजता है — और आप अपने खाते से कभी भी अपनी लिस्टिंग संपादित या हटा सकते हैं।',
  carsPostBtn:'+ बिक्री के लिए अपनी कार डालें',
  carsListTitle:'अभी सूचीबद्ध कारें',
  carsEmptyTitle:'अभी कोई लिस्टिंग नहीं — खाता लॉन्च के साथ जल्द आ रहा है',
  carsEmptyBody:'यह अनुभाग तैयार है; जैसे ही खाता और फ़ोन-सत्यापन चरण लॉन्च होगा, कोई भी सदस्य यहाँ अपनी कार डाल सकेगा और व्यक्तियों की असली लिस्टिंग इस जगह दिखाई देंगी — फ़ोटो, कीमत, माइलेज और क्षेत्र के साथ।',
  carsField1:'कार की फ़ोटो', carsField2:'मेक, मॉडल और वर्ष', carsField3:'माइलेज', carsField4:'कीमत', carsField5:'क्षेत्र', carsField6:'विक्रेता से चैट',
  carsFormTitle:'बिक्री के लिए अपनी कार डालें',
  carsFormSub:'क्रम से चुनें: पहले मेक, फिर उसके मॉडल दिखाई देंगे, फिर वर्ष। * वाले सभी फ़ील्ड पूरे ऐप में अनिवार्य हैं।',
  carsFormBadge:'डेमो फ़ॉर्म — पूरा आज़माएँ',
  carsG1:'आपकी कार — मेक, मॉडल और वर्ष', carsG2:'विशेषताएँ और स्थिति', carsG3:'कीमत', carsG4:'कार की फ़ोटो — अधिकतम 8 फ़ोटो', carsG5:'कार का विवरण',
  f_make:'मेक', f_model:'मॉडल', f_year:'निर्माण वर्ष',
  makePh:'पहले मेक चुनें…', modelPhFirst:'पहले मेक चुनें…', modelPh:'मॉडल चुनें…',
  modelHint0:'पहले मेक चुनें और उसके मॉडल यहाँ दिखाई देंगे।', modelHintN:'{make} के {n} मॉडल — अपनी कार का मॉडल चुनें; अगर वह न हो तो "अन्य" चुनें या विवरण में लिखें।',
  yearPh:'वर्ष चुनें…', summaryLine:'आपकी लिस्टिंग इस शीर्षक से दिखेगी: {title}',
  f_mileage:'माइलेज (किमी)', mileageHint:'अपनी कार के ओडोमीटर पर दिखा नंबर बिल्कुल वैसा ही लिखें।',
  f_area:'क्षेत्र', areaPh:'क्षेत्र चुनें…', f_color:'कार का रंग', colorPh:'रंग चुनें…',
  f_gear:'गियरबॉक्स', gearPh:'गियरबॉक्स चुनें…', f_fuel:'ईंधन', fuelPh:'ईंधन चुनें…',
  f_body:'दरवाज़े / बॉडी (वैकल्पिक)', bodyPh:'बॉडी चुनें…',
  priceFixed:'दीनार में निश्चित कीमत', priceCall:'संपर्क पर', f_price:'मांगी गई कीमत (BHD)',
  priceHint:'अपनी अंतिम या समझौता योग्य कीमत डालें — और विवरण में बताएँ कि क्या वह समझौता योग्य है।',
  priceCallNote:'आपकी लिस्टिंग में "कीमत संपर्क पर" दिखेगा — और खरीदार ऐप चैट से आपसे कीमत पूछेगा।',
  photosPick:'अपनी कार की फ़ोटो चुनने के लिए टैप करें',
  photosHint:'आगे, पीछे, किनारे, अंदर और ओडोमीटर से — पहली फ़ोटो लिस्टिंग की मुख्य फ़ोटो होती है।',
  photosNote:'JPG, PNG या WEBP — इस संस्करण में सिर्फ़ स्थानीय पूर्वावलोकन; कुछ भी कहीं अपलोड नहीं होता।',
  photosEmpty:'आपने अभी फ़ोटो नहीं चुनी — अपने डिवाइस से फ़ोटो चुनकर देखें, उनकी थंबनेल यहाँ दिखेंगी, और × निशान से कोई भी फ़ोटो हटा सकते हैं।',
  photoCount:'{n} / 8 फ़ोटो', photoMain:'मुख्य', photoDel:'फ़ोटो हटाएँ', photosMaxToast:'आप अधिकतम तक पहुँच गए: प्रति लिस्टिंग सिर्फ़ 8 फ़ोटो।',
  f_desc:'विवरण (वैकल्पिक, लेकिन इससे जल्दी बिकती है)', descHint:'बताएँ: मालिकों की संख्या, रखरखाव, कोई दुर्घटना हो तो, निरीक्षण और पंजीकरण, और बेचने का कारण।',
  carsWarn:'<b>पोस्ट करने से पहले:</b> सुनिश्चित करें कि फ़ोटो आपकी अपनी कार की हैं, और कीमत व माइलेज सही हैं। ऐसी कार की लिस्टिंग डालना जो आपकी नहीं है, या भ्रामक विवरण के साथ, आपके खाते को निलंबित कर सकता है — और Borghi प्रशासन किसी भी उल्लंघनकारी लिस्टिंग को छिपाता या हटाता है। स्वामित्व हस्तांतरण आधिकारिक रूप से यातायात महानिदेशालय में होता है।',
  carsPublishBtn:'मेरी कार लिस्टिंग पोस्ट करें',
  carsPublishToast:'पोस्टिंग खाता लॉन्च के साथ खुलेगी — आपकी लिस्टिंग{title} इस रूप में तैयार है, और खातों व फ़ोन सत्यापन के पहले लॉन्च पर आप इसे यहीं से वास्तव में पोस्ट कर सकेंगे। यह संस्करण कोई लिस्टिंग सहेजता या प्रकाशित नहीं करता।',
  carsFormNote:'फ़ॉर्म भरना और फ़ोटो चुनना यहाँ सिर्फ़ आज़माने के लिए काम करता है — वास्तविक पोस्टिंग खाता लॉन्च के साथ खुलेगी, और इस संस्करण से कोई लिस्टिंग सहेजी या प्रकाशित नहीं होती।',
  carsBuyerTip:'<b>खरीदार के लिए सुझाव:</b> किसी व्यक्ति से कोई कार खरीदने से पहले, उसे किसी प्रमाणित निरीक्षण केंद्र पर जांचें और "कार शोरूम" अनुभाग में मौजूद आधिकारिक यातायात महानिदेशालय सेवा से उसका रिकॉर्ड और दुर्घटनाएँ जांचें — Borghi सिर्फ़ एक लिस्टिंग बोर्ड है और व्यक्तियों द्वारा सूचीबद्ध कारों की स्थिति या कीमतों की गारंटी नहीं देता।',
  feedTitle:'{sec} फ़ीड',
  feedEmpty:'इस सेक्शन में अभी कोई पोस्ट नहीं है — इस सेक्शन के व्यवसायों की ताज़ा खबरें और ऑफ़र यहाँ दिखेंगे, सत्यापित सबसे पहले',
  feedEmptySoon:'खाते लॉन्च होने पर पोस्टिंग खुलेगी',
  insTitle:'कार बीमा', insTileSub:'कार बीमा — सभी कंपनियाँ उनके आधिकारिक लिंक के साथ',
  insIntro:'Borghi की मुफ़्त लिंकिंग सेवा — बहरीन की सभी कार बीमा कंपनियाँ उनके सीधे आधिकारिक लिंक के साथ। कोट, खरीद और नवीनीकरण बीमा कंपनी के पास ही होता है, और Borghi बीमा नहीं बेचता।',
  insHowTitle:'यह सेवा कैसे काम करती है?', insBadge:'मुफ़्त लिंकिंग सेवा',
  insHow1:'अपनी पसंद की बीमा कंपनी चुनें और "आधिकारिक वेबसाइट" दबाएँ — आप सीधे कंपनी के कार बीमा पेज पर पहुँचते हैं और उसी के साथ आगे बढ़ते हैं: कोट, खरीद, नवीनीकरण और दावे, बिना किसी बिचौलिए के।',
  insHow2:'Borghi सिर्फ़ आपको जोड़ता है — आपका डेटा, पॉलिसी और भुगतान सब सीधे बीमा कंपनी के पास होता है, और Borghi उन्हें न देखता है, न संग्रहीत करता है।',
  insG_buy:'ऑनलाइन खरीदें और नवीनीकरण करें', insG_buyD:'सब कुछ कंपनी के पास ही पूरा करें: कोट, खरीद और नवीनीकरण ऑनलाइन।',
  insG_online:'कोट और जानकारी — ऑनलाइन सेवाओं के साथ', insG_onlineD:'आधिकारिक कार बीमा पेज; कुछ खरीद या नवीनीकरण सेवाएँ ऑनलाइन उपलब्ध हैं, जैसा हर कार्ड पर लिखा है।',
  insG_info:'जानकारी पेज — कंपनी से संपर्क करें', insG_infoD:'आधिकारिक पेज से कवरेज जानें; खरीद कंपनी से सीधे संपर्क करके होती है।',
  insG_site:'सिर्फ़ आधिकारिक वेबसाइट', insG_siteD:'ये दो कंपनियाँ बहरीन में कार बीमा के लिए पंजीकृत हैं, लेकिन उनका कोई समर्पित कार पेज अभी नहीं है — बटन सिर्फ़ आधिकारिक वेबसाइट खोलता है।',
  insTypeTakaful:'तकाफ़ुल', insTypeConv:'पारंपरिक', insSiteOnly:'सिर्फ़ आधिकारिक वेबसाइट', insOfficialSite:'आधिकारिक वेबसाइट',
  insBuyNew:'नई पॉलिसी खरीदें', insRenew:'बीमा नवीनीकृत करें', insRenewAppUIC:'UIC ऐप से नवीनीकरण', insNoRenew:'ऑनलाइन नवीनीकरण नहीं — कंपनी से संपर्क करें',
  insAboutList:'<b>सूची के बारे में:</b> इसमें बहरीन में कार्यरत सभी कार बीमा कंपनियाँ शामिल हैं — सेंट्रल बैंक ऑफ़ बहरीन के रजिस्टर और बहरीन बीमा संघ की सूची के अनुसार — 13 कंपनियाँ जिनके आधिकारिक लिंक 26 दिसंबर 2026 को सत्यापित किए गए। इनमें से दो (Medgulf Takaful और Orient) का अभी कोई समर्पित बहरीनी कार बीमा पेज नहीं है, इसलिए उनका बटन सिर्फ़ कंपनी की आधिकारिक वेबसाइट खोलता है, जैसा उनके कार्ड पर लिखा है।',
  dlTitle:'कार डीलरशिप',
  dlIntro:'बहरीन की आधिकारिक कार डीलरशिप की पूरी निर्देशिका — हर डीलरशिप अपने ब्रांड, क्षेत्र और आधिकारिक वेबसाइट के साथ। अपना ब्रांड चुनें और «आधिकारिक वेबसाइट» दबाएँ — आप सीधे डीलरशिप की अपनी साइट पर पहुँचेंगे।',
  dlSearchPh:'ब्रांड (Toyota, Nissan…) या डीलरशिप का नाम खोजें…',
  dlCount:'{n} डीलरशिप',
  dlNoResults:'आपकी खोज से कोई डीलरशिप मेल नहीं खाती — कोई और ब्रांड या डीलरशिप नाम आज़माएँ।',
  dlNote:'<b>इस निर्देशिका के बारे में:</b> Borghi की मुफ़्त लिंक सेवा — ख़रीद, स्पेयर पार्ट्स, सर्विसिंग और हर लेन-देन सीधे आपके और डीलरशिप के बीच उसकी आधिकारिक वेबसाइट से होता है; Borghi डीलरशिप की कारें या पार्ट्स नहीं बेचता और आपके लेन-देन में पक्ष नहीं है। नाम और लिंक डीलरशिप द्वारा प्रकाशित अनुसार हैं (26 दिसंबर 2026 को सत्यापित)।',
  dlNoteLincoln:'Lincoln Ford Bahrain की अपनी वेबसाइट पर ही प्रस्तुत है — उसकी अलग बहरीन वेबसाइट नहीं है।',
  dlNoteGeely:'Aloula Motors Geely और Riddara का आधिकारिक शोरूम है, और First Motors (उसी Alzayani समूह की) भी समूह के ब्रांड में Geely और Riddara सूचीबद्ध करती है।',
  dlNoDealer:'जिन ब्रांड का बहरीन में अभी कोई आधिकारिक डीलर नहीं है — केवल निजी आयात: Tesla, NIO, Lucid, Daihatsu।',
  capBKIC:'ऑनलाइन खरीदें और नवीनीकरण करें — कंपनी के पेज से तुरंत कोट और तेज़ नवीनीकरण',
  capSolidarity:'ऑनलाइन खरीदें और नवीनीकरण करें — कंपनी की वेबसाइट और ऐप से नई पॉलिसी या नवीनीकरण',
  capGIGGulf:'ऑनलाइन खरीदें और नवीनीकरण करें — कंपनी की वेबसाइट से तुरंत कोट, भुगतान और नवीनीकरण',
  capSNIC:'ऑनलाइन खरीदें और नवीनीकरण करें — कंपनी की वेबसाइट से नई पॉलिसी जारी करें या नवीनीकरण करें',
  capUIC:'ऑनलाइन खरीदें — कंपनी की वेबसाइट ही कार बीमा खरीद पोर्टल है',
  capLIVA:'कंपनी के पेज से कुछ ही मिनटों में ऑनलाइन कोट माँगें',
  capTakafulIntl:'कवरेज जानकारी पेज — खरीद और नवीनीकरण कंपनी की वेबसाइट और ऐप से ऑनलाइन हैं, जैसा कंपनी घोषित करती है',
  capNewIndia:'पॉलिसी जानकारी पेज — ऑनलाइन खरीद और नवीनीकरण कंपनी की वेबसाइट के मुखपृष्ठ पर घोषित हैं',
  capDamana:'कवरेज जानकारी पेज — कंपनी के पास बहरीन के लिए उसकी घोषणा अनुसार अलग खरीद और नवीनीकरण पोर्टल है',
  capArabia:'जानकारी पेज — कोट कंपनी के पास सीधे संपर्क फ़ॉर्म या फ़ोन से मिलता है',
  capGulfUnion:'कवरेज पैकेजों का विस्तृत जानकारी पेज — संपर्क और खरीद कंपनी के पास सीधे होती है',
  capMedgulf:'सिर्फ़ आधिकारिक वेबसाइट — अभी कोई समर्पित कार बीमा पेज नहीं है',
  capOrient:'सिर्फ़ आधिकारिक वेबसाइट — कंपनी समूह की वेबसाइट; अभी कोई समर्पित बहरीनी कार बीमा पेज नहीं है',
  verified:'✓ सत्यापित', openNow:'अभी खुला है',
  feedSub:'बहरीन में आपकी कार से जुड़ी हर चीज़, एक ही प्लेटफ़ॉर्म पर',
  feedBody:'सिर्फ़ बुकिंग नहीं.. चलने से पहले कार, पार्ट और गैराज देख लें। गैराज, स्क्रैप, पार्ट्स, शोरूम, टो ट्रक और व्यावसायिक स्थान — सब एक ही जगह।',
  newArrivals:'नया आया', garageWord:'गैराज',
  acBody:'अमेरिकी, जर्मन और जापानी कारों की कंप्यूटर जांच और प्रोग्रामिंग: ECU, SRS, TPMS और चाबी प्रोग्रामिंग।',
  garagePage:'गैराज पेज', whatsapp:'WhatsApp',
  waGreetingAC:'नमस्ते, मुझे कार कंप्यूटर जांच/प्रोग्रामिंग चाहिए',
  sectionsTitle:'अनुभाग',
  activeNowPart:'{n} सक्रिय अभी • ', registeredOnPlatform:'{n} प्लेटफ़ॉर्म पर पंजीकृत', registeredShort:'{n} पंजीकृत',
  feedNote:'दिखाई देने वाले व्यवसाय वे हैं जो प्लेटफ़ॉर्म पर पंजीकृत हैं और जिनके मालिकों ने शर्तें स्वीकार की हैं (बिना बैज), या जिन्होंने हमारे साथ सत्यापन पूरा किया है (✓ सत्यापित) — इसलिए कुछ अनुभागों में अभी कोई व्यवसाय दिखाई न दे; व्यवसायों के जुड़ने के साथ वे आते जाएंगे (पंजीकरण फ़िलहाल प्लेटफ़ॉर्म टीम के माध्यम से होता है)। लिस्टिंग मुफ़्त है।',
  emptySec:'इस अनुभाग में अभी कोई व्यवसाय दिखाई नहीं दे रहा।<br>हमारे शुरुआती रजिस्टर में सार्वजनिक सूचियों से {total} व्यवसाय हैं — उनके मालिक अभी हमारे यहाँ पंजीकृत नहीं हैं और उनके पेज नहीं दिखाए जाते; पेज तब दिखता है जब मालिक पंजीकरण करके शर्तें स्वीकार करता है (बिना बैज — पंजीकरण फ़िलहाल प्लेटफ़ॉर्म टीम के माध्यम से होता है; स्वयं-पंजीकरण खाता चरण के साथ खुलेगा) या हमारे साथ सत्यापन पूरा करता है (✓ सत्यापित)। लिस्टिंग मुफ़्त है।',
  emptyCat:'"{cat}" में अभी कोई व्यवसाय दिखाई नहीं दे रहा — हमारे शुरुआती रजिस्टर में सार्वजनिक सूचियों से {n} व्यवसाय हैं जिनके मालिक अभी हमारे यहाँ पंजीकृत नहीं हैं; पेज तब दिखता है जब मालिक पंजीकरण करता है (बिना बैज — फ़िलहाल प्लेटफ़ॉर्म टीम के माध्यम से) या हमारे साथ सत्यापन पूरा करता है (✓ सत्यापित)। लिस्टिंग मुफ़्त है।',
  carsArrived:'स्क्रैप में आई कारें',
  noCars:'किसी सक्रिय स्क्रैप यार्ड द्वारा अभी कोई आई हुई कार प्रकाशित नहीं है।',
  broadcastBtn:'पार्ट अनुरोध भेजें',
  spacesIntro:'व्यवसाय का प्रकार चुनें — हर स्थान उस श्रेणी के अनुसार व्यवसाय का स्थान और उसकी सेवाएँ विस्तार से दिखाता है।',
  p_section:'अनुभाग', p_area:'क्षेत्र', p_address:'पता', p_specialties:'विशेषज्ञता',
  p_carMakes:'कार के प्रकार', p_category:'श्रेणी', p_services:'सेवाएँ', p_brands:'ब्रांड',
  p_sells:'बेचता है', p_truck:'टो ट्रक का प्रकार', p_24h:'24 घंटे खुला', p_hours:'कार्य समय', p_phone:'फ़ोन',
  yes:'हाँ', closedPrefix:'बंद: ',
  servicesTitle:'सेवाएँ', productsTitle:'पार्ट्स और उत्पाद', priceLine:'कीमत: {p} BHD',
  profileNote:'भुगतान सीधे व्यवसाय के साथ होता है (BenefitPay / ट्रांसफर / नकद / POS) — प्लेटफ़ॉर्म कभी कार्ड डेटा एकत्र नहीं करता।',
  badgeLinkQ:'"सत्यापित" बैज का क्या मतलब है?',
  call:'कॉल करें', sendRequest:'अनुरोध / बुकिंग भेजें',
  resultsFor:'"{q}" के परिणाम', matchingParts:'मेल खाते पार्ट्स', srchSections:'अनुभाग और निर्देशिकाएँ', srchBiz:'व्यवसाय', srchInsurers:'बीमा कंपनियाँ', atWord:'यहाँ:',
  noResults:'अभी कोई आधिकारिक रूप से प्रकाशित परिणाम आपकी खोज से मेल नहीं खाता।<br>"पार्ट अनुरोध भेजें" आज़माएँ — इस संस्करण में आपका अनुरोध आपके डिवाइस पर सहेजा जाता है; स्क्रैप यार्ड्स को वास्तविक ब्रॉडकास्ट और उनके जवाब प्लेटफ़ॉर्म सर्वर लॉन्च होने पर काम करेंगे।',
  myTitle:'मेरे अनुरोध',
  myNote:'इस पहले संस्करण में अनुरोध सिर्फ़ आपके डिवाइस पर सहेजे जाते हैं और व्यवसाय तक सिर्फ़ WhatsApp से पहुँचते हैं। प्लेटफ़ॉर्म सर्वर लॉन्च होने पर अनुरोध और इन-ऐप चैट पूरी तरह काम करेंगे।',
  myEmpty:'अभी कोई सहेजा अनुरोध नहीं है।',
  kindRequest:'अनुरोध / बुकिंग', kindBroadcast:'पार्ट अनुरोध ब्रॉडकास्ट',
  payTitle:'भुगतान',
  payBody:'Borghi में भुगतान सीधे आपके और व्यवसाय के बीच होता है, फ़िलहाल प्लेटफ़ॉर्म पर कोई पेमेंट-गेटवे शुल्क नहीं:',
  payBenefit:'BenefitPay', payTransfer:'बैंक ट्रांसफर', payTransferVal:'व्यवसाय के विवरण अनुसार',
  payCash:'नकद', payCashVal:'डिलीवरी पर', payPOS:'POS', payPOSVal:'व्यवसाय के पास कार्ड मशीन',
  payNote:'ऐप में भुगतान उपलब्ध नहीं है: Borghi में कोई अंतर्निहित पेमेंट गेटवे नहीं है, और भुगतान हमेशा ऊपर दिए गए तरीकों से सीधे आपके और व्यवसाय के बीच होता है। प्लेटफ़ॉर्म कभी कार्ड डेटा एकत्र या संग्रहीत नहीं करता।',
  about1:'<b>Borghi | برغي</b> — एक बहरीनी प्लेटफ़ॉर्म जो आपकी कार की हर ज़रूरत को एक जगह लाता है: गैराज और वर्कशॉप, स्क्रैप यार्ड, नए और पुराने ऑटो पार्ट्स, कार शोरूम, टो ट्रक, और हर तरह के कार व्यवसायों के लिए स्थान।',
  about2:'हमारा नारा: "सिर्फ़ बुकिंग नहीं.. चलने से पहले कार, पार्ट और गैराज देख लें।"',
  about3:'Borghi पर दिखना मुफ़्त है और किसी हस्ताक्षर की ज़रूरत नहीं: व्यवसाय मालिक पंजीकरण करता है, अपनी जानकारी और फ़ोटो जोड़ता है और बिना बैज के दिखता है (ऐप में स्वयं-पंजीकरण खाता चरण के साथ खुलेगा; पंजीकरण फ़िलहाल प्लेटफ़ॉर्म टीम के माध्यम से होता है); "✓ सत्यापित" बैज तभी मिलता है जब हम उसके परिसर में जाकर उससे मिलें, सहमत हों और सत्यापन शर्तों पर हस्ताक्षर करें।',
  contact:'संपर्क', aboutBtn:'हम व्यवसायों का सत्यापन कैसे करते हैं?',
  vTitle:'हम सत्यापन कैसे करते हैं?',
  vIntro1:'<b>Borghi का मॉडल — दो स्तर:</b> Borghi पर लिस्टिंग <b>मुफ़्त है और किसी हस्ताक्षर की ज़रूरत नहीं</b>: व्यवसाय मालिक पंजीकरण कर सकता है, अपनी जानकारी और फ़ोटो जोड़ सकता है और ग्राहकों के अनुरोध प्राप्त कर सकता है — <b>बिना बैज के</b> दिखाई देते हुए (ऐप में स्वयं-पंजीकरण खाता चरण के साथ खुलेगा; पंजीकरण फ़िलहाल प्लेटफ़ॉर्म टीम के माध्यम से होता है)। "✓ सत्यापित" बैज तभी मिलता है जब <b>हम खुद उसके परिसर में जाकर उससे मिलें, हर बात पर सहमत हों और उसके साथ सत्यापन शर्तों पर हस्ताक्षर करें</b>।',
  vIntro2:'Borghi फ़िलहाल पूरी तरह मुफ़्त है — व्यवसायों या ग्राहकों के लिए कोई पंजीकरण या सदस्यता शुल्क नहीं, और भुगतान हमेशा सीधे ग्राहक और व्यवसाय के बीच होता है।',
  vTiersTitle:'दो स्तर संक्षेप में',
  vTier1:'<b>1 — पंजीकृत व्यवसाय (बिना बैज):</b> उसने पंजीकरण किया और नियमों व गोपनीयता नीति को स्वीकार किया — जिसमें यह भी है कि <b>उसका फ़ोन नंबर सभी को सार्वजनिक रूप से दिखेगा</b> — और अपनी जानकारी, फ़ोटो और सेवाएँ जोड़ीं। वह जो प्रकाशित करता है उसकी सटीकता की ज़िम्मेदारी उसी की है, और प्लेटफ़ॉर्म ने अभी उसकी जमीनी समीक्षा नहीं की है।',
  vTier2:'<b>2 — सत्यापित व्यवसाय "✓":</b> सत्यापन व्यवसाय से ही शुरू होता है: वह सत्यापन का अनुरोध करता है और हमें अपना स्थान और व्यवसाय का नाम भेजता है (फ़िलहाल प्लेटफ़ॉर्म टीम के माध्यम से, और खाता चरण लॉन्च होने पर ऐप के अंदर से); फिर हम उसके परिसर में खुद जाकर उससे मिलते हैं, उसकी जानकारी को वास्तविकता से मिलाते हैं, हर बात पर सहमत होते हैं — जिसमें हमारे माध्यम से आने वाले काम पर प्लेटफ़ॉर्म का प्रतिशत भी शामिल है — और उसके साथ सत्यापन शर्तों पर हस्ताक्षर करते हैं। तब <b>हम अपनी ओर से बैज सक्रिय करते हैं</b> ताकि वह उसके नाम के पास दिखे — सक्रियण सिर्फ़ प्लेटफ़ॉर्म के हाथ में है, और व्यवसाय मालिक खुद कभी कुछ सक्रिय नहीं करता।',
  vWhyTitle:'अपना व्यवसाय सत्यापित क्यों करें?',
  vWhyIntro:'सत्यापन आपकी बुनियादी चीज़ें नहीं बदलता: आपका व्यवसाय अपने पूरे पेज के साथ दिखता है और सत्यापन हो या न हो, अनुरोध प्राप्त करता है (इन-ऐप चैट खाता चरण के साथ खुलेगी)। सत्यापन <b>बुनियाद के ऊपर जोड़ता है</b> वे सुविधाएँ जो सिर्फ़ सत्यापित व्यवसायों को मिलती हैं — और यह हर अनुभाग के हर विक्रेता व्यवसाय पर लागू होता है: गैराज, स्क्रैप यार्ड, पार्ट्स दुकान, शोरूम, टो ट्रक, या कोई भी व्यावसायिक स्थान:',
  rowBadgeK:'बैज', rowBadgeV:'सत्यापित: हर जगह आपके नाम के पास "✓ सत्यापित" • असत्यापित: कोई बैज नहीं',
  rowVisK:'दृश्यता', rowVisV:'सत्यापित: अनुभाग सूचियों और खोज में प्राथमिकता + फ़ीड में सत्यापित व्यवसायों के लिए विशेष स्थान • असत्यापित: मानक क्रम में पूर्ण बुनियादी दृश्यता',
  rowChatK:'संपर्क', rowChatV:'सत्यापित: आपकी प्रोफ़ाइल पर सीधा WhatsApp लिंक (एक अतिरिक्त निजी चैनल) + खाता चरण लॉन्च होने पर निजी इन-ऐप चैट • असत्यापित: लॉन्च होने पर इन-ऐप चैट',
  rowCouponsK:'कूपन और ऑफ़र', rowCouponsV:'सत्यापित: अपने डैशबोर्ड से ग्राहकों के लिए जारी करें • असत्यापित: उपलब्ध नहीं',
  rowSupportK:'अलर्ट और सहायता', rowSupportV:'सत्यापित: हर अनुरोध पर तुरंत अलर्ट + प्राथमिकता सहायता • असत्यापित: मानक अलर्ट और सहायता',
  vWhyNote:'बैज वर्तमान बिल्ड से काम करता है, और बाकी सुविधाएँ Borghi खातों और उसके सर्वर के लॉन्च के साथ धीरे-धीरे खुलेंगी — दृश्यता प्राथमिकता तब सक्रिय होगी जब अधिक व्यवसाय प्रकाशित होंगे। और बैज का न होना किसी बुनियादी अधिकार को नहीं छीनता: दृश्यता, अनुरोध और इन-ऐप चैट हर पंजीकृत व्यवसाय का अधिकार है। यह विभाजन सिर्फ़ विक्रेता व्यवसायों के लिए है — ग्राहक एक ब्राउज़र और सेवा अनुरोधकर्ता है, दोनों स्तरों से पूरी तरह बाहर।',
  vJourneyTitle:'सत्यापन अनुरोध की यात्रा — कदम दर कदम',
  vJ1:'<b>1 — अनुरोध:</b> पंजीकृत व्यवसाय मालिक प्लेटफ़ॉर्म टीम के माध्यम से सत्यापन का अनुरोध करता है (और खाता चरण लॉन्च होने पर ऐप के अंदर से)।',
  vJ2:'<b>2 — भेजना:</b> वह हमें अपना स्थान और व्यवसाय का नाम सीधे भेजता है — उसका अनुरोध हम तक पहुँचता है और दर्ज हो जाता है।',
  vJ3:'<b>3 — दौरा:</b> हम उसके परिसर में खुद जाकर मिलते हैं और सुनिश्चित करते हैं कि उसकी जानकारी और फ़ोटो वास्तविकता से मेल खाते हैं।',
  vJ4:'<b>4 — सहमति और हस्ताक्षर:</b> हम हर बात पर सहमत होते हैं — जिसमें प्लेटफ़ॉर्म का प्रतिशत भी है — और सत्यापन शर्तों पर हस्ताक्षर करते हैं।',
  vJ5:'<b>5 — हमारी ओर से सक्रियण:</b> हम अपनी ओर से उसके लिए "✓ सत्यापित" बैज सक्रिय करते हैं, ताकि वह सभी को सत्यापित दिखे — और बैज का सक्रियण या निलंबन सिर्फ़ प्लेटफ़ॉर्म के हाथ में रहता है।',
  vBadgeTitle:'"सत्यापित" बैज का क्या मतलब है?',
  vBadge1:'इसका मतलब है कि प्लेटफ़ॉर्म ने खुद इस व्यवसाय का दौरा किया, उससे सहमति की और हस्ताक्षर किए, और सत्यापन के समय उसके पेज की जानकारी हमारी समीक्षा से गुज़री।',
  vBadge2:'ईमानदारी से: बैज दौरे और हस्ताक्षरित सहमति को साबित करता है; यह काम की गुणवत्ता की रेटिंग नहीं है और न ही उसकी गारंटी — गुणवत्ता रेटिंग बाद में सिर्फ़ प्लेटफ़ॉर्म के माध्यम से वास्तव में पूरे हुए अनुरोधों से आएगी, और कोई रेटिंग तब तक प्रकाशित नहीं होगी जब तक वह वास्तव में हुए अनुरोध से न हो। और बैज का न होना यह नहीं कहता कि व्यवसाय बुरा है; इसका मतलब सिर्फ़ यह है कि वह स्वयं-पंजीकृत है और उसने सत्यापन पूरा नहीं किया या माँगा ही नहीं।',
  vBadgeNote:'यदि कोई व्यवसाय दावा करे कि वह "Borghi द्वारा सत्यापित" है और ऐप के अंदर उसके नाम के पास बैज न दिखे, तो वह सत्यापित नहीं है — बैज सिर्फ़ प्लेटफ़ॉर्म की ओर से ही दिखता है।',
  vNumbers:'<b>आज के आंकड़े, ईमानदारी से:</b> हमारे शुरुआती प्लेटफ़ॉर्म रजिस्टर में {total} व्यवसाय हैं जो हमने सार्वजनिक सूचियों से एकत्र किए — उनके मालिक <b>हमारे यहाँ पंजीकृत विक्रेता नहीं हैं</b> और उनके पेज नहीं दिखाए जाते; कोई व्यवसाय तभी दिखता है जब उसका मालिक खुद पंजीकरण करके शर्तें स्वीकार करे (बिना बैज दिखता है), या हमारे साथ सत्यापन पूरा करे (बैज के साथ दिखता है)। वर्तमान में प्रकाशित: {pub}।',
  vJoin:'<b>व्यवसाय मालिक हैं और जुड़ना चाहते हैं?</b> जुड़ना मुफ़्त है: ऐप में स्वयं-पंजीकरण Borghi खातों के लॉन्च के साथ खुलेगा, और सत्यापन का अनुरोध पंजीकरण के बाद ऐप के अंदर से किया जाता है। अभी से, सत्यापन का अनुरोध करने या सवाल पूछने के लिए, हमें अपने व्यवसाय का नाम और स्थान नीचे दिए ईमेल पर भेजें — हम आपसे मिलने आएँगे और सहमत होंगे, और हस्ताक्षर के बाद हम अपनी ओर से आपके लिए बैज सक्रिय कर देंगे:',
  f_reqTitle:'अनुरोध / बुकिंग — {name}', f_name:'नाम', f_phone:'फ़ोन नंबर',
  f_car:'आपकी कार (प्रकार, मॉडल, वर्ष)', f_need:'आपको क्या चाहिए?',
  f_reqNote:'अनुरोध आपके डिवाइस पर सहेजा जाएगा और इसे सीधे भेजने के लिए व्यवसाय का WhatsApp खुलेगा — पूर्ण इन-ऐप चैट प्लेटफ़ॉर्म सर्वर लॉन्च के साथ आएगी।',
  f_sendReq:'सहेजें और WhatsApp से भेजें', cancel:'रद्द करें',
  f_bTitle:'पार्ट अनुरोध भेजें', f_part:'पार्ट का नाम', f_notes:'नोट्स',
  f_bNote:'इस संस्करण में ब्रॉडकास्ट आपके डिवाइस पर सहेजा जाता है। सभी सक्रिय स्क्रैप यार्ड्स को वास्तविक ब्रॉडकास्ट और उनके जवाब प्लेटफ़ॉर्म सर्वर लॉन्च होने पर काम करेंगे।',
  f_sendB:'ब्रॉडकास्ट सहेजें',
  f_privLine:'यह फ़ॉर्म भेजकर आप अपने डेटा के निपटान पर सहमति देते हैं जैसा कि इसमें बताया गया है',
  reqDetails:'{name} ({phone}) का अनुरोध — कार: {car} — ज़रूरत: {need}',
  bDetails:'पार्ट: {part} — कार: {car} — {name} ({phone}) {notes}',
  waGreet:'नमस्ते {name}, {details}',
  toastSaved:'आपका अनुरोध आपके डिवाइस पर सहेजा गया', partRequestDefault:'पार्ट अनुरोध', customerWord:'ग्राहक',
},
bn: {
  docTitle:'Borghi | برغي',
  brandTag:'আপনার গাড়ির যা কিছু দরকার.. সব এখানেই আছে',
  drawerTag:'বাহরাইনের গাড়ির প্ল্যাটফর্ম',
  drawerFoot:'পেমেন্ট সরাসরি প্রতিটি ব্যবসায়: BenefitPay / ব্যাংক ট্রান্সফার / নগদ / POS',
  menu:'মেনু', search:'খুঁজুন', language:'ভাষা',
  searchPh:'পার্ট, গ্যারেজ, সার্ভিস খুঁজুন…',
  nav_feed:'ফিড', pressBackExit:'বের হতে চান? আবার ব্যাক চাপুন', nav_garages:'গ্যারেজ', nav_scrap:'স্ক্র্যাপ', nav_more:'আরও',
  langMore:'আরও',
  installTitle:'Borghi অ্যাপটি আপনার স্ক্রিনে বসান',
  installText:'Borghi খুলুন যেকোনো অ্যাপের মতো — স্টোর ছাড়া, ডাউনলোড ছাড়া',
  installBtn:'Borghi ইনস্টল করুন',
  installIosText:'Borghi বসাতে: ব্রাউজারে «শেয়ার» বোতাম চাপুন, তারপর «হোম স্ক্রিনে যোগ করুন» বেছে নিন।',
  installClose:'বন্ধ করুন',
  notifyTitle:'Borghi অ্যাপ শীঘ্রই স্টোরে আসছে',
  notifyText:'আপনার ফোন নম্বর বা ইমেল দিন — অ্যাপটি App Store ও Google Play-তে এলেই আমরা জানিয়ে দেব।',
  notifyBtn:'লঞ্চ হলে জানাবেন',
  d_search:'একীভূত পার্ট অনুসন্ধান',
  d_broadcast:'স্ক্র্যাপ ইয়ার্ডে পার্টের অনুরোধ পাঠান',
  d_my:'এই ডিভাইসে আমার অনুরোধ',
  d_pay:'পেমেন্ট', d_about:'Borghi সম্পর্কে', d_verify:'আমরা কীভাবে যাচাই করি?',
  d_privacy:'গোপনীয়তা নীতি', d_terms:'ব্যবহারের শর্তাবলী', privTitle:'গোপনীয়তা নীতি', termsTitle:'ব্যবহারের শর্তাবলী',
  vStageNote:'লঞ্চ পর্বের নোট: অ্যাপে স্ব-নিবন্ধন, অ্যাপ থেকে যাচাইয়ের অনুরোধ, ইন-অ্যাপ চ্যাট এবং যাচাইকৃত ব্যবসার কুপন — সবই আসন্ন অ্যাকাউন্ট পর্বের সাথে খুলবে। আপাতত যোগদান ও যাচাইয়ের অনুরোধ প্ল্যাটফর্ম টিমের মাধ্যমে হয়।',
  privBody:'সর্বশেষ হালনাগাদ: 2026-12-20<br><br><b>১) কোনো অ্যাকাউন্ট নেই, সাইন-আপ নেই:</b> অ্যাপটি অ্যাকাউন্ট বা পাসওয়ার্ড ছাড়াই পুরোপুরি কাজ করে, এবং আমরা কোনো নিবন্ধন তথ্য সংগ্রহ করি না।<br><br><b>২) আপনার অনুরোধ আপনার ডিভাইসেই থাকে:</b> অনুরোধ/বুকিং ফর্ম এবং "পার্টের অনুরোধ পাঠান" ফর্মে আপনি যা লিখেন (নাম, ফোন নম্বর, আপনার গাড়ি এবং আপনার প্রয়োজন) তা শুধু আপনার ডিভাইসে অ্যাপের ভিতরে "আমার অনুরোধ"-এ সংরক্ষিত হয় — এই সংস্করণে তা গ্রহণ বা সংরক্ষণ করার কোনো প্ল্যাটফর্ম সার্ভার নেই।<br><br><b>৩) WhatsApp-এ পাঠানো আপনার হাতে:</b> WhatsApp বোতাম চাপলে WhatsApp আপনার অনুরোধ প্রস্তুত করে খুলে যায় এবং আপনিই তা আপনার পছন্দের ব্যবসায় পাঠান; WhatsApp-এ গেলে WhatsApp/Meta-র গোপনীয়তা নীতি প্রযোজ্য হয়। কল বোতাম সরাসরি আপনার ফোন অ্যাপ খোলে — কোনো যোগাযোগ Borghi হয়ে যায় না।<br><br><b>৪) ব্যবসায়িক তথ্য:</b> আমরা সর্বজনীনভাবে তালিকাভুক্ত ব্যবসায়িক তথ্য দেখাই (বাণিজ্যিক নাম, ব্যবসার ধরন, সেবা, ব্যবসা কর্তৃক দেওয়া দাম, এলাকা এবং বিজ্ঞাপিত ব্যবসায়িক যোগাযোগ নম্বর)। নিবন্ধিত ব্যবসাগুলো শর্তের অধীনে মেনে নেয় যে তাদের নম্বর প্রকাশ্যে দেখা যাবে, এবং যেকোনো ব্যবসা আমাদের সাথে যোগাযোগ করে তার তথ্য সংশোধন বা সরানোর অনুরোধ করতে পারে।<br><br><b>৫) পেমেন্ট:</b> পেমেন্ট অ্যাপের বাইরে সরাসরি আপনার ও ব্যবসার মধ্যে হয় (BenefitPay / ব্যাংক ট্রান্সফার / নগদ / POS) — আমরা কখনো কোনো কার্ড বা ইলেকট্রনিক পেমেন্ট তথ্য সংগ্রহ, প্রক্রিয়া বা সংরক্ষণ করি না।<br><br><b>৬) আমরা যা করি না:</b> কোনো বিজ্ঞাপন নেই, বিজ্ঞাপন ট্র্যাকিং নেই, তথ্য বিক্রি নেই, মার্কেটিংয়ের জন্য শেয়ারিং নেই। আমরা আপনার পরিচিতি, ছবি বা অবস্থানে প্রবেশের অনুমতি চাই না — অ্যাপের একমাত্র অনুমতি ইন্টারনেট, যা আপনার নিজের বেছে নেওয়া বাইরের লিংক খুলতে ব্যবহৃত হয়।<br><br><b>৭) সংরক্ষণ ও মুছে ফেলা:</b> অ্যাপে সংরক্ষিত তথ্য শুধু আপনার ডিভাইসে থাকে; অ্যাপের ডেটা মুছে বা অ্যাপ আনইনস্টল করে তা স্থায়ীভাবে মুছে ফেলুন। WhatsApp দিয়ে আপনি নিজে যা পাঠিয়েছেন তা WhatsApp ও গ্রহণকারী ব্যবসার অধীন, এবং সেখানে আপনার চ্যাট থেকে মুছে যায়।<br><br><b>৮) শিশু:</b> Borghi প্রাপ্তবয়স্কদের জন্য (গাড়ির সেবা ও ব্যবসা) এবং শিশুদের জন্য নির্দেশিত নয়; আমরা জেনেশুনে শিশুদের তথ্য সংগ্রহ করি না।<br><br><b>৯) আমাদের সাথে যোগাযোগ:</b> ইমেইল borghi.bh@outlook.com — WhatsApp +973 3645 5224।<br><br><b>১০) পরিবর্তন:</b> কোনো গুরুত্বপূর্ণ পরিবর্তন হলে আমরা এই নীতি ও এর তারিখ অ্যাপের ভিতরে হালনাগাদ করব।',
  termsBody:'<b>১) প্ল্যাটফর্মের প্রকৃতি:</b> Borghi বাহরাইনে গাড়ি-সেবা ব্যবসাগুলোকে একত্র করা একটি ডিরেক্টরি ও মধ্যস্থতাকারী প্ল্যাটফর্ম। আপনার ও কোনো ব্যবসার মধ্যে কোনো চুক্তি, সেবা বা পেমেন্টে প্ল্যাটফর্ম পক্ষ নয় এবং তার গ্যারান্টি দেয় না।<br><br><b>২) বিষয়বস্তু ও দায়িত্ব:</b> প্রতিটি ব্যবসা তার তথ্য, সেবা, দাম, ছবি ও উপলব্ধতার সঠিকতার জন্য নিজেই দায়ী, যা তার দেওয়া এবং তার পক্ষ থেকে বদলাতে পারে।<br><br><b>৩) "✓ যাচাইকৃত" ব্যাজ:</b> এর মানে শুধু এই যে ব্যাজ সক্রিয় করার সময় আমরা ব্যবসার প্রাঙ্গণে গিয়ে দেখা করেছি, একমত হয়েছি এবং যাচাইয়ের শর্তে স্বাক্ষর করেছি ("আমরা কীভাবে যাচাই করি?" পেজ দেখুন) — এটি কোনো সেবার মানের গ্যারান্টি নয়।<br><br><b>৪) যোগাযোগ ও পেমেন্ট:</b> যোগাযোগ WhatsApp বা কলে সরাসরি আপনার ও ব্যবসার মধ্যে হয়, এবং পেমেন্ট তার দেখানো পদ্ধতিতে সরাসরি তাকেই হয়; প্ল্যাটফর্ম কোনো অর্থ বা কার্ডের তথ্য গ্রহণ করে না।<br><br><b>৫) দেখানো নম্বর:</b> ব্যবসাগুলোর দেখানো নম্বর বিজ্ঞাপিত ব্যবসায়িক যোগাযোগ নম্বর, যা নিবন্ধন বা যাচাইয়ের শর্তের অধীনে তাদের মালিকদের সম্মতিতে দেখানো হয়।<br><br><b>৬) গ্রহণযোগ্য ব্যবহার:</b> প্ল্যাটফর্মের অপব্যবহার, কোনো ব্যবসার ছদ্মবেশ বা ভুয়া অনুরোধ পাঠানো নিষেধ; প্রমাণিত লঙ্ঘন বা বৈধ অভিযোগে প্ল্যাটফর্ম যেকোনো পেজ স্থগিত বা সরাতে পারে।<br><br><b>৭) আপত্তি ও অপসারণ:</b> কোনো ব্যবসা বা অধিকার-ধারক ভুল তথ্য বা তার অধিকার লঙ্ঘন দেখলে borghi.bh@outlook.com-এ যোগাযোগ করে তা পর্যালোচনা, সংশোধন বা সরানোর অনুরোধ করতে পারেন।<br><br><b>৮) লঞ্চ পর্ব:</b> এই সংস্করণ অ্যাকাউন্ট ছাড়াই কাজ করে; স্ব-নিবন্ধন, ইন-অ্যাপ চ্যাট ও অ্যাকাউন্ট আসন্ন অ্যাকাউন্ট পর্বের সাথে চালু হবে, এবং তখন তাদের হালনাগাদ শর্ত প্রযোজ্য হবে।<br><br><b>৯) প্রযোজ্য আইন:</b> প্ল্যাটফর্মের ব্যবহার বাহরাইন রাজ্যের আইনের অধীন।',
  sec_garages:'গ্যারেজ ও ওয়ার্কশপ', sec_scrap:'স্ক্র্যাপ ইয়ার্ড', sec_showrooms:'গাড়ির শোরুম',
  sec_tow:'টো ট্রাক ও গাড়ি পরিবহন', sec_spaces:'অন্যান্য সেবা',
  sec_plates:'বিক্রির জন্য প্লেট', sec_insurance:'বীমা',
  sec_dealers:'গাড়ির ডিলারশিপ',
  govBadge:'অফিসিয়াল সরকারি সেবা', govTitle:'যানবাহনের রেকর্ড ও দুর্ঘটনা অনুসন্ধান',
  govDesc:'ট্রাফিক মহাপরিদপ্তরের অফিসিয়াল সেবা — যেকোনো পুরনো গাড়ি কেনার আগে তার রেকর্ড ও দুর্ঘটনা যাচাই করুন।',
  govBtn:'সরকারি সেবা খুলুন',
  govNote:'আপনার লাগবে: নিবন্ধনের ধরন + প্লেট নম্বর + চেসিস নম্বর (VIN) — অনুসন্ধান সম্পূর্ণভাবে সরকারি ওয়েবসাইটে হয়; Borghi আপনার ডেটা দেখে না বা সংরক্ষণ করে না।',
  platesTitle:'বিক্রির জন্য গাড়ির প্লেট', platesTileSub:'সদস্যদের তালিকাভুক্ত গাড়ির প্লেট',
  platesIntro:'সদস্যরা নিজেরাই বিক্রির জন্য তালিকাভুক্ত করা গাড়ির প্লেট — নম্বরগুলো দেখুন এবং প্লেটের মালিকের সঙ্গে সরাসরি যোগাযোগ করুন। প্রতিটি তালিকায় প্লেটের ধরন উল্লেখ থাকে — বাহরাইনে আইনত মালিকানা ও পুনর্বিক্রিযোগ্য শ্রেণিগুলো থেকে: ব্যক্তিগত, ব্যক্তিগত পরিবহন, ব্যক্তিগত যৌথ পরিবহন ও মোটরসাইকেল — যাতে শুরু থেকেই জানতে পারেন নম্বরটি কোন গাড়ির জন্য উপযুক্ত।',
  platesWhoTitle:'কে বিক্রির জন্য প্লেট দিতে পারে?', platesBadge:'নিবন্ধিত সদস্যদের জন্য',
  platesWho1:'পোস্ট করা ফোন নম্বর দিয়ে নিবন্ধিত ও যাচাইকৃত সদস্যদের জন্য — যেকোনো সদস্য এখানে গাড়ির প্লেট বিক্রির জন্য দিতে পারে।',
  platesWho2:'আপনার ব্যবসা বা যাচাইকৃত ব্যাজ লাগবে না — যাচাইকৃত ফোন নম্বরসহ একটি সাধারণ অ্যাকাউন্টই যথেষ্ট, এবং আপনি নিজের অ্যাকাউন্ট থেকে নিজেই প্লেটটি দেন।',
  platesStep1:'আপনার ফোন নম্বর দিয়ে অ্যাকাউন্ট নিবন্ধন করুন এবং যাচাইকরণ কোড দিয়ে নম্বরটি নিশ্চিত করুন।',
  platesStep2:'আপনার তালিকা দিন: প্লেট নম্বর, নিচের বিকল্প থেকে তার ধরন (ব্যক্তিগত, ব্যক্তিগত পরিবহন, ব্যক্তিগত যৌথ পরিবহন, মোটরসাইকেল), চাওয়া দাম, এবং চাইলে প্লেটের ছবি।',
  platesStep3:'ক্রেতা আপনার সঙ্গে সরাসরি Borghi-এর ভেতরে বা WhatsApp-এ যোগাযোগ করে — কোনো মধ্যস্থতাকারী নেই, পোস্টিং ফি নেই।',
  platesPostBtn:'+ বিক্রির জন্য গাড়ির প্লেট দিন',
  platesSoonToast:'প্লেট দেওয়া অ্যাকাউন্ট চালুর সঙ্গে খুলবে — অ্যাকাউন্ট পাওয়া মাত্রই ফোন নম্বর দিয়ে নিবন্ধন করুন এবং এখান থেকে আপনার প্লেট দিন।',
  platesEmptyTitle:'শীঘ্রই আসছে অ্যাকাউন্ট চালুর সঙ্গে — এখনো কোনো তালিকা নেই',
  platesEmptyBody:'এই বিভাগটি পোস্টিংয়ের জন্য প্রস্তুত; অ্যাকাউন্ট ও ফোন-যাচাইকরণ ধাপ চালু হলেই যেকোনো সদস্য এখানে তার প্লেট দিতে পারবে, এবং সদস্যদের আসল তালিকা এই জায়গায় দেখা যাবে।',
  platesField1:'প্লেট নম্বর', platesField2:'প্লেটের ধরন', platesField3:'চাওয়া দাম', platesField4:'বিক্রেতার সঙ্গে যোগাযোগ',
  platesFieldsNote:'পোস্টিং শুরু হলে প্রতিটি তালিকার বিবরণ এগুলোই হবে — এখানে কোনো ভুয়া তালিকা দেখানো হয় না।',
  platesNote:'<b>দ্রষ্টব্য:</b> Borghi শুধু একটি তালিকার বোর্ড — প্লেটের মালিকানা হস্তান্তর আনুষ্ঠানিকভাবে ট্রাফিক মহাপরিদপ্তরে হয়। যেকোনো অর্থ দেওয়ার আগে অফিসিয়াল হস্তান্তর সম্পন্ন হয়েছে কিনা নিশ্চিত করুন; Borghi বিক্রিতে অংশ নেয় না এবং সদস্যদের দেওয়া দামের গ্যারান্টি দেয় না।',
  platesTypesTitle:'প্লেটের ধরন — আপনার প্লেট কোন ধরনের?', platesTypesBadge:'পোস্ট করার সময় একটি বেছে নিন',
  platesTypesIntro:'বিক্রির জন্য প্লেট দিলে তার ধরন এই চারটি বিকল্প থেকেই বেছে নিতে হয় — এগুলোই সেই শ্রেণি যেগুলোর মালিকানা ও পুনর্বিক্রি আসলে সম্ভব, ট্রাফিক আইনের নির্বাহী বিধি ও মালিকানা-পুনর্বিক্রি সিদ্ধান্ত অনুযায়ী। প্রতিটি ধরনের পাশে তার অফিসিয়াল প্লেট ডিজাইন ও সঠিক রঙের আইকন আছে। ধরনটি আপনার গাড়ির মালিকানায় যেমন লেখা আছে ঠিক তেমনই বেছে নিন, কারণ এটাই নির্ধারণ করে নম্বরটি কোন গাড়িতে বসবে এবং কে এটি খুঁজবে।',
  ptype_private:'ব্যক্তিগত', ptype_transport:'ব্যক্তিগত পরিবহন', ptype_joint:'ব্যক্তিগত যৌথ পরিবহন', ptype_bike:'মোটরসাইকেল',
  ptype_privateD:'ব্যক্তিগত গাড়ির জন্য — নীল সংখ্যা ও বাহরাইনের পতাকাসহ সাদা প্লেট; বাহরাইনে বিক্রির জন্য সবচেয়ে বেশি তালিকাভুক্ত ও লেনদেন হওয়া প্লেট।',
  ptype_transportD:'পিকআপ, ট্রাক ও ব্যক্তিগত পণ্য পরিবহনের জন্য — এর প্লেটে কমলা স্ট্রিপ ও কালো সংখ্যা থাকে, এবং বাজারে এটি "পিকআপ / ব্যক্তিগত পরিবহন" নামে পরিচিত।',
  ptype_jointD:'ট্রাফিকে এই শ্রেণিবিন্যাসে নিবন্ধিত ব্যক্তিগত যৌথ-পরিবহন গাড়ির জন্য — ব্যক্তিগত পরিবহন পরিবারের মতোই ডিজাইন: কমলা স্ট্রিপ ও কালো সংখ্যা।',
  ptype_bikeD:'মোটরসাইকেল নম্বর — এর প্লেটে নীল সংখ্যা ও মোটরসাইকেল প্রতীক থাকে, এবং বিক্রি ও হস্তান্তর একই ট্রাফিক পদ্ধতিতে হয়।',
  platesTypeSelected:'বর্তমানে নির্বাচিত ধরন: {type} — উপরের যেকোনো ধরনে চাপ দিয়ে দেখুন আপনার পছন্দ তালিকায় কীভাবে দেখায়।',
  platesTypesNote:'গণপরিবহন নম্বর (ট্যাক্সি ও বাস) প্লেট বিক্রির আইনি আওতার বাইরে, এবং ক্লাসিক প্লেট অন্য গাড়িতে হস্তান্তর হয় না — তাই এগুলো এখানে তালিকাভুক্ত নয়। সরকারি, কূটনৈতিক, পুলিশ ও রয়্যাল কোর্ট নম্বর অফিসিয়াল নম্বর যা এখানে কখনো বিক্রি বা তালিকাভুক্ত হয় না।',
  sec_carsale:'বিক্রির জন্য গাড়ি',
  carsTitle:'বিক্রির জন্য গাড়ি — ব্যক্তিদের কাছ থেকে', carsTileSub:'ব্যক্তিদের কাছ থেকে — আপনার গাড়ি বিনামূল্যে দিন',
  carsIntro:'Borghi-এর ভেতরে ব্যক্তিদের বাজার: নিজের গাড়ি বিক্রি করা যেকোনো ব্যক্তি এখানে ছবি, দাম ও বৈশিষ্ট্যসহ তা দিতে পারেন, এবং ক্রেতা সরাসরি তার সঙ্গে যোগাযোগ করেন — কোনো শোরুম নেই, মধ্যস্থতাকারী নেই, পোস্টিং ফি নেই।',
  carsWhoTitle:'কে গাড়ি দিতে পারে?', carsBadge:'নিবন্ধিত সদস্যদের জন্য — বিনামূল্যে',
  carsWho1:'ফোন নম্বর দিয়ে নিবন্ধিত ও যাচাইকৃত যেকোনো ব্যবহারকারী এখানে বিনামূল্যে তার গাড়ি বিক্রির জন্য দিতে পারেন — আপনার শোরুম বা ব্যবসা হওয়ার দরকার নেই।',
  carsWho2:'ক্রেতা ও বিক্রেতার মধ্যে যোগাযোগ অ্যাপের ভেতরে Borghi চ্যাটে হয়। Borghi প্রশাসন যেকোনো লঙ্ঘনকারী, বিভ্রান্তিকর বা নকল তালিকা যেকোনো সময় লুকাতে বা মুছতে পারে।',
  carsStep1:'আপনার ফোন নম্বর দিয়ে অ্যাকাউন্ট নিবন্ধন করুন এবং যাচাইকরণ কোড দিয়ে নম্বরটি নিশ্চিত করুন।',
  carsStep2:'নিচের "আপনার গাড়ি দিন" ফর্মটি পূরণ করুন: প্রথমে মেক বেছে নিন, তারপর মডেল, তারপর বছর — এবং মাইলেজ, দাম ও ছবি যোগ করুন।',
  carsStep3:'আপনার তালিকা এখানে দেখা যাবে, এবং ক্রেতা অ্যাপ চ্যাটে আপনাকে বার্তা পাঠাবেন — এবং আপনি যেকোনো সময় আপনার অ্যাকাউন্ট থেকে তালিকা সম্পাদনা বা মুছতে পারবেন।',
  carsPostBtn:'+ বিক্রির জন্য আপনার গাড়ি দিন',
  carsListTitle:'এখন তালিকাভুক্ত গাড়ি',
  carsEmptyTitle:'এখনো কোনো তালিকা নেই — অ্যাকাউন্ট চালুর সঙ্গে শীঘ্রই আসছে',
  carsEmptyBody:'এই বিভাগটি প্রস্তুত; অ্যাকাউন্ট ও ফোন-যাচাইকরণ ধাপ চালু হলেই যেকোনো সদস্য এখানে তার গাড়ি দিতে পারবেন, এবং ব্যক্তিদের আসল তালিকা এই জায়গায় দেখা যাবে — ছবি, দাম, মাইলেজ ও এলাকাসহ।',
  carsField1:'গাড়ির ছবি', carsField2:'মেক, মডেল ও বছর', carsField3:'মাইলেজ', carsField4:'দাম', carsField5:'এলাকা', carsField6:'বিক্রেতার সঙ্গে চ্যাট',
  carsFormTitle:'বিক্রির জন্য আপনার গাড়ি দিন',
  carsFormSub:'ক্রমানুসারে বেছে নিন: প্রথমে মেক, তারপর তার মডেলগুলো দেখা যাবে, তারপর বছর। * চিহ্নিত সব ক্ষেত্র সম্পূর্ণ অ্যাপে আবশ্যক।',
  carsFormBadge:'ডেমো ফর্ম — পুরোপুরি চেষ্টা করুন',
  carsG1:'আপনার গাড়ি — মেক, মডেল ও বছর', carsG2:'বৈশিষ্ট্য ও অবস্থা', carsG3:'দাম', carsG4:'গাড়ির ছবি — সর্বোচ্চ ৮টি ছবি', carsG5:'গাড়ির বিবরণ',
  f_make:'মেক', f_model:'মডেল', f_year:'উৎপাদন বছর',
  makePh:'প্রথমে মেক বেছে নিন…', modelPhFirst:'প্রথমে মেক বেছে নিন…', modelPh:'মডেল বেছে নিন…',
  modelHint0:'প্রথমে মেক বেছে নিন এবং তার মডেলগুলো এখানে দেখা যাবে।', modelHintN:'{make}-এর {n}টি মডেল — আপনার গাড়ির মডেল বেছে নিন; না থাকলে "অন্যান্য" বেছে নিন বা বিবরণে লিখুন।',
  yearPh:'বছর বেছে নিন…', summaryLine:'আপনার তালিকা এই শিরোনামে দেখা যাবে: {title}',
  f_mileage:'মাইলেজ (কিমি)', mileageHint:'আপনার গাড়ির ওডোমিটারে দেখানো সংখ্যাটি ঠিক যেমন আছে তেমনই লিখুন।',
  f_area:'এলাকা', areaPh:'এলাকা বেছে নিন…', f_color:'গাড়ির রঙ', colorPh:'রঙ বেছে নিন…',
  f_gear:'গিয়ারবক্স', gearPh:'গিয়ারবক্স বেছে নিন…', f_fuel:'জ্বালানি', fuelPh:'জ্বালানি বেছে নিন…',
  f_body:'দরজা / বডি (ঐচ্ছিক)', bodyPh:'বডি বেছে নিন…',
  priceFixed:'দিনারে নির্দিষ্ট দাম', priceCall:'যোগাযোগে', f_price:'চাওয়া দাম (BHD)',
  priceHint:'আপনার চূড়ান্ত বা আলোচনাযোগ্য দাম দিন — এবং আলোচনাযোগ্য হলে বিবরণে উল্লেখ করুন।',
  priceCallNote:'আপনার তালিকায় "দাম যোগাযোগে" দেখা যাবে — এবং ক্রেতা অ্যাপ চ্যাটে আপনার কাছে দাম জিজ্ঞাসা করবেন।',
  photosPick:'আপনার গাড়ির ছবি বেছে নিতে চাপ দিন',
  photosHint:'সামনে, পেছনে, পাশে, ভেতরে ও ওডোমিটার থেকে — প্রথম ছবিটিই তালিকার প্রধান ছবি।',
  photosNote:'JPG, PNG বা WEBP — এই সংস্করণে শুধু স্থানীয় প্রিভিউ; কোথাও কিছু আপলোড হয় না।',
  photosEmpty:'আপনি এখনো ছবি বেছে নেননি — আপনার ডিভাইস থেকে ছবি বেছে দেখুন, সেগুলোর থাম্বনেইল এখানে দেখা যাবে, এবং × চিহ্ন দিয়ে যেকোনো ছবি মুছতে পারবেন।',
  photoCount:'{n} / ৮টি ছবি', photoMain:'প্রধান', photoDel:'ছবি মুছুন', photosMaxToast:'আপনি সর্বোচ্চ সীমায় পৌঁছেছেন: প্রতি তালিকায় মাত্র ৮টি ছবি।',
  f_desc:'বিবরণ (ঐচ্ছিক, কিন্তু এতে দ্রুত বিক্রি হয়)', descHint:'উল্লেখ করুন: মালিকের সংখ্যা, রক্ষণাবেক্ষণ, কোনো দুর্ঘটনা থাকলে, পরীক্ষা ও নিবন্ধন, এবং বিক্রির কারণ।',
  carsWarn:'<b>পোস্ট করার আগে:</b> নিশ্চিত করুন ছবিগুলো আপনার নিজের গাড়ির, এবং দাম ও মাইলেজ সঠিক। আপনার নয় এমন গাড়ির তালিকা দেওয়া, বা বিভ্রান্তিকর তথ্যসহ, আপনার অ্যাকাউন্ট স্থগিত করতে পারে — এবং Borghi প্রশাসন যেকোনো লঙ্ঘনকারী তালিকা লুকায় বা মুছে দেয়। মালিকানা হস্তান্তর আনুষ্ঠানিকভাবে ট্রাফিক মহাপরিদপ্তরে হয়।',
  carsPublishBtn:'আমার গাড়ির তালিকা পোস্ট করুন',
  carsPublishToast:'পোস্টিং অ্যাকাউন্ট চালুর সঙ্গে খুলবে — আপনার তালিকা{title} এই আকারে প্রস্তুত, এবং অ্যাকাউন্ট ও ফোন যাচাইকরণের প্রথম চালুতেই আপনি এখান থেকে সত্যিই তা পোস্ট করতে পারবেন। এই সংস্করণ কোনো তালিকা সংরক্ষণ বা প্রকাশ করে না।',
  carsFormNote:'ফর্ম পূরণ ও ছবি বেছে নেওয়া এখানে শুধু চেষ্টা করার জন্য কাজ করে — আসল পোস্টিং অ্যাকাউন্ট চালুর সঙ্গে খুলবে, এবং এই সংস্করণ থেকে কোনো তালিকা সংরক্ষণ বা প্রকাশ হয় না।',
  carsBuyerTip:'<b>ক্রেতার জন্য পরামর্শ:</b> কোনো ব্যক্তির কাছ থেকে গাড়ি কেনার আগে, প্রত্যয়িত পরীক্ষা কেন্দ্রে তা পরীক্ষা করুন এবং "গাড়ি শোরুম" বিভাগে থাকা অফিসিয়াল ট্রাফিক মহাপরিদপ্তর সেবা দিয়ে তার রেকর্ড ও দুর্ঘটনা যাচাই করুন — Borghi শুধু একটি তালিকা বোর্ড এবং ব্যক্তিদের তালিকাভুক্ত গাড়ির অবস্থা বা দামের গ্যারান্টি দেয় না।',
  feedTitle:'{sec} ফিড',
  feedEmpty:'এই বিভাগে এখনো কোনো পোস্ট নেই — এই বিভাগের ব্যবসাগুলোর সর্বশেষ খবর ও অফার এখানে দেখা যাবে, যাচাইকৃতগুলো সবার আগে',
  feedEmptySoon:'অ্যাকাউন্ট চালু হলেই পোস্ট করা যাবে',
  insTitle:'গাড়ি বীমা', insTileSub:'গাড়ি বীমা — সব কোম্পানি তাদের অফিসিয়াল লিঙ্কসহ',
  insIntro:'Borghi-এর বিনামূল্যের লিঙ্কিং সেবা — বাহরাইনের সব গাড়ি বীমা কোম্পানি তাদের সরাসরি অফিসিয়াল লিঙ্কসহ। কোট, কেনা ও নবায়ন বীমা কোম্পানির কাছেই হয়, এবং Borghi বীমা বিক্রি করে না।',
  insHowTitle:'সেবাটি কীভাবে কাজ করে?', insBadge:'বিনামূল্যের লিঙ্কিং সেবা',
  insHow1:'আপনার উপযুক্ত বীমা কোম্পানি বেছে নিন এবং "অফিসিয়াল ওয়েবসাইট" চাপুন — আপনি সরাসরি কোম্পানির নিজের গাড়ি বীমা পেজে যান এবং তার সঙ্গেই এগিয়ে যান: কোট, কেনা, নবায়ন ও দাবি, কোনো মধ্যস্থতাকারী ছাড়াই।',
  insHow2:'Borghi শুধু আপনাকে যুক্ত করে — আপনার ডেটা, পলিসি ও পেমেন্ট সবই সরাসরি বীমা কোম্পানির কাছে থাকে, এবং Borghi সেগুলো দেখে না বা সংরক্ষণ করে না।',
  insG_buy:'অনলাইনে কিনুন ও নবায়ন করুন', insG_buyD:'সবকিছু কোম্পানির কাছেই সম্পন্ন করুন: কোট, কেনা ও নবায়ন অনলাইনে।',
  insG_online:'কোট ও তথ্য — অনলাইন সেবাসহ', insG_onlineD:'অফিসিয়াল গাড়ি বীমা পেজ; কিছু কেনা বা নবায়ন সেবা অনলাইনে পাওয়া যায়, প্রতিটি কার্ডে উল্লেখ আছে।',
  insG_info:'তথ্যের পেজ — কোম্পানির সঙ্গে যোগাযোগ করুন', insG_infoD:'অফিসিয়াল পেজ থেকে কভারেজ সম্পর্কে জানুন; কেনা কোম্পানির সঙ্গে সরাসরি যোগাযোগ করে হয়।',
  insG_site:'শুধু অফিসিয়াল ওয়েবসাইট', insG_siteD:'এই দুটি কোম্পানি বাহরাইনে গাড়ি বীমার জন্য নিবন্ধিত, কিন্তু তাদের এখনো আলাদা গাড়ির পেজ নেই — বোতামটি শুধু অফিসিয়াল ওয়েবসাইট খোলে।',
  insTypeTakaful:'তাকাফুল', insTypeConv:'প্রচলিত', insSiteOnly:'শুধু অফিসিয়াল ওয়েবসাইট', insOfficialSite:'অফিসিয়াল ওয়েবসাইট',
  insBuyNew:'নতুন পলিসি কিনুন', insRenew:'বীমা নবায়ন করুন', insRenewAppUIC:'UIC অ্যাপে নবায়ন', insNoRenew:'অনলাইন নবায়ন নেই — কোম্পানির সঙ্গে যোগাযোগ করুন',
  insAboutList:'<b>তালিকা সম্পর্কে:</b> এতে বাহরাইনে কর্মরত সব গাড়ি বীমা কোম্পানি অন্তর্ভুক্ত — বাহরাইন কেন্দ্রীয় ব্যাংকের রেজিস্টার ও বাহরাইন বীমা সমিতির তালিকা অনুযায়ী — 13টি কোম্পানি যাদের অফিসিয়াল লিঙ্ক 26 ডিসেম্বর 2026-এ যাচাই করা হয়েছে। এদের মধ্যে দুটির (Medgulf Takaful ও Orient) এখনো আলাদা বাহরাইনি গাড়ি বীমা পেজ নেই, তাই তাদের বোতাম শুধু কোম্পানির অফিসিয়াল ওয়েবসাইট খোলে, যেমন তাদের কার্ডে উল্লেখ আছে।',
  dlTitle:'গাড়ির ডিলারশিপ',
  dlIntro:'বাহরাইনের অফিসিয়াল গাড়ির ডিলারশিপের সম্পূর্ণ ডিরেক্টরি — প্রতিটি ডিলারশিপ তার ব্র্যান্ড, এলাকা ও অফিসিয়াল ওয়েবসাইটসহ। আপনার ব্র্যান্ড বেছে «অফিসিয়াল ওয়েবসাইট» চাপুন — সরাসরি ডিলারশিপের নিজের সাইটে পৌঁছে যাবেন।',
  dlSearchPh:'ব্র্যান্ড (Toyota, Nissan…) বা ডিলারশিপের নাম খুঁজুন…',
  dlCount:'{n}টি ডিলারশিপ',
  dlNoResults:'আপনার অনুসন্ধানের সঙ্গে কোনো ডিলারশিপ মিলছে না — অন্য ব্র্যান্ড বা ডিলারশিপের নাম চেষ্টা করুন।',
  dlNote:'<b>এই ডিরেক্টরি সম্পর্কে:</b> Borghi-র বিনামূল্যের লিংক সেবা — কেনা, স্পেয়ার পার্টস, সার্ভিসিং ও সব লেনদেন সরাসরি আপনার ও ডিলারশিপের মধ্যে তার অফিসিয়াল ওয়েবসাইটে হয়; Borghi ডিলারশিপের গাড়ি বা পার্টস বিক্রি করে না এবং আপনার লেনদেনে পক্ষ নয়। নাম ও লিঙ্ক ডিলারশিপগুলোর নিজেদের প্রকাশিত অনুযায়ী (26 ডিসেম্বর 2026-এ যাচাই করা)।',
  dlNoteLincoln:'Lincoln Ford Bahrain-এর নিজের ওয়েবসাইটেই উপস্থাপিত — তার আলাদা বাহরাইন ওয়েবসাইট নেই।',
  dlNoteGeely:'Aloula Motors হলো Geely ও Riddara-র অফিসিয়াল শোরুম, আর First Motors (একই Alzayani গ্রুপের) গ্রুপের ব্র্যান্ডের মধ্যে Geely ও Riddara তালিকাভুক্ত করে।',
  dlNoDealer:'যেসব ব্র্যান্ডের বাহরাইনে এখন অফিসিয়াল ডিলার নেই — শুধু ব্যক্তিগত আমদানি: Tesla, NIO, Lucid, Daihatsu।',
  capBKIC:'অনলাইনে কিনুন ও নবায়ন করুন — কোম্পানির পেজ থেকে তাৎক্ষণিক কোট ও দ্রুত নবায়ন',
  capSolidarity:'অনলাইনে কিনুন ও নবায়ন করুন — কোম্পানির ওয়েবসাইট ও অ্যাপ থেকে নতুন পলিসি বা নবায়ন',
  capGIGGulf:'অনলাইনে কিনুন ও নবায়ন করুন — কোম্পানির ওয়েবসাইট থেকে তাৎক্ষণিক কোট, পেমেন্ট ও নবায়ন',
  capSNIC:'অনলাইনে কিনুন ও নবায়ন করুন — কোম্পানির ওয়েবসাইট থেকে নতুন পলিসি ইস্যু বা নবায়ন',
  capUIC:'অনলাইনে কিনুন — কোম্পানির ওয়েবসাইটটাই গাড়ি বীমা কেনার পোর্টাল',
  capLIVA:'কোম্পানির পেজ থেকে কয়েক মিনিটে অনলাইনে কোট চান',
  capTakafulIntl:'কভারেজ তথ্যের পেজ — কেনা ও নবায়ন কোম্পানির ওয়েবসাইট ও অ্যাপে অনলাইনে হয়, কোম্পানির ঘোষণা অনুযায়ী',
  capNewIndia:'পলিসির তথ্যের পেজ — অনলাইনে কেনা ও নবায়ন কোম্পানির ওয়েবসাইটের হোমপেজে ঘোষিত',
  capDamana:'কভারেজ তথ্যের পেজ — বাহরাইনের জন্য কোম্পানির ঘোষণা অনুযায়ী আলাদা কেনা ও নবায়ন পোর্টাল আছে',
  capArabia:'তথ্যের পেজ — কোট কোম্পানির কাছে সরাসরি যোগাযোগ ফর্ম বা ফোনে পাওয়া যায়',
  capGulfUnion:'কভারেজ প্যাকেজের বিস্তারিত তথ্যের পেজ — যোগাযোগ ও কেনা কোম্পানির কাছে সরাসরি',
  capMedgulf:'শুধু অফিসিয়াল ওয়েবসাইট — এখনো আলাদা গাড়ি বীমা পেজ নেই',
  capOrient:'শুধু অফিসিয়াল ওয়েবসাইট — কোম্পানি গ্রুপের ওয়েবসাইট; এখনো আলাদা বাহরাইনি গাড়ি বীমা পেজ নেই',
  verified:'✓ যাচাইকৃত', openNow:'এখন খোলা',
  feedSub:'বাহরাইনে আপনার গাড়ির সবকিছু, এক প্ল্যাটফর্মে',
  feedBody:'শুধু বুকিং নয়.. বের হওয়ার আগে গাড়ি, পার্ট আর গ্যারেজ দেখে নিন। গ্যারেজ, স্ক্র্যাপ, পার্টস, শোরুম, টো ট্রাক ও ব্যবসায়িক স্থান — সব এক জায়গায়।',
  newArrivals:'নতুন এসেছে', garageWord:'গ্যারেজ',
  acBody:'আমেরিকান, জার্মান ও জাপানি গাড়ির কম্পিউটার চেক ও প্রোগ্রামিং: ECU, SRS, TPMS ও চাবি প্রোগ্রামিং।',
  garagePage:'গ্যারেজ পেজ', whatsapp:'WhatsApp',
  waGreetingAC:'হ্যালো, আমার গাড়ির কম্পিউটার চেক/প্রোগ্রামিং দরকার',
  sectionsTitle:'বিভাগসমূহ',
  activeNowPart:'{n} সক্রিয় এখন • ', registeredOnPlatform:'{n} প্ল্যাটফর্মে নিবন্ধিত', registeredShort:'{n} নিবন্ধিত',
  feedNote:'দৃশ্যমান ব্যবসাগুলো সেগুলোই যারা প্ল্যাটফর্মে নিবন্ধিত এবং যাদের মালিকরা শর্ত মেনেছেন (ব্যাজ ছাড়া), অথবা আমাদের সাথে যাচাই সম্পন্ন করেছেন (✓ যাচাইকৃত) — তাই কিছু বিভাগে এখনো কোনো ব্যবসা নাও দেখা যেতে পারে; ব্যবসা যোগ দেওয়ার সাথে সাথে আসতে থাকবে (নিবন্ধন আপাতত প্ল্যাটফর্ম টিমের মাধ্যমে হয়)। লিস্টিং বিনামূল্যে।',
  emptySec:'এই বিভাগে এখনো কোনো ব্যবসা দৃশ্যমান নয়।<br>আমাদের প্রাথমিক রেজিস্টারে পাবলিক তালিকা থেকে {total}টি ব্যবসা আছে — তাদের মালিকরা এখনো আমাদের কাছে নিবন্ধিত নন এবং তাদের পেজ দেখানো হয় না; পেজ তখনই আসে যখন মালিক নিবন্ধন করে শর্ত মেনে নেন (ব্যাজ ছাড়া — নিবন্ধন আপাতত প্ল্যাটফর্ম টিমের মাধ্যমে হয়; স্ব-নিবন্ধন অ্যাকাউন্ট পর্বের সাথে খুলবে) অথবা আমাদের সাথে যাচাই সম্পন্ন করেন (✓ যাচাইকৃত)। লিস্টিং বিনামূল্যে।',
  emptyCat:'"{cat}"-এ এখনো কোনো ব্যবসা দৃশ্যমান নয় — আমাদের প্রাথমিক রেজিস্টারে পাবলিক তালিকা থেকে {n}টি ব্যবসা আছে যাদের মালিকরা এখনো আমাদের কাছে নিবন্ধিত নন; পেজ তখনই আসে যখন মালিক নিবন্ধন করেন (ব্যাজ ছাড়া — আপাতত প্ল্যাটফর্ম টিমের মাধ্যমে) অথবা আমাদের সাথে যাচাই সম্পন্ন করেন (✓ যাচাইকৃত)। লিস্টিং বিনামূল্যে।',
  carsArrived:'স্ক্র্যাপে আসা গাড়ি',
  noCars:'সক্রিয় স্ক্র্যাপ ইয়ার্ড থেকে এখনো কোনো আসা গাড়ি প্রকাশিত হয়নি।',
  broadcastBtn:'পার্টের অনুরোধ পাঠান',
  spacesIntro:'ব্যবসার ধরন বেছে নিন — প্রতিটি স্থান তার বিভাগ অনুযায়ী ব্যবসার অবস্থান ও তার সেবাগুলো বিস্তারিত দেখায়।',
  p_section:'বিভাগ', p_area:'এলাকা', p_address:'ঠিকানা', p_specialties:'বিশেষত্ব',
  p_carMakes:'গাড়ির ধরন', p_category:'ক্যাটাগরি', p_services:'সেবা', p_brands:'ব্র্যান্ড',
  p_sells:'বিক্রি করে', p_truck:'টো ট্রাকের ধরন', p_24h:'২৪ ঘণ্টা খোলা', p_hours:'কর্মঘণ্টা', p_phone:'ফোন',
  yes:'হ্যাঁ', closedPrefix:'বন্ধ: ',
  servicesTitle:'সেবা', productsTitle:'পার্টস ও পণ্য', priceLine:'দাম: {p} BHD',
  profileNote:'পেমেন্ট সরাসরি ব্যবসার সাথেই হয় (BenefitPay / ট্রান্সফার / নগদ / POS) — প্ল্যাটফর্ম কখনো কার্ডের তথ্য সংগ্রহ করে না।',
  badgeLinkQ:'"যাচাইকৃত" ব্যাজ মানে কী?',
  call:'কল করুন', sendRequest:'অনুরোধ / বুকিং পাঠান',
  resultsFor:'"{q}"-এর ফলাফল', matchingParts:'মিলে যাওয়া পার্টস', srchSections:'বিভাগ ও ডিরেক্টরি', srchBiz:'ব্যবসা', srchInsurers:'বীমা কোম্পানি', atWord:'এখানে:',
  noResults:'এখনো কোনো আনুষ্ঠানিকভাবে প্রকাশিত ফলাফল আপনার অনুসন্ধানের সাথে মিলছে না।<br>"পার্টের অনুরোধ পাঠান" চেষ্টা করুন — এই সংস্করণে আপনার অনুরোধ আপনার ডিভাইসে সংরক্ষিত হয়; স্ক্র্যাপ ইয়ার্ডগুলোতে আসল ব্রডকাস্ট ও তাদের উত্তর প্ল্যাটফর্ম সার্ভার চালু হলে কাজ করবে।',
  myTitle:'আমার অনুরোধ',
  myNote:'এই প্রথম সংস্করণে অনুরোধগুলো শুধু আপনার ডিভাইসে সংরক্ষিত হয় এবং ব্যবসার কাছে শুধু WhatsApp-এর মাধ্যমেই পৌঁছায়। প্ল্যাটফর্ম সার্ভার চালু হলে অনুরোধ ও ইন-অ্যাপ চ্যাট পুরোপুরি কাজ করবে।',
  myEmpty:'এখনো কোনো সংরক্ষিত অনুরোধ নেই।',
  kindRequest:'অনুরোধ / বুকিং', kindBroadcast:'পার্ট অনুরোধ ব্রডকাস্ট',
  payTitle:'পেমেন্ট',
  payBody:'Borghi-তে পেমেন্ট সরাসরি আপনার ও ব্যবসার মধ্যে হয়, আপাতত প্ল্যাটফর্মে কোনো পেমেন্ট-গেটওয়ে ফি নেই:',
  payBenefit:'BenefitPay', payTransfer:'ব্যাংক ট্রান্সফার', payTransferVal:'ব্যবসার বিবরণ অনুযায়ী',
  payCash:'নগদ', payCashVal:'ডেলিভারির সময়', payPOS:'POS', payPOSVal:'ব্যবসার কাছে কার্ড মেশিন',
  payNote:'ইন-অ্যাপ পেমেন্ট উপলব্ধ নয়: Borghi-তে কোনো অন্তর্নির্মিত পেমেন্ট গেটওয়ে নেই, এবং পেমেন্ট সবসময় উপরের পদ্ধতিগুলোতে সরাসরি আপনার ও ব্যবসার মধ্যেই হয়। প্ল্যাটফর্ম কখনো কার্ডের তথ্য সংগ্রহ বা সংরক্ষণ করে না।',
  about1:'<b>Borghi | برغي</b> — একটি বাহরাইনি প্ল্যাটফর্ম যা আপনার গাড়ির সব প্রয়োজন এক জায়গায় আনে: গ্যারেজ ও ওয়ার্কশপ, স্ক্র্যাপ ইয়ার্ড, নতুন ও পুরনো অটো পার্টস, গাড়ির শোরুম, টো ট্রাক, এবং সব ধরনের গাড়ি ব্যবসার স্থান।',
  about2:'আমাদের স্লোগান: "শুধু বুকিং নয়.. বের হওয়ার আগে গাড়ি, পার্ট আর গ্যারেজ দেখে নিন।"',
  about3:'Borghi-তে দেখা যাওয়া বিনামূল্যে এবং কোনো স্বাক্ষর লাগে না: ব্যবসার মালিক নিবন্ধন করেন, তার তথ্য ও ছবি যোগ করেন এবং ব্যাজ ছাড়া দেখা যান (অ্যাপে স্ব-নিবন্ধন অ্যাকাউন্ট পর্বের সাথে খুলবে; নিবন্ধন আপাতত প্ল্যাটফর্ম টিমের মাধ্যমে হয়); "✓ যাচাইকৃত" ব্যাজ তখনই মেলে যখন আমরা তার প্রাঙ্গণে গিয়ে দেখা করি, একমত হই এবং যাচাইয়ের শর্তে স্বাক্ষর করি।',
  contact:'যোগাযোগ', aboutBtn:'আমরা ব্যবসাগুলো কীভাবে যাচাই করি?',
  vTitle:'আমরা কীভাবে যাচাই করি?',
  vIntro1:'<b>Borghi-র মডেল — দুটি স্তর:</b> Borghi-তে লিস্টিং <b>বিনামূল্যে এবং কোনো স্বাক্ষর লাগে না</b>: ব্যবসার মালিক নিবন্ধন করে তার তথ্য ও ছবি যোগ করতে পারেন এবং গ্রাহকদের অনুরোধ পেতে পারেন — <b>ব্যাজ ছাড়া</b> দেখা যাবে (অ্যাপে স্ব-নিবন্ধন অ্যাকাউন্ট পর্বের সাথে খুলবে; নিবন্ধন আপাতত প্ল্যাটফর্ম টিমের মাধ্যমে হয়)। "✓ যাচাইকৃত" ব্যাজ তখনই মেলে যখন <b>আমরা নিজে তার প্রাঙ্গণে গিয়ে তার সাথে দেখা করি, সব বিষয়ে একমত হই এবং তার সাথে যাচাইয়ের শর্তে স্বাক্ষর করি</b>।',
  vIntro2:'Borghi আপাতত সম্পূর্ণ বিনামূল্যে — ব্যবসা বা গ্রাহকদের জন্য কোনো নিবন্ধন বা সাবস্ক্রিপশন ফি নেই, এবং পেমেন্ট সবসময় সরাসরি গ্রাহক ও ব্যবসার মধ্যেই হয়।',
  vTiersTitle:'দুটি স্তর সংক্ষেপে',
  vTier1:'<b>1 — নিবন্ধিত ব্যবসা (ব্যাজ ছাড়া):</b> নিবন্ধন করেছেন এবং শর্তাবলী ও গোপনীয়তা নীতি মেনেছেন — যার মধ্যে আছে যে <b>তার ফোন নম্বর সবার কাছে প্রকাশ্যে দেখা যাবে</b> — এবং নিজের তথ্য, ছবি ও সেবা যোগ করেছেন। তিনি যা প্রকাশ করেন তার সঠিকতার দায়িত্ব তারই, এবং প্ল্যাটফর্ম এখনো তার মাঠ-পর্যায়ের পর্যালোচনা করেনি।',
  vTier2:'<b>2 — যাচাইকৃত ব্যবসা "✓":</b> যাচাই শুরু হয় ব্যবসা থেকেই: তিনি যাচাইয়ের অনুরোধ করেন এবং আমাদের কাছে তার অবস্থান ও ব্যবসার নাম পাঠান (আপাতত প্ল্যাটফর্ম টিমের মাধ্যমে, এবং অ্যাকাউন্ট পর্ব চালু হলে অ্যাপের ভিতর থেকে); তারপর আমরা নিজে তার প্রাঙ্গণে গিয়ে দেখা করি, তার তথ্য বাস্তবের সাথে মিলিয়ে দেখি, সব বিষয়ে একমত হই — যার মধ্যে আমাদের মাধ্যমে আসা কাজে প্ল্যাটফর্মের শতাংশও আছে — এবং তার সাথে যাচাইয়ের শর্তে স্বাক্ষর করি। তখন <b>আমরা আমাদের পক্ষ থেকে ব্যাজটি সক্রিয় করি</b> যাতে তা তার নামের পাশে দেখা যায় — সক্রিয়করণ শুধু প্ল্যাটফর্মের হাতে, এবং ব্যবসার মালিক নিজে কখনো কিছু সক্রিয় করেন না।',
  vWhyTitle:'আপনার ব্যবসা যাচাই করবেন কেন?',
  vWhyIntro:'যাচাই আপনার মৌলিক বিষয়গুলো বদলায় না: আপনার ব্যবসা তার পূর্ণ পেজসহ দেখা যায় এবং যাচাই হোক বা না হোক অনুরোধ পায় (ইন-অ্যাপ চ্যাট অ্যাকাউন্ট পর্বের সাথে খুলবে)। যাচাই <b>মৌলিকের উপর যোগ করে</b> এমন সুবিধা যা শুধু যাচাইকৃত ব্যবসারাই পায় — এবং এটি প্রতিটি বিভাগের প্রতিটি বিক্রেতা ব্যবসার ক্ষেত্রে প্রযোজ্য: গ্যারেজ, স্ক্র্যাপ ইয়ার্ড, পার্টস দোকান, শোরুম, টো ট্রাক, বা যেকোনো ব্যবসায়িক স্থান:',
  rowBadgeK:'ব্যাজ', rowBadgeV:'যাচাইকৃত: সব জায়গায় আপনার নামের পাশে "✓ যাচাইকৃত" • অযাচাইকৃত: কোনো ব্যাজ নেই',
  rowVisK:'দৃশ্যমানতা', rowVisV:'যাচাইকৃত: বিভাগের তালিকা ও অনুসন্ধানে অগ্রাধিকার + ফিডে যাচাইকৃতদের জন্য বিশেষ স্থান • অযাচাইকৃত: মানক ক্রমে পূর্ণ মৌলিক দৃশ্যমানতা',
  rowChatK:'যোগাযোগ', rowChatV:'যাচাইকৃত: আপনার প্রোফাইলে সরাসরি WhatsApp লিংক (একটি অতিরিক্ত ব্যক্তিগত চ্যানেল) + অ্যাকাউন্ট পর্ব চালু হলে ব্যক্তিগত ইন-অ্যাপ চ্যাট • অযাচাইকৃত: চালু হলে ইন-অ্যাপ চ্যাট',
  rowCouponsK:'কুপন ও অফার', rowCouponsV:'যাচাইকৃত: আপনার ড্যাশবোর্ড থেকে গ্রাহকদের জন্য জারি করুন • অযাচাইকৃত: উপলব্ধ নয়',
  rowSupportK:'সতর্কতা ও সহায়তা', rowSupportV:'যাচাইকৃত: প্রতিটি অনুরোধে তাৎক্ষণিক সতর্কতা + অগ্রাধিকার সহায়তা • অযাচাইকৃত: মানক সতর্কতা ও সহায়তা',
  vWhyNote:'ব্যাজটি বর্তমান বিল্ড থেকেই কাজ করে, এবং বাকি সুবিধাগুলো Borghi অ্যাকাউন্ট ও তার সার্ভার চালুর সাথে ধাপে ধাপে খুলবে — আরও ব্যবসা প্রকাশিত হলে দৃশ্যমানতার অগ্রাধিকার সক্রিয় হবে। আর ব্যাজ না থাকা কোনো মৌলিক অধিকার কেড়ে নেয় না: দৃশ্যমানতা, অনুরোধ ও ইন-অ্যাপ চ্যাট প্রতিটি নিবন্ধিত ব্যবসার অধিকার। এই বিভাজন শুধু বিক্রেতা ব্যবসার জন্য — গ্রাহক একজন ব্রাউজার ও সেবা-অনুরোধকারী, দুটি স্তরের সম্পূর্ণ বাইরে।',
  vJourneyTitle:'যাচাই অনুরোধের যাত্রা — ধাপে ধাপে',
  vJ1:'<b>1 — অনুরোধ:</b> নিবন্ধিত ব্যবসার মালিক প্ল্যাটফর্ম টিমের মাধ্যমে যাচাইয়ের অনুরোধ করেন (এবং অ্যাকাউন্ট পর্ব চালু হলে অ্যাপের ভিতর থেকে)।',
  vJ2:'<b>2 — পাঠানো:</b> তিনি আমাদের কাছে তার অবস্থান ও ব্যবসার নাম সরাসরি পাঠান — তার অনুরোধ আমাদের কাছে পৌঁছায় এবং লিপিবদ্ধ হয়।',
  vJ3:'<b>3 — পরিদর্শন:</b> আমরা নিজে তার প্রাঙ্গণে গিয়ে দেখা করি এবং নিশ্চিত হই যে তার তথ্য ও ছবি বাস্তবের সাথে মেলে।',
  vJ4:'<b>4 — সমঝোতা ও স্বাক্ষর:</b> আমরা সব বিষয়ে একমত হই — যার মধ্যে প্ল্যাটফর্মের শতাংশও আছে — এবং যাচাইয়ের শর্তে স্বাক্ষর করি।',
  vJ5:'<b>5 — আমাদের পক্ষ থেকে সক্রিয়করণ:</b> আমরা আমাদের পক্ষ থেকে তার জন্য "✓ যাচাইকৃত" ব্যাজ সক্রিয় করি, যাতে তিনি সবার কাছে যাচাইকৃত হিসেবে দেখা যান — এবং ব্যাজ সক্রিয় বা স্থগিত করা শুধু প্ল্যাটফর্মের হাতেই থাকে।',
  vBadgeTitle:'"যাচাইকৃত" ব্যাজ মানে কী?',
  vBadge1:'এর মানে প্ল্যাটফর্ম নিজে এই ব্যবসাটি পরিদর্শন করেছে, তার সাথে একমত হয়েছে ও স্বাক্ষর করেছে, এবং যাচাইয়ের সময় তার পেজের তথ্য আমাদের পর্যালোচনা পেয়েছে।',
  vBadge2:'সততার সাথে: ব্যাজটি পরিদর্শন ও স্বাক্ষরিত সমঝোতা প্রমাণ করে; এটি কাজের মানের রেটিং নয়, তার গ্যারান্টিও নয় — মানের রেটিং পরে আসবে শুধুমাত্র প্ল্যাটফর্মের মাধ্যমে সত্যিকারের সম্পন্ন অনুরোধ থেকে, এবং সত্যিকারের ঘটে যাওয়া অনুরোধ ছাড়া কোনো রেটিং প্রকাশিত হবে না। আর ব্যাজ না থাকা মানে ব্যবসাটি খারাপ নয়; মানে শুধু এই যে এটি স্ব-নিবন্ধিত এবং যাচাই সম্পন্ন করেনি বা চায়নি।',
  vBadgeNote:'কোনো ব্যবসা যদি দাবি করে সে "Borghi দ্বারা যাচাইকৃত" অথচ অ্যাপের ভিতরে তার নামের পাশে ব্যাজ না দেখেন, তাহলে সে যাচাইকৃত নয় — ব্যাজ শুধু প্ল্যাটফর্ম থেকেই আসে।',
  vNumbers:'<b>আজকের সংখ্যা, সততার সাথে:</b> আমাদের প্রাথমিক প্ল্যাটফর্ম রেজিস্টারে {total}টি ব্যবসা আছে যা আমরা পাবলিক তালিকা থেকে সংগ্রহ করেছি — তাদের মালিকরা <b>আমাদের কাছে নিবন্ধিত বিক্রেতা নন</b> এবং তাদের পেজ দেখানো হয় না; কোনো ব্যবসা তখনই দেখা যায় যখন তার মালিক নিজে নিবন্ধন করে শর্ত মেনে নেন (ব্যাজ ছাড়া দেখা যায়), অথবা আমাদের সাথে যাচাই সম্পন্ন করেন (ব্যাজসহ দেখা যায়)। বর্তমানে প্রকাশিত: {pub}।',
  vJoin:'<b>ব্যবসার মালিক এবং যোগ দিতে চান?</b> যোগদান বিনামূল্যে: অ্যাপে স্ব-নিবন্ধন Borghi অ্যাকাউন্ট চালুর সাথে খুলবে, এবং নিবন্ধনের পর যাচাইয়ের অনুরোধ অ্যাপের ভিতর থেকেই করা যাবে। এখন থেকে, যাচাইয়ের অনুরোধ বা প্রশ্নের জন্য, নিচের ইমেইলে আপনার ব্যবসার নাম ও অবস্থান পাঠান — আমরা গিয়ে দেখা করে একমত হব, এবং স্বাক্ষরের পর আমাদের পক্ষ থেকে আপনার ব্যাজ সক্রিয় করে দেব:',
  f_reqTitle:'অনুরোধ / বুকিং — {name}', f_name:'নাম', f_phone:'ফোন নম্বর',
  f_car:'আপনার গাড়ি (ধরন, মডেল, বছর)', f_need:'আপনার কী দরকার?',
  f_reqNote:'অনুরোধটি আপনার ডিভাইসে সংরক্ষিত হবে এবং সরাসরি পাঠাতে ব্যবসার WhatsApp খুলবে — পূর্ণ ইন-অ্যাপ চ্যাট প্ল্যাটফর্ম সার্ভার চালুর সাথে আসবে।',
  f_sendReq:'সংরক্ষণ করুন ও WhatsApp-এ পাঠান', cancel:'বাতিল',
  f_bTitle:'পার্টের অনুরোধ পাঠান', f_part:'পার্টের নাম', f_notes:'নোট',
  f_bNote:'এই সংস্করণে ব্রডকাস্টটি আপনার ডিভাইসে সংরক্ষিত হয়। সব সক্রিয় স্ক্র্যাপ ইয়ার্ডে আসল ব্রডকাস্ট ও তাদের উত্তর প্ল্যাটফর্ম সার্ভার চালু হলে কাজ করবে।',
  f_sendB:'ব্রডকাস্ট সংরক্ষণ করুন',
  f_privLine:'এই ফর্মটি পাঠিয়ে আপনি আপনার ডেটা পরিচালনায় সম্মত হচ্ছেন যেমন বর্ণিত আছে',
  reqDetails:'{name} ({phone})-এর অনুরোধ — গাড়ি: {car} — প্রয়োজন: {need}',
  bDetails:'পার্ট: {part} — গাড়ি: {car} — {name} ({phone}) {notes}',
  waGreet:'হ্যালো {name}, {details}',
  toastSaved:'আপনার অনুরোধ আপনার ডিভাইসে সংরক্ষিত হয়েছে', partRequestDefault:'পার্টের অনুরোধ', customerWord:'গ্রাহক',
},
ur: {
  docTitle:'Borghi | برغي',
  brandTag:'آپ کی گاڑی کو جو کچھ بھی چاہیے.. ہمارے پاس موجود ہے',
  drawerTag:'بحرین کا کار پلیٹ فارم',
  drawerFoot:'ادائیگی براہِ راست ہر کاروبار کو: BenefitPay / بینک ٹرانسفر / نقد / POS',
  menu:'مینیو',
  search:'تلاش',
  language:'زبان',
  searchPh:'پارٹ، گیراج، سروس تلاش کریں…',
  nav_feed:'فیڈ',
  pressBackExit:'باہر نکلنا چاہتے ہیں؟ دوبارہ بیک دبائیں',
  nav_garages:'گیراج',
  nav_scrap:'اسکریپ',
  nav_more:'مزید',
  langMore:'مزید',
  installTitle:'برغي ایپ اپنی اسکرین پر لگائیں',
  installText:'برغي کو کسی بھی ایپ کی طرح کھولیں — نہ اسٹور، نہ ڈاؤن لوڈ',
  installBtn:'برغي انسٹال کریں',
  installIosText:'برغي لگانے کے لیے: براؤزر میں «شیئر» بٹن دبائیں، پھر «ہوم اسکرین پر شامل کریں» منتخب کریں۔',
  installClose:'بند کریں',
  notifyTitle:'برغي ایپ جلد اسٹورز پر آ رہی ہے',
  notifyText:'اپنا فون نمبر یا ای میل چھوڑیں — جیسے ہی ایپ ایپ اسٹور اور گوگل پلے پر آئے گی، ہم آپ کو مطلع کریں گے۔',
  notifyBtn:'لانچ پر مطلع کریں',
  d_search:'متحدہ پارٹ تلاش',
  d_broadcast:'پارٹ کی درخواست اسکریپ یارڈز کو بھیجیں',
  d_my:'اس ڈیوائس پر میری درخواستیں',
  d_pay:'ادائیگی',
  d_about:'Borghi کے بارے میں',
  d_verify:'ہم تصدیق کیسے کرتے ہیں؟',
  d_privacy:'رازداری کی پالیسی',
  d_terms:'استعمال کی شرائط',
  privTitle:'رازداری کی پالیسی',
  termsTitle:'استعمال کی شرائط',
  vStageNote:'لانچ مرحلے کی اطلاع: ایپ میں خود رجسٹریشن، ایپ سے تصدیق کی درخواست، ان ایپ چیٹ، اور تصدیق شدہ کاروباروں کے کوپن — یہ سب آئندہ اکاؤنٹس مرحلے کے ساتھ کھلیں گے۔ فی الحال شمولیت اور تصدیق کی درخواستیں پلیٹ فارم ٹیم کے ذریعے ہوتی ہیں۔',
  privBody:'آخری تازہ کاری: 2026-12-20<br><br><b>۱) کوئی اکاؤنٹ نہیں، کوئی سائن اپ نہیں:</b> ایپ اکاؤنٹ یا پاس ورڈ بنائے بغیر مکمل کام کرتی ہے، اور ہم کوئی رجسٹریشن ڈیٹا جمع نہیں کرتے۔<br><br><b>۲) آپ کی درخواستیں آپ کے ڈیوائس پر ہی رہتی ہیں:</b> جو کچھ آپ درخواست/بکنگ فارموں اور «پارٹ کی درخواست بھیجیں» فارم میں لکھتے ہیں (نام، فون نمبر، آپ کی گاڑی، اور آپ کی ضرورت) وہ صرف آپ کے اپنے ڈیوائس پر ایپ کے اندر «میری درخواستیں» میں محفوظ ہوتا ہے — اس ریلیز میں کوئی پلیٹ فارم سرور یہ ڈیٹا وصول یا محفوظ نہیں کرتا۔<br><br><b>۳) WhatsApp سے بھیجنا آپ خود کرتے ہیں:</b> جب آپ WhatsApp بٹن دباتے ہیں تو WhatsApp آپ کی درخواست پہلے سے لکھی ہوئی کھلتی ہے اور آپ اسے اپنی پسند کے کاروبار کو بھیجتے ہیں؛ جب آپ WhatsApp میں ہوں تو WhatsApp/Meta کی رازداری پالیسی لاگو ہوتی ہے۔ کال بٹن براہِ راست آپ کی فون ایپ کھولتے ہیں — کوئی رابطہ Borghi کے ذریعے نہیں ہوتا۔<br><br><b>۴) کاروباری ڈیٹا:</b> ہم وہ کاروباری معلومات دکھاتے ہیں جو عوامی طور پر درج ہیں (تجارتی نام، کاروبار کی قسم، خدمات، قیمتیں جیسا کہ کاروبار فراہم کرتا ہے، علاقہ، اور اشتہار شدہ کاروباری رابطہ نمبر)۔ رجسٹرڈ کاروبار شرائط کے تحت قبول کرتے ہیں کہ ان کا نمبر عوامی طور پر دکھایا جائے گا، اور کوئی بھی کاروبار ہم سے رابطہ کر کے اپنے ڈیٹا میں ترمیم یا اسے ہٹانے کی درخواست کر سکتا ہے۔<br><br><b>۵) ادائیگیاں:</b> ادائیگی آپ کے اور کاروبار کے درمیان براہِ راست، ایپ سے باہر ہوتی ہے (BenefitPay / بینک ٹرانسفر / نقد / POS) — ہم کبھی کوئی کارڈ یا الیکٹرانک ادائیگی کا ڈیٹا جمع، پراسیس یا محفوظ نہیں کرتے۔<br><br><b>۶) ہم کیا نہیں کرتے:</b> کوئی اشتہار نہیں، کوئی اشتہاری ٹریکنگ نہیں، ڈیٹا کی فروخت نہیں، مارکیٹنگ کے لیے اشتراک نہیں۔ ہم آپ کے رابطوں، تصاویر یا مقام تک رسائی کی اجازت نہیں مانگتے — ایپ کی واحد اجازت انٹرنیٹ ہے، جو آپ کے خود منتخب کردہ بیرونی لنکس کھولنے کے لیے استعمال ہوتی ہے۔<br><br><b>۷) برقرار رکھنا اور حذف کرنا:</b> ایپ کے اندر محفوظ ڈیٹا صرف آپ کے ڈیوائس پر موجود ہے؛ اسے ایپ کا ڈیٹا صاف کر کے یا ایپ اَن انسٹال کر کے حذف کریں، اس سے یہ مستقل طور پر ختم ہو جاتا ہے۔ جو کچھ آپ نے خود WhatsApp سے بھیجا وہ WhatsApp اور وصول کرنے والے کاروبار کے تابع ہے، اور وہاں آپ کی چیٹ سے حذف ہوتا ہے۔<br><br><b>۸) بچے:</b> Borghi بالغوں کے لیے ہے (کار خدمات اور کاروبار) اور بچوں کے لیے نہیں؛ ہم جان بوجھ کر بچوں سے ڈیٹا جمع نہیں کرتے۔<br><br><b>۹) ہم سے رابطہ:</b> ای میل borghi.bh@outlook.com — WhatsApp +973 3645 5224۔<br><br><b>۱۰) تبدیلیاں:</b> اگر ہم کوئی اہم تبدیلی کریں تو ہم اس پالیسی اور اس کی تاریخ کو ایپ کے اندر تازہ کر دیں گے۔',
  termsBody:'<b>۱) پلیٹ فارم کی نوعیت:</b> Borghi بحرین میں کار سروس کاروباروں کو اکٹھا کرنے والا ایک ڈائریکٹری اور واسطہ پلیٹ فارم ہے۔ پلیٹ فارم آپ کے اور کسی کاروبار کے درمیان ہونے والے کسی معاہدے، سروس یا ادائیگی کا فریق نہیں ہے اور نہ ہی اس کی ضمانت دیتا ہے۔<br><br><b>۲) مواد اور ذمہ داری:</b> ہر کاروبار اپنے ڈیٹا، خدمات، قیمتوں، تصاویر اور دستیابی کی درستگی کا تنہا ذمہ دار ہے، جو جیسا کہ کاروبار فراہم کرتا ہے ویسا ہی ہوتا ہے اور اس کی طرف سے بدل سکتا ہے۔<br><br><b>۳) «✓ تصدیق شدہ» بیج:</b> اس کا مطلب صرف یہ ہے کہ ہم نے کاروبار کو اس کے احاطے میں جا کر دیکھا، اس سے اتفاق کیا، اور بیج فعال ہونے کے وقت تصدیق کی شرائط پر دستخط کیے («ہم تصدیق کیسے کرتے ہیں؟» صفحہ دیکھیں) — یہ کسی سروس کے معیار کی ضمانت نہیں ہے۔<br><br><b>۴) رابطہ اور ادائیگی:</b> رابطہ آپ کے اور کاروبار کے درمیان براہِ راست WhatsApp یا کال سے ہوتا ہے، اور ادائیگی براہِ راست اسی کو اس کے دکھائے گئے طریقوں سے ہوتی ہے؛ پلیٹ فارم کوئی رقم اور کوئی کارڈ ڈیٹا وصول نہیں کرتا۔<br><br><b>۵) دکھائے گئے نمبر:</b> کاروباروں کے دکھائے گئے نمبر اشتہار شدہ کاروباری رابطہ نمبر ہیں جو ان کے مالکان کی رضامندی سے رجسٹریشن یا تصدیق کی شرائط کے تحت دکھائے جاتے ہیں۔<br><br><b>۶) قابلِ قبول استعمال:</b> آپ پلیٹ فارم کا غلط استعمال نہیں کر سکتے، کسی کاروبار کی جعلی شناخت نہیں بنا سکتے، اور جعلی درخواستیں نہیں بھیج سکتے؛ ثابت شدہ خلاف ورزی یا درست رپورٹ پر پلیٹ فارم کوئی بھی صفحہ معطل یا ہٹا سکتا ہے۔<br><br><b>۷) اعتراضات اور ہٹانا:</b> کوئی بھی کاروبار یا حقوق رکھنے والا جسے غلط ڈیٹا یا اپنے حقوق کی خلاف ورزی کرنے والا ڈیٹا ملے وہ borghi.bh@outlook.com پر ہم سے رابطہ کر کے اس کا جائزہ، ترمیم یا ہٹانے کی درخواست کر سکتا ہے۔<br><br><b>۸) لانچ مرحلہ:</b> یہ ریلیز اکاؤنٹس کے بغیر کام کرتی ہے؛ خود رجسٹریشن، ان ایپ چیٹ اور اکاؤنٹس آئندہ اکاؤنٹس مرحلے کے ساتھ لانچ ہوں گے، اور اس وقت ان کی تازہ شرائط لاگو ہوں گی۔<br><br><b>۹) نافذ قانون:</b> پلیٹ فارم کا استعمال مملکتِ بحرین کے قوانین کے تابع ہے۔',
  sec_garages:'گیراج اور ورکشاپس',
  sec_scrap:'اسکریپ یارڈز',
  sec_showrooms:'کار شو رومز',
  sec_tow:'ٹو ٹرک اور کار ٹرانسپورٹ',
  sec_spaces:'دیگر خدمات',
  sec_plates:'فروخت کے لیے نمبر پلیٹس',
  sec_insurance:'انشورنس',
  sec_dealers:'کار ڈیلرشپس',
  govBadge:'سرکاری حکومتی سروس',
  govTitle:'گاڑی کے ریکارڈ اور حادثات کی انکوائری',
  govDesc:'جنرل ڈائریکٹوریٹ آف ٹریفک کی سرکاری سروس — کوئی بھی استعمال شدہ گاڑی خریدنے سے پہلے اس کا ریکارڈ اور حادثات چیک کریں۔',
  govBtn:'حکومتی سروس کھولیں',
  govNote:'آپ کو چاہیے: رجسٹریشن کی قسم + پلیٹ نمبر + چیسس نمبر (VIN) — انکوائری مکمل طور پر حکومتی ویب سائٹ پر ہوتی ہے؛ Borghi آپ کا ڈیٹا نہ دیکھتا ہے نہ محفوظ کرتا ہے۔',
  platesTitle:'فروخت کے لیے کار پلیٹس',
  platesTileSub:'ممبران کی درج کردہ کار پلیٹس',
  platesIntro:'کار پلیٹس جو ممبران خود فروخت کے لیے درج کرتے ہیں — درج شدہ نمبر دیکھیں اور پلیٹ کے مالک سے براہِ راست رابطہ کریں۔ ہر لسٹنگ میں اس کی پلیٹ کی قسم بحرین میں قانونی طور پر ملکیت اور دوبارہ فروخت کی جا سکنے والی اقسام سے بیان ہوتی ہے: پرائیویٹ، پرائیویٹ ٹرانسپورٹ، پرائیویٹ جوائنٹ ٹرانسپورٹ، اور موٹر سائیکلیں — تاکہ آپ کو شروع سے معلوم ہو کہ نمبر کس گاڑی کے لیے موزوں ہے۔',
  platesWhoTitle:'فروخت کے لیے پلیٹ کون درج کر سکتا ہے؟',
  platesBadge:'رجسٹرڈ ممبران کے لیے',
  platesWho1:'درج کرنا ان ممبران کے لیے ہے جو رجسٹرڈ ہیں اور ان کے فون نمبر سے تصدیق شدہ ہیں — کوئی بھی ممبر یہاں کار پلیٹ فروخت کے لیے درج کر سکتا ہے۔',
  platesWho2:'آپ کو کاروبار ہونے یا تصدیق شدہ بیج رکھنے کی ضرورت نہیں — تصدیق شدہ فون نمبر والا عام اکاؤنٹ کافی ہے، اور آپ اپنی پلیٹ خود اپنے اکاؤنٹ سے درج کرتے ہیں۔',
  platesStep1:'اپنے فون نمبر سے اکاؤنٹ رجسٹر کریں اور تصدیقی کوڈ سے اس کی تصدیق کریں۔',
  platesStep2:'اپنی لسٹنگ درج کریں: پلیٹ نمبر، نیچے دیے گئے اختیارات سے اس کی قسم (پرائیویٹ، پرائیویٹ ٹرانسپورٹ، پرائیویٹ جوائنٹ ٹرانسپورٹ، موٹر سائیکلیں)، مطلوبہ قیمت، اور اگر چاہیں تو پلیٹ کی تصویر۔',
  platesStep3:'خریدار آپ سے براہِ راست Borghi کے اندر یا WhatsApp پر رابطہ کرتا ہے — کوئی واسطہ نہیں اور کوئی درج کرنے کی فیس نہیں۔',
  platesPostBtn:'+ فروخت کے لیے کار پلیٹ درج کریں',
  platesSoonToast:'فروخت کے لیے پلیٹس درج کرنا اکاؤنٹس لانچ کے ساتھ کھلے گا — اکاؤنٹس دستیاب ہوتے ہی اپنے فون نمبر سے رجسٹر کریں اور یہاں سے اپنی پلیٹ درج کریں۔',
  platesEmptyTitle:'اکاؤنٹس لانچ کے ساتھ جلد آ رہا ہے — ابھی کوئی لسٹنگ نہیں',
  platesEmptyBody:'یہ سیکشن درج کرنے کے لیے تیار ہے، اور جیسے ہی اکاؤنٹس اور فون تصدیق کا مرحلہ لانچ ہوگا، کوئی بھی ممبر یہاں اپنی پلیٹ درج کر سکے گا، اور ممبران کی اصل لسٹنگز اسی جگہ ظاہر ہوں گی۔',
  platesField1:'پلیٹ نمبر',
  platesField2:'پلیٹ کی قسم',
  platesField3:'مطلوبہ قیمت',
  platesField4:'فروخت کنندہ سے رابطہ کریں',
  platesFieldsNote:'درج کرنا شروع ہونے پر یہی ہر لسٹنگ کی تفصیلات ہوں گی — اور یہاں کوئی جعلی لسٹنگ نہیں دکھائی جاتی۔',
  platesNote:'<b>نوٹ:</b> Borghi صرف ایک لسٹنگ بورڈ ہے — پلیٹ کی ملکیت کی منتقلی سرکاری طور پر جنرل ڈائریکٹوریٹ آف ٹریفک میں ہوتی ہے۔ کوئی رقم ادا کرنے سے پہلے سرکاری منتقلی مکمل ہونے کو یقینی بنائیں؛ Borghi فروخت میں حصہ نہیں لیتا اور ممبران کی درج کردہ قیمتوں کی ضمانت نہیں دیتا۔',
  platesTypesTitle:'پلیٹ کی قسم — آپ کی پلیٹ کس قسم کی ہے؟',
  platesTypesBadge:'درج کرتے وقت ایک منتخب کریں',
  platesTypesIntro:'جب آپ فروخت کے لیے پلیٹ درج کرتے ہیں تو اس کی قسم صرف ان چار اختیارات سے منتخب کرتے ہیں — یہی وہ اقسام ہیں جن کی ملکیت اور دوبارہ فروخت ٹریفک قانون کے انتظامی ضابطے اور ملکیت و دوبارہ فروخت کے فیصلے کے تحت درحقیقت ممکن ہے۔ ہر قسم کے ساتھ اس کے سرکاری پلیٹ ڈیزائن اور درست رنگوں میں ایک آئیکن ہے۔ قسم بالکل ویسے منتخب کریں جیسے آپ کی گاڑی کی ملکیت میں لکھی ہے، کیونکہ یہی طے کرتا ہے کہ نمبر کس گاڑی کے لیے موزوں ہے اور اسے کون تلاش کرتا ہے۔',
  ptype_private:'پرائیویٹ',
  ptype_transport:'پرائیویٹ ٹرانسپورٹ',
  ptype_joint:'پرائیویٹ جوائنٹ ٹرانسپورٹ',
  ptype_bike:'موٹر سائیکلیں',
  ptype_privateD:'پرائیویٹ کاروں کے لیے — نیلے ہندسوں اور بحرین کے جھنڈے والی سفید پلیٹ؛ بحرین میں فروخت کے لیے سب سے زیادہ درج اور خریدی فروخت کی جانے والی پلیٹس۔',
  ptype_transportD:'پک اپ، ٹرکوں اور پرائیویٹ سامان کی نقل و حمل کے لیے — اس کی پلیٹ پر نارنجی پٹی اور کالے ہندسے ہوتے ہیں، اور اسے «پک اپ / پرائیویٹ ٹرانسپورٹ» کے نام سے فروخت کیا جاتا ہے۔',
  ptype_jointD:'پرائیویٹ جوائنٹ ٹرانسپورٹ گاڑیوں کے لیے جو ٹریفک میں اسی درجہ بندی کے تحت رجسٹرڈ ہیں — پرائیویٹ ٹرانسپورٹ خاندان کا ہی ڈیزائن: نارنجی پٹی اور کالے ہندسے۔',
  ptype_bikeD:'موٹر سائیکل نمبر — اس کی پلیٹ پر نیلے ہندسے اور موٹر سائیکل کی علامت ہوتی ہے، اور یہ انہی ٹریفک طریقہ کار کے تحت فروخت اور منتقل ہوتی ہے۔',
  platesTypeSelected:'فی الحال منتخب قسم: {type} — اوپر کسی بھی قسم کو دبائیں اور دیکھیں کہ آپ کا انتخاب آپ کی لسٹنگ پر کیسے ظاہر ہوتا ہے۔',
  platesTypesNote:'عوامی ٹرانسپورٹ نمبر (ٹیکسیاں اور بسیں) پلیٹ فروخت کے قانونی دائرے سے باہر ہیں، اور کلاسک پلیٹ دوسری گاڑی کو منتقل نہیں ہوتی — اسی لیے یہ یہاں درج نہیں ہوتے۔ حکومتی، سفارتی، پولیس اور شاہی دربار کے نمبر سرکاری نمبر ہیں جو کبھی فروخت یا یہاں درج نہیں ہوتے۔',
  sec_carsale:'فروخت کے لیے گاڑیاں',
  carsTitle:'فروخت کے لیے گاڑیاں — افراد سے',
  carsTileSub:'افراد سے — اپنی گاڑی مفت درج کریں',
  carsIntro:'Borghi کے اندر افراد کی مارکیٹ: اپنی گاڑی بیچنے والا کوئی بھی شخص اسے یہاں اس کی تصاویر، قیمت اور خصوصیات کے ساتھ درج کر سکتا ہے، اور خریدار اس سے براہِ راست رابطہ کرتا ہے — کوئی شو روم نہیں، کوئی واسطہ نہیں، کوئی درج کرنے کی فیس نہیں۔',
  carsWhoTitle:'اپنی گاڑی کون درج کر سکتا ہے؟',
  carsBadge:'رجسٹرڈ ممبران کے لیے — مفت',
  carsWho1:'کوئی بھی صارف جو رجسٹرڈ ہے اور اس کے فون نمبر سے تصدیق شدہ ہے وہ اپنی گاڑی یہاں مفت فروخت کے لیے درج کر سکتا ہے — آپ کو شو روم یا کاروبار ہونے کی ضرورت نہیں۔',
  carsWho2:'خریدار اور فروخت کنندہ کے درمیان رابطہ ایپ کے اندر Borghi چیٹ کے ذریعے ہوتا ہے۔ Borghi انتظامیہ کسی بھی خلاف ورزی کرنے والی، گمراہ کن یا دہرائی گئی لسٹنگ کو کسی بھی وقت چھپا یا حذف سکتی ہے۔',
  carsStep1:'اپنے فون نمبر سے اکاؤنٹ رجسٹر کریں اور تصدیقی کوڈ سے اس کی تصدیق کریں۔',
  carsStep2:'نیچے «اپنی گاڑی درج کریں» فارم بھریں: پہلے میک منتخب کریں، پھر ماڈل، پھر سال — اور مائلیج، قیمت اور تصاویر شامل کریں۔',
  carsStep3:'آپ کی لسٹنگ یہاں ظاہر ہوتی ہے، اور خریدار ایپ چیٹ کے ذریعے آپ کو پیغام بھیجتا ہے — اور آپ کسی بھی وقت اپنے اکاؤنٹ سے اپنی لسٹنگ میں ترمیم یا اسے حذف کر سکتے ہیں۔',
  carsPostBtn:'+ اپنی گاڑی فروخت کے لیے درج کریں',
  carsListTitle:'ابھی درج شدہ گاڑیاں',
  carsEmptyTitle:'ابھی کوئی لسٹنگ نہیں — اکاؤنٹس لانچ کے ساتھ جلد آ رہا ہے',
  carsEmptyBody:'یہ سیکشن تیار ہے، اور جیسے ہی اکاؤنٹس اور فون تصدیق کا مرحلہ لانچ ہوگا، کوئی بھی ممبر یہاں اپنی گاڑی درج کر سکے گا، اور افراد کی اصل لسٹنگز اسی جگہ ظاہر ہوں گی — تصاویر، قیمت، مائلیج اور علاقے کے ساتھ۔',
  carsField1:'گاڑی کی تصاویر',
  carsField2:'میک، ماڈل اور سال',
  carsField3:'مائلیج',
  carsField4:'قیمت',
  carsField5:'علاقہ',
  carsField6:'فروخت کنندہ سے چیٹ',
  carsFormTitle:'اپنی گاڑی فروخت کے لیے درج کریں',
  carsFormSub:'ترتیب سے منتخب کریں: پہلے میک، پھر اس کے ماڈل ظاہر ہوتے ہیں، پھر سال۔ * سے نشان زد تمام فیلڈز مکمل ایپ میں ضروری ہیں۔',
  carsFormBadge:'ڈیمو فارم — مکمل آزمائیں',
  carsG1:'آپ کی گاڑی — میک، ماڈل اور سال',
  carsG2:'خصوصیات اور حالت',
  carsG3:'قیمت',
  carsG4:'گاڑی کی تصاویر — ۸ تصاویر تک',
  carsG5:'گاڑی کی تفصیل',
  f_make:'میک',
  f_model:'ماڈل',
  f_year:'سال',
  makePh:'پہلے میک منتخب کریں…',
  modelPhFirst:'پہلے میک منتخب کریں…',
  modelPh:'ماڈل منتخب کریں…',
  modelHint0:'پہلے میک منتخب کریں اور اس کے ماڈل یہاں ظاہر ہوں گے۔',
  modelHintN:'{make} کے {n} ماڈل — اپنی گاڑی کا ماڈل منتخب کریں؛ اگر نہ ہو تو «دیگر» منتخب کریں یا تفصیل میں لکھیں۔',
  yearPh:'سال منتخب کریں…',
  summaryLine:'آپ کی لسٹنگ اس عنوان سے ظاہر ہوگی: {title}',
  f_mileage:'مائلیج (کلومیٹر)',
  mileageHint:'اپنی گاڑی کے اوڈومیٹر پر دکھایا گیا نمبر بالکل ویسے لکھیں جیسا ہے۔',
  f_area:'علاقہ',
  areaPh:'علاقہ منتخب کریں…',
  f_color:'گاڑی کا رنگ',
  colorPh:'رنگ منتخب کریں…',
  f_gear:'گیئر باکس',
  gearPh:'گیئر باکس منتخب کریں…',
  f_fuel:'ایندھن',
  fuelPh:'ایندھن منتخب کریں…',
  f_body:'دروازے / باڈی (اختیاری)',
  bodyPh:'باڈی منتخب کریں…',
  priceFixed:'بحرینی دینار میں مقررہ قیمت',
  priceCall:'رابطے پر',
  f_price:'مطلوبہ قیمت (BHD)',
  priceHint:'اپنی حتمی یا قابلِ گفت و شنید قیمت لکھیں — اور اگر قابلِ گفت و شنید ہو تو تفصیل میں ذکر کریں۔',
  priceCallNote:'آپ کی لسٹنگ میں «قیمت رابطے پر» دکھایا جائے گا — اور خریدار ایپ چیٹ کے ذریعے آپ سے قیمت پوچھے گا۔',
  photosPick:'اپنی گاڑی کی تصاویر منتخب کرنے کے لیے دبائیں',
  photosHint:'سامنے، پیچھے، پہلو، اندرونی حصہ اور اوڈومیٹر — پہلی تصویر لسٹنگ کی مرکزی تصویر ہے۔',
  photosNote:'JPG، PNG یا WEBP — اس ریلیز میں صرف مقامی پیش نظارہ؛ کہیں کچھ اپ لوڈ نہیں ہوتا۔',
  photosEmpty:'آپ نے ابھی تصاویر منتخب نہیں کیں — اپنے ڈیوائس سے تصاویر منتخب کر کے دیکھیں، ان کے تھمب نیل یہاں ظاہر ہوں گے، اور آپ × کے نشان سے کوئی تصویر حذف کر سکتے ہیں۔',
  photoCount:'{n} / ۸ تصاویر',
  photoMain:'مرکزی',
  photoDel:'تصویر حذف کریں',
  photosMaxToast:'آپ حدِ اکثر تک پہنچ گئے: فی لسٹنگ صرف ۸ تصاویر۔',
  f_desc:'تفصیل (اختیاری، لیکن اس سے جلدی بکتی ہے)',
  descHint:'ذکر کریں: مالکان کی تعداد، دیکھ بھال، کوئی حادثات ہوں تو، معائنہ اور رجسٹریشن، اور بیچنے کی وجہ۔',
  carsWarn:'<b>درج کرنے سے پہلے:</b> یقینی بنائیں کہ تصاویر آپ کی اپنی گاڑی کی ہیں، اور قیمت اور مائلیج درست ہیں۔ ایسی گاڑی کی لسٹنگ درج کرنا جو آپ کی نہ ہو، یا گمراہ کن تفصیلات کے ساتھ، آپ کے اکاؤنٹ کی معطلی کا سبب بن سکتا ہے — اور Borghi انتظامیہ کسی بھی خلاف ورزی کرنے والی لسٹنگ کو چھپاتی یا حذف کرتی ہے۔ ملکیت کی منتقلی سرکاری طور پر جنرل ڈائریکٹوریٹ آف ٹریفک میں ہوتی ہے۔',
  carsPublishBtn:'میری گاڑی کی لسٹنگ درج کریں',
  carsPublishToast:'درج کرنا اکاؤنٹس لانچ کے ساتھ کھلے گا — آپ کی لسٹنگ{title} اسی شکل میں تیار ہے، اور اکاؤنٹس اور فون تصدیق کے پہلے لانچ پر آپ اسے درحقیقت یہاں سے درج کر سکیں گے۔ یہ ریلیز کوئی لسٹنگ محفوظ یا شائع نہیں کرتی۔',
  carsFormNote:'فارم بھرنا اور تصاویر منتخب کرنا یہاں صرف آزمائش کے لیے کام کرتا ہے — اصل درج کرنا اکاؤنٹس لانچ کے ساتھ کھلے گا، اور اس ریلیز سے کوئی لسٹنگ محفوظ یا شائع نہیں ہوتی۔',
  carsBuyerTip:'<b>خریدار کے لیے مشورہ:</b> کسی فرد سے کوئی گاڑی خریدنے سے پہلے، اسے کسی مصدقہ معائنہ مرکز پر معائنہ کرائیں اور «کار شو رومز» سیکشن میں موجود جنرل ڈائریکٹوریٹ آف ٹریفک کی سرکاری سروس کے ذریعے اس کے ریکارڈ اور حادثات کے بارے میں دریافت کریں — Borghi صرف ایک لسٹنگ بورڈ ہے اور افراد کی درج کردہ گاڑیوں کی حالت یا قیمتوں کی ضمانت نہیں دیتا۔',
  feedTitle:'{sec} فیڈ',
  feedEmpty:'اس سیکشن میں ابھی کوئی پوسٹ نہیں — اس سیکشن کے کاروباروں کی تازہ ترین خبریں اور پیشکشیں یہاں ظاہر ہوں گی، تصدیق شدہ پہلے',
  feedEmptySoon:'درج کرنا اکاؤنٹس لانچ ہونے پر کھلے گا',
  insTitle:'کار انشورنس',
  insTileSub:'کار انشورنس — تمام کمپنیاں ان کے سرکاری لنکس کے ساتھ',
  insIntro:'Borghi کی مفت لنکنگ سروس — بحرین کی تمام کار انشورنس کمپنیاں ان کے براہِ راست سرکاری لنکس کے ساتھ۔ کوٹ، خرید اور تجدید انشورنس کمپنی کے پاس ہی ہوتی ہے، اور Borghi انشورنس فروخت نہیں کرتا۔',
  insHowTitle:'سروس کیسے کام کرتی ہے؟',
  insBadge:'مفت لنکنگ سروس',
  insHow1:'جو انشورنس کمپنی آپ کے لیے موزوں ہو اسے منتخب کریں اور «سرکاری ویب سائٹ» دبائیں — آپ سیدھا خود کمپنی کے کار انشورنس صفحے پر جاتے ہیں، اور اسی کے ساتھ جاری رکھتے ہیں: کوٹ، خرید، تجدید اور دعوے، بغیر کسی واسطے کے۔',
  insHow2:'Borghi صرف آپ کو جوڑتا ہے — آپ کا ڈیٹا، پالیسی اور ادائیگی سب براہِ راست انشورنس کمپنی کے پاس ہوتے ہیں، اور Borghi انہیں نہ دیکھتا ہے نہ محفوظ کرتا ہے۔',
  insG_buy:'آن لائن خریدیں اور تجدید کریں',
  insG_buyD:'سب کچھ خود کمپنی کے پاس مکمل کریں: کوٹ، خرید اور تجدید آن لائن۔',
  insG_online:'کوٹ اور معلومات — آن لائن خدمات کے ساتھ',
  insG_onlineD:'سرکاری کار انشورنس صفحہ، جس میں کچھ خرید یا تجدید کی خدمات آن لائن دستیاب ہیں جیسا کہ ہر کارڈ پر درج ہے۔',
  insG_info:'معلوماتی صفحات — کمپنی سے رابطہ کریں',
  insG_infoD:'سرکاری صفحے سے کوریج کے بارے میں جانیں؛ خرید کمپنی سے براہِ راست رابطہ کر کے ہوتی ہے۔',
  insG_site:'صرف سرکاری ویب سائٹ',
  insG_siteD:'یہ دو کمپنیاں بحرین میں کار انشورنس کے لیے رجسٹرڈ ہیں، لیکن ابھی ان کا کوئی مخصوص کار صفحہ نہیں — بٹن صرف سرکاری ویب سائٹ کھولتا ہے۔',
  insTypeTakaful:'تکافل',
  insTypeConv:'روایتی',
  insSiteOnly:'صرف سرکاری ویب سائٹ',
  insOfficialSite:'سرکاری ویب سائٹ',
  insBuyNew:'نئی پالیسی خریدیں',
  insRenew:'انشورنس کی تجدید کریں',
  insRenewAppUIC:'UIC ایپ کے ذریعے تجدید',
  insNoRenew:'آن لائن تجدید نہیں — کمپنی سے رابطہ کریں',
  insAboutList:'<b>فہرست کے بارے میں:</b> اس میں بحرین میں کام کرنے والی تمام کار انشورنس کمپنیاں شامل ہیں، بحرین کے مرکزی بینک کے رجسٹر اور بحرین انشورنس ایسوسی ایشن کی فہرست کے مطابق — 13 کمپنیاں جن کے سرکاری لنکس 26 دسمبر 2026 کو تصدیق شدہ ہیں۔ ان میں سے دو (Medgulf Takaful اور Orient) کے پاس ابھی کوئی مخصوص بحرینی کار انشورنس صفحہ نہیں، اس لیے ان کا بٹن صرف کمپنی کی سرکاری ویب سائٹ کھولتا ہے، جیسا کہ ان کے کارڈز پر درج ہے۔',
  dlTitle:'کار ڈیلرشپس',
  dlIntro:'بحرین میں سرکاری کار ڈیلرشپس کی مکمل ڈائریکٹری — ہر ڈیلرشپ اپنے برانڈز، علاقے اور سرکاری ویب سائٹ کے ساتھ۔ جو برانڈ آپ تلاش کر رہے ہیں اسے منتخب کریں اور «سرکاری ویب سائٹ» دبائیں تاکہ سیدھا ڈیلرشپ کی اپنی سائٹ پر جائیں۔',
  dlSearchPh:'برانڈ (Toyota، Nissan…) یا ڈیلرشپ کا نام تلاش کریں…',
  dlCount:'{n} ڈیلرشپس',
  dlNoResults:'ابھی کوئی ڈیلرشپ آپ کی تلاش سے مماثل نہیں — کوئی اور برانڈ یا ڈیلرشپ کا نام آزمائیں۔',
  dlNote:'<b>اس ڈائریکٹری کے بارے میں:</b> Borghi کی مفت لنک سروس — خرید، اسپیئر پارٹس، سروسنگ اور ہر معاملہ آپ کے اور ڈیلرشپ کے درمیان براہِ راست اس کی سرکاری ویب سائٹ کے ذریعے ہوتا ہے؛ Borghi ڈیلرشپس کی گاڑیاں یا پارٹس فروخت نہیں کرتا اور ان کے ساتھ آپ کے معاملات کا فریق نہیں ہے۔ نام اور لنکس ویسے ہی ہیں جیسے خود ڈیلرشپس نے شائع کیے ہیں (26 دسمبر 2026 کو تصدیق شدہ)۔',
  dlNoteLincoln:'Lincoln کو Ford Bahrain کی اپنی ویب سائٹ کے ذریعے پیش کیا جاتا ہے — اس کی کوئی الگ بحرین ویب سائٹ نہیں۔',
  dlNoteGeely:'Aloula Motors، Geely اور Riddara کا باقاعدہ شو روم ہے، اور First Motors (اسی Alzayani گروپ کی) بھی گروپ کے برانڈز میں Geely اور Riddara کو درج کرتی ہے۔',
  dlNoDealer:'وہ برانڈز جن کا فی الحال بحرین میں کوئی سرکاری ڈیلر نہیں — صرف نجی درآمد: Tesla، NIO، Lucid، Daihatsu۔',
  capBKIC:'آن لائن خریدیں اور تجدید کریں — کمپنی کے صفحے سے فوری کوٹ اور تیز تجدید',
  capSolidarity:'آن لائن خریدیں اور تجدید کریں — کمپنی کی ویب سائٹ اور ایپ سے نئی پالیسی یا تجدید',
  capGIGGulf:'آن لائن خریدیں اور تجدید کریں — کمپنی کی ویب سائٹ سے فوری کوٹ، ادائیگی اور تجدید',
  capSNIC:'آن لائن خریدیں اور تجدید کریں — کمپنی کی ویب سائٹ سے نئی پالیسی جاری کریں یا تجدید کریں',
  capUIC:'آن لائن خریدیں — کمپنی کی ویب سائٹ ہی کار انشورنس خرید کا پورٹل ہے',
  capLIVA:'کمپنی کے صفحے سے چند منٹوں میں آن لائن کوٹ کی درخواست کریں',
  capTakafulIntl:'کوریج کی معلومات کا صفحہ — اور خرید اور تجدید کمپنی کی ویب سائٹ اور ایپ کے ذریعے آن لائن ہیں، جیسا کہ کمپنی نے اعلان کیا ہے',
  capNewIndia:'پالیسی کی معلومات کا صفحہ — خرید اور تجدید آن لائن کمپنی کی ویب سائٹ کے مرکزی صفحے پر اشتہار شدہ ہیں',
  capDamana:'کوریج کی معلومات کا صفحہ — اور کمپنی کے پاس بحرین کے اپنے اعلان کے مطابق الگ خرید و تجدید پورٹل ہے',
  capArabia:'معلوماتی صفحہ — کوٹ براہِ راست کمپنی کے پاس رابطہ فارم یا فون کے ذریعے ہوتے ہیں',
  capGulfUnion:'کوریج پیکجز کے بارے میں مفصل معلوماتی صفحہ — رابطہ اور خرید براہِ راست کمپنی کے پاس ہوتی ہے',
  capMedgulf:'صرف سرکاری ویب سائٹ — ابھی کوئی مخصوص کار انشورنس صفحہ نہیں',
  capOrient:'صرف سرکاری ویب سائٹ — کمپنی گروپ کی ویب سائٹ، اور ابھی کوئی مخصوص بحرینی کار انشورنس صفحہ نہیں',
  verified:'✓ تصدیق شدہ',
  openNow:'ابھی کھلا ہے',
  feedSub:'بحرین میں آپ کی گاڑی کے لیے سب کچھ، ایک پلیٹ فارم میں',
  feedBody:'صرف بکنگ نہیں.. حرکت کرنے سے پہلے گاڑی، پارٹ اور گیراج دیکھ لیں۔ گیراج، اسکریپ یارڈز، پارٹس، شو رومز، ٹو ٹرک اور دیگر خدمات — سب ایک جگہ۔',
  newArrivals:'نئے آنے والے',
  garageWord:'گیراج',
  acBody:'امریکی، جرمن اور جاپانی گاڑیوں کے لیے کمپیوٹر چیک اور پروگرامنگ: ECU، SRS، TPMS اور چابی پروگرامنگ۔',
  garagePage:'گیراج کا صفحہ',
  whatsapp:'WhatsApp',
  waGreetingAC:'السلام علیکم، مجھے کار کمپیوٹر چیک/پروگرامنگ چاہیے',
  sectionsTitle:'سیکشنز',
  activeNowPart:'{n} ابھی فعال • ',
  registeredOnPlatform:'{n} پلیٹ فارم پر رجسٹرڈ',
  registeredShort:'{n} رجسٹرڈ',
  feedNote:'نظر آنے والے کاروبار وہ کاروبار ہیں جو پلیٹ فارم پر رجسٹرڈ ہیں اور جن کے مالکان نے شرائط قبول کی ہیں (کوئی بیج نہیں)، یا جنہوں نے ہمارے ساتھ تصدیق مکمل کی ہے (✓ تصدیق شدہ) — اس لیے کچھ سیکشنز میں ابھی کوئی کاروبار نظر نہیں آ سکتا؛ جیسے جیسے کاروبار شامل ہوں گے وہ ظاہر ہوں گے (رجسٹریشن فی الحال پلیٹ فارم ٹیم کے ذریعے ہوتی ہے)۔ درج کرنا مفت ہے۔',
  emptySec:'اس سیکشن میں ابھی کوئی کاروبار نظر نہیں آتا۔<br>ہمارے ابتدائی رجسٹر میں عوامی فہرستوں سے {total} کاروبار ہیں — ان کے مالکان ابھی ہمارے پاس رجسٹرڈ نہیں اور ان کے صفحات نہیں دکھائے جاتے؛ صفحہ اس وقت ظاہر ہوتا ہے جب اس کا مالک رجسٹر کر کے شرائط قبول کرے (کوئی بیج نہیں — رجسٹریشن فی الحال پلیٹ فارم ٹیم کے ذریعے ہوتی ہے؛ خود رجسٹریشن اکاؤنٹس مرحلے کے ساتھ کھلے گی) یا ہمارے ساتھ تصدیق مکمل کرے (✓ تصدیق شدہ)۔ درج کرنا مفت ہے۔',
  emptyCat:'«{cat}» میں ابھی کوئی کاروبار نظر نہیں آتا — ہمارے ابتدائی رجسٹر میں عوامی فہرستوں سے {n} کاروبار ہیں جن کے مالکان ابھی ہمارے پاس رجسٹرڈ نہیں؛ صفحہ اس وقت ظاہر ہوتا ہے جب اس کا مالک رجسٹر کرے (کوئی بیج نہیں — فی الحال پلیٹ فارم ٹیم کے ذریعے) یا ہمارے ساتھ تصدیق مکمل کرے (✓ تصدیق شدہ)۔ درج کرنا مفت ہے۔',
  carsArrived:'اسکریپ یارڈز پر پہنچنے والی گاڑیاں',
  noCars:'کسی فعال اسکریپ یارڈ کی طرف سے فی الحال کوئی پہنچی ہوئی گاڑی شائع نہیں ہے۔',
  broadcastBtn:'پارٹ کی درخواست بھیجیں',
  spacesIntro:'کاروبار کی قسم منتخب کریں — ہر جگہ کاروبار کا مقام اور اس کی خدمات زمرے کے مطابق تفصیل سے دکھاتی ہے۔',
  p_section:'سیکشن',
  p_area:'علاقہ',
  p_address:'پتہ',
  p_specialties:'تخصصات',
  p_carMakes:'گاڑیوں کی اقسام',
  p_category:'زمرہ',
  p_services:'خدمات',
  p_brands:'برانڈز',
  p_sells:'فروخت کرتا ہے',
  p_truck:'ٹو ٹرک کی قسم',
  p_24h:'24 گھنٹے کھلا',
  p_hours:'کام کے اوقات',
  p_phone:'فون',
  yes:'جی ہاں',
  closedPrefix:'بند: ',
  servicesTitle:'خدمات',
  productsTitle:'پارٹس اور مصنوعات',
  priceLine:'قیمت: {p} BHD',
  profileNote:'ادائیگی براہِ راست خود کاروبار کے ساتھ ہوتی ہے (BenefitPay / ٹرانسفر / نقد / POS) — پلیٹ فارم کبھی کارڈ ڈیٹا جمع نہیں کرتا۔',
  badgeLinkQ:'«تصدیق شدہ» بیج کا کیا مطلب ہے؟',
  call:'کال',
  sendRequest:'درخواست بھیجیں / بکنگ',
  resultsFor:'«{q}» کے نتائج',
  matchingParts:'مماثل پارٹس',
  srchSections:'سیکشنز اور ڈائریکٹریز',
  srchBiz:'کاروبار',
  srchInsurers:'انشورنس کمپنیاں',
  atWord:'کے پاس:',
  noResults:'ابھی کوئی سرکاری طور پر شائع شدہ نتیجہ آپ کی تلاش سے مماثل نہیں۔<br>«پارٹ کی درخواست بھیجیں» آزمائیں — اس ریلیز میں آپ کی درخواست آپ کے ڈیوائس پر محفوظ ہوتی ہے؛ اسکریپ یارڈز کو اصل بھیجنا اور ان کے جوابات پلیٹ فارم سرور لانچ ہونے پر کام کریں گے۔',
  myTitle:'میری درخواستیں',
  myNote:'اس پہلی ریلیز میں درخواستیں صرف آپ کے ڈیوائس پر محفوظ ہوتی ہیں اور کاروبار تک صرف WhatsApp کے ذریعے پہنچتی ہیں۔ درخواستیں اور ان ایپ چیٹ پلیٹ فارم سرور لانچ ہونے پر مکمل کام کریں گے۔',
  myEmpty:'ابھی کوئی محفوظ درخواست نہیں۔',
  kindRequest:'درخواست / بکنگ',
  kindBroadcast:'پارٹ درخواست کی نشریات',
  payTitle:'ادائیگی',
  payBody:'Borghi میں ادائیگی آپ کے اور خود کاروبار کے درمیان براہِ راست ہوتی ہے، فی الحال پلیٹ فارم پر کوئی ادائیگی گیٹ وے فیس نہیں:',
  payBenefit:'BenefitPay',
  payTransfer:'بینک ٹرانسفر',
  payTransferVal:'کاروبار کی تفصیلات کے مطابق',
  payCash:'نقد',
  payCashVal:'وصولی پر',
  payPOS:'POS',
  payPOSVal:'کاروبار کے پاس کارڈ مشین',
  payNote:'ان ایپ ادائیگی دستیاب نہیں: Borghi میں کوئی بلٹ ان ادائیگی گیٹ وے نہیں، اور ادائیگی ہمیشہ آپ کے اور خود کاروبار کے درمیان براہِ راست اوپر دیے گئے طریقوں سے ہوتی ہے۔ پلیٹ فارم کبھی کارڈ ڈیٹا جمع یا محفوظ نہیں کرتا۔',
  about1:'<b>Borghi | برغي</b> — ایک بحرینی پلیٹ فارم جو آپ کی گاڑی کی ہر ضرورت کو اکٹھا کرتا ہے: گیراج اور ورکشاپس، اسکریپ یارڈز، نئے اور استعمال شدہ آٹو پارٹس، کار شو رومز، ٹو ٹرک، اور ہر قسم کی گاڑیوں کے لیے دیگر خدمات۔',
  about2:'ہمارا نعرہ: «صرف بکنگ نہیں.. حرکت کرنے سے پہلے گاڑی، پارٹ اور گیراج دیکھ لیں»۔',
  about3:'Borghi پر درج کرنا مفت ہے اور کسی دستخط کی ضرورت نہیں: کاروبار کا مالک رجسٹر کرتا ہے، اپنی تفصیلات اور تصاویر شامل کرتا ہے، اور بغیر بیج کے ظاہر ہوتا ہے (ایپ میں خود رجسٹریشن اکاؤنٹس مرحلے کے ساتھ کھلتی ہے؛ رجسٹریشن فی الحال پلیٹ فارم ٹیم کے ذریعے ہوتی ہے)؛ «✓ تصدیق شدہ» بیج صرف اس وقت دیا جاتا ہے جب ہم اس کے احاطے میں جا کر اس سے ملاقات کریں، اس سے اتفاق کریں، اور تصدیق کی شرائط پر دستخط کریں۔',
  contact:'رابطہ',
  aboutBtn:'ہم کاروباروں کی تصدیق کیسے کرتے ہیں؟',
  vTitle:'ہم تصدیق کیسے کرتے ہیں؟',
  vIntro1:'<b>Borghi کا ماڈل — دو درجے:</b> Borghi پر درج کرنا <b>مفت ہے اور کسی دستخط کی ضرورت نہیں</b>: کاروبار کا مالک رجسٹر کرتا ہے، اپنی تفصیلات اور تصاویر شامل کرتا ہے، اور گاہکوں کی درخواستیں وصول کرتا ہے — <b>بغیر بیج کے</b> ظاہر ہوتا ہے (ایپ میں خود رجسٹریشن اکاؤنٹس مرحلے کے ساتھ کھلتی ہے؛ رجسٹریشن فی الحال پلیٹ فارم ٹیم کے ذریعے ہوتی ہے)۔ «✓ تصدیق شدہ» بیج صرف اس وقت دیا جاتا ہے جب <b>ہم خود کاروبار کو اس کے احاطے میں جا کر دیکھیں، ہر بات پر اس سے اتفاق کریں، اور اس کے ساتھ تصدیق کی شرائط پر دستخط کریں</b>۔',
  vIntro2:'اور Borghi فی الحال مکمل مفت ہے — کاروباروں یا گاہکوں کے لیے کوئی رجسٹریشن یا سبسکرپشن فیس نہیں، اور ادائیگی ہمیشہ گاہک اور خود کاروبار کے درمیان براہِ راست ہوتی ہے۔',
  vTiersTitle:'دو درجے مختصراً',
  vTier1:'<b>۱ — رجسٹرڈ کاروبار (کوئی بیج نہیں):</b> رجسٹر کیا اور شرائط و رازداری پالیسی قبول کیں — بشمول یہ کہ <b>اس کا فون نمبر سب کو عوامی طور پر دکھایا جاتا ہے</b> — اور اپنی تفصیلات، تصاویر اور خدمات شامل کیں۔ وہ تنہا اپنے شائع کردہ مواد کی درستگی کا ذمہ دار ہے، اور پلیٹ فارم نے ابھی اس کا میدان میں جائزہ نہیں لیا۔',
  vTier2:'<b>۲ — تصدیق شدہ کاروبار «✓»:</b> تصدیق خود کاروبار سے شروع ہوتی ہے: یہ تصدیق کی درخواست کرتا ہے اور ہمیں اپنا مقام اور کاروبار کا نام بھیجتا ہے (فی الحال پلیٹ فارم ٹیم کے ذریعے، اور اکاؤنٹس مرحلہ لانچ ہونے پر ایپ کے اندر سے)؛ پھر ہم اس کے احاطے میں خود جا کر اس سے ملاقات کرتے ہیں، اس کی تفصیلات کو حقیقت سے ملاتے ہیں، ہر بات پر اس سے اتفاق کرتے ہیں — بشمول اس کے ذریعے آنے والے کام پر پلیٹ فارم کا فیصد — اور اس کے ساتھ تصدیق کی شرائط پر دستخط کرتے ہیں۔ پھر <b>ہم اپنی طرف سے بیج فعال کرتے ہیں</b> تاکہ یہ اس کے نام کے ساتھ ظاہر ہو — فعالیت صرف پلیٹ فارم کے ہاتھ میں ہے، اور کاروبار کا مالک خود کبھی کچھ فعال نہیں کرتا۔',
  vWhyTitle:'اپنے کاروبار کی تصدیق کیوں کرائیں؟',
  vWhyIntro:'تصدیق آپ کی بنیادیں نہیں بدلتی: آپ کا کاروبار اپنے مکمل صفحے کے ساتھ ظاہر ہوتا ہے اور درخواستیں وصول کرتا ہے چاہے آپ تصدیق کرائیں یا نہ کرائیں (ان ایپ چیٹ اکاؤنٹس مرحلے کے ساتھ کھلتی ہے)۔ تصدیق <b>بنیادوں کے اوپر اضافہ</b> کرتی ہے وہ مراعات جو صرف تصدیق شدہ کاروباروں کو ملتی ہیں — اور یہ ہر فروخت کرنے والے کاروبار پر کسی بھی سیکشن میں لاگو ہوتا ہے: گیراج، اسکریپ یارڈ، پارٹس کی دکان، شو روم، ٹو ٹرک، یا کوئی بھی کاروباری جگہ:',
  rowBadgeK:'بیج',
  rowBadgeV:'تصدیق شدہ: «✓ تصدیق شدہ» ہر جگہ آپ کے نام کے ساتھ • غیر تصدیق شدہ: کوئی بیج نہیں',
  rowVisK:'نمایاں ہونا',
  rowVisV:'تصدیق شدہ: سیکشن فہرستوں اور تلاش میں ترجیح + فیڈ میں تصدیق شدہ کاروباروں کے لیے نمایاں جگہیں • غیر تصدیق شدہ: معیاری ترتیب میں مکمل بنیادی نمایاں ہونا',
  rowChatK:'رابطہ',
  rowChatV:'تصدیق شدہ: آپ کے پروفائل پر دکھایا گیا براہِ راست WhatsApp لنک (ایک اضافی نجی چینل) + اکاؤنٹس مرحلہ لانچ ہونے پر نجی ان ایپ چیٹ • غیر تصدیق شدہ: لانچ ہونے پر ان ایپ چیٹ',
  rowCouponsK:'کوپن اور پیشکشیں',
  rowCouponsV:'تصدیق شدہ: انہیں اپنے ڈیش بورڈ سے اپنے گاہکوں کے لیے جاری کریں • غیر تصدیق شدہ: دستیاب نہیں',
  rowSupportK:'الرٹس اور معاونت',
  rowSupportV:'تصدیق شدہ: ہر درخواست کے لیے فوری الرٹ + ترجیحی معاونت • غیر تصدیق شدہ: معیاری الرٹس اور معاونت',
  vWhyNote:'بیج موجودہ بلڈ سے کام کرتا ہے، اور باقی مراعات Borghi اکاؤنٹس اور اس کے سرور کے لانچ کے ساتھ بتدریج کھلتی ہیں — نمایاں ہونے کی ترجیح اس وقت فعال ہوتی ہے جب مزید کاروبار شائع ہوں۔ اور بیج کی غیر موجودگی کبھی کوئی بنیادی حق نہیں چھینتی: نمایاں ہونا، درخواستیں اور ان ایپ چیٹ ہر رجسٹرڈ کاروبار کا حق ہے۔ یہ تقسیم صرف فروخت کرنے والے کاروباروں سے متعلق ہے — گاہک ایک براؤزر اور سروس طلب کرنے والا ہے، دونوں درجوں سے بالکل باہر۔',
  vJourneyTitle:'تصدیق کی درخواست کا سفر — قدم بہ قدم',
  vJ1:'<b>۱ — درخواست:</b> رجسٹرڈ کاروبار کا مالک پلیٹ فارم ٹیم کے ذریعے تصدیق کی درخواست کرتا ہے (اور اکاؤنٹس مرحلہ لانچ ہونے پر ایپ کے اندر سے)۔',
  vJ2:'<b>۲ — بھیجنا:</b> وہ ہمیں اپنا مقام اور کاروبار کا نام براہِ راست بھیجتا ہے — اس کی درخواست ہم تک پہنچتی ہے اور ہمارے پاس درج ہو جاتی ہے۔',
  vJ3:'<b>۳ — دورہ:</b> ہم اس کے احاطے میں خود جا کر اس سے ملاقات کرتے ہیں اور یقینی بناتے ہیں کہ اس کی تفصیلات اور تصاویر حقیقت سے ملتی ہیں۔',
  vJ4:'<b>۴ — اتفاق اور دستخط:</b> ہم ہر بات پر اس سے اتفاق کرتے ہیں — بشمول پلیٹ فارم کا فیصد — اور تصدیق کی شرائط پر دستخط کرتے ہیں۔',
  vJ5:'<b>۵ — ہماری طرف سے فعالیت:</b> ہم اپنی طرف سے اس کے لیے «✓ تصدیق شدہ» بیج فعال کرتے ہیں، تاکہ وہ سب کے لیے تصدیق شدہ ظاہر ہو — اور بیج کو فعال یا معطل کرنا صرف پلیٹ فارم کے ہاتھ میں رہتا ہے۔',
  vBadgeTitle:'«تصدیق شدہ» بیج کا کیا مطلب ہے؟',
  vBadge1:'اس کا مطلب ہے کہ پلیٹ فارم نے خود اس کاروبار کا دورہ کیا، اس سے اتفاق کیا اور اس کے ساتھ دستخط کیے، اور یہ کہ تصدیق کے وقت اس کے صفحے کی تفصیلات کا ہم نے جائزہ لیا تھا۔',
  vBadge2:'اور ایمانداری سے: بیج دورے اور دستخط شدہ اتفاق کو ثابت کرتا ہے؛ یہ کام کے معیار کی درجہ بندی نہیں اور نہ ہی اس کی ضمانت — معیار کی درجہ بندی بعد میں صرف پلیٹ فارم کے ذریعے درحقیقت مکمل ہونے والی درخواستوں سے آئے گی، اور کوئی درجہ بندی اس وقت تک شائع نہیں ہوگی جب تک درخواست درحقیقت نہ ہوئی ہو۔ اور بیج کی غیر موجودگی کا مطلب یہ نہیں کہ کاروبار برا ہے؛ اس کا مطلب صرف یہ ہے کہ یہ خود رجسٹرڈ ہے اور اس نے تصدیق مکمل نہیں کی یا اس کی درخواست نہیں کی۔',
  vBadgeNote:'اگر کوئی کاروبار دعویٰ کرے کہ یہ «Borghi سے تصدیق شدہ» ہے اور آپ کو ایپ کے اندر اس کے نام کے ساتھ بیج نظر نہ آئے تو یہ تصدیق شدہ نہیں ہے — بیج صرف خود پلیٹ فارم سے ظاہر ہوتا ہے۔',
  vNumbers:'<b>آج کے اعداد، ایمانداری سے:</b> ہمارے ابتدائی پلیٹ فارم رجسٹر میں {total} کاروبار ہیں جو ہم نے عوامی فہرستوں سے جمع کیے — ان کے مالکان <b>ہمارے پاس رجسٹرڈ فروخت کنندہ نہیں ہیں</b> اور ان کے صفحات نہیں دکھائے جاتے؛ کوئی کاروبار صرف اس وقت ظاہر ہوتا ہے جب اس کا مالک خود رجسٹر کر کے شرائط قبول کرے (بغیر بیج کے ظاہر ہوتا ہے)، یا ہمارے ساتھ تصدیق مکمل کرے (بیج کے ساتھ ظاہر ہوتا ہے)۔ فی الحال شائع شدہ: {pub}۔',
  vJoin:'<b>کاروبار کے مالک ہیں اور شامل ہونا چاہتے ہیں؟</b> شامل ہونا مفت ہے: ایپ کے اندر خود رجسٹریشن Borghi اکاؤنٹس کے لانچ کے ساتھ کھلتی ہے، اور تصدیق کی درخواست آپ کے رجسٹر کرنے کے بعد ایپ کے اندر سے کی جاتی ہے۔ ابھی سے، تصدیق کی درخواست کرنے یا سوال پوچھنے کے لیے، ہمیں اپنے کاروبار کا نام اور مقام نیچے دی گئی ای میل پر بھیجیں — ہم آپ کے پاس آئیں گے اور اتفاق کریں گے، اور دستخط کے بعد ہم اپنی طرف سے آپ کے لیے بیج فعال کر دیں گے:',
  f_reqTitle:'درخواست / بکنگ — {name}',
  f_name:'نام',
  f_phone:'فون نمبر',
  f_car:'آپ کی گاڑی (میک، ماڈل، سال)',
  f_need:'آپ کو کیا چاہیے؟',
  f_reqNote:'درخواست آپ کے ڈیوائس پر محفوظ ہوگی اور کاروبار کا WhatsApp اسے براہِ راست بھیجنے کے لیے کھلے گا — مکمل ان ایپ چیٹ پلیٹ فارم سرور لانچ کے ساتھ آتی ہے۔',
  f_sendReq:'محفوظ کریں اور WhatsApp سے بھیجیں',
  cancel:'منسوخ کریں',
  f_bTitle:'پارٹ کی درخواست بھیجیں',
  f_part:'پارٹ کا نام',
  f_notes:'نوٹس',
  f_bNote:'اس ریلیز میں نشریات آپ کے ڈیوائس پر محفوظ ہوتی ہے۔ تمام فعال اسکریپ یارڈز کو اصل بھیجنا اور ان کے جوابات پلیٹ فارم سرور لانچ ہونے پر کام کریں گے۔',
  f_sendB:'نشریات محفوظ کریں',
  f_privLine:'یہ فارم جمع کر کے آپ اپنے ڈیٹا کے اس طرح استعمال پر اتفاق کرتے ہیں جیسا کہ بیان ہے ہماری',
  reqDetails:'{name} ({phone}) کی درخواست — گاڑی: {car} — ضرورت: {need}',
  bDetails:'پارٹ: {part} — گاڑی: {car} — {name} ({phone}) {notes}',
  waGreet:'السلام علیکم {name}، {details}',
  toastSaved:'آپ کی درخواست آپ کے ڈیوائس پر محفوظ ہو گئی',
  partRequestDefault:'پارٹ کی درخواست',
  customerWord:'ایک گاہک',
},
};
const t = k => (STR[LANG] && STR[LANG][k]) || STR.ar[k] || k;
const fmt = (s, o) => String(s).replace(/\{(\w+)\}/g, (m, k) => (o && o[k] != null ? o[k] : m));

/* ترجمة قيم البيانات المعروفة (فئات/أنواع) — أي قيمة غير معروفة تبقى كما هي من البيانات */
const CAT_I18N = {
  'محلات قطع غيار':      {en:'Auto Parts Shops', hi:'ऑटो पार्ट्स दुकानें', bn:'অটো পার্টস দোকান', ur:'آٹو پارٹس کی دکانیں'},
  'مغاسل وتلميع سيارات': {en:'Car Wash & Detailing', hi:'कार वॉश और डिटेलिंग', bn:'গাড়ি ধোয়া ও ডিটেইলিং', ur:'کار واش اور ڈیٹیلنگ'},
  'إطارات وبنشر وميزان':  {en:'Tires, Puncture & Alignment', hi:'टायर, पंक्चर और अलाइनमेंट', bn:'টায়ার, পাংচার ও অ্যালাইনমেন্ট', ur:'ٹائر، پنکچر اور الائنمنٹ'},
  'إكسسوارات وزينة':      {en:'Accessories & Styling', hi:'एक्सेसरीज़ और स्टाइलिंग', bn:'অ্যাক্সেসরিজ ও স্টাইলিং', ur:'لوازمات اور اسٹائلنگ'},
};
const SELL_I18N = {
  'جديدة':  {en:'New', hi:'नई', bn:'নতুন', ur:'نئی'},
  'مستعملة': {en:'Used', hi:'पुरानी', bn:'ব্যবহৃত', ur:'استعمال شدہ'},
};
const TRUCK_I18N = {
  'هيدروليكية': {en:'Hydraulic', hi:'हाइड्रोलिक', bn:'হাইড্রোলিক', ur:'ہائیڈرالک'},
  'ونش':        {en:'Winch', hi:'विंच', bn:'উইঞ্চ', ur:'ونچ'},
};
const SPEC_I18N = {
  'فحص وبرمجة كمبيوتر': {en:'Computer Check & Programming', hi:'कंप्यूटर जांच और प्रोग्रामिंग', bn:'কম্পিউটার চেক ও প্রোগ্রামিং', ur:'کمپیوٹر چیک اور پروگرامنگ'},
  'برمجة مفاتيح': {en:'Key Programming', hi:'कुंजी प्रोग्रामिंग', bn:'কী প্রোগ্রামিং', ur:'چابی پروگرامنگ'},
};
const DAYS_I18N = {
  ar:['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'],
  en:['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'],
  hi:['रविवार','सोमवार','मंगलवार','बुधवार','गुरुवार','शुक्रवार','शनिवार'],
  bn:['রবিবার','সোমবার','মঙ্গলবার','বুধবার','বৃহস্পতিবার','শুক্রবার','শনিবার'],
  ur:['اتوار','پیر','منگل','بدھ','جمعرات','جمعہ','ہفتہ'],
};
function valI18n(map, val){ const e = map[val]; return (e && e[LANG]) || val; }
const catName = c => valI18n(CAT_I18N, c);
const sellName = v => valI18n(SELL_I18N, v);
const truckName = v => valI18n(TRUCK_I18N, v);
const specName = v => valI18n(SPEC_I18N, v);
/* اسم النشاط بلغات LTR: الجزء اللاتيني الموجود أصلًا داخل حقل الاسم إن وُجد — وإلا الاسم العربي كما هو (لا اختراع) */
function displayName(r){
  const raw = String((r && r.name) || '');
  if(isRTL()) return raw;
  const runs = raw.match(/[A-Za-z0-9][A-Za-z0-9 .&'’\-]*[A-Za-z0-9]|[A-Za-z]/g) || [];
  const best = runs.map(s => s.trim()).filter(s => /[A-Za-z]{2,}/.test(s)).sort((a, b) => b.length - a.length)[0];
  return best || raw;
}

const active = list => (list||[]).filter(r => r.isActive);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function waNum(phone){
  let d = String(phone||'').replace(/\D/g,'');
  if(!d) return '';
  if(d.startsWith('00973')) d = d.slice(2);
  if(d.length === 8) d = '973' + d;
  return d;
}
const waLink = (phone, text) => { const n = waNum(phone); return n ? `https://wa.me/${n}${text ? '?text=' + encodeURIComponent(text) : ''}` : '#'; };
const telLink = phone => 'tel:+' + waNum(phone);
const chev = () => isRTL() ? '‹' : '›';

/* مجموعة الأيقونات v3 المعتمدة من يوسف (2026-12-20) — أسلوب A ثلاثي الأبعاد اللامع، صور PNG في مجلد icons/ (نسخ عرض 256px من أصول 1600px):
   كل قسم وفئة وتخصص له أيقونة تمثّله حرفيًا. المفاتيح ثابتة كما كانت — تغيّرت الصور فقط. */
const IC = {
  feed: '<img src="icons/feed.png" alt="">',
  garages: '<img src="icons/garages.png" alt="">',
  scrap: '<img src="icons/scrap.png" alt="">',
  showrooms: '<img src="icons/showrooms.png" alt="">',
  tow: '<img src="icons/tow.png" alt="">',
  spaces: '<img src="icons/spaces.png" alt="">',
  parts: '<img src="icons/parts.png" alt="">',
  wash: '<img src="icons/wash.png" alt="">',
  tires: '<img src="icons/tires.png" alt="">',
  accessories: '<img src="icons/accessories.png" alt="">',
  chip: '<img src="icons/chip.png" alt="">',
  carNew: '<img src="icons/carNew.png" alt="">',
  carUsed: '<img src="icons/carUsed.png" alt="">',
  towHydraulic: '<img src="icons/towHydraulic.png" alt="">',
  towWinch: '<img src="icons/towWinch.png" alt="">',
  car: '<img src="icons/car.png" alt="">',
  plate: '<img src="icons/plate.png" alt="">',
  plateTransport: '<img src="icons/plate-transport.png" alt="">',
  plateBike: '<img src="icons/plate-bike.png" alt="">',
  wallet: '<img src="icons/wallet.png" alt="">',
  info: '<img src="icons/info.png" alt="">',
  shield: '<img src="icons/shield.png" alt="">',
  search: '<img src="icons/search.png" alt="">',
  requests: '<img src="icons/requests.png" alt="">',
  broadcast: '<img src="icons/broadcast.png" alt="">',
  whatsapp: '<img src="icons/whatsapp.png" alt="">',
  phone: '<img src="icons/phone.png" alt="">',
  request: '<img src="icons/request.png" alt="">',
  menu: '<img src="icons/menu.png" alt="">',
  close: '<img src="icons/close.png" alt="">',
  more: '<img src="icons/more.png" alt="">',
  /* keyProg: أيقونة تخصص «برمجة مفاتيح» — مسجّلة ضمن المجموعة المركّبة وجاهزة للربط عند عرض أيقونات التخصصات (البناء الحالي يعرض التخصصات نصيًا بشريحة chip) */
  keyProg: '<img src="icons/keyProg.png" alt="">'
};

const ic = (name, cls) => `<span class="ic${cls ? ' ' + cls : ''}">${IC[name] || ''}</span>`;
/* أيقونات فئات «خدمات أخرى» — مفاتيحها قيم البيانات العربية نفسها (البيانات لا تُترجم) */
const CAT_ICONS = {'محلات قطع غيار':'parts', 'مغاسل وتلميع سيارات':'wash', 'إطارات وبنشر وميزان':'tires', 'إكسسوارات وزينة':'accessories'};
const catIcon = cat => ic(CAT_ICONS[cat] || 'spaces');

const SECTIONS = [
  {key:'garages',   titleKey:'sec_garages',   icon:'garages',   data:'garages'},
  {key:'scrap',     titleKey:'sec_scrap',     icon:'scrap',     data:'scrapYards'},
  {key:'showrooms', titleKey:'sec_showrooms', icon:'showrooms', data:'showrooms'},
  {key:'tow',       titleKey:'sec_tow',       icon:'tow',       data:'towTrucks'},
  {key:'spaces',    titleKey:'sec_spaces',    icon:'spaces',    data:'carSpaces'},
];
function sectionOf(key){ return SECTIONS.find(s => s.key === key); }
function recordById(secKey, id){
  const s = sectionOf(secKey); if(!s) return null;
  return (D[s.data]||[]).find(r => r.id === Number(id)) || null;
}

/* ---------- التنقّل ---------- */
let route = {name:'feed'};
let navPushed = false, suppressPop = false;
function go(r){
  if (JSON.stringify(r) === JSON.stringify(route)) { render(); window.scrollTo(0,0); return; }
  route = r;
  if (r.name === 'feed') {
    if (navPushed) { suppressPop = true; navPushed = false; try { history.back(); } catch(e){} }
  } else if (!navPushed) {
    try { history.pushState({borghiNav: 1}, ''); } catch(e){}
    navPushed = true;
  }
  render(); window.scrollTo(0,0);
}
window.addEventListener('popstate', () => {
  if (suppressPop) { suppressPop = false; return; }
  navPushed = false;
  route = {name:'feed'};
  render(); window.scrollTo(0,0);
});
// زر رجوع أندرويد عبر إضافة App الرسمية: من أي صفحة يرجع للموجز، وبالموجز ضغطة أولى تنبّه والثانية تطلع (طلب يوسف: مثل انستقرام)
let lastBackAt = 0;
try {
  const CapApp = window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.App;
  if (CapApp && CapApp.addListener) {
    CapApp.addListener('backButton', () => {
      if (route && route.name !== 'feed') { go({name:'feed'}); return; }
      const now = Date.now();
      if (now - lastBackAt < 2500) { if (CapApp.exitApp) CapApp.exitApp(); return; }
      lastBackAt = now;
      toast(t('pressBackExit'));
    });
  }
} catch(e){}
function setNav(name){
  document.querySelectorAll('.bottomnav button').forEach(b =>
    b.classList.toggle('active', b.dataset.nav === name));
}
document.querySelectorAll('.bottomnav button').forEach(b => {
  b.addEventListener('click', () => {
    const n = b.dataset.nav;
    if(n === 'more'){ openDrawer(); return; }
    go({name:n});
  });
});

/* ---------- الدرج الجانبي ---------- */
const drawer = document.getElementById('drawer'), scrim = document.getElementById('scrim');
function openDrawer(){ drawer.classList.remove('hidden'); scrim.classList.remove('hidden'); }
function closeDrawer(){ drawer.classList.add('hidden'); scrim.classList.add('hidden'); }
document.getElementById('drawerBtn').addEventListener('click', openDrawer);
document.getElementById('drawerClose').addEventListener('click', closeDrawer);
scrim.addEventListener('click', closeDrawer);
let drawerItems = [];
function buildDrawer(){
  drawerItems = [
    {label:`${ic('feed')} ${t('nav_feed')}`, act:() => go({name:'feed'})},
    ...SECTIONS.map(s => ({label:`${ic(s.icon)} ${t(s.titleKey)}`, count:(D[s.data]||[]).length,
      act:() => go({name: s.key === 'spaces' ? 'spaces' : 'list', sec:s.key})})),
    {label:`${ic('carUsed')} ${t('sec_carsale')}`, act:() => go({name:'carsale'})},
    {label:`${ic('plate')} ${t('platesTitle')}`, act:() => go({name:'plates'})},
    {label:`${ic('shield')} ${t('sec_insurance')}`, act:() => go({name:'insurance'})},
    {label:`${ic('showrooms')} ${t('sec_dealers')}`, count:DEALERS.length, act:() => go({name:'dealers'})},
    {label:`${ic('search')} ${t('d_search')}`, act:() => { toggleSearch(true); }},
    {label:`${ic('broadcast')} ${t('d_broadcast')}`, act:() => openBroadcast()},
    {label:`${ic('requests')} ${t('d_my')}`, act:() => go({name:'my'})},
    {label:`${ic('wallet')} ${t('d_pay')}`, act:() => go({name:'pay'})},
    {label:`${ic('info')} ${t('d_about')}`, act:() => go({name:'about'})},
    {label:`${ic('shield')} ${t('d_verify')}`, act:() => go({name:'verify'})},
    {label:`${ic('shield')} ${t('d_privacy')}`, act:() => go({name:'privacy'})},
    {label:`${ic('request')} ${t('d_terms')}`, act:() => go({name:'terms'})},
  ];
  const langOptBtn = c => { const l = LANGS.find(x => x.code === c); return `<button type="button" class="lang-opt${l.code === LANG ? ' active' : ''}" onclick="setLang('${l.code}')">${l.name}</button>`; };
  const inMoreD = LANG_MORE.includes(LANG);
  const langBlock = `<div class="lang-block"><div class="lang-title">${t('language')}</div><div class="lang-opts">${LANG_PRIMARY.map(langOptBtn).join('')}</div>` +
    `<button type="button" class="lang-more-btn${inMoreD ? ' active' : ''}" onclick="toggleDrawerLangMore()">${t('langMore')} <span>${(drawerLangMoreOpen || inMoreD) ? '▴' : '▾'}</span></button>` +
    ((drawerLangMoreOpen || inMoreD) ? `<div class="lang-opts lang-more-opts">${LANG_MORE.map(langOptBtn).join('')}</div>` : '') + `</div>`;
  document.getElementById('drawerNav').innerHTML = drawerItems.map((it,i) =>
    `<button data-i="${i}"><span>${it.label}</span>${it.count != null ? `<span class="count-badge">${it.count}</span>` : ''}</button>`).join('') + langBlock;
  document.querySelectorAll('#drawerNav button[data-i]').forEach(b =>
    b.addEventListener('click', () => { closeDrawer(); drawerItems[Number(b.dataset.i)].act(); }));
}

window.toggleDrawerLangMore = () => { drawerLangMoreOpen = !drawerLangMoreOpen; buildDrawer(); };

/* ---------- اللغة: تطبيق وتبديل ---------- */
function applyLang(){
  document.documentElement.lang = LANG;
  document.documentElement.dir = isRTL() ? 'rtl' : 'ltr';
  document.title = t('docTitle');
  if(window.__borghiHintRefresh) window.__borghiHintRefresh();
  const set = (id, txt) => { const el = document.getElementById(id); if(el) el.textContent = txt; };
  set('brandTag', t('brandTag'));
  set('drawerTag', t('drawerTag'));
  set('drawerFoot', t('drawerFoot'));
  const si = document.getElementById('searchInput'); if(si) si.placeholder = t('searchPh');
  set('searchGo', t('search'));
  const db = document.getElementById('drawerBtn'); if(db) db.setAttribute('aria-label', t('menu'));
  const sb = document.getElementById('searchBtn'); if(sb) sb.setAttribute('aria-label', t('search'));
  const cur = LANGS.find(l => l.code === LANG);
  set('langBtn', cur ? cur.short : 'EN');
  document.querySelectorAll('.bottomnav button').forEach(b => {
    const lbl = b.querySelector('.nav-label');
    if(lbl) lbl.textContent = t('nav_' + b.dataset.nav);
  });
  buildDrawer();
}
function setLang(code){
  if(!LANGS.some(l => l.code === code)) return;
  LANG = code;
  drawerLangMoreOpen = false; langMoreOpenHdr = false;
  try { localStorage.setItem('borghi_lang', code); } catch(e){}
  applyLang();
  render();
}
window.setLang = setLang;
/* قائمة لغة الترويسة: العربية والإنجليزية مباشرة — والأردو والهندية والبنغالية خلف «المزيد» */
const langMenu = document.createElement('div');
langMenu.id = 'langMenu';
langMenu.className = 'lang-menu hidden';
document.body.appendChild(langMenu);
function renderLangMenu(){
  const inMore = LANG_MORE.includes(LANG);
  const opt = c => { const l = LANGS.find(x => x.code === c); return `<button type="button" class="lang-opt${l.code === LANG ? ' active' : ''}" onclick="pickLang('${l.code}')">${l.name}</button>`; };
  langMenu.innerHTML = `<div class="lang-title">${t('language')}</div><div class="lang-opts">${LANG_PRIMARY.map(opt).join('')}</div>` +
    `<button type="button" class="lang-more-btn${inMore ? ' active' : ''}" onclick="toggleLangMoreHdr()">${t('langMore')} <span>${(langMoreOpenHdr || inMore) ? '▴' : '▾'}</span></button>` +
    ((langMoreOpenHdr || inMore) ? `<div class="lang-opts lang-more-opts">${LANG_MORE.map(opt).join('')}</div>` : '');
}
window.toggleLangMoreHdr = () => { langMoreOpenHdr = !langMoreOpenHdr; renderLangMenu(); };
window.pickLang = code => { langMenu.classList.add('hidden'); setLang(code); };
document.getElementById('langBtn').addEventListener('click', e => {
  e.stopPropagation();
  if(langMenu.classList.contains('hidden')){ renderLangMenu(); langMenu.classList.remove('hidden'); }
  else langMenu.classList.add('hidden');
});
document.addEventListener('click', e => { if(!langMenu.classList.contains('hidden') && e.target.isConnected && !langMenu.contains(e.target)) langMenu.classList.add('hidden'); });

/* ---------- البحث ---------- */
const searchbar = document.getElementById('searchbar');
function toggleSearch(focus){
  searchbar.classList.toggle('hidden');
  if(focus && !searchbar.classList.contains('hidden')) document.getElementById('searchInput').focus();
}
document.getElementById('searchBtn').addEventListener('click', () => toggleSearch(true));
function doSearch(){
  const q = document.getElementById('searchInput').value.trim();
  if(q) go({name:'search', q});
}
document.getElementById('searchGo').addEventListener('click', doSearch);
window.feedSearchGo = () => {
  const el = document.getElementById('feedSearchInput');
  const q = el ? el.value.trim() : '';
  if(q) go({name:'search', q});
};
document.getElementById('searchInput').addEventListener('keydown', e => { if(e.key === 'Enter') doSearch(); });

/* ---------- مكونات ---------- */
function verifiedBadge(r){
  // الشارة لا تظهر إلا لمن أكمل التوثيق فعليًا (زيارة + اتفاق + توقيع) — المسجّل ذاتيًا يظهر بدونها
  return r && r.verified === true ? ` <span class="badge-verified">${t('verified')}</span>` : '';
}
function bizCard(secKey, r){
  const meta = [r.area, r.category ? catName(r.category) : '', r.truckType ? truckName(r.truckType) : ''].filter(Boolean).join(' • ');
  return `<button class="list-item" onclick="openProfile('${secKey}',${r.id})">
    <div class="grow"><div class="t">${esc(displayName(r))}${verifiedBadge(r)}</div>
    <div class="s">${esc(meta)}</div></div><span>${chev()}</span></button>`;
}
function emptyState(sec){
  const total = (D[sec.data]||[]).length;
  return `<div class="empty">${fmt(t('emptySec'), {total})}</div>`;
}

/* ---------- موجز الأقسام (إضافة 2026-12-26) ----------
   كل قسم له موجزه الخاص داخل صفحته، والموجز العام في الرئيسية يجمع منشورات كل الأقسام.
   قاعدة الأولوية واحدة في الكل: المحلات الموثّقة أولاً (وتظهر شارة التوثيق الزرقاء على منشوراتها)،
   ثم المحلات المسجّلة، ثم المستخدمون — والأحدث أولاً داخل كل فئة.
   المحتوى: منشورات موجودة أصلاً في التطبيق فقط (منشور Advance Checkup الظاهر في الموجز العام) —
   لا يُخترع أي منشور أو خبر أو عرض، وقسم بلا منشورات يعرض حالة فارغة صادقة. */
const FEED_POSTS = [
  {sec:'garages', bizId:1, bodyKey:'acBody', seq:1},
];
function feedTier(p){
  // ٠ = محل موثّق، ١ = محل مسجّل، ٢ = مستخدم
  if(p.bizId != null){
    const r = recordById(p.sec, p.bizId);
    if(r) return r.verified === true ? 0 : 1;
  }
  return 2;
}
function sortFeedPosts(posts){
  return [...posts].sort((a, b) => (feedTier(a) - feedTier(b)) || ((b.seq || 0) - (a.seq || 0)));
}
function feedPostCard(p){
  const r = p.bizId != null ? recordById(p.sec, p.bizId) : null;
  if(!r || !r.isActive) return '';
  const s = sectionOf(p.sec);
  const secWord = p.sec === 'garages' ? t('garageWord') : (s ? t(s.titleKey) : '');
  const meta = [secWord, (r.specialties||[]).map(v => specName(v)).join('، ')].filter(Boolean).join(' • ');
  return `<div class="card"><div class="feed-head"><img src="icon.png" alt="">
    <div><div style="font-weight:800">${esc(displayName(r))}${verifiedBadge(r)}</div>
    <div class="muted">${ic('chip')} ${esc(meta)}</div></div></div>
    <div class="feed-body">${t(p.bodyKey)}</div>
    <div class="btn-row">
      <button class="btn btn-accent" onclick="openProfile('${p.sec}',${r.id})">${t('garagePage')}</button>
      ${r.phone ? `<a class="btn btn-wa" href="${waLink(r.phone, t('waGreetingAC'))}" target="_blank" rel="noopener">${t('whatsapp')}</a>` : ''}
    </div></div>`;
}
function sectionFeedHTML(secKey, secName, cat){
  const posts = sortFeedPosts(FEED_POSTS.filter(p => p.sec === secKey && (cat == null || p.cat === cat)));
  let h = `<div class="section-title">${ic('feed')} ${esc(fmt(t('feedTitle'), {sec: secName}))}</div>`;
  h += posts.length ? posts.map(feedPostCard).join('')
    : `<div class="empty">${t('feedEmpty')}<div style="margin-top:6px;font-size:12.5px">${t('feedEmptySoon')}</div></div>`;
  return h;
}
window.openProfile = (secKey, id) => go({name:'profile', sec:secKey, id});
window.platesSoon = () => toast(t('platesSoonToast'));
window.goVerify = () => go({name:'verify'});
window.goLegal = (name) => { closeSheet(); go({name}); };

/* ---------- الشاشات ---------- */
function renderFeed(){
  setNav('feed');
  let h = `<div class="feed-search">${ic('search')}<input id="feedSearchInput" type="search" placeholder="${t('searchPh')}" aria-label="${t('search')}" onkeydown="if(event.key==='Enter')feedSearchGo()"><button type="button" onclick="feedSearchGo()">${t('search')}</button></div>`;
  h += `<div class="stories">` + SECTIONS.map(s =>
    `<button class="story" onclick="goSection('${s.key}')"><span class="story-ring"><img src="icons/${s.icon}.png" alt=""></span><span class="story-label">${t(s.titleKey)}</span></button>`).join('') + `</div>`;
  h += `<div class="section-title">${t('newArrivals')}</div>
  <div class="card post-card"><img class="post-banner" src="banner.jpg" alt="">
  <div class="post-pad"><div class="feed-head"><img src="icon.png" alt="">
    <div><div style="font-weight:800">برغي | Borghi</div><div class="muted">${t('feedSub')}</div></div></div>
    <div class="feed-body">${t('feedBody')}</div></div></div>`;
  // الموجز العام: منشورات كل الأقسام بنفس قاعدة الأولوية (موثّق ← محل ← مستخدم، والأحدث أولاً)
  h += notifyBannerHTML();
  h += sortFeedPosts(FEED_POSTS).map(feedPostCard).join('');
  h += `<div class="section-title">${t('sectionsTitle')}</div><div class="sec-grid">`;
  h += SECTIONS.map(s => {
    const n = active(D[s.data]).length, tot = (D[s.data]||[]).length;
    return `<button class="sec-tile" onclick="goSection('${s.key}')">
      <img src="icons/${s.icon}.png" alt="">
      <div class="tt">${t(s.titleKey)}</div>
      <div class="ss">${n ? fmt(t('activeNowPart'), {n}) : ''}${fmt(t('registeredOnPlatform'), {n: tot})}</div></button>`;
  }).join('');
  const spaceCats = Object.keys(CAT_ICONS).filter(c => (D.carSpaces||[]).some(r => r.category === c));
  h += spaceCats.map(c => {
    const all = D.carSpaces.filter(r => r.category === c), n = active(all).length;
    return `<button class="sec-tile" onclick="go({name:'spacelist',cat:'${esc(c)}'})">
      <img src="icons/${CAT_ICONS[c]}.png" alt="">
      <div class="tt">${esc(catName(c))}</div>
      <div class="ss">${n ? fmt(t('activeNowPart'), {n}) : ''}${fmt(t('registeredOnPlatform'), {n: all.length})}</div></button>`;
  }).join('');
  h += `<button class="sec-tile" onclick="go({name:'carsale'})">
      <img src="icons/carUsed.png" alt="">
      <div class="tt">${t('sec_carsale')}</div>
      <div class="ss">${t('carsTileSub')}</div></button>`;
  h += `<button class="sec-tile" onclick="go({name:'plates'})">
      <img src="icons/plate.png" alt="">
      <div class="tt">${t('sec_plates')}</div>
      <div class="ss">${t('platesTileSub')}</div></button>`;
  h += `<button class="sec-tile" onclick="go({name:'insurance'})">
      <img src="icons/shield.png" alt="">
      <div class="tt">${t('sec_insurance')}</div>
      <div class="ss">${t('insTileSub')}</div></button>`;
  h += `</div>`;
  h += `<div class="note">${t('feedNote')}</div>`;
  $view.innerHTML = h;
}
window.goSection = key => go({name: key === 'spaces' ? 'spaces' : 'list', sec:key});

function renderList(secKey){
  const s = sectionOf(secKey);
  setNav(secKey === 'garages' ? 'garages' : secKey === 'scrap' ? 'scrap' : 'more');
  const act = active(D[s.data]);
  let h = `<div class="section-title">${ic(s.icon)} ${t(s.titleKey)}</div>`;
  if(secKey === 'showrooms') h += govCardHTML();
  h += sectionFeedHTML(secKey, t(s.titleKey));
  h += act.length ? act.map(r => bizCard(secKey, r)).join('') : emptyState(s);
  if(secKey === 'scrap'){
    const cars = (D.scrapCars||[]).filter(c => { const y = (D.scrapYards||[]).find(x => x.id === c.scrapYardId); return y && y.isActive; });
    h += `<div class="section-title">${ic('car')} ${t('carsArrived')}</div>`;
    h += cars.length ? cars.map(c => `<div class="card"><h3>${esc(c.make)} ${esc(c.model)} ${esc(c.year)}</h3>
      <div class="muted">${esc(c.color||'')} • ${esc(c.condition||'')}</div></div>`).join('')
      : `<div class="empty">${t('noCars')}</div>`;
    h += `<div class="btn-row"><button class="btn btn-accent" onclick="openBroadcast()">${ic('broadcast')} ${t('broadcastBtn')}</button></div>`;
  }
  $view.innerHTML = h;
}

function renderSpaces(){
  setNav('more');
  const cats = [...new Set((D.carSpaces||[]).map(r => r.category).filter(Boolean))];
  let h = `<div class="section-title">${ic('spaces')} ${t('sec_spaces')}</div><div class="muted" style="margin-bottom:10px">${t('spacesIntro')}</div>`;
  h += sectionFeedHTML('spaces', t('sec_spaces'));
  h += cats.map(c => {
    const all = D.carSpaces.filter(r => r.category === c), n = active(all).length;
    return `<button class="list-item" onclick="go({name:'spacelist',cat:'${esc(c)}'})">
      ${catIcon(c)}
      <div class="grow"><div class="t">${esc(catName(c))}</div><div class="s">${n ? fmt(t('activeNowPart'), {n}) : ''}${fmt(t('registeredShort'), {n: all.length})}</div></div><span>${chev()}</span></button>`;
  }).join('');
  $view.innerHTML = h;
}
function renderSpaceList(cat){
  setNav('more');
  const all = (D.carSpaces||[]).filter(r => r.category === cat);
  const act = active(all);
  let h = `<div class="section-title">${catIcon(cat)} ${esc(catName(cat))}</div>`;
  h += sectionFeedHTML('spaces', catName(cat), cat);
  h += act.length ? act.map(r => bizCard('spaces', r)).join('')
    : `<div class="empty">${fmt(t('emptyCat'), {cat: esc(catName(cat)), n: all.length})}</div>`;
  $view.innerHTML = h;
}

function hoursLine(r){
  if(r.workingHours) return r.workingHours;
  if(r.openTime && r.closeTime){
    let s = `${r.openTime} – ${r.closeTime}`;
    if(r.closedDays && r.closedDays.length) s += ` • ${t('closedPrefix')}${r.closedDays.map(d => DAYS_I18N[LANG][d]).join('، ')}`;
    return s;
  }
  return '';
}
function renderProfile(secKey, id){
  const r = recordById(secKey, id); if(!r){ go({name:'feed'}); return; }
  setNav('more');
  const s = sectionOf(secKey);
  const rows = [];
  const add = (k,v) => { if(v) rows.push(`<div class="kv"><b>${k}</b><span>${esc(v)}</span></div>`); };
  add(t('p_section'), t(s.titleKey));
  add(t('p_area'), r.area); add(t('p_address'), r.address);
  if(r.specialties && r.specialties.length) rows.push(`<div class="kv"><b>${t('p_specialties')}</b><span>${ic('chip')} ${esc(r.specialties.map(specName).join('، '))}</span></div>`);
  add(t('p_carMakes'), (r.carMakes||[]).join('، '));
  add(t('p_category'), r.category ? catName(r.category) : ''); add(t('p_services'), (r.services||[]).join('، '));
  add(t('p_brands'), (r.brands||[]).join('، '));
  if(r.sells && r.sells.length) rows.push(`<div class="kv"><b>${t('p_sells')}</b><span>${r.sells.map(v => `${ic(v === 'جديدة' ? 'carNew' : v === 'مستعملة' ? 'carUsed' : 'car')} ${esc(sellName(v))}`).join('، ')}</span></div>`);
  if(r.truckType) rows.push(`<div class="kv"><b>${t('p_truck')}</b><span>${ic(r.truckType === 'ونش' ? 'towWinch' : 'towHydraulic')} ${esc(truckName(r.truckType))}</span></div>`);
  add(t('p_24h'), r.is24h ? t('yes') : '');
  add(t('p_hours'), hoursLine(r)); add(t('p_phone'), r.phone);
  let extra = '';
  if(secKey === 'garages'){
    const svcs = (D.services||[]).filter(x => x.garageId === r.id);
    const prods = (D.products||[]).filter(x => x.garageId === r.id);
    if(svcs.length) extra += `<div class="section-title">${t('servicesTitle')}</div>` + svcs.map(x =>
      `<div class="card"><h3>${esc(x.name)}</h3><div class="muted">${esc(x.description||'')}</div>
       ${x.price != null ? `<div>${esc(fmt(t('priceLine'), {p: x.price}))}</div>` : ''}</div>`).join('');
    if(prods.length) extra += `<div class="section-title">${t('productsTitle')}</div>` + prods.map(x =>
      `<div class="card"><h3>${esc(x.name)}</h3><div class="muted">${esc(x.condition||'')} • ${esc(x.availability||'')}</div>
       ${x.price != null ? `<div>${esc(fmt(t('priceLine'), {p: x.price}))}</div>` : ''}</div>`).join('');
  }
  $view.innerHTML = `<div class="card">
    <h3>${esc(displayName(r))}${verifiedBadge(r)}</h3>
    ${r.description ? `<div class="feed-body">${esc(r.description)}</div>` : ''}
    <div style="margin-top:8px">${rows.join('')}</div>
    <div class="btn-row">
      ${r.phone ? `<a class="btn btn-wa" href="${waLink(r.phone)}" target="_blank" rel="noopener">${ic('whatsapp')} ${t('whatsapp')}</a>
      <a class="btn btn-ghost" href="${telLink(r.phone)}">${ic('phone')} ${t('call')}</a>` : ''}
      <button class="btn btn-accent" onclick="openRequest('${secKey}',${r.id})">${ic('request')} ${t('sendRequest')}</button>
    </div>
    <div class="note">${t('profileNote')} <a href="#" onclick="goVerify();return false">${t('badgeLinkQ')}</a></div>
  </div>${extra}`;
}

/* ---------- البحث الموحّد (توسعة 2026-12-29 بطلب يوسف: مكان بحث ظاهر يقدر يبحث في أي شيء) ----------
   يفهرس كل ما في التطبيق فعلًا: الأقسام والأدلة نفسها، الأنشطة الظاهرة في كل قسم،
   القطع بكل حقولها النصية، شركات التأمين، الوكالات، ماركات وموديلات «سيارات للبيع»،
   أنواع الأرقام، وبطاقة الخدمة الحكومية. الأنشطة المخفية لا تُفهرس ولا تظهر أبدًا. */
function normSearch(s){
  return String(s ?? '').toLowerCase()
    .replace(/[\u064B-\u065F\u0670\u0640]/g, '')
    .replace(/[إأآ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/ك/g, 'ک').replace(/ي/g, 'ی').replace(/ھ/g, 'ہ').replace(/ے/g, 'ی')
    .replace(/\s+/g, ' ').trim();
}
const strAllLangs = key => LANGS.map(l => (STR[l.code] && STR[l.code][key]) || '').join(' ');
const GOV_SEARCH_WORDS = 'مرور فحص فحص المركبة البحرين سجل المركبة حوادث شاصي لوحة تسجيل خدمة حكومية حكومة traffic vehicle record accidents inspection vin plate registration government bahrain ٹریفک گاڑی ریکارڈ حادثات معائنہ نمبر پلیٹ رجسٹریشن حکومت بحرین';
function searchRow(icon, title, sub, onclick){
  return `<button class="list-item" onclick="${onclick}">
    <div class="grow"><div class="t">${ic(icon)} ${esc(title)}</div>
    ${sub ? `<div class="s">${esc(sub)}</div>` : ''}</div><span>${chev()}</span></button>`;
}
window.openInsurer = i => {
  go({name:'insurance'});
  setTimeout(() => { const el = document.getElementById('ins-' + i); if(el) el.scrollIntoView({block:'start'}); }, 80);
};
window.openDealer = i => {
  dealerQuery = '';
  go({name:'dealers'});
  setTimeout(() => { const el = document.getElementById('dl-' + i); if(el) el.scrollIntoView({block:'start'}); }, 80);
};
function renderSearch(q){
  setNav('more');
  const qn = normSearch(q);
  const grp = (titleKey, inner) => inner ? `<div class="section-title">${t(titleKey)}</div>` + inner : '';

  /* الأقسام والأدلة نفسها + بطاقة الخدمة الحكومية (مكانها قائمة المعارض) */
  const navHits = [];
  const navTry = (icon, title, sub, hay, onclick) => { if(normSearch(hay).includes(qn)) navHits.push(searchRow(icon, title, sub, onclick)); };
  for(const s of SECTIONS)
    navTry(s.icon, t(s.titleKey), '', strAllLangs(s.titleKey), `goSection('${s.key}')`);
  for(const c of Object.keys(CAT_ICONS)){
    if(!(D.carSpaces||[]).some(r => r.category === c)) continue;
    navTry(CAT_ICONS[c], catName(c), t('sec_spaces'),
      c + ' ' + LANGS.map(l => (CAT_I18N[c] || {})[l.code] || '').join(' '),
      `go({name:'spacelist',cat:'${esc(c)}'})`);
  }
  navTry('carUsed', t('sec_carsale'), t('carsTileSub'), strAllLangs('sec_carsale') + ' ' + strAllLangs('carsTitle'), `go({name:'carsale'})`);
  navTry('plate', t('sec_plates'), t('platesTileSub'), strAllLangs('sec_plates') + ' ' + strAllLangs('platesTitle'), `go({name:'plates'})`);
  navTry('shield', t('sec_insurance'), t('insTileSub'), strAllLangs('sec_insurance') + ' ' + strAllLangs('insTitle'), `go({name:'insurance'})`);
  navTry('showrooms', t('sec_dealers'), '', strAllLangs('sec_dealers') + ' ' + strAllLangs('dlTitle'), `go({name:'dealers'})`);
  navTry('shield', t('govTitle'), t('govBadge') + ' • ' + t('sec_showrooms'),
    strAllLangs('govTitle') + ' ' + strAllLangs('govDesc') + ' ' + strAllLangs('govNote') + ' ' + GOV_SEARCH_WORDS,
    `go({name:'list',sec:'showrooms'})`);

  /* الأنشطة الظاهرة في كل الأقسام */
  let hits = [];
  for(const s of SECTIONS){
    for(const r of active(D[s.data])){
      const hay = [r.name, displayName(r), r.area, r.address, r.category, r.category ? catName(r.category) : '', (r.specialties||[]).join(' '), (r.specialties||[]).map(specName).join(' '), (r.services||[]).join(' '), (r.brands||[]).join(' '), (r.carMakes||[]).join(' '), r.truckType || '', r.truckType ? truckName(r.truckType) : '', r.description || ''].join(' ');
      if(normSearch(hay).includes(qn)) hits.push({s, r});
    }
  }

  /* القطع والمنتجات — الاسم وكل الحقول النصية الأخرى في سجل القطعة واسم محلّها */
  const parts = [];
  for(const p of (D.products||[])){
    const g = (D.garages||[]).find(x => x.id === p.garageId);
    if(!g || !g.isActive) continue;
    const hay = [p.name, p.availability, p.category, p.brand, p.model, p.desc, p.description, displayName(g), g.name].filter(Boolean).join(' ');
    if(normSearch(hay).includes(qn)) parts.push({p, g});
  }

  /* شركات التأمين — بالاسم العربي أو الإنجليزي */
  const insHits = [];
  INSURERS.forEach((ins, i) => { if(normSearch(ins.name + ' ' + ins.en).includes(qn)) insHits.push({ins, i}); });

  /* الوكالات — باسم الوكالة أو أي ماركة عندها أو منطقتها */
  const dlHits = [];
  DEALERS.forEach((d, i) => {
    const hay = d.name + ' ' + d.en + ' ' + d.brands.map(b => b.ar + ' ' + b.en + ' ' + (b.area || '')).join(' ');
    if(normSearch(hay).includes(qn)) dlHits.push({d, i});
  });

  /* سيارات للبيع — الماركات والموديلات المعروفة في نموذج العرض (لا إعلانات حية منشورة في هذا الإصدار) */
  const carHits = [];
  for(const make of Object.keys(SALE_MAKES)){
    if(normSearch(make).includes(qn)) carHits.push({title:make, sub:t('carsTileSub')});
    for(const m of SALE_MAKES[make])
      if(normSearch(m).includes(qn)) carHits.push({title:make + ' — ' + m, sub:t('carsTileSub')});
  }
  if(/^\d{4}$/.test(q.trim())){
    const y = Number(q.trim());
    if(y >= 1990 && y <= 2026) carHits.push({title:t('sec_carsale'), sub:String(y)});
  }

  /* أنواع الأرقام للبيع */
  const plateHits = [];
  for(const p of PLATE_TYPES){
    if(normSearch(strAllLangs(p.nameKey) + ' ' + strAllLangs(p.descKey)).includes(qn))
      plateHits.push(p);
  }

  let h = `<div class="section-title">${ic('search')} ${esc(fmt(t('resultsFor'), {q}))}</div>`;
  h += grp('srchSections', navHits.join(''));
  h += grp('srchBiz', hits.map(({s, r}) => bizCard(s.key, r)).join(''));
  h += parts.length ? `<div class="section-title">${t('matchingParts')}</div>` + parts.map(({p, g}) =>
    `<div class="card"><h3>${esc(p.name)}</h3><div class="muted">${t('atWord')} ${esc(displayName(g))} • ${esc(p.availability||'')}</div>
     ${p.price != null ? `<div>${esc(fmt(t('priceLine'), {p: p.price}))}</div>` : ''}</div>`).join('') : '';
  h += grp('srchInsurers', insHits.map(({ins, i}) => searchRow('shield', isRTL() ? ins.name : ins.en, isRTL() ? ins.en : ins.name, `openInsurer(${i})`)).join(''));
  h += grp('sec_dealers', dlHits.map(({d, i}) => searchRow('showrooms', isRTL() ? d.name : d.en, d.brands.map(b => dlBrandName(b)).join('، '), `openDealer(${i})`)).join(''));
  h += grp('sec_carsale', carHits.slice(0, 12).map(c => searchRow('carUsed', c.title, c.sub, `go({name:'carsale'})`)).join(''));
  h += grp('platesTypesTitle', plateHits.map(p => searchRow('plate', t(p.nameKey), t('sec_plates'), `go({name:'plates'})`)).join(''));
  if(!navHits.length && !hits.length && !parts.length && !insHits.length && !dlHits.length && !carHits.length && !plateHits.length)
    h += `<div class="empty">${t('noResults')}</div>
    <div class="btn-row"><button class="btn btn-accent" onclick="openBroadcast()">${ic('broadcast')} ${t('broadcastBtn')}</button></div>`;
  $view.innerHTML = h;
}
function kindName(kind){
  if(kind === 'طلب / حجز') return t('kindRequest');
  if(kind === 'بث طلب قطعة') return t('kindBroadcast');
  return kind;
}
function renderMy(){
  setNav('more');
  const reqs = JSON.parse(localStorage.getItem('borghi_requests') || '[]');
  let h = `<div class="section-title">${ic('requests')} ${t('myTitle')}</div>
  <div class="note">${t('myNote')}</div>`;
  h += reqs.length ? reqs.map(x => `<div class="card"><h3>${esc(x.title)}</h3>
    <div class="muted">${esc(x.when)} • ${esc(kindName(x.kind))}</div><div class="feed-body">${esc(x.details)}</div></div>`).join('')
    : `<div class="empty">${t('myEmpty')}</div>`;
  $view.innerHTML = h;
}
function renderPay(){
  setNav('more');
  $view.innerHTML = `<div class="section-title">${ic('wallet')} ${t('payTitle')}</div><div class="card">
    <div class="feed-body">${t('payBody')}</div>
    <div class="kv"><b>${t('payBenefit')}</b><span>BenefitPay</span></div>
    <div class="kv"><b>${t('payTransfer')}</b><span>${t('payTransferVal')}</span></div>
    <div class="kv"><b>${t('payCash')}</b><span>${t('payCashVal')}</span></div>
    <div class="kv"><b>${t('payPOS')}</b><span>${t('payPOSVal')}</span></div>
    <div class="note">${t('payNote')}</div></div>`;
}
function renderAbout(){
  setNav('more');
  $view.innerHTML = `<div class="section-title">${ic('info')} ${t('d_about')}</div><div class="card">
    <div class="feed-body">${t('about1')}</div>
    <div class="feed-body">${t('about2')}</div>
    <div class="feed-body">${t('about3')}</div>
    <div class="kv"><b>${t('contact')}</b><span>borghi.bh@outlook.com</span></div>
    <div class="btn-row"><button class="btn btn-ghost" onclick="goVerify()">${ic('shield')} ${t('aboutBtn')}</button><button class="btn btn-ghost" onclick="go({name:'privacy'})">${ic('shield')} ${t('d_privacy')}</button><button class="btn btn-ghost" onclick="go({name:'terms'})">${ic('request')} ${t('d_terms')}</button></div></div>`;
}
function renderPrivacy(){
  setNav('more');
  $view.innerHTML = `<div class="section-title">${ic('shield')} ${t('privTitle')}</div><div class="card">
    <div class="feed-body">${t('privBody')}</div>
    <div class="kv"><b>${t('contact')}</b><span>borghi.bh@outlook.com</span></div></div>`;
}
function renderTerms(){
  setNav('more');
  $view.innerHTML = `<div class="section-title">${ic('request')} ${t('termsTitle')}</div><div class="card">
    <div class="feed-body">${t('termsBody')}</div></div>`;
}
function renderVerify(){
  setNav('more');
  const total = SECTIONS.reduce((n, s) => n + (D[s.data]||[]).length, 0);
  const pub = SECTIONS.reduce((n, s) => n + active(D[s.data]).length, 0);
  const kvRow = (k, v) => `<div class="kv"><b>${k}</b><span>${v}</span></div>`;
  $view.innerHTML = `<div class="section-title">${ic('shield')} ${t('vTitle')}</div>
  <div class="card">
    <div class="feed-body">${t('vIntro1')}</div>
    <div class="feed-body">${t('vIntro2')}</div>
  </div>
  <div class="section-title">${ic('shield')} ${t('vTiersTitle')}</div>
  <div class="card">
    <div class="feed-body">${t('vTier1')}</div>
    <div class="feed-body">${t('vTier2')}</div>
  </div>
  <div class="section-title">${ic('shield')} ${t('vWhyTitle')}</div>
  <div class="card">
    <div class="feed-body">${t('vWhyIntro')}</div>
    ${kvRow(t('rowBadgeK'), t('rowBadgeV'))}
    ${kvRow(t('rowVisK'), t('rowVisV'))}
    ${kvRow(t('rowChatK'), t('rowChatV'))}
    ${kvRow(t('rowCouponsK'), t('rowCouponsV'))}
    ${kvRow(t('rowSupportK'), t('rowSupportV'))}
    <div class="note">${t('vWhyNote')}</div>
  </div>
  <div class="section-title">${ic('shield')} ${t('vJourneyTitle')}</div>
  <div class="card">
    <div class="feed-body">${t('vJ1')}</div>
    <div class="feed-body">${t('vJ2')}</div>
    <div class="feed-body">${t('vJ3')}</div>
    <div class="feed-body">${t('vJ4')}</div>
    <div class="feed-body">${t('vJ5')}</div>
  </div>
  <div class="section-title">${ic('info')} ${t('vBadgeTitle')}</div>
  <div class="card">
    <div class="feed-body">${t('vBadge1')}</div>
    <div class="feed-body">${t('vBadge2')}</div>
    <div class="note">${t('vBadgeNote')}</div>
  </div>
  <div class="card">
    <div class="feed-body">${fmt(t('vNumbers'), {total, pub})}</div>
    <div class="feed-body">${t('vJoin')}</div>
    <div class="kv"><b>${t('contact')}</b><span>borghi.bh@outlook.com</span></div>
    <div class="note">${t('vStageNote')}</div>
  </div>`;
}

/* ---------- أرقام للبيع + التأمينات (إضافتا 2026-12-26 — منقولة من نسخة العرض المعتمدة) ----------
   الأرقام: قسم معاينة صادق يفتح فعليًا مع مرحلة الحسابات — لا إعلانات مخترعة أبدًا.
   التأمينات: خدمة ربط فقط — أسماء الشركات وروابطها الرسمية كما هي عند الشركات، بلا أسعار أو عروض. */
const GOV_SERVICE_URL = 'https://bahrain.bh/wps/portal/en/BNP/ServicesCatalogue/GSX-UI-PServiceDetails?psID=3220';
function govCardHTML(){
  return `<div class="card gov-card">
    <div style="display:flex;gap:10px;align-items:flex-start;flex-wrap:wrap">${ic('shield','ic-lg')}
      <div style="flex:1;min-width:220px">
        <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap"><h3 style="margin:0">${t('govTitle')}</h3><span class="pill pill-green">${t('govBadge')}</span></div>
        <div class="muted" style="margin-top:5px;font-size:13.5px;line-height:1.8">${t('govDesc')}</div>
      </div></div>
    <a class="btn btn-gov" href="${GOV_SERVICE_URL}" target="_blank" rel="noopener" style="display:flex;justify-content:center;margin-top:12px">${t('govBtn')}</a>
    <div class="muted" style="margin-top:10px;font-size:12.5px;line-height:1.75">${t('govNote')}</div>
  </div>`;
}
const PLATE_TYPES = [
  {key:'private',   nameKey:'ptype_private',   descKey:'ptype_privateD',   icon:'icons/plate.png'},
  {key:'transport', nameKey:'ptype_transport', descKey:'ptype_transportD', icon:'icons/plate-transport.png'},
  {key:'joint',     nameKey:'ptype_joint',     descKey:'ptype_jointD',     icon:'icons/plate-transport.png'},
  {key:'bike',      nameKey:'ptype_bike',      descKey:'ptype_bikeD',      icon:'icons/plate-bike.png'},
];
let selectedPlateType = 'private';
window.selectPlateType = key => { if(PLATE_TYPES.some(p => p.key === key)){ selectedPlateType = key; renderPlates(); } };
function renderPlates(){
  setNav('more');
  const step = (n, txt) => `<div class="step-row"><span class="chip" style="margin:0">${n}</span><div style="font-size:14px;line-height:1.8">${txt}</div></div>`;
  const sel = PLATE_TYPES.find(p => p.key === selectedPlateType) || PLATE_TYPES[0];
  $view.innerHTML = `<div class="section-title">${ic('plate')} ${t('platesTitle')}</div>
  <div class="muted" style="margin-bottom:10px;line-height:1.7">${t('platesIntro')}</div>
  ${sectionFeedHTML('plates', t('sec_plates'))}
  <div class="card plates-card">
    <div style="display:flex;gap:10px;align-items:flex-start;flex-wrap:wrap">${ic('plate','ic-lg')}
      <div style="flex:1;min-width:220px">
        <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap"><h3 style="margin:0">${t('platesWhoTitle')}</h3><span class="pill pill-accent">${t('platesBadge')}</span></div>
        <div class="feed-body">${t('platesWho1')}</div>
        <div class="muted" style="font-size:13.5px;line-height:1.8">${t('platesWho2')}</div>
      </div></div>
    ${step(1, t('platesStep1'))}
    ${step(2, t('platesStep2'))}
    ${step(3, t('platesStep3'))}
    <button class="btn btn-accent" style="display:flex;justify-content:center;width:100%;margin-top:14px" onclick="platesSoon()">${t('platesPostBtn')}</button>
  </div>
  <div class="card">
    <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap"><h3 style="margin:0">${t('platesTypesTitle')}</h3><span class="pill pill-accent">${t('platesTypesBadge')}</span></div>
    <div class="muted" style="margin-top:8px;font-size:13.5px;line-height:1.85">${t('platesTypesIntro')}</div>
    <div class="ptype-grid">${PLATE_TYPES.map(p => `
      <button type="button" class="ptype${p.key === selectedPlateType ? ' active' : ''}" onclick="selectPlateType('${p.key}')">
        <img src="${p.icon}" alt="">
        <span class="ptype-txt"><b>${t(p.nameKey)}</b><span class="d">${t(p.descKey)}</span></span>
      </button>`).join('')}
    </div>
    <div class="muted" style="margin-top:11px;font-size:13px;line-height:1.8">${fmt(t('platesTypeSelected'), {type: t(sel.nameKey)})}</div>
    <div class="note">${t('platesTypesNote')}</div>
  </div>
  <div class="empty" style="padding:26px 16px">
    <div style="font-weight:800;font-size:16.5px;color:var(--text)">${t('platesEmptyTitle')}</div>
    <div style="margin-top:6px;line-height:1.85">${t('platesEmptyBody')}</div>
    <div style="margin-top:12px"><span class="chip">${t('platesField1')}</span><span class="chip">${t('platesField2')}</span><span class="chip">${t('platesField3')}</span><span class="chip">${t('platesField4')}</span></div>
    <div style="margin-top:10px;font-size:12.5px">${t('platesFieldsNote')}</div>
  </div>
  <div class="note">${t('platesNote')}</div>`;
}

const INSURERS = [
  {name:'الشركة البحرينية الكويتية للتأمين', en:'GIG Bahrain (BKIC)', type:'conv', capKey:'capBKIC', group:'buy', url:'https://bkic.com/bh/our-products/motor', renew:'https://online.bkic.com/bh/motor/renewal'},
  {name:'سوليدرتي البحرين', en:'Solidarity Bahrain', type:'takaful', capKey:'capSolidarity', group:'buy', url:'https://online.solidarity.bh/new-policy', renew:'https://online.solidarity.bh/motor-insurance/quick-renew-motor-policy'},
  {name:'مجموعة الخليج للتأمين (الخليج)', en:'GIG Gulf', type:'conv', capKey:'capGIGGulf', group:'buy', url:'https://www.giggulf.bh/en/personal/products/car-insurance', renew:'https://online.gig-gulf.com/motor-insurance-renewal/renewal?country=bahrain'},
  {name:'سنك للتأمين', en:'SNIC Insurance', type:'conv', capKey:'capSNIC', group:'buy', url:'https://www.snic.com.bh/motor/new', renew:'https://www.snic.com.bh/motor/quick-renewal'},
  {name:'الشركة المتحدة للتأمين', en:'United Insurance (UIC)', type:'conv', capKey:'capUIC', group:'buy', url:'https://car.uic.bh/', noteKey:'insRenewAppUIC'},
  {name:'ليفا للتأمين', en:'LIVA Insurance', type:'conv', capKey:'capLIVA', group:'online', url:'https://www.livainsurance.bh/en/personal/car-insurance/', noteKey:'insNoRenew'},
  {name:'شركة التكافل الدولية', en:'Takaful International — GIG Takaful', type:'takaful', capKey:'capTakafulIntl', group:'online', url:'https://www.takafulbh.com/products/motor-insurance', renew:'https://www.takafulbh.com/products/quick-renew'},
  {name:'نيو إنديا للتأمين', en:'The New India Assurance — فرع البحرين', type:'conv', capKey:'capNewIndia', group:'online', url:'https://www.newindiabahrain.com/motor/get-a-quote', renew:'https://www.newindiabahrain.com/quick-renewal'},
  {name:'الشركة العربية السعودية للتأمين — ضمانة', en:'SAICO / DAMANA', type:'conv', capKey:'capDamana', group:'online', url:'https://buy.damana.com/', renew:'https://buy.damana.com/'},
  {name:'الشركة العربية للتأمين', en:'Arabia Insurance — فرع البحرين', type:'conv', capKey:'capArabia', group:'info', url:'https://bahrain.arabiainsurance.com/en/personal/car', noteKey:'insNoRenew'},
  {name:'اتحاد الخليج للتأمين وإعادة التأمين', en:'Gulf Union Insurance', type:'conv', capKey:'capGulfUnion', group:'info', url:'https://www.online.gulfunion.com.bh/dvlive/MotorQuote/Add-MotorQuote.aspx', renew:'https://www.online.gulfunion.com.bh/dvlive/MotorPolicy/QuickPayment.aspx'},
  {name:'ميدغلف تكافل', en:'Medgulf Takaful', type:'takaful', capKey:'capMedgulf', group:'site', url:'https://www.medgulftakaful.com.bh/medgulf_takaful_bh/', noteKey:'insNoRenew'},
  {name:'أورينت للتأمين — فرع البحرين', en:'Orient Insurance', type:'conv', capKey:'capOrient', group:'site', url:'https://www.insuranceuae.com/', noteKey:'insNoRenew'},
];
const INSURER_GROUPS = [
  {key:'buy', titleKey:'insG_buy', descKey:'insG_buyD'},
  {key:'online', titleKey:'insG_online', descKey:'insG_onlineD'},
  {key:'info', titleKey:'insG_info', descKey:'insG_infoD'},
  {key:'site', titleKey:'insG_site', descKey:'insG_siteD'},
];
function insurerCardHTML(ins){
  const typeBadge = `<span class="chip" style="margin:0">${ins.type === 'takaful' ? t('insTypeTakaful') : t('insTypeConv')}</span>`;
  const siteBadge = ins.group === 'site' ? `<span class="pill pill-warn">${t('insSiteOnly')}</span>` : '';
  const primary = isRTL() ? ins.name : ins.en;
  const secondary = isRTL() ? ins.en : ins.name;
  return `<div class="card" id="ins-${INSURERS.indexOf(ins)}">
    <div style="display:flex;gap:10px;align-items:flex-start;flex-wrap:wrap">${ic('shield','ic-lg')}
      <div style="flex:1;min-width:200px"><h3 style="margin:0;line-height:1.5">${esc(primary)}</h3>
      <div class="muted" dir="auto" style="font-size:12.5px;font-weight:600">${esc(secondary)}</div></div></div>
    <div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:10px;align-items:center">${typeBadge}${siteBadge}</div>
    <div class="muted" style="margin-top:8px;font-size:13.5px;line-height:1.8">${t(ins.capKey)}</div>
    ${ins.renew
      ? `<div class="btn-row" style="margin-top:12px"><a class="btn btn-accent ins-btn" href="${esc(ins.url)}" target="_blank" rel="noopener">${t('insBuyNew')}</a><a class="btn btn-ghost ins-btn" href="${esc(ins.renew)}" target="_blank" rel="noopener">${t('insRenew')}</a></div>`
      : `<a class="btn btn-accent" href="${esc(ins.url)}" target="_blank" rel="noopener" style="display:flex;justify-content:center;margin-top:12px">${ins.noteKey === 'insRenewAppUIC' ? t('insBuyNew') : t('insOfficialSite')}</a>`}
    ${ins.noteKey ? `<div class="muted" style="margin-top:9px;font-size:12.5px;line-height:1.7">${t(ins.noteKey)}</div>` : ''}
  </div>`;
}
function renderInsurance(){
  setNav('more');
  let h = `<div class="section-title">${ic('shield')} ${t('insTitle')}</div>
  <div class="muted" style="margin-bottom:10px;line-height:1.7">${t('insIntro')}</div>
  <div class="card ins-how-card">
    <div style="display:flex;gap:10px;align-items:flex-start;flex-wrap:wrap">${ic('shield','ic-lg')}
      <div style="flex:1;min-width:220px">
        <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap"><h3 style="margin:0">${t('insHowTitle')}</h3><span class="pill pill-accent">${t('insBadge')}</span></div>
        <div class="feed-body">${t('insHow1')}</div>
        <div class="muted" style="font-size:13.5px;line-height:1.8">${t('insHow2')}</div>
      </div></div>
  </div>`;
  h += INSURER_GROUPS.map(g => {
    const list = INSURERS.filter(i => i.group === g.key);
    return `<div class="section-title">${t(g.titleKey)} <span class="count-badge">${list.length}</span></div>
    <div class="muted" style="margin:-4px 2px 10px;line-height:1.7">${t(g.descKey)}</div>` +
    list.map(insurerCardHTML).join('');
  }).join('');
  h += `<div class="note">${t('insAboutList')}</div>`;
  $view.innerHTML = h;
}

/* ---------- وكالات السيارات (إضافة 2026-12-26 — دليل الوكالات الرسمية) ----------
   البيانات من تقرير بحث موثّق بتاريخ 2026-12-26 (سجل الوكالات الرسمية في البحرين):
   أسماء الوكالات وماركاتها وروابطها الرسمية ومناطقها وهواتفها المعلنة كما هي عند الوكالات —
   دليل ربط مجاني، والتعامل كله مباشرة مع الوكالة عبر موقعها الرسمي.
   مستبعد بأمر البحث: دونغفنغ (وكيلها الحالي غير مُتحقق)، وادعاء وكالة سوزوكي المنافس
   (سوزوكي عند محمد جلال وأولاده فقط)، وسيتروين وKGM كبيع سيارات جديدة (خدمة فقط). */
const DEALERS = [
  {name:'إبراهيم خليل كانو', en:'Ebrahim K. Kanoo', brands:[
    {ar:'تويوتا', en:'Toyota', url:'https://www.toyota.com.bh/', area:'سترة', phone:'+973 17730730'},
    {ar:'لكزس', en:'Lexus', url:'https://lexus.com.bh/', area:'سترة', phone:'+973 17737773'},
  ]},
  {name:'يوسف خليل المؤيد وأولاده', en:'Y.K. Almoayyed & Sons', brands:[
    {ar:'نيسان', en:'Nissan', url:'https://en.nissanbahrain.com/', area:'سترة', phone:'+973 17732732'},
    {ar:'إنفينيتي', en:'Infiniti', url:'https://www.infiniti-bahrain.com/', area:'سترة', phone:'+973 17731773'},
    {ar:'رينو', en:'Renault', url:'https://www.renault.bh/', area:'المعامير / سترة'},
  ]},
  {name:'المؤيد موتورز', en:'Almoayyed Motors', noteKey:'dlNoteLincoln', brands:[
    {ar:'فورد', en:'Ford', url:'https://www.fordbahrain.com/', area:'سترة', phone:'+973 17737373'},
    {ar:'لينكون', en:'Lincoln', url:'https://www.fordbahrain.com/', area:'سترة', phone:'+973 17737373'},
  ]},
  {name:'آسيا موتورز', en:'Asia Motors', brands:[
    {ar:'زيكر', en:'Zeekr', url:'https://zeekr.bh/', area:'سترة / المعامير', phone:'+973 77702000'},
    {ar:'ساوإيست', en:'Soueast', url:'https://www.almoayyed.com/', area:'سترة'},
  ]},
  {name:'الشركة الوطنية للسيارات', en:'National Motor Company (NMC)', brands:[
    {ar:'هوندا', en:'Honda', url:'https://www.nmc.com.bh/', area:'سترة', phone:'+973 17457100'},
    {ar:'شيفروليه', en:'Chevrolet', url:'https://chevrolet.nmc.com.bh/', area:'سترة', phone:'+973 17457211'},
    {ar:'جي إم سي', en:'GMC', url:'https://gmc.nmc.com.bh/', area:'سترة', phone:'+973 17457211'},
    {ar:'كاديلاك', en:'Cadillac', url:'https://cadillac.nmc.com.bh/', area:'سترة', phone:'+973 17457212'},
  ]},
  {name:'فيرست موتورز', en:'First Motors', brands:[
    {ar:'هيونداي', en:'Hyundai', url:'https://1stmotors.com/', area:'المعامير', phone:'+973 17121121'},
    {ar:'جينيسيس', en:'Genesis', url:'https://1stmotors.com/', area:'المعامير', phone:'+973 17121121'},
  ]},
  {name:'الأولى موتورز', en:'Aloula Motors', noteKey:'dlNoteGeely', brands:[
    {ar:'جيلي', en:'Geely', url:'https://www.geely.bh/', area:'العكر', phone:'+973 17121222'},
    {ar:'ريدارا', en:'Riddara', url:'https://1stmotors.com/', area:'المعامير / العكر', phone:'+973 17121222'},
  ]},
  {name:'بن هندي موتورز', en:'Bin Hindi Motors', brands:[
    {ar:'كيا', en:'Kia', url:'https://www.kiabahrain.com/', area:'العكر', phone:'+973 17702000'},
  ]},
  {name:'إخوان بهبهاني', en:'Behbehani Brothers', brands:[
    {ar:'فولكس واجن', en:'Volkswagen', url:'https://behbehani.com.bh/', area:'سترة', phone:'+973 17459999'},
    {ar:'أودي', en:'Audi', url:'https://behbehani.com.bh/', area:'سترة', phone:'+973 17459999'},
    {ar:'بورشه', en:'Porsche', url:'https://behbehani.com.bh/', area:'سترة', phone:'+973 17459999'},
    {ar:'سكودا', en:'Škoda', url:'https://behbehani.com.bh/', area:'سترة', phone:'+973 17459999'},
    {ar:'بنتلي', en:'Bentley', url:'https://behbehani.com.bh/', area:'سترة', phone:'+973 17459999'},
    {ar:'لامبورغيني', en:'Lamborghini', url:'https://behbehani.com.bh/', area:'ضاحية السيف', phone:'+973 17459999'},
    {ar:'جيب', en:'Jeep', url:'https://behbehani.com.bh/', area:'سترة', phone:'+973 17459999'},
    {ar:'دودج', en:'Dodge', url:'https://behbehani.com.bh/', area:'سترة', phone:'+973 17459999'},
    {ar:'رام', en:'Ram', url:'https://behbehani.com.bh/', area:'سترة', phone:'+973 17459999'},
    {ar:'كرايسلر', en:'Chrysler', url:'https://behbehani.com.bh/', area:'سترة', phone:'+973 17459999'},
    {ar:'فيات', en:'Fiat', url:'https://behbehani.com.bh/', area:'سترة', phone:'+973 17459999'},
    {ar:'ألفا روميو', en:'Alfa Romeo', url:'https://behbehani.com.bh/', area:'سترة', phone:'+973 17459999'},
  ]},
  {name:'يورو موتورز', en:'Euro Motors', brands:[
    {ar:'بي إم دبليو', en:'BMW', url:'https://euromotors.com.bh/', area:'سترة', phone:'+973 17750750'},
    {ar:'ميني', en:'MINI', url:'https://euromotors.com.bh/', area:'سترة', phone:'+973 17750750'},
    {ar:'رولز رويس', en:'Rolls-Royce', url:'https://euromotors.com.bh/', area:'سترة', phone:'+973 17750750'},
    {ar:'جاغوار', en:'Jaguar', url:'https://euromotors.com.bh/', area:'سترة', phone:'+973 17460460'},
    {ar:'لاند روفر', en:'Land Rover', url:'https://euromotors.com.bh/', area:'سترة', phone:'+973 17460460'},
    {ar:'فيراري', en:'Ferrari', url:'https://euromotors.com.bh/', area:'سترة', phone:'+973 17734734'},
    {ar:'مازيراتي', en:'Maserati', url:'https://euromotors.com.bh/', area:'سترة', phone:'+973 17734734'},
  ]},
  {name:'الحداد موتورز', en:'Al Haddad Motors', brands:[
    {ar:'مرسيدس-بنز', en:'Mercedes-Benz', url:'https://www.mercedes-benz-mena.com/bahrain/en/', area:'توبلي', phone:'+973 17785454'},
  ]},
  {name:'الحداد العالمية للسيارات', en:'Al Haddad International Motors', brands:[
    {ar:'بيستيون', en:'Bestune', url:'https://www.bestune.bh/', area:'توبلي', phone:'+973 17899899'},
  ]},
  {name:'الزياني موتورز', en:'Zayani Motors', brands:[
    {ar:'ميتسوبيشي', en:'Mitsubishi', url:'https://zmotors.com/', area:'المعامير', phone:'+973 17703703'},
    {ar:'إم جي', en:'MG', url:'https://zmotors.com/', area:'المعامير', phone:'+973 17703703'},
    {ar:'هونغتشي', en:'Hongqi', url:'https://zmotors.com/', area:'المعامير', phone:'+973 17703703'},
    {ar:'فوسو', en:'FUSO', url:'https://zmotors.com/', area:'المعامير', phone:'+973 17703703'},
  ]},
  {name:'خليل كانو موتورز', en:'Khalil Kanoo Motors', brands:[
    {ar:'مازدا', en:'Mazda', url:'https://khalilkanoomotors.com/', area:'توبلي', phone:'+973 17875777'},
    {ar:'جاك', en:'JAC', url:'https://jacbahrain.khalilkanoomotors.com/', area:'توبلي', phone:'+973 17875777'},
    {ar:'بايك', en:'BAIC', url:'https://baicbahrain.khalilkanoomotors.com/', area:'توبلي', phone:'+973 17875777'},
    {ar:'آركفوكس', en:'Arcfox', url:'https://khalilkanoomotors.com/', area:'توبلي', phone:'+973 17875777'},
  ]},
  {name:'محمد جلال وأولاده', en:'Mohammed Jalal & Sons', brands:[
    {ar:'سوزوكي', en:'Suzuki', url:'https://suzukibahrain.com/', area:'سترة', phone:'+973 17700800'},
  ]},
  {name:'موتور سيتي', en:'Motorcity', brands:[
    {ar:'فولفو', en:'Volvo', url:'https://www.motorcity.bh/', area:'سترة', phone:'+973 17500900'},
    {ar:'سوبارو', en:'Subaru', url:'https://www.motorcity.bh/', area:'سترة', phone:'+973 17500900'},
    {ar:'بيجو', en:'Peugeot', url:'https://www.motorcity.bh/', area:'سترة', phone:'+973 17500900'},
    {ar:'شيري', en:'Chery', url:'https://www.motorcity.bh/', area:'سترة', phone:'+973 17500900'},
    {ar:'إيسوزو', en:'Isuzu', url:'https://www.motorcity.bh/', area:'النويدرات', phone:'+973 17500900'},
    {ar:'هينو', en:'Hino', url:'https://www.motorcity.bh/', area:'النويدرات', phone:'+973 17500900'},
    {ar:'ماكسوس', en:'Maxus', url:'https://www.motorcity.bh/', area:'سترة / النويدرات', phone:'+973 17500900'},
  ]},
  {name:'غرين موبيليتي', en:'Green Mobility', brands:[
    {ar:'إكس بنغ', en:'XPENG', url:'https://www.xpeng.com/bh/', area:'سترة', phone:'+973 17500900'},
  ]},
  {name:'الجزيرة موتورز', en:'JMC Al Jazeera Motors by Motorcity', brands:[
    {ar:'جيتور', en:'Jetour', url:'https://www.motorcity.bh/', area:'سترة / الحد', phone:'+973 17500900'},
  ]},
  {name:'شركة تسهيلات للسيارات', en:'Tasheelat Automotive (TAC)', brands:[
    {ar:'جي أيه سي', en:'GAC Motor', url:'https://tac.com.bh/', area:'سترة', phone:'+973 17734001'},
    {ar:'جريت وول', en:'GWM – Great Wall', url:'https://gwmbh.com/', area:'سترة', phone:'+973 17734040'},
    {ar:'هافال', en:'Haval', url:'https://haval.bh/', area:'سترة', phone:'+973 17734040'},
    {ar:'تانك', en:'Tank', url:'https://gwmbh.com/', area:'سترة', phone:'+973 17734040'},
    {ar:'أورا', en:'Ora', url:'https://gwmbh.com/', area:'سترة', phone:'+973 17734040'},
    {ar:'فوتون', en:'Foton', url:'https://tac.com.bh/', area:'سترة', phone:'+973 17734040'},
  ]},
  {name:'فخرو موتورز', en:'Fakhro Motors', brands:[
    {ar:'بي واي دي', en:'BYD', url:'https://www.bydbahrain.com/', area:'سترة', phone:'+973 17217217'},
    {ar:'دنزا', en:'Denza', url:'https://www.bydbahrain.com/', area:'سترة', phone:'+973 17217217'},
    {ar:'يانغ وانغ', en:'Yangwang', url:'https://www.bydbahrain.com/', area:'سترة', phone:'+973 17217217'},
  ]},
  {name:'كانو موتورز', en:'Kanoo Motors', brands:[
    {ar:'مكلارين', en:'McLaren', url:'https://bahrain.mclaren.com/en', area:'توبلي', phone:'+973 80007878'},
  ]},
  {name:'أداماس موتورز', en:'Adamas Bahrain Motors', brands:[
    {ar:'أستون مارتن', en:'Aston Martin', url:'https://adamasmotors.com/', area:'مودا مول، المنامة', phone:'+973 16675007'},
    {ar:'لوتس', en:'Lotus', url:'https://adamasmotors.com/', area:'مودا مول، المنامة', phone:'+973 16675007'},
    {ar:'إكسيد', en:'Exeed', url:'https://exeed-bh.com/', area:'مودا مول، المنامة', phone:'+973 16675007'},
    {ar:'روكس', en:'ROX', url:'https://rox-bahrain.com/', area:'مودا مول، المنامة', phone:'+973 16675007'},
  ]},
  {name:'بريمير موتورز', en:'Premier Motors', brands:[
    {ar:'شانغان', en:'Changan', url:'https://changanbh.com/', area:'العكر', phone:'+973 17400400'},
  ]},
  {name:'ألفا موتورز', en:'Alpha Motors', brands:[
    {ar:'أومودا', en:'Omoda', url:'https://omodajaecoo.com.bh/', area:'النويدرات'},
    {ar:'جايكو', en:'Jaecoo', url:'https://omodajaecoo.com.bh/', area:'النويدرات'},
  ]},
];
const DL_AREA_EN = {'سترة':'Sitra','المعامير':"Ma'ameer",'العكر':'Al Eker','توبلي':'Tubli','النويدرات':'Nuwaidrat','سند':'Sanad','ضاحية السيف':'Seef','الحد':'Hidd','مودا مول، المنامة':'Moda Mall, Manama'};
let dealerQuery = '';
function dlBrandName(b){ return isRTL() ? b.ar : b.en; }
function dlArea(a){
  if(!a) return '';
  if(isRTL()) return a;
  return a.split(' / ').map(x => DL_AREA_EN[x] || x).join(' / ');
}
function dealerFiltered(){
  const q = dealerQuery.trim().toLowerCase();
  if(!q) return DEALERS;
  return DEALERS.filter(d => (d.name + ' ' + d.en + ' ' + d.brands.map(b => b.ar + ' ' + b.en).join(' ')).toLowerCase().includes(q));
}
function dealerCardHTML(d){
  const primary = isRTL() ? d.name : d.en;
  const secondary = isRTL() ? d.en : d.name;
  const areas = [...new Set(d.brands.map(b => b.area).filter(Boolean))];
  const phoneGroups = [];
  d.brands.forEach(b => {
    if(!b.phone) return;
    const g = phoneGroups.find(x => x.phone === b.phone);
    if(g) g.names.push(dlBrandName(b)); else phoneGroups.push({phone:b.phone, names:[dlBrandName(b)]});
  });
  const allHavePhone = d.brands.every(b => b.phone);
  const phoneHTML = phoneGroups.map(g => (phoneGroups.length === 1 && allHavePhone)
    ? `<span dir="ltr">${esc(g.phone)}</span>`
    : `${esc(g.names.join('، '))}: <span dir="ltr">${esc(g.phone)}</span>`).join(' · ');
  const urlGroups = [];
  d.brands.forEach(b => {
    const g = urlGroups.find(x => x.url === b.url);
    if(g) g.names.push(dlBrandName(b)); else urlGroups.push({url:b.url, names:[dlBrandName(b)]});
  });
  const btns = urlGroups.map((g, i) => {
    const label = urlGroups.length === 1 ? t('insOfficialSite') : `${esc(g.names.join('، '))} — ${t('insOfficialSite')}`;
    return `<a class="btn ${i === 0 ? 'btn-accent' : 'btn-ghost'} ins-btn" href="${esc(g.url)}" target="_blank" rel="noopener">${label}</a>`;
  }).join('');
  return `<div class="card dl-card" id="dl-${DEALERS.indexOf(d)}">
    <div style="display:flex;gap:10px;align-items:flex-start;flex-wrap:wrap">${ic('showrooms','ic-lg')}
      <div style="flex:1;min-width:200px"><h3 style="margin:0;line-height:1.5">${esc(primary)}</h3>
      <div class="muted" dir="auto" style="font-size:12.5px;font-weight:600">${esc(secondary)}</div></div></div>
    <div style="margin-top:10px">${d.brands.map(b => `<span class="chip">${esc(dlBrandName(b))}</span>`).join('')}</div>
    ${areas.length ? `<div class="muted" style="margin-top:8px;font-size:13px;line-height:1.7">${t('p_area')}: ${esc(areas.map(dlArea).join('، '))}</div>` : ''}
    ${phoneHTML ? `<div class="muted" style="margin-top:4px;font-size:13px;line-height:1.7">${t('p_phone')}: ${phoneHTML}</div>` : ''}
    <div class="btn-row" style="margin-top:12px">${btns}</div>
    ${d.noteKey ? `<div class="muted" style="margin-top:9px;font-size:12.5px;line-height:1.7">${t(d.noteKey)}</div>` : ''}
  </div>`;
}
function dealerListHTML(){
  const list = dealerFiltered();
  if(!list.length) return `<div class="empty">${t('dlNoResults')}</div>`;
  return list.map(dealerCardHTML).join('');
}
window.dealerSearch = v => {
  dealerQuery = v || '';
  const box = document.getElementById('dl-list'); if(box) box.innerHTML = dealerListHTML();
  const c = document.getElementById('dl-count'); if(c) c.textContent = fmt(t('dlCount'), {n: dealerFiltered().length});
};
function renderDealers(){
  setNav('more');
  $view.innerHTML = `<div class="section-title">${ic('showrooms')} ${t('dlTitle')} <span class="count-badge" id="dl-count">${fmt(t('dlCount'), {n: DEALERS.length})}</span></div>
  <div class="muted" style="margin-bottom:10px;line-height:1.7">${t('dlIntro')}</div>
  <div class="field" style="margin-bottom:12px"><input id="dl-search" type="search" placeholder="${t('dlSearchPh')}" value="${esc(dealerQuery)}" oninput="dealerSearch(this.value)"></div>
  <div id="dl-list">${dealerListHTML()}</div>
  <div class="note">${t('dlNote')}</div>
  <div class="muted" style="font-size:12.5px;line-height:1.75">${t('dlNoDealer')}</div>`;
}

/* ---------- سيارات للبيع من الأفراد (إضافة 2026-12-26 — منقولة من نسخة العرض المعتمدة) ----------
   نموذج عرض شغّال محليًا (اختيارات متسلسلة + معاينة صور) — النشر الفعلي يفتح مع مرحلة الحسابات،
   ولا تُحفظ ولا تُنشر أي إعلانات في هذا الإصدار، ولا إعلانات مخترعة أبدًا. */
const SALE_MAKES = {
  "تويوتا": ["كامري","كورولا","لاندكروزر","هايلكس","يارس","راف فور","أفالون","برادو","فورتشنر","هايس","سيكويا","سوبرا","كراون","إنوفا","رش","لاندكروزر بيك أب","FJ كروزر","كورولا كروس"],
  "نيسان": ["باترول","ألتيما","صني","ماكسيما","إكس تريل","باثفايندر","نافارا","كيكس","جوك","أرمادا","Z","GT-R","تيدا","سنترا","أورفان","تيرانو","ماغنايت"],
  "هوندا": ["أكورد","سيفيك","CR-V","بايلوت","سيتي","HR-V","أوديسي","أكورد هايبرد"],
  "هيونداي": ["إلنترا","سوناتا","توسان","سانتا في","أكسنت","كريتا","باليسيد","كونا","أيونيك 5","أيونيك 6","أزيرا","فيلوستر","i10","i20","ستاريا"],
  "كيا": ["سيراتو","K5 / أوبتيما","سبورتاج","سورينتو","ريو","بيكانتو","كارنيفال","سيلتوس","K8","ستينجر","تيلورايد","سونيت","EV6","كارينز"],
  "فورد": ["F-150","إكسبلورر","إكسبيدشن","موستانج","توروس","إيدج","برونكو","رينجر","إسكيب","فيوجن","إيفرست","تيريتوري"],
  "شيفروليه": ["تاهو","سوبربان","سلفرادو","ماليبو","كامارو","كورفيت","كابتيفا","تريل بليزر","إمبالا","سبارك","ترافرس","إكوينوكس","غروف","كولورادو"],
  "جي إم سي": ["يوكن","سييرا","أكاديا","تيرين","سافانا","هامر EV"],
  "لكزس": ["ES","IS","LS","LX","RX","GX","NX","UX","LC","RC","LX 600","RZ"],
  "مرسيدس-بنز": ["الفئة A","الفئة C","الفئة E","الفئة S","CLA","GLA","GLC","GLE","GLS","G-Class","AMG GT","الفئة V","EQE","EQS"],
  "بي إم دبليو": ["الفئة الأولى","الفئة الثانية","الفئة الثالثة","الفئة الرابعة","الفئة الخامسة","الفئة السابعة","X1","X3","X5","X6","X7","XM","Z4","M3","M5","i4","iX"],
  "أودي": ["A3","A4","A6","A8","Q3","Q5","Q7","Q8","TT","e-tron","RS3","S5"],
  "ميتسوبيشي": ["باجيرو","أوتلاندر","لانسر","أتراج","مونتيرو سبورت","L200","إكليبس كروس","ASX","إكسباندر","باجيرو سبورت"],
  "مازدا": ["مازدا 3","مازدا 6","CX-3","CX-5","CX-9","CX-30","CX-60","BT-50"],
  "سوزوكي": ["سويفت","فيتارا","جيمني","بالينو","ديزاير","إرتيجا","جراند فيتارا","فرونكس","سياز"],
  "جيب": ["رانجلر","جراند شيروكي","شيروكي","كومباس","جلاديتور","رينيجيد","جراند واجونير","واجونير"],
  "لاند روفر": ["رينج روفر","رينج روفر سبورت","رينج روفر إيفوك","رينج روفر فيلار","ديفندر","ديسكفري","ديسكفري سبورت","فريلاندر"],
  "بورشه": ["كايين","ماكان","911","باناميرا","تايكان","718 كايمان","718 بوكستر"],
  "إنفينيتي": ["Q50","Q70","QX50","QX55","QX80","G37","FX35 / QX70","QX60"],
  "فولكس واجن": ["جولف","باسات","تيجوان","طوارق","جيتا","أطلس","بولو","T-Roc","تيرامونت"],
  "جينيسيس": ["G70","G80","G90","GV70","GV80"],
  "كاديلاك": ["إسكاليد","CT4","CT5","XT4","XT5","XT6","LYRIQ"],
  "دودج": ["تشارجر","تشالنجر","دورانجو","جورني","هورنت"],
  "رام": ["رام 1500","رام 2500","رام TRX"],
  "تسلا": ["موديل 3","موديل Y","موديل S","موديل X","سايبرترك"],
  "شانجان": ["CS35 بلس","CS75 بلس","CS95","إيدو بلس","السفن","UNI-K","UNI-T","UNI-V","هنتر"],
  "إم جي": ["MG 5","MG 6","MG HS","MG ZS","MG RX5","MG GT","MG ONE","MG 7","MG RX9"],
  "جيلي": ["كولراي","إمجراند","توجيلا","مونجارو","أزكارا","بريفيس","ستارراي"],
  "هافال": ["H6","جوليون","دارجو","H9","H6 GT"],
  "شيري": ["تيجو 4 برو","تيجو 7 برو","تيجو 8 برو","أريزو 6 برو","أريزو 8","تيجو 9"],
  "جاكوار": ["XE","XF","F-PACE","E-PACE","F-TYPE","I-PACE"],
  "ميني": ["كوبر","كوبر S","كانتري مان","كلوبمان","كوبر SE"],
  "بي واي دي": ["هان","تانغ","أتو 3","سيل","دولفين","سونغ بلس","تشين بلس"],
  "جيتور": ["داشينغ","X70","X70 بلس","X90 بلس","T2","T1"],
  "هونشي": ["H5","H9","HS5","HS3","E-HS9","أوسادو"],
  "تانك": ["تانك 300","تانك 500","تانك 700"],
  "فولفو": ["XC40","XC60","XC90","S60","S90","EX30","EX90"],
  "بيجو": ["208","2008","3008","5008","508","لاند تريك"],
  "رينو": ["داستر","كوليوس","ميغان","كابتشر","أركانا"],
  "سوبارو": ["فورستر","أوتباك","كروستريك","XV","WRX"],
  "إيسوزو": ["دي-ماكس","MU-X"],
  "أخرى": ["موديل آخر — اكتبه بالوصف"]
};
const SALE_AREAS = ["المنامة","المحرق","الرفاع","الرفاع الشرقي","الرفاع الغربي","مدينة عيسى","مدينة حمد","سترة","سلماباد","الحد","عراد","جدحفص","البديع","سار","الجفير","توبلي","عالي","دمستان","سند","مدينة زايد","الهملة","الجنبية","البسيتين","قلالي","سماهيج","الدير","السنابس","ضاحية السيف","أم الحصم","العدلية","كرباباد","بوري","كرزكان","المالكية","الجسرة","منطقة أخرى بالبحرين"];
const SALE_COLORS = ["أبيض","أبيض لؤلؤي","أسود","فضي","رمادي","رصاصي","أحمر","عنابي","أزرق","كحلي","سماوي","بيج","ذهبي","أخضر","بني","برتقالي","أصفر","بنفسجي","لون آخر — اذكره بالوصف"];
const SALE_GEARS = ['أوتوماتيك','عادي (مانيوال)','CVT','أوتوماتيك / عادي (تيبترونيك)'];
const SALE_FUELS = ['بنزين','ديزل','هايبرد','هايبرد قابل للشحن (PHEV)','كهربائية بالكامل'];
const SALE_BODIES = ['سيدان','هاتشباك','SUV / جيب','كروس أوفر','بيك أب','كوبيه','مكشوفة','فان / ميني فان','واجن'];
const saleState = {make:'', model:'', year:'', mileage:'', area:'', color:'', gear:'', fuel:'', body:'', price:'', desc:''};
let salePriceMode = 'fixed';
let salePhotos = [];
function saleGroup(n, titleKey, inner){
  return `<div class="sale-group"><div class="sale-group-title"><span class="chip" style="margin:0">${n}</span><span>${t(titleKey)}</span></div>${inner}</div>`;
}
function saleSummaryUpdate(){
  const box = document.getElementById('cs-summary'); if(!box) return;
  if(saleState.make && saleState.model && saleState.year){
    box.style.display = 'block';
    box.textContent = fmt(t('summaryLine'), {title: saleState.make + ' ' + saleState.model + ' ' + saleState.year});
  } else { box.style.display = 'none'; box.textContent = ''; }
}
function saleBuildModels(){
  const ms = document.getElementById('cs-model'); if(!ms) return;
  const hint = document.getElementById('cs-model-hint');
  const models = SALE_MAKES[saleState.make] || [];
  if(!saleState.make){
    ms.innerHTML = `<option value="">${t('modelPhFirst')}</option>`; ms.disabled = true;
    if(hint) hint.textContent = t('modelHint0');
  } else {
    ms.disabled = false;
    ms.innerHTML = `<option value="">${t('modelPh')}</option>` + models.map(m => `<option>${esc(m)}</option>`).join('');
    if(hint) hint.textContent = fmt(t('modelHintN'), {n: models.length, make: saleState.make});
  }
  ms.value = saleState.model || '';
}
function saleRenderPhotos(){
  const wrap = document.getElementById('cs-thumbs'); if(!wrap) return;
  wrap.innerHTML = salePhotos.map((p, i) => `<div class="sale-thumb"><img src="${p.url}" alt="">
    <button type="button" onclick="removeSalePhoto(${i})" aria-label="${t('photoDel')} ${i + 1}">×</button>
    <span class="sale-main-badge">${i === 0 ? t('photoMain') : (i + 1)}</span></div>`).join('');
  const cnt = document.getElementById('cs-photo-count');
  if(cnt){
    const n = LANG === 'ar' ? String(salePhotos.length).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]) : LANG === 'ur' ? String(salePhotos.length).replace(/\d/g, d => '۰۱۲۳۴۵۶۷۸۹'[d]) : salePhotos.length;
    cnt.textContent = fmt(t('photoCount'), {n});
  }
  const emp = document.getElementById('cs-photos-empty');
  if(emp) emp.style.display = salePhotos.length ? 'none' : 'block';
}
window.saleMakeChange = () => {
  const el = document.getElementById('cs-make'); saleState.make = el ? el.value : '';
  saleState.model = '';
  saleBuildModels(); saleSummaryUpdate();
};
window.saleModelChange = () => {
  const el = document.getElementById('cs-model'); saleState.model = el ? el.value : '';
  saleSummaryUpdate();
};
window.saleYearChange = () => {
  const el = document.getElementById('cs-year'); saleState.year = el ? el.value : '';
  saleSummaryUpdate();
};
window.saleField = (id, key) => { const el = document.getElementById(id); if(el) saleState[key] = el.value; };
window.setSalePriceMode = mode => {
  salePriceMode = mode;
  document.querySelectorAll('.price-chip').forEach(b => b.classList.toggle('active', b.dataset.mode === mode));
  const wrap = document.getElementById('cs-price-wrap'), note = document.getElementById('cs-price-call-note');
  if(wrap) wrap.style.display = mode === 'call' ? 'none' : 'block';
  if(note) note.style.display = mode === 'call' ? 'block' : 'none';
  if(mode === 'call'){ saleState.price = ''; const p = document.getElementById('cs-price'); if(p) p.value = ''; }
};
window.salePhotosChange = input => {
  const files = [...(input.files || [])].filter(f => /^image\//.test(f.type));
  input.value = '';
  if(!files.length) return;
  const room = 8 - salePhotos.length;
  if(room <= 0){ toast(t('photosMaxToast')); return; }
  if(files.length > room) toast(t('photosMaxToast'));
  files.slice(0, room).forEach(f => {
    const rd = new FileReader();
    rd.onload = () => { salePhotos.push({url: rd.result}); saleRenderPhotos(); };
    rd.readAsDataURL(f);
  });
};
window.removeSalePhoto = i => { salePhotos.splice(i, 1); saleRenderPhotos(); };
window.saleScrollForm = () => { const el = document.getElementById('sale-form'); if(el) el.scrollIntoView({behavior:'smooth', block:'start'}); };
window.salePublish = () => {
  const title = [saleState.make, saleState.model, saleState.year].filter(Boolean).join(' ');
  toast(fmt(t('carsPublishToast'), {title: title ? ' (' + title + ')' : ''}));
};
function renderCarsale(){
  setNav('more');
  const step = (n, txt) => `<div class="step-row"><span class="chip" style="margin:0">${n}</span><div style="font-size:14px;line-height:1.8">${txt}</div></div>`;
  const chips = [t('carsField1'), t('carsField2'), t('carsField3'), t('carsField4'), t('carsField5'), t('carsField6')].map(c => `<span class="chip">${c}</span>`).join('');
  let form = '';
  form += saleGroup(1, 'carsG1', `
    <div class="field"><label>${t('f_make')} *</label><select id="cs-make" onchange="saleMakeChange()"></select></div>
    <div class="field"><label>${t('f_model')} *</label><select id="cs-model" onchange="saleModelChange()" disabled></select>
    <div class="muted" id="cs-model-hint" style="margin-top:5px;font-size:12.5px"></div></div>
    <div class="field"><label>${t('f_year')} *</label><select id="cs-year" onchange="saleYearChange()"></select></div>
    <div class="note" id="cs-summary" style="display:none"></div>`);
  form += saleGroup(2, 'carsG2', `
    <div class="field"><label>${t('f_mileage')} *</label><input id="cs-mileage" type="number" min="0" inputmode="numeric" oninput="saleField('cs-mileage','mileage')">
    <div class="muted" style="margin-top:5px;font-size:12.5px">${t('mileageHint')}</div></div>
    <div class="field"><label>${t('f_area')} *</label><select id="cs-area" onchange="saleField('cs-area','area')"></select></div>
    <div class="field"><label>${t('f_color')} *</label><select id="cs-color" onchange="saleField('cs-color','color')"></select></div>
    <div class="field"><label>${t('f_gear')} *</label><select id="cs-gear" onchange="saleField('cs-gear','gear')"></select></div>
    <div class="field"><label>${t('f_fuel')} *</label><select id="cs-fuel" onchange="saleField('cs-fuel','fuel')"></select></div>
    <div class="field"><label>${t('f_body')}</label><select id="cs-body" onchange="saleField('cs-body','body')"></select></div>`);
  form += saleGroup(3, 'carsG3', `
    <div class="price-toggle">
      <button type="button" class="price-chip${salePriceMode === 'fixed' ? ' active' : ''}" data-mode="fixed" onclick="setSalePriceMode('fixed')">${t('priceFixed')}</button>
      <button type="button" class="price-chip${salePriceMode === 'call' ? ' active' : ''}" data-mode="call" onclick="setSalePriceMode('call')">${t('priceCall')}</button>
    </div>
    <div class="field" id="cs-price-wrap"><label>${t('f_price')} *</label><input id="cs-price" type="number" min="0" inputmode="numeric" oninput="saleField('cs-price','price')">
    <div class="muted" style="margin-top:5px;font-size:12.5px">${t('priceHint')}</div></div>
    <div class="muted" id="cs-price-call-note" style="display:none;font-size:13px;line-height:1.8">${t('priceCallNote')}</div>`);
  form += saleGroup(4, 'carsG4', `
    <label class="photo-pick" for="cs-photo-input"><span>${t('photosPick')}</span>
    <span class="muted" style="font-size:12.5px;line-height:1.7">${t('photosHint')}</span>
    <span class="muted" style="font-size:12px">${t('photosNote')}</span>
    <span class="muted" id="cs-photo-count" style="font-size:12.5px"></span></label>
    <input id="cs-photo-input" type="file" accept="image/*" multiple class="hidden" onchange="salePhotosChange(this)">
    <div class="sale-thumbs" id="cs-thumbs"></div>
    <div class="muted" id="cs-photos-empty" style="margin-top:9px;font-size:12.5px;line-height:1.8">${t('photosEmpty')}</div>`);
  form += saleGroup(5, 'carsG5', `
    <div class="field" style="margin-bottom:0"><label>${t('f_desc')}</label><textarea id="cs-desc" rows="4" maxlength="1000" oninput="saleField('cs-desc','desc')"></textarea>
    <div class="muted" style="margin-top:5px;font-size:12.5px">${t('descHint')}</div></div>`);
  $view.innerHTML = `<div class="section-title">${ic('carUsed')} ${t('carsTitle')}</div>
  <div class="muted" style="margin-bottom:10px;line-height:1.7">${t('carsIntro')}</div>
  <div class="card cars-card">
    <div style="display:flex;gap:10px;align-items:flex-start;flex-wrap:wrap">${ic('carUsed','ic-lg')}
      <div style="flex:1;min-width:220px">
        <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap"><h3 style="margin:0">${t('carsWhoTitle')}</h3><span class="pill pill-accent">${t('carsBadge')}</span></div>
        <div class="feed-body">${t('carsWho1')}</div>
        <div class="muted" style="font-size:13.5px;line-height:1.8">${t('carsWho2')}</div>
      </div></div>
    ${step(1, t('carsStep1'))}
    ${step(2, t('carsStep2'))}
    ${step(3, t('carsStep3'))}
    <button class="btn btn-accent" style="display:flex;justify-content:center;width:100%;margin-top:14px" onclick="saleScrollForm()">${t('carsPostBtn')}</button>
  </div>
  ${sectionFeedHTML('carsale', t('sec_carsale'))}
  <div class="section-title">${t('carsListTitle')}</div>
  <div class="empty" style="padding:26px 16px">
    <div style="font-weight:800;font-size:16.5px;color:var(--text)">${t('carsEmptyTitle')}</div>
    <div style="margin-top:6px;line-height:1.85">${t('carsEmptyBody')}</div>
    <div style="margin-top:12px">${chips}</div>
  </div>
  <div class="card" id="sale-form">
    <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap"><h3 style="margin:0">${t('carsFormTitle')}</h3><span class="pill pill-accent">${t('carsFormBadge')}</span></div>
    <div class="muted" style="margin:8px 0 14px;font-size:13.5px;line-height:1.8">${t('carsFormSub')}</div>
    ${form}
    <div class="note">${t('carsWarn')}</div>
    <button class="btn btn-accent" style="display:flex;justify-content:center;width:100%" onclick="salePublish()">${t('carsPublishBtn')}</button>
    <div class="muted" style="text-align:center;margin-top:10px;font-size:12.5px;line-height:1.8">${t('carsFormNote')}</div>
  </div>
  <div class="note">${t('carsBuyerTip')}</div>`;
  const fillSel = (id, items, ph, val) => {
    const el = document.getElementById(id); if(!el) return;
    el.innerHTML = `<option value="">${ph}</option>` + items.map(x => `<option>${esc(x)}</option>`).join('');
    el.value = val || '';
  };
  const mk = document.getElementById('cs-make');
  mk.innerHTML = `<option value="">${t('makePh')}</option>` + Object.keys(SALE_MAKES).map(m => `<option>${esc(m)}</option>`).join('');
  mk.value = saleState.make || '';
  saleBuildModels();
  let yh = `<option value="">${t('yearPh')}</option>`;
  for(let y = 2026; y >= 1990; y--) yh += `<option>${y}</option>`;
  const yr = document.getElementById('cs-year'); yr.innerHTML = yh; yr.value = saleState.year || '';
  fillSel('cs-area', SALE_AREAS, t('areaPh'), saleState.area);
  fillSel('cs-color', SALE_COLORS, t('colorPh'), saleState.color);
  fillSel('cs-gear', SALE_GEARS, t('gearPh'), saleState.gear);
  fillSel('cs-fuel', SALE_FUELS, t('fuelPh'), saleState.fuel);
  fillSel('cs-body', SALE_BODIES, t('bodyPh'), saleState.body);
  document.getElementById('cs-mileage').value = saleState.mileage || '';
  document.getElementById('cs-price').value = saleState.price || '';
  document.getElementById('cs-desc').value = saleState.desc || '';
  setSalePriceMode(salePriceMode);
  saleRenderPhotos();
  saleSummaryUpdate();
}

function render(){
  document.getElementById('searchbar').classList.add('hidden');
  switch(route.name){
    case 'feed': renderFeed(); break;
    case 'garages': renderList('garages'); break;
    case 'scrap': renderList('scrap'); break;
    case 'list': renderList(route.sec); break;
    case 'spaces': renderSpaces(); break;
    case 'spacelist': renderSpaceList(route.cat); break;
    case 'profile': renderProfile(route.sec, route.id); break;
    case 'search': renderSearch(route.q); break;
    case 'my': renderMy(); break;
    case 'plates': renderPlates(); break;
    case 'carsale': renderCarsale(); break;
    case 'insurance': renderInsurance(); break;
    case 'dealers': renderDealers(); break;
    case 'pay': renderPay(); break;
    case 'about': renderAbout(); break;
    case 'verify': renderVerify(); break;
    case 'privacy': renderPrivacy(); break;
    case 'terms': renderTerms(); break;
    default: renderFeed();
  }
}

/* ---------- النوافذ والنماذج ---------- */
const sheet = document.getElementById('sheet'), sheetCard = document.getElementById('sheetCard');
function openSheet(html){ sheetCard.innerHTML = html; sheet.classList.remove('hidden'); }
function closeSheet(){ sheet.classList.add('hidden'); }
sheet.addEventListener('click', e => { if(e.target === sheet) closeSheet(); });
function toast(msg){
  const t2 = document.createElement('div'); t2.className = 'toast'; t2.textContent = msg;
  document.body.appendChild(t2); setTimeout(() => t2.remove(), 2600);
}
function saveRequest(kind, title, details, biz){
  const reqs = JSON.parse(localStorage.getItem('borghi_requests') || '[]');
  reqs.unshift({kind, title, details, when:new Date().toLocaleString(LOCALES[LANG])});
  localStorage.setItem('borghi_requests', JSON.stringify(reqs));
  closeSheet(); toast(t('toastSaved'));
  if(biz && biz.phone){
    const txt = fmt(t('waGreet'), {name: displayName(biz), details});
    window.open(waLink(biz.phone, txt), '_blank');
  }
}
window.openRequest = (secKey, id) => {
  const r = recordById(secKey, id); if(!r) return;
  openSheet(`<h3>${esc(fmt(t('f_reqTitle'), {name: displayName(r)}))}</h3>
  <div class="field"><label>${t('f_name')}</label><input id="fName"></div>
  <div class="field"><label>${t('f_phone')}</label><input id="fPhone" inputmode="tel"></div>
  <div class="field"><label>${t('f_car')}</label><input id="fCar"></div>
  <div class="field"><label>${t('f_need')}</label><textarea id="fNeed" rows="3"></textarea></div>
  <div class="note">${t('f_reqNote')}</div>
  <div class="note">${t('f_privLine')} <button type="button" class="linkbtn" onclick="goLegal('privacy')">${t('d_privacy')}</button></div>
  <div class="btn-row"><button class="btn btn-accent" id="fSend">${t('f_sendReq')}</button>
  <button class="btn btn-ghost" onclick="closeSheet()">${t('cancel')}</button></div>`);
  document.getElementById('fSend').addEventListener('click', () => {
    const d = fmt(t('reqDetails'), {name: document.getElementById('fName').value || t('customerWord'), phone: document.getElementById('fPhone').value, car: document.getElementById('fCar').value, need: document.getElementById('fNeed').value});
    saveRequest('طلب / حجز', displayName(r), d, r);
  });
};
window.openBroadcast = () => {
  openSheet(`<h3>${ic('broadcast')} ${t('f_bTitle')}</h3>
  <div class="field"><label>${t('f_part')}</label><input id="bPart"></div>
  <div class="field"><label>${t('f_car')}</label><input id="bCar"></div>
  <div class="field"><label>${t('f_name')}</label><input id="bName"></div>
  <div class="field"><label>${t('f_phone')}</label><input id="bPhone" inputmode="tel"></div>
  <div class="field"><label>${t('f_notes')}</label><textarea id="bNotes" rows="2"></textarea></div>
  <div class="note">${t('f_bNote')}</div>
  <div class="note">${t('f_privLine')} <button type="button" class="linkbtn" onclick="goLegal('privacy')">${t('d_privacy')}</button></div>
  <div class="btn-row"><button class="btn btn-accent" id="bSend">${t('f_sendB')}</button>
  <button class="btn btn-ghost" onclick="closeSheet()">${t('cancel')}</button></div>`);
  document.getElementById('bSend').addEventListener('click', () => {
    const d = fmt(t('bDetails'), {part: document.getElementById('bPart').value, car: document.getElementById('bCar').value, name: document.getElementById('bName').value, phone: document.getElementById('bPhone').value, notes: document.getElementById('bNotes').value});
    saveRequest('بث طلب قطعة', document.getElementById('bPart').value || t('partRequestDefault'), d, null);
  });
};
window.closeSheet = closeSheet;
window.go = go;

/* ================= تطبيق ويب تقدّمي (PWA) — تثبيت برغي على الشاشة =================
   تنبيه تثبيت داخل التطبيق: أندرويد/كروم عبر حدث beforeinstallprompt، وآيفون/سفاري عبر
   إرشاد زر المشاركة — واحد منهما فقط حسب الجهاز. يظهر مرة واحدة، والإغلاق يُحفظ في
   localStorage فلا يتكرر. قاعدة عدم القصّ: الشريط ثابت فوق شريط التنقل السفلي بنفس
   حساب المنطقة الآمنة المعتمد في التطبيق، ولا يقترب من منطقة الساعة/الحالة أعلى الشاشة. */
let deferredInstallPrompt = null;
const INSTALL_DISMISS_KEY = 'borghi_install_dismissed';
const installDismissed = () => { try { return localStorage.getItem(INSTALL_DISMISS_KEY) === '1'; } catch(e){ return false; } };
const markInstallDismissed = () => { try { localStorage.setItem(INSTALL_DISMISS_KEY, '1'); } catch(e){} };
const isStandalone = () => { try { return window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true; } catch(e){ return false; } };
const isIOSDevice = () => /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); deferredInstallPrompt = e; showInstallHint('prompt'); });
window.addEventListener('appinstalled', () => { markInstallDismissed(); hideInstallHint(); });
function installHintEl(){
  let el = document.getElementById('installHint');
  if(el) return el;
  el = document.createElement('div');
  el.className = 'install-hint'; el.id = 'installHint'; el.hidden = true;
  el.innerHTML = `<img src="icon.png" alt="" class="ih-icon">
    <div class="ih-body"><div class="ih-title" id="ihTitle"></div><div class="ih-text" id="ihText"></div></div>
    <button type="button" class="ih-btn" id="ihBtn" onclick="borghiInstall()"></button>
    <button type="button" class="ih-close" id="ihClose" onclick="borghiDismissInstall()">✕</button>`;
  document.body.appendChild(el);
  return el;
}
function refreshInstallHintTexts(){
  const el = document.getElementById('installHint'); if(!el) return;
  const title = document.getElementById('ihTitle'), txt = document.getElementById('ihText'), btn = document.getElementById('ihBtn'), close = document.getElementById('ihClose');
  if(title) title.textContent = t('installTitle');
  if(el.dataset.mode === 'ios'){
    if(txt) txt.textContent = t('installIosText');
    if(btn) btn.style.display = 'none';
  } else {
    if(txt) txt.textContent = t('installText');
    if(btn){ btn.style.display = ''; btn.textContent = t('installBtn'); }
  }
  if(close) close.setAttribute('aria-label', t('installClose'));
}
function showInstallHint(mode){
  if(isStandalone() || installDismissed()) return;
  const el = installHintEl();
  el.dataset.mode = mode;
  refreshInstallHintTexts();
  setTimeout(() => { if(!installDismissed() && !isStandalone()) el.hidden = false; }, 900);
}
function hideInstallHint(){ const el = document.getElementById('installHint'); if(el) el.hidden = true; }
window.borghiInstall = async () => {
  if(!deferredInstallPrompt){ hideInstallHint(); return; }
  try {
    deferredInstallPrompt.prompt();
    const choice = await deferredInstallPrompt.userChoice;
    if(choice && choice.outcome === 'accepted') markInstallDismissed();
  } catch(e){}
  deferredInstallPrompt = null;
  hideInstallHint();
};
window.borghiDismissInstall = () => { markInstallDismissed(); hideInstallHint(); };
window.__borghiHintRefresh = refreshInstallHintTexts;
function initInstallHint(){
  if('serviceWorker' in navigator && /^https?:$/.test(location.protocol) && !window.Capacitor){
    window.addEventListener('load', () => { navigator.serviceWorker.register('/sw.js').catch(() => {}); });
  }
  if(isIOSDevice() && !isStandalone() && !installDismissed()) showInstallHint('ios');
}

/* ===== شريط «نبّهني عند نزول التطبيق» في الموجز — يظهر فقط عند ملء NOTIFY_FORM_URL ===== */
function notifyBannerHTML(){
  if(!NOTIFY_FORM_URL) return '';
  try { if(localStorage.getItem('borghi_notify_dismissed') === '1') return ''; } catch(e){}
  return `<div class="card notify-banner">
    <button type="button" class="nb-close" onclick="borghiDismissNotify()" aria-label="✕">✕</button>
    <div class="nb-title">${t('notifyTitle')}</div>
    <div class="nb-text">${t('notifyText')}</div>
    <a class="btn btn-accent nb-btn" href="${NOTIFY_FORM_URL}" target="_blank" rel="noopener">${t('notifyBtn')}</a>
  </div>`;
}
window.borghiDismissNotify = () => { try { localStorage.setItem('borghi_notify_dismissed', '1'); } catch(e){} render(); };

applyLang();
render();
initInstallHint();
