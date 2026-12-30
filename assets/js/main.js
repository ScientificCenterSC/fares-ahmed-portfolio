/* ==========================================================================
   FARES AHMED KHALF ALLAH — BILINGUAL INTERACTIVE PORTFOLIO ENGINE
   Arabic RTL (Default) + English LTR | On-Demand Drive Video Player | Filters
   ========================================================================== */

(function () {
  "use strict";

  const STORAGE_KEY = "fares_portfolio_lang";

  const CATEGORY_LABELS = {
    all: { ar: "الكل", en: "All Work" },
    "video-editing": { ar: "مونتاج فيديو", en: "Video Editing" },
    "motion-graphics": { ar: "موشن جرافيك", en: "Motion Graphics" },
    "graphic-design": { ar: "تصميم جرافيك", en: "Graphic Design" },
    advertisements: { ar: "إعلانات تجارية", en: "Advertisements" },
    "social-media": { ar: "محتوى سوشيال ميديا", en: "Social Media Content" },
    promotional: { ar: "فيديوهات ترويجية", en: "Promotional Videos" }
  };

  const I18N = {
    ar: {
      metaTitle: "فارس أحمد خلف الله | مونتير فيديو ومصمم موشن جرافيك وجرافيك",
      metaDesc: "معرض الأعمال الرسمي والسيرة الذاتية لـ فارس أحمد خلف الله — مونتير فيديو، مصمم موشن جرافيك، ومصمم جرافيك متخصص في السرد القصصي البصري والإنتاج الإبداعي.",
      brandName: "فارس أحمد خلف الله",
      navShowreel: "العرض المرئي",
      navFeatured: "أبرز الأعمال",
      navGallery: "معرض الفيديو",
      navAbout: "عني",
      navExperience: "الخبرات",
      navSkills: "المهارات",
      navContact: "تواصل",
      langSwitchLabel: "English",
      heroKicker: "CREATIVE PORTFOLIO • VIDEO & MOTION PRODUCTION",
      heroName: "فارس أحمد خلف الله",
      heroRole: "مونتير فيديو  |  مصمم موشن جرافيك  |  مصمم جرافيك",
      heroIntro: "أحوّل الأفكار والملخصات التسويقية إلى قصص بصرية نابضة بالحياة ترفع التفاعل وتبني الهوية. خبرة عملية مع مؤسسات إبداعية وأكثر من 20 عميلاً في إنتاج الإعلانات التجارية، العروض الترويجية، ومحتوى منصات التواصل الاجتماعي.",
      ctaViewWork: "استعراض أعمالي",
      ctaContact: "تواصل معي",
      ctaCvAr: "تحميل السيرة الذاتية (عربي PDF)",
      ctaCvEn: "تحميل السيرة الذاتية (English PDF)",
      metric1Val: "+35",
      metric1Label: "إنتاج فيديو إبداعي موثق",
      metric2Val: "+20",
      metric2Label: "عميل وعلامة تجارية",
      metric3Val: "Top 10",
      metric3Label: "عالمياً في Red Bull Basement",
      portraitTitle: "فارس أحمد خلف الله",
      portraitSub: "بني سويف، مصر • مونتاج وموشن جرافيك",

      showreelIndex: "01 / FEATURED SHOWREEL",
      showreelTitle: "العرض البصري المختار (Showreel)",
      showreelSubtitle: "شاهد نماذج مباشرة من أقوى الإنتاجات الترويجية، الافتتاحيات المتحركة، والأفلام الإعلانية داخل الموقع.",
      showreelPlayBtn: "تشغيل العرض الآن",
      showreelSelectHeading: "اختر عرضاً للمشاهدة المباشرة",
      showreelDriveNote: "يعمل المشغل مباشرة عبر البث السحابي عالي الجودة مع إمكانية الفتح في نافذة مستقلة.",
      openOnDrive: "فتح في Google Drive",

      featuredIndex: "02 / FLAGSHIP PRODUCTIONS",
      featuredTitle: "أبرز المشاريع المختارة",
      featuredSubtitle: "ستة أعمال رئيسية تمثل التنوع بين الموشن جرافيك، الأفلام الترويجية، الإعلانات التجارية، والبروموهات التعليمية.",

      galleryIndex: "03 / COMPLETE VIDEO GALLERY",
      galleryTitle: "مكتبة الفيديو والأعمال الإبداعية (35 مشروعاً)",
      gallerySubtitle: "تصفح الأعمال حسب التخصص أو ابحث باسم العميل، وشاهد أي فيديو مباشرة داخل المنصة.",
      searchPlaceholder: "ابحث باسم المشروع أو العميل...",
      showAllBtn: "عرض كافة المشاريع (35 مشروعاً)",
      showLessBtn: "عرض عدد أقل",
      noResults: "لا توجد مشاريع مطابقة لبحثك حالياً.",
      watchProject: "مشاهدة الفيديو",

      aboutIndex: "04 / ABOUT & CREATIVE IDENTITY",
      aboutTitle: "نبذة عني وفلسفة العمل الإبداعي",
      aboutSubtitle: "مزيج بين الدراسة الأكاديمية في نظم المعلومات، الحس الفني البصري، والقيادة الميدانية في بيئة الابتكار.",
      aboutP1: "أنا فارس أحمد خلف الله، مونتير فيديو ومصمم موشن جرافيك وجرافيك من بني سويف، مصر. أؤمن بأن المونتاج الاحترافي يتجاوز مجرد تقطيع المشاهد؛ إنه هندسة للإيقاع والشعور تقود المشاهد من اللحظة الأولى وحتى الرسالة النهائية.",
      aboutP2: "عملت مع مؤسسات وفرق إبداعية مثل المركز العلمي (Scientific Center)، وستريم زون (Stream Zone)، وشركة داش (Dash Company)، إلى جانب تقديم أكثر من 35 مشروعاً مرئياً لأكثر من 20 عميلاً في قطاعات التعليم، المطاعم، التجزئة، العقارات، والسياحة.",
      aboutP3: "إلى جانب عملي الإبداعي، ساهمت كمنسق برامج في مركز إبداع مصر الرقمية (Creativa Hub Beni-Suef) في تنظيم هاكاثونات وفعاليات كبرى، وقُدت مجتمع Free Knowledge Hub (+1,600 عضو)، ووصلت ضمن أفضل 10 فرق عالمياً في مسابقة Red Bull Basement.",
      aboutCard1Title: "سرد قصصي عالي الاحتفاظ",
      aboutCard1Text: "بناء خطاف بصري (Visual Hook) مدروس في أول 3 ثوانٍ مع إيقاع صوتي وحركي يحافظ على انتباه المشاهد.",
      aboutCard2Title: "هوية بصرية وتايبوجرافي متقن",
      aboutCard2Text: "توظيف تحريك النصوص العربية، تناسق الألوان، والتكوين الجرافيكي لخدمة الرسالة التسويقية بوضوح.",
      aboutCard3Title: "انضباط والتزام بالمواعيد",
      aboutCard3Text: "تنظيم دقيق لمراحل ما بعد الإنتاج يضمن تسليم المشاريع بأعلى جودة ضمن الجداول الزمنية المحددة.",
      aboutCard4Title: "نسختان للسيرة الذاتية (A4)",
      aboutCard4Text: "سيرة ذاتية احترافية من صفحة واحدة بتصميم CV Flow Basic متاحة للتحميل الفوري بالعربية والإنجليزية.",

      expIndex: "05 / CAREER, EDUCATION & ACTIVITIES",
      expTitle: "الخبرات المهنية والمسار الأكاديمي",
      expSubtitle: "سجل عملي يجمع بين الإنتاج البصري للمؤسسات، العمل الحر، التعليم الجامعي، والأنشطة الطلابية.",
      expColTitle: "الخبرات المهنية",
      exp1Org: "المركز العلمي (Scientific Center)",
      exp1Date: "مايو 2026 – حتى الآن",
      exp1Role: "إنتاج ومونتاج الفيديو والمحتوى البصري",
      exp1B1: "إنتاج ومونتاج سلسلة فيديوهات تعليمية وترويجية متكاملة بدءاً من تقطيع المشاهد وحتى معالجة الألوان ومزامنة الصوت.",
      exp1B2: "صياغة محتوى بصري قصصي يعزز الهوية المؤسسية ويرفع تفاعل الجمهور عبر المنصات الرقمية.",
      exp2Org: "ستريم زون (Stream Zone)",
      exp2Date: "يناير 2026 – حتى الآن",
      exp2Role: "مونتاج الفيديو وتصميم الموشن جرافيك",
      exp2B1: "تنفيذ فيديوهات الافتتاح الرسمية والعروض الترويجية بإيقاع بصري سريع وانتقالات متحركة احترافية.",
      exp2B2: "توظيف التايبوجرافي المتحرك والمؤثرات الصوتية والبصرية لرفع معدل الاحتفاظ بالمشاهدين.",
      exp3Org: "شركة داش (Dash Company)",
      exp3Date: "أكتوبر 2025 – نوفمبر 2026",
      exp3Role: "مونتاج الفيديو وصناعة المحتوى الإبداعي",
      exp3B1: "التعاون مع فرق العمل الإبداعية لتنفيذ فيديوهات تسويقية وتصاميم رقمية متوافقة مع أهداف الحملات الإعلانية.",
      exp3B2: "الحفاظ على اتساق الهوية البصرية وجودة الإخراج الفني للمشاريع ضمن جداول تسليم دقيقة.",
      exp4Org: "العمل الحر – مونتاج الفيديو والتصميم الجرافيكي",
      exp4Date: "+20 عميل",
      exp4Role: "منتج محتوى بصري مستقل — إعلانات تجارية، تعليم، وسوشيال ميديا",
      exp4B1: "تنفيذ وتسليم أكثر من 35 مشروع فيديو إبداعي لأكثر من 20 عميلاً في قطاعات التعليم، المطاعم، التجزئة، العقارات، والسياحة.",
      exp4B2: "إدارة مراحل ما بعد الإنتاج بالكامل من بناء الفكرة والإيقاع البصري إلى تحريك النصوص وتصدير النسخ النهائية.",

      eduLabel: "التعليم الأكاديمي",
      eduTitle: "جامعة بني سويف – كلية الآداب",
      eduMeta: "درجة الليسانس / البكالوريوس في الآداب (نظم المعلومات والأرشيف الإلكتروني) • دفعة 2026",
      eduGrade: "التقدير العام: جيد جداً",

      extraLabel: "الأنشطة الطلابية والتطوعية",
      extraTitle: "المشاركة الطلابية والقيادة المجتمعية",
      extraYlyRole: "منظم فعاليات وأنشطة شبابية",
      extraEnactusRole: "عضو نشاط طلابي وعمل جماعي",
      extraRallyRole: "مدرب ريادة أعمال ونماذج أعمال",
      extraIeeeRole: "مدرب ومنسق ورش عمل",
      extraImpact: "منسق برامج في كرياتيفا بني سويف (تنظيم هاكاثون الصناعة الذكية وNext Gen) • قائد مجتمع Free Knowledge Hub (+1,600 عضو) • ضمن أفضل 10 عالمياً في مسابقة Red Bull Basement.",

      trainLabel: "التدريب المهني والمسارات التدريبية",
      trainTitle: "مركز إبداع مصر الرقمية – كرياتيفا (Creativa Hub)",
      trainVerified: "خبرة ميدانية موثقة: تنسيق وإدارة الورش التدريبية، فعاليات الابتكار الرقمي، وبرامج العمل الحر في Creativa Hub Beni-Suef.",
      trainTracks: "مسارات التطوير المهني للإعلام الرقمي (مسارات مستمرة ومستهدفة): مونتاج الفيديو وصناعة المحتوى الرقمي • الموشن جرافيك والمؤثرات البصرية • التصميم الجرافيكي والاتصال البصري.",

      skillsIndex: "06 / CAPABILITIES & TOOLKIT",
      skillsTitle: "المهارات التقنية والشخصية",
      skillsSubtitle: "منظومة متكاملة من المهارات الفنية في المونتاج والموشن والتصميم، مدعومة بمهارات تواصل وتنظيم عالية.",
      skCat1Title: "مونتاج الفيديو (Video Editing)",
      skCat2Title: "الموشن جرافيك (Motion Graphics)",
      skCat3Title: "التصميم الجرافيكي (Graphic Design)",
      skCat4Title: "الإنتاج الإبداعي (Creative Production)",
      skToolsTitle: "البرامج وأدوات الإنتاج الموثقة",
      skSoftTitle: "المهارات الشخصية والمهنية (Soft Skills)",

      contactIndex: "07 / DIRECT CONTACT",
      contactTitle: "لنصنع مشروعك البصري القادم",
      contactSubtitle: "متاح للتعاون في مشاريع مونتاج الفيديو، الموشن جرافيك، الإعلانات التجارية، وصناعة المحتوى الإبداعي.",
      contactWhatsAppBtn: "تواصل عبر واتساب الآن",
      contactPhoneLabel: "رقم الهاتف",
      contactWaLabel: "واتساب مباشر",
      contactEmailLabel: "البريد الإلكتروني",
      contactLocLabel: "الموقع",
      contactLocVal: "بني سويف، مصر",

      modalLoading: "جاري تحميل مشغل الفيديو عالي الجودة...",
      modalContributionLabel: "المساهمة الإبداعية:",
      modalClientLabel: "العميل / الجهة:",
      modalCloseAria: "إغلاق مشغل الفيديو",
      footerRights: "جميع الحقوق محفوظة © 2026 فارس أحمد خلف الله — مونتير فيديو ومصمم موشن جرافيك وجرافيك."
    },

    en: {
      metaTitle: "Fares Ahmed Khalf Allah | Video Editor, Motion Graphics Artist & Graphic Designer",
      metaDesc: "Official creative portfolio and one-page CV of Fares Ahmed Khalf Allah — Video Editor, Motion Graphics Artist, and Graphic Designer specializing in visual storytelling.",
      brandName: "Fares Ahmed Khalf",
      navShowreel: "Showreel",
      navFeatured: "Featured",
      navGallery: "Video Gallery",
      navAbout: "About",
      navExperience: "Experience",
      navSkills: "Skills",
      navContact: "Contact",
      langSwitchLabel: "العربية",
      heroKicker: "CREATIVE PORTFOLIO • VIDEO & MOTION PRODUCTION",
      heroName: "Fares Ahmed Khalf Allah",
      heroRole: "Video Editor  |  Motion Graphics Artist  |  Graphic Designer",
      heroIntro: "Transforming concepts and marketing briefs into high-retention visual stories. Experienced across creative teams, organizations, and 20+ freelance clients delivering commercial ads, brand showreels, motion graphics, and short-form social campaigns.",
      ctaViewWork: "View My Work",
      ctaContact: "Contact Me",
      ctaCvAr: "Download Arabic CV (PDF)",
      ctaCvEn: "Download English CV (PDF)",
      metric1Val: "35+",
      metric1Label: "Verified Video Productions",
      metric2Val: "20+",
      metric2Label: "Clients & Brand Campaigns",
      metric3Val: "Top 10",
      metric3Label: "Globally in Red Bull Basement",
      portraitTitle: "Fares Ahmed Khalf Allah",
      portraitSub: "Beni Suef, Egypt • Video & Motion Artist",

      showreelIndex: "01 / FEATURED SHOWREEL",
      showreelTitle: "Featured Production Showreel",
      showreelSubtitle: "Watch flagship brand launches, widescreen promotional films, and motion productions directly inside the portfolio.",
      showreelPlayBtn: "Play Featured Reel",
      showreelSelectHeading: "Select a Highlight Reel",
      showreelDriveNote: "Streamed on-demand in HD with direct Google Drive backup playback.",
      openOnDrive: "Open in Google Drive",

      featuredIndex: "02 / FLAGSHIP PRODUCTIONS",
      featuredTitle: "Featured Creative Projects",
      featuredSubtitle: "Six signature productions spanning motion graphics, brand showreels, commercial ads, and educational campaigns.",

      galleryIndex: "03 / COMPLETE VIDEO GALLERY",
      galleryTitle: "Interactive Video Gallery (35 Projects)",
      gallerySubtitle: "Filter by creative discipline or search by client/brand, and play any project directly inside the cinema viewer.",
      searchPlaceholder: "Search by project title or client...",
      showAllBtn: "Show All 35 Projects",
      showLessBtn: "Show Fewer Projects",
      noResults: "No projects match your current filter or search.",
      watchProject: "Watch Project",

      aboutIndex: "04 / ABOUT & CREATIVE IDENTITY",
      aboutTitle: "About Me & Creative Philosophy",
      aboutSubtitle: "Combining academic training in Information Systems, visual storytelling craft, and hands-on ecosystem leadership.",
      aboutP1: "I am Fares Ahmed Khalf Allah, a Video Editor, Motion Graphics Artist, and Graphic Designer based in Beni Suef, Egypt. Great editing goes far beyond cutting clips—it is the architecture of rhythm, emotion, and visual clarity that holds attention from the first frame to the final call-to-action.",
      aboutP2: "I have collaborated with organizations and creative teams including Scientific Center, Stream Zone, and Dash Company, while independently delivering 35+ creative video productions for more than 20 clients across education, F&B, retail, real estate, and travel.",
      aboutP3: "Alongside creative production, I served as Program Coordinator at Creativa Innovation Hub Beni-Suef organizing major hackathons and workshops, led the 1,600+ member Free Knowledge Hub community, and reached the Global Top 10 in the Red Bull Basement competition.",
      aboutCard1Title: "High-Retention Storytelling",
      aboutCard1Text: " deliberate 3-second visual hooks paired with rhythmic sound and motion pacing built to maximize viewer retention.",
      aboutCard2Title: "Motion & Graphic Precision",
      aboutCard2Text: "Kinetic typography, cohesive color theory, and clean layout composition tailored to every brand's identity.",
      aboutCard3Title: "Reliable Post-Production",
      aboutCard3Text: "Structured editing pipelines ensuring consistent visual quality and on-time delivery under tight deadlines.",
      aboutCard4Title: "Bilingual One-Page CVs",
      aboutCard4Text: "Print-ready, ATS-friendly A4 CVs in the CV Flow Basic two-column format available in both Arabic and English.",

      expIndex: "05 / CAREER, EDUCATION & ACTIVITIES",
      expTitle: "Experience, Education & Leadership",
      expSubtitle: "A verified track record across creative organizations, freelance production, university achievement, and student leadership.",
      expColTitle: "Professional Experience",
      exp1Org: "Scientific Center",
      exp1Date: "May 2026 – Present",
      exp1Role: "Creative Video Production & Visual Content",
      exp1B1: "Produce multi-part educational and promotional videos from raw timeline cutting to color grading and audio polish.",
      exp1B2: "Craft structured visual narratives and branded social media reels tailored to student and community engagement.",
      exp2Org: "Stream Zone",
      exp2Date: "January 2026 – Present",
      exp2Role: "Video Editing & Motion Graphics Production",
      exp2B1: "Edit official brand opening sequences, promotional showreels, and fast-paced digital content with dynamic transitions.",
      exp2B2: "Integrate animated typography, visual effects, and rhythmic sound design to maximize viewer retention.",
      exp3Org: "Dash Company",
      exp3Date: "October 2025 – November 2026",
      exp3Role: "Creative Video Editing & Digital Media",
      exp3B1: "Collaborated within creative teams to deliver promotional video edits and visual marketing assets on tight schedules.",
      exp3B2: "Maintained visual consistency across campaign deliverables through clean layout composition and color treatment.",
      exp4Org: "Freelance Video Editing & Graphic Design",
      exp4Date: "20+ Clients",
      exp4Role: "Independent Creative Producer — Commercial, Educational & Social Media",
      exp4B1: "Delivered 35+ creative video projects for 20+ clients across education, F&B, retail, real estate, and travel sectors.",
      exp4B2: "Managed end-to-end production including concept pacing, kinetic Arabic captions, sound effects, and platform mastering.",

      eduLabel: "Education",
      eduTitle: "Beni Suef University – Faculty of Arts",
      eduMeta: "Bachelor's Degree in Arts (Information Systems & Electronic Archives) • Class of 2026",
      eduGrade: "Academic Grade: Very Good",

      extraLabel: "Extracurricular Activities & Student Organizations",
      extraTitle: "Student Involvement & Community Leadership",
      extraYlyRole: "Event & Youth Activity Organizer",
      extraEnactusRole: "Student Organization Member",
      extraRallyRole: "Entrepreneurship & BMC Trainer",
      extraIeeeRole: "Workshop Trainer & Coordinator",
      extraImpact: "Program Coordinator at Creativa Hub Beni-Suef (Smart Industry & Next Gen Hackathons) • Community Lead at Free Knowledge Hub (1,600+ members) • Global Top 10 Finalist in Red Bull Basement.",

      trainLabel: "Professional Training & Certifications",
      trainTitle: "Creativa Innovation Hub (MCIT / TIEC)",
      trainVerified: "Verified Practical Ecosystem Experience: Coordinated technical workshops, digital innovation events, and freelancing readiness sessions at Creativa Hub Beni-Suef.",
      trainTracks: "Creative Media Professional Learning Paths (Ongoing & Targeted Tracks): Video Editing & Digital Content Creation • Motion Graphics & Visual Effects • Graphic Design & Visual Communication.",

      skillsIndex: "06 / CAPABILITIES & TOOLKIT",
      skillsTitle: "Technical & Soft Skills",
      skillsSubtitle: "Comprehensive capabilities across post-production, motion design, and graphic composition paired with disciplined collaboration.",
      skCat1Title: "Video Editing",
      skCat2Title: "Motion Graphics",
      skCat3Title: "Graphic Design",
      skCat4Title: "Creative Production",
      skToolsTitle: "Verified Software & Workflow Tools",
      skSoftTitle: "Professional Soft Skills",

      contactIndex: "07 / DIRECT CONTACT",
      contactTitle: "Let's Build Your Next Visual Story",
      contactSubtitle: "Available for video editing, motion graphics, commercial ads, and creative content production.",
      contactWhatsAppBtn: "Message on WhatsApp",
      contactPhoneLabel: "Phone Number",
      contactWaLabel: "Direct WhatsApp",
      contactEmailLabel: "Email Address",
      contactLocLabel: "Location",
      contactLocVal: "Beni Suef, Egypt",

      modalLoading: "Loading HD video stream...",
      modalContributionLabel: "Creative Contribution:",
      modalClientLabel: "Client / Brand:",
      modalCloseAria: "Close video player",
      footerRights: "© 2026 Fares Ahmed Khalf Allah — Video Editor, Motion Graphics Artist & Graphic Designer."
    }
  };

  const SKILL_DATA = {
    videoEditing: {
      ar: ["قص وتقطيع المشاهد", "التحرير الزمني (Timeline)", "الانتقالات الاحترافية", "تصحيح الألوان", "تدريج الألوان السينمائي", "مزامنة الصوت", "المؤثرات الصوتية (Sound Design)", "مونتاج الفيديوهات القصيرة", "إنتاج فيديوهات السوشيال ميديا", "الريندر والتصدير عالي الجودة"],
      en: ["Video Cutting & Trimming", "Timeline Editing", "Seamless Transitions", "Color Correction", "Color Grading", "Audio Synchronization", "Sound Design", "Short-Form Video Editing", "Social Media Video Production", "Video Rendering & Exporting"]
    },
    motionGraphics: {
      ar: ["تصميم الحركة (Motion Design)", "التحريك عبر Keyframes", "تحريك النصوص", "الانتقالات المتحركة", "المؤثرات البصرية (VFX)", "تحريك الشعارات", "التايبوجرافي المتحرك", "السرد البصري المتحرك"],
      en: ["Motion Design", "Keyframe Animation", "Text Animation", "Animated Transitions", "Visual Effects (VFX)", "Logo Animation", "Animated Typography", "Motion-Based Storytelling"]
    },
    graphicDesign: {
      ar: ["التكوين البصري", "التايبوجرافي", "نظرية الألوان", "تصميمات السوشيال ميديا", "الإعلانات الإبداعية", "عناصر الهوية البصرية", "دمج ومعالجة الصور", "تنسيق التخطيطات (Layout)"],
      en: ["Visual Composition", "Typography", "Color Theory", "Social Media Designs", "Advertising Creatives", "Branding Elements", "Image Manipulation", "Layout Design"]
    },
    creativeProduction: {
      ar: ["السرد القصصي البصري", "تطوير الأفكار الإبداعية", "تخطيط المحتوى", "الاتصال البصري", "التوجيه الإبداعي", "إنتاج الوسائط الرقمية"],
      en: ["Visual Storytelling", "Creative Concept Development", "Content Planning", "Visual Communication", "Creative Direction", "Digital Media Production"]
    },
    tools: {
      ar: [
        "CapCut — المونتاج الزمني، التحريك بـ Keyframes، المؤثرات وتصدير المنصات",
        "منظومة المونتاج غير الخطي ومعالجة الصوت والألوان (NLE Post-Production)",
        "Microsoft Office & Google Workspace — تخطيط المحتوى، السكريبتات، والتسليم السحابي"
      ],
      en: [
        "CapCut — Timeline NLE, Keyframe Motion, Visual FX & Multi-Platform Mastering",
        "Digital Post-Production Pipeline — Audio Sync, Color Grading & Graphic Overlays",
        "Microsoft Office & Google Workspace — Scripting, Content Schedules & Cloud Delivery"
      ]
    },
    softSkills: {
      ar: ["التفكير الإبداعي", "الدقة والاهتمام بالتفاصيل", "إدارة الوقت", "الالتزام بالمواعيد النهائية", "التواصل الفعال مع العملاء", "العمل الجماعي والتعاون", "حل المشكلات الإبداعي", "سرعة التكيف والمرونة", "العمل تحت الضغط", "التعلم الذاتي المستمر", "التنظيم والتخطيط", "تحمل المسؤولية"],
      en: ["Creative Thinking", "Attention to Detail", "Time Management", "Meeting Deadlines", "Client Communication", "Teamwork & Collaboration", "Creative Problem-Solving", "Adaptability & Flexibility", "Working Under Pressure", "Continuous Self-Learning", "Organization & Planning", "Responsibility"]
    }
  };

  const SHOWREEL_IDS = ["stream-opening", "itqan", "scientific-center-main"];

  let currentLang = "ar";
  let activeCategory = "all";
  let searchQuery = "";
  let showAllGallery = false;
  let activeShowreelId = "stream-opening";

  const projects = window.PORTFOLIO_PROJECTS || [];

  // Safe initial language lookup (Arabic is default)
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "en" || saved === "ar") {
      currentLang = saved;
    }
  } catch (_) {
    currentLang = "ar";
  }

  function getProjectById(id) {
    return projects.find((p) => p.id === id) || projects[0];
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderSkillClouds() {
    const map = [
      ["skills-video-editing", SKILL_DATA.videoEditing[currentLang]],
      ["skills-motion-graphics", SKILL_DATA.motionGraphics[currentLang]],
      ["skills-graphic-design", SKILL_DATA.graphicDesign[currentLang]],
      ["skills-creative-prod", SKILL_DATA.creativeProduction[currentLang]],
      ["skills-tools-list", SKILL_DATA.tools[currentLang]],
      ["skills-soft-list", SKILL_DATA.softSkills[currentLang]]
    ];
    map.forEach(([elId, items]) => {
      const container = document.getElementById(elId);
      if (!container) return;
      container.innerHTML = items
        .map((item) => `<span class="skill-tag">${escapeHtml(item)}</span>`)
        .join("");
    });
  }

  function renderShowreelSpotlight() {
    const item = getProjectById(activeShowreelId);
    if (!item) return;

    const posterEl = document.getElementById("showreel-poster-img");
    const titleEl = document.getElementById("showreel-current-title");
    const descEl = document.getElementById("showreel-current-desc");
    const driveLinkEl = document.getElementById("showreel-drive-link");
    const iframeWrap = document.getElementById("showreel-iframe-wrap");
    const tabsContainer = document.getElementById("showreel-tabs");

    // Reset active playback when switching tabs or language
    if (iframeWrap) {
      iframeWrap.classList.remove("is-playing");
      iframeWrap.innerHTML = "";
    }

    if (posterEl) {
      posterEl.src = item.thumb;
      posterEl.alt = item.title[currentLang];
    }
    if (titleEl) titleEl.textContent = item.title[currentLang];
    if (descEl) descEl.textContent = item.description[currentLang];
    if (driveLinkEl) {
      driveLinkEl.href = `https://drive.google.com/file/d/${item.driveId}/view`;
    }

    if (tabsContainer) {
      tabsContainer.innerHTML = SHOWREEL_IDS.map((id) => {
        const p = getProjectById(id);
        if (!p) return "";
        const isActive = p.id === activeShowreelId ? "active" : "";
        const catLabel = (CATEGORY_LABELS[p.category] || CATEGORY_LABELS.all)[currentLang];
        return `
          <button type="button" class="showreel-tab ${isActive}" data-reel-id="${escapeHtml(p.id)}">
            <div>
              <span class="showreel-tab-title">${escapeHtml(p.title[currentLang])}</span>
              <span class="showreel-tab-meta">${escapeHtml(catLabel)}</span>
            </div>
            <span class="ltr-num" style="font-size:0.75rem;color:var(--accent-amber);">${escapeHtml(p.resolution)}</span>
          </button>
        `;
      }).join("");

      tabsContainer.querySelectorAll(".showreel-tab").forEach((btn) => {
        btn.addEventListener("click", () => {
          activeShowreelId = btn.getAttribute("data-reel-id");
          renderShowreelSpotlight();
        });
      });
    }
  }

  function playInlineShowreel() {
    const item = getProjectById(activeShowreelId);
    const iframeWrap = document.getElementById("showreel-iframe-wrap");
    if (!item || !iframeWrap) return;
    iframeWrap.classList.add("is-playing");
    iframeWrap.innerHTML = `
      <iframe
        src="https://drive.google.com/file/d/${encodeURIComponent(item.driveId)}/preview"
        allow="autoplay; encrypted-media; fullscreen"
        allowfullscreen
        title="${escapeHtml(item.title[currentLang])}"
      ></iframe>
    `;
  }

  function createProjectCardHTML(project) {
    const catLabel = (CATEGORY_LABELS[project.category] || CATEGORY_LABELS.all)[currentLang];
    const watchText = I18N[currentLang].watchProject;
    return `
      <article
        class="project-card"
        tabindex="0"
        role="button"
        aria-label="${escapeHtml(watchText + ": " + project.title[currentLang])}"
        data-project-id="${escapeHtml(project.id)}"
      >
        <div class="project-thumb-wrap">
          <span class="project-badge-top">${escapeHtml(catLabel)}</span>
          <img
            src="${escapeHtml(project.thumb)}"
            alt="${escapeHtml(project.title[currentLang])}"
            loading="lazy"
            decoding="async"
          />
          <span class="project-play-pill" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><polygon points="6 3 20 12 6 21 6 3"></polygon></svg>
          </span>
          <span class="project-spec-tag">${escapeHtml(project.duration)} • ${escapeHtml(project.resolution)}</span>
        </div>
        <div class="project-body">
          <span class="project-client">${escapeHtml(project.client[currentLang])}</span>
          <h3 class="project-title">${escapeHtml(project.title[currentLang])}</h3>
          <p class="project-desc">${escapeHtml(project.description[currentLang])}</p>
          <p class="project-contrib">${escapeHtml(project.contribution[currentLang])}</p>
        </div>
      </article>
    `;
  }

  function bindCardClicks(container) {
    if (!container) return;
    container.querySelectorAll(".project-card").forEach((card) => {
      const id = card.getAttribute("data-project-id");
      card.addEventListener("click", () => openVideoModal(id));
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openVideoModal(id);
        }
      });
    });
  }

  function renderFeaturedProjects() {
    const grid = document.getElementById("featured-projects-grid");
    if (!grid) return;
    const featured = projects.filter((p) => p.featured);
    grid.innerHTML = featured.map(createProjectCardHTML).join("");
    bindCardClicks(grid);
  }

  function getCategoryCount(catKey) {
    if (catKey === "all") return projects.length;
    return projects.filter((p) => p.category === catKey || (p.tags && p.tags.includes(catKey))).length;
  }

  function renderFilterChips() {
    const bar = document.getElementById("gallery-filter-bar");
    if (!bar) return;
    const keys = ["all", "video-editing", "motion-graphics", "graphic-design", "advertisements", "social-media", "promotional"];
    bar.innerHTML = keys
      .map((key) => {
        const activeClass = key === activeCategory ? "active" : "";
        const label = CATEGORY_LABELS[key][currentLang];
        const count = getCategoryCount(key);
        return `
          <button type="button" class="filter-chip ${activeClass}" data-filter="${key}" id="filter-btn-${key}">
            <span>${escapeHtml(label)}</span>
            <span class="filter-count">(${count})</span>
          </button>
        `;
      })
      .join("");

    bar.querySelectorAll(".filter-chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        activeCategory = chip.getAttribute("data-filter");
        renderFilterChips();
        renderGalleryProjects();
      });
    });
  }

  function renderGalleryProjects() {
    const grid = document.getElementById("gallery-projects-grid");
    const toggleBtn = document.getElementById("gallery-toggle-all-btn");
    if (!grid) return;

    const q = searchQuery.trim().toLowerCase();
    const filtered = projects.filter((p) => {
      const matchesCat =
        activeCategory === "all" ||
        p.category === activeCategory ||
        (p.tags && p.tags.includes(activeCategory));

      if (!matchesCat) return false;
      if (!q) return true;

      const haystack = [
        p.title.ar,
        p.title.en,
        p.client.ar,
        p.client.en,
        p.description.ar,
        p.description.en,
        p.contribution.ar,
        p.contribution.en
      ]
        .join(" ")
        .toLowerCase();

      return haystack.includes(q);
    });

    if (filtered.length === 0) {
      grid.innerHTML = `<p style="grid-column:1/-1;text-align:center;padding:2.5rem;color:var(--text-secondary);">${escapeHtml(I18N[currentLang].noResults)}</p>`;
      if (toggleBtn) toggleBtn.style.display = "none";
      return;
    }

    const isFilteredView = activeCategory !== "all" || q.length > 0;
    const limit = isFilteredView || showAllGallery ? filtered.length : 12;
    const visibleItems = filtered.slice(0, limit);

    grid.innerHTML = visibleItems.map(createProjectCardHTML).join("");
    bindCardClicks(grid);

    if (toggleBtn) {
      if (isFilteredView || filtered.length <= 12) {
        toggleBtn.style.display = "none";
      } else {
        toggleBtn.style.display = "inline-flex";
        toggleBtn.textContent = showAllGallery
          ? I18N[currentLang].showLessBtn
          : I18N[currentLang].showAllBtn;
      }
    }
  }

  // Video Modal Controller
  function openVideoModal(projectId) {
    const project = getProjectById(projectId);
    const modal = document.getElementById("video-modal");
    const playerContainer = document.getElementById("modal-iframe-target");
    const spinner = document.getElementById("modal-loading-spinner");
    const catEl = document.getElementById("modal-project-cat");
    const titleEl = document.getElementById("modal-project-title");
    const clientEl = document.getElementById("modal-project-client");
    const descEl = document.getElementById("modal-project-desc");
    const contribEl = document.getElementById("modal-project-contrib");
    const driveBtn = document.getElementById("modal-drive-fallback");

    if (!project || !modal || !playerContainer) return;

    const catLabel = (CATEGORY_LABELS[project.category] || CATEGORY_LABELS.all)[currentLang];
    if (catEl) catEl.textContent = `${catLabel} • ${project.resolution}`;
    if (titleEl) titleEl.textContent = project.title[currentLang];
    if (clientEl) clientEl.textContent = project.client[currentLang];
    if (descEl) descEl.textContent = project.description[currentLang];
    if (contribEl) contribEl.textContent = project.contribution[currentLang];
    if (driveBtn) {
      driveBtn.href = `https://drive.google.com/file/d/${project.driveId}/view`;
    }

    if (spinner) spinner.style.display = "flex";
    playerContainer.innerHTML = "";

    const iframe = document.createElement("iframe");
    iframe.src = `https://drive.google.com/file/d/${encodeURIComponent(project.driveId)}/preview`;
    iframe.allow = "autoplay; encrypted-media; fullscreen";
    iframe.allowFullscreen = true;
    iframe.title = project.title[currentLang];
    iframe.addEventListener("load", () => {
      if (spinner) spinner.style.display = "none";
    });

    playerContainer.appendChild(iframe);
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeVideoModal() {
    const modal = document.getElementById("video-modal");
    const playerContainer = document.getElementById("modal-iframe-target");
    if (!modal) return;
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    if (playerContainer) playerContainer.innerHTML = "";
    document.body.style.overflow = "";
  }

  // Apply Language (RTL Arabic / LTR English)
  function applyLanguage(lang) {
    currentLang = lang === "en" ? "en" : "ar";
    const dict = I18N[currentLang];

    document.documentElement.lang = currentLang;
    document.documentElement.dir = currentLang === "ar" ? "rtl" : "ltr";
    document.title = dict.metaTitle;

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", dict.metaDesc);

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key] !== undefined) {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      if (dict[key] !== undefined) {
        el.setAttribute("placeholder", dict[key]);
      }
    });

    document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
      const key = el.getAttribute("data-i18n-aria");
      if (dict[key] !== undefined) {
        el.setAttribute("aria-label", dict[key]);
      }
    });

    try {
      localStorage.setItem(STORAGE_KEY, currentLang);
    } catch (_) {}

    renderShowreelSpotlight();
    renderFeaturedProjects();
    renderFilterChips();
    renderGalleryProjects();
    renderSkillClouds();
  }

  // Scroll Reveal & Active Nav Observer
  function initScrollAnimations() {
    const revealEls = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
      );
      revealEls.forEach((el) => observer.observe(el));
    } else {
      revealEls.forEach((el) => el.classList.add("is-visible"));
    }

    // Active section highlight in navbar
    const sections = document.querySelectorAll("section[id]");
    const navLinks = document.querySelectorAll(".nav-links a");
    window.addEventListener(
      "scroll",
      () => {
        const scrollPos = window.scrollY + 140;
        sections.forEach((sec) => {
          const top = sec.offsetTop;
          const height = sec.offsetHeight;
          const id = sec.getAttribute("id");
          if (scrollPos >= top && scrollPos < top + height) {
            navLinks.forEach((a) => {
              a.classList.toggle("active", a.getAttribute("href") === `#${id}`);
            });
          }
        });
      },
      { passive: true }
    );
  }

  // Bootstrapping
  document.addEventListener("DOMContentLoaded", () => {
    // Dismiss preloader quickly and safely
    const preloader = document.getElementById("preloader");
    const hidePreloader = () => {
      if (preloader) preloader.classList.add("is-hidden");
    };
    setTimeout(hidePreloader, 520);

    // Initialize Lucide icons if loaded
    if (window.lucide && typeof window.lucide.createIcons === "function") {
      window.lucide.createIcons();
    }

    // Language Switcher
    const langBtn = document.getElementById("lang-switch-btn");
    if (langBtn) {
      langBtn.addEventListener("click", () => {
        applyLanguage(currentLang === "ar" ? "en" : "ar");
      });
    }

    // Mobile Menu Drawer
    const mobileBtn = document.getElementById("mobile-menu-btn");
    const mobileNav = document.getElementById("mobile-nav-drawer");
    if (mobileBtn && mobileNav) {
      mobileBtn.addEventListener("click", () => {
        const open = mobileNav.classList.toggle("is-open");
        mobileBtn.setAttribute("aria-expanded", String(open));
      });
      mobileNav.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
          mobileNav.classList.remove("is-open");
          mobileBtn.setAttribute("aria-expanded", "false");
        });
      });
    }

    // Showreel inline play button
    const playShowreelBtn = document.getElementById("play-showreel-btn");
    if (playShowreelBtn) {
      playShowreelBtn.addEventListener("click", playInlineShowreel);
    }

    // Search input
    const searchInput = document.getElementById("gallery-search-input");
    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        searchQuery = e.target.value || "";
        renderGalleryProjects();
      });
    }

    // Show all toggle
    const toggleAllBtn = document.getElementById("gallery-toggle-all-btn");
    if (toggleAllBtn) {
      toggleAllBtn.addEventListener("click", () => {
        showAllGallery = !showAllGallery;
        renderGalleryProjects();
      });
    }

    // Modal closing bindings
    const modal = document.getElementById("video-modal");
    const closeBtn = document.getElementById("modal-close-btn");
    if (closeBtn) closeBtn.addEventListener("click", closeVideoModal);
    if (modal) {
      modal.addEventListener("click", (e) => {
        if (e.target === modal) closeVideoModal();
      });
    }
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeVideoModal();
    });

    // Apply initial language & render everything
    applyLanguage(currentLang);
    initScrollAnimations();
  });
})();
