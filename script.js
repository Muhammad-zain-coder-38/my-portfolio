AOS.init({ duration: 1000 });

document.addEventListener("DOMContentLoaded", () => {
  const icons = document.querySelectorAll(".icon-display");
  let currentIndex = 0;
  function cycleIcons() {
    icons[currentIndex]?.classList.remove("active");
    currentIndex = (currentIndex + 1) % icons.length;
    icons[currentIndex]?.classList.add("active");
  }
  if (icons.length) {
    icons[0].classList.add("active");
    setInterval(cycleIcons, 1500);
  }

  const translations = {
    en: {
      portfolio_title: "Zain's Portfolio",
      nav_home: "Home",
      nav_about: "About",
      nav_skills: "Skills",
      nav_projects: "Projects",
      nav_contact: "Contact",
      hero_title: "Hello, I'm <span class='text-accent'>M.Zain</span>",
      hero_typed_strings_1: "A Creative Frontend Developer",
      hero_typed_strings_2: "Passionate about UI/UX Design",
      hero_typed_strings_3: "Building Responsive Web Applications",
      hero_typed_strings_4: "Bringing Ideas to Life Through Code",
      hero_hire_me: "Hire Me",
      hero_download_cv: "Download CV",
      about_title: "About Me",
      about_p1:
        "I am Zain passionate frontend developer with a keen eye for design and user experience. I love bringing ideas to life through code and creating intuitive, responsive, and aesthetic websites.",
      about_p2:
        "My journey into web development started with a curiosity about how things work online, and it quickly grew into a passion for building beautiful and functional applications. I'm always eager to learn new technologies and improve my craft.",
      about_explore_projects: "Explore Projects",
      stats_projects_completed: "Projects Completed",
      stats_competitions_attended: "Competitions Attended",
      stats_happy_clients: "Happy Clients",
      skills_title: "Skills",
      skill_html_css: "Building responsive and modern web layouts.",
      skill_javascript: "Creating interactive and dynamic web experiences.",
      skill_react: "Developing robust single-page applications.",
      skill_bootstrap: "Fast and responsive UI development.",
      skill_git: "Version control and collaborative development.",
      skill_ui_ux: "Focus on intuitive and engaging user interfaces.",
      skill_php: "Backend scripting for dynamic web applications.",
      skill_seo: "Optimizing websites for better search visibility.",
      projects_title: "Future Projects",
      project_portfolio_title: "Responsive Portfolio Template",
      project_portfolio_desc:
        "Portfolio website made using HTML5 & CSS3 with modern layouts and responsive design.",
      project_weather_app_title: "React Weather App",
      project_weather_app_desc:
        "Real-time weather updates using React.js, API integration, and reusable components.",
      project_ecommerce_title: "E-commerce Storefront",
      project_ecommerce_desc:
        "Responsive e-commerce UI developed with Bootstrap 5 featuring product grid & filters.",
      project_full_stack_title: "Full-Stack Web App",
      project_full_stack_desc:
        "A complete web application with user authentication, REST APIs, and database integration using MERN stack.",
      project_landing_page_title: "Landing Page",
      project_landing_page_desc:
        "Modern responsive landing page with smooth animations, call-to-action buttons, and conversion-focused UI.",
      project_hospital_website_title: "Hospital Website",
      project_hospital_website_desc:
        "Comprehensive hospital platform with doctor booking, lab test scheduling, and responsive healthcare UI.",
      project_live_demo: "Live Demo",
      contact_title: "Let’s Connect",
      contact_teaser:
        "Have an idea, a project, or just want to say hello? I’d love to hear from you! Whether it's collaboration, feedback, or a creative discussion — your message is always welcome.",
      contact_note:
        "Let’s turn your ideas into something amazing. Reach out and I’ll get back to you as soon as possible.",
      contact_btn: "Send a Message",
      footer_about_title: "About Zain",
      footer_about_text:
        "Zain is a passionate frontend developer dedicated to crafting visually appealing, functional, and responsive websites. With a creative touch in UI/UX, he ensures every project delivers a seamless user experience.",
      footer_quick_links_title: "Quick Links",
      footer_contact_info_title: "Contact Info",
      footer_location: "Karachi, Pakistan",
      footer_copyright: "&copy; 2025 Zain's Portfolio. All rights reserved.",
      sweetalert_title: "Live Demo Coming Soon!",
      sweetalert_text:
        "This project will be available for live preview shortly.",
      sweetalert_confirm: "Got it!",
      contact_sidebar_title: "Contact Us",
      contact_form_title: "Get in Touch",
      contact_form_description:
        "Say hello, share your thoughts, or start a new project.",
      label_name: "Your Name",
      label_email: "Your Email",
      label_message: "Your Message",
      placeholder_name_floating: "Enter your name",
      placeholder_email_floating: "Enter your email",
      placeholder_message_floating: "Type your message here...",
      btn_send: "Send Message",
      footer_location: "Karachi, Pakistan",
        
    },
    ur: {
      portfolio_title: "زین کا پورٹ فولیو",
      nav_home: "ہوم",
      nav_about: "میرے بارے میں",
      nav_skills: "مہارتیں",
      nav_projects: "منصوبے",
      nav_contact: "رابطہ",
      hero_title: "ہیلو، میں ہوں <span class='text-accent'>محمد زین</span>",
      hero_typed_strings_1: "ایک تخلیقی فرنٹ اینڈ ڈویلپر",
      hero_typed_strings_2: "UI/UX ڈیزائن کے بارے میں پرجوش",
      hero_typed_strings_3: "ریسپانسیو ویب ایپلیکیشنز بنانا",
      hero_typed_strings_4: "کوڈ کے ذریعے خیالات کو حقیقت بنانا",
      hero_hire_me: "مجھے ہائر کریں",
      hero_download_cv: "سی وی ڈاؤن لوڈ کریں",
      about_title: "میرے بارے میں",
      about_p1:
        "میں زین ہوں، ایک پرجوش فرنٹ اینڈ ڈویلپر جو ڈیزائن اور صارف کے تجربے پر گہری نظر رکھتا ہے۔ مجھے کوڈ کے ذریعے خیالات کو حقیقت بنانا اور بدیہی، ریسپانسیو اور جمالیاتی ویب سائٹس بنانا پسند ہے۔",
      about_p2:
        "ویب ڈویلپمنٹ میں میرا سفر آن لائن چیزوں کے کام کرنے کے طریقے کے بارے میں تجسس سے شروع ہوا، اور یہ جلد ہی خوبصورت اور فعال ایپلی کیشنز بنانے کے جنون میں بدل گیا۔ میں ہمیشہ نئی ٹیکنالوجیز سیکھنے اور اپنی مہارت کو بہتر بنانے کے لیے بے تاب رہتا ہوں۔",
      about_explore_projects: "منصوبے دیکھیں",
      stats_projects_completed: "مکمل شدہ منصوبے",
      stats_competitions_attended: "مقابلوں میں شرکت",
      stats_happy_clients: "خوش گاہک",
      skills_title: "مہارتیں",
      skill_html_css: "ریسپانسیو اور جدید ویب لے آؤٹس بنانا۔",
      skill_javascript: "انٹرایکٹو اور متحرک ویب تجربات تخلیق کرنا۔",
      skill_react: "مضبوط سنگل پیج ایپلیکیشنز تیار کرنا۔",
      skill_bootstrap: "تیز اور ریسپانسیو UI ڈویلپمنٹ۔",
      skill_git: "ورژن کنٹرول اور باہمی تعاون پر مبنی ترقی۔",
      skill_ui_ux: "بدیہی اور پرکشش یوزر انٹرفیس پر توجہ۔",
      skill_php: "متحرک ویب ایپلیکیشنز کے لیے بیک اینڈ اسکرپٹنگ۔",
      skill_seo: "بہتر سرچ ویزیبلٹی کے لیے ویب سائٹس کو بہتر بنانا۔",
      projects_title: "مستقبل کے منصوبے",
      project_portfolio_title: "ریسپانسیو پورٹ فولیو ٹیمپلیٹ",
      project_portfolio_desc:
        "HTML5 اور CSS3 کے ساتھ جدید لے آؤٹس اور ریسپانسیو ڈیزائن کا استعمال کرتے ہوئے بنائی گئی پورٹ فولیو ویب سائٹ۔",
      project_weather_app_title: "ری ایکٹ ویدر ایپ",
      project_weather_app_desc:
        "ری ایکٹ ڈاٹ جے ایس، API انٹیگریشن، اور دوبارہ قابل استعمال اجزاء کا استعمال کرتے ہوئے حقیقی وقت میں موسم کی اپ ڈیٹس۔",
      project_ecommerce_title: "ای کامرس اسٹور فرنٹ",
      project_ecommerce_desc:
        "بوسٹراپ 5 کے ساتھ تیار کردہ ریسپانسیو ای کامرس UI جس میں پروڈکٹ گرڈ اور فلٹرز شامل ہیں۔",
      project_full_stack_title: "فل اسٹیک ویب ایپ",
      project_full_stack_desc:
        "صارف کی تصدیق، REST APIs، اور MERN اسٹیک کا استعمال کرتے ہوئے ڈیٹا بیس انٹیگریشن کے ساتھ ایک مکمل ویب ایپلیکیشن۔",
      project_landing_page_title: "لینڈنگ پیج",
      project_landing_page_desc:
        "ہموار اینیمیشنز، کال ٹو ایکشن بٹن، اور کنورژن پر مرکوز UI کے ساتھ جدید ریسپانسیو لینڈنگ پیج۔",
      project_hospital_website_title: "ہسپتال کی ویب سائٹ",
      project_hospital_website_desc:
        "ڈاکٹر بکنگ، لیب ٹیسٹ شیڈولنگ، اور ریسپانسیو ہیلتھ کیئر UI کے ساتھ جامع ہسپتال پلیٹ فارم۔",
      project_live_demo: "لائیو ڈیمو",
      contact_title: "آئیے جڑتے ہیں",
      contact_teaser:
        "کوئی خیال، منصوبہ، یا صرف ہیلو کہنا چاہتے ہیں؟ مجھے آپ سے سن کر خوشی ہوگی! چاہے یہ تعاون ہو، رائے ہو، یا تخلیقی بحث — آپ کا پیغام ہمیشہ خوش آئند ہے۔",
      contact_note:
        "آئیے آپ کے خیالات کو کچھ حیرت انگیز بناتے ہیں۔ رابطہ کریں اور میں جلد از جلد آپ سے رابطہ کروں گا۔",
      contact_btn: "پیغام بھیجیں",
      footer_about_title: "زین کے بارے میں",
      footer_about_text:
        "زین ایک پرجوش فرنٹ اینڈ ڈویلپر ہے جو بصری طور پر دلکش، فعال، اور ریسپانسیو ویب سائٹس بنانے کے لیے وقف ہے۔ UI/UX میں تخلیقی ٹچ کے ساتھ، وہ ہر پروجیکٹ میں ہموار صارف کا تجربہ یقینی بناتا ہے۔",
      footer_quick_links_title: "فوری لنکس",
      footer_contact_info_title: "رابطہ کی معلومات",
      footer_location: "کراچی، پاکستان",
      footer_copyright: "&copy; 2025 زین کا پورٹ فولیو۔ تمام حقوق محفوظ ہیں۔",
      sweetalert_title: "لائیو ڈیمو جلد آرہا ہے!",
      sweetalert_text: "یہ پروجیکٹ جلد ہی لائیو پیش نظارہ کے لیے دستیاب ہوگا۔",
      sweetalert_confirm: "سمجھ گیا!",
      contact_sidebar_title: "رابطہ کریں",
      contact_form_title: "ہم سے رابطہ کریں",
      contact_form_description:
        "سلام کریں، اپنے خیالات شیئر کریں، یا نیا منصوبہ شروع کریں۔",
      label_name: "آپ کا نام",
      label_email: "آپ کا ای میل",
      label_message: "آپ کا پیغام",
      placeholder_name_floating: "اپنا نام درج کریں",
      placeholder_email_floating: "اپنا ای میل درج کریں",
      placeholder_message_floating: "یہاں اپنا پیغام لکھیں...",
      btn_send: "پیغام بھیجیں",
      footer_location: "کراچی، پاکستان",
      
    },

    ms: {
      portfolio_title: "Portfolio Zain",
      nav_home: "Laman Utama",
      nav_about: "Tentang",
      nav_skills: "Kemahiran",
      nav_projects: "Projek",
      nav_contact: "Hubungi",
      hero_title: "Hai, saya <span class='text-accent'>M.Zain</span>",
      hero_typed_strings_1: "Pembangun Frontend Kreatif",
      hero_typed_strings_2: "Bercita-cita dalam Reka Bentuk UI/UX",
      hero_typed_strings_3: "Membina Aplikasi Web Responsif",
      hero_typed_strings_4: "Merealisasikan Idea Melalui Kod",
      hero_hire_me: "Sewa Saya",
      hero_download_cv: "Muat Turun CV",
      about_title: "Tentang Saya",
      about_p1:
        "Saya Zain, seorang pembangun frontend yang berdedikasi dengan minat mendalam terhadap reka bentuk dan pengalaman pengguna. Saya suka menjadikan idea menjadi realiti melalui kod dan mencipta laman web yang intuitif, responsif, dan estetik.",
      about_p2:
        "Perjalanan saya dalam pembangunan web bermula dengan rasa ingin tahu bagaimana perkara berfungsi dalam talian, dan cepat menjadi minat untuk membina aplikasi yang cantik dan berfungsi. Saya sentiasa ingin mempelajari teknologi baru dan meningkatkan kemahiran saya.",
      about_explore_projects: "Terokai Projek",
      stats_projects_completed: "Projek Selesai",
      stats_competitions_attended: "Pertandingan Dihadiri",
      stats_happy_clients: "Pelanggan Puas",
      skills_title: "Kemahiran",
      skill_html_css: "Membina susun atur web yang responsif dan moden.",
      skill_javascript: "Mencipta pengalaman web interaktif dan dinamik.",
      skill_react: "Membangun aplikasi satu halaman yang kukuh.",
      skill_bootstrap: "Pembangunan UI yang pantas dan responsif.",
      skill_git: "Kawalan versi dan pembangunan kolaboratif.",
      skill_ui_ux: "Fokus pada antara muka pengguna yang intuitif dan menarik.",
      skill_php: "Skrip backend untuk aplikasi web dinamik.",
      skill_seo:
        "Mengoptimumkan laman web untuk keterlihatan carian yang lebih baik.",
      projects_title: "Projek Akan Datang",
      project_portfolio_title: "Templat Portfolio Responsif",
      project_portfolio_desc:
        "Laman web portfolio dibina menggunakan HTML5 & CSS3 dengan susun atur moden dan reka bentuk responsif.",
      project_weather_app_title: "Aplikasi Cuaca React",
      project_weather_app_desc:
        "Kemaskini cuaca masa nyata menggunakan React.js, integrasi API, dan komponen boleh digunakan semula.",
      project_ecommerce_title: "Kedai E-dagang",
      project_ecommerce_desc:
        "UI e-dagang responsif dibangunkan dengan Bootstrap 5 termasuk grid produk & penapis.",
      project_full_stack_title: "Aplikasi Web Full-Stack",
      project_full_stack_desc:
        "Aplikasi web lengkap dengan pengesahan pengguna, REST API, dan integrasi pangkalan data menggunakan MERN stack.",
      project_landing_page_title: "Halaman Pendaratan",
      project_landing_page_desc:
        "Halaman pendaratan responsif moden dengan animasi lancar, butang call-to-action, dan UI berfokuskan penukaran.",
      project_hospital_website_title: "Laman Web Hospital",
      project_hospital_website_desc:
        "Platform hospital menyeluruh dengan tempahan doktor, penjadualan ujian makmal, dan UI penjagaan kesihatan responsif.",
      project_live_demo: "Demo Langsung",
      contact_title: "Mari Berhubung",
      contact_teaser:
        "Ada idea, projek, atau sekadar ingin menyapa? Saya ingin mendengar daripada anda!",
      contact_note: "Hubungi saya dan saya akan membalas secepat mungkin.",
      contact_btn: "Hantar Mesej",
      footer_about_title: "Tentang Zain",
      footer_about_text:
        "Zain adalah pembangun frontend yang berdedikasi untuk menghasilkan laman web yang menarik secara visual, berfungsi, dan responsif.",
      footer_quick_links_title: "Pautan Pantas",
      footer_contact_info_title: "Maklumat Hubungan",
      footer_location: "Karachi, Pakistan",
      footer_copyright: "&copy; 2025 Portfolio Zain. Hak cipta terpelihara.",
      sweetalert_title: "Demo Langsung Akan Datang!",
      sweetalert_text:
        "Projek ini akan tersedia untuk pratonton secara langsung tidak lama lagi.",
      sweetalert_confirm: "Faham!",
      contact_sidebar_title: "Hubungi Kami",
      contact_form_title: "Hubungi Saya",
      contact_form_description:
        "Ucapkan salam, kongsi idea anda, atau mulakan projek baharu bersama saya.",
      label_name: "Nama Anda",
      label_email: "Emel Anda",
      label_message: "Mesej Anda",
      placeholder_name_floating: "Masukkan nama anda",
      placeholder_email_floating: "Masukkan emel anda",
      placeholder_message_floating: "Tulis mesej anda di sini...",
      btn_send: "Hantar Mesej",
      footer_location: "Karachi, Pakistan",
    },
    es: {
      portfolio_title: "Portafolio de Zain",
      nav_home: "Inicio",
      nav_about: "Acerca de",
      nav_skills: "Habilidades",
      nav_projects: "Proyectos",
      nav_contact: "Contacto",
      hero_title: "Hola, soy <span class='text-accent'>M.Zain</span>",
      hero_typed_strings_1: "Desarrollador Frontend Creativo",
      hero_typed_strings_2: "Apasionado por el Diseño UI/UX",
      hero_typed_strings_3: "Construyendo Aplicaciones Web Responsivas",
      hero_typed_strings_4: "Dando Vida a las Ideas con Código",
      hero_hire_me: "Contrátame",
      hero_download_cv: "Descargar CV",
      about_title: "Sobre Mí",
      about_p1:
        "Soy Zain, un desarrollador frontend apasionado con un gran interés por el diseño y la experiencia del usuario. Me encanta hacer realidad las ideas mediante código y crear sitios web intuitivos, responsivos y estéticos.",
      about_p2:
        "Mi viaje en el desarrollo web comenzó con la curiosidad de cómo funcionan las cosas en línea, y rápidamente se convirtió en una pasión por construir aplicaciones hermosas y funcionales. Siempre estoy dispuesto a aprender nuevas tecnologías y mejorar mis habilidades.",
      about_explore_projects: "Explorar Proyectos",
      stats_projects_completed: "Proyectos Completados",
      stats_competitions_attended: "Competencias Asistidas",
      stats_happy_clients: "Clientes Satisfechos",
      skills_title: "Habilidades",
      skill_html_css: "Creando diseños web modernos y responsivos.",
      skill_javascript:
        "Desarrollando experiencias web interactivas y dinámicas.",
      skill_react: "Desarrollando aplicaciones SPA robustas.",
      skill_bootstrap: "Desarrollo UI rápido y responsivo.",
      skill_git: "Control de versiones y desarrollo colaborativo.",
      skill_ui_ux: "Enfocado en interfaces de usuario intuitivas y atractivas.",
      skill_php: "Scripting backend para aplicaciones web dinámicas.",
      skill_seo: "Optimizando sitios web para mejor visibilidad en buscadores.",
      projects_title: "Proyectos Futuros",
      project_portfolio_title: "Plantilla de Portafolio Responsiva",
      project_portfolio_desc:
        "Sitio web de portafolio construido con HTML5 & CSS3 con diseños modernos y responsivos.",
      project_weather_app_title: "App del Clima en React",
      project_weather_app_desc:
        "Actualizaciones de clima en tiempo real usando React.js, integración de API y componentes reutilizables.",
      project_ecommerce_title: "Tienda E-commerce",
      project_ecommerce_desc:
        "UI e-commerce responsiva desarrollada con Bootstrap 5 incluyendo grid de productos y filtros.",
      project_full_stack_title: "Aplicación Web Full-Stack",
      project_full_stack_desc:
        "Aplicación web completa con autenticación de usuarios, APIs REST y base de datos usando MERN stack.",
      project_landing_page_title: "Página de Aterrizaje",
      project_landing_page_desc:
        "Página de aterrizaje moderna y responsiva con animaciones suaves, botones CTA y UI enfocada en conversiones.",
      project_hospital_website_title: "Sitio Web de Hospital",
      project_hospital_website_desc:
        "Plataforma hospitalaria completa con reservas de doctores, programación de pruebas de laboratorio y UI de salud responsiva.",
      project_live_demo: "Demo en Vivo",
      contact_title: "Conectemos",
      contact_teaser:
        "¿Tienes una idea, proyecto, o solo quieres saludar? ¡Me encantaría saber de ti!",
      contact_note: "Envíame un mensaje y te responderé lo antes posible.",
      contact_btn: "Enviar Mensaje",
      footer_about_title: "Sobre Zain",
      footer_about_text:
        "Zain es un desarrollador frontend apasionado dedicado a crear sitios web visualmente atractivos, funcionales y responsivos.",
      footer_quick_links_title: "Enlaces Rápidos",
      footer_contact_info_title: "Información de Contacto",
      footer_location: "Karachi, Pakistán",
      footer_copyright:
        "&copy; 2025 Portafolio de Zain. Todos los derechos reservados.",
      sweetalert_title: "¡Demo en Vivo Próximamente!",
      sweetalert_text:
        "Este proyecto estará disponible para vista previa en vivo pronto.",
      sweetalert_confirm: "¡Entendido!",
      contact_sidebar_title: "Contáctanos",
      contact_form_title: "Ponte en Contacto",
      contact_form_description:
        "Saluda, comparte tus ideas o inicia un nuevo proyecto conmigo.",
      label_name: "Tu Nombre",
      label_email: "Tu Correo Electrónico",
      label_message: "Tu Mensaje",
      placeholder_name_floating: "Escribe tu nombre",
      placeholder_email_floating: "Escribe tu correo electrónico",
      placeholder_message_floating: "Escribe tu mensaje aquí...",
      btn_send: "Enviar Mensaje",
      footer_location: "Karachi, Pakistán",
    },
    fr: {
      portfolio_title: "Portfolio de Zain",
      nav_home: "Accueil",
      nav_about: "À propos",
      nav_skills: "Compétences",
      nav_projects: "Projets",
      nav_contact: "Contact",
      hero_title: "Bonjour, je suis <span class='text-accent'>M.Zain</span>",
      hero_typed_strings_1: "Développeur Frontend Créatif",
      hero_typed_strings_2: "Passionné par le Design UI/UX",
      hero_typed_strings_3: "Création d'Applications Web Responsives",
      hero_typed_strings_4: "Donner Vie aux Idées avec du Code",
      hero_hire_me: "Engagez-moi",
      hero_download_cv: "Télécharger CV",
      about_title: "À propos de moi",
      about_p1:
        "Je suis Zain, un développeur frontend passionné avec un œil attentif au design et à l'expérience utilisateur. J'aime concrétiser les idées grâce au code et créer des sites web intuitifs, responsives et esthétiques.",
      about_p2:
        "Mon parcours dans le développement web a commencé par la curiosité de comprendre le fonctionnement des choses en ligne, et il est rapidement devenu une passion pour construire des applications belles et fonctionnelles. Je suis toujours désireux d'apprendre de nouvelles technologies et d'améliorer mes compétences.",
      about_explore_projects: "Explorer les Projets",
      stats_projects_completed: "Projets Réalisés",
      stats_competitions_attended: "Compétitions Participées",
      stats_happy_clients: "Clients Satisfaits",
      skills_title: "Compétences",
      skill_html_css: "Création de mises en page web modernes et responsives.",
      skill_javascript:
        "Création d’expériences web interactives et dynamiques.",
      skill_react: "Développement d’applications SPA robustes.",
      skill_bootstrap: "Développement UI rapide et responsive.",
      skill_git: "Gestion de versions et développement collaboratif.",
      skill_ui_ux:
        "Focus sur des interfaces utilisateur intuitives et attrayantes.",
      skill_php: "Scripting backend pour applications web dynamiques.",
      skill_seo: "Optimisation des sites web pour une meilleure visibilité.",
      projects_title: "Projets Futurs",
      project_portfolio_title: "Template de Portfolio Responsive",
      project_portfolio_desc:
        "Site web de portfolio construit avec HTML5 & CSS3 avec des mises en page modernes et responsives.",
      project_weather_app_title: "Application Météo en React",
      project_weather_app_desc:
        "Mises à jour météo en temps réel utilisant React.js, intégration d’API et composants réutilisables.",
      project_ecommerce_title: "Boutique E-commerce",
      project_ecommerce_desc:
        "UI e-commerce responsive développée avec Bootstrap 5 incluant grille de produits et filtres.",
      project_full_stack_title: "Application Web Full-Stack",
      project_full_stack_desc:
        "Application web complète avec authentification utilisateur, API REST et intégration de base de données avec MERN stack.",
      project_landing_page_title: "Page d’Atterrissage",
      project_landing_page_desc:
        "Page d’atterrissage moderne et responsive avec animations fluides, boutons CTA et UI orientée conversion.",
      project_hospital_website_title: "Site Web d’Hôpital",
      project_hospital_website_desc:
        "Plateforme hospitalière complète avec réservation de médecins, planification de tests de laboratoire et UI santé responsive.",
      project_live_demo: "Démo en Direct",
      contact_title: "Connectons-nous",
      contact_teaser:
        "Une idée, un projet ou juste dire bonjour ? J’aimerais avoir de vos nouvelles !",
      contact_note:
        "Envoyez-moi un message et je vous répondrai dès que possible.",
      contact_btn: "Envoyer un Message",
      footer_about_title: "À propos de Zain",
      footer_about_text:
        "Zain est un développeur frontend passionné dédié à la création de sites web visuellement attractifs, fonctionnels et responsives.",
      footer_quick_links_title: "Liens Rapides",
      footer_contact_info_title: "Infos de Contact",
      footer_location: "Karachi, Pakistan",
      footer_copyright: "&copy; 2025 Portfolio de Zain. Tous droits réservés.",
      sweetalert_title: "Démo en Direct Bientôt !",
      sweetalert_text:
        "Ce projet sera bientôt disponible pour un aperçu en direct.",
      sweetalert_confirm: "Compris !",
      contact_sidebar_title: "Contactez-nous",
      contact_form_title: "Entrer en Contact",
      contact_form_description:
        "Dites bonjour, partagez vos idées ou lancez un nouveau projet avec moi.",
      label_name: "Votre Nom",
      label_email: "Votre Email",
      label_message: "Votre Message",
      placeholder_name_floating: "Entrez votre nom",
      placeholder_email_floating: "Entrez votre adresse e-mail",
      placeholder_message_floating: "Écrivez votre message ici...",
      btn_send: "Envoyer le Message",
      footer_location: "Karachi, Pakistan",
    },
    hi: {
      portfolio_title: "जैन का पोर्टफोलियो",
      nav_home: "होम",
      nav_about: "मेरे बारे में",
      nav_skills: "कौशल",
      nav_projects: "प्रोजेक्ट्स",
      nav_contact: "संपर्क",
      hero_title: "नमस्ते, मैं हूँ <span class='text-accent'>M.Zain</span>",
      hero_typed_strings_1: "एक क्रिएटिव फ्रंटेंड डेवलपर",
      hero_typed_strings_2: "UI/UX डिज़ाइन के लिए उत्साही",
      hero_typed_strings_3: "रिस्पॉन्सिव वेब एप्लिकेशन बनाना",
      hero_typed_strings_4: "कोड के माध्यम से विचारों को जीवन देना",
      hero_hire_me: "मुझे हायर करें",
      hero_download_cv: "सीवी डाउनलोड करें",
      about_title: "मेरे बारे में",
      about_p1:
        "मैं जैन हूँ, एक उत्साही फ्रंटेंड डेवलपर, जो डिज़ाइन और यूजर एक्सपीरियंस पर ध्यान देता है। मुझे कोड के माध्यम से विचारों को वास्तविकता में बदलना और सहज, रिस्पॉन्सिव और एस्थेटिक वेबसाइट्स बनाना पसंद है।",
      about_p2:
        "वेब डेवलपमेंट में मेरी यात्रा ऑनलाइन चीज़ों के काम करने के तरीके के प्रति जिज्ञासा से शुरू हुई, और यह जल्दी ही सुंदर और फंक्शनल एप्लिकेशन बनाने के जुनून में बदल गई। मैं हमेशा नई तकनीकें सीखने और अपने कौशल को सुधारने के लिए उत्सुक रहता हूँ।",
      about_explore_projects: "प्रोजेक्ट्स देखें",
      stats_projects_completed: "पूर्ण प्रोजेक्ट्स",
      stats_competitions_attended: "प्रतियोगिताओं में भाग लिया",
      stats_happy_clients: "खुश क्लाइंट्स",
      skills_title: "कौशल",
      skill_html_css: "रिस्पॉन्सिव और आधुनिक वेब लेआउट बनाना।",
      skill_javascript: "इंटरएक्टिव और डायनामिक वेब अनुभव बनाना।",
      skill_react: "मजबूत सिंगल पेज एप्लिकेशन बनाना।",
      skill_bootstrap: "तेज़ और रिस्पॉन्सिव UI डेवलपमेंट।",
      skill_git: "वर्ज़न कंट्रोल और सहयोगी विकास।",
      skill_ui_ux: "इंट्यूटिव और आकर्षक यूजर इंटरफेस पर ध्यान।",
      skill_php: "डायनामिक वेब एप्लिकेशन के लिए बैकएंड स्क्रिप्टिंग।",
      skill_seo: "बेहतर खोज दृश्यता के लिए वेबसाइट्स का अनुकूलन।",
      projects_title: "भविष्य के प्रोजेक्ट्स",
      project_portfolio_title: "रिस्पॉन्सिव पोर्टफोलियो टेम्पलेट",
      project_portfolio_desc:
        "HTML5 और CSS3 का उपयोग करके आधुनिक लेआउट और रिस्पॉन्सिव डिज़ाइन वाली पोर्टफोलियो वेबसाइट।",
      project_weather_app_title: "React वेदर एप",
      project_weather_app_desc:
        "React.js, API इंटीग्रेशन और रीयूजेबल कंपोनेंट्स के साथ रीयल-टाइम मौसम अपडेट।",
      project_ecommerce_title: "ई-कॉमर्स स्टोरफ़्रंट",
      project_ecommerce_desc:
        "Bootstrap 5 के साथ रिस्पॉन्सिव ई-कॉमर्स UI जिसमें प्रोडक्ट ग्रिड और फ़िल्टर्स शामिल हैं।",
      project_full_stack_title: "फुल-स्टैक वेब एप",
      project_full_stack_desc:
        "यूज़र ऑथेंटिकेशन, REST APIs और डेटाबेस इंटीग्रेशन के साथ एक पूर्ण वेब एप्लिकेशन।",
      project_landing_page_title: "लैंडिंग पेज",
      project_landing_page_desc:
        "स्मूथ एनिमेशन, कॉल-टू-एक्शन बटन और कन्वर्ज़न-फोकस्ड UI के साथ आधुनिक रिस्पॉन्सिव लैंडिंग पेज।",
      project_hospital_website_title: "अस्पताल वेबसाइट",
      project_hospital_website_desc:
        "डॉक्टर बुकिंग, लैब टेस्ट शेड्यूलिंग और रिस्पॉन्सिव हेल्थकेयर UI के साथ व्यापक अस्पताल प्लेटफ़ॉर्म।",
      project_live_demo: "लाइव डेमो",
      contact_title: "संपर्क करें",
      contact_teaser:
        "कोई आइडिया, प्रोजेक्ट या बस नमस्ते कहना चाहते हैं? मैं आपसे सुनकर खुश हूँ!",
      contact_note:
        "अपने आइडिया को कुछ शानदार में बदलने के लिए संदेश भेजें, मैं जल्द ही जवाब दूँगा।",
      contact_btn: "संदेश भेजें",
      footer_about_title: "जैन के बारे में",
      footer_about_text:
        "जैन एक उत्साही फ्रंटेंड डेवलपर है जो विज़ुअली अपीलिंग, फंक्शनल और रिस्पॉन्सिव वेबसाइट्स बनाने के लिए समर्पित है।",
      footer_quick_links_title: "त्वरित लिंक",
      footer_contact_info_title: "संपर्क जानकारी",
      footer_location: "कराची, पाकिस्तान",
      footer_copyright: "&copy; 2025 जैन का पोर्टफोलियो। सर्वाधिकार सुरक्षित।",
      sweetalert_title: "लाइव डेमो जल्द आ रहा है!",
      sweetalert_text: "यह प्रोजेक्ट जल्द ही लाइव प्रिव्यू के लिए उपलब्ध होगा।",
      sweetalert_confirm: "समझ गया!",
      contact_sidebar_title: "संपर्क करें",
      contact_form_title: "हमसे जुड़ें",
      contact_form_description:
        "नमस्ते कहें, अपने विचार साझा करें या एक नया प्रोजेक्ट शुरू करें।",
      label_name: "आपका नाम",
      label_email: "आपका ईमेल",
      label_message: "आपका संदेश",
      placeholder_name_floating: "अपना नाम दर्ज करें",
      placeholder_email_floating: "अपना ईमेल दर्ज करें",
      placeholder_message_floating: "यहाँ अपना संदेश लिखें...",
      btn_send: "संदेश भेजें",
      footer_location: "कराची, पाकिस्तान",
    },
    ar: {
      portfolio_title: "محفظة زين",
      nav_home: "الرئيسية",
      nav_about: "من أنا",
      nav_skills: "المهارات",
      nav_projects: "المشاريع",
      nav_contact: "اتصل بي",
      hero_title: "مرحباً، أنا <span class='text-accent'>M.Zain</span>",
      hero_typed_strings_1: "مطور فرونت إند مبدع",
      hero_typed_strings_2: "شغوف بتصميم UI/UX",
      hero_typed_strings_3: "بناء تطبيقات ويب متجاوبة",
      hero_typed_strings_4: "تحويل الأفكار إلى حقيقة عبر الكود",
      hero_hire_me: "استأجرني",
      hero_download_cv: "تحميل السيرة الذاتية",
      about_title: "من أنا",
      about_p1:
        "أنا زين، مطور فرونت إند شغوف ولديه عين دقيقة للتصميم وتجربة المستخدم. أحب تحويل الأفكار إلى واقع من خلال الكود وإنشاء مواقع ويب بديهية، متجاوبة وجمالية.",
      about_p2:
        "بدأت رحلتي في تطوير الويب بدافع الفضول حول كيفية عمل الأشياء عبر الإنترنت، وسرعان ما تحولت إلى شغف لبناء تطبيقات جميلة وعملية. أنا دائماً متحمس لتعلم تقنيات جديدة وتحسين مهاراتي.",
      about_explore_projects: "استكشاف المشاريع",
      stats_projects_completed: "المشاريع المنجزة",
      stats_competitions_attended: "المسابقات المشاركة",
      stats_happy_clients: "عملاء سعداء",
      skills_title: "المهارات",
      skill_html_css: "بناء تخطيطات ويب حديثة ومتجاوبة.",
      skill_javascript: "إنشاء تجارب ويب تفاعلية وديناميكية.",
      skill_react: "تطوير تطبيقات صفحات مفردة قوية.",
      skill_bootstrap: "تطوير واجهة مستخدم سريع ومتجاوب.",
      skill_git: "إدارة النسخ والتطوير التعاوني.",
      skill_ui_ux: "التركيز على واجهات مستخدم بديهية وجذابة.",
      skill_php: "البرمجة الخلفية لتطبيقات ويب ديناميكية.",
      skill_seo: "تحسين المواقع لتحسين ظهور البحث.",
      projects_title: "المشاريع المستقبلية",
      project_portfolio_title: "قالب محفظة متجاوب",
      project_portfolio_desc:
        "موقع محفظة تم إنشاؤه باستخدام HTML5 وCSS3 مع تصميم حديث ومتجاوب.",
      project_weather_app_title: "تطبيق الطقس React",
      project_weather_app_desc:
        "تحديثات الطقس في الوقت الحقيقي باستخدام React.js ودمج API والمكونات القابلة لإعادة الاستخدام.",
      project_ecommerce_title: "متجر إلكتروني",
      project_ecommerce_desc:
        "واجهة مستخدم للتجارة الإلكترونية متجاوبة تم تطويرها باستخدام Bootstrap 5 مع شبكة المنتجات والفلاتر.",
      project_full_stack_title: "تطبيق ويب كامل",
      project_full_stack_desc:
        "تطبيق ويب كامل مع مصادقة المستخدم وREST APIs وتكامل قاعدة البيانات باستخدام MERN stack.",
      project_landing_page_title: "صفحة هبوط",
      project_landing_page_desc:
        "صفحة هبوط حديثة ومتجاوبة مع رسوم متحركة سلسة وأزرار دعوة للعمل وواجهة مستخدم مركزة على التحويل.",
      project_hospital_website_title: "موقع مستشفى",
      project_hospital_website_desc:
        "منصة شاملة للمستشفى مع حجز الأطباء وجدولة اختبارات المختبر وواجهة مستخدم صحية متجاوبة.",
      project_live_demo: "عرض مباشر",
      contact_title: "تواصل معنا",
      contact_teaser:
        "هل لديك فكرة، مشروع، أو مجرد قول مرحباً؟ أحب سماع أخبارك!",
      contact_note: "أرسل لي رسالة وسأرد عليك في أقرب وقت ممكن.",
      contact_btn: "أرسل رسالة",
      footer_about_title: "عن زين",
      footer_about_text:
        "زين مطور فرونت إند شغوف مكرس لإنشاء مواقع ويب جذابة، وظيفية ومتجاوبة.",
      footer_quick_links_title: "روابط سريعة",
      footer_contact_info_title: "معلومات الاتصال",
      footer_location: "كراتشي، باكستان",
      footer_copyright: "&copy; 2025 محفظة زين. جميع الحقوق محفوظة.",
      sweetalert_title: "العرض المباشر قادم قريباً!",
      sweetalert_text: "سيكون هذا المشروع متاحًا قريبًا للعرض المباشر.",
      sweetalert_confirm: "فهمت!",
      contact_sidebar_title: "اتصل بنا",
      contact_form_title: "تواصل معنا",
      contact_form_description:
        "قل مرحبًا، شارك أفكارك أو ابدأ مشروعًا جديدًا معنا.",
      label_name: "اسمك",
      label_email: "بريدك الإلكتروني",
      label_message: "رسالتك",
      placeholder_name_floating: "أدخل اسمك",
      placeholder_email_floating: "أدخل بريدك الإلكتروني",
      placeholder_message_floating: "اكتب رسالتك هنا...",
      btn_send: "إرسال الرسالة",
      footer_location: "كراتشي، باكستان",
    },
  };

  let typedInstance; // Variable to hold the Typed.js instance

  function applyLang(lang) {
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (translations[lang]?.[key]) {
        el.innerHTML = translations[lang][key];
      }
    });
    document.documentElement.dir = lang === "ur" ? "rtl" : "ltr";

    // Destroy previous Typed.js instance if it exists
    if (typedInstance) {
      typedInstance.destroy();
    }
    initTyped(lang); // Initialize Typed.js with new language strings

    const portfolioTitle = document.querySelector("title");
    if (portfolioTitle && translations[lang]?.portfolio_title) {
      portfolioTitle.textContent = translations[lang].portfolio_title;
    }

    document.querySelectorAll(".demo").forEach((button) => {
      button.removeEventListener("click", showSweetAlert); // Remove old listener
      button.addEventListener("click", showSweetAlert); // Add new listener for current language
    });
  }

  function initTyped(lang) {
    const strings = [
      translations[lang].hero_typed_strings_1,
      translations[lang].hero_typed_strings_2,
      translations[lang].hero_typed_strings_3,
      translations[lang].hero_typed_strings_4,
    ];
    typedInstance = new Typed("#typed", {
      // Assign the new instance to typedInstance
      strings: strings,
      typeSpeed: 60,
      backSpeed: 30,
      loop: true,
      cursorChar: "|",
    });
  }

  const langSel = document.getElementById("langSel");
  const savedLang = localStorage.getItem("lang") || "en";
  if (langSel) {
    langSel.value = savedLang;
    // applyLang will be called after the initial hero animation, or directly if no hero animation
    langSel.addEventListener("change", (e) => {
      localStorage.setItem("lang", e.target.value);
      applyLang(e.target.value);
    });
  }

  const themeBtn = document.getElementById("themeBtn");
  const root = document.body;
  function setTheme(t) {
    root.setAttribute("data-theme", t);
    localStorage.setItem("theme", t);
    themeBtn.innerHTML =
      t === "dark"
        ? '<i class="fa-solid fa-moon"></i>'
        : '<i class="fa-regular fa-sun"></i>';
  }
  const savedTheme = localStorage.getItem("theme") || "dark";
  setTheme(savedTheme);
  themeBtn?.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    setTheme(next);
  });

  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  document.querySelectorAll(".project-card, .skill-item").forEach((el) => {
    el.addEventListener("mousemove", (e) => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const rotateX = (y - rect.height / 2) / 15;
      const rotateY = (rect.width / 2 - x) / 15;
      el.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });
    el.addEventListener("mouseleave", () => {
      el.style.transform = `perspective(1000px) rotateX(0) rotateY(0)`;
    });
  });

  // Handle the initial hero text animation specifically
  const heroContentCard = document.querySelector(".hero-content-card");
  const heroInner = document.querySelector(".hero-inner");

  if (heroContentCard && heroInner) {
    // Hide hero content initially
    heroInner.style.opacity = "0";
    const initialLoadingTypedText = document.createElement("div");
    initialLoadingTypedText.classList.add("loading-text");
    initialLoadingTypedText.id = "initialLoadingTypedText";
    heroContentCard.prepend(initialLoadingTypedText);

    new Typed("#initialLoadingTypedText", {
      strings: [translations[savedLang].portfolio_title, ""],
      typeSpeed: 70,
      backSpeed: 30,
      backDelay: 1000,
      showCursor: false,
      onComplete: (self) => {
        // 'self' is the Typed.js instance
        // Destroy this initial instance to prevent conflicts
        self.destroy();

        // Hide and remove the initial loading text element and its cursor
        initialLoadingTypedText.style.opacity = "0";
        const cursor = document.querySelector(
          "#initialLoadingTypedText + .typed-cursor"
        );
        if (cursor) cursor.style.opacity = "0"; // Hide cursor if it's there
        setTimeout(() => {
          initialLoadingTypedText.remove();
          cursor?.remove(); // Remove cursor element too

          // Now fade in the main hero content
          heroInner.style.transition = "opacity 1s ease-out";
          heroInner.style.opacity = "1";

          // Animate other hero elements
          const heroEls = document.querySelectorAll(
            ".hero-text h1, .hero-text p, .hero-text .d-flex, .social-links, .hero-img"
          );
          heroEls.forEach((el, i) => {
            el.style.opacity = "0";
            el.style.transform = "translateY(20px)";
            setTimeout(() => {
              el.style.transition = "all 0.8s ease-out";
              el.style.opacity = "1";
              el.style.transform = "translateY(0)";
            }, 400 * (i + 1));
          });

          // Finally, start the main typed animation
          applyLang(savedLang); // This will call initTyped(savedLang)
        }, 600); // Small delay after "My Portfolio" disappears
      },
    });
  } else {
    // Fallback if hero elements aren't found (unlikely but good for robustness)
    applyLang(savedLang);
  }

  const counters = document.querySelectorAll(".stat-number");
  const statsSection = document.querySelector("#stats");
  let statsPlayed = false;
  function animateCounters() {
    counters.forEach((counter) => {
      const target = +counter.getAttribute("data-target");
      let count = 0;
      const increment = Math.ceil(target / 150);
      const interval = setInterval(() => {
        count += increment;
        if (count >= target) {
          counter.innerText = target + "+";
          clearInterval(interval);
        } else counter.innerText = count;
      }, 200);
    });
  }
  if (statsSection) {
    window.addEventListener("scroll", () => {
      const sectionTop = statsSection.offsetTop - window.innerHeight + 100;
      if (!statsPlayed && window.scrollY > sectionTop) {
        animateCounters();
        statsPlayed = true;
      }
    });
  }

  function showSweetAlert(e) {
    e.preventDefault();
    const currentLang = localStorage.getItem("lang") || "en";
    Swal.fire({
      title: translations[currentLang].sweetalert_title,
      text: translations[currentLang].sweetalert_text,
      icon: "info",
      confirmButtonText: translations[currentLang].sweetalert_confirm,
      confirmButtonColor: "#000",
      background: "rgba(255, 255, 255, 0.15)",
      color: "#fff",
      backdrop: `
          rgba(0, 0, 0, 0.4)
          url("https://i.gifer.com/ZZ5H.gif")
          left top
          no-repeat
        `,
      customClass: {
        popup: "glass-alert",
      },
      showClass: {
        popup: "animate__animated animate__fadeInUp",
      },
      hideClass: {
        popup: "animate__animated animate__fadeOutDown",
      },
    });
  }

  document.querySelectorAll(".demo").forEach((button) => {
    button.addEventListener("click", showSweetAlert);
  });
});
  const translations = {
    en: {
      // ... (existing English translations) ...
      contact_sending_title: "Sending Message...",
      contact_sending_text: "Please wait a moment",
      contact_sending_confirm: "OK",
      contact_success_title: "Message Sent!",
      contact_success_text: "Thank you for contacting me. I’ll get back to you soon.",
      contact_error_title: "Oops!",
      contact_error_default_text: "Something went wrong. Please try again.",
      contact_network_error_title: "Error!",
      contact_network_error_text: "Failed to send message. Check your internet connection.",
      btn_send: "Send Message", // Ensure this key is present if not already
    },
    ur: {
      // ... (existing Urdu translations) ...
      contact_sending_title: "پیغام بھیجا جا رہا ہے...",
      contact_sending_text: "براہ کرم تھوڑا انتظار کریں",
      contact_sending_confirm: "ٹھیک ہے",
      contact_success_title: "پیغام بھیج دیا گیا!",
      contact_success_text: "مجھ سے رابطہ کرنے کا شکریہ۔ میں جلد ہی آپ سے رابطہ کروں گا۔",
      contact_error_title: "اوہو!",
      contact_error_default_text: "کچھ غلط ہو گیا ہے۔ براہ کرم دوبارہ کوشش کریں۔",
      contact_network_error_title: "خرابی!",
      contact_network_error_text: "پیغام بھیجنے میں ناکام۔ اپنا انٹرنیٹ کنکشن چیک کریں۔",
      btn_send: "پیغام بھیجیں",
    },
    ms: {
      // ... (existing Malay translations) ...
      contact_sending_title: "Menghantar Mesej...",
      contact_sending_text: "Sila tunggu sebentar",
      contact_sending_confirm: "OK",
      contact_success_title: "Mesej Berjaya Dihantar!",
      contact_success_text: "Terima kasih kerana menghubungi saya. Saya akan balas tidak lama lagi.",
      contact_error_title: "Ops!",
      contact_error_default_text: "Ada sesuatu yang tidak kena. Sila cuba lagi.",
      contact_network_error_title: "Ralat!",
      contact_network_error_text: "Gagal menghantar mesej. Sila semak sambungan internet anda.",
      btn_send: "Hantar Mesej",
    },
    es: {
      // ... (existing Spanish translations) ...
      contact_sending_title: "Enviando Mensaje...",
      contact_sending_text: "Por favor, espera un momento",
      contact_sending_confirm: "OK",
      contact_success_title: "¡Mensaje Enviado!",
      contact_success_text: "Gracias por contactarme. Me pondré en contacto contigo pronto.",
      contact_error_title: "¡Ups!",
      contact_error_default_text: "Algo salió mal. Por favor, inténtalo de nuevo.",
      contact_network_error_title: "¡Error!",
      contact_network_error_text: "No se pudo enviar el mensaje. Verifica tu conexión a internet.",
      btn_send: "Enviar Mensaje",
    },
    fr: {
      // ... (existing French translations) ...
      contact_sending_title: "Envoi du Message...",
      contact_sending_text: "Veuillez patienter un instant",
      contact_sending_confirm: "OK",
      contact_success_title: "Message Envoyé !",
      contact_success_text: "Merci de m'avoir contacté. Je vous répondrai bientôt.",
      contact_error_title: "Oups !",
      contact_error_default_text: "Quelque chose s'est mal passé. Veuillez réessayer.",
      contact_network_error_title: "Erreur !",
      contact_network_error_text: "Échec de l'envoi du message. Vérifiez votre connexion internet.",
      btn_send: "Envoyer le Message",
    },
    hi: {
      // ... (existing Hindi translations) ...
      contact_sending_title: "संदेश भेजा जा रहा है...",
      contact_sending_text: "कृपया थोड़ा इंतजार करें",
      contact_sending_confirm: "ठीक है",
      contact_success_title: "संदेश भेज दिया गया!",
      contact_success_text: "मुझसे संपर्क करने के लिए धन्यवाद। मैं जल्द ही आपसे संपर्क करूँगा।",
      contact_error_title: "ओह्हो!",
      contact_error_default_text: "कुछ गलत हो गया। कृपया पुनः प्रयास करें।",
      contact_network_error_title: "त्रुटि!",
      contact_network_error_text: "संदेश भेजने में विफल। अपना इंटरनेट कनेक्शन जाँचें।",
      btn_send: "संदेश भेजें",
    },
    ar: {
      // ... (existing Arabic translations) ...
      contact_sending_title: "جاري إرسال الرسالة...",
      contact_sending_text: "الرجاء الانتظار لحظة",
      contact_sending_confirm: "موافق",
      contact_success_title: "تم إرسال الرسالة!",
      contact_success_text: "شكراً لتواصلك معي. سأتواصل معك قريباً.",
      contact_error_title: "عفوًا!",
      contact_error_default_text: "حدث خطأ ما. الرجاء المحاولة مرة أخرى.",
      contact_network_error_title: "خطأ!",
      contact_network_error_text: "فشل في إرسال الرسالة. تحقق من اتصالك بالإنترنت.",
      btn_send: "إرسال الرسالة",
    },
  };

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const submitBtn = contactForm.querySelector('button[type="submit"]');
  const currentLang = localStorage.getItem("lang") || "en"; // Get current language

  submitBtn.disabled = true;
  submitBtn.textContent = translations[currentLang].contact_sending_title; // Use translation for "Sending..."

  // Sending Message SweetAlert
  Swal.fire({
    title: translations[currentLang].contact_sending_title,
    text: translations[currentLang].contact_sending_text,
    icon: "info",
    confirmButtonText: translations[currentLang].contact_sending_confirm,
    confirmButtonColor: "#000",
    background: "rgba(255, 255, 255, 0.15)",
    color: "#fff",
    backdrop: `rgba(0, 0, 0, 0.4)`,
    allowOutsideClick: false,
    customClass: {
      popup: "glass-alert",
    },
    showClass: {
      popup: "animate__animated animate__fadeInUp",
    },
    hideClass: {
      popup: "animate__animated animate__fadeOutDown",
    },
  });

  const formData = new FormData(contactForm);

  try {
    const response = await fetch("mail.php", {
      method: "POST",
      body: formData,
    });

    const result = await response.json();

    Swal.close();
    submitBtn.disabled = false;
    submitBtn.textContent = translations[currentLang].btn_send; // Restore translated button text

    if (result.success) {
      Swal.fire({
        title: translations[currentLang].contact_success_title,
        text: translations[currentLang].contact_success_text,
        icon: "success",
        confirmButtonColor: "#000",
        background: "rgba(255, 255, 255, 0.15)",
        color: "#fff",
        backdrop: `rgba(0, 0, 0, 0.4)`,
        customClass: {
          popup: "glass-alert",
        },
        showClass: {
          popup: "animate__animated animate__fadeInUp",
        },
        hideClass: {
          popup: "animate__animated animate__fadeOutDown",
        },
      });
      contactForm.reset();
    } else {
      Swal.fire({
        title: translations[currentLang].contact_error_title,
        text: result.message || translations[currentLang].contact_error_default_text, // Use translated default error
        icon: "error",
        confirmButtonColor: "#000",
        background: "rgba(255, 255, 255, 0.15)",
        color: "#fff",
        backdrop: `rgba(0, 0, 0, 0.4)`,
        customClass: {
          popup: "glass-alert",
        },
        showClass: {
          popup: "animate__animated animate__fadeInUp",
        },
        hideClass: {
          popup: "animate__animated animate__fadeOutDown",
        },
      });
    }
  } catch (error) {
    Swal.close();
    submitBtn.disabled = false;
    submitBtn.textContent = translations[currentLang].btn_send; // Restore translated button text

    Swal.fire({
      title: translations[currentLang].contact_network_error_title,
      text: translations[currentLang].contact_network_error_text,
      icon: "error",
      confirmButtonColor: "#000",
      background: "rgba(255, 255, 255, 0.15)",
      color: "#fff",
      backdrop: `rgba(0, 0, 0, 0.4)`,
      customClass: {
        popup: "glass-alert",
      },
      showClass: {
        popup: "animate__animated animate__fadeInUp",
      },
      hideClass: {
        popup: "animate__animated animate__fadeOutDown",
      },
    });
  }
});