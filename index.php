<!DOCTYPE html>
<html lang="en">

<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title data-i18n="portfolio_title">Zain's Portfolio</title>
  <link rel="icon" type="image/png" href="imges/logo.png">
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet">
  <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.1.2/css/all.min.css" rel="stylesheet">
  <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;600;700&display=swap" rel="stylesheet">
  <link href="https://unpkg.com/aos@2.3.1/dist/aos.css" rel="stylesheet">
  <link rel="stylesheet" href="styling.css">
</head>

<body data-theme="dark">

  <nav class="navbar navbar-expand-lg sticky-top">
    <div class="container">
      <a class="navbar-brand d-flex align-items-center" href="#">
        <img src="imges/logo.png" alt="Logo" style="width:80px;margin-right:10px; border-radius: 50%;">
        <span id="brandName" class="fw-bold">M.Z Developer</span>
      </a>
      <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navCollapse"
        aria-controls="navCollapse" aria-expanded="false" aria-label="Toggle navigation">
        <span class="navbar-toggler-icon"></span>
      </button>
      <div class="collapse navbar-collapse" id="navCollapse">
        <ul class="navbar-nav ms-auto">
          <li class="nav-item"><a class="nav-link" href="index.php" data-i18n="nav_home">Home</a></li>
          <li class="nav-item"><a class="nav-link" href="#about" data-i18n="nav_about">About</a></li>
          <li class="nav-item"><a class="nav-link" href="#skills" data-i18n="nav_skills">Skills</a></li>
          <li class="nav-item"><a class="nav-link" href="#projects" data-i18n="nav_projects">Projects</a></li>
          <li class="nav-item"><a class="nav-link" href="#contact-teaser" data-i18n="nav_contact">Contact</a></li>
        </ul>
        <div class="d-flex align-items-center gap-2">
          <div class="lang-select">
            <select id="langSel" class="form-select form-select-sm">
              <option value="en">English</option>
              <option value="ur">اردو</option>
              <option value="ms">Malaysia</option>
              <option value="es">Spanish</option>
              <option value="fr">French</option>
              <option value="hi">Hindi</option>
              <option value="ar">Arabi</option>
            </select>
          </div>
          <button id="themeBtn" class="theme-switch" aria-label="Toggle theme">
            <i class="fa-solid fa-moon"></i>
            <i class="fa-regular fa-sun"></i>
          </button>
        </div>
      </div>
    </div>
  </nav>
  <header class="hero d-flex align-items-center justify-content-center">
    <div class="hero-content-card d-flex flex-column flex-lg-row" data-aos="fade-out" data-aos-delay="100">
      <div class="hero-inner d-flex flex-column flex-lg-row">
        <div class="hero-text text-center text-lg-start">
          <h1 id="heroTitle" class="mb-3" data-i18n="hero_title">
            Hello, I'm <span class="text-accent">M.Zain</span>
          </h1>
          <p id="heroDesc" class="lead mb-4">
            <span id="typed"></span>
          </p>
          <div class="d-flex gap-3 justify-content-center justify-content-lg-start">
            <a href="contact.php" class="btn btn-accent btn-lg" data-i18n="hero_hire_me">Hire Me</a>
            <a href="zaincv.pdf" class="btn btn-outline-light" download data-i18n="hero_download_cv">Download CV</a>
          </div>
          <div class="social-links mt-4">
            <a href="https://github.com/Muhammad-zain-coder-38" target="_blank" class="me-3"><i
                class="fab fa-github fa-lg"></i></a>
            <a href="https://linkedin.com/" target="_blank" class="me-3"><i class="fab fa-linkedin fa-lg"></i></a>
            <a href="https://wa.me/923008270211" target="_blank"><i class="fab fa-whatsapp fa-lg"></i></a>
          </div>
        </div>
        <div class="hero-img mt-5 mt-lg-0 ms-lg-5">
          <img src="imges/my_img.png" alt="M. Zain" class="img-fluid rounded-circle main">
          <img src="imges/my_img_hover.png" alt="M. Zain Hover" class="img-fluid rounded-circle hover">
        </div>
      </div>
    </div>
  </header>

  <main class="container py-5">
    <section id="about" data-aos="fade-up" data-aos-delay="200">
      <div class="about-card shadow-lg">
        <h2 class="section-title text-center mb-4" data-i18n="about_title">About Me</h2>

        <div class="row align-items-center g-4">
          <div class="col-md-6 text-center">
            <img src="imges/about1.jpeg" class="img-fluid profile-pic" alt="Profile Picture">
          </div>
          <div class="col-md-6">
            <p class="lead" data-i18n="about_p1">
              I am Zain passionate frontend developer with a keen eye for design and user experience. I love
              bringing ideas to life through code and creating intuitive, responsive, and aesthetic websites.
            </p>
            <p data-i18n="about_p2">
              My journey into web development started with a curiosity about how things work online, and it quickly grew
              into a passion for building beautiful and functional applications. I'm always eager to learn new
              technologies and improve my craft.
            </p>
            <div class="text-center mt-4">
              <a href="#projects" class="btn btn-accent btn-lg" data-i18n="about_explore_projects">Explore Projects</a>
            </div>
          </div>
        </div>
      </div>
    </section>
    <section id="stats" data-aos="fade-up" data-aos-delay="200" style="margin-top: 80px;">
      <div class="stats-card shadow-lg text-center">
        <div class="row g-4">
          <div class="col-md-4">
            <div class="stat-box">
              <h2 class="stat-number" data-target="10">0</h2>
              <p class="stat-label" data-i18n="stats_projects_completed">Projects Completed</p>
            </div>
          </div>
          <div class="col-md-4">
            <div class="stat-box">
              <h2 class="stat-number" data-target="3">0</h2>
              <p class="stat-label" data-i18n="stats_competitions_attended">Competitions Attended</p>
            </div>
          </div>
          <div class="col-md-4">
            <div class="stat-box">
              <h2 class="stat-number" data-target="5">0</h2>
              <p class="stat-label" data-i18n="stats_happy_clients">Happy Clients</p>
            </div>
          </div>
        </div>
      </div>
    </section>
    <section id="skills" class="my-5" data-aos="fade-up" data-aos-delay="200">
      <h2 class="section-title text-center mb-5" data-i18n="skills_title">Skills</h2>
      <div class="row g-4 justify-content-center">

        <div class="col-lg-4 col-md-6" data-aos="fade-up" data-aos-delay="200">
          <div class="skill-item">
            <i class="fa-brands fa-html5"></i>
            <h5>HTML5 & CSS3</h5>
            <p data-i18n="skill_html_css">Building responsive and modern web layouts.</p>
          </div>
        </div>

        <div class="col-lg-4 col-md-6" data-aos="fade-up" data-aos-delay="200">
          <div class="skill-item">
            <i class="fa-brands fa-js"></i>
            <h5>JavaScript (ES6+)</h5>
            <p data-i18n="skill_javascript">Creating interactive and dynamic web experiences.</p>
          </div>
        </div>

        <div class="col-lg-4 col-md-6" data-aos="fade-up" data-aos-delay="200">
          <div class="skill-item">
            <i class="fa-brands fa-react"></i>
            <h5>React.js</h5>
            <p data-i18n="skill_react">Developing robust single-page applications.</p>
          </div>
        </div>

        <div class="col-lg-4 col-md-6" data-aos="fade-up" data-aos-delay="200">
          <div class="skill-item">
            <i class="fa-brands fa-bootstrap"></i>
            <h5>Bootstrap 5</h5>
            <p data-i18n="skill_bootstrap">Fast and responsive UI development.</p>
          </div>
        </div>

        <div class="col-lg-4 col-md-6" data-aos="fade-up" data-aos-delay="200">
          <div class="skill-item">
            <i class="fa-brands fa-git-alt"></i>
            <h5>Git & GitHub</h5>
            <p data-i18n="skill_git">Version control and collaborative development.</p>
          </div>
        </div>

        <div class="col-lg-4 col-md-6" data-aos="fade-up" data-aos-delay="200">
          <div class="skill-item">
            <i class="fa-solid fa-palette"></i>
            <h5>UI/UX Design</h5>
            <p data-i18n="skill_ui_ux">Focus on intuitive and engaging user interfaces.</p>
          </div>
        </div>

        <div class="col-lg-4 col-md-6" data-aos="fade-up" data-aos-delay="200">
          <div class="skill-item">
            <i class="fa-brands fa-php"></i>
            <h5>PHP</h5>
            <p data-i18n="skill_php">Backend scripting for dynamic web applications.</p>
          </div>
        </div>

        <div class="col-lg-4 col-md-6" data-aos="fade-up" data-aos-delay="200">
          <div class="skill-item">
            <i class="fa-solid fa-chart-line"></i>
            <h5>SEO</h5>
            <p data-i18n="skill_seo">Optimizing websites for better search visibility.</p>
          </div>
        </div>

      </div>
    </section>
    <section id="projects" class="my-5" data-aos="fade-up" data-aos-delay="200">
      <h2 class="section-title text-center mb-5" data-i18n="projects_title">Future Projects</h2>
      <div class="container">
        <div class="row g-4">
          <div class="col-12 col-md-6 col-lg-4" data-aos="fade-up" data-aos-delay="200">
            <div class="project-card h-100">
              <div class="project-img">
                <img src="imges/1.png" alt="Portfolio Template">
              </div>
              <div class="card-body d-flex flex-column">
                <h5 class="fw-bold" data-i18n="project_portfolio_title">Responsive Portfolio Template</h5>
                <p data-i18n="project_portfolio_desc">Portfolio website made using HTML5 & CSS3 with modern layouts and
                  responsive design.</p>
                <div class="mt-auto d-flex justify-content-between">
                  <a href="#" class="btn btn-accent me-2 demo" data-i18n="project_live_demo">Live Demo</a>
                  <a href="https://github.com/Muhammad-zain-coder-38" class="btn btn-outline-light">GitHub</a>
                </div>
              </div>
            </div>
          </div>
          <div class="col-12 col-md-6 col-lg-4" data-aos="fade-up" data-aos-delay="200">
            <div class="project-card h-100">
              <div class="project-img">
                <img src="imges/2.jfif" alt="Weather App">
              </div>
              <div class="card-body d-flex flex-column">
                <h5 class="fw-bold" data-i18n="project_weather_app_title">React Weather App</h5>
                <p data-i18n="project_weather_app_desc">Real-time weather updates using React.js, API integration, and
                  reusable components.</p>
                <div class="mt-auto d-flex justify-content-between">
                  <a href="#" class="btn btn-accent me-2 demo" data-i18n="project_live_demo">Live Demo</a>
                  <a href="https://github.com/Muhammad-zain-coder-38" class="btn btn-outline-light">GitHub</a>
                </div>
              </div>
            </div>
          </div>
          <div class="col-12 col-md-6 col-lg-4" data-aos="fade-up" data-aos-delay="200">
            <div class="project-card h-100">
              <div class="project-img">
                <img src="imges/3.webp" alt="E-commerce UI">
              </div>
              <div class="card-body d-flex flex-column">
                <h5 class="fw-bold" data-i18n="project_ecommerce_title">E-commerce Storefront</h5>
                <p data-i18n="project_ecommerce_desc">Responsive e-commerce UI developed with Bootstrap 5 featuring
                  product grid & filters.</p>
                <div class="mt-auto d-flex justify-content-between">
                  <a href="#" class="btn btn-accent me-2 demo" data-i18n="project_live_demo">Live Demo</a>
                  <a href="https://github.com/Muhammad-zain-coder-38" class="btn btn-outline-light">GitHub</a>
                </div>
              </div>
            </div>
          </div>
          <div class="col-12 col-md-6 col-lg-4" data-aos="fade-up" data-aos-delay="200">
            <div class="project-card h-100">
              <div class="project-img">
                <img src="imges/4.webp" alt="Full Stack Website">
              </div>
              <div class="card-body d-flex flex-column">
                <h5 class="fw-bold" data-i18n="project_full_stack_title">Full-Stack Web App</h5>
                <p data-i18n="project_full_stack_desc">A complete web application with user authentication, REST APIs,
                  and database integration using MERN
                  stack.</p>
                <div class="mt-auto d-flex justify-content-between">
                  <a href="#" class="btn btn-accent me-2 demo" data-i18n="project_live_demo">Live Demo</a>
                  <a href="https://github.com/Muhammad-zain-coder-38" class="btn btn-outline-light">GitHub</a>
                </div>
              </div>
            </div>
          </div>
          <div class="col-12 col-md-6 col-lg-4" data-aos="fade-up" data-aos-delay="200">
            <div class="project-card h-100">
              <div class="project-img">
                <img src="imges/5.jfif" alt="Landing Page">
              </div>
              <div class="card-body d-flex flex-column">
                <h5 class="fw-bold" data-i18n="project_landing_page_title">Landing Page</h5>
                <p data-i18n="project_landing_page_desc">Modern responsive landing page with smooth animations,
                  call-to-action buttons, and conversion-focused
                  UI.</p>
                <div class="mt-auto d-flex justify-content-between">
                  <a href="#" class="btn btn-accent me-2 demo" data-i18n="project_live_demo">Live Demo</a>
                  <a href="https://github.com/Muhammad-zain-coder-38" class="btn btn-outline-light">GitHub</a>
                </div>
              </div>
            </div>
          </div>
          <div class="col-12 col-md-6 col-lg-4" data-aos="fade-up" data-aos-delay="200">
            <div class="project-card h-100">
              <div class="project-img">
                <img src="imges/6.jpg" alt="Hospital Website">
              </div>
              <div class="card-body d-flex flex-column">
                <h5 class="fw-bold" data-i18n="project_hospital_website_title">Hospital Website</h5>
                <p data-i18n="project_hospital_website_desc">Comprehensive hospital platform with doctor booking, lab
                  test scheduling, and responsive healthcare
                  UI.</p>
                <div class="mt-auto d-flex justify-content-between">
                  <a href="#" class="btn btn-accent me-2 demo" data-i18n="project_live_demo">Live Demo</a>
                  <a href="https://github.com/Muhammad-zain-coder-38" class="btn btn-outline-light">GitHub</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
    <section id="contact-teaser" class="my-5 py-5">
      <div class="container">
        <div class="contact-teaser-card text-center shadow-lg p-5 rounded-4">

          <div class="text-center mb-1" data-aos="fade-up" data-aos-delay="100">
            <h2 class="section-title display-5 fw-bold" data-i18n="contact_title">
              Let’s Connect
            </h2>
          </div>
          <div class="d-flex flex-column flex-md-row align-items-center justify-content-around">

            <div class="text-content mb-4 mb-md-0 text-md-start" data-aos="fade-right" data-aos-delay="200">
              <p class="lead mb-4" data-i18n="contact_teaser">
                Have an idea, a project, or just want to say hello? I’d love to hear from you!
                Whether it's collaboration, feedback, or a creative discussion — your message is always welcome.
              </p>
              <p class="text mb-4" data-i18n="contact_note">
                Let’s turn your ideas into something amazing. Reach out and I’ll get back to you as soon as possible.
              </p>
              <a href="contact.php" class="btn btn-accent btn-lg" data-i18n="contact_btn">
                Send a Message
              </a>
            </div>
            <div class="animation-container ms-md-5" data-aos="zoom-in" data-aos-delay="400">
              <div class="phone-wrapper">
                <div class="modern-phone">
                  <div class="phone-inner">
                    <div class="notch"></div>
                    <div class="screen">
                      <div class="icon-display-wrapper">
                        <div class="icon-display" id="icon-message">
                          <i class="fa-regular fa-message icon-svg"></i>
                        </div>
                        <div class="icon-display" id="icon-phone">
                          <i class="fa-solid fa-phone icon-svg"></i>
                        </div>
                        <div class="icon-display" id="icon-email">
                          <i class="fa-regular fa-envelope icon-svg"></i>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div class="side-buttons"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </main>
  <footer class="footer-section ">
    <div class="container py-5">

      <div class="row gy-4">
        <a class="navbar-brand d-flex align-items-center" href="index.php">
          <img src="imges/logo.png" alt="Logo" style="width:80px;margin-right:10px; border-radius: 50%;">
          <h2 id="brandName" class="fw-bold">M.Z Developer</h2>
        </a>
        <div class="col-md-4" data-aos="fade-up" data-aos-delay="100">
          <h5 class="footer-title" data-i18n="footer_about_title">About Zain</h5>
          <p class="footer-text" data-i18n="footer_about_text">
            Zain is a passionate frontend developer dedicated to crafting visually appealing, functional, and responsive
            websites. With a creative touch in UI/UX, he ensures every project delivers a seamless user experience.
          </p>
        </div>

        <div class="col-md-4" data-aos="fade-up" data-aos-delay="200">
          <h5 class="footer-title" data-i18n="footer_quick_links_title">Quick Links</h5>
          <ul class="footer-links list-unstyled">
            <li><a href="index.php" data-i18n="nav_home">Home</a></li>
            <li><a href="#about" data-i18n="nav_about">About Me</a></li>
            <li><a href="#skills" data-i18n="nav_skills">Skills</a></li>
            <li><a href="#projects" data-i18n="nav_projects">Projects</a></li>
            <li><a href="#contact-teaser" data-i18n="nav_contact">Contact</a></li>
          </ul>
        </div>

        <div class="col-md-4" data-aos="fade-up" data-aos-delay="300">
          <h5 class="footer-title" data-i18n="footer_contact_info_title">Contact Info</h5>
          <ul class="footer-contact list-unstyled">
            <li><i class="fas fa-envelope"></i>
              <a href="mailto:smuhammadzain38@gmail.com">smuhammadzain38@gmail.com</a>
            </li>
            <li><i class="fas fa-phone-alt"></i>
              <a href="tel:+923008270211">0300-8270211</a>
            </li>
            <li><i class="fas fa-map-marker-alt"></i> <span data-i18n="footer_location">Karachi, Pakistan</span></li>
          </ul>
        </div>

      </div>

      <hr class="footer-divider my-4">

      <div class="row align-items-center">
        <div class="col-md-6 text-center text-md-start">
          <p class="footer-copy mb-0" data-i18n="footer_copyright">&copy; 2025 Zain's Portfolio. All rights reserved.
          </p>
        </div>
        <div class="col-md-6 text-center text-md-end footer-social">
          <a href="#" aria-label="LinkedIn"><i class="fab fa-linkedin"></i></a>
          <a href="https://github.com/Muhammad-zain-coder-38" aria-label="GitHub"><i class="fab fa-github"></i></a>
          <a href="https://wa.me/923008270211" aria-label="WhatsApp"><i class="fab fa-whatsapp"></i></a>

        </div>
      </div>
    </div>
  </footer>

  <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js"></script>
  <script src="https://unpkg.com/aos@2.3.1/dist/aos.js"></script>
  <script src="https://cdn.jsdelivr.net/npm/typed.js@2.0.12"></script>
  <script src="https://cdn.jsdelivr.net/npm/sweetalert2@11"></script>
<script src="script.js"></script>

 
</body>

</html>