import { text } from "./site";

export const hero = {
  eyebrow: text(
    "Cybersecurity · Linux · Embedded hardware",
    "الأمن السيبراني · Linux · العتاد المضمن",
  ),
  title: text(
    "I test systems for weakness—and build hardware for control.",
    "أختبر الأنظمة بحثًا عن نقاط الضعف، وأبني العتاد للتحكم.",
  ),
  summary: text(
    "My technical work spans offensive security, Linux systems and embedded hardware: hands-on network and web assessment in Kali and Debian, plus embedded and flight-control builds.",
    "يمتد عملي التقني عبر الأمن الهجومي وأنظمة Linux والعتاد المضمن: تقييم عملي للشبكات وتطبيقات الويب ضمن Kali وDebian، إلى جانب بناء أنظمة مضمنة وأنظمة تحكم بالطيران.",
  ),
  status: text(
    "eJPT studies in progress · Linux & embedded systems",
    "دراسة eJPT مستمرة · Linux والأنظمة المضمنة",
  ),
} as const;

export const proofPoints = [
  {
    value: "#2",
    label: text("Capture The Flag podium", "منصة تتويج في CTF"),
    detail: text("TechHub · PWN#D4 · 2024", "TechHub · فريق PWN#D4 · 2024"),
  },
  {
    value: "eJPT",
    label: text("Penetration-testing track", "مسار اختبار الاختراق"),
    detail: text("Training in progress · labs + reporting", "تدريب مستمر · مختبرات وتقارير"),
  },
  {
    value: "#1",
    label: text("Aerial engineering challenge", "تحدي هندسة الطائرات"),
    detail: text("SAQIR Drone Challenge · 2025", "تحدي SAQIR للطائرات · 2025"),
  },
] as const;

export const projects = [
  {
    id: "offensive-security",
    index: "01",
    kind: text("Cybersecurity · eJPT studies in progress", "الأمن السيبراني · دراسة eJPT مستمرة"),
    title: text("Security Assessment Lab", "مختبر تقييم الأمن"),
    summary: text(
      "Ongoing eJPT study focused on networking fundamentals, penetration-testing methodology and reporting in Kali and Debian.",
      "دراسة مستمرة لـeJPT تركز على أساسيات الشبكات ومنهجية اختبار الاختراق وكتابة التقارير ضمن Kali وDebian.",
    ),
    bullets: [
      text("Hands-on use of Nmap, Wireshark, Burp Suite and Netcat", "ممارسة عملية باستخدام Nmap وWireshark وBurp Suite وNetcat"),
      text("Metasploit fundamentals", "أساسيات Metasploit"),
      text("Testing methodology and report-writing study", "دراسة منهجية الاختبار وكتابة التقارير"),
    ],
    tags: [
      text("Kali Linux", "Kali Linux"),
      text("Network enumeration", "استطلاع الشبكات"),
      text("Web testing", "اختبار تطبيقات الويب"),
      text("Training in progress", "تدريب مستمر"),
    ],
    visual: "security",
  },
  {
    id: "kau-gym",
    index: "04",
    kind: text("Application systems", "أنظمة التطبيقات"),
    title: text("KAU Gym App", "تطبيق نادي الجامعة"),
    summary: text(
      "A university web application maintained for clearer user flows and stronger performance—application context that supports deeper security thinking.",
      "تطبيق ويب جامعي جرى تطويره لتحسين مسارات المستخدم والأداء؛ خبرة تطبيقية تدعم فهمًا أعمق لأمن الأنظمة.",
    ),
    bullets: [
      text("Subscription and logging workflows", "مسارات الاشتراك وتسجيل الاستخدام"),
      text("Performance and UX optimization", "تحسين الأداء وتجربة المستخدم"),
      text("Backend and user-flow context", "فهم سياق الخادم ومسارات المستخدم"),
    ],
    tags: [
      text("Web systems", "أنظمة الويب"),
      text("Performance", "الأداء"),
      text("Application context", "سياق التطبيقات"),
    ],
    visual: "platform",
  },
  {
    id: "cryptoco",
    index: "03",
    kind: text("Python automation · API integration", "أتمتة Python · تكامل API"),
    title: text("CryptoCo-py", "CryptoCo-py"),
    summary: text(
      "A public Python command-line package that demonstrates repeatable automation, external API integration and output designed for scripts and files.",
      "حزمة Python عامة لسطر الأوامر تُظهر الأتمتة القابلة للتكرار، وتكامل واجهات API، وإخراجًا مناسبًا للبرامج النصية والملفات.",
    ),
    bullets: [
      text("Repeatable command-line workflows", "مسارات عمل قابلة للتكرار عبر الطرفية"),
      text("CoinGecko API integration", "تكامل مع CoinGecko API"),
      text("Published Python package", "حزمة Python منشورة"),
    ],
    tags: [text("Python", "Python"), text("Automation", "أتمتة"), text("API", "API"), text("CLI", "سطر الأوامر")],
    visual: "terminal",
    links: [
      {
        label: text("GitHub", "GitHub"),
        href: "https://github.com/JawadAbduljawad/CryptoCo-py",
        type: "source",
      },
      {
        label: text("PyPI", "PyPI"),
        href: "https://pypi.org/project/cryptoco-py/",
        type: "package",
      },
    ],
  },
  {
    id: "racing-drone",
    index: "02",
    kind: text("Embedded hardware · flight control", "عتاد مضمن · تحكم بالطيران"),
    title: text("Racing Drone System", "نظام طائرة سباق مسيّرة"),
    summary: text(
      "A Tech Misbah build completed from scratch, combining hardware assembly, system bring-up and practical flight-control operation.",
      "مشروع ضمن Tech Misbah بُني من الصفر، وجمع بين تركيب العتاد وتشغيل النظام والتحكم العملي بالطيران.",
    ),
    bullets: [
      text("Hardware assembly from first principles", "تركيب العتاد من المكونات الأساسية"),
      text("Flight-controller integration", "تكامل متحكم الطيران"),
      text("System bring-up and control", "تشغيل النظام والتحكم به"),
    ],
    tags: [
      text("Embedded hardware", "عتاد مضمن"),
      text("Hardware integration", "تكامل العتاد"),
      text("Flight control", "تحكم بالطيران"),
    ],
    visual: "drone",
  },
] as const;

export const capabilities = [
  {
    code: "OFFSEC",
    title: text("Offensive security", "الأمن الهجومي"),
    summary: text(
      "eJPT-aligned lab work in enumeration, web assessment, validation and reporting fundamentals.",
      "عمل مختبري متوافق مع مسار eJPT في الاستطلاع وفحص الويب والتحقق وأساسيات كتابة التقارير.",
    ),
    tools: ["Nmap", "Burp Suite", "Netcat", text("Metasploit basics", "أساسيات Metasploit")],
  },
  {
    code: "NET",
    title: text("Network analysis", "تحليل الشبكات"),
    summary: text(
      "Inspecting protocols and traffic while grounding findings in networking fundamentals.",
      "فحص البروتوكولات وحركة الشبكة وربط النتائج بأساسيات الشبكات.",
    ),
    tools: ["Wireshark", "TCP/IP", text("Packet inspection", "فحص الحزم"), text("Service enumeration", "استطلاع الخدمات")],
  },
  {
    code: "LINUX",
    title: text("Linux systems", "أنظمة Linux"),
    summary: text(
      "Advanced day-to-day Linux use across Kali and Debian, with Bash and Python for repeatable command-line workflows.",
      "استخدام متقدم لـLinux ضمن Kali وDebian، مع Bash وPython لمسارات عمل قابلة للتكرار عبر الطرفية.",
    ),
    tools: ["Kali", "Debian", "Bash", "Python"],
  },
  {
    code: "EDGE",
    title: text("Embedded hardware", "العتاد المضمن"),
    summary: text(
      "Microcontrollers, robotics and flight-control systems that connect code to physical behavior.",
      "متحكمات دقيقة وروبوتات وأنظمة تحكم بالطيران تربط الكود بالسلوك المادي.",
    ),
    tools: ["Arduino", "ESP32", "C", text("Flight control", "تحكم بالطيران")],
  },
  {
    code: "AUTO",
    title: text("Automation & APIs", "الأتمتة والواجهات"),
    summary: text(
      "Python, Bash and API integration for repeatable tooling and systems workflows.",
      "Python وBash وتكامل API لبناء أدوات ومسارات أنظمة قابلة للتكرار.",
    ),
    tools: ["Python", "Java", text("API development", "تطوير API"), text("Command-line tooling", "أدوات الطرفية")],
  },
  {
    code: "ANALYZE",
    title: text("Analytical workflows", "المسارات التحليلية"),
    summary: text(
      "Exploratory analysis, cleanup and visualization for inspecting structured data and communicating findings.",
      "التحليل الاستكشافي والتنظيف والتصور البصري لفحص البيانات المنظمة وتوضيح النتائج.",
    ),
    tools: ["EDA", "Matplotlib", "Seaborn", text("Structured cleanup", "تنظيف البيانات المنظمة")],
  },
] as const;

export const leadership = [
  {
    organization: "Google Developer Club · KAU",
    role: text("Vice President, Tech Department", "نائب رئيس القسم التقني"),
    period: text("2025–Present", "2025–الآن"),
    summary: text(
      "Managing technical operations, workshops and student-engagement initiatives while supporting project delivery and community events.",
      "إدارة العمليات التقنية وورش العمل ومبادرات تفاعل الطلاب، مع دعم تنفيذ المشاريع والفعاليات المجتمعية.",
    ),
  },
  {
    organization: "TechHub",
    role: text("Vice President, Tech Department", "نائب رئيس القسم التقني"),
    period: text("2025–Present", "2025–الآن"),
    summary: text(
      "Overseeing technical activities and events, managing the department and helping shape creative technical projects.",
      "الإشراف على الأنشطة والفعاليات التقنية، وإدارة القسم، والمساهمة في صياغة مشاريع تقنية إبداعية.",
    ),
  },
] as const;

export const awards = [
  {
    place: text("2nd", "الثاني"),
    year: "2024",
    title: "TechHub Capture The Flag",
    detail: text("Team PWN#D4", "فريق PWN#D4"),
  },
  {
    place: text("1st", "الأول"),
    year: "2025",
    title: "SAQIR Drone Challenge",
    detail: text(
      "Saudi Aerial Quadcopter Engineering Race",
      "سباق هندسة الطائرات الرباعية السعودي",
    ),
  },
  {
    place: text("1st", "الأول"),
    year: "2025",
    title: "GameOn Game Jam",
    detail: text("Savvy Program · Game: True Tree", "برنامج Savvy · لعبة True Tree"),
  },
] as const;

export const learning = [
  {
    id: "bsc",
    status: text("In progress", "قيد الدراسة"),
    title: text("BSc in Computer Science", "بكالوريوس علوم الحاسب"),
    institution: text("King Abdulaziz University", "جامعة الملك عبدالعزيز"),
    detail: text(
      "Current undergraduate study in computer science.",
      "دراسة جامعية حالية في علوم الحاسب.",
    ),
  },
  {
    id: "ejpt",
    status: text("In progress", "قيد الدراسة"),
    title: "eLearnSecurity Junior Penetration Tester (eJPT)",
    institution: text("Security training", "تدريب أمني"),
    detail: text(
      "Networking, penetration-testing methodology and reporting fundamentals.",
      "أساسيات الشبكات ومنهجية اختبار الاختراق وكتابة التقارير.",
    ),
  },
  {
    id: "kaust-ai",
    status: text("Advanced stage", "المرحلة المتقدمة"),
    title: text("KAUST AI Program", "برنامج الذكاء الاصطناعي في KAUST"),
    institution: "KAUST",
    detail: text(
      "Reached the program's advanced stage.",
      "وصل إلى المرحلة المتقدمة في البرنامج.",
    ),
  },
  {
    id: "cs50",
    status: text("Listed coursework", "مقرر مذكور في السيرة"),
    title: text("Harvard CS50", "Harvard CS50"),
    institution: text("Introduction to Computer Science", "مقدمة في علوم الحاسب"),
    detail: text(
      "The CV lists CS50 together with CryptoCo-py, Jawad's public Python command-line package.",
      "تذكر السيرة مقرر CS50 مع CryptoCo-py، حزمة جواد العامة المبنية بلغة Python لسطر الأوامر.",
    ),
  },
  {
    id: "racing-drone",
    status: text("Hands-on build", "بناء عملي"),
    title: text("Racing drone", "طائرة سباق مسيّرة"),
    institution: "Tech Misbah",
    detail: text(
      "Built and controlled a racing drone from scratch.",
      "بناء طائرة سباق مسيّرة والتحكم بها من الصفر.",
    ),
  },
] as const;
