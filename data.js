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
    pageDescription: "เว็บไซต์รวมผลงานของ ธนภัทร ใจดี นักพัฒนาเว็บไซต์ที่เน้นความเรียบง่าย ใช้งานคล่อง และโหลดเร็ว",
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
        { label: "ผลงานที่ใช้งานจริง", value: "1 โครงการ" },
        { label: "พื้นที่ทำงาน", value: "กรุงเทพฯ / Remote" }
      ],
      avatarAlt: "รูปโปรไฟล์ของ ก้องภพ แถมศิริ"
    },

    projects: {
      sectionTitle: "ผลงานเด่น",
      sectionSubtitle:
        "ตัวอย่างระบบและเว็บไซต์ที่พัฒนาขึ้นเพื่อแก้ปัญหาจริง สามารถกดดูหน้าเว็บตัวอย่างหรือเปิดอ่านโค้ดบน GitHub ได้ทันที",
      filters: [
        { id: "all", label: "ทั้งหมด" },
        { id: "fullstack", label: "ระบบครบวงจร" },
        { id: "frontend", label: "หน้าเว็บไซต์" }
      ],
      demoButton: "ดูตัวอย่างระบบ",
      codeButton: "ดูโค้ดบน GitHub",
      roleLabel: "บทบาท:",
      items: [
        {
          id: "clinic-queue",
          category: "fullstack",
          title: "ระบบจองคิวคลินิกออนไลน์",
          summary:
            "ช่วยให้คนไข้จองคิวล่วงหน้าผ่านมือถือและดูเลขคิวปัจจุบันได้ทันที ลดเวลารอที่หน้าเคาน์เตอร์ลงกว่า 40%",
          role: "ออกแบบหน้าจอและพัฒนาระบบทั้งหมด",
          year: "2026",
          tags: ["HTML/CSS", "JavaScript", "Node.js", "PostgreSQL"],
          image: "assets/project-clinic.svg",
          imageAlt: "ภาพหน้าจอตัวอย่างระบบจองคิวคลินิกออนไลน์",
          demoUrl: "https://burgerlord007.github.io/#projects", // เปลี่ยนเป็นลิงก์เว็บตัวอย่างจริงเมื่อพร้อม
          codeUrl: "https://github.com/Burgerlord007" // เปลี่ยนเป็นลิงก์ Repo ของโปรเจกต์นี้
        },
        {
          id: "shop-stock",
          category: "fullstack",
          title: "ระบบจัดการร้านค้าและสต็อกสินค้า",
          summary:
            "หน้าสรุปยอดขายรายวันและแจ้งเตือนเมื่อสินค้าใกล้หมด เหมาะสำหรับร้านค้าขนาดเล็กที่ต้องการดูยอดขายแบบเข้าใจง่ายในหน้าเดียว",
          role: "พัฒนาหน้าแดชบอร์ดและระบบหลังบ้าน",
          year: "2025",
          tags: ["React", "TypeScript", "Express", "SQLite"],
          image: "assets/project-shop.svg",
          imageAlt: "ภาพหน้าจอตัวอย่างระบบจัดการร้านค้าและสต็อกสินค้า",
          demoUrl: "https://burgerlord007.github.io/#projects",
          codeUrl: "https://github.com/Burgerlord007"
        },
        {
          id: "daily-expense",
          category: "frontend",
          title: "เว็บแอปบันทึกรายรับ-รายจ่ายประจำวัน",
          summary:
            "จดบันทึกค่าใช้จ่ายได้ใน 3 วินาที พร้อมกราฟสรุปหมวดหมู่รายเดือน ใช้งานได้แม้ไม่มีอินเทอร์เน็ตและรองรับตัวอักษรขนาดใหญ่",
          role: "ออกแบบประสบการณ์ผู้ใช้และพัฒนาหน้าเว็บ",
          year: "2025",
          tags: ["JavaScript", "PWA", "LocalStorage", "Responsive UI"],
          image: "assets/project-finance.svg",
          imageAlt: "ภาพหน้าจอตัวอย่างเว็บแอปบันทึกรายรับ-รายจ่าย",
          demoUrl: "https://burgerlord007.github.io/#projects",
          codeUrl: "https://github.com/Burgerlord007"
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
          items: ["Git & GitHub", "GitHub Pages & Actions", "Docker พื้นฐาน", "Figma (รับแบบจากนักออกแบบ)", "ทดสอบการใช้งานจริง (Testing)"]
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
      copyrightName: "ธนภัทร ใจดี"
    }
  },

  // ==========================================================================
  // เนื้อหาภาษาอังกฤษ (English Content)
  // ==========================================================================
  en: {
    pageTitle: "Thanaphat Jaidee — Full-Stack Web Developer | Portfolio",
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
        { label: "Shipped Work", value: "1 Project" },
        { label: "Location", value: "Bangkok / Remote" }
      ],
      avatarAlt: "Profile illustration of Thanaphat Jaidee"
    },

    projects: {
      sectionTitle: "Featured Projects",
      sectionSubtitle:
        "Selected real-world applications built to solve everyday problems. Explore the live demo or inspect the source code directly on GitHub.",
      filters: [
        { id: "all", label: "All Projects" },
        { id: "fullstack", label: "Full-Stack" },
        { id: "frontend", label: "Frontend" }
      ],
      demoButton: "Live Demo",
      codeButton: "View Code on GitHub",
      roleLabel: "Role:",
      items: [
        {
          id: "clinic-queue",
          category: "fullstack",
          title: "Online Clinic Queue System",
          summary:
            "Lets patients book appointments from their phone and track live queue numbers in real time, cutting waiting room time by over 40%.",
          role: "UI Design & Full-Stack Development",
          year: "2026",
          tags: ["HTML/CSS", "JavaScript", "Node.js", "PostgreSQL"],
          image: "assets/project-clinic.svg",
          imageAlt: "Preview of Online Clinic Queue System interface",
          demoUrl: "https://burgerlord007.github.io/#projects", // เปลี่ยนเป็นลิงก์เว็บตัวอย่างจริงเมื่อพร้อม
          codeUrl: "https://github.com/Burgerlord007" // เปลี่ยนเป็นลิงก์ Repo ของโปรเจกต์นี้
        },
        {
          id: "shop-stock",
          category: "fullstack",
          title: "ShopStock Inventory & Sales Dashboard",
          summary:
            "Daily sales overview with automatic low-stock alerts, built for small business owners who want clear numbers on a single screen.",
          role: "Dashboard Frontend & Backend API",
          year: "2025",
          tags: ["React", "TypeScript", "Express", "SQLite"],
          image: "assets/project-shop.svg",
          imageAlt: "Preview of ShopStock Inventory & Sales Dashboard",
          demoUrl: "https://burgerlord007.github.io/#projects",
          codeUrl: "https://github.com/Burgerlord007"
        },
        {
          id: "daily-expense",
          category: "frontend",
          title: "Daily Expense Tracker Web App",
          summary:
            "Record daily income and expenses in 3 seconds with monthly category breakdowns. Works offline with large, accessible typography.",
          role: "UX Design & Frontend Development",
          year: "2025",
          tags: ["JavaScript", "PWA", "LocalStorage", "Responsive UI"],
          image: "assets/project-finance.svg",
          imageAlt: "Preview of Daily Expense Tracker web app",
          demoUrl: "https://burgerlord007.github.io/#projects",
          codeUrl: "https://github.com/Burgerlord007"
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
          items: ["Git & GitHub", "GitHub Pages & Actions", "Docker Basics", "Figma Handoff", "Automated & Manual Testing"]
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
