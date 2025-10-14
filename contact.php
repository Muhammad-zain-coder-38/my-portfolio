<!DOCTYPE html>
<html lang="en">

<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title data-i18n="contact_page_title">Contact Me - Zain's Portfolio</title>
  <link rel="icon" type="image/png" href="imges/logo.png">
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet">
  <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.1.2/css/all.min.css" rel="stylesheet">
  <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;600;700&display=swap" rel="stylesheet">
  <link href="https://unpkg.com/aos@2.3.1/dist/aos.css" rel="stylesheet">
  <link rel="stylesheet" href="styling.css">
</head>

<body data-theme="dark">
  <!-- Navbar -->
  <nav class="navbar navbar-expand-lg sticky-top">
    <div class="container">
      <a class="navbar-brand d-flex align-items-center" href="index.php">
        <img src="imges/logo.png" alt="Logo" style="width:80px;margin-right:10px; border-radius:50%;">
        <span id="brandName" class="fw-bold">M.Z Developer</span>
      </a>
      <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navCollapse"
        aria-controls="navCollapse" aria-expanded="false" aria-label="Toggle navigation">
        <span class="navbar-toggler-icon"></span>
      </button>
      <div class="collapse navbar-collapse" id="navCollapse">
        <ul class="navbar-nav ms-auto">
          <li class="nav-item"><a class="nav-link" href="index.php" data-i18n="nav_home">Home</a></li>
          <li class="nav-item"><a class="nav-link" href="index.php#about" data-i18n="nav_about">About</a></li>
          <li class="nav-item"><a class="nav-link" href="index.php#skills" data-i18n="nav_skills">Skills</a></li>
          <li class="nav-item"><a class="nav-link" href="index.php#projects" data-i18n="nav_projects">Projects</a></li>
          <li class="nav-item"><a class="nav-link active" href="contact.php" data-i18n="nav_contact">Contact</a></li>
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

  <main class="container py-5">
    <section id="contact-us" class="my-5 py-5 position-relative">
      <div class="container position-relative">
        <div class="contact-form-card shadow-lg rounded-4 p-0 position-relative" data-aos="fade-up"
          data-aos-delay="100">
          <div class="row g-0 align-items-start position-relative">
            <!-- Sidebar -->
            <div
              class="col-md-4 d-flex flex-column align-items-center justify-content-center p-4 rounded-4 contact-info-sidebar">
              <div class="text-center text-md-start w-100">
                <h3 class="mb-4" data-i18n="contact_sidebar_title">Contact Us</h3>
                <ul class="list-unstyled contact-details">
                  <li class="mb-3 d-flex align-items-center justify-content-center justify-content-md-start">
                    <i class="fas fa-map-marker-alt me-3 fa-lg icon-glow"></i>
                    <span data-i18n="footer_location">Karachi, Pakistan</span>
                  </li>
                  <li class="mb-3 d-flex align-items-center justify-content-center justify-content-md-start">
                    <i class="fas fa-envelope me-3 fa-lg icon-glow"></i>
                    <a href="mailto:smuhammadzain38@gmail.com"
                      class="text-decoration-none email-link">smuhammadzain38@gmail.com</a>
                  </li>
                  <li class="mb-3 d-flex align-items-center justify-content-center justify-content-md-start">
                    <i class="fas fa-phone-alt me-3 fa-lg icon-glow"></i>
                    <a href="tel:+923008270211" class="text-decoration-none phone-link">0300-8270211</a>
                  </li>
                </ul>
                <div class="social-links mt-4">
                  <a href="https://github.com/Muhammad-zain-coder-38" target="_blank" class="social-icon me-3"
                    aria-label="GitHub"><i class="fab fa-github fa-xl"></i></a>
                  <a href="https://linkedin.com/" target="_blank" class="social-icon me-3" aria-label="LinkedIn"><i
                      class="fab fa-linkedin fa-xl"></i></a>
                  <a href="https://wa.me/923008270211" target="_blank" class="social-icon" aria-label="WhatsApp"><i
                      class="fab fa-whatsapp fa-xl"></i></a>
                </div>
              </div>
            </div>

            <!-- Form -->
            <div class="col-md-8 p-4 p-md-5 contact-form-right">
              <h3 class="mb-4 text-center text-md-start" data-i18n="contact_form_title">Get in Touch</h3>
              <p class="mb-4 text-center text-md-start" data-i18n="contact_form_description">Say hello, share your
                thoughts, or start a new project</p>
              <form id="contactForm" method="POST" action="mail.php">
                <div class="mb-3 form-floating">
                  <input type="text" class="form-control" id="contactName" name="contactName" placeholder=" "
                    data-i18n-placeholder="placeholder_name_floating">
                  <label for="contactName" data-i18n="label_name">Your Name</label>
                </div>

                <div class="mb-3 form-floating">
                  <input type="email" class="form-control" id="contactEmail" name="contactEmail" placeholder=" "
                    data-i18n-placeholder="placeholder_email_floating">
                  <label for="contactEmail" data-i18n="label_email">Your Email</label>
                </div>

                <div class="mb-4 form-floating">
                  <textarea class="form-control" id="contactMessage" name="contactMessage" rows="5" placeholder=" "
                    data-i18n-placeholder="placeholder_message_floating"></textarea>
                  <label for="contactMessage" data-i18n="label_message">Your Message</label>
                </div>

                <div class="text-center text-md-start">
                  <button type="submit" class="btn btn-accent btn-lg" data-i18n="btn_send">Send Message</button>
                  <p id="formFeedback" class="mt-3 text-center"></p>
                </div>
              </form>

            </div>
          </div>
        </div>
      </div>
    </section>




  </main>
  <!-- Footer -->
  <footer class="footer-section">
    <div class="container py-5">
      <div class="row gy-4">
        <a class="navbar-brand d-flex align-items-center" href="index.php">
          <img src="imges/logo.png" alt="Logo" style="width:80px;margin-right:10px; border-radius:50%;">
          <h2 id="brandName" class="fw-bold">M.Z Developer</h2>
        </a>
        <div class="col-md-4">
          <h5 class="footer-title" data-i18n="footer_about_title">About Zain</h5>
          <p class="footer-text" data-i18n="footer_about_text">
            Zain is a passionate frontend developer dedicated to crafting visually appealing, functional, and responsive
            websites.
          </p>
        </div>
        <div class="col-md-4">
          <h5 class="footer-title" data-i18n="footer_quick_links_title">Quick Links</h5>
          <ul class="footer-links list-unstyled">
            <li><a href="index.php" data-i18n="nav_home">Home</a></li>
            <li><a href="index.php#about" data-i18n="nav_about">About Me</a></li>
            <li><a href="index.php#skills" data-i18n="nav_skills">Skills</a></li>
            <li><a href="index.php#projects" data-i18n="nav_projects">Projects</a></li>
            <li><a href="contact.php" data-i18n="nav_contact">Contact</a></li>
          </ul>
        </div>
        <div class="col-md-4">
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
          <p class="footer-copy mb-0">&copy; 2025 Zain's Portfolio. All rights reserved.</p>
        </div>
        <div class="col-md-6 text-center text-md-end footer-social">
          <a href="#" aria-label="LinkedIn"><i class="fab fa-linkedin"></i></a>
          <a href="https://github.com/Muhammad-zain-coder-38" aria-label="GitHub"><i class="fab fa-github"></i></a>
          <a href="https://wa.me/923008270211" aria-label="WhatsApp"><i class="fab fa-whatsapp"></i></a>
        </div>
      </div>
    </div>
  </footer>

  <!-- Scripts -->
  <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js"></script>
  <script src="https://unpkg.com/aos@2.3.1/dist/aos.js"></script>
  <script src="https://cdn.jsdelivr.net/npm/sweetalert2@11"></script>
<script src="https://cdn.jsdelivr.net/npm/typed.js@2.0.12"></script>
<script src="script.js"></script>

  <script>
    AOS.init();
    const contactForm = document.getElementById('contactForm');
const formFeedback = document.getElementById('formFeedback');

contactForm.addEventListener('submit', async (e) => {
  e.preventDefault();

  const submitBtn = contactForm.querySelector('button[type="submit"]');
  submitBtn.disabled = true;
  submitBtn.textContent = "Sending...";

  const formData = new FormData(contactForm);
  const response = await fetch('mail.php', {
    method: 'POST',
    body: formData
  });

  const result = await response.json();
  formFeedback.textContent = result.message;
  formFeedback.className = result.success ? 'text-success' : 'text-danger';

  submitBtn.disabled = false;
  submitBtn.textContent = "Send Message";

  if (result.success) contactForm.reset();
});

  </script>
</body>

</html>