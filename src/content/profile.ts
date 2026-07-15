import { text } from "./site";

export const hero = {
  eyebrow: text(
    "Computer Science · King Abdulaziz University",
    "علوم الحاسب · جامعة الملك عبدالعزيز",
  ),
  title: text(
    "From datasets to drones, I build systems that have to work.",
    "من البيانات إلى الطائرات المسيّرة، أبني أنظمة يجب أن تعمل فعلًا.",
  ),
  summary: text(
    "I am a Computer Science student in Jeddah, working across data analysis, software, cybersecurity and embedded systems. I learn by building, leading technical communities and competing under pressure.",
    "أنا طالب علوم حاسب في جدة، أعمل عند تقاطع تحليل البيانات وتطوير البرمجيات والأمن السيبراني والأنظمة المضمنة. أتعلم عبر البناء وقيادة المجتمعات التقنية والمنافسة تحت الضغط.",
  ),
  status: text("Student · Builder · Technical leader", "طالب في علوم الحاسب · مطوّر · قائد تقني"),
} as const;

export const proofPoints = [
  {
    value: "2×",
    label: text("First-place finishes", "فوزان بالمركز الأول"),
    detail: text("GameOn + SAQIR · 2025", "GameOn وSAQIR · 2025"),
  },
  {
    value: "2",
    label: text("Technical leadership roles", "منصبان في القيادة التقنية"),
    detail: text("Vice President · 2025–Present", "نائب رئيس · 2025–الآن"),
  },
  {
    value: "#2",
    label: text("Capture The Flag finish", "المركز الثاني في تحدي CTF"),
    detail: text("TechHub · PWN#D4 · 2024", "TechHub · فريق PWN#D4 · 2024"),
  },
] as const;

export const projects = [
  {
    id: "kau-gym",
    index: "01",
    kind: text("Product engineering", "هندسة المنتجات"),
    title: text("KAU Gym App", "تطبيق نادي الجامعة"),
    summary: text(
      "A web application for managing gym subscriptions and activity logs at King Abdulaziz University, maintained with a focus on faster code and a clearer user experience.",
      "تطبيق ويب لإدارة اشتراكات النادي وسجلات الاستخدام في جامعة الملك عبدالعزيز، مع صيانة ركزت على تحسين الكود ووضوح تجربة المستخدم.",
    ),
    bullets: [
      text("Subscription and logging workflows", "مسارات الاشتراك وتسجيل الاستخدام"),
      text("Performance and UX optimization", "تحسين الأداء وتجربة المستخدم"),
      text("Cross-functional delivery", "تنفيذ بالتعاون مع فرق متعددة التخصصات"),
    ],
    tags: [
      text("Web application", "تطبيق ويب"),
      text("Performance", "الأداء"),
      text("Product delivery", "تنفيذ المنتج"),
    ],
    visual: "platform",
  },
  {
    id: "cryptoco",
    index: "02",
    kind: text("Python · data API", "Python · واجهة بيانات"),
    title: text("CryptoCo-py", "CryptoCo-py"),
    summary: text(
      "A Python command-line project that turns CoinGecko market data into simple, scriptable queries and output that can be redirected into files.",
      "مشروع سطر أوامر بلغة Python يحول بيانات السوق من CoinGecko إلى استعلامات بسيطة قابلة للبرمجة، مع إمكانية توجيه النتائج إلى ملفات.",
    ),
    bullets: [
      text("Command-driven market queries", "استعلامات سوق عبر الأوامر"),
      text("CoinGecko API integration", "تكامل مع CoinGecko API"),
      text("Published Python package", "حزمة Python منشورة"),
    ],
    tags: [text("Python", "Python"), text("Typer", "Typer"), text("Requests", "Requests"), text("CLI", "سطر الأوامر")],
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
    index: "03",
    kind: text("Embedded systems · flight", "أنظمة مضمنة · طيران"),
    title: text("Racing Drone", "طائرة سباق مسيّرة"),
    summary: text(
      "A hands-on Tech Misbah build: assembling a racing drone from scratch and bringing its flight-control system under command.",
      "مشروع عملي ضمن Tech Misbah: بناء طائرة سباق مسيّرة من الصفر والتحكم بنظام الطيران الخاص بها.",
    ),
    bullets: [
      text("Built and controlled from scratch", "بناء وتحكم من الصفر"),
      text("Flight-control systems", "أنظمة التحكم بالطيران"),
      text("Embedded flight hardware", "عتاد طيران مضمن"),
    ],
    tags: [
      text("Embedded systems", "أنظمة مضمنة"),
      text("Robotics", "روبوتات"),
      text("Flight control", "تحكم بالطيران"),
    ],
    visual: "drone",
  },
] as const;

export const capabilities = [
  {
    code: "DATA",
    title: text("Data analysis", "تحليل البيانات"),
    summary: text(
      "Cleaning, exploratory analysis and visualization across structured and unstructured data.",
      "تنظيف البيانات والتحليل الاستكشافي والتصور البصري للبيانات المنظمة وغير المنظمة.",
    ),
    tools: ["Python", "Matplotlib", "Seaborn", "EDA"],
  },
  {
    code: "CODE",
    title: text("Software & APIs", "البرمجيات والواجهات"),
    summary: text(
      "Server-side logic, API development and performance-minded web application work.",
      "منطق الخادم وتطوير الواجهات البرمجية والعمل على تطبيقات ويب تراعي الأداء.",
    ),
    tools: ["Python", "Java", "C", text("API development", "تطوير الواجهات البرمجية")],
  },
  {
    code: "SEC",
    title: text("Security practice", "الممارسة الأمنية"),
    summary: text(
      "eJPT studies in progress, with practical networking and penetration-testing tools in Kali and Debian.",
      "دراسة eJPT مستمرة، مع ممارسة أدوات الشبكات واختبار الاختراق في بيئات Kali وDebian.",
    ),
    tools: ["Nmap", "Wireshark", "Burp Suite", "Netcat"],
  },
  {
    code: "EDGE",
    title: text("Embedded & robotics", "الأنظمة المضمنة والروبوتات"),
    summary: text(
      "Microcontrollers, drone building and flight-control systems that connect code to the physical world.",
      "متحكمات دقيقة وبناء طائرات مسيّرة وأنظمة تحكم تربط البرمجيات بالعالم المادي.",
    ),
    tools: ["Arduino", "ESP32", "Robotics", "Flight control"],
  },
  {
    code: "PLAY",
    title: text("Games & interaction", "الألعاب والتفاعل"),
    summary: text(
      "Game development with Godot and GDScript, tested under the time pressure of a competitive game jam.",
      "تطوير الألعاب باستخدام Godot وGDScript، مع تجربة عملية تحت ضغط الوقت في تحدٍ تنافسي لصناعة الألعاب.",
    ),
    tools: ["Godot", "GDScript", "Lua", text("Game jam", "تحدي صناعة ألعاب")],
  },
  {
    code: "OPS",
    title: text("Linux & tooling", "Linux والأدوات"),
    summary: text(
      "Command-line work, scripting and system-level problem solving across Linux environments.",
      "العمل عبر سطر الأوامر والبرمجة النصية وحل المشكلات على مستوى النظام في بيئات Linux.",
    ),
    tools: ["Linux", "Bash", "Kali", "Debian"],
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
    place: text("1st", "الأول"),
    year: "2025",
    title: "GameOn Game Jam",
    detail: text("Savvy Program · Game: True Tree", "برنامج Savvy · لعبة True Tree"),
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
    place: text("2nd", "الثاني"),
    year: "2024",
    title: "TechHub Capture The Flag",
    detail: text("Team PWN#D4", "فريق PWN#D4"),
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
