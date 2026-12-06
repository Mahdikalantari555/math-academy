import { MathLesson } from '../types/course';

export const STAGE_2_TO_5_LESSONS: MathLesson[] = [
  {
    id: 'lesson-2-1',
    stageId: 'stage-2',
    order: 1,
    titleFa: 'درس ۲.۱: استقرای ریاضی و قضیه دوجمله‌ای',
    titleEn: 'Mathematical Induction & Binomial Theorem',
    durationMinutes: 45,
    tier: 'ضروری (Core)',
    conceptualFoundation: {
      intuition:
        'چطور می‌توانیم گزاره‌ای را برای بی‌نهایت عدد طبیعی $1, 2, 3, \\dots$ اثبات کنیم؟ ایده استقرا مانند یک ردیف بی‌نهایت دومینو است: اگر (۱) مهره اول بیفتد و (۲) بدانیم افتادن هر مهره $k$-اُم حتماً مهره بعدی $(k+1)$-اُم را می‌اندازد، پس تمام مهره‌ها تا بی‌نهایت سقوط می‌کنند.',
      misconceptions: [
        'فراموش کردن بررسی «حالت پایه» (Base Case): بدون افتادن مهره اول، حتی اگر قانون انتقال برقرار باشد هیچ‌چیز اثبات نمی‌شود (مثال: $n = n + 1$ گام انتقال را دارد ولی حالت پایه ندارد!).',
        'تصور اینکه در گام استقرا از خودِ چیزِ مجهول سوءاستفاده می‌کنیم (در واقع ما شرطی $P(k) \\implies P(k+1)$ را ثابت می‌کنیم).',
      ],
    },
    prerequisites: {
      requiredConcepts: ['منطق استلزام $P \\implies Q$ (درس ۱.۷)', 'نماد جمع $\\sum$ و جبر پایه (درس ۱.۴)'],
      readinessCheck: 'آیا تفاوت اثبات برای ۱۰ عدد خاص با اثبات برای تمام $n \\in \\mathbb{N}$ را درک می‌کنید؟',
    },
    formalDefinition: {
      statement:
        'اصل استقرای ریاضی: فرض کنید $P(n)$ گزاره‌ای وابسته به عدد طبیعی $n \\ge n_0$ باشد. اگر (الف) $P(n_0)$ درست باشد و (ب) برای هر $k \\ge n_0$ درستی $P(k)$ نتیجه‌دهد $P(k+1)$ درست است، آنگاه $\\forall n \\ge n_0,\\; P(n)$ درست است.',
      notationTable: [
        { symbol: '$\\binom{n}{k} = \\frac{n!}{k!(n-k)!}$', meaning: 'ضریب دوجمله‌ای (تعداد انتخاب $k$ از $n$)' },
        { symbol: '$(a + b)^n = \\sum_{k=0}^{n} \\binom{n}{k} a^{n-k} b^k$', meaning: 'قضیه بسط دوجمله‌ای (Binomial Theorem)' },
        { symbol: '$P(n_0) \\land [\\forall k \\ge n_0:\\; P(k) \\implies P(k+1)]$', meaning: 'ساختار منطقی استقرا' },
      ],
    },
    mathematicalDerivation: {
      title: 'استخراج اتحاد مثلث پاسکال $\\binom{n+1}{k} = \\binom{n}{k-1} + \\binom{n}{k}$',
      steps: [
        '۱. می‌خواهیم از $n+1$ شیء، $k$ شیء انتخاب کنیم و یکی از اشیاء را «ویژه» ($\\star$) نام‌گذاری می‌کنیم.',
        '۲. تمام زیرمجموعه‌های $k$-تایی به دو دسته جدا تقسیم می‌شوند: دسته‌ای که $\\star$ را دارند و دسته‌ای که $\\star$ را ندارند.',
        '۳. برای دسته اول: باید $k-1$ شیء دیگر را از $n$ شیء باقیمانده انتخاب کنیم که به $\\binom{n}{k-1}$ روش ممکن است.',
        '۴. برای دسته دوم: باید تمام $k$ شیء را از $n$ شیء غیر از $\\star$ انتخاب کنیم که به $\\binom{n}{k}$ روش ممکن است.',
        '۵. بنابراین $\\binom{n+1}{k} = \\binom{n}{k-1} + \\binom{n}{k}$.',
      ],
    },
    proof: {
      theoremTitle: 'قضیه گاوس برای مجموع $n$ عدد طبیعی اول',
      theoremStatement: 'برای هر $n \\in \\mathbb{N}$ داریم: $1 + 2 + \\dots + n = \\frac{n(n + 1)}{2}$.',
      method: 'اثبات با استقرای ریاضی',
      proofSteps: [
        '۱. حالت پایه ($n = 1$): سمت چپ برابر $1$ و سمت راست برابر $\\frac{1(1+1)}{2} = 1$ است. پس $P(1)$ برقرار است.',
        '۲. فرض استقرا: فرض کنیم برای عدد طبیعی دلخواه $k$ داریم: $1 + 2 + \\dots + k = \\frac{k(k + 1)}{2}$.',
        '۳. حکم استقرا ($k + 1$): باید ثابت کنیم $1 + 2 + \\dots + k + (k + 1) = \\frac{(k + 1)(k + 2)}{2}$.',
        '۴. سمت چپ را با فرض استقرا جایگزین می‌کنیم: $\\frac{k(k + 1)}{2} + (k + 1)$.',
        '۵. با فاکتورگیری از $(k + 1)$: $(k + 1)\\cdot\\left(\\frac{k}{2} + 1\\right) = \\frac{(k + 1)(k + 2)}{2}$. که دقیقاً حکم است! ∎',
      ],
    },
    workedExamples: [
      {
        level: 'ساده',
        problem: 'بسط $(x + 2)^3$ را با قضیه دوجمله‌ای بنویسید.',
        solutionSteps: [
          'ضرایب سطر سوم مثلث پاسکال: $1, 3, 3, 1$.',
          '$1\\cdot x^3\\cdot 2^0 + 3\\cdot x^2\\cdot 2^1 + 3\\cdot x^1\\cdot 2^2 + 1\\cdot x^0\\cdot 2^3$.',
          '$x^3 + 6x^2 + 12x + 8$.',
        ],
        finalAnswer: '$x^3 + 6x^2 + 12x + 8$',
      },
      {
        level: 'چالشی دانشگاهی',
        problem: 'نشان دهید برای هر $n \\ge 1$ عدد $7^n - 1$ بر $6$ بخش‌پذیر است.',
        solutionSteps: [
          'پایه ($n=1$): $7^1 - 1 = 6$ که بر $6$ بخش‌پذیر است.',
          'فرض استقرا: $7^k - 1 = 6m$ برای یک $m \\in \\mathbb{Z}$، یعنی $7^k = 6m + 1$.',
          'گام استقرا: $7^{k+1} - 1 = 7\\cdot 7^k - 1 = 7(6m + 1) - 1 = 42m + 6 = 6(7m + 1)$ که مضرب $6$ است.',
        ],
        finalAnswer: 'بخش‌پذیری با استقرا ثابت شد',
      },
    ],
    problemSolving: {
      strategies: ['در گام $k+1$ همیشه به دنبال ظاهر کردن عبارت فرض استقرا $P(k)$ داخل ساختار $P(k+1)$ باشید'],
      challengeProblem: 'چرا اصل استقرای ریاضی هم‌ارز با اصل خوش‌ترتیبی (Well-Ordering Principle) در $\\mathbb{N}$ است؟',
      challengeApproach: 'اگر مجموعه‌ای از $n$ها وجود داشت که $P(n)$ برایشان غلط بود، به دلیل خوش‌ترتیبی کوچک‌ترین عضو $m$ داشت؛ $m \\neq 1$ (طبق پایه) پس $m-1$ در $P$ صدق می‌کند و طبق گام استقرا $m$ هم باید صدق کند که تناقض است.',
    },
    connections: [
      { targetBranch: 'حساب دیفرانسیل (Calculus)', explanation: 'بسط دوجمله‌ای پایه مستقیم اثبات مشتق $x^n$ (از طریق بسط $(x + h)^n$) است!' },
      { targetBranch: 'علوم کامپیوتر و ترکیبیات', explanation: 'استقرای قوی پایه اثبات درستی الگوریتم‌های بازگشتی و روابط بازگشتی است.' },
    ],
    exercises: [
      {
        id: 'ex-2-1-1',
        category: 'اثباتی (Proof)',
        prompt: 'با استقرای ریاضی ثابت کنید مجموع $n$ عدد فرد اول برابر با $n^2$ است: $1 + 3 + \\dots + (2n - 1) = n^2$.',
        hint: 'به $n^2$ جمله بعدی یعنی $(2(k+1) - 1) = 2k + 1$ را اضافه کنید.',
        solution: 'پایه $n=1$: $1 = 1^2$. فرض: مجموع $k$ جمله اول برابر $k^2$. برای $k+1$ جمله: $k^2 + (2k + 1) = (k + 1)^2$. ∎',
      },
    ],
    retrievalPractice: {
      prompts: ['دو رکن اصلی استقرا را نام ببرید و توضیح دهید چرا حذف هر کدام اثبات را باطل می‌کند.'],
      srsPrompt: 'در اثبات $1 + 2 + \\dots + n = \\frac{n(n+1)}{2}$ با استقرا، گام کلیدی برای انتقال از $k$ به $k+1$ چیست؟',
      srsAnswer: 'جایگزینی مجموع $k$ جمله اول با $\\frac{k(k+1)}{2}$، افزودن $(k+1)$ و فاکتورگیری از $(k+1)$.',
    },
    masteryQuiz: [
      {
        id: 'mq-2-1-1',
        conceptTag: 'شرایط اصل استقرا',
        prerequisiteHint: 'توضیح دومینو را مرور کنید.',
        prompt: 'ادعای غلط «$n = n + 1$ برای همه $n \\in \\mathbb{N}$» کدام بخش از استقرا را نقض می‌کند؟',
        options: ['گام انتقال $P(k) \\implies P(k+1)$ برقرار است اما حالت پایه $P(1)$ غلط است', 'حالت پایه درست است اما گام انتقال غلط است', 'هیچ‌کدام'],
        correctIndex: 0,
        explanation: 'اگر فرض کنیم $k = k + 1$ آنگاه با افزودن $1$ نتیجه می‌شود $k + 1 = k + 2$؛ اما چون $1 = 2$ غلط است، هیچ دومینویی نمی‌افتد.',
      },
      {
        id: 'mq-2-1-2',
        conceptTag: 'قضیه دوجمله‌ای',
        prerequisiteHint: 'فرمول بسط $(a+b)^n$ را ببینید.',
        prompt: 'ضریب جمله $x^2 y^3$ در بسط $(x + y)^5$ برابر با کدام است؟',
        options: ['$5$', '$10$', '$20$'],
        correctIndex: 1,
        explanation: '$\\binom{5}{3} = \\frac{5!}{3!\\,2!} = 10$.',
      },
      {
        id: 'mq-2-1-3',
        conceptTag: 'اثبات بخش‌پذیری',
        prerequisiteHint: 'مثال $7^n - 1$ را مرور کنید.',
        prompt: 'مجموع ضرایب بسط $(1 + 1)^n$ برابر با چه مقداری است؟',
        options: ['$n^2$', '$2^n$', '$n!$'],
        correctIndex: 1,
        explanation: 'با قرار دادن $a = 1$ و $b = 1$ در قضیه دوجمله‌ای، $\\sum \\binom{n}{k} = 2^n$ (تعداد کل زیرمجموعه‌های یک مجموعه $n$-عضوی).',
      },
    ],
    acquiredSkills: ['نوشتن اثبات استقرایی کامل (پایه، فرض، حکم)', 'استفاده از قضیه دوجمله‌ای و مثلث پاسکال'],
  },
  {
    id: 'lesson-2-2',
    stageId: 'stage-2',
    order: 2,
    titleFa: 'درس ۲.۲: اعداد مختلط، صفحه آرگان و نمایش قطبی',
    titleEn: 'Complex Numbers, Polar Form & De Moivre’s Theorem',
    durationMinutes: 40,
    tier: 'ضروری (Core)',
    conceptualFoundation: {
      intuition:
        'در خط حقیقی ضرب در $(-1)$ یعنی دوران $180^\\circ$! پس اگر عملیاتی بخواهیم که دو بار اجرای آن $180^\\circ$ دوران بدهد، هر بار اجرای آن باید دقیقاً $90^\\circ$ دوران پادساعتگرد باشد. این عملگر همان $i$ (واحد موهومی) است که $i^2 = -1$! اعداد مختلط خط اعداد یک‌بعدی را به یک صفحه دوبعدی دوران‌پذیر تبدیل می‌کنند.',
      misconceptions: [
        'تصور اینکه اعداد موهومی «خیالی و غیرواقعی» هستند؛ در حالی که در فیزیک کوانتوم، مهندسی برق و تبدیل فوریه ساختاری کاملاً عینی دارند.',
        'فراموش کردن اینکه در $\\mathbb{C}$ ترتیب بزرگ‌تر و کوچک‌تر ($<$ و $>$) سازگار با ضرب وجود ندارد.',
      ],
    },
    prerequisites: {
      requiredConcepts: ['دایره واحد و مثلثات پایه (درس ۱.۶)', 'هندسه مختصاتی و فیثاغورس'],
      readinessCheck: 'آیا می‌دانید مختصات نقطه $(x, y)$ را می‌توان با فاصله از مبدأ $r$ و زاویه $\\theta$ نوشت؟',
    },
    formalDefinition: {
      statement:
        'مجموعه اعداد مختلط $\\mathbb{C} = \\{a + bi \\mid a, b \\in \\mathbb{R},\\; i^2 = -1\\}$ تعریف می‌شود. فرم قطبی هر عدد غیرصفر $z = a + bi$ به صورت $z = r(\\cos\\theta + i\\sin\\theta) = r e^{i\\theta}$ است.',
      notationTable: [
        { symbol: '$|z| = r = \\sqrt{a^2 + b^2}$', meaning: 'اندازه یا مدول (Modulus) عدد مختلط' },
        { symbol: '$\\bar{z} = a - bi$', meaning: 'مزدوج مختلط (Complex Conjugate)' },
        { symbol: '$z \\cdot \\bar{z} = |z|^2 = a^2 + b^2$', meaning: 'رابطه کلیدی برای تقسیم اعداد مختلط' },
        { symbol: '$[r(\\cos\\theta + i\\sin\\theta)]^n = r^n(\\cos n\\theta + i\\sin n\\theta)$', meaning: 'قضیه دو مواور (De Moivre)' },
      ],
    },
    mathematicalDerivation: {
      title: 'استخراج معنای هندسی ضرب دو عدد مختلط (ضرب اندازه‌ها، جمع زوایا)',
      steps: [
        '۱. فرض کنیم $z_1 = r_1(\\cos\\alpha + i\\sin\\alpha)$ و $z_2 = r_2(\\cos\\beta + i\\sin\\beta)$.',
        '۲. آن‌ها را در هم ضرب می‌کنیم: $z_1 z_2 = r_1 r_2[(\\cos\\alpha\\cos\\beta - \\sin\\alpha\\sin\\beta) + i(\\sin\\alpha\\cos\\beta + \\cos\\alpha\\sin\\beta)]$.',
        '۳. با اتحادهای جمع زوایا در مثلثات: $\\cos(\\alpha+\\beta) = \\cos\\alpha\\cos\\beta - \\sin\\alpha\\sin\\beta$ و $\\sin(\\alpha+\\beta) = \\sin\\alpha\\cos\\beta + \\cos\\alpha\\sin\\beta$.',
        '۴. بنابراین $z_1 z_2 = r_1 r_2[\\cos(\\alpha + \\beta) + i\\sin(\\alpha + \\beta)]$. یعنی ضرب دو عدد مختلط باعث مقیاس شدن طول به اندازه $r_1 r_2$ و دوران به اندازه $\\alpha + \\beta$ می‌شود!',
      ],
    },
    proof: {
      theoremTitle: 'قضیه دو مواور (De Moivre’s Theorem) برای $n \\in \\mathbb{N}$',
      theoremStatement: '$(\\cos\\theta + i\\sin\\theta)^n = \\cos(n\\theta) + i\\sin(n\\theta)$.',
      method: 'اثبات با استقرای ریاضی و قاعده ضرب زوایا',
      proofSteps: [
        '۱. حالت پایه ($n = 1$): $(\\cos\\theta + i\\sin\\theta)^1 = \\cos(1\\cdot\\theta) + i\\sin(1\\cdot\\theta)$ که بدیهی است.',
        '۲. فرض استقرا: برای $k \\ge 1$ فرض می‌کنیم $(\\cos\\theta + i\\sin\\theta)^k = \\cos(k\\theta) + i\\sin(k\\theta)$.',
        '۳. گام استقرا: $(\\cos\\theta + i\\sin\\theta)^{k+1} = (\\cos\\theta + i\\sin\\theta)^k \\cdot (\\cos\\theta + i\\sin\\theta) = [\\cos(k\\theta) + i\\sin(k\\theta)] \\cdot [\\cos\\theta + i\\sin\\theta]$.',
        '۴. طبق قانون جمع زوایا در ضرب اعداد مختلط حاصل برابر $\\cos((k+1)\\theta) + i\\sin((k+1)\\theta)$ است. ∎',
      ],
    },
    workedExamples: [
      {
        level: 'ساده',
        problem: 'حاصل تقسیم $\\frac{3 + 4i}{1 - 2i}$ را به فرم استاندارد $a + bi$ بنویسید.',
        solutionSteps: [
          'صورت و مخرج را در مزدوج مخرج یعنی $(1 + 2i)$ ضرب می‌کنیم.',
          'مخرج: $(1 - 2i)(1 + 2i) = 1^2 + 2^2 = 5$.',
          'صورت: $(3 + 4i)(1 + 2i) = 3 + 6i + 4i + 8i^2 = -5 + 10i$.',
          'تقسیم بر $5$: $-1 + 2i$.',
        ],
        finalAnswer: '$-1 + 2i$',
      },
      {
        level: 'چالشی دانشگاهی',
        problem: 'مقدار $(1 + i)^8$ را با قضیه دو مواور در چند ثانیه محاسبه کنید.',
        solutionSteps: [
          'برای $z = 1 + i$ داریم $r = \\sqrt{1^2 + 1^2} = \\sqrt{2}$ و زاویه $\\theta = \\frac{\\pi}{4}$.',
          '$(1 + i)^8 = (\\sqrt{2})^8 \\cdot \\left[\\cos\\left(8\\cdot\\frac{\\pi}{4}\\right) + i\\sin\\left(8\\cdot\\frac{\\pi}{4}\\right)\\right]$.',
          'چون $(\\sqrt{2})^8 = 2^4 = 16$ و $\\cos(2\\pi) + i\\sin(2\\pi) = 1 + 0i = 1$، حاصل برابر $16$ است.',
        ],
        finalAnswer: '$16$',
      },
    ],
    problemSolving: {
      strategies: ['تبدیل توان‌های بزرگ مختلط به فرم قطبی پیش از محاسبه'],
      challengeProblem: 'تمام ریشه‌های سوم عدد $1$ (معادله $z^3 = 1$) کجا روی صفحه مختلط قرار دارند؟',
      challengeApproach: 'روی دایره واحد با زوایای $0$، $\\frac{2\\pi}{3}$ و $\\frac{4\\pi}{3}$؛ یعنی رئوس یک مثلث متساوی‌الاضلاع محاط در دایره واحد!',
    },
    connections: [
      { targetBranch: 'جبر مجرد (Abstract Algebra)', explanation: 'اعداد مختلط یک «میدان بسته جبری» می‌سازند (قضیه اساسی جبر: هر چندجمله‌ای غیرثابت حداقل یک ریشه در $\\mathbb{C}$ دارد).' },
      { targetBranch: 'آنالیز مختلط و معادلات دیفرانسیل', explanation: 'فرمول اویلر $e^{i\\theta} = \\cos\\theta + i\\sin\\theta$ حل معادلات نوسانی را فوق‌العاده ساده می‌کند.' },
    ],
    exercises: [
      {
        id: 'ex-2-2-1',
        category: 'اثباتی (Proof)',
        prompt: 'ثابت کنید برای هر دو عدد مختلط $z, w$ داریم $|z \\cdot w| = |z| \\cdot |w|$.',
        hint: 'از رابطه $|u|^2 = u \\cdot \\bar{u}$ استفاده کنید.',
        solution: '$|zw|^2 = (zw)\\cdot(\\bar{z}\\bar{w}) = (z\\bar{z})\\cdot(w\\bar{w}) = |z|^2|w|^2$. با جذر گرفتن از اعداد نامنفی: $|zw| = |z|\\,|w|$.',
      },
    ],
    retrievalPractice: {
      prompts: ['ضرب دو عدد مختلط در فرم قطبی چه تغییر هندسی ایجاد می‌کند؟'],
      srsPrompt: 'نمایش قطبی عدد مختلط $z = -1 + i$ چیست؟',
      srsAnswer: '$r = \\sqrt{2}$ و $\\theta = \\frac{3\\pi}{4}$ (در ربع دوم صفحه آرگان).',
    },
    masteryQuiz: [
      {
        id: 'mq-2-2-1',
        conceptTag: 'معنای هندسی i',
        prerequisiteHint: 'بخش مبنای شهودی را بخوانید.',
        prompt: 'ضرب کردن یک عدد مختلط در $i$ چه تاثیری روی بردار آن در صفحه آرگان دارد؟',
        options: ['طول آن را نصف می‌کند', 'آن را $90^\\circ$ ($\\frac{\\pi}{2}$ رادیان) پادساعتگرد دوران می‌دهد', 'آن را نسبت به محور افقی قرینه می‌کند'],
        correctIndex: 1,
        explanation: '$i$ دارای اندازه $1$ و زاویه $\\frac{\\pi}{2}$ است؛ پس ضرب در آن تنها بردار را $90^\\circ$ دوران می‌دهد.',
      },
      {
        id: 'mq-2-2-2',
        conceptTag: 'تقسیم و مزدوج',
        prerequisiteHint: 'مثال $\\frac{3+4i}{1-2i}$ را مرور کنید.',
        prompt: 'حاصل ضرب $z = 3 - 4i$ در مزدوجش $\\bar{z}$ چیست؟',
        options: ['$25$', '$7$', '$-7$'],
        correctIndex: 0,
        explanation: '$(3 - 4i)(3 + 4i) = 3^2 + 4^2 = 9 + 16 = 25$.',
      },
      {
        id: 'mq-2-2-3',
        conceptTag: 'قضیه دو مواور',
        prerequisiteHint: 'فرمول دو مواور را ببینید.',
        prompt: 'مقدار $\\left(\\cos\\frac{\\pi}{6} + i\\sin\\frac{\\pi}{6}\\right)^6$ کدام است؟',
        options: ['$1$', '$-1$', '$i$'],
        correctIndex: 1,
        explanation: 'زاویه در $6$ ضرب می‌شود: $6\\cdot\\frac{\\pi}{6} = \\pi$ و $\\cos\\pi + i\\sin\\pi = -1$.',
      },
    ],
    acquiredSkills: ['درک هندسی ضرب مختلط به عنوان دوران', 'اثبات قضیه دو مواور با استقرا'],
  },
  {
    id: 'lesson-3-1',
    stageId: 'stage-3',
    order: 1,
    titleFa: 'درس ۳.۱: حد و پیوستگی — از شهود حرکت تا تعریف دقیق اپسیلون-دلتا',
    titleEn: "Limits and Continuity (Thomas' Calculus)",
    durationMinutes: 45,
    tier: 'ضروری (Core)',
    recommendedLab: 'calculus',
    conceptualFoundation: {
      intuition:
        'حد یعنی بررسی رفتار تابع «در همسایگی بسیار نزدیک به $c$»، حتی اگر خود نقطه $c$ سوراخ یا تعریف‌نشده باشد! تعریف اپسیلون-دلتا مانند یک بازی چالشی است: اگر رقیب شما بخواهد خروجی $f(x)$ به فاصله $\\varepsilon$ از $L$ نزدیک باشد، شما باید بتوانید پنجره ورودی $\\delta$ را دور $c$ آنقدر کوچک بگیرید که تمام $x$های داخل پنجره به هدف بخورند.',
      misconceptions: [
        'تصور اینکه حد در $c$ همیشه برابر مقدار $f(c)$ است (اگر تابع ناپیوسته یا در $c$ تعریف‌نشده باشد، حد می‌تواند وجود داشته باشد و با $f(c)$ فرق کند!).',
        'فراموش کردن شرط $0 < |x - c| < \\delta$ (یعنی خود نقطه $x = c$ را عمداً از بررسی حد کنار می‌گذاریم).',
      ],
    },
    prerequisites: {
      requiredConcepts: ['همسایگی با قدرمطلق $|x - c| < \\delta$ (درس ۱.۴)', 'توابع و دامنه (درس ۱.۵)'],
      readinessCheck: 'آیا می‌دانید نامعادله $0 < |x - 2| < 0.1$ شامل چه نقاطی است؟ (همه نقاط بین $1.9$ تا $2.1$ به جز خود $2$).',
    },
    formalDefinition: {
      statement:
        'می‌نویسیم $\\lim_{x\\to c} f(x) = L$ اگر و تنها اگر برای هر تلرانس خروجی $\\varepsilon > 0$، وجود داشته باشد $\\delta > 0$ به‌طوری‌که برای هر $x$ در دامنه: اگر $0 < |x - c| < \\delta$ باشد، آنگاه $|f(x) - L| < \\varepsilon$.',
      notationTable: [
        { symbol: '$\\forall \\varepsilon > 0,\\; \\exists \\delta > 0$', meaning: 'ابتدا $\\varepsilon$ دلخواه داده می‌شود، سپس $\\delta$ متناسب با آن انتخاب می‌گردد' },
        { symbol: '$0 < |x - c| < \\delta$', meaning: '$x$ در همسایگی محذوفِ (بدون مرکز) به شعاع $\\delta$ از $c$ است' },
        { symbol: '$\\lim_{x\\to c} f(x) = f(c)$', meaning: 'شرط پیوستگی تابع $f$ در نقطه $c$' },
      ],
    },
    mathematicalDerivation: {
      title: 'نحوه یافتن $\\delta$ بر حسب $\\varepsilon$ برای یک تابع خطی $f(x) = mx + b \\; (m \\neq 0)$',
      steps: [
        '۱. می‌خواهیم $|f(x) - L| < \\varepsilon$ شود، جایی که $L = mc + b$.',
        '۲. عبارت $|f(x) - L|$ را ساده می‌کنیم: $|(mx + b) - (mc + b)| = |m(x - c)| = |m| \\cdot |x - c|$.',
        '۳. می‌خواهیم $|m| \\cdot |x - c| < \\varepsilon$ باشد؛ یعنی کافی است $|x - c| < \\frac{\\varepsilon}{|m|}$.',
        '۴. بنابراین انتخاب دقیق $\\delta = \\frac{\\varepsilon}{|m|}$ تضمین می‌کند که هدف همیشه برآورده شود!',
      ],
    },
    proof: {
      theoremTitle: 'اثبات دقیق حد تابع خطی: $\\lim_{x\\to 3} (2x - 1) = 5$',
      theoremStatement: '$\\forall \\varepsilon > 0,\\; \\exists \\delta > 0 : (0 < |x - 3| < \\delta) \\implies |(2x - 1) - 5| < \\varepsilon$.',
      method: 'اثبات مستقیم اپسیلون-دلتا',
      proofSteps: [
        '۱. فرض کنید $\\varepsilon > 0$ به صورت دلخواه داده شده است.',
        '۲. قرار می‌دهیم $\\delta = \\frac{\\varepsilon}{2}$ (چون $\\varepsilon > 0$، پس $\\delta > 0$).',
        '۳. اکنون فرض کنیم $x$ طوری باشد که $0 < |x - 3| < \\delta$.',
        '۴. فاصله خروجی تا $5$ را محاسبه می‌کنیم: $|(2x - 1) - 5| = |2x - 6| = 2 \\cdot |x - 3|$.',
        '۵. از آنجا که $|x - 3| < \\delta = \\frac{\\varepsilon}{2}$ است، داریم: $2 \\cdot |x - 3| < 2 \\cdot \\frac{\\varepsilon}{2} = \\varepsilon$. ∎',
      ],
    },
    workedExamples: [
      {
        level: 'ساده',
        problem: 'حد $\\lim_{x\\to 2} \\frac{x^2 - 4}{x - 2}$ را بیابید.',
        solutionSteps: [
          'در $x = 2$ صورت و مخرج هر دو صفرند ($\\frac{0}{0}$).',
          'برای $x \\neq 2$ (که در حد شرط $0 < |x - 2|$ برقرار است) می‌توانیم تجزیه و ساده کنیم:',
          '$\\frac{(x - 2)(x + 2)}{x - 2} = x + 2$.',
          'پس حد برابر $2 + 2 = 4$ است حتی با اینکه خود تابع در $x = 2$ تعریف نشده است.',
        ],
        finalAnswer: '$4$',
      },
      {
        level: 'چالشی دانشگاهی',
        problem: 'تفاوت پیوستگی و قضیه مقدار میانی (IVT) را در حل معادله $x^3 + x - 1 = 0$ توضیح دهید.',
        solutionSteps: [
          'تابع $f(x) = x^3 + x - 1$ یک چندجمله‌ای و لذا روی $[0, 1]$ پیوسته است.',
          '$f(0) = -1 < 0$ و $f(1) = +1 > 0$.',
          'طبق قضیه مقدار میانی (Intermediate Value Theorem)، چون $0$ بین $f(0)$ و $f(1)$ است، حتماً حداقل یک $c \\in (0, 1)$ وجود دارد که $f(c) = 0$.',
        ],
        finalAnswer: 'وجود ریشه در $(0, 1)$ تضمین شد',
      },
    ],
    problemSolving: {
      strategies: ['در اثبات $\\varepsilon$-$\\delta$ همیشه کار را از انتها (ساده‌سازی $|f(x) - L|$) شروع کنید تا $\\delta$ را کشف کنید، سپس اثبات را از ابتدا بنویسید'],
      challengeProblem: 'چرا تابع $f(x) = \\sin\\left(\\frac{1}{x}\\right)$ در همسایگی $x = 0$ حد ندارد؟',
      challengeApproach: 'هر چقدر $\\delta$ را کوچک بگیرید، درون $(0, \\delta)$ بی‌نهایت نوسان بین $-1$ و $+1$ رخ می‌دهد؛ پس نمی‌توان مقدار $L$ واحدی یافت که همه خروجی‌ها به آن نزدیک شوند.',
    },
    connections: [
      { targetBranch: 'آنالیز ریاضی (Real Analysis)', explanation: 'تعریف $\\varepsilon$-$\\delta$ شالوده کامل کتاب‌های Abbott و Rudin است و بعدها به گوی‌های باز در فضاهای متریک تعمیم می‌یابد.' },
    ],
    exercises: [
      {
        id: 'ex-3-1-1',
        category: 'اثباتی (Proof)',
        prompt: 'با تعریف اپسیلون-دلتا ثابت کنید $\\lim_{x\\to 4} (3x + 2) = 14$.',
        hint: '$|(3x + 2) - 14| = 3|x - 4|$.',
        solution: 'به ازای هر $\\varepsilon > 0$ قرار دهید $\\delta = \\frac{\\varepsilon}{3}$. آنگاه اگر $0 < |x - 4| < \\delta$ باشد، داریم $|(3x + 2) - 14| = 3|x - 4| < 3\\cdot\\frac{\\varepsilon}{3} = \\varepsilon$. ∎',
      },
    ],
    retrievalPractice: {
      prompts: ['سه شرط پیوستگی تابع $f$ در نقطه $c$ را نام ببرید.'],
      srsPrompt: 'سه شرط لازم و کافی برای پیوسته بودن $f$ در نقطه $c$ چیست؟',
      srsAnswer: '۱) $f(c)$ تعریف شده باشد؛ ۲) $\\lim_{x\\to c} f(x)$ وجود داشته باشد؛ ۳) $\\lim_{x\\to c} f(x) = f(c)$.',
    },
    masteryQuiz: [
      {
        id: 'mq-3-1-1',
        conceptTag: 'تعریف اپسیلون-دلتا',
        prerequisiteHint: 'ترتیب سورهای $\\forall\\varepsilon\\, \\exists\\delta$ را ببینید.',
        prompt: 'در تعریف حد، شرط $0 < |x - c| < \\delta$ چرا دارای «$0 <$» است؟',
        options: ['برای جلوگیری از منفی شدن $\\delta$', 'زیرا مقدار یا تعریف‌شدن تابع در خود نقطه $c$ هیچ نقشی در مقدار حد ندارد', 'برای آنکه $x$ همیشه مثبت باشد'],
        correctIndex: 1,
        explanation: 'حد فقط به رفتار تابع در نقاط اطراف $c$ (نه خود $c$) وابسته است.',
      },
      {
        id: 'mq-3-1-2',
        conceptTag: 'انتخاب دلتا',
        prerequisiteHint: 'فرمول $\\delta = \\frac{\\varepsilon}{|m|}$ را ببینید.',
        prompt: 'برای اثبات $\\lim_{x\\to 1} (5x - 2) = 3$، کدام انتخاب $\\delta$ به ازای $\\varepsilon > 0$ اثبات را تکمیل می‌کند؟',
        options: ['$\\delta = 5\\varepsilon$', '$\\delta = \\frac{\\varepsilon}{5}$', '$\\delta = \\varepsilon + 5$'],
        correctIndex: 1,
        explanation: '$|(5x - 2) - 3| = 5|x - 1| < 5\\left(\\frac{\\varepsilon}{5}\\right) = \\varepsilon$.',
      },
      {
        id: 'mq-3-1-3',
        conceptTag: 'قضیه مقدار میانی',
        prerequisiteHint: 'مثال IVT را مرور کنید.',
        prompt: 'اگر تابع $f$ روی $[a, b]$ پیوسته نباشد، آیا قضیه مقدار میانی همیشه برقرار است؟',
        options: ['بله، پیوستگی لازم نیست', 'خیر، تابع ممکن است بدون عبور از مقدار میانی از روی آن پرش (Jump) کند', 'فقط برای توابع خطی'],
        correctIndex: 1,
        explanation: 'پیوستگی شرط حیاتی IVT است؛ یک پرش ناپیوسته می‌تواند از روی $y = 0$ بپرد.',
      },
    ],
    acquiredSkills: ['درک شهودی و رسمی تعریف $\\varepsilon$-$\\delta$', 'اجرای اثبات مستقیم حد توابع خطی', 'کاربرد قضیه مقدار میانی'],
  },
  {
    id: 'lesson-3-2',
    stageId: 'stage-3',
    order: 2,
    titleFa: 'درس ۳.۲: مشتق، نرخ تغییر لحظه‌ای و استخراج قواعد مشتق‌گیری',
    titleEn: 'Derivatives & Differentiation Rules',
    durationMinutes: 45,
    tier: 'ضروری (Core)',
    recommendedLab: 'calculus',
    conceptualFoundation: {
      intuition:
        'سرعت متوسط بین دو لحظه $t$ و $t+h$ برابر مسافت طی‌شده تقسیم بر $h$ است. اگر بازه زمانی $h$ را به صفر میل دهیم، خط قاطع (Secant) روی خط مماس (Tangent) منطبق می‌شود و نرخ تغییر «لحظه‌ای» به دست می‌آید. مشتق یعنی بهترین تقریب خطیِ موضعی تابع در اطراف یک نقطه.',
      misconceptions: [
        'تصور اینکه هر تابع پیوسته‌ای حتماً مشتق‌پذیر است (تابع $|x|$ در صفر پیوسته است ولی به دلیل گوشه تیز مشتق‌پذیر نیست!).',
        "اشتباه گرفتن مشتق حاصل‌ضرب $(fg)'$ با $f'\\cdot g'$.",
      ],
    },
    prerequisites: {
      requiredConcepts: ['تعریف حد (درس ۳.۱)', 'قضیه دوجمله‌ای برای بسط $(x+h)^n$ (درس ۲.۱)'],
      readinessCheck: 'آیا شیب خط گذرنده از دو نقطه $(x, f(x))$ و $(x+h, f(x+h))$ را می‌توانید بنویسید؟',
    },
    formalDefinition: {
      statement:
        'مشتق تابع $f$ در نقطه $x$ به صورت حد زیر (در صورت وجود) تعریف می‌شود:',
      notationTable: [
        { symbol: "$f'(x) = \\lim_{h\\to 0} \\frac{f(x + h) - f(x)}{h}$", meaning: 'تعریف رسمی مشتق (شیب خط مماس)' },
        { symbol: "$(f\\cdot g)' = f'g + fg'$", meaning: 'قاعده ضرب (Product Rule)' },
        { symbol: "$(f \\circ g)'(x) = f'(g(x)) \\cdot g'(x)$", meaning: 'قاعده زنجیره‌ای (Chain Rule)' },
      ],
    },
    mathematicalDerivation: {
      title: 'استخراج قاعده توان $\\frac{d}{dx}(x^n) = n\\,x^{n-1}$ و قاعده ضرب از تعریف حد',
      steps: [
        '۱. برای $f(x) = x^n$ (با $n \\in \\mathbb{N}$)، داریم: $\\frac{(x+h)^n - x^n}{h}$.',
        '۲. با قضیه دوجمله‌ای: $(x+h)^n = x^n + n\\,x^{n-1}h + \\binom{n}{2}x^{n-2}h^2 + \\dots + h^n$.',
        '۳. پس از کم کردن $x^n$ و تقسیم بر $h$ داریم: $n\\,x^{n-1} + h\\cdot[\\text{عبارات باقی‌مانده}]$.',
        '۴. با میل دادن $h \\to 0$ تمام جملات دارای $h$ صفر شده و می‌ماند: $\\frac{d}{dx}(x^n) = n\\,x^{n-1}$.',
        '۵. برای قاعده ضرب، در صورت کسر $[f(x+h)g(x+h) - f(x)g(x)]$ عبارت $f(x+h)g(x)$ را کم و زیاد می‌کنیم تا به $f(x+h)\\frac{g(x+h)-g(x)}{h} + g(x)\\frac{f(x+h)-f(x)}{h}$ برسیم.',
      ],
    },
    proof: {
      theoremTitle: 'قضیه: مشتق‌پذیری پیوستگی را نتیجه می‌دهد (اما عکس آن برقرار نیست)',
      theoremStatement: 'اگر $f$ در نقطه $c$ مشتق‌پذیر باشد، آنگاه $f$ در $c$ پیوسته است.',
      method: 'اثبات مستقیم با تبدیل $\\lim_{x\\to c} [f(x) - f(c)]$',
      proofSteps: [
        '۱. می‌خواهیم نشان دهیم $\\lim_{x\\to c} f(x) = f(c)$، که معادل $\\lim_{x\\to c} [f(x) - f(c)] = 0$ است.',
        '۲. برای $x \\neq c$ می‌نویسیم: $f(x) - f(c) = \\frac{f(x) - f(c)}{x - c} \\cdot (x - c)$.',
        "۳. از دو طرف حد $x \\to c$ می‌گیریم. کسر اول به $f'(c)$ (که فرض شده موجود و متناهی است) میل می‌کند و $(x - c)$ به $0$ میل می‌کند.",
        "۴. پس $\\lim_{x\\to c} [f(x) - f(c)] = f'(c) \\cdot 0 = 0$. یعنی $f$ در $c$ پیوسته است! ∎",
      ],
    },
    workedExamples: [
      {
        level: 'ساده',
        problem: 'مشتق $f(x) = \\sqrt{x}$ را با تعریف حد به دست آورید ($x > 0$).',
        solutionSteps: [
          '$\\frac{\\sqrt{x+h} - \\sqrt{x}}{h}$ را در مزدوج $(\\sqrt{x+h} + \\sqrt{x})$ ضرب می‌کنیم.',
          'صورت می‌شود $(x+h) - x = h$، که با $h$ مخرج ساده می‌شود.',
          'می‌ماند $\\frac{1}{\\sqrt{x+h} + \\sqrt{x}}$ که در $h \\to 0$ برابر $\\frac{1}{2\\sqrt{x}}$ است.',
        ],
        finalAnswer: '$\\frac{1}{2\\sqrt{x}}$',
      },
      {
        level: 'متوسط',
        problem: 'با قاعده زنجیره‌ای مشتق $h(x) = \\sin(x^2 + 1)$ را بیابید.',
        solutionSteps: [
          'تابع بیرونی $f(u) = \\sin(u)$ و تابع درونی $u = g(x) = x^2 + 1$.',
          "$h'(x) = f'(g(x)) \\cdot g'(x) = \\cos(x^2 + 1) \\cdot (2x)$.",
        ],
        finalAnswer: '$2x \\cdot \\cos(x^2 + 1)$',
      },
    ],
    problemSolving: {
      strategies: ['در قاعده زنجیره‌ای از لایه بیرونی به لایه درونی مشتق بگیرید', 'در آزمایشگاه ریاضی حاشیه $h$ را کوچک کرده و مماس را ببینید'],
      challengeProblem: 'چرا تابع $f(x) = |x|$ در $x = 0$ مشتق ندارد؟',
      challengeApproach: 'حد راست $\\frac{0+h}{h} = +1$ است ولی حد چپ $\\frac{|0+h|}{h} = \\frac{-h}{h} = -1$ است؛ چون حد چپ و راست برابر نیستند، مشتق وجود ندارد.',
    },
    connections: [
      { targetBranch: 'بهینه‌سازی و یادگیری ماشین', explanation: 'گرادیان (تعمیم مشتق در چند متغیر) جهت بیشترین افزایش تابع را نشان می‌دهد و در کاهش خطا به کار می‌رود.' },
    ],
    exercises: [
      {
        id: 'ex-3-2-1',
        category: 'مفهومی (Conceptual)',
        prompt: 'معادله خط مماس بر منحنی $y = x^2$ در نقطه $(2, 4)$ را بیابید.',
        hint: "ابتدا شیب مماس را با $f'(2)$ حساب کنید.",
        solution: "$f'(x) = 2x$ پس شیب در $x=2$ برابر $m = 4$ است. معادله خط: $y - 4 = 4(x - 2) \\implies y = 4x - 4$.",
      },
    ],
    retrievalPractice: {
      prompts: ['قضیه رابطه بین مشتق‌پذیری و پیوستگی را اثبات و یک مثال نقض برای عکس آن بیان کنید.'],
      srsPrompt: 'قضیه فرما برای نقاط اکسترمم موضعی چه می‌گوید؟',
      srsAnswer: "اگر $f$ در نقطه داخلی $c$ دارای ماکزیمم یا مینیمم موضعی باشد و $f'(c)$ موجود باشد، آنگاه حتماً $f'(c) = 0$ است.",
    },
    masteryQuiz: [
      {
        id: 'mq-3-2-1',
        conceptTag: 'پیوستگی در برابر مشتق‌پذیری',
        prerequisiteHint: 'قضیه و مثال نقض $|x|$ را مرور کنید.',
        prompt: 'کدام جمله همیشه درست است؟',
        options: ['هر تابع پیوسته‌ای مشتق‌پذیر است', 'هر تابع مشتق‌پذیری در آن نقطه حتماً پیوسته است', 'تابع $|x|$ در $0$ مشتق‌پذیر ولی ناپیوسته است'],
        correctIndex: 1,
        explanation: 'مشتق‌پذیری شرط قوی‌تری نسبت به پیوستگی است.',
      },
      {
        id: 'mq-3-2-2',
        conceptTag: 'قاعده ضرب',
        prerequisiteHint: "فرمول $(fg)'$ را ببینید.",
        prompt: 'مشتق تابع $y = x \\cdot e^x$ برابر کدام است؟',
        options: ['$e^x$', '$(x + 1) \\cdot e^x$', '$x \\cdot e^x$'],
        correctIndex: 1,
        explanation: "$(x)'\\cdot e^x + x\\cdot(e^x)' = 1\\cdot e^x + x\\cdot e^x = (x + 1)e^x$.",
      },
      {
        id: 'mq-3-2-3',
        conceptTag: 'قاعده زنجیره‌ای',
        prerequisiteHint: 'مثال مشتق ترکیب توابع را ببینید.',
        prompt: "اگر $y = (3x + 1)^4$ باشد، $y'$ برابر کدام است؟",
        options: ['$4(3x + 1)^3$', '$12(3x + 1)^3$', '$3(3x + 1)^3$'],
        correctIndex: 1,
        explanation: '$4(3x + 1)^3 \\cdot \\frac{d}{dx}(3x + 1) = 4 \\cdot 3 \\cdot (3x + 1)^3 = 12(3x + 1)^3$.',
      },
    ],
    acquiredSkills: ['استخراج قواعد مشتق‌گیری از تعریف حد', 'اثبات پیوستگی توابع مشتق‌پذیر', 'کاربرد قاعده ضرب و زنجیره'],
  },
  {
    id: 'lesson-3-3',
    stageId: 'stage-3',
    order: 3,
    titleFa: 'درس ۳.۳: انتگرال ریمان و قضیه اساسی حساب دیفرانسیل و انتگرال',
    titleEn: 'Riemann Integrals & Fundamental Theorem of Calculus',
    durationMinutes: 45,
    tier: 'ضروری (Core)',
    recommendedLab: 'calculus',
    conceptualFoundation: {
      intuition:
        'مشتق یعنی بریدن حرکت به قطعات لحظه‌ای (نرخ تغییر)؛ انتگرال یعنی چسباندن بی‌نهایت قطعه کوچک به هم برای یافتن مقدار کل انباشته‌شده (مساحت زیر منحنی). شگفت‌انگیزترین کشف تاریخ ریاضی (نیوتن و لایبنیتس) این بود که این دو مفهوم کاملاً معکوس یکدیگرند!',
      misconceptions: [
        'تصور اینکه انتگرال معین همیشه مساحت مثبت است (بخش‌های زیر محور $x$ به عنوان مساحت علامت‌دار منفی جمع می‌شوند).',
      ],
    },
    prerequisites: {
      requiredConcepts: ['حد و پیوستگی (درس ۳.۱)', 'مشتق و قضیه مقدار میانگین (درس ۳.۲)'],
      readinessCheck: 'آیا می‌دانید مساحت یک مستطیل باریک به عرض $\\Delta x$ و ارتفاع $f(x_i)$ برابر $f(x_i)\\cdot\\Delta x$ است؟',
    },
    formalDefinition: {
      statement:
        'انتگرال معین $\\int_a^b f(x)\\,dx$ حد مجموع‌های ریمان $\\sum_{i=1}^n f(x_i^*)\\Delta x$ هنگام میل کردن بزرگ‌ترین عرض زیربازه به صفر است. قضیه اساسی حسابان (FTC) دو بخش دارد:',
      notationTable: [
        { symbol: '$\\text{FTC I: } \\frac{d}{dx}\\left[\\int_a^x f(t)\\,dt\\right] = f(x)$', meaning: 'مشتقِ تابع مساحت، خودِ تابع پیوسته $f$ است' },
        { symbol: "$\\text{FTC II: } \\int_a^b f(x)\\,dx = F(b) - F(a)$", meaning: "ارزیابی انتگرال با پاد-مشتق (جایی که $F' = f$)" },
      ],
    },
    mathematicalDerivation: {
      title: 'شهود استخراج قضیه اساسی بخش اول: چرا نرخ رشد مساحت $A(x)$ برابر ارتفاع $f(x)$ است؟',
      steps: [
        '۱. فرض کنیم $A(x) = \\int_a^x f(t)\\,dt$ مساحت از $a$ تا $x$ باشد.',
        '۲. اگر $x$ به اندازه کوچک $h$ تغییر کند، مساحت اضافه‌شده $A(x+h) - A(x)$ تقریباً یک مستطیل باریک به عرض $h$ و ارتفاع $f(x)$ است.',
        '۳. پس $\\frac{A(x+h) - A(x)}{h} \\approx f(x)$.',
        "۴. در حد $h \\to 0$، این نسبت دقیقاً برابر $A'(x) = f(x)$ می‌شود.",
      ],
    },
    proof: {
      theoremTitle: 'اثبات قضیه اساسی حسابان — بخش دوم (FTC II)',
      theoremStatement: "اگر $f$ روی $[a, b]$ پیوسته و $F$ پاد-مشتق دلخواه $f$ باشد ($F' = f$)، آنگاه $\\int_a^b f(x)\\,dx = F(b) - F(a)$.",
      method: 'استفاده از FTC I و نتیجه قضیه مقدار میانگین (ثابت بودن اختلاف دو پاد-مشتق)',
      proofSteps: [
        "۱. تعریف کنیم $G(x) = \\int_a^x f(t)\\,dt$. طبق بخش اول قضیه اساسی، داریم $G'(x) = f(x)$.",
        "۲. از آنجا که $F'(x) = f(x)$ است، داریم $[F(x) - G(x)]' = f(x) - f(x) = 0$ روی $[a, b]$.",
        '۳. طبق نتیجه قضیه مقدار میانگین، دو تابعی که مشتق یکسان دارند فقط در یک عدد ثابت $C$ اختلاف دارند: $F(x) - G(x) = C$ یا $G(x) = F(x) - C$.',
        '۴. قرار می‌دهیم $x = a$: داریم $G(a) = \\int_a^a f(t)\\,dt = 0$، پس $0 = F(a) - C \\implies C = F(a)$.',
        '۵. حال قرار می‌دهیم $x = b$: $\\int_a^b f(t)\\,dt = G(b) = F(b) - C = F(b) - F(a)$. ∎',
      ],
    },
    workedExamples: [
      {
        level: 'ساده',
        problem: 'انتگرال معین $\\int_0^2 3x^2\\,dx$ را محاسبه کنید.',
        solutionSteps: [
          "پاد-مشتق $3x^2$ برابر $F(x) = x^3$ است (زیرا $(x^3)' = 3x^2$).",
          '$F(2) - F(0) = 2^3 - 0^3 = 8$.',
        ],
        finalAnswer: '$8$',
      },
      {
        level: 'متوسط',
        problem: 'مشتق تابع $g(x) = \\int_1^{x^2} \\cos(t)\\,dt$ را بیابید.',
        solutionSteps: [
          'با ترکیب FTC I و قاعده زنجیره‌ای:',
          "$g'(x) = \\cos(x^2) \\cdot \\frac{d}{dx}(x^2) = 2x \\cdot \\cos(x^2)$.",
        ],
        finalAnswer: '$2x \\cdot \\cos(x^2)$',
      },
    ],
    problemSolving: {
      strategies: ['مجموع ریمان را در آزمایشگاه با افزایش $n$ از $4$ به $40$ مشاهده کنید تا همگرایی را لمس کنید'],
      challengeProblem: 'آیا انتگرال $\\int_{-1}^{1} x^3\\,dx$ برابر مساحت هندسی زیر منحنی است؟',
      challengeApproach: 'خیر؛ چون $x^3$ یک تابع فرد است، مقدار منفی سمت چپ ($-1$ تا $0$) دقیقاً مقدار مثبت سمت راست ($0$ تا $1$) را خنثی می‌کند و انتگرال معین صفر است، در حالی که مساحت کل هندسی $2 \\times \\int_0^1 x^3\\,dx = \\frac{1}{2}$ است.',
    },
    connections: [
      { targetBranch: 'حساب برداری (Stokes & Divergence)', explanation: 'قضایای گرین، استوکس و دیورژانس همه نسخه‌های چندبعدی قضیه اساسی حسابان هستند: انتگرال تغییرات درونی روی یک حجم برابر مقدار تابع روی مرز آن حجم است.' },
    ],
    exercises: [
      {
        id: 'ex-3-3-1',
        category: 'محاسباتی (Computational)',
        prompt: 'انتگرال $\\int_0^\\pi \\sin(x)\\,dx$ را محاسبه کنید.',
        hint: 'پاد-مشتق $\\sin(x)$ برابر $-\\cos(x)$ است.',
        solution: '$[-\\cos(x)]_0^\\pi = -\\cos(\\pi) - (-\\cos(0)) = -(-1) + 1 = 2$.',
      },
    ],
    retrievalPractice: {
      prompts: ['چرا در اثبات FTC II وجود ثابت $C$ بین $F$ و $G$ ضروری بود؟'],
      srsPrompt: 'مقدار $\\frac{d}{dx} \\int_0^x e^{t^2}\\,dt$ برابر چیست (حتی با وجود اینکه $e^{t^2}$ پاد-مشتق مقدماتی ندارد)؟',
      srsAnswer: 'طبق قضیه اساسی حسابان بخش اول، دقیقاً برابر $e^{x^2}$ است.',
    },
    masteryQuiz: [
      {
        id: 'mq-3-3-1',
        conceptTag: 'قضیه اساسی بخش اول',
        prerequisiteHint: 'مثال قاعده زنجیره‌ای با انتگرال را ببینید.',
        prompt: 'مشتق تابع $F(x) = \\int_2^x \\sqrt{t^3 + 1}\\,dt$ برابر با کدام عبارت است؟',
        options: ['$\\sqrt{x^3 + 1}$', '$\\sqrt{x^3 + 1} - \\sqrt{9}$', '$\\frac{3x^2}{2\\sqrt{x^3 + 1}}$'],
        correctIndex: 0,
        explanation: 'طبق FTC I مشتق انتگرال از ثابت تا $x$ مستقیماً انتگرال‌ده را در نقطه $x$ برمی‌گرداند.',
      },
      {
        id: 'mq-3-3-2',
        conceptTag: 'قضیه اساسی بخش دوم',
        prerequisiteHint: 'فرمول $F(b) - F(a)$ را ببینید.',
        prompt: 'مقدار انتگرال $\\int_1^e \\frac{1}{x}\\,dx$ کدام است؟',
        options: ['$e - 1$', '$1$', '$0$'],
        correctIndex: 1,
        explanation: 'پاد-مشتق $\\frac{1}{x}$ برای $x > 0$ برابر $\\ln(x)$ است: $\\ln(e) - \\ln(1) = 1 - 0 = 1$.',
      },
      {
        id: 'mq-3-3-3',
        conceptTag: 'انتگرال توابع فرد',
        prerequisiteHint: 'بخش چالش انتگرال علامت‌دار را مرور کنید.',
        prompt: 'مقدار $\\int_{-3}^{3} (x^5 + \\sin x)\\,dx$ برابر چند است؟',
        options: ['$18$', '$0$', '$6$'],
        correctIndex: 1,
        explanation: 'هر دو جمله فرد هستند و روی بازه متقارن $[-3, 3]$ بخش منفی و مثبت یکدیگر را خنثی می‌کنند.',
      },
    ],
    acquiredSkills: ['درک مجموع ریمان', 'اثبات قضیه اساسی حسابان', 'تمایز مساحت علامت‌دار و هندسی'],
  },
  {
    id: 'lesson-4-1',
    stageId: 'stage-4',
    order: 1,
    titleFa: 'درس ۴.۱: بردارها، فضاهای برداری، زیرفضاها و قضیه رتبه-پوچی',
    titleEn: 'Vector Spaces, Subspaces & Rank-Nullity (Strang)',
    durationMinutes: 45,
    tier: 'ضروری (Core)',
    recommendedLab: 'linear',
    conceptualFoundation: {
      intuition:
        'در نگاه گیلبرت استرنگ، ضرب ماتریس در بردار $A\\mathbf{x}$ دو خوانش دارد: خوانش سطری (تقاطع صفحات)، و خوانش عمیق‌ترِ ستونی ($A\\mathbf{x}$ ترکیب خطی ستون‌های ماتریس $A$ است!). تمام جبر خطی مطالعه «ترکیب‌های خطی» و فضاهایی است که تحت جمع و ضرب عددی بسته می‌مانند.',
      misconceptions: [
        'تصور اینکه هر خط یا صفحه در $\\mathbb{R}^3$ یک زیرفضای برداری است (فقط خط‌ها و صفحاتی که از مبدأ $(0,0,0)$ می‌گذرند زیرفضا هستند!).',
      ],
    },
    prerequisites: {
      requiredConcepts: ['دستگاه معادلات خطی و مختصات (درس ۱.۴ و ۱.۶)'],
      readinessCheck: 'اگر دو بردار $\\mathbf{v}$ و $\\mathbf{w}$ در یک صفحه باشند، ترکیب خطی $c\\mathbf{v} + d\\mathbf{w}$ کجا قرار می‌گیرد؟',
    },
    formalDefinition: {
      statement:
        'یک زیرمجموعه غیرتهی $W$ از فضای برداری $V$ یک زیرفضا (Subspace) نامیده می‌شود اگر تحت ترکیب خطی بسته باشد: $\\forall \\mathbf{u}, \\mathbf{v} \\in W$ و $\\forall c, d \\in \\mathbb{R} \\implies c\\mathbf{u} + d\\mathbf{v} \\in W$. برای ماتریس $A_{m\\times n}$، قضیه اساسی جبر خطی ابعاد چهار زیرفضا را به هم پیوند می‌دهد:',
      notationTable: [
        { symbol: '$C(A) \\subseteq \\mathbb{R}^m$', meaning: 'فضای ستونی (Column Space): تمام خروجی‌های ممکن $A\\mathbf{x}$ با بُعد $r$ (رتبه)' },
        { symbol: '$N(A) \\subseteq \\mathbb{R}^n$', meaning: 'فضای پوچ (Nullspace): جواب‌های $A\\mathbf{x} = \\mathbf{0}$ با بُعد $n - r$' },
        { symbol: '$\\operatorname{rank}(A) + \\operatorname{nullity}(A) = n$', meaning: 'قضیه رتبه-پوچی (Rank-Nullity Theorem)' },
      ],
    },
    mathematicalDerivation: {
      title: 'چرا $\\mathbf{b} \\in C(A)$ شرط لازم و کافی برای سازگاری دستگاه $A\\mathbf{x} = \\mathbf{b}$ است؟',
      steps: [
        '۱. ستون‌های ماتریس $A$ را $\\mathbf{a}_1, \\mathbf{a}_2, \\dots, \\mathbf{a}_n$ و مولفه‌های بردار $\\mathbf{x}$ را $x_1, \\dots, x_n$ بنامید.',
        '۲. حاصل‌ضرب $A\\mathbf{x}$ دقیقاً برابر است با $x_1\\mathbf{a}_1 + x_2\\mathbf{a}_2 + \\dots + x_n\\mathbf{a}_n$.',
        '۳. بنابراین دستگاه $A\\mathbf{x} = \\mathbf{b}$ جواب دارد اگر و تنها اگر $\\mathbf{b}$ بتواند به صورت ترکیب خطی ستون‌های $A$ نوشته شود؛ یعنی دقیقاً وقتی $\\mathbf{b}$ در فضای ستونی $C(A)$ باشد.',
      ],
    },
    proof: {
      theoremTitle: 'قضیه: فضای پوچ $N(A)$ همواره یک زیرفضای برداری است',
      theoremStatement: 'برای هر ماتریس $A_{m\\times n}$، مجموعه $N(A) = \\{\\mathbf{x} \\in \\mathbb{R}^n \\mid A\\mathbf{x} = \\mathbf{0}\\}$ یک زیرفضای $\\mathbb{R}^n$ است.',
      method: 'بررسی بسته‌بودن تحت جمع و ضرب اسکالر (اصول زیرفضا)',
      proofSteps: [
        '۱. غیرتهی بودن: $A\\mathbf{0} = \\mathbf{0}$، پس بردار صفر $\\mathbf{0} \\in N(A)$.',
        '۲. بسته‌بودن تحت جمع: فرض کنیم $\\mathbf{u}, \\mathbf{v} \\in N(A)$؛ یعنی $A\\mathbf{u} = \\mathbf{0}$ و $A\\mathbf{v} = \\mathbf{0}$. آنگاه طبق خطی بودن ضرب ماتریس: $A(\\mathbf{u} + \\mathbf{v}) = A\\mathbf{u} + A\\mathbf{v} = \\mathbf{0} + \\mathbf{0} = \\mathbf{0}$. پس $\\mathbf{u} + \\mathbf{v} \\in N(A)$.',
        '۳. بسته‌بودن تحت ضرب عددی: برای هر اسکالر $c \\in \\mathbb{R}$ داریم $A(c\\mathbf{u}) = c(A\\mathbf{u}) = c\\cdot\\mathbf{0} = \\mathbf{0}$. پس $c\\mathbf{u} \\in N(A)$. ∎',
      ],
    },
    workedExamples: [
      {
        level: 'ساده',
        problem: 'آیا مجموعه $\\{(x, y) \\in \\mathbb{R}^2 \\mid x + 2y = 3\\}$ یک زیرفضای $\\mathbb{R}^2$ است؟',
        solutionSteps: [
          'نقطه مبدأ $(0, 0)$ را امتحان می‌کنیم: $0 + 2(0) = 0 \\neq 3$.',
          'چون بردار صفر در این مجموعه نیست، این خط نمی‌تواند زیرفضای برداری باشد.',
        ],
        finalAnswer: 'خیر (از مبدأ نمی‌گذرد)',
      },
      {
        level: 'متوسط',
        problem: 'ماتریس $A$ از مرتبه $3 \\times 5$ دارای رتبه ($\\operatorname{rank}$) برابر $2$ است. بُعد فضای پوچ ($\\operatorname{nullity}$) آن چند است؟',
        solutionSteps: [
          'تعداد ستون‌ها $n = 5$ و $r = 2$.',
          'طبق قضیه رتبه-پوچی: $\\dim N(A) = n - r = 5 - 2 = 3$.',
        ],
        finalAnswer: '$3$ (یعنی دستگاه $A\\mathbf{x} = \\mathbf{0}$ دارای $3$ متغیر آزاد است)',
      },
    ],
    problemSolving: {
      strategies: ['تبدیل سوال‌های هندسی خط/صفحه به ساختار $A\\mathbf{x} = \\mathbf{0}$', 'استفاده از آزمایشگاه جبر خطی برای دیدن کشش فضای ستونی'],
      challengeProblem: 'اگر دستگاه $A\\mathbf{x} = \\mathbf{b}$ دارای یک جواب خصوصی $\\mathbf{x}_p$ باشد، تمام جواب‌های دیگر چه ساختاری دارند؟',
      challengeApproach: '$\\mathbf{x} = \\mathbf{x}_p + \\mathbf{x}_n$ که $\\mathbf{x}_n \\in N(A)$ است! زیرا $A(\\mathbf{x}_p + \\mathbf{x}_n) = A\\mathbf{x}_p + A\\mathbf{x}_n = \\mathbf{b} + \\mathbf{0} = \\mathbf{b}$.',
    },
    connections: [
      { targetBranch: 'معادلات دیفرانسیل (ODEs)', explanation: 'جواب عمومی معادله دیفرانسیل خطی ناهمگن دقیقاً همین ساختار را دارد: جواب خصوصی + جواب همگن (فضای پوچ عملگر دیفرانسیلی)!' },
    ],
    exercises: [
      {
        id: 'ex-4-1-1',
        category: 'اثباتی (Proof)',
        prompt: 'ثابت کنید اگر ستون‌های یک ماتریس مربعی $n\\times n$ مستقل خطی باشند، آنگاه فضای پوچ آن تنها شامل بردار صفر است.',
        hint: 'تعریف استقلال خطی $x_1\\mathbf{a}_1 + \\dots + x_n\\mathbf{a}_n = \\mathbf{0} \\implies$ همه $x_i = 0$ را با $A\\mathbf{x} = \\mathbf{0}$ مقایسه کنید.',
        solution: '$A\\mathbf{x} = \\mathbf{0}$ معادل $x_1\\mathbf{a}_1 + \\dots + x_n\\mathbf{a}_n = \\mathbf{0}$ است. طبق تعریف استقلال خطی، تنها ترکیب خطی ممکن $\\mathbf{x} = \\mathbf{0}$ است. پس $N(A) = \\{\\mathbf{0}\\}$ و $\\operatorname{nullity} = 0$.',
      },
    ],
    retrievalPractice: {
      prompts: ['خوانش ستونی $A\\mathbf{x}$ را توضیح دهید و قضیه رتبه-پوچی را بیان کنید.'],
      srsPrompt: 'یک ماتریس مربعی $4\\times 4$ با رتبه $4$ دارای چند متغیر آزاد در $A\\mathbf{x} = \\mathbf{0}$ است؟',
      srsAnswer: 'صفر متغیر آزاد ($\\operatorname{nullity} = 4 - 4 = 0$)؛ بنابراین ماتریس معکوس‌پذیر است و $A\\mathbf{x} = \\mathbf{b}$ همیشه جواب یکتا دارد.',
    },
    masteryQuiz: [
      {
        id: 'mq-4-1-1',
        conceptTag: 'شرایط زیرفضا',
        prerequisiteHint: 'مثال خط $x + 2y = 3$ را ببینید.',
        prompt: 'کدام یک از مجموعه‌های زیر حتماً یک زیرفضای $\\mathbb{R}^3$ است؟',
        options: ['صفحه $x + y + z = 1$', 'صفحه $x - 2y + 3z = 0$', 'ربع اول فضا ($x\\ge 0, y\\ge 0, z\\ge 0$)'],
        correctIndex: 1,
        explanation: 'فقط صفحه گذرنده از مبدأ هم شامل صفر است و هم تحت جمع و ضرب در اسکالر منفی بسته می‌ماند.',
      },
      {
        id: 'mq-4-1-2',
        conceptTag: 'قضیه رتبه-پوچی',
        prerequisiteHint: 'فرمول $r + \\operatorname{nullity} = n$ (تعداد ستون‌ها) را ببینید.',
        prompt: 'اگر ماتریس $A$ از مرتبه $4 \\times 6$ دارای فضای پوچی با بُعد $3$ باشد، رتبه ($\\operatorname{rank}$) آن چقدر است؟',
        options: ['$1$', '$3$', '$4$'],
        correctIndex: 1,
        explanation: 'تعداد ستون‌ها $n = 6$ است، پس $\\operatorname{rank} = 6 - 3 = 3$.',
      },
      {
        id: 'mq-4-1-3',
        conceptTag: 'دستگاه ناهمگن',
        prerequisiteHint: 'بخش چالش $\\mathbf{x}_p + \\mathbf{x}_n$ را مرور کنید.',
        prompt: 'اگر $A$ دارای رتبه کامل ستونی ($\\operatorname{nullity} = 0$) باشد و $A\\mathbf{x} = \\mathbf{b}$ سازگار باشد، چند جواب دارد؟',
        options: ['بی‌نهایت جواب', 'دقیقاً یک جواب یکتا', 'هیچ جوابی'],
        correctIndex: 1,
        explanation: 'چون $N(A) = \\{\\mathbf{0}\\}$ است، هیچ بردار غیرصفری نمی‌توان به جواب خصوصی اضافه کرد.',
      },
    ],
    acquiredSkills: ['درک خوانش ستونی $A\\mathbf{x}$', 'تشخیص و اثبات زیرفضاهای برداری', 'کاربرد قضیه رتبه-پوچی'],
  },
  {
    id: 'lesson-4-2',
    stageId: 'stage-4',
    order: 2,
    titleFa: 'درس ۴.۲: دترمینان، مقادیر ویژه، بردارهای ویژه و قضیه طیفی',
    titleEn: 'Determinants, Eigenvalues, Eigenvectors & Spectral Theorem',
    durationMinutes: 45,
    tier: 'پیشرفته (Advanced)',
    recommendedLab: 'linear',
    conceptualFoundation: {
      intuition:
        'وقتی یک ماتریس مربعی $A$ به بردارها اعمال می‌شود، بیشتر بردارها هم کشیده می‌شوند و هم می‌چرخند. اما بردارهای خاصی وجود دارند که جهتشان عوض نمی‌شود و فقط در یک عدد $\\lambda$ کشیده یا فشرده می‌شوند: $A\\mathbf{v} = \\lambda\\mathbf{v}$! این‌ها «بردارهای ویژه» هستند که استخوان‌بندی واقعی تبدیل خطی را می‌سازند.',
      misconceptions: [
        'تصور اینکه دترمینان فقط یک فرمول $ad - bc$ است؛ در حالی که $|\\det(A)|$ دقیقاً ضریب تغییر مساحت یا حجم تحت تبدیل خطی $A$ است!',
        'فراموش کردن اینکه بردار ویژه $\\mathbf{v}$ نمی‌تواند بردار صفر باشد (چون $A\\mathbf{0} = \\lambda\\mathbf{0}$ برای هر $\\lambda$ برقرار است و اطلاعاتی نمی‌دهد).',
      ],
    },
    prerequisites: {
      requiredConcepts: ['تبدیلات خطی و فضای پوچ (درس ۴.۱)', 'ریشه چندجمله‌ای'],
      readinessCheck: 'اگر $\\det(A) = 0$ باشد، درباره مساحت مربع واحد پس از تبدیل و معکوس‌پذیری $A$ چه می‌فهمید؟',
    },
    formalDefinition: {
      statement:
        'بردار غیرصفر $\\mathbf{v} \\in \\mathbb{R}^n$ (یا $\\mathbb{C}^n$) بردار ویژه ماتریس مربعی $A$ با مقدار ویژه $\\lambda$ است اگر $A\\mathbf{v} = \\lambda\\mathbf{v}$. با جابه‌جایی داریم $(A - \\lambda I)\\mathbf{v} = \\mathbf{0}$، که برای وجود $\\mathbf{v} \\neq \\mathbf{0}$ مستلزم تکین بودن ماتریس $A - \\lambda I$ است:',
      notationTable: [
        { symbol: '$\\det(A - \\lambda I) = 0$', meaning: 'معادله مشخصه برای یافتن مقادیر ویژه' },
        { symbol: '$A = S \\Lambda S^{-1}$', meaning: 'قطری‌سازی (وقتی $n$ بردار ویژه مستقل خطی داشته باشیم)' },
        { symbol: '$A^T = A \\implies A = Q \\Lambda Q^T$', meaning: 'قضیه طیفی برای ماتریس‌های متقارن حقیقی (مقادیر ویژه حقیقی و بردارهای ویژه عمود بر هم)' },
      ],
    },
    mathematicalDerivation: {
      title: 'استخراج سریع محاسبه توان بالا $A^k$ با قطری‌سازی',
      steps: [
        '۱. اگر $A = S \\Lambda S^{-1}$ باشد (که $\\Lambda$ ماتریس قطری مقادیر ویژه است)، داریم: $A^2 = (S\\Lambda S^{-1})(S\\Lambda S^{-1}) = S\\Lambda(S^{-1}S)\\Lambda S^{-1} = S\\Lambda^2 S^{-1}$.',
        '۲. با استقرا برای هر $k \\in \\mathbb{N}$ داریم: $A^k = S \\Lambda^k S^{-1}$.',
        '۳. به توان رساندن ماتریس قطری $\\Lambda$ بسیار ساده است: کافی است هر مقدار ویژه روی قطر را به توان $k$ برسانیم!',
      ],
    },
    proof: {
      theoremTitle: 'بخشی از قضیه طیفی: بردارهای ویژه متناظر با مقادیر ویژه متمایز در ماتریس متقارن، عمود بر هم‌اند',
      theoremStatement: 'اگر $A^T = A$ و $A\\mathbf{v}_1 = \\lambda_1\\mathbf{v}_1$ و $A\\mathbf{v}_2 = \\lambda_2\\mathbf{v}_2$ با $\\lambda_1 \\neq \\lambda_2$، آنگاه $\\mathbf{v}_1^T \\mathbf{v}_2 = 0$.',
      method: 'استفاده از تقارن $A^T = A$ در ضرب داخلی',
      proofSteps: [
        '۱. مقدار $\\mathbf{v}_1^T(A\\mathbf{v}_2)$ را به دو روش حساب می‌کنیم.',
        '۲. از سمت راست: $\\mathbf{v}_1^T(A\\mathbf{v}_2) = \\mathbf{v}_1^T(\\lambda_2\\mathbf{v}_2) = \\lambda_2(\\mathbf{v}_1^T\\mathbf{v}_2)$.',
        '۳. از سمت چپ با ترانهاده گرفتن و تقارن $A^T = A$: $\\mathbf{v}_1^T A\\mathbf{v}_2 = (A^T\\mathbf{v}_1)^T\\mathbf{v}_2 = (A\\mathbf{v}_1)^T\\mathbf{v}_2 = (\\lambda_1\\mathbf{v}_1)^T\\mathbf{v}_2 = \\lambda_1(\\mathbf{v}_1^T\\mathbf{v}_2)$.',
        '۴. دو طرف را برابر می‌گذاریم: $(\\lambda_1 - \\lambda_2)(\\mathbf{v}_1^T\\mathbf{v}_2) = 0$. چون $\\lambda_1 \\neq \\lambda_2$، حتماً $\\mathbf{v}_1^T\\mathbf{v}_2 = 0$ یعنی دو بردار عمودند! ∎',
      ],
    },
    workedExamples: [
      {
        level: 'ساده',
        problem: 'مقادیر ویژه ماتریس $A = \\begin{pmatrix} 3 & 1 \\\\ 0 & 2 \\end{pmatrix}$ را بیابید.',
        solutionSteps: [
          '$\\det(A - \\lambda I) = (3 - \\lambda)(2 - \\lambda) - 0 = 0$.',
          'مقادیر ویژه دقیقاً درایه‌های قطر مثلثی هستند: $\\lambda_1 = 3,\\; \\lambda_2 = 2$.',
        ],
        finalAnswer: '$\\lambda_1 = 3,\\; \\lambda_2 = 2$',
      },
      {
        level: 'متوسط',
        problem: 'اگر مجموع مقادیر ویژه یک ماتریس برابر اثر (Trace) و حاصل‌ضربشان برابر دترمینان باشد، برای $A = \\begin{pmatrix} 4 & 1 \\\\ 2 & 3 \\end{pmatrix}$ این دو را چک کنید.',
        solutionSteps: [
          'معادله مشخصه: $(4-\\lambda)(3-\\lambda) - 2 = \\lambda^2 - 7\\lambda + 10 = (\\lambda-5)(\\lambda-2) = 0$.',
          'پس $\\lambda_1 = 5$ و $\\lambda_2 = 2$. مجموع $= 7$ ($= 4+3 = \\operatorname{tr}$) و حاصل‌ضرب $= 10$ ($= 12-2 = \\det$).',
        ],
        finalAnswer: '$\\lambda \\in \\{2, 5\\}$؛ $\\operatorname{tr}(A) = 7,\\; \\det(A) = 10$',
      },
    ],
    problemSolving: {
      strategies: ['برای ماتریس‌های متقارن همیشه دنبال پایه متعامدیکه (Orthogonal) از بردارهای ویژه بگردید', 'در آزمایشگاه جبر خطی اثر دترمینان را روی مساحت مربع واحد ببینید'],
      challengeProblem: 'چرا یک ماتریس غیرمربعی $m\\times n$ مقدار ویژه ندارد ولی تجزیه SVD دارد؟',
      challengeApproach: 'تبدیل غیرمربعی فضای ورودی $\\mathbb{R}^n$ را به فضای خروجی متفاوت $\\mathbb{R}^m$ می‌برد، بنابراین $A\\mathbf{v}$ نمی‌تواند هم‌راستای $\\mathbf{v}$ باشد؛ اما $A^T A$ مربعی و متقارن است که مقادیر تکین (Singular Values) از جذر مقادیر ویژه آن می‌آیند!',
    },
    connections: [
      { targetBranch: 'آمار و داده‌کاوی (PCA)', explanation: 'تحلیل مؤلفه‌های اصلی (PCA) دقیقاً بردارهای ویژه ماتریس کوواریانس (که متقارن و نیمه‌معین مثبت است) را پیدا می‌کند.' },
      { targetBranch: 'معادلات دیفرانسیل و سیستم‌های دینامیکی', explanation: 'علامت مقادیر ویژه ماتریس ژاکوبین تعیین می‌کند آیا سیستم تعادلی پایدار است ($\\lambda < 0$) یا منفجر می‌شود ($\\lambda > 0$).' },
    ],
    exercises: [
      {
        id: 'ex-4-2-1',
        category: 'اثباتی (Proof)',
        prompt: 'ثابت کنید تمام مقادیر ویژه یک ماتریس متقارن حقیقی $A^T = A$ حتماً حقیقی هستند.',
        hint: 'فرض کنید $A\\mathbf{v} = \\lambda\\mathbf{v}$ برای بردار مختلط $\\mathbf{v}$ و مقدار $\\bar{\\mathbf{v}}^T A \\mathbf{v}$ را با مزدوج ترانهاده بررسی کنید.',
        solution: 'مزدوج ترانهاده $\\bar{\\mathbf{v}}^T A \\mathbf{v}$ را می‌گیریم: از طرفی برابر $\\lambda(\\bar{\\mathbf{v}}^T\\mathbf{v})$ و از طرف دیگر چون $A$ حقیقی و متقارن است ($A^* = A$)، برابر $\\bar{\\lambda}(\\bar{\\mathbf{v}}^T\\mathbf{v})$. چون $\\mathbf{v} \\neq \\mathbf{0}$ است $\\bar{\\mathbf{v}}^T\\mathbf{v} > 0$، پس $\\lambda = \\bar{\\lambda}$ و در نتیجه $\\lambda \\in \\mathbb{R}$.',
      },
    ],
    retrievalPractice: {
      prompts: ['معنای هندسی $\\det(A)$ و $A\\mathbf{v} = \\lambda\\mathbf{v}$ را با کلمات خود بیان کنید.'],
      srsPrompt: 'اگر $\\det(A) = 0$ باشد درباره مقادیر ویژه ماتریس $A$ چه نتیجه‌ای قطعی است؟',
      srsAnswer: '$\\lambda = 0$ حتماً یکی از مقادیر ویژه $A$ است (زیرا فضای پوچ $N(A)$ غیربدیهی و دارای $\\mathbf{v} \\neq \\mathbf{0}$ با $A\\mathbf{v} = 0\\cdot\\mathbf{v}$ است).',
    },
    masteryQuiz: [
      {
        id: 'mq-4-2-1',
        conceptTag: 'معنای هندسی دترمینان',
        prerequisiteHint: 'بخش مبنای شهودی و آزمایشگاه جبر خطی را ببینید.',
        prompt: 'اگر یک ماتریس $2\\times 2$ دارای دترمینان برابر $-3$ باشد، چه تغییری روی مساحت و جهت‌گیری شکل‌های صفحه ایجاد می‌کند؟',
        options: ['مساحت را $3$ برابر کرده و جهت‌گیری را برعکس (معکوس) می‌کند', 'مساحت را یک‌سوم می‌کند', 'هیچ تغییری در مساحت نمی‌دهد'],
        correctIndex: 0,
        explanation: '$|\\det(A)|$ ضریب مقیاس مساحت و علامت منفی نشان‌دهنده وارونگی جهت‌گیری است.',
      },
      {
        id: 'mq-4-2-2',
        conceptTag: 'قضیه طیفی',
        prerequisiteHint: 'اثبات تعامد بردارهای ویژه در ماتریس متقارن را مرور کنید.',
        prompt: 'کدام ویژگی برای هر ماتریس متقارن حقیقی ($A^T = A$) حتماً برقرار است؟',
        options: ['همه مقادیر ویژه آن حقیقی‌اند و می‌توان پایه‌ای متعامدیکه از بردارهای ویژه ساخت', 'دترمینان آن همیشه صفر است', 'مقادیر ویژه آن همیشه منفی‌اند'],
        correctIndex: 0,
        explanation: 'این دقیقاً محتوای قضیه طیفی (Spectral Theorem) است.',
      },
      {
        id: 'mq-4-2-3',
        conceptTag: 'اثر و دترمینان',
        prerequisiteHint: 'مثال دوم را ببینید.',
        prompt: 'برای یک ماتریس $2\\times 2$ با مقادیر ویژه $3$ و $5$، دترمینان و اثر (Trace) ماتریس به ترتیب کدام‌اند؟',
        options: ['$\\det = 8,\\; \\operatorname{tr} = 15$', '$\\det = 15,\\; \\operatorname{tr} = 8$', '$\\det = 2,\\; \\operatorname{tr} = 8$'],
        correctIndex: 1,
        explanation: 'دترمینان برابر حاصل‌ضرب مقادیر ویژه ($3\\times 5=15$) و اثر برابر مجموع آن‌ها ($3+5=8$) است.',
      },
    ],
    acquiredSkills: ['درک هندسی دترمینان و مقادیر ویژه', 'اثبات تعامد بردارهای ویژه ماتریس‌های متقارن', 'آشنایی با قطری‌سازی و SVD'],
  },
  {
    id: 'lesson-5-1',
    stageId: 'stage-5',
    order: 1,
    titleFa: 'درس ۵.۱: آنالیز ریاضی — اصل تمامیت اعداد حقیقی و سوپریموم (Abbott / Rudin)',
    titleEn: 'Completeness of ℝ, Supremum & Metric Spaces',
    durationMinutes: 45,
    tier: 'پیشرفته (Advanced)',
    conceptualFoundation: {
      intuition:
        'مجموعه اعداد گویا $\\mathbb{Q}$ پر از «سوراخ‌های نامرئی» است! برای مثال مجموعه $S = \\{x \\in \\mathbb{Q} \\mid x^2 < 2\\}$ از بالا کراندار است (مثلاً $2$ کران بالاست)، اما در $\\mathbb{Q}$ هیچ «کوچک‌ترین کران بالایی» وجود ندارد چون لبه‌اش $\\sqrt{2}$ است که گویا نیست. اصل تمامیت (Completeness) دقیقاً ویژگی‌ای است که تمام این حفره‌ها را در $\\mathbb{R}$ پر می‌کند.',
      misconceptions: [
        'اشتباه گرفتن «سوپریموم» (کوچک‌ترین کران بالا) با «ماکزیمم» (بزرگ‌ترین عضو مجموعه). بازه باز $(0, 1)$ ماکزیمم ندارد چون $1$ عضو آن نیست، اما سوپریموم آن دقیقاً برابر $1$ است!',
      ],
    },
    prerequisites: {
      requiredConcepts: ['گنگ بودن $\\sqrt{2}$ (درس ۱.۳)', 'سورهای منطقی و برهان خلف (درس ۱.۷)'],
      readinessCheck: 'آیا تفاوت بازه بسته $[0, 1]$ و بازه باز $(0, 1)$ را از نظر داشتن بزرگ‌ترین عضو می‌دانید؟',
    },
    formalDefinition: {
      statement:
        'اصل تمامیت (Axiom of Completeness): هر زیرمجموعه غیرتهی و از بالا کراندار $A \\subseteq \\mathbb{R}$ دارای یک کوچک‌ترین کران بالا (Supremum) در $\\mathbb{R}$ است که با $\\sup(A)$ نشان داده می‌شود.',
      notationTable: [
        { symbol: '$s = \\sup(A)$', meaning: '۱) $\\forall a \\in A,\\; a \\le s$ (کران بالا)  ۲) اگر $u$ کران بالایی باشد آنگاه $s \\le u$ (کوچک‌ترین)' },
        { symbol: '$\\forall\\varepsilon > 0,\\; \\exists a \\in A : s - \\varepsilon < a$', meaning: 'لم مشخصه سوپریموم (برای اثبات‌ها فوق‌العاده پرکاربرد)' },
        { symbol: '$d(x, y) \\ge 0,\\; d(x,y)=d(y,x),\\; d(x,z) \\le d(x,y)+d(y,z)$', meaning: 'سه اصل تعریف فضای متریک (Metric Space)' },
      ],
    },
    mathematicalDerivation: {
      title: 'استخراج لم مشخصه سوپریموم برای استفاده در اثبات‌های آنالیز',
      steps: [
        '۱. فرض کنیم $s = \\sup(A)$. می‌خواهیم نشان دهیم برای هر $\\varepsilon > 0$ عضوی در $A$ هست که $s - \\varepsilon < a \\le s$.',
        '۲. از برهان خلف استفاده می‌کنیم: اگر هیچ عضوی از $A$ بزرگ‌تر از $s - \\varepsilon$ نباشد، یعنی $\\forall a \\in A$، داریم $a \\le s - \\varepsilon$.',
        '۳. این یعنی $s - \\varepsilon$ خودش یک کران بالا برای $A$ است!',
        '۴. اما $s - \\varepsilon < s$، که با فرض «کوچک‌ترین کران بالا» بودن $s$ تناقض دارد. پس حتماً $\\exists a \\in A$ به‌طوری‌که $s - \\varepsilon < a$.',
      ],
    },
    proof: {
      theoremTitle: 'خاصیت ارشمیدسی اعداد حقیقی (Archimedean Property)',
      theoremStatement: 'برای هر عدد حقیقی $x \\in \\mathbb{R}$ یک عدد طبیعی $n \\in \\mathbb{N}$ وجود دارد که $n > x$ (مجموعه $\\mathbb{N}$ از بالا کراندار نیست).',
      method: 'برهان خلف با استفاده از اصل تمامیت (تکیه بر کتاب Abbott)',
      proofSteps: [
        '۱. فرض خلف: فرض کنیم $\\mathbb{N}$ از بالا کراندار باشد.',
        '۲. چون $\\mathbb{N}$ غیرتهی و از بالا کراندار است، طبق اصل تمامیت دارای سوپریموم $s = \\sup(\\mathbb{N}) \\in \\mathbb{R}$ است.',
        '۳. با قرار دادن $\\varepsilon = 1$ در لم مشخصه سوپریموم، باید عددی طبیعی $n \\in \\mathbb{N}$ وجود داشته باشد که $s - 1 < n$.',
        '۴. با افزودن $1$ به دو طرف داریم: $s < n + 1$.',
        '۵. اما $n + 1 \\in \\mathbb{N}$ است؛ که یعنی عضوی از $\\mathbb{N}$ از کران بالای $s$ بزرگ‌تر شد! این تناقض است، پس $\\mathbb{N}$ بیکران است. ∎',
      ],
    },
    workedExamples: [
      {
        level: 'ساده',
        problem: 'سوپریموم و ماکزیمم مجموعه $A = \\left\\{1 - \\frac{1}{n} \\,\\middle|\\, n \\in \\mathbb{N}\\right\\}$ را در صورت وجود بیابید.',
        solutionSteps: [
          'اعضای $A$ عبارتند از $0, \\frac{1}{2}, \\frac{2}{3}, \\frac{3}{4}, \\dots$ که همه اکیداً کمتر از $1$ هستند.',
          'برای هر $\\varepsilon > 0$ با خاصیت ارشمیدسی، $n > \\frac{1}{\\varepsilon}$ وجود دارد که $1 - \\frac{1}{n} > 1 - \\varepsilon$.',
          'پس $\\sup(A) = 1$، اما چون $1 \\notin A$ است، $A$ هیچ ماکزیممی ندارد.',
        ],
        finalAnswer: '$\\sup(A) = 1$؛ ماکزیمم ندارد',
      },
      {
        level: 'چالشی دانشگاهی',
        problem: 'نشان دهید اگر $a, b \\in \\mathbb{R}$ و برای هر $\\varepsilon > 0$ داشته باشیم $|a - b| < \\varepsilon$، آنگاه حتماً $a = b$.',
        solutionSteps: [
          'اگر $a \\neq b$ باشد، آنگاه $|a - b| > 0$ است.',
          'کافی است قرار دهیم $\\varepsilon_0 = \\frac{|a - b|}{2} > 0$.',
          'طبق فرض باید $|a - b| < \\varepsilon_0 = \\frac{|a - b|}{2}$ که برای یک عدد مثبت غیرممکن است (تناقض). پس $a = b$.',
        ],
        finalAnswer: '$a = b$ (ابزار استاندارد اثبات تساوی در Rudin)',
      },
    ],
    problemSolving: {
      strategies: ['هر جا نیاز به اثبات تساوی دو مقدار در آنالیز دارید، نشان دهید $|a - b| < \\varepsilon$ برای هر $\\varepsilon > 0$ برقرار است'],
      challengeProblem: 'تفاوت همگرایی نقطه‌ای و همگرایی یکنواخت دنباله توابع $f_n(x) = x^n$ روی $[0, 1]$ چیست؟',
      challengeApproach: 'برای هر $x \\in [0, 1)$ حد $0$ و در $x = 1$ حد $1$ است؛ پس حد نقطه‌ای یک تابع ناپیوسته است! از آنجا که تمام $f_n$ پیوسته‌اند ولی حد پیوسته نیست، نتیجه می‌گیریم همگرایی نمی‌تواند یکنواخت (Uniform) باشد.',
    },
    connections: [
      { targetBranch: 'نظریه اندازه و انتگرال لبگ', explanation: 'هنگامی که همگرایی یکنواخت برقرار نباشد، انتگرال ریمان ممکن است با حد جابه‌جا نشود؛ این انگیزه اصلی ساخت انتگرال لبگ است.' },
      { targetBranch: 'توپولوژی و فضاهای باناخ', explanation: 'تعریف دنباله‌های کوشی و کامل بودن خط حقیقی مستقیماً به تعریف فضاهای متریک کامل و فضاهای باناخ (نُرم‌دار کامل) تعمیم می‌یابد.' },
    ],
    exercises: [
      {
        id: 'ex-5-1-1',
        category: 'اثباتی (Proof)',
        prompt: 'نتیجه خاصیت ارشمیدسی: ثابت کنید برای هر عدد حقیقی مثبت $y > 0$ عددی طبیعی $n \\in \\mathbb{N}$ وجود دارد که $0 < \\frac{1}{n} < y$.',
        hint: 'خاصیت ارشمیدسی را روی $x = \\frac{1}{y}$ اعمال کنید.',
        solution: 'برای $x = \\frac{1}{y} \\in \\mathbb{R}$ طبق خاصیت ارشمیدسی یک $n \\in \\mathbb{N}$ هست که $n > \\frac{1}{y}$. چون $y, n > 0$ با معکوس کردن داریم $0 < \\frac{1}{n} < y$. ∎',
      },
    ],
    retrievalPractice: {
      prompts: ['چرا مجموعه $S = \\{q \\in \\mathbb{Q} \\mid q^2 < 2\\}$ در $\\mathbb{Q}$ سوپریموم ندارد ولی در $\\mathbb{R}$ دارد؟'],
      srsPrompt: 'لم مشخصه سوپریموم ($\\varepsilon$-characterization of $\\sup(A)$) چیست؟',
      srsAnswer: 'کران بالای $s$ برابر $\\sup(A)$ است اگر و تنها اگر برای هر $\\varepsilon > 0$ عضوی $a \\in A$ وجود داشته باشد که $s - \\varepsilon < a \\le s$.',
    },
    masteryQuiz: [
      {
        id: 'mq-5-1-1',
        conceptTag: 'سوپریموم در برابر ماکزیمم',
        prerequisiteHint: 'مثال بازه $(0, 1)$ و مجموعه $\\{1 - \\frac{1}{n}\\}$ را ببینید.',
        prompt: 'برای مجموعه باز $S = (2, 5)$ کدام گزاره صحیح است؟',
        options: ['$\\sup(S) = 5$ و $\\max(S) = 5$', '$\\sup(S) = 5$ و $S$ هیچ ماکزیممی ندارد', '$\\sup(S) = 4.99$'],
        correctIndex: 1,
        explanation: 'عدد $5$ کوچک‌ترین کران بالاست ولی چون عضو $S$ نیست، $S$ ماکزیمم ندارد.',
      },
      {
        id: 'mq-5-1-2',
        conceptTag: 'اصل تمامیت',
        prerequisiteHint: 'تفاوت $\\mathbb{Q}$ و $\\mathbb{R}$ را مرور کنید.',
        prompt: 'کدام مجموعه زیر اصل تمامیت (وجود سوپریموم برای هر زیرمجموعه غیرتهی کراندار از بالا) را برآورده می‌کند؟',
        options: ['فقط $\\mathbb{Q}$', 'مجموعه اعداد حقیقی $\\mathbb{R}$', 'فقط اعداد گنگ'],
        correctIndex: 1,
        explanation: 'اصل تمامیت دقیقاً ویژگی متمایزکننده $\\mathbb{R}$ از $\\mathbb{Q}$ است.',
      },
      {
        id: 'mq-5-1-3',
        conceptTag: 'ابزار ε در آنالیز',
        prerequisiteHint: 'مثال دوم $|a - b| < \\varepsilon$ را ببینید.',
        prompt: 'اگر برای دو عدد $x$ و $y$ و تمام $\\varepsilon > 0$ داشته باشیم $x \\le y + \\varepsilon$، چه نتیجه‌ای می‌توان گرفت؟',
        options: ['$x < y$', '$x \\le y$', '$x = y + 1$'],
        correctIndex: 1,
        explanation: 'اگر $x > y$ بود، با انتخاب $\\varepsilon = \\frac{x - y}{2}$ به تناقض می‌رسیدیم؛ بنابراین حتماً $x \\le y$.',
      },
    ],
    acquiredSkills: ['کار با سوپریموم و اینفیموم', 'اثبات خاصیت ارشمیدسی از اصل تمامیت', 'اجرای استدلال‌های $\\varepsilon$ در آنالیز حقیقی'],
  },
];
