/* ==========================================================================
   FARES AHMED KHALF ALLAH — BILINGUAL INTERACTIVE PORTFOLIO ENGINE
   Video Editor | Photographer | Graphic Designer
   ========================================================================== */

(function () {
  "use strict";

  const STORAGE_KEY = "fares_portfolio_lang";

  const CATEGORY_LABELS = {
    all: { ar: "الكل", en: "All Work" },
    "video-editing": { ar: "مونتاج فيديو", en: "Video Editing" },
    photography: { ar: "تصوير فوتوغرافي وفيديو", en: "Photography & Filming" },
    "graphic-design": { ar: "تصميم جرافيك", en: "Graphic Design" },
    advertisements: { ar: "إعلانات تجارية", en: "Advertisements" },
    "social-media": { ar: "محتوى سوشيال ميديا", en: "Social Media Content" },
    promotional: { ar: "فيديوهات ترويجية", en: "Promotional Videos" }
  };

  const I18N = {
    ar: {
      metaTitle: "فارس أحمد خلف الله | مونتير فيديو ومصور ومصمم جرافيك",
      metaDesc: "معرض الأعمال الرسمي والسيرة الذاتية لـ فارس أحمد خلف الله — مونتير فيديو، مصور، ومصمم جرافيك متخصص في التصوير الإبداعي، المونتاج، والسرد القصصي البصري.",
      brandName: "فارس أحمد خلف الله",
      navShowreel: "العرض المرئي",
      navFeatured: "أبرز الأعمال",
      navGallery: "معرض الفيديو",
      navAbout: "عني",
      navExperience: "الخبرات",
      navSkills: "المهارات",
      navContact: "تواصل",
      langSwitchLabel: "English",
      heroKicker: "CREATIVE PORTFOLIO • VIDEO, PHOTOGRAPHY & DESIGN",
      heroName: "فارس أحمد خلف الله",
      heroRole: "مونتير فيديو  |  مصور  |  مصمم جرافيك",
      heroIntro: "أحوّل الأفكار والملخصات التسويقية إلى قصص بصرية نابضة بالحياة تجمع بين احترافية التصوير، دقة المونتاج، وقوة التصميم. خبرة عملية مع مؤسسات إبداعية وأكثر من 20 عميلاً في تصوير وإنتاج الإعلانات التجارية، العروض الترويجية، ومحتوى منصات التواصل الاجتماعي.",
      ctaViewWork: "استعراض أعمالي",
      ctaContact: "تواصل معي",
      ctaCvAr: "تحميل السيرة الذاتية (عربي PDF)",
      ctaCvEn: "تحميل السيرة الذاتية (English PDF)",
      metric1Val: "+35",
      metric1Label: "مشروع تصوير ومونتاج موثق",
      metric2Val: "+20",
      metric2Label: "عميل وعلامة تجارية",
      metric3Val: "2026",
      metric3Label: "آداب نظم معلومات • جيد جداً",
      portraitTitle: "فارس أحمد خلف الله",
      portraitSub: "بني سويف، مصر • مونتير فيديو ومصور ومصمم جرافيك",

      showreelIndex: "01 / FEATURED SHOWREEL",
      showreelTitle: "العرض البصري المختار (Showreel)",
      showreelSubtitle: "شاهد نماذج مباشرة من أقوى الإنتاجات المصورة، الفيديوهات الترويجية، والأفلام الإعلانية داخل الموقع.",
      showreelPlayBtn: "تشغيل العرض الآن",
      showreelSelectHeading: "اختر عرضاً للمشاهدة المباشرة",
      showreelDriveNote: "يعمل المشغل مباشرة عبر البث السحابي عالي الجودة مع إمكانية الفتح في نافذة مستقلة.",
      openOnDrive: "فتح في Google Drive",

      featuredIndex: "02 / FLAGSHIP PRODUCTIONS",
      featuredTitle: "أبرز المشاريع المختارة",
      featuredSubtitle: "ستة أعمال رئيسية تمثل التنوع بين التصوير الميداني، الأفلام الترويجية، الإعلانات التجارية، والبروموهات التعليمية.",

      galleryIndex: "03 / COMPLETE VIDEO GALLERY",
      galleryTitle: "مكتبة الفيديو والتصوير الإبداعي (35 مشروعاً)",
      gallerySubtitle: "تصفح الأعمال حسب التخصص (مونتاج، تصوير، تصميم جرافيك، إعلانات) أو ابحث باسم العميل، وشاهد أي فيديو مباشرة داخل المنصة.",
      searchPlaceholder: "ابحث باسم المشروع أو العميل...",
      showAllBtn: "عرض كافة المشاريع (35 مشروعاً)",
      showLessBtn: "عرض عدد أقل",
      noResults: "لا توجد مشاريع مطابقة لبحثك حالياً.",
      watchProject: "مشاهدة الفيديو",

      aboutIndex: "04 / ABOUT & CREATIVE IDENTITY",
      aboutTitle: "نبذة عني وفلسفة العمل الإبداعي",
      aboutSubtitle: "مزيج متكامل بين عين المصور، إيقاع المونتير، وحس المصمم الجرافيكي.",
      aboutP1: "أنا فارس أحمد خلف الله، مونتير فيديو ومصور ومصمم جرافيك من بني سويف، مصر. أؤمن بأن العمل البصري الناجح يبدأ من زاوية الكاميرا والإضاءة في موقع التصوير، ويكتمل على خط المونتاج وتناسق الألوان والتصميم الجرافيكي.",
      aboutP2: "عملت مع مؤسسات وفرق إبداعية مثل المركز العلمي (Scientific Center)، وستريم زون (Stream Zone)، وشركة داش (Dash Company)، إلى جانب تصوير ومونتاج أكثر من 35 مشروعاً مرئياً لأكثر من 20 عميلاً في قطاعات التعليم، المطاعم، التجزئة، العقارات، والسياحة.",
      aboutP3: "أجمع بين خلفيتي الأكاديمية في كلية الآداب (قسم نظم المعلومات والأرشيف الإلكتروني – بتقدير جيد جداً) والنشاط الفعال في المنظمات الطلابية والمبادرات التنموية مثل YLY وEnactus New وRally وIEEE ومركز إبداع مصر الرقمية (Creativa Hub).",
      aboutCard1Title: "تصوير ميداني وإضاءة مدروسة",
      aboutCard1Text: "اختيار زوايا الكاميرا، تكوين الكادر، وضبط الإضاءة لإبراز تفاصيل المنتجات والأماكن والأشخاص بواقعية وجاذبية.",
      aboutCard2Title: "مونتاج وسرد قصصي عالي الاحتفاظ",
      aboutCard2Text: "بناء خطاف بصري (Visual Hook) قوي في أول 3 ثوانٍ مع إيقاع صوتي وبصري يحافظ على انتباه المشاهد.",
      aboutCard3Title: "تصميم جرافيكي وهوية متسقة",
      aboutCard3Text: "توظيف التايبوجرافي، تناسق الألوان، والتكوين الجرافيكي لخدمة الرسالة التسويقية بوضوح.",
      aboutCard4Title: "نسختان للسيرة الذاتية (PDF)",
      aboutCard4Text: "سيرة ذاتية احترافية من صفحة واحدة A4 بتصميم CV Flow Basic متاحة للتحميل الفوري بالعربية والإنجليزية.",

      expIndex: "05 / CAREER, EDUCATION & ACTIVITIES",
      expTitle: "الخبرات المهنية والمسار الأكاديمي",
      expSubtitle: "سجل عملي يجمع بين التصوير والمونتاج للمؤسسات، العمل الحر، التعليم الجامعي، والأنشطة الطلابية.",
      expColTitle: "الخبرات المهنية",
      exp1Org: "المركز العلمي (Scientific Center)",
      exp1Date: "مايو 2026 – حتى الآن",
      exp1Role: "تصوير ومونتاج الفيديو وإنتاج المحتوى البصري",
      exp1B1: "تصوير وإنتاج ومونتاج سلسلة فيديوهات تعليمية وترويجية متكاملة بدءاً من التصوير الميداني وتقطيع المشاهد وحتى معالجة الألوان ومزامنة الصوت.",
      exp1B2: "صياغة محتوى بصري قصصي يعزز الهوية المؤسسية ويرفع تفاعل الجمهور عبر المنصات الرقمية.",
      exp2Org: "ستريم زون (Stream Zone)",
      exp2Date: "يناير 2026 – حتى الآن",
      exp2Role: "مونتاج الفيديو والتصوير الإبداعي",
      exp2B1: "تصوير وتنفيذ فيديوهات الافتتاح الرسمية والعروض الترويجية بإيقاع بصري سريع وانتقالات احترافية جذابة.",
      exp2B2: "توظيف زوايا التصوير المميزة، المؤثرات الصوتية، والتشطيب اللوني لرفع معدل الاحتفاظ بالمشاهدين.",
      exp3Org: "شركة داش (Dash Company)",
      exp3Date: "أكتوبر 2025 – نوفمبر 2026",
      exp3Role: "مونتاج الفيديو والتصوير والتصميم الرقمي",
      exp3B1: "التعاون مع فرق العمل الإبداعية لتصوير وتنفيذ فيديوهات تسويقية وتصاميم جرافيكية متوافقة مع أهداف الحملات الإعلانية.",
      exp3B2: "الحفاظ على اتساق الهوية البصرية وجودة الإخراج الفني للمشاريع ضمن جداول تسليم دقيقة.",
      exp4Org: "العمل الحر – مونتاج الفيديو والتصوير والتصميم الجرافيكي",
      exp4Date: "+20 عميل",
      exp4Role: "مصور ومونتير ومصمم مستقل — إعلانات تجارية، تعليم، وسوشيال ميديا",
      exp4B1: "تصوير ومونتاج وتسليم أكثر من 35 مشروعاً إبداعياً لأكثر من 20 عميلاً في قطاعات التعليم، المطاعم، التجزئة، العقارات، والسياحة.",
      exp4B2: "إدارة مراحل الإنتاج وما بعد الإنتاج بالكامل من التصوير وبناء الإيقاع البصري إلى تصحيح الألوان وتصدير النسخ النهائية.",

      eduLabel: "التعليم الأكاديمي",
      eduTitle: "جامعة بني سويف – كلية الآداب",
      eduMeta: "درجة الليسانس / البكالوريوس في الآداب (نظم المعلومات والأرشيف الإلكتروني) • دفعة 2026",
      eduGrade: "التقدير العام: جيد جداً",

      extraLabel: "الأنشطة الطلابية والتطوعية",
      extraTitle: "المشاركة في الأنشطة والمنظمات الطلابية",
      extraYlyRole: "منظم فعاليات وأنشطة طلابية",
      extraEnactusRole: "عضو نشاط طلابي وعمل جماعي",
      extraRallyRole: "مدرب ريادة أعمال وتطوير مهارات",
      extraIeeeRole: "مدرب ومنسق ورش عمل طلابية",
      extraImpact: "مشاركة فاعلة في العمل الجماعي، تنظيم الفعاليات الشبابية، وتطوير مهارات التواصل والتعاون داخل البيئة الجامعية.",

      trainLabel: "التدريب المهني والمسارات التدريبية",
      trainTitle: "مركز إبداع مصر الرقمية – كرياتيفا (Creativa Hub)",
      trainVerified: "خبرة عملية موثقة: مشاركة وتنسيق للورش التقنية، فعاليات الابتكار الرقمي، وبرامج العمل الحر في Creativa Hub Beni-Suef.",
      trainTracks: "مسارات التطوير المهني للإعلام الرقمي (مسارات مستمرة ومستهدفة): مونتاج الفيديو وصناعة المحتوى الرقمي • التصوير والإنتاج المرئي • التصميم الجرافيكي والاتصال البصري.",

      skillsIndex: "06 / CAPABILITIES & TOOLKIT",
      skillsTitle: "المهارات التقنية والشخصية",
      skillsSubtitle: "منظومة متكاملة من المهارات الفنية في المونتاج والتصوير والتصميم الجرافيكي، مدعومة بمهارات تواصل وتنظيم عالية.",
      skCat1Title: "مونتاج الفيديو (Video Editing)",
      skCat2Title: "التصوير الفوتوغرافي والفيديو (Photography)",
      skCat3Title: "التصميم الجرافيكي (Graphic Design)",
      skCat4Title: "الإنتاج الإبداعي (Creative Production)",
      skToolsTitle: "البرامج وأدوات الإنتاج الموثقة",
      skSoftTitle: "المهارات الشخصية والمهنية (Soft Skills)",

      contactIndex: "07 / DIRECT CONTACT",
      contactTitle: "لنصنع مشروعك البصري القادم",
      contactSubtitle: "متاح للتعاون في مشاريع التصوير، مونتاج الفيديو، التصميم الجرافيكي، والإعلانات التجارية.",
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
      footerRights: "جميع الحقوق محفوظة © 2026 فارس أحمد خلف الله — مونتير فيديو ومصور ومصمم جرافيك."
    },

    en: {
      metaTitle: "Fares Ahmed Khalf Allah | Video Editor, Photographer & Graphic Designer",
      metaDesc: "Official creative portfolio and one-page CV of Fares Ahmed Khalf Allah — Video Editor, Photographer, and Graphic Designer specializing in visual storytelling.",
      brandName: "Fares Ahmed Khalf",
      navShowreel: "Showreel",
      navFeatured: "Featured",
      navGallery: "Video Gallery",
      navAbout: "About",
      navExperience: "Experience",
      navSkills: "Skills",
      navContact: "Contact",
      langSwitchLabel: "العربية",
      heroKicker: "CREATIVE PORTFOLIO • VIDEO, PHOTOGRAPHY & DESIGN",
      heroName: "Fares Ahmed Khalf Allah",
      heroRole: "Video Editor  |  Photographer  |  Graphic Designer",
      heroIntro: "Transforming concepts and marketing briefs into engaging visual stories combining camera craft, rhythmic video editing, and clean graphic design. Experienced across creative teams, organizations, and 20+ freelance clients.",
      ctaViewWork: "View My Work",
      ctaContact: "Contact Me",
      ctaCvAr: "Download Arabic CV (PDF)",
      ctaCvEn: "Download English CV (PDF)",
      metric1Val: "35+",
      metric1Label: "Filmed & Edited Productions",
      metric2Val: "20+",
      metric2Label: "Clients & Brand Campaigns",
      metric3Val: "2026",
      metric3Label: "B.A. Faculty of Arts • Very Good",
      portraitTitle: "Fares Ahmed Khalf Allah",
      portraitSub: "Beni Suef, Egypt • Video Editor & Photographer",

      showreelIndex: "01 / FEATURED SHOWREEL",
      showreelTitle: "Featured Production Showreel",
      showreelSubtitle: "Watch flagship brand launches, widescreen promotional films, and filmed productions directly inside the portfolio.",
      showreelPlayBtn: "Play Featured Reel",
      showreelSelectHeading: "Select a Highlight Reel",
      showreelDriveNote: "Streamed on-demand in HD with direct Google Drive backup playback.",
      openOnDrive: "Open in Google Drive",

      featuredIndex: "02 / FLAGSHIP PRODUCTIONS",
      featuredTitle: "Featured Creative Projects",
      featuredSubtitle: "Six signature productions spanning creative videography, brand showreels, commercial ads, and educational campaigns.",

      galleryIndex: "03 / COMPLETE VIDEO GALLERY",
      galleryTitle: "Interactive Video & Photography Gallery (35 Projects)",
      gallerySubtitle: "Filter by discipline (Video Editing, Photography & Filming, Graphic Design, Advertisements) or search by client, and watch directly inside the viewer.",
      searchPlaceholder: "Search by project title or client...",
      showAllBtn: "Show All 35 Projects",
      showLessBtn: "Show Fewer Projects",
      noResults: "No projects match your current filter or search.",
      watchProject: "Watch Project",

      aboutIndex: "04 / ABOUT & CREATIVE IDENTITY",
      aboutTitle: "About Me & Creative Philosophy",
      aboutSubtitle: "Uniting a photographer's eye for framing, an editor's sense of rhythm, and a designer's visual clarity.",
      aboutP1: "I am Fares Ahmed Khalf Allah, a Video Editor, Photographer, and Graphic Designer based in Beni Suef, Egypt. Impactful visual content begins on location with thoughtful framing and lighting, and comes alive in post-production through purposeful pacing, color grading, and graphic polish.",
      aboutP2: "I have collaborated with organizations and creative teams including Scientific Center, Stream Zone, and Dash Company, while shooting and editing 35+ creative productions for more than 20 clients across education, F&B, retail, real estate, and travel.",
      aboutP3: "Alongside creative production, I earned my Bachelor's Degree from Beni Suef University – Faculty of Arts (Information Systems & Electronic Archives, Grade: Very Good) and actively contributed across student organizations including YLY, Enactus New, Rally, IEEE, and Creativa Innovation Hub.",
      aboutCard1Title: "Camera Craft & Lighting",
      aboutCard1Text: "Thoughtful framing, exposure control, and on-location shooting for products, venues, portraits, and brand commercials.",
      aboutCard2Title: "High-Retention Video Editing",
      aboutCard2Text: "Deliberate 3-second visual hooks paired with rhythmic audio-visual pacing built to maximize viewer retention.",
      aboutCard3Title: "Graphic & Visual Identity",
      aboutCard3Text: "Typography, cohesive color theory, and clean layout composition tailored to every brand's identity.",
      aboutCard4Title: "Bilingual One-Page CVs",
      aboutCard4Text: "Print-ready, ATS-friendly A4 PDF CVs in the CV Flow Basic two-column format available in both Arabic and English.",

      expIndex: "05 / CAREER, EDUCATION & ACTIVITIES",
      expTitle: "Experience, Education & Student Activities",
      expSubtitle: "A verified track record across creative organizations, freelance production, university achievement, and student involvement.",
      expColTitle: "Professional Experience",
      exp1Org: "Scientific Center",
      exp1Date: "May 2026 – Present",
      exp1Role: "Videography, Video Editing & Visual Content Production",
      exp1B1: "Shoot, edit, and produce multi-part educational and promotional videos from on-site filming to color grading and audio polish.",
      exp1B2: "Craft structured visual narratives and branded social media reels tailored to student and community engagement.",
      exp2Org: "Stream Zone",
      exp2Date: "January 2026 – Present",
      exp2Role: "Video Editing & Creative Photography / Filming",
      exp2B1: "Film and edit official brand opening sequences, promotional videos, and fast-paced digital content with clean transitions.",
      exp2B2: "Combine dynamic camera angles, rhythmic sound design, and color grading to maximize viewer retention.",
      exp3Org: "Dash Company",
      exp3Date: "October 2025 – November 2026",
      exp3Role: "Video Editing, Photography & Graphic Content",
      exp3B1: "Collaborated within creative teams to shoot and deliver promotional video edits and visual marketing assets on schedule.",
      exp3B2: "Maintained visual consistency across campaign deliverables through clean layout composition and color treatment.",
      exp4Org: "Freelance Video Editing, Photography & Graphic Design",
      exp4Date: "20+ Clients",
      exp4Role: "Independent Photographer, Video Editor & Graphic Designer",
      exp4B1: "Shot, edited, and delivered 35+ creative visual projects for 20+ clients across education, F&B, retail, real estate, and travel.",
      exp4B2: "Managed full production workflows from filming and timeline pacing to Arabic captions, color grading, and platform exports.",

      eduLabel: "Education",
      eduTitle: "Beni Suef University – Faculty of Arts",
      eduMeta: "Bachelor's Degree in Arts (Information Systems & Electronic Archives) • Class of 2026",
      eduGrade: "Academic Grade: Very Good",

      extraLabel: "Extracurricular Activities & Student Organizations",
      extraTitle: "Student Organizations & Teamwork",
      extraYlyRole: "Event & Activity Organizer",
      extraEnactusRole: "Student Organization Member",
      extraRallyRole: "Entrepreneurship & Skills Trainer",
      extraIeeeRole: "Workshop Trainer & Coordinator",
      extraImpact: "Active participation in student life, event organization, collaborative teamwork, and professional development across campus communities.",

      trainLabel: "Professional Training & Certifications",
      trainTitle: "Creativa Innovation Hub (MCIT / TIEC)",
      trainVerified: "Verified Practical Experience: Coordinated technical workshops, digital innovation events, and freelancing readiness sessions at Creativa Hub Beni-Suef.",
      trainTracks: "Creative Media Professional Learning Paths (Ongoing & Targeted Tracks): Video Editing & Digital Content Creation • Photography & Visual Production • Graphic Design & Visual Communication.",

      skillsIndex: "06 / CAPABILITIES & TOOLKIT",
      skillsTitle: "Technical & Soft Skills",
      skillsSubtitle: "Comprehensive capabilities across video editing, photography & filming, and graphic design paired with disciplined collaboration.",
      skCat1Title: "Video Editing",
      skCat2Title: "Photography & Filming",
      skCat3Title: "Graphic Design",
      skCat4Title: "Creative Production",
      skToolsTitle: "Verified Software & Production Tools",
      skSoftTitle: "Professional Soft Skills",

      contactIndex: "07 / DIRECT CONTACT",
      contactTitle: "Let's Shoot & Edit Your Next Visual Story",
      contactSubtitle: "Available for photography, videography, video editing, commercial ads, and graphic design.",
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
      footerRights: "© 2026 Fares Ahmed Khalf Allah — Video Editor, Photographer & Graphic Designer."
    }
  };

  const SKILL_DATA = {
    videoEditing: {
      ar: ["قص وتقطيع المشاهد", "التحرير الزمني (Timeline)", "الانتقالات الاحترافية", "تصحيح الألوان", "تدريج الألوان السينمائي", "مزامنة الصوت", "المؤثرات الصوتية (Sound Design)", "مونتاج الفيديوهات القصيرة", "إنتاج فيديوهات السوشيال ميديا", "الريندر والتصدير عالي الجودة"],
      en: ["Video Cutting & Trimming", "Timeline Editing", "Seamless Transitions", "Color Correction", "Color Grading", "Audio Synchronization", "Sound Design", "Short-Form Video Editing", "Social Media Video Production", "Video Rendering & Exporting"]
    },
    photography: {
      ar: ["التصوير الفوتوغرافي الاحترافي", "تصوير الفيديو الإعلاني (Videography)", "تصوير المنتجات والأطعمة", "تصوير الفعاليات والبورتريه", "ضبط الإضاءة والتعريض", "زوايا وتكوين الكادر", "حركة الكاميرا الميدانية", "التغطية المصورة الميدانية"],
      en: ["Commercial Photography", "Promotional Videography", "Product & Food Photography", "Event & Portrait Photography", "Lighting & Exposure Setup", "Camera Framing & Angles", "Dynamic Camera Movement", "On-Location Visual Coverage"]
    },
    graphicDesign: {
      ar: ["التكوين البصري", "التايبوجرافي", "نظرية الألوان", "تصميمات السوشيال ميديا", "الإعلانات الإبداعية", "عناصر الهوية البصرية", "دمج ومعالجة الصور", "تنسيق التخطيطات (Layout)"],
      en: ["Visual Composition", "Typography", "Color Theory", "Social Media Designs", "Advertising Creatives", "Branding Elements", "Image Retouching & Manipulation", "Layout Design"]
    },
    creativeProduction: {
      ar: ["السرد القصصي البصري", "تطوير الأفكار الإبداعية", "تخطيط المحتوى", "التحضير الميداني للتصوير", "التوجيه الإبداعي", "إنتاج الوسائط الرقمية"],
      en: ["Visual Storytelling", "Creative Concept Development", "Content Planning", "Pre-Shoot Preparation", "Creative Direction", "Digital Media Production"]
    },
    tools: {
      ar: [
        "CapCut — المونتاج الزمني المتقدم، المؤثرات الصوتية والبصرية، وتصدير الفيديو متعدد المنصات",
        "معدات التصوير ومنظومة ما بعد الإنتاج — التصوير الميداني، ضبط الإضاءة والصوت، وتدريج الألوان",
        "Microsoft Office & Google Workspace — تخطيط المحتوى، إعداد السكريبتات، والتسليم السحابي"
      ],
      en: [
        "CapCut — Timeline Video Editing, Audio/Visual Polish, Captions & Multi-Platform Mastering",
        "Camera & Post-Production Workflow — On-Location Shooting, Lighting/Audio Setup & Color Grading",
        "Microsoft Office & Google Workspace — Scripting, Content Schedules & Cloud Delivery"
      ]
    },
    softSkills: {
      ar: ["التفكير الإبداعي", "الدقة والاهتمام بالتفاصيل", "إدارة الوقت", "الالتزام بالمواعيد النهائية", "التواصل الفعال مع العملاء", "العمل الجماعي والتعاون", "حل المشكلات الإبداعي", "سرعة التكيف والمرونة", "العمل تحت الضغط", "التعلم الذاتي المستمر", "التنظيم والتخطيط", "تحمل المسؤولية"],
      en: ["Creative Thinking", "Attention to Detail", "Time Management", "Meeting Deadlines", "Client Communication", "Teamwork & Collaboration", "Creative Problem-Solving", "Adaptability & Flexibility", "Working Under Pressure", "Continuous Self-Learning", "Organization & Planning", "Responsibility"]
    }
  };

  let SHOWREEL_IDS = ["1WHwUt3IAmjXtTtp4ARY2gJnqF7mPuz5y", "170kPCYjEMhJN5lE8LmJF-PXIhs39-Cbu", "1J_aGJV6dFqv5He8YISlMUH7q4Hw6Wr7_"];
  let rawDriveProjects = [];
  let siteConfig = null;

  let currentLang = "ar";
  let activeCategory = "all";
  let searchQuery = "";
  let showAllGallery = false;
  let activeShowreelId = "stream-opening";

  let projects = Array.isArray(window.PORTFOLIO_PROJECTS) ? window.PORTFOLIO_PROJECTS : [];
  let driveSource = window.DRIVE_SOURCE || {
    folderId: "1S-HNJfc6mxK-4bwI6tG53bGju-ycYtrB",
    folderUrl: "https://drive.google.com/drive/folders/1S-HNJfc6mxK-4bwI6tG53bGju-ycYtrB?usp=drive_link",
    lastSyncedAt: null,
    count: projects.length
  };

  function updateDriveSyncUI() {
    const count = projects.length;
    const metricEl = document.querySelector('[data-i18n="metric1Val"]');
    if (metricEl) {
      metricEl.textContent = currentLang === "ar" ? `+${count}` : `${count}+`;
    }

    const titleEl = document.getElementById("gallery-section-title");
    if (titleEl) {
      titleEl.textContent =
        currentLang === "ar"
          ? `مكتبة الفيديو والتصوير الإبداعي (${count} مشروعاً)`
          : `Interactive Video & Photography Gallery (${count} Projects)`;
    }

    const syncLabel = document.getElementById("drive-sync-label");
    if (syncLabel) {
      syncLabel.textContent =
        currentLang === "ar"
          ? `متزامن تلقائياً مع مجلد Google Drive (${count} ملف)`
          : `Auto-synced with Google Drive folder (${count} files)`;
    }

    const syncMeta = document.getElementById("drive-sync-meta");
    if (syncMeta) {
      if (driveSource.lastSyncedAt) {
        const d = new Date(driveSource.lastSyncedAt);
        const formatted = isNaN(d.getTime())
          ? driveSource.lastSyncedAt
          : d.toLocaleString(currentLang === "ar" ? "ar-EG" : "en-GB", {
              year: "numeric",
              month: "short",
              day: "numeric",
              hour: "2-digit",
              minute: "2-digit"
            });
        syncMeta.textContent =
          currentLang === "ar"
            ? `آخر تحديث تلقائي: ${formatted}`
            : `Last auto-sync: ${formatted}`;
      } else {
        syncMeta.textContent =
          currentLang === "ar"
            ? "يتم تحديث المعرض تلقائياً عند إضافة أي عمل جديد"
            : "Gallery updates automatically when new work is uploaded";
      }
    }
  }

  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "en" || saved === "ar") {
      currentLang = saved;
    }
  } catch (_) {
    currentLang = "ar";
  }

  function getProjectById(id) {
    return projects.find((p) => p.id === id || p.driveId === id) || projects[0];
  }

  function applyThemeFromConfig(theme) {
    if (!theme || typeof theme !== "object") return;
    const root = document.documentElement;
    const map = {
      accent: "--accent-amber",
      accentHover: "--accent-amber-hover",
      accentSoft: "--accent-amber-soft",
      bgCanvas: "--bg-canvas",
      bgElevated: "--bg-elevated",
      bgCard: "--bg-card",
      textPrimary: "--text-primary",
      textSecondary: "--text-secondary"
    };
    Object.keys(map).forEach((k) => {
      if (theme[k]) root.style.setProperty(map[k], theme[k]);
    });
  }

  function recomputeProjectsWithConfig() {
    const base = rawDriveProjects.length ? rawDriveProjects : (Array.isArray(window.PORTFOLIO_PROJECTS) ? window.PORTFOLIO_PROJECTS : []);
    const hidden = new Set((siteConfig && Array.isArray(siteConfig.hiddenIds)) ? siteConfig.hiddenIds : []);
    const orderList = (siteConfig && Array.isArray(siteConfig.orderIds)) ? siteConfig.orderIds : [];
    const orderMap = new Map(orderList.map((id, idx) => [id, idx]));
    const overrides = (siteConfig && siteConfig.projectOverrides && typeof siteConfig.projectOverrides === "object") ? siteConfig.projectOverrides : {};
    const featuredSet = (siteConfig && Array.isArray(siteConfig.featuredIds)) ? new Set(siteConfig.featuredIds) : null;

    let merged = base
      .filter((item) => !hidden.has(item.driveId) && !hidden.has(item.id))
      .map((item) => {
        const ov = overrides[item.driveId] || overrides[item.id];
        const copy = Object.assign({}, item, {
          title: Object.assign({}, item.title),
          client: Object.assign({}, item.client),
          description: Object.assign({}, item.description),
          contribution: Object.assign({}, item.contribution)
        });
        if (ov) {
          if (ov.title) copy.title = Object.assign(copy.title, ov.title);
          if (ov.client) copy.client = Object.assign(copy.client, ov.client);
          if (ov.description) copy.description = Object.assign(copy.description, ov.description);
          if (ov.contribution) copy.contribution = Object.assign(copy.contribution, ov.contribution);
          if (ov.category) copy.category = ov.category;
          if (Array.isArray(ov.tags)) copy.tags = ov.tags;
        }
        if (featuredSet) {
          copy.featured = featuredSet.has(copy.driveId) || featuredSet.has(copy.id);
        }
        return copy;
      });

    if (orderList.length > 0) {
      merged.sort((a, b) => {
        const ia = orderMap.has(a.driveId) ? orderMap.get(a.driveId) : (orderMap.has(a.id) ? orderMap.get(a.id) : 9999);
        const ib = orderMap.has(b.driveId) ? orderMap.get(b.driveId) : (orderMap.has(b.id) ? orderMap.get(b.id) : 9999);
        return ia - ib;
      });
    }

    projects = merged;

    if (siteConfig && Array.isArray(siteConfig.showreelIds) && siteConfig.showreelIds.length > 0) {
      const validReel = siteConfig.showreelIds.filter((id) => projects.some((p) => p.driveId === id || p.id === id));
      if (validReel.length > 0) {
        SHOWREEL_IDS = validReel;
        if (!SHOWREEL_IDS.some((id) => id === activeShowreelId)) {
          activeShowreelId = SHOWREEL_IDS[0];
        }
      }
    }
  }

  function applySiteConfigObject(cfg) {
    if (!cfg || typeof cfg !== "object") return;
    siteConfig = cfg;
    if (cfg.theme) applyThemeFromConfig(cfg.theme);
    if (cfg.text && typeof cfg.text === "object") {
      if (cfg.text.ar && typeof cfg.text.ar === "object") {
        Object.assign(I18N.ar, cfg.text.ar);
      }
      if (cfg.text.en && typeof cfg.text.en === "object") {
        Object.assign(I18N.en, cfg.text.en);
      }
    }
    recomputeProjectsWithConfig();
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
      ["skills-photography", SKILL_DATA.photography[currentLang]],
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
        const isActive = (p.id === activeShowreelId || p.driveId === activeShowreelId) ? "active" : "";
        const catLabel = (CATEGORY_LABELS[p.category] || CATEGORY_LABELS.all)[currentLang];
        return `
          <button type="button" class="showreel-tab ${isActive}" data-reel-id="${escapeHtml(p.driveId || p.id)}">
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
    let featured;
    if (siteConfig && Array.isArray(siteConfig.featuredIds)) {
      featured = siteConfig.featuredIds
        .map((fid) => projects.find((p) => p.driveId === fid || p.id === fid))
        .filter(Boolean);
    } else {
      featured = projects.filter((p) => p.featured);
    }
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
    const keys = ["all", "video-editing", "photography", "graphic-design", "advertisements", "social-media", "promotional"];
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
          : currentLang === "ar"
            ? `عرض كافة المشاريع (${filtered.length} مشروعاً)`
            : `Show All ${filtered.length} Projects`;
      }
    }
  }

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

    if (project.mediaType === "image") {
      const img = document.createElement("img");
      img.src = project.thumb;
      img.alt = project.title[currentLang];
      img.style.cssText = "width:100%;height:100%;max-height:78vh;object-fit:contain;position:relative;z-index:2;";
      img.addEventListener("load", () => {
        if (spinner) spinner.style.display = "none";
      });
      img.addEventListener("error", () => {
        if (spinner) spinner.style.display = "none";
      });
      playerContainer.appendChild(img);
    } else {
      const iframe = document.createElement("iframe");
      iframe.src = `https://drive.google.com/file/d/${encodeURIComponent(project.driveId)}/preview`;
      iframe.allow = "autoplay; encrypted-media; fullscreen";
      iframe.allowFullscreen = true;
      iframe.title = project.title[currentLang];
      iframe.addEventListener("load", () => {
        if (spinner) spinner.style.display = "none";
      });
      playerContainer.appendChild(iframe);
    }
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
    updateDriveSyncUI();
  }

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

  document.addEventListener("DOMContentLoaded", () => {
    const preloader = document.getElementById("preloader");
    setTimeout(() => {
      if (preloader) preloader.classList.add("is-hidden");
    }, 520);

    if (window.lucide && typeof window.lucide.createIcons === "function") {
      window.lucide.createIcons();
    }

    const langBtn = document.getElementById("lang-switch-btn");
    if (langBtn) {
      langBtn.addEventListener("click", () => {
        applyLanguage(currentLang === "ar" ? "en" : "ar");
      });
    }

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

    const playShowreelBtn = document.getElementById("play-showreel-btn");
    if (playShowreelBtn) {
      playShowreelBtn.addEventListener("click", playInlineShowreel);
    }

    const searchInput = document.getElementById("gallery-search-input");
    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        searchQuery = e.target.value || "";
        renderGalleryProjects();
      });
    }

    const toggleAllBtn = document.getElementById("gallery-toggle-all-btn");
    if (toggleAllBtn) {
      toggleAllBtn.addEventListener("click", () => {
        showAllGallery = !showAllGallery;
        renderGalleryProjects();
      });
    }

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

    applyLanguage(currentLang);
    initScrollAnimations();

    // Always pull latest auto-synced Drive manifest + Admin site-config without cache
    const ts = Date.now();
    rawDriveProjects = Array.isArray(window.PORTFOLIO_PROJECTS) ? window.PORTFOLIO_PROJECTS : [];
    Promise.all([
      fetch(`assets/data/drive-projects.json?t=${ts}`, { cache: "no-store" }).then((r) => (r.ok ? r.json() : null)).catch(() => null),
      fetch(`assets/data/site-config.json?t=${ts}`, { cache: "no-store" }).then((r) => (r.ok ? r.json() : null)).catch(() => null)
    ]).then(([driveData, cfgData]) => {
      if (driveData && Array.isArray(driveData.items) && driveData.items.length > 0) {
        rawDriveProjects = driveData.items;
        driveSource = {
          folderId: driveData.folderId || driveSource.folderId,
          folderUrl: driveData.folderUrl || driveSource.folderUrl,
          lastSyncedAt: driveData.lastSyncedAt || driveSource.lastSyncedAt,
          count: driveData.items.length
        };
      }
      if (cfgData) {
        applySiteConfigObject(cfgData);
      } else {
        recomputeProjectsWithConfig();
      }
      applyLanguage(currentLang);
    });
  });
})();
