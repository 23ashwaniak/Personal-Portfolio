// ====================
// PORTFOLIO WEBSITE JS - WITH ANIMATION TRIGGERS
// ====================

document.addEventListener("DOMContentLoaded", function () {
  // ========== Navbar Slide Down on Scroll ==========
  const navbar = document.querySelector(".navbar");

  // Show navbar immediately on page load
  if (navbar) {
    navbar.classList.add("visible");
  }

  window.addEventListener("scroll", function () {
    if (navbar) {
      if (window.scrollY > 100) {
        navbar.classList.add("visible");
      }
    }
  });

  // ========== Mobile Menu Toggle ==========
  const mobileMenu = document.querySelector(".mobile-menu");
  const navMenu = document.querySelector(".nav-menu");

  if (mobileMenu && navMenu) {
    mobileMenu.addEventListener("click", function () {
      mobileMenu.classList.toggle("active");
      navMenu.classList.toggle("active");
      document.body.style.overflow = navMenu.classList.contains("active")
        ? "hidden"
        : "";
    });

    // Close mobile menu when clicking on nav links
    const navLinks = document.querySelectorAll(".nav-link");
    navLinks.forEach((link) => {
      link.addEventListener("click", function () {
        mobileMenu.classList.remove("active");
        navMenu.classList.remove("active");
        document.body.style.overflow = "";
      });
    });

    // Close mobile menu when clicking outside
    document.addEventListener("click", function (e) {
      if (!mobileMenu.contains(e.target) && !navMenu.contains(e.target)) {
        mobileMenu.classList.remove("active");
        navMenu.classList.remove("active");
        document.body.style.overflow = "";
      }
    });
  }

  // ========== Dark/Light Mode Toggle ==========
  const themeToggle = document.getElementById("themeToggle");
  const body = document.body;

  // Check for saved theme preference
  const currentTheme = localStorage.getItem("theme") || "light";
  body.classList.toggle("dark-mode", currentTheme === "dark");

  if (themeToggle) {
    updateThemeIcon(currentTheme);

    themeToggle.addEventListener("click", function () {
      body.classList.toggle("dark-mode");
      const theme = body.classList.contains("dark-mode") ? "dark" : "light";
      localStorage.setItem("theme", theme);
      updateThemeIcon(theme);
    });
  }

  function updateThemeIcon(theme) {
    const icon = themeToggle.querySelector("i");
    if (icon) {
      icon.className = theme === "dark" ? "fas fa-sun" : "fas fa-moon";
    }
  }

  // ========== Scroll Progress Bar ==========
  const progressBar = document.getElementById("progressBar");

  if (progressBar) {
    window.addEventListener("scroll", function () {
      const windowHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;
      const scrolled = (window.scrollY / windowHeight) * 100;
      progressBar.style.width = scrolled + "%";
    });
  }

  // ========== Scroll to Top Button ==========
  const scrollToTopBtn = document.getElementById("scrollToTop");

  if (scrollToTopBtn) {
    window.addEventListener("scroll", function () {
      if (window.scrollY > 300) {
        scrollToTopBtn.classList.add("visible");
      } else {
        scrollToTopBtn.classList.remove("visible");
      }
    });

    scrollToTopBtn.addEventListener("click", function () {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    });
  }

  // ========== Hero Title Fade Up Animation ==========
  const heroTitle = document.querySelector(".portfolio-title");
  if (heroTitle) {
    setTimeout(() => {
      heroTitle.classList.add("fade-up");
    }, 100);
  }

  // ========== Typing Animation for Role ==========
  const typingContainer = document.querySelector(".typing-container");
  if (typingContainer) {
    const roles = [
      "Frontend Developer",
      "Web Developer",
      "UI Designer",
      "Problem Solver",
    ];
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    const typingSpeed = 100;
    const deletingSpeed = 50;
    const pauseTime = 2000;

    function typeRole() {
      const currentRole = roles[roleIndex];

      if (isDeleting) {
        typingContainer.innerHTML = `<span class="typing-text">${currentRole.substring(0, charIndex - 1)}</span>`;
        charIndex--;
      } else {
        typingContainer.innerHTML = `<span class="typing-text">${currentRole.substring(0, charIndex + 1)}</span>`;
        charIndex++;
      }

      let speed = isDeleting ? deletingSpeed : typingSpeed;

      if (!isDeleting && charIndex === currentRole.length) {
        speed = pauseTime;
        isDeleting = true;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        speed = 500;
      }

      setTimeout(typeRole, speed);
    }

    // Start typing animation after title fades in
    setTimeout(typeRole, 1000);
  }

  // ========== About Image Slide-in from Left ==========
  const profileImages = document.querySelectorAll(
    ".portfolio-profile-image, .profile-image",
  );
  profileImages.forEach((img) => {
    setTimeout(() => {
      img.classList.add("slide-in-left");
    }, 300);
  });

  // ========== About Text Slide-in from Right ==========
  const heroContent = document.querySelector(".portfolio-hero-content");
  const aboutText = document.querySelector(".about-text");

  if (heroContent) {
    setTimeout(() => {
      heroContent.classList.add("slide-in-right");
    }, 400);
  }

  if (aboutText) {
    setTimeout(() => {
      aboutText.classList.add("slide-in-right");
    }, 400);
  }

  // ========== Scroll Animations - Cards Pop-in ==========
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  };

  // Cards Pop-in Observer
  const cardObserver = new IntersectionObserver(function (entries) {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("pop-in");
        cardObserver.unobserve(entry.target);
      }
    });
  }, observerOptions);

  const cards = document.querySelectorAll(".card");
  cards.forEach((card) => {
    cardObserver.observe(card);
  });

  // ========== General Fade In Scroll ==========
  const fadeObserver = new IntersectionObserver(function (entries) {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        fadeObserver.unobserve(entry.target);
      }
    });
  }, observerOptions);

  const fadeElements = document.querySelectorAll(".fade-in");
  fadeElements.forEach((el) => {
    el.classList.add("fade-in-scroll");
    fadeObserver.observe(el);
  });

  // ========== Project Cards Staggered Fade Up ==========
  const rows = document.querySelectorAll(".row");
  const rowObserver = new IntersectionObserver(function (entries) {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add("stagger-fade-up");
        }, index * 100);
        rowObserver.unobserve(entry.target);
      }
    });
  }, observerOptions);

  rows.forEach((row) => {
    rowObserver.observe(row);
  });

  // ========== Skill Progress Bars Animation ==========
  const skillBars = document.querySelectorAll(".skill-progress");

  const skillObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const bar = entry.target;
          const width = bar.getAttribute("data-width");
          setTimeout(() => {
            bar.style.width = width;
            bar.classList.add("fill-animation");
          }, 200);
          skillObserver.unobserve(bar);
        }
      });
    },
    { threshold: 0.5 },
  );

  skillBars.forEach((bar) => {
    skillObserver.observe(bar);
  });

  // ========== Contact Form Validation ==========
  const contactForm = document.getElementById("contactForm");

  if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();

      // Clear previous errors
      const errorMessages = document.querySelectorAll(".error-message");
      errorMessages.forEach((msg) => {
        msg.style.display = "none";
        msg.textContent = "";
      });

      // Remove error styling
      const inputs = contactForm.querySelectorAll("input, textarea, select");
      inputs.forEach((input) => {
        input.style.borderColor = "";
      });

      let isValid = true;

      // Validate First Name
      const firstName = document.getElementById("firstName");
      if (firstName && firstName.value.trim() === "") {
        showError("firstName", "First name is required");
        isValid = false;
      }

      // Validate Email
      const email = document.getElementById("email");
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (email) {
        if (email.value.trim() === "") {
          showError("email", "Email is required");
          isValid = false;
        } else if (!emailRegex.test(email.value.trim())) {
          showError("email", "Please enter a valid email address");
          isValid = false;
        }
      }

      // Validate Subject
      const subject = document.getElementById("subject");
      if (subject && subject.value === "") {
        showError("subject", "Please select a subject");
        isValid = false;
      }

      // Validate Message
      const message = document.getElementById("message");
      if (message && message.value.trim() === "") {
        showError("message", "Message is required");
        isValid = false;
      } else if (message && message.value.trim().length < 10) {
        showError("message", "Message must be at least 10 characters");
        isValid = false;
      }

      if (isValid) {
        // Show loading state
        const submitBtn = contactForm.querySelector(".submit-btn");
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML =
          '<i class="fas fa-spinner fa-spin"></i> Sending...';
        submitBtn.disabled = true;

        // Simulate form submission
        setTimeout(() => {
          alert("Thank you for your message! I will get back to you soon.");
          contactForm.reset();
          submitBtn.innerHTML = originalText;
          submitBtn.disabled = false;
        }, 1500);
      }
    });

    function showError(fieldId, message) {
      const field = document.getElementById(fieldId);
      const errorElement = document.getElementById(fieldId + "-error");

      if (field) {
        field.style.borderColor = "#dc2626";
      }

      if (errorElement) {
        errorElement.textContent = message;
        errorElement.style.display = "block";
      }
    }
  }

  // ========== Active Navigation Link ==========
  const currentLocation =
    window.location.pathname.split("/").pop() || "index.html";
  const navLinksAll = document.querySelectorAll(".nav-link");

  navLinksAll.forEach((link) => {
    const href = link.getAttribute("href");
    if (
      href === currentLocation ||
      (currentLocation === "" && href === "index.html")
    ) {
      link.classList.add("active");
    }
  });

  // ========== Dynamic Year in Footer ==========
  const yearElement = document.getElementById("year");
  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }

  // ========================================
  // ADDITIONAL JAVASCRIPT FOR NEW SECTIONS
  // Add this to the END of your app.js (before the closing });)
  // ========================================

  // ========== Section Subtitle Fade In ==========
  const sectionSubtitles = document.querySelectorAll(".section-subtitle");
  const subtitleObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("fade-in-visible");
          subtitleObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 },
  );

  sectionSubtitles.forEach((subtitle) => {
    subtitleObserver.observe(subtitle);
  });

  // ========== Featured Projects Cards Animation ==========
  const featuredCards = document.querySelectorAll(".featured-card");
  const featuredObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            entry.target.classList.add("pop-in");
          }, index * 150); // Stagger animation
          featuredObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.2 },
  );

  featuredCards.forEach((card) => {
    featuredObserver.observe(card);
  });

  // ========== Skills Showcase Progress Bar Animation ==========
  const skillShowcaseProgress = document.querySelectorAll(
    ".skill-showcase-progress",
  );
  const skillShowcaseObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const bar = entry.target;
          const width = bar.getAttribute("data-width");
          setTimeout(() => {
            bar.style.width = width;
          }, 300);
          skillShowcaseObserver.unobserve(bar);
        }
      });
    },
    { threshold: 0.5 },
  );

  skillShowcaseProgress.forEach((bar) => {
    skillShowcaseObserver.observe(bar);
  });

  // ========== Stats Counter Animation ==========
  const statNumbers = document.querySelectorAll(".stat-number");
  const statsObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const stat = entry.target;
          const target = parseInt(stat.getAttribute("data-target"));
          const duration = 2000; // 2 seconds
          const increment = target / (duration / 16); // 60fps
          let current = 0;

          // Add scale-up animation to parent
          stat.parentElement.classList.add("count-up");

          const updateCounter = () => {
            current += increment;
            if (current < target) {
              stat.textContent = Math.floor(current);
              requestAnimationFrame(updateCounter);
            } else {
              stat.textContent = target;
            }
          };

          updateCounter();
          statsObserver.unobserve(stat);
        }
      });
    },
    { threshold: 0.5 },
  );

  statNumbers.forEach((stat) => {
    statsObserver.observe(stat);
  });

  // ========== Blog Cards Stagger Animation ==========
  const blogCards = document.querySelectorAll(".blog-card");
  const blogObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            entry.target.classList.add("pop-in");
          }, index * 150);
          blogObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.2 },
  );

  blogCards.forEach((card) => {
    blogObserver.observe(card);
  });

  // ========== Contact CTA Section Fade In ==========
  const contactCTA = document.querySelector(".contact-cta-content");
  if (contactCTA) {
    const ctaObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
            ctaObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.3 },
    );

    contactCTA.style.opacity = "0";
    contactCTA.style.transform = "translateY(30px)";
    contactCTA.style.transition = "all 0.8s ease-out";
    ctaObserver.observe(contactCTA);
  }

  // ========== Skill Showcase Items Pop-in ==========
  const skillShowcaseItems = document.querySelectorAll(".skill-showcase-item");
  const skillItemObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            entry.target.classList.add("pop-in");
          }, index * 100);
          skillItemObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.2 },
  );

  skillShowcaseItems.forEach((item) => {
    skillItemObserver.observe(item);
  });

  // ========== Smooth Scroll for Internal Links ==========
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      const href = this.getAttribute("href");
      if (href !== "#" && href.length > 1) {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
          const navHeight = document.querySelector(".navbar").offsetHeight;
          const targetPosition = target.offsetTop - navHeight - 20;
          window.scrollTo({
            top: targetPosition,
            behavior: "smooth",
          });
        }
      }
    });
  });

  // ========== Add Parallax Effect to Section Backgrounds ==========
  window.addEventListener("scroll", function () {
    const scrolled = window.scrollY;

    // Parallax for gradient sections
    const gradientSections = document.querySelectorAll(".bg-gradient");
    gradientSections.forEach((section) => {
      const speed = 0.5;
      const yPos = -(scrolled * speed);
      section.style.backgroundPosition = `center ${yPos}px`;
    });
  });

  // ========== Animate Featured Images on Scroll ==========
  const featuredImages = document.querySelectorAll(".featured-image");
  const imageObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = "1";
          entry.target.style.transform = "scale(1)";
        }
      });
    },
    { threshold: 0.3 },
  );

  featuredImages.forEach((img) => {
    img.style.opacity = "0";
    img.style.transform = "scale(0.95)";
    img.style.transition = "all 0.6s ease-out";
    imageObserver.observe(img);
  });

  // ========== Log Section Visibility for Analytics ==========
  const allSections = document.querySelectorAll("section[class*='section']");
  const sectionObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const sectionName = entry.target.className.split(" ")[0];
          console.log(`📍 User viewing: ${sectionName}`);
          // You can send this to analytics here
        }
      });
    },
    { threshold: 0.5 },
  );

  allSections.forEach((section) => {
    sectionObserver.observe(section);
  });

  // ========== Console Welcome Message ==========
  console.log(
    "%c👋 Welcome to my Portfolio!",
    "color: #2563eb; font-size: 20px; font-weight: bold;",
  );
  console.log(
    "%cDeveloped by Ashwani Umesh",
    "color: #10b981; font-size: 14px;",
  );
  console.log(
    "%cInterested in working together? Let's connect!",
    "color: #6b7280; font-size: 12px;",
  );
});
