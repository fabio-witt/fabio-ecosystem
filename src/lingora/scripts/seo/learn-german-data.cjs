/**
 * "Learn German" guides for newcomers and refugees, one per first language
 * (/learn-german/<language>), see build-learn-german.cjs. Each guide is written
 * for its readers: what their language makes easy or hard in German, everyday
 * phrases in their language, the way through the integration course and a
 * quick check. German words are wrapped with g() so they stay left-to-right
 * on Arabic, Dari and Pashto pages.
 *
 * Facts about courses (Integrationskurs, DTZ, "Leben in Deutschland",
 * Berufssprachkurse, emergency numbers 112/110) follow the BAMF's public
 * information; amounts and fees are left out on purpose because they change.
 */
const g = (text) => `<bdi lang="de" dir="ltr">${text}</bdi>`;

// Everyday phrases: German, then the same meaning in each guide's language (same order).
const PHRASES = [
  'Guten Tag! / Hallo!',
  'Danke. / Bitte.',
  'Entschuldigung.',
  'Ich verstehe das nicht.',
  'Können Sie bitte langsamer sprechen?',
  'Ich spreche nur ein bisschen Deutsch.',
  'Ich heiße …',
  'Ich komme aus …',
  'Ich habe einen Termin.',
  'Ich brauche einen Dolmetscher.',
  'Ich brauche einen Arzt.',
  'Wo ist …?',
  'Wie viel kostet das?',
  'Ich suche eine Wohnung.',
  'Ich suche Arbeit.',
  'Notruf: 112 (Rettung, Feuerwehr) · 110 (Polizei)',
];

// Quick check: German options, explanations in the guide's language.
const quiz = (country, t) => [
  { prompt: t.q1, options: ['der', 'die', 'das'], answer: 1, explain: t.e1, gap: 'Wohnung' },
  { prompt: t.q2, options: ['Morgen ich gehe zum Amt.', 'Morgen gehe ich zum Amt.'], answer: 1, explain: t.e2 },
  country,
  { prompt: t.q4, options: ['ich habe einen termin.', 'Ich habe einen Termin.'], answer: 1, explain: t.e4 },
];

module.exports = {
  g,
  PHRASES,
  guides: [
    // ───────────────────────────── Ukrainian ─────────────────────────────
    {
      locale: 'uk', hreflang: 'uk', dir: 'ltr', slug: 'ukrainian', flag: '🇺🇦', native: 'Українська', english: 'Ukrainian',
      title: 'Німецька мова для українців: з чого почати у Німеччині',
      description: 'Як українцям швидко вивчити німецьку: що буде легко, а що складно, 16 фраз для Termin і Jobcenter, інтеграційний курс і безкоштовні вправи.',
      h1: 'Німецька мова для українців',
      sub: 'Безкоштовний путівник для тих, хто щойно приїхав',
      answer: `Почніть з алфавіту й вимови, вчіть кожне іменник одразу з артиклем (${g('der, die, das')}) і запишіться на інтеграційний курс (${g('Integrationskurs')}). Українська допомагає більше, ніж здається: ви вже знаєте відмінки та три роди.`,
      easyH: 'Що вам буде легше', hardH: 'Де українці помиляються найчастіше',
      easy: [
        `<b>Відмінки.</b> В українській їх сім, у німецькій лише чотири. ${g('Ich gebe <b>dem</b> Kind das Buch')} – «я даю <b>дитині</b> книжку»: давальний відмінок в обох мовах.`,
        `<b>Три роди.</b> Чоловічий, жіночий і середній – ви це вже знаєте. Але рід часто не збігається: «сонце» – середній рід, а ${g('die Sonne')} – жіночий.`,
        `<b>Вимова.</b> Німецькі слова читаються майже так, як пишуться. Звук ${g('r')} і ${g('ch')} даються українцям легше, ніж англомовним.`,
      ],
      hard: [
        `<b>Артиклі.</b> В українській їх немає, тому їх легко «забути». Правильно: ${g('<b>Ich habe einen</b> Termin')}, а не ${g('Ich habe Termin')}.`,
        `<b>Порядок слів.</b> Дієслово завжди на другому місці: ${g('Morgen <b>gehe</b> ich zum Amt')}. У підрядному реченні – в кінці: ${g('…, weil ich Deutsch <b>lerne</b>')}.`,
        `<b>Хибні друзі.</b> ${g('Familie')} – це сім'я, а не прізвище (${g('der Nachname')}). ${g('Magazin')} – журнал або склад, а не крамниця (${g('das Geschäft')}).`,
        `<b>Країна з артиклем.</b> ${g('Ich komme aus <b>der</b> Ukraine')} – слово ${g('Ukraine')} завжди вживається з артиклем.`,
      ],
      phrasesH: '16 фраз на перші тижні', germanCol: 'Німецькою', meaningCol: 'Українською',
      phrases: ['Добрий день! / Привіт!', 'Дякую. / Будь ласка.', 'Вибачте.', 'Я цього не розумію.', 'Говоріть, будь ласка, повільніше.', 'Я трохи розмовляю німецькою.', 'Мене звати …', 'Я з …', 'У мене призначена зустріч (Termin).', 'Мені потрібен перекладач.', 'Мені потрібен лікар.', 'Де …?', 'Скільки це коштує?', 'Я шукаю житло.', 'Я шукаю роботу.', 'Екстрені номери: 112 – швидка й пожежна, 110 – поліція'],
      stepsH: 'Ваш шлях до рівня B1',
      steps: [
        `<b>Тиждень 1–2: алфавіт і вимова.</b> ${g('ä, ö, ü, ß, ei, ie, sch')} – ці звуки варто відпрацювати одразу.`,
        `<b>Рівень A1:</b> привітання, числа, години, Termin, покупки. Кожне нове слово – з артиклем.`,
        `<b>Інтеграційний курс:</b> зазвичай 600 занять до рівня B1 плюс орієнтаційний курс про життя в Німеччині.`,
        `<b>Щодня 15 хвилин</b> вправ – краще, ніж дві години раз на тиждень.`,
        `<b>Говоріть щодня:</b> із сусідами, у ${g('Sprachcafé')}, з волонтерами. Помилки – це нормально.`,
      ],
      courseH: 'Інтеграційний курс (Integrationskurs)',
      course: [
        `Курс складається з мовної частини (зазвичай 600 навчальних годин до рівня B1) та орієнтаційного курсу (100 годин: право, історія, культура). Наприкінці – тест ${g('Deutsch-Test für Zuwanderer (DTZ)')} і тест ${g('„Leben in Deutschland“')}.`,
        `Українці з тимчасовим захистом можуть брати участь в інтеграційному курсі. Для багатьох він безкоштовний або дуже дешевий – уточніть у ${g('Ausländerbehörde')}, ${g('Jobcenter')} або в міграційній консультації.`,
        `Курс поруч можна знайти через пошук курсів BAMF (${g('BAMF-NAvI')}). Після B1 є професійні мовні курси (${g('Berufssprachkurse')}) до B2 і C1.`,
      ],
      faq: [
        ['Скільки часу потрібно, щоб вивчити німецьку до B1?', 'Інтеграційний курс розрахований приблизно на 600 навчальних годин до B1. Хто додатково займається щодня, зазвичай просувається швидше.'],
        ['Чи допомагає українська у вивченні німецької?', 'Так. Відмінки й роди вам знайомі, а деякі українські слова прийшли з німецької: шухляда – Schublade, дах – Dach.'],
        ['Яка різниця між der, die і das?', 'Це артиклі чоловічого, жіночого й середнього роду. Слова на -ung, -heit, -keit майже завжди die, на -chen – das.'],
      ],
      quizH: 'Перевірте себе', ...{ quiz: quiz(
        { prompt: 'Ich komme aus ___ Ukraine.', options: ['der', 'die', '—'], answer: 0, explain: 'Після aus стоїть Dativ, а Ukraine – жіночого роду: aus der Ukraine.' },
        { q1: 'Який артикль? ___ Wohnung', e1: 'Слова на -ung завжди жіночого роду: die Wohnung.', q2: 'Яке речення правильне?', e2: 'Дієслово стоїть на другому місці: Morgen gehe ich…', q4: 'Як правильно писати?', e4: 'Усі іменники в німецькій пишуться з великої літери: Termin.' }) },
      ui: {
        cta: 'Вчити німецьку безкоштовно в GrammarBay', appNote: 'Короткі щоденні уроки від A1. Пояснення в застосунку поки англійською, німецькою, іспанською або російською.',
        toolsH: 'Безкоштовні вправи без реєстрації', tools: ['Тренажер der/die/das', 'Тренажер Akkusativ/Dativ', 'Тест рівня німецької', 'Німецька граматика A1', 'Німецькі дієслова'],
        faqH: 'Часті запитання', othersH: 'Цей путівник іншими мовами', right: '✓ Правильно!', wrong: '✗ Не зовсім.', score: (r, n) => `${r} з ${n} правильно`, show: 'Показати відповідь', updated: 'Оновлено:', official: 'Офіційна інформація: BAMF',
      },
    },
    // ───────────────────────────── Arabic ─────────────────────────────
    {
      locale: 'ar', hreflang: 'ar', dir: 'rtl', slug: 'arabic', flag: '🌍', native: 'العربية', english: 'Arabic',
      title: 'تعلم اللغة الألمانية للعرب والسوريين: دليل البداية في ألمانيا',
      description: 'كيف تتعلم الألمانية بسرعة كمتحدث بالعربية: ما السهل وما الصعب، 16 جملة للمواعيد والجوب سنتر، دورة الاندماج وتمارين مجانية.',
      h1: 'تعلم الألمانية للناطقين بالعربية',
      sub: 'دليل مجاني للقادمين الجدد إلى ألمانيا',
      answer: `ابدأ بالحروف اللاتينية والنطق، واحفظ كل اسم مع أداة التعريف (${g('der, die, das')})، وسجّل في دورة الاندماج (${g('Integrationskurs')}). كثير من الصعوبات متوقعة ويمكن التدرّب عليها خطوة بخطوة.`,
      easyH: 'ما الذي سيكون أسهل عليك', hardH: 'أين يخطئ المتحدثون بالعربية غالبًا',
      easy: [
        `<b>التذكير والتأنيث.</b> تعرف من العربية أن للأسماء جنسًا. في الألمانية ثلاثة أجناس: مذكر ${g('der')} ومؤنث ${g('die')} ومحايد ${g('das')}.`,
        `<b>الجموع غير القياسية.</b> مثل جموع التكسير في العربية، للألمانية جموع متعددة: ${g('das Kind → die Kinder')}، ${g('der Vater → die Väter')}.`,
        `<b>الأصوات الحلقية.</b> صوت ${g('ch')} في ${g('Buch')} قريب من حرف «خ»، وهذا صعب على كثير من المتعلمين لكنه سهل عليك.`,
      ],
      hard: [
        `<b>الكتابة من اليسار إلى اليمين.</b> والحروف الكبيرة: كل الأسماء في الألمانية تبدأ بحرف كبير: ${g('der <b>T</b>ermin, die <b>W</b>ohnung')}.`,
        `<b>الحروف المتحركة تُكتب دائمًا.</b> وفرّق بين ${g('e/i')} و${g('o/u')}: ${g('Mieten')} (استئجار) ليست ${g('Mitten')}.`,
        `<b>الصوتان p و v.</b> لا يوجدان في العربية: ${g('<b>P</b>ass')} (جواز السفر) ليست ${g('<b>B</b>ass')}. وحرف ${g('w')} يُنطق مثل v الإنجليزية: ${g('Wasser')}.`,
        `<b>ترتيب الكلمات.</b> الفعل في المرتبة الثانية دائمًا: ${g('Morgen <b>gehe</b> ich zum Amt')}، وفي الجملة الفرعية يأتي في النهاية: ${g('…, weil ich Deutsch <b>lerne</b>')}.`,
      ],
      phrasesH: '16 جملة للأسابيع الأولى', germanCol: 'بالألمانية', meaningCol: 'بالعربية',
      phrases: ['مرحبًا! / أهلًا!', 'شكرًا. / من فضلك – عفوًا.', 'عذرًا.', 'لا أفهم ذلك.', 'هل يمكنك أن تتكلم ببطء أكثر من فضلك؟', 'أتكلم القليل من الألمانية فقط.', 'اسمي …', 'أنا من …', 'لدي موعد.', 'أحتاج إلى مترجم.', 'أحتاج إلى طبيب.', 'أين …؟', 'كم سعر هذا؟', 'أبحث عن شقة.', 'أبحث عن عمل.', 'أرقام الطوارئ: 112 الإسعاف والإطفاء، 110 الشرطة'],
      stepsH: 'طريقك إلى المستوى B1',
      steps: [
        `<b>الأسبوع 1–2: الحروف والنطق.</b> تدرّب على ${g('ä, ö, ü, ß, ei, ie, sch')} وعلى الفرق بين p و b، وبين f و v.`,
        `<b>المستوى A1:</b> التحية، الأرقام، الساعة، المواعيد، التسوق. كل كلمة جديدة مع أداتها.`,
        `<b>دورة الاندماج:</b> عادة 600 حصة حتى B1، إضافة إلى دورة توجيهية عن الحياة في ألمانيا.`,
        `<b>15 دقيقة يوميًا</b> أفضل من ساعتين مرة في الأسبوع.`,
        `<b>تكلّم كل يوم:</b> مع الجيران، في ${g('Sprachcafé')}، مع المتطوعين. الأخطاء جزء طبيعي من التعلم.`,
      ],
      courseH: 'دورة الاندماج (Integrationskurs)',
      course: [
        `تتكون الدورة من جزء لغوي (عادة 600 حصة حتى المستوى B1) ودورة توجيهية (100 حصة: القانون، التاريخ، الثقافة). في النهاية امتحان ${g('Deutsch-Test für Zuwanderer (DTZ)')} واختبار ${g('„Leben in Deutschland“')}.`,
        `لمن لا يجيد القراءة والكتابة بالحروف اللاتينية توجد دورات خاصة لمحو الأمية (${g('Alphabetisierungskurs')}). الدورة مجانية أو رخيصة لكثير من المشاركين – اسأل في ${g('Ausländerbehörde')} أو ${g('Jobcenter')} أو في مكتب استشارات الهجرة.`,
        `يمكنك البحث عن دورة قريبة عبر محرك البحث الخاص بالمكتب الاتحادي (${g('BAMF-NAvI')}). بعد B1 توجد دورات لغة مهنية (${g('Berufssprachkurse')}) حتى B2 و C1.`,
      ],
      faq: [
        ['كم من الوقت أحتاج لأصل إلى المستوى B1؟', 'دورة الاندماج مخططة بنحو 600 حصة حتى B1. من يتدرب يوميًا بالإضافة إلى الدورة يتقدم عادة أسرع.'],
        ['هل الألمانية صعبة على العرب؟', 'فيها تحديات جديدة مثل ترتيب الكلمات وأدوات التعريف، لكن أشياء كثيرة مألوفة لك، مثل جنس الأسماء والجموع غير القياسية وصوت «خ».'],
        ['ما الفرق بين der و die و das؟', 'هي أدوات التعريف للمذكر والمؤنث والمحايد. الكلمات المنتهية بـ -ung و -heit و -keit مؤنثة دائمًا تقريبًا (die)، والمنتهية بـ -chen محايدة (das).'],
      ],
      quizH: 'اختبر نفسك', ...{ quiz: quiz(
        { prompt: 'Ich komme aus ___ Syrien.', options: ['der', 'dem', '—'], answer: 2, explain: 'معظم أسماء الدول بلا أداة: aus Syrien، aus Afghanistan. لكن: aus dem Irak، aus der Türkei.' },
        { q1: 'ما أداة التعريف الصحيحة؟ ___ Wohnung', e1: 'الكلمات المنتهية بـ -ung مؤنثة: die Wohnung.', q2: 'أي جملة صحيحة؟', e2: 'الفعل يأتي في المرتبة الثانية: Morgen gehe ich…', q4: 'أي كتابة صحيحة؟', e4: 'كل الأسماء في الألمانية تبدأ بحرف كبير: Termin.' }) },
      ui: {
        cta: 'تعلّم الألمانية مجانًا مع GrammarBay', appNote: 'دروس يومية قصيرة من المستوى A1. الشرح داخل التطبيق حاليًا بالإنجليزية أو الألمانية أو الإسبانية أو الروسية.',
        toolsH: 'تمارين مجانية بدون تسجيل', tools: ['مدرّب der/die/das', 'مدرّب Akkusativ/Dativ', 'اختبار مستوى الألمانية', 'قواعد الألمانية A1', 'الأفعال الألمانية'],
        faqH: 'أسئلة شائعة', othersH: 'هذا الدليل بلغات أخرى', right: '✓ صحيح!', wrong: '✗ ليس تمامًا.', score: (r, n) => `${r} من ${n} صحيحة`, show: 'إظهار الإجابة', updated: 'آخر تحديث:', official: 'معلومات رسمية: BAMF',
      },
    },
    // ───────────────────────────── Dari ─────────────────────────────
    {
      locale: 'fa-AF', hreflang: 'fa-AF', dir: 'rtl', slug: 'dari', flag: '🇦🇫', native: 'دری', english: 'Dari',
      title: 'آموختن زبان آلمانی برای افغان‌ها (دری): رهنمای شروع در آلمان',
      description: 'چطور زبان آلمانی را سریع بیاموزید: چه چیز آسان است و چه چیز سخت، ۱۶ جملهٔ ضروری برای وقت ملاقات و جاب‌سنتر، کورس ادغام و تمرین‌های رایگان.',
      h1: 'آموختن زبان آلمانی به زبان دری',
      sub: 'رهنمای رایگان برای تازه‌واردان در آلمان',
      answer: `با الفبای لاتین و تلفظ شروع کنید، هر اسم را همراه با حرف تعریف (${g('der, die, das')}) یاد بگیرید و در کورس ادغام (${g('Integrationskurs')}) ثبت نام کنید. دری و آلمانی هر دو از خانوادهٔ زبان‌های هندو‌اروپایی هستند – بعضی کلمات خیلی آشنا هستند.`,
      easyH: 'چه چیز برای شما آسان‌تر است', hardH: 'افغان‌ها بیشتر کجا اشتباه می‌کنند',
      easy: [
        `<b>کلمات خویشاوند.</b> ${g('Bruder')} – برادر، ${g('Mutter')} – مادر، ${g('Tochter')} – دختر، ${g('Name')} – نام. این کلمات ریشهٔ مشترک دارند.`,
        `<b>فعل در آخر جمله.</b> در دری فعل در آخر می‌آید. در جملهٔ فرعی آلمانی هم همین طور است: ${g('…, weil ich Deutsch <b>lerne</b>')} – «چون من آلمانی <b>یاد می‌گیرم</b>».`,
        `<b>تلفظ.</b> صدای ${g('ch')} در ${g('Buch')} نزدیک به «خ» است و صدای ${g('r')} هم برای شما مشکل نیست.`,
      ],
      hard: [
        `<b>جنس دستوری.</b> در دری اسم‌ها جنس ندارند، اما در آلمانی سه جنس هست: ${g('der Tisch, die Tür, das Haus')}. هر کلمه را با حرف تعریفش حفظ کنید.`,
        `<b>فعل در جای دوم.</b> در جملهٔ اصلی فعل همیشه جای دوم است: ${g('Morgen <b>gehe</b> ich zum Amt')} – نه در آخر جمله.`,
        `<b>نوشتن از چپ به راست و حروف بزرگ.</b> همهٔ اسم‌ها با حرف بزرگ شروع می‌شوند: ${g('der <b>T</b>ermin')}. حروف صدادار همیشه نوشته می‌شوند.`,
        `<b>صدای p و v.</b> ${g('<b>P</b>ass')} (پاسپورت) با ${g('<b>B</b>ass')} فرق دارد. حرف ${g('w')} مثل «و» تلفظ می‌شود: ${g('Wasser')}.`,
      ],
      phrasesH: '۱۶ جمله برای هفته‌های اول', germanCol: 'به آلمانی', meaningCol: 'به دری',
      phrases: ['سلام! / روز بخیر!', 'تشکر. / لطفاً.', 'ببخشید.', 'من این را نمی‌فهمم.', 'لطفاً آهسته‌تر صحبت کنید.', 'من فقط کمی آلمانی صحبت می‌کنم.', 'نام من … است.', 'من از … هستم.', 'من وقت ملاقات دارم.', 'من به ترجمان ضرورت دارم.', 'من به داکتر ضرورت دارم.', '… کجاست؟', 'قیمت این چند است؟', 'من دنبال خانه می‌گردم.', 'من دنبال کار می‌گردم.', 'شماره‌های عاجل: 112 امبولانس و اطفائیه، 110 پولیس'],
      stepsH: 'راه شما تا سطح B1',
      steps: [
        `<b>هفتهٔ ۱–۲: الفبا و تلفظ.</b> ${g('ä, ö, ü, ß, ei, ie, sch')} و فرق میان p و b را تمرین کنید.`,
        `<b>سطح A1:</b> سلام و احوال‌پرسی، اعداد، ساعت، وقت ملاقات، خرید. هر کلمهٔ نو با حرف تعریف.`,
        `<b>کورس ادغام:</b> معمولاً ۶۰۰ ساعت درسی تا B1 و یک کورس معلوماتی دربارهٔ زندگی در آلمان.`,
        `<b>هر روز ۱۵ دقیقه</b> تمرین بهتر از دو ساعت در هفته است.`,
        `<b>هر روز صحبت کنید:</b> با همسایه‌ها، در ${g('Sprachcafé')}، با داوطلبان. اشتباه کردن طبیعی است.`,
      ],
      courseH: 'کورس ادغام (Integrationskurs)',
      course: [
        `کورس از بخش زبان (معمولاً ۶۰۰ ساعت درسی تا سطح B1) و کورس معلوماتی (۱۰۰ ساعت: قانون، تاریخ، فرهنگ) تشکیل شده است. در آخر امتحان ${g('Deutsch-Test für Zuwanderer (DTZ)')} و آزمون ${g('„Leben in Deutschland“')} است.`,
        `برای کسانی که خواندن و نوشتن با الفبای لاتین را نمی‌دانند، کورس‌های سواد‌آموزی (${g('Alphabetisierungskurs')}) وجود دارد. برای بسیاری از شرکت‌کنندگان کورس رایگان یا ارزان است – از ${g('Ausländerbehörde')}، ${g('Jobcenter')} یا مشاورهٔ مهاجرت بپرسید.`,
        `کورس نزدیک خود را می‌توانید با جستجوی کورس‌های BAMF (${g('BAMF-NAvI')}) پیدا کنید. بعد از B1 کورس‌های زبان مسلکی (${g('Berufssprachkurse')}) تا B2 و C1 هست.`,
      ],
      faq: [
        ['چقدر وقت لازم است تا به سطح B1 برسم؟', 'کورس ادغام حدود ۶۰۰ ساعت درسی تا B1 دارد. کسی که هر روز علاوه بر کورس تمرین کند، معمولاً سریع‌تر پیش می‌رود.'],
        ['آیا دری به یادگیری آلمانی کمک می‌کند؟', 'بله. هر دو زبان هندو‌اروپایی هستند؛ کلمات مثل برادر و Bruder یا نام و Name ریشهٔ مشترک دارند، و فعل آخر جمله در جملهٔ فرعی آلمانی هم هست.'],
        ['فرق der، die و das چیست؟', 'این‌ها حروف تعریف مذکر، مؤنث و خنثی هستند. کلماتی که با -ung، -heit یا -keit تمام می‌شوند تقریباً همیشه die هستند و کلمات با -chen همیشه das.'],
      ],
      quizH: 'خود را امتحان کنید', ...{ quiz: quiz(
        { prompt: 'Ich komme aus ___ Afghanistan.', options: ['der', 'dem', '—'], answer: 2, explain: 'بیشتر نام کشورها حرف تعریف ندارند: aus Afghanistan، aus Syrien. اما: aus dem Iran، aus der Türkei.' },
        { q1: 'حرف تعریف درست کدام است؟ ___ Wohnung', e1: 'کلمات با -ung مؤنث هستند: die Wohnung.', q2: 'کدام جمله درست است؟', e2: 'فعل در جای دوم می‌آید: Morgen gehe ich…', q4: 'کدام نوشتن درست است؟', e4: 'همهٔ اسم‌ها در آلمانی با حرف بزرگ نوشته می‌شوند: Termin.' }) },
      ui: {
        cta: 'آلمانی را رایگان با GrammarBay بیاموزید', appNote: 'درس‌های کوتاه روزانه از سطح A1. توضیحات داخل اپ فعلاً به انگلیسی، آلمانی، اسپانیایی یا روسی است.',
        toolsH: 'تمرین‌های رایگان بدون ثبت نام', tools: ['تمرین der/die/das', 'تمرین Akkusativ/Dativ', 'آزمون سطح آلمانی', 'گرامر آلمانی A1', 'فعل‌های آلمانی'],
        faqH: 'سوال‌های رایج', othersH: 'این رهنما به زبان‌های دیگر', right: '✓ درست است!', wrong: '✗ نه کاملاً.', score: (r, n) => `${r} از ${n} درست`, show: 'نشان دادن جواب', updated: 'آخرین تغییر:', official: 'معلومات رسمی: BAMF',
      },
    },
    // ───────────────────────────── Pashto ─────────────────────────────
    {
      locale: 'ps', hreflang: 'ps', dir: 'rtl', slug: 'pashto', flag: '🇦🇫', native: 'پښتو', english: 'Pashto',
      title: 'الماني ژبه د افغانانو لپاره (پښتو): په آلمان کې د پیل لارښود',
      description: 'الماني ژبه څنګه ژر زده کړو: څه اسانه دي او څه ګران، د ملاقات او جاب سنټر لپاره ۱۶ اړینې جملې، د ادغام کورس او وړیا تمرینونه.',
      h1: 'الماني ژبه په پښتو زده کړئ',
      sub: 'په آلمان کې د نویو راغلو لپاره وړیا لارښود',
      answer: `له لاتیني الفبې او تلفظ څخه پیل وکړئ، هر نوم د خپل حرف تعریف (${g('der, die, das')}) سره زده کړئ او د ادغام کورس (${g('Integrationskurs')}) ته نوم ولیکئ.`,
      easyH: 'څه به درته اسانه وي', hardH: 'پښتانه ډېری وخت چېرته تېروتنه کوي',
      easy: [
        `<b>جنس.</b> په پښتو کې نومونه نارینه او ښځینه دي. په الماني کې هم دا شته (${g('der')} او ${g('die')})، یوازې درېیم جنس ${g('das')} نوی دی.`,
        `<b>حالتونه.</b> پښتو هم د نوم بڼه بدلوي. په الماني کې څلور حالتونه دي – مفکوره درته اشنا ده.`,
        `<b>فعل په پای کې.</b> په پښتو کې فعل د جملې په پای کې راځي، لکه په الماني فرعي جمله کې: ${g('…, weil ich Deutsch <b>lerne</b>')}.`,
      ],
      hard: [
        `<b>فعل په دویم ځای کې.</b> په اصلي جمله کې فعل تل دویم ځای کې دی: ${g('Morgen <b>gehe</b> ich zum Amt')}.`,
        `<b>له کیڼ نه ښي ته لیکل او لوی توري.</b> ټول نومونه په لوی توري پیلېږي: ${g('der <b>T</b>ermin')}. غږیز توري تل لیکل کېږي.`,
        `<b>د p او v غږ.</b> ${g('<b>P</b>ass')} (پاسپورټ) او ${g('<b>B</b>ass')} سره توپیر لري. ${g('w')} د «و» په څېر ویل کېږي: ${g('Wasser')}.`,
        `<b>درېیم جنس.</b> ${g('das Haus, das Kind')} – دا جنس په پښتو کې نشته، نو هره کلمه د حرف تعریف سره یاده کړئ.`,
      ],
      phrasesH: 'د لومړیو اونیو لپاره ۱۶ جملې', germanCol: 'په الماني', meaningCol: 'په پښتو',
      phrases: ['سلام! / ورځ مو په خیر!', 'مننه. / مهرباني وکړئ.', 'بښنه غواړم.', 'زه په دې نه پوهېږم.', 'مهرباني وکړئ، ورو خبرې وکړئ.', 'زه یوازې لږه الماني پوهېږم.', 'زما نوم … دی.', 'زه له … څخه یم.', 'زه د ملاقات وخت لرم.', 'ماته ژباړونکی پکار دی.', 'ماته ډاکټر پکار دی.', '… چېرته دی؟', 'دا په څو دی؟', 'زه کور لټوم.', 'زه کار لټوم.', 'بیړني شمېرې: 112 امبولانس او اور وژونکي، 110 پولیس'],
      stepsH: 'تر B1 کچې پورې ستاسو لاره',
      steps: [
        `<b>لومړۍ او دویمه اونۍ: الفبا او تلفظ.</b> ${g('ä, ö, ü, ß, ei, ie, sch')} او د p او b توپیر تمرین کړئ.`,
        `<b>A1 کچه:</b> سلام، شمېرې، ساعت، د ملاقات وخت، پېرود. هره نوې کلمه د حرف تعریف سره.`,
        `<b>د ادغام کورس:</b> معمولاً تر B1 پورې ۶۰۰ درسي ساعتونه او په آلمان کې د ژوند په اړه یو معلوماتي کورس.`,
        `<b>هره ورځ ۱۵ دقیقې</b> تمرین په اونۍ کې له دوو ساعتونو ښه دی.`,
        `<b>هره ورځ خبرې وکړئ:</b> له ګاونډیانو، په ${g('Sprachcafé')} کې، له رضاکارانو سره. تېروتنه طبیعي ده.`,
      ],
      courseH: 'د ادغام کورس (Integrationskurs)',
      course: [
        `کورس د ژبې برخه (معمولاً تر B1 پورې ۶۰۰ درسي ساعتونه) او معلوماتي کورس (۱۰۰ ساعتونه: قانون، تاریخ، کلتور) لري. په پای کې ${g('Deutsch-Test für Zuwanderer (DTZ)')} ازموینه او ${g('„Leben in Deutschland“')} ازموینه ده.`,
        `د هغو کسانو لپاره چې په لاتیني الفبا لوستل او لیکل نه شي کولی، د سواد زده کړې کورسونه (${g('Alphabetisierungskurs')}) شته. د ډېرو ګډونوالو لپاره کورس وړیا یا ارزان دی – له ${g('Ausländerbehörde')}، ${g('Jobcenter')} یا د مهاجرت له مشورې څخه پوښتنه وکړئ.`,
        `نږدې کورس د BAMF د کورس لټون (${g('BAMF-NAvI')}) له لارې موندلی شئ. له B1 وروسته مسلکي ژبني کورسونه (${g('Berufssprachkurse')}) تر B2 او C1 پورې شته.`,
      ],
      faq: [
        ['تر B1 پورې څومره وخت ته اړتیا ده؟', 'د ادغام کورس تر B1 پورې شاوخوا ۶۰۰ درسي ساعتونه لري. څوک چې هره ورځ اضافي تمرین کوي، معمولاً ژر پرمختګ کوي.'],
        ['ایا پښتو د الماني په زده کړه کې مرسته کوي؟', 'هو. جنس، حالتونه او په پای کې فعل درته اشنا دي. نوي شیان د فعل دویم ځای او درېیم جنس دي.'],
        ['د der، die او das توپیر څه دی؟', 'دا د نارینه، ښځینه او بې‌جنسه نومونو حرف تعریف دي. هغه کلمې چې په -ung، -heit یا -keit پای ته رسېږي تقریباً تل die دي.'],
      ],
      quizH: 'خپل ځان وازمویئ', ...{ quiz: quiz(
        { prompt: 'Ich komme aus ___ Afghanistan.', options: ['der', 'dem', '—'], answer: 2, explain: 'د ډېرو هېوادونو نومونه حرف تعریف نه لري: aus Afghanistan. خو: aus dem Iran، aus der Türkei.' },
        { q1: 'سم حرف تعریف کوم دی؟ ___ Wohnung', e1: 'هغه کلمې چې په -ung پای ته رسېږي ښځینه دي: die Wohnung.', q2: 'کومه جمله سمه ده؟', e2: 'فعل په دویم ځای کې راځي: Morgen gehe ich…', q4: 'کوم لیکل سم دي؟', e4: 'په الماني کې ټول نومونه په لوی توري لیکل کېږي: Termin.' }) },
      ui: {
        cta: 'الماني په وړیا ډول له GrammarBay سره زده کړئ', appNote: 'له A1 څخه لنډ ورځني درسونه. په اپ کې تشریحات اوس مهال په انګلیسي، الماني، هسپانوي یا روسي دي.',
        toolsH: 'پرته له نوم لیکنې وړیا تمرینونه', tools: ['د der/die/das تمرین', 'د Akkusativ/Dativ تمرین', 'د الماني کچې ازموینه', 'د الماني ګرامر A1', 'الماني فعلونه'],
        faqH: 'عامې پوښتنې', othersH: 'دا لارښود په نورو ژبو', right: '✓ سم دی!', wrong: '✗ بشپړ سم نه دی.', score: (r, n) => `له ${n} څخه ${r} سم`, show: 'ځواب وښیه', updated: 'وروستی بدلون:', official: 'رسمي معلومات: BAMF',
      },
    },
    // ───────────────────────────── Turkish ─────────────────────────────
    {
      locale: 'tr', hreflang: 'tr', dir: 'ltr', slug: 'turkish', flag: '🇹🇷', native: 'Türkçe', english: 'Turkish',
      title: 'Türkler için Almanca: Almanya’da Almanca öğrenmeye nereden başlanır',
      description: 'Türkçe konuşanlar için hızlı Almanca: neler kolay, neler zor, randevu ve Jobcenter için 16 cümle, uyum kursu ve ücretsiz alıştırmalar.',
      h1: 'Türkçe konuşanlar için Almanca',
      sub: 'Almanya’ya yeni gelenler için ücretsiz rehber',
      answer: `Telaffuzla başlayın, her ismi artikeliyle (${g('der, die, das')}) birlikte öğrenin ve uyum kursuna (${g('Integrationskurs')}) kaydolun. Türkçenin size verdiği büyük bir avantaj var: ${g('ü')} ve ${g('ö')} seslerini zaten biliyorsunuz.`,
      easyH: 'Size kolay gelecek olanlar', hardH: 'Türkçe konuşanların en sık yaptığı hatalar',
      easy: [
        `<b>Ü ve Ö.</b> Birçok öğrenci için zor olan ${g('über, schön, müde')} sesleri Türkçede de var. ${g('sch')} = ş, ${g('tsch')} = ç.`,
        `<b>Latin alfabesi.</b> Yeni bir alfabe öğrenmeniz gerekmiyor; Almanca kelimeler de çoğunlukla yazıldığı gibi okunur.`,
        `<b>Fiil sonda.</b> Yan cümlede fiil Türkçedeki gibi sona gelir: ${g('…, weil ich Deutsch <b>lerne</b>')} – «Almanca <b>öğrendiğim</b> için».`,
      ],
      hard: [
        `<b>Artikel ve cinsiyet.</b> Türkçede dilbilgisel cinsiyet ve artikel yok. Almancada her isim ${g('der, die')} veya ${g('das')} alır: ${g('<b>der</b> Tisch, <b>die</b> Tür, <b>das</b> Haus')}.`,
        `<b>Fiil ikinci sırada.</b> Ana cümlede fiil her zaman ikinci sıradadır: ${g('Morgen <b>gehe</b> ich zum Amt')} – Türkçedeki gibi sonda değil.`,
        `<b>Halleri ekler değil artikel gösterir.</b> «Öğretmen<b>e</b>» Almancada ${g('<b>dem</b> Lehrer')} olur: hal eki yerine artikel değişir.`,
        `<b>Büyük harf.</b> Almancada bütün isimler büyük harfle başlar: ${g('der <b>T</b>ermin, die <b>A</b>rbeit')}.`,
      ],
      phrasesH: 'İlk haftalar için 16 cümle', germanCol: 'Almanca', meaningCol: 'Türkçe',
      phrases: ['İyi günler! / Merhaba!', 'Teşekkürler. / Lütfen.', 'Affedersiniz.', 'Bunu anlamıyorum.', 'Lütfen daha yavaş konuşur musunuz?', 'Sadece biraz Almanca konuşuyorum.', 'Benim adım …', '…’dan/’den geliyorum.', 'Randevum var.', 'Bir tercümana ihtiyacım var.', 'Bir doktora ihtiyacım var.', '… nerede?', 'Bu ne kadar?', 'Ev arıyorum.', 'İş arıyorum.', 'Acil numaralar: 112 ambulans ve itfaiye, 110 polis'],
      stepsH: 'B1 seviyesine giden yolunuz',
      steps: [
        `<b>1.–2. hafta: telaffuz.</b> ${g('ä, ß, ei, ie, eu')} ve uzun-kısa ünlüler; ${g('ü')} ve ${g('ö')} zaten sizde var.`,
        `<b>A1 seviyesi:</b> selamlaşma, sayılar, saat, randevu, alışveriş. Her yeni kelime artikeliyle.`,
        `<b>Uyum kursu:</b> genellikle B1’e kadar 600 ders saati ve Almanya’da yaşam hakkında bir oryantasyon kursu.`,
        `<b>Her gün 15 dakika</b> alıştırma, haftada bir kez iki saatten daha etkilidir.`,
        `<b>Her gün konuşun:</b> komşularla, ${g('Sprachcafé')}’lerde, gönüllülerle. Hata yapmak normaldir.`,
      ],
      courseH: 'Uyum kursu (Integrationskurs)',
      course: [
        `Kurs bir dil bölümünden (genellikle B1’e kadar 600 ders saati) ve bir oryantasyon kursundan (100 ders saati: hukuk, tarih, kültür) oluşur. Sonunda ${g('Deutsch-Test für Zuwanderer (DTZ)')} sınavı ve ${g('„Leben in Deutschland“')} testi vardır.`,
        `Kurs birçok katılımcı için ücretsiz ya da düşük ücretlidir – ${g('Ausländerbehörde')}, ${g('Jobcenter')} veya bir göç danışma merkezine sorun.`,
        `Yakınınızdaki kursu BAMF kurs arama aracıyla (${g('BAMF-NAvI')}) bulabilirsiniz. B1’den sonra B2 ve C1’e kadar mesleki dil kursları (${g('Berufssprachkurse')}) vardır.`,
      ],
      faq: [
        ['B1 seviyesine ulaşmak ne kadar sürer?', 'Uyum kursu B1’e kadar yaklaşık 600 ders saati olarak planlanmıştır. Kursa ek olarak her gün çalışanlar genellikle daha hızlı ilerler.'],
        ['Almanca Türkler için zor mu?', 'Artikel ve kelime sırası yenidir. Buna karşılık ü, ö gibi sesler, Latin alfabesi ve yan cümlede sondaki fiil size tanıdık gelir.'],
        ['der, die ve das arasındaki fark nedir?', 'Bunlar eril, dişil ve nötr isimlerin artikelleridir. -ung, -heit, -keit ile biten kelimeler neredeyse her zaman die, -chen ile bitenler das’tır.'],
      ],
      quizH: 'Kendinizi test edin', ...{ quiz: quiz(
        { prompt: 'Ich komme aus ___ Türkei.', options: ['der', 'die', '—'], answer: 0, explain: 'Türkei dişildir ve artikelle kullanılır; aus’tan sonra Dativ gelir: aus der Türkei.' },
        { q1: 'Doğru artikel hangisi? ___ Wohnung', e1: '-ung ile biten kelimeler dişildir: die Wohnung.', q2: 'Hangi cümle doğru?', e2: 'Fiil ikinci sırada gelir: Morgen gehe ich…', q4: 'Hangi yazım doğru?', e4: 'Almancada bütün isimler büyük harfle yazılır: Termin.' }) },
      ui: {
        cta: 'GrammarBay ile ücretsiz Almanca öğrenin', appNote: 'A1’den itibaren kısa günlük dersler. Uygulamadaki açıklamalar şu an İngilizce, Almanca, İspanyolca veya Rusça.',
        toolsH: 'Kayıt gerektirmeyen ücretsiz alıştırmalar', tools: ['der/die/das alıştırması', 'Akkusativ/Dativ alıştırması', 'Almanca seviye testi', 'Almanca dilbilgisi A1', 'Almanca fiiller'],
        faqH: 'Sık sorulan sorular', othersH: 'Bu rehber diğer dillerde', right: '✓ Doğru!', wrong: '✗ Tam değil.', score: (r, n) => `${n} sorudan ${r} doğru`, show: 'Cevabı göster', updated: 'Güncellendi:', official: 'Resmî bilgi: BAMF',
      },
    },
    // ───────────────────────────── Russian ─────────────────────────────
    {
      locale: 'ru', hreflang: 'ru', dir: 'ltr', slug: 'russian', flag: '🌍', native: 'Русский', english: 'Russian',
      title: 'Немецкий язык для переселенцев и беженцев: с чего начать в Германии',
      description: 'Как быстро выучить немецкий русскоговорящим: что легко, что трудно, 16 фраз для Termin и Jobcenter, интеграционный курс и бесплатные упражнения.',
      h1: 'Немецкий для русскоговорящих новичков в Германии',
      sub: 'Бесплатный путеводитель для тех, кто только приехал',
      answer: `Начните с алфавита и произношения, учите каждое существительное сразу с артиклем (${g('der, die, das')}) и запишитесь на интеграционный курс (${g('Integrationskurs')}). Русский язык помогает: падежи и три рода вам уже знакомы.`,
      easyH: 'Что вам будет проще', hardH: 'Где русскоговорящие ошибаются чаще всего',
      easy: [
        `<b>Падежи.</b> В русском их шесть, в немецком только четыре. ${g('Ich gebe <b>dem</b> Kind das Buch')} – «я даю <b>ребёнку</b> книгу»: дательный в обоих языках.`,
        `<b>Три рода.</b> Мужской, женский и средний вам знакомы – но часто не совпадают: «солнце» – средний род, а ${g('die Sonne')} – женский.`,
        `<b>Чтение.</b> Немецкие слова читаются почти так, как пишутся – в отличие от английского.`,
      ],
      hard: [
        `<b>Артикли.</b> В русском их нет, поэтому их легко пропустить: ${g('Ich habe <b>einen</b> Termin')}, а не ${g('Ich habe Termin')}.`,
        `<b>Порядок слов.</b> Глагол всегда на втором месте: ${g('Morgen <b>gehe</b> ich zum Amt')}, а в придаточном – в конце: ${g('…, weil ich Deutsch <b>lerne</b>')}.`,
        `<b>Ложные друзья.</b> ${g('Familie')} – семья, а не фамилия (${g('der Nachname')}). ${g('Magazin')} – журнал или склад, а не магазин (${g('das Geschäft')}).`,
        `<b>Управление глаголов.</b> «звонить кому» – но ${g('anrufen')} + Akkusativ: ${g('Ich rufe <b>dich</b> an')}.`,
      ],
      phrasesH: '16 фраз на первые недели', germanCol: 'По-немецки', meaningCol: 'По-русски',
      phrases: ['Добрый день! / Привет!', 'Спасибо. / Пожалуйста.', 'Извините.', 'Я этого не понимаю.', 'Говорите, пожалуйста, помедленнее.', 'Я немного говорю по-немецки.', 'Меня зовут …', 'Я из …', 'У меня назначена встреча (Termin).', 'Мне нужен переводчик.', 'Мне нужен врач.', 'Где …?', 'Сколько это стоит?', 'Я ищу квартиру.', 'Я ищу работу.', 'Экстренные номера: 112 – скорая и пожарные, 110 – полиция'],
      stepsH: 'Ваш путь до уровня B1',
      steps: [
        `<b>Неделя 1–2: алфавит и произношение.</b> ${g('ä, ö, ü, ß, ei, ie, sch')} – эти звуки стоит отработать сразу.`,
        `<b>Уровень A1:</b> приветствия, числа, время, Termin, покупки. Каждое новое слово – с артиклем.`,
        `<b>Интеграционный курс:</b> обычно 600 занятий до уровня B1 плюс ориентационный курс о жизни в Германии.`,
        `<b>Каждый день 15 минут</b> упражнений – лучше, чем два часа раз в неделю.`,
        `<b>Говорите каждый день:</b> с соседями, в ${g('Sprachcafé')}, с волонтёрами. Ошибки – это нормально.`,
      ],
      courseH: 'Интеграционный курс (Integrationskurs)',
      course: [
        `Курс состоит из языковой части (обычно 600 учебных часов до уровня B1) и ориентационного курса (100 часов: право, история, культура). В конце – экзамен ${g('Deutsch-Test für Zuwanderer (DTZ)')} и тест ${g('„Leben in Deutschland“')}.`,
        `Для многих участников курс бесплатный или стоит недорого – уточните в ${g('Ausländerbehörde')}, ${g('Jobcenter')} или в миграционной консультации.`,
        `Курс рядом можно найти через поиск курсов BAMF (${g('BAMF-NAvI')}). После B1 есть профессиональные языковые курсы (${g('Berufssprachkurse')}) до B2 и C1.`,
      ],
      faq: [
        ['Сколько времени нужно, чтобы выучить немецкий до B1?', 'Интеграционный курс рассчитан примерно на 600 учебных часов до B1. Кто дополнительно занимается каждый день, обычно продвигается быстрее.'],
        ['Помогает ли русский язык в изучении немецкого?', 'Да: падежи и три рода уже знакомы. Новое – артикли и порядок слов.'],
        ['Какая разница между der, die и das?', 'Это артикли мужского, женского и среднего рода. Слова на -ung, -heit, -keit почти всегда die, на -chen – das.'],
      ],
      quizH: 'Проверьте себя', ...{ quiz: quiz(
        { prompt: 'Ich komme aus ___ Ukraine.', options: ['der', 'die', '—'], answer: 0, explain: 'После aus стоит Dativ, а Ukraine – женского рода: aus der Ukraine. Без артикля: aus Kasachstan, aus Russland.' },
        { q1: 'Какой артикль? ___ Wohnung', e1: 'Слова на -ung всегда женского рода: die Wohnung.', q2: 'Какое предложение правильное?', e2: 'Глагол стоит на втором месте: Morgen gehe ich…', q4: 'Как правильно писать?', e4: 'Все существительные в немецком пишутся с большой буквы: Termin.' }) },
      ui: {
        cta: 'Учить немецкий бесплатно в GrammarBay', appNote: 'Короткие ежедневные уроки от A1 – курс немецкого полностью объяснён на русском языке.',
        toolsH: 'Бесплатные упражнения без регистрации', tools: ['Тренажёр der/die/das', 'Тренажёр Akkusativ/Dativ', 'Тест уровня немецкого', 'Немецкая грамматика A1', 'Немецкие глаголы'],
        faqH: 'Частые вопросы', othersH: 'Этот путеводитель на других языках', right: '✓ Верно!', wrong: '✗ Не совсем.', score: (r, n) => `${r} из ${n} верно`, show: 'Показать ответ', updated: 'Обновлено:', official: 'Официальная информация: BAMF',
        extra: '<p>Подробнее о грамматике на русском: <a href="/articles/ru/padezhi-v-nemetskom">падежи в немецком</a> и <a href="/articles/ru/der-die-das-rod-v-nemetskom">der, die или das</a>.</p>',
      },
    },
    // ───────────────────────────── English ─────────────────────────────
    {
      locale: 'en', hreflang: 'en', dir: 'ltr', slug: '', flag: '🇩🇪', native: 'English', english: 'English',
      title: 'Learn German as a refugee or newcomer: a free guide in your language',
      description: 'How to learn German fast after arriving in Germany: everyday phrases, the integration course, the DTZ exam and free exercises – in English, Ukrainian, Arabic, Dari, Pashto, Turkish and Russian.',
      h1: 'Learn German as a newcomer',
      sub: 'A free guide for refugees and new arrivals – in your language',
      answer: `Start with the alphabet and pronunciation, learn every noun together with its article (${g('der, die, das')}) and sign up for an integration course (${g('Integrationskurs')}). Fifteen minutes of practice every day makes a bigger difference than one long lesson a week.`,
      easyH: 'What helps you', hardH: 'Where most newcomers struggle',
      easy: [
        `<b>Shared words.</b> If you speak English, many German words look familiar: ${g('Haus')} (house), ${g('Wasser')} (water), ${g('Hand')}, ${g('Name')}.`,
        `<b>Spelling you can trust.</b> German is mostly read the way it is written – much more regular than English.`,
        `<b>Help is everywhere.</b> Volunteers, language cafés (${g('Sprachcafé')}) and libraries in almost every town offer free practice.`,
      ],
      hard: [
        `<b>Articles and gender.</b> Every noun has ${g('der, die')} or ${g('das')} – learn them together: ${g('der Tisch, die Tür, das Haus')}.`,
        `<b>Verb in second place.</b> ${g('Morgen <b>gehe</b> ich zum Amt')} – tomorrow I go to the office. In side clauses the verb goes to the end: ${g('…, weil ich Deutsch <b>lerne</b>')}.`,
        `<b>Four cases.</b> The article changes with its role: ${g('der Lehrer → den Lehrer → dem Lehrer')}.`,
        `<b>Capital letters.</b> All nouns start with a capital letter: ${g('der <b>T</b>ermin, die <b>A</b>rbeit')}.`,
      ],
      phrasesH: '16 phrases for the first weeks', germanCol: 'German', meaningCol: 'English',
      phrases: ['Good day! / Hello!', 'Thank you. / Please – you’re welcome.', 'Excuse me. / Sorry.', 'I don’t understand that.', 'Could you speak more slowly, please?', 'I only speak a little German.', 'My name is …', 'I come from …', 'I have an appointment.', 'I need an interpreter.', 'I need a doctor.', 'Where is …?', 'How much is it?', 'I am looking for a flat.', 'I am looking for work.', 'Emergency: 112 (ambulance, fire) · 110 (police)'],
      stepsH: 'Your way to level B1',
      steps: [
        `<b>Weeks 1–2: alphabet and sounds.</b> ${g('ä, ö, ü, ß, ei, ie, sch')} – practise them from the start.`,
        `<b>Level A1:</b> greetings, numbers, time, appointments, shopping. Every new word with its article.`,
        `<b>Integration course:</b> usually 600 lessons up to B1, plus an orientation course about life in Germany.`,
        `<b>Fifteen minutes a day</b> beats two hours once a week.`,
        `<b>Speak every day:</b> with neighbours, in a ${g('Sprachcafé')}, with volunteers. Mistakes are part of learning.`,
      ],
      courseH: 'The integration course (Integrationskurs)',
      course: [
        `The course has a language part (usually 600 lessons up to level B1) and an orientation course (100 lessons on law, history and culture). It ends with the ${g('Deutsch-Test für Zuwanderer (DTZ)')} and the ${g('„Leben in Deutschland“')} test.`,
        `There are special courses for people who cannot yet read and write in the Latin alphabet (${g('Alphabetisierungskurs')}), for young people, and for parents. For many participants the course is free or cheap – ask at the ${g('Ausländerbehörde')}, the ${g('Jobcenter')} or a migration advice centre.`,
        `Find a course near you with the BAMF course finder (${g('BAMF-NAvI')}). After B1, job-related language courses (${g('Berufssprachkurse')}) go on to B2 and C1. In Austria and Switzerland, ask your municipality: courses are organised differently there.`,
      ],
      faq: [
        ['How long does it take to reach B1 German?', 'The integration course plans about 600 lessons up to B1. Learners who also practise every day usually progress faster.'],
        ['Is there a German course in my language?', 'Integration courses are taught in German. This guide, the phrases and the explanations below exist in Ukrainian, Arabic, Dari, Pashto, Turkish and Russian; the GrammarBay app explains German in English, Russian or Spanish.'],
        ['What is the difference between der, die and das?', 'They are the articles for masculine, feminine and neuter nouns. Words ending in -ung, -heit or -keit are almost always die, words ending in -chen are das.'],
      ],
      quizH: 'Test yourself', ...{ quiz: quiz(
        { prompt: 'Ich komme aus ___ Syrien.', options: ['der', 'dem', '—'], answer: 2, explain: 'Most countries take no article: aus Syrien, aus Afghanistan. But: aus der Ukraine, aus der Türkei, aus dem Iran.' },
        { q1: 'Which article? ___ Wohnung', e1: 'Words ending in -ung are feminine: die Wohnung.', q2: 'Which sentence is right?', e2: 'The verb comes second: Morgen gehe ich…', q4: 'Which spelling is right?', e4: 'All German nouns start with a capital letter: Termin.' }) },
      ui: {
        cta: 'Learn German for free with GrammarBay', appNote: 'Short daily lessons from A1 – explanations in English, German, Spanish or Russian.',
        toolsH: 'Free exercises, no sign-up', tools: ['der/die/das trainer', 'Accusative or dative trainer', 'German level test', 'German grammar A1', 'German verbs'],
        faqH: 'Frequently asked questions', othersH: 'Read this guide in your language', right: '✓ Right!', wrong: '✗ Not quite.', score: (r, n) => `${r} of ${n} right`, show: 'Show answer', updated: 'Updated:', official: 'Official information: BAMF',
      },
    },
    // ───────────────────────────── German (for volunteers) ─────────────────────────────
    {
      locale: 'de', hreflang: 'de', dir: 'ltr', slug: 'deutsch', flag: '🤝', native: 'Deutsch', english: 'German',
      title: 'Deutsch lernen für Geflüchtete: kostenlose Materialien in vielen Sprachen',
      description: 'Für Ehrenamtliche, Lehrkräfte und Geflüchtete: kostenlose Deutsch-Leitfäden auf Ukrainisch, Arabisch, Dari, Paschtu, Türkisch und Russisch – mit Alltagssätzen und Übungen.',
      h1: 'Deutsch lernen für Geflüchtete',
      sub: 'Kostenlose Leitfäden in der Muttersprache – zum Weitergeben',
      answer: 'Neu Angekommene lernen schneller, wenn die ersten Erklärungen in ihrer eigenen Sprache kommen. Diese Leitfäden erklären, was an Deutsch für Ukrainisch-, Arabisch-, Dari-, Paschtu-, Türkisch- und Russischsprachige leicht oder schwer ist, und führen zum Integrationskurs.',
      easyH: 'Was Lernenden hilft', hardH: 'Typische Stolpersteine – je nach Muttersprache',
      easy: [
        '<b>Erklärung in der Muttersprache.</b> Wer Artikel, Wortstellung und Fälle einmal in der eigenen Sprache verstanden hat, kann im Kurs besser mitarbeiten.',
        '<b>Alltagssätze zuerst.</b> Termin, Arzt, Wohnung, Arbeit: Mit 16 festen Sätzen kommen Lernende durch die ersten Wochen.',
        '<b>Tägliche kurze Übung.</b> 15 Minuten am Tag – zum Beispiel mit den kostenlosen Trainern unten – wirken mehr als eine lange Stunde pro Woche.',
      ],
      hard: [
        '<b>Arabisch, Dari, Paschtu:</b> neue Schrift und Schreibrichtung, Großschreibung, p/b und f/v, Vokale werden immer geschrieben.',
        '<b>Dari und Türkisch:</b> kein grammatisches Geschlecht – der/die/das ist ganz neu.',
        '<b>Ukrainisch und Russisch:</b> Fälle sind vertraut, aber Artikel fehlen; falsche Freunde wie „Familie“ (≠ Familienname).',
        '<b>Alle:</b> Verb an zweiter Stelle im Hauptsatz, am Ende im Nebensatz.',
      ],
      phrasesH: '', germanCol: '', meaningCol: '', phrases: null,
      stepsH: 'So können Sie die Leitfäden nutzen',
      steps: [
        '<b>Link weitergeben:</b> per Messenger an Lernende, in Willkommensgruppen oder auf Aushängen.',
        '<b>Im Sprachcafé:</b> den Leitfaden in der passenden Sprache zusammen öffnen und die 16 Sätze üben.',
        '<b>Als Hausaufgabe:</b> die kostenlosen Trainer für der/die/das und Akkusativ/Dativ – ohne Anmeldung.',
        '<b>Zum Kurs begleiten:</b> Ausländerbehörde, Jobcenter oder Migrationsberatung kennen den nächsten Integrationskurs.',
      ],
      courseH: 'Integrationskurs auf einen Blick',
      course: [
        'Sprachkurs (meist 600 Unterrichtseinheiten bis B1) und Orientierungskurs (100 Unterrichtseinheiten). Abschluss: Deutsch-Test für Zuwanderer (DTZ) und Test „Leben in Deutschland“. Es gibt Alphabetisierungs-, Jugend-, Frauen- und Elternkurse.',
        'Kurse in der Nähe findet man mit BAMF-NAvI. Nach B1 folgen Berufssprachkurse bis B2 und C1.',
      ],
      faq: [
        ['In welchen Sprachen gibt es die Leitfäden?', 'Auf Ukrainisch, Arabisch, Dari, Paschtu, Türkisch, Russisch und Englisch.'],
        ['Kostet das etwas?', 'Nein. Leitfäden, Grammatikseiten und Trainer sind kostenlos und ohne Anmeldung nutzbar.'],
        ['Sind die Übersetzungen geprüft?', 'Die Texte sind bewusst einfach gehalten. Wenn Ihnen als Muttersprachlerin oder Muttersprachler ein Fehler auffällt, schreiben Sie uns über die About-Seite – wir korrigieren ihn.'],
      ],
      quizH: '', quiz: null,
      ui: {
        cta: 'Deutsch kostenlos mit GrammarBay lernen', appNote: 'Kurze tägliche Lektionen ab A1 – Erklärungen auf Englisch, Deutsch, Spanisch oder Russisch.',
        toolsH: 'Kostenlose Übungen ohne Anmeldung', tools: ['der/die/das-Trainer', 'Akkusativ-Dativ-Trainer', 'Deutsch-Einstufungstest', 'Deutsche Grammatik A1', 'Deutsche Verben'],
        faqH: 'Häufige Fragen', othersH: 'Die Leitfäden in den Sprachen der Lernenden', right: '✓ Richtig!', wrong: '✗ Nicht ganz.', score: (r, n) => `${r} von ${n} richtig`, show: 'Antwort zeigen', updated: 'Aktualisiert:', official: 'Offizielle Informationen: BAMF',
      },
    },
  ],
};
