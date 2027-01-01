/**
 * ============================================================================
 * ไฟล์ตั้งค่าข้อมูล Portfolio ของคุณ (แก้แค่ไฟล์นี้ไฟล์เดียว!)
 * Portfolio Content Configuration (Edit only this file to customize everything!)
 * ============================================================================
 *
 * วิธีแก้ข้อมูลง่ายๆ:
 * 1. แก้ส่วน "profile" ด้านล่างให้เป็นชื่อ อีเมล และลิงก์ GitHub/LinkedIn ของคุณ
 * 2. แก้ข้อความภาษาไทยในส่วน "th" และภาษาอังกฤษในส่วน "en"
 * 3. บันทึกไฟล์ (Ctrl + S) แล้วรีเฟรชหน้า index.html เพื่อดูผลทันที
 */

window.PORTFOLIO_DATA = {
  // ภาษาเริ่มต้นเมื่อเปิดเว็บไซต์ ("th" = ภาษาไทย, "en" = ภาษาอังกฤษ)
  defaultLang: "th",

  // ข้อมูลลิงก์และรูปโปรไฟล์ที่ใช้ร่วมกันทั้งสองภาษา
  profile: {
    avatar: "assets/avatar.svg", // เปลี่ยนเป็น "assets/my-photo.jpg" เมื่อใส่รูปจริงของคุณ
    email: "tawan.kongpob@gmail.com",
    githubUrl: "https://github.com/Burgerlord007",
    githubHandle: "github.com/Burgerlord007",
    linkedinUrl: "https://www.linkedin.com", // เปลี่ยนเป็นลิงก์ LinkedIn ของคุณ หรือใส่ "" เพื่อซ่อนปุ่ม
    linkedinHandle: "linkedin.com",
    resumeUrl: "#contact" // หากมีไฟล์เรซูเม่ PDF ให้วางในโฟลเดอร์ assets แล้วแก้เป็น "assets/resume.pdf"
  },

  // ==========================================================================
  // เนื้อหาภาษาไทย (Thai Content)
  // ==========================================================================
  th: {
    pageTitle: "ก้องภพ แถมศิริ — นักพัฒนาเว็บไซต์และแอปพลิเคชัน | Portfolio",
    pageDescription: "เว็บไซต์รวมผลงานของ ก้องภพ แถมศิริ นักพัฒนาเว็บไซต์ที่เน้นความเรียบง่าย ใช้งานคล่อง และโหลดเร็ว",
    skipToContent: "ข้ามไปยังเนื้อหาหลัก",
    brandName: "ก้องภพ แถมศิริ",
    brandRoleShort: "นักพัฒนาเว็บไซต์",
    menuButtonOpen: "เมนู",
    menuButtonClose: "ปิดเมนู",
    langSwitchLabel: "English",
    langSwitchAria: "เปลี่ยนภาษาเว็บไซต์เป็นภาษาอังกฤษ",

    nav: {
      projects: "ผลงาน",
      skills: "ทักษะ",
      experience: "ประวัติ",
      contact: "ติดต่อ"
    },

    hero: {
      statusBadge: "พร้อมรับงานประจำและงานฟรีแลนซ์",
      greeting: "สวัสดี!! ผม",
      name: "ก้องภพ แถมศิริ",
      role: "นักพัฒนาเว็บไซต์และระบบออนไลน์ (Full-Stack Developer)",
      summary:
        "ผมสร้างเว็บไซต์และแอปพลิเคชันที่อ่านง่าย ใช้งานได้ทันทีบนทั้งมือถือและคอมพิวเตอร์ ช่วยให้ธุรกิจและทีมงานทำงานได้เร็วขึ้นและลดขั้นตอนที่ยุ่งยาก",
      primaryCta: "ดูผลงานที่ผ่านมา",
      secondaryCta: "ติดต่อพูดคุย",
      githubCta: "ดูโปรไฟล์ GitHub",
      quickFacts: [
        { label: "ประสบการณ์", value: "2 เดือน" },
        { label: "ผลงานที่ใช้งานจริง", value: "2 โครงการ" },
        { label: "พื้นที่ทำงาน", value: "กรุงเทพฯ / Remote" }
      ],
      avatarAlt: "รูปโปรไฟล์ของ ก้องภพ แถมศิริ"
    },

    projects: {
      sectionTitle: "ผลงานเด่น",
      sectionSubtitle:
        "เว็บแอปพลิเคชันที่พัฒนาขึ้นเพื่อแก้ปัญหาจริง สามารถกดทดลองใช้งานจริงหรือเปิดอ่านโค้ดบน GitHub ได้ทันที",
      filters: [
        { id: "all", label: "ทั้งหมด" },
        { id: "frontend", label: "เว็บแอปพลิเคชัน" },
        { id: "fullstack", label: "ระบบครบวงจร" }
      ],
      demoButton: "ลองใช้งานจริง",
      codeButton: "ดูโค้ดบน GitHub",
      roleLabel: "บทบาท:",
      items: [
        {
          id: "jingreutha",
          category: "fullstack",
          title: "จริงหรือท้า (Jing Reu Tha) — เกมไพ่ปาร์ตี้เพื่อนซี้ 210 ใบ",
          summary:
            "เว็บเกมไพ่จริงหรือท้าสำหรับแก๊งเพื่อนสนิทและเด็กมหาลัย ดีไซน์บอร์ดเกม 3 มิติ อ่านง่าย รองรับโหมดมืด/สว่าง รวมไพ่ 210 ใบ (ไพ่ถาม 120 + ไพ่ท้า 72 + ไพ่พิเศษ 18) พร้อมระบบสังเคราะห์เสียงสบายหูด้วย Web Audio API (โทนมาริมบา/คาลิมบา), ระบบอ่านออกเสียงภาษาไทยอัตโนมัติ, แผงเสียงป่วนวง, ปรับชุดไพ่กลางเกม และดีพลอยขึ้น Google Cloud Run พร้อมโดเมนจริง",
          role: "ออกแบบ UX/UI, ออกแบบเสียง Web Audio, พัฒนาและดีพลอยขึ้น Cloud Run",
          year: "2027",
          tags: ["HTML5 / Tailwind", "JavaScript", "Web Audio API", "Thai Speech API", "Node.js", "Cloud Run"],
          image: "assets/project-truth-or-dare.svg",
          imageAlt: "ภาพตัวอย่างเว็บเกมไพ่จริงหรือท้า แสดงไพ่ถาม ไพ่ท้า และไพ่พิเศษ 210 ใบ",
          demoUrl: "https://jingreutha.cloud.run",
          codeUrl: "https://github.com/Burgerlord007/Burgerlord007.github.io/tree/main/jingreutha"
        },
        {
          id: "calfit-th",
          category: "frontend",
          title: "CalFit TH — เว็บแอปคำนวณแคลอรี่ TDEE และน้ำดื่มด้วย AI",
          summary:
            "เว็บดูแลสุขภาพที่ออกแบบให้อ่านง่ายในพริบตา คำนวณ BMR/TDEE/BMI และสัดส่วนสารอาหารด้วยสมการ Mifflin-St Jeor แสดงผลด้วยแผนภาพวงกลม 3 วง พร้อมน้องอาโวคาโดเปลี่ยนอารมณ์ 4 แบบ ระบบถ่ายรูปอาหารให้ Gemini Vision AI ประเมินแคลอรี่ ปุ่มไฟสะสมวันแบบลากได้ และสร้างรูปการ์ดสรุปแชร์ลง LINE/IG Story ได้ทันที",
          role: "ออกแบบ UX/UI และพัฒนาเว็บแอปพลิเคชันทั้งหมด",
          year: "2026",
          tags: ["HTML5 / CSS3", "JavaScript", "Gemini Vision AI", "SVG Charts", "Canvas API", "LocalStorage"],
          image: "assets/project-calfit.svg",
          imageAlt: "ภาพหน้าจอตัวอย่างเว็บแอป CalFit TH แสดงวงกลมแคลอรี่ สารอาหาร และน้ำดื่ม",
          demoUrl: "https://burgerlord007.github.io/calfit/",
          codeUrl: "https://github.com/Burgerlord007/Burgerlord007.github.io/tree/main/calfit"
        }
      ]
    },

    skills: {
      sectionTitle: "ทักษะและเครื่องมือที่ใช้",
      sectionSubtitle:
        "แบ่งกลุ่มตามหน้าที่การทำงานจริง เพื่อให้เห็นภาพรวมได้ง่ายว่าผมช่วยดูแลส่วนไหนของโปรเจกต์ได้บ้าง",
      groups: [
        {
          title: "1. พัฒนาหน้าเว็บไซต์ (Frontend)",
          description: "สร้างหน้าเว็บที่อ่านง่าย รองรับทุกขนาดหน้าจอ และโหลดเร็ว",
          items: ["HTML5 & Semantic Web", "CSS3 / Responsive Design", "JavaScript (ES6+)", "TypeScript", "React / Next.js"]
        },
        {
          title: "2. ระบบหลังบ้านและฐานข้อมูล (Backend)",
          description: "จัดการข้อมูลผู้ใช้ ระบบล็อกอิน และเชื่อมต่อ API อย่างปลอดภัย",
          items: ["Node.js & Express", "Python & FastAPI", "REST API", "PostgreSQL / MySQL", "ระบบยืนยันตัวตน (Auth)"]
        },
        {
          title: "3. เครื่องมือและการทำงานร่วมกับทีม",
          description: "ดูแลโค้ดให้เป็นระเบียบ ทดสอบก่อนปล่อยงาน และขึ้นระบบออนไลน์",
          items: ["Git & GitHub", "GitHub Pages & Actions", "Google Cloud Run", "Docker พื้นฐาน", "Figma (รับแบบจากนักออกแบบ)", "ทดสอบการใช้งานจริง (Testing)"]
        }
      ]
    },

    experience: {
      sectionTitle: "ประวัติการทำงานและการศึกษา",
      sectionSubtitle: "สรุปประสบการณ์การทำงานและพื้นฐานด้านการพัฒนาซอฟต์แวร์แบบกระชับ",
      items: [
        {
          period: "2024 — ปัจจุบัน",
          role: "นักพัฒนาเว็บไซต์ (Full-Stack Developer)",
          organization: "บริษัท ดิจิทัล โซลูชัน จำกัด",
          details:
            "ดูแลและพัฒนาเว็บแอปพลิเคชันสำหรับลูกค้าองค์กร ปรับปรุงความเร็วหน้าเว็บให้โหลดเร็วขึ้น 35% และทำงานร่วมกับทีมออกแบบเพื่อให้ผู้ใช้ทุกรุ่นใช้งานได้ง่าย"
        },
        {
          period: "2023 — 2024",
          role: "นักพัฒนาหน้าเว็บ (Junior Frontend Developer)",
          organization: "สตูดิโอ เว็บคราฟต์",
          details:
            "พัฒนาหน้าเว็บไซต์บริษัทและหน้าร้านค้าออนไลน์ รองรับการใช้งานบนมือถือและมาตรฐานการเข้าถึงเว็บไซต์ (Accessibility)"
        },
        {
          period: "2019 — 2023",
          role: "วิทยาศาสตรบัณฑิต สาขาวิทยาการคอมพิวเตอร์",
          organization: "มหาวิทยาลัยตัวอย่าง แห่งประเทศไทย",
          details:
            "โปรเจกต์จบการศึกษา: ระบบช่วยจัดการนัดหมายและแจ้งเตือนสำหรับคลินิกชุมชน"
        }
      ]
    },

    contact: {
      sectionTitle: "ติดต่อพูดคุยหรือร่วมงาน",
      sectionSubtitle:
        "หากกำลังมองหานักพัฒนาเข้าร่วมทีม หรือมีโปรเจกต์ที่อยากปรึกษา สามารถกดส่งอีเมลหรือทักมาได้ตามช่องทางด้านล่างครับ ปกติตอบกลับภายใน 24 ชั่วโมง",
      emailLabel: "ส่งอีเมลหาผม",
      copyEmailLabel: "คัดลอกอีเมล",
      copyEmailSuccess: "คัดลอกอีเมลเรียบร้อยแล้ว!",
      githubLabel: "เปิดดู GitHub",
      linkedinLabel: "เปิดดู LinkedIn",
      resumeLabel: "ดาวน์โหลดเรซูเม่ (PDF)"
    },

    footer: {
      note: "สร้างด้วย HTML, CSS และ JavaScript — โฮสต์ฟรีบน GitHub Pages",
      backToTop: "กลับขึ้นด้านบน",
      copyrightName: "ก้องภพ แถมศิริ"
    }
  },

  // ==========================================================================
  // เนื้อหาภาษาอังกฤษ (English Content)
  // ==========================================================================
  en: {
    pageTitle: "Kongpob Theamsiri — Full-Stack Web Developer | Portfolio",
    pageDescription: "Developer portfolio of Kongpob Theamsiri — building clear, fast, and easy-to-use web applications.",
    skipToContent: "Skip to main content",
    brandName: "Kongpob Theamsiri",
    brandRoleShort: "Web Developer",
    menuButtonOpen: "Menu",
    menuButtonClose: "Close",
    langSwitchLabel: "ภาษาไทย",
    langSwitchAria: "Switch website language to Thai",

    nav: {
      projects: "Projects",
      skills: "Skills",
      experience: "Experience",
      contact: "Contact"
    },

    hero: {
      statusBadge: "Available for full-time & freelance roles",
      greeting: "Hi!!, I'm",
      name: "Kongpob Theamsiri",
      role: "Full-Stack Web Developer",
      summary:
        "I build clear, fast, and reliable web applications that work effortlessly on mobile and desktop—helping teams and businesses simplify everyday workflows.",
      primaryCta: "View Projects",
      secondaryCta: "Contact Me",
      githubCta: "Visit GitHub",
      quickFacts: [
        { label: "Experience", value: "2 Months" },
        { label: "Shipped Work", value: "2 Projects" },
        { label: "Location", value: "Bangkok / Remote" }
      ],
      avatarAlt: "Profile illustration of Kongpob Theamsiri"
    },

    projects: {
      sectionTitle: "Featured Projects",
      sectionSubtitle:
        "Real-world web applications built to solve everyday problems. Try the live app or inspect the source code directly on GitHub.",
      filters: [
        { id: "all", label: "All Projects" },
        { id: "frontend", label: "Web App" },
        { id: "fullstack", label: "Full-Stack" }
      ],
      demoButton: "Try Live App",
      codeButton: "View Code on GitHub",
      roleLabel: "Role:",
      items: [
        {
          id: "jingreutha",
          category: "fullstack",
          title: "Jing Reu Tha — 210-Card Thai Truth or Dare Party Game",
          summary:
            "A tabletop-inspired 3D flipping card game tailored for close friends and university hangouts. Features 210 curated cards (120 Truths, 72 Dares, 18 Wild action cards), a cozy psychoacoustic Web Audio synthesizer (warm marimba & kalimba with zero harsh tones), Thai Text-to-Speech read-aloud with voice tuning, mid-game deck switching, dark/light themes, and a zero-dependency Node.js server deployed live on Google Cloud Run.",
          role: "UX/UI Design, Web Audio Sound Design & Full-Stack Deployment",
          year: "2027",
          tags: ["HTML5 / Tailwind", "JavaScript", "Web Audio API", "Thai Speech API", "Node.js", "Cloud Run"],
          image: "assets/project-truth-or-dare.svg",
          imageAlt: "Preview of Jing Reu Tha 210-card Thai Truth or Dare party game",
          demoUrl: "https://jingreutha.cloud.run",
          codeUrl: "https://github.com/Burgerlord007/Burgerlord007.github.io/tree/main/jingreutha"
        },
        {
          id: "calfit-th",
          category: "frontend",
          title: "CalFit TH — AI Calorie, TDEE & Hydration Tracker",
          summary:
            "A friendly Thai health web app that calculates daily BMR, TDEE, BMI, and macro targets using Mifflin-St Jeor, visualizes progress with 3 interactive SVG donut rings and a 4-mood avocado mascot, analyzes meal photos with Gemini Vision AI, tracks streaks with a draggable flame widget, and exports 1080×1350 daily summary cards for LINE/IG Stories.",
          role: "UX/UI Design & Full Web Application Development",
          year: "2026",
          tags: ["HTML5 / CSS3", "JavaScript", "Gemini Vision AI", "SVG Charts", "Canvas API", "LocalStorage"],
          image: "assets/project-calfit.svg",
          imageAlt: "Preview of CalFit TH web app showing calorie, macro, and hydration rings",
          demoUrl: "https://burgerlord007.github.io/calfit/",
          codeUrl: "https://github.com/Burgerlord007/Burgerlord007.github.io/tree/main/calfit"
        }
      ]
    },

    skills: {
      sectionTitle: "Skills & Tools",
      sectionSubtitle:
        "Grouped by practical responsibility so hiring teams can see at a glance how I contribute to a project.",
      groups: [
        {
          title: "1. Frontend Development",
          description: "Building fast, readable, and accessible interfaces across every screen size.",
          items: ["HTML5 & Semantic Web", "CSS3 / Responsive Design", "JavaScript (ES6+)", "TypeScript", "React / Next.js"]
        },
        {
          title: "2. Backend & Databases",
          description: "Designing reliable APIs, authentication, and structured data storage.",
          items: ["Node.js & Express", "Python & FastAPI", "REST API Design", "PostgreSQL / MySQL", "Authentication & Security"]
        },
        {
          title: "3. Workflow & Deployment",
          description: "Keeping code clean, tested, and smoothly deployed to production.",
          items: ["Git & GitHub", "GitHub Pages & Actions", "Google Cloud Run", "Docker Basics", "Figma Handoff", "Automated & Manual Testing"]
        }
      ]
    },

    experience: {
      sectionTitle: "Experience & Education",
      sectionSubtitle: "A concise timeline of my software development experience and academic background.",
      items: [
        {
          period: "2024 — Present",
          role: "Full-Stack Web Developer",
          organization: "Digital Solution Co., Ltd.",
          details:
            "Built and maintained web applications for business clients, improved page load speed by 35%, and collaborated with designers to ensure high accessibility."
        },
        {
          period: "2023 — 2024",
          role: "Junior Frontend Developer",
          organization: "WebCraft Studio",
          details:
            "Developed responsive company websites and storefront pages with clean semantic HTML and mobile-first layouts."
        },
        {
          period: "2019 — 2023",
          role: "B.Sc. in Computer Science",
          organization: "Example University of Thailand",
          details:
            "Senior Capstone Project: Community clinic appointment booking and queue notification system."
        }
      ]
    },

    contact: {
      sectionTitle: "Get in Touch",
      sectionSubtitle:
        "Looking for a developer to join your team or help build a project? Reach out via any channel below—I typically reply within 24 hours.",
      emailLabel: "Send Email",
      copyEmailLabel: "Copy Email",
      copyEmailSuccess: "Email copied to clipboard!",
      githubLabel: "Open GitHub",
      linkedinLabel: "Open LinkedIn",
      resumeLabel: "Download Resume (PDF)"
    },

    footer: {
      note: "Built with clean HTML, CSS, and JavaScript — hosted free on GitHub Pages.",
      backToTop: "Back to top",
      copyrightName: "Kongpob Theamsiri"
    }
  }
};
