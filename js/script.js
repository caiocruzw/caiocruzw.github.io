(() => {
  "use strict";

  // Adicione um e-mail abaixo para que as mensagens sejam endereçadas
  // automaticamente. Exemplo: const CONTACT_EMAIL = "voce@email.com";
  const CONTACT_EMAIL = "";

  const header = document.querySelector(".site-header");
  const menuToggle = document.querySelector(".menu-toggle");
  const navigation = document.querySelector(".primary-nav");
  const navLinks = [...document.querySelectorAll(".nav-link")];
  const sections = [...document.querySelectorAll("main section[id], header[id]")];
  const revealItems = document.querySelectorAll(".reveal");
  const contactForm = document.querySelector("#contact-form");
  const formStatus = document.querySelector("#form-status");
  const currentYear = document.querySelector("#current-year");

  const updateHeader = () => {
    header?.classList.toggle("scrolled", window.scrollY > 18);
  };

  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });

  const closeMenu = () => {
    navigation?.classList.remove("open");
    menuToggle?.setAttribute("aria-expanded", "false");
    menuToggle?.setAttribute("aria-label", "Abrir menu");
    document.body.classList.remove("menu-open");
  };

  menuToggle?.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Abrir menu" : "Fechar menu");
    navigation?.classList.toggle("open", !isOpen);
    document.body.classList.toggle("menu-open", !isOpen);
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 760) closeMenu();
  });

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px" }
  );

  revealItems.forEach((item) => revealObserver.observe(item));

  const sectionObserver = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

      if (!visible) return;

      navLinks.forEach((link) => {
        const isActive = link.getAttribute("href") === `#${visible.target.id}`;
        link.classList.toggle("active", isActive);
      });
    },
    { threshold: [0.2, 0.5, 0.75], rootMargin: "-20% 0px -55%" }
  );

  sections.forEach((section) => sectionObserver.observe(section));



  const carousel = document.querySelector("[data-carousel]");

  if (carousel) {
    const track = carousel.querySelector(".carousel-track");
    const slides = [...carousel.querySelectorAll(".carousel-slide")];
    const previousButton = carousel.querySelector(".carousel-prev");
    const nextButton = carousel.querySelector(".carousel-next");
    const dots = [...carousel.querySelectorAll(".carousel-dot")];
    const viewport = carousel.querySelector(".carousel-viewport");

    let currentSlide = 0;
    let touchStartX = 0;

    const showSlide = (index) => {
      currentSlide = (index + slides.length) % slides.length;
      track.style.transform = `translateX(-${currentSlide * 100}%)`;

      dots.forEach((dot, dotIndex) => {
        const isActive = dotIndex === currentSlide;
        dot.classList.toggle("active", isActive);

        if (isActive) {
          dot.setAttribute("aria-current", "true");
        } else {
          dot.removeAttribute("aria-current");
        }
      });
    };

    previousButton?.addEventListener("click", () => {
      showSlide(currentSlide - 1);
    });

    nextButton?.addEventListener("click", () => {
      showSlide(currentSlide + 1);
    });

    dots.forEach((dot) => {
      dot.addEventListener("click", () => {
        showSlide(Number(dot.dataset.slide));
      });
    });

    carousel.addEventListener("keydown", (event) => {
      if (event.key === "ArrowLeft") showSlide(currentSlide - 1);
      if (event.key === "ArrowRight") showSlide(currentSlide + 1);
    });

    viewport?.addEventListener(
      "touchstart",
      (event) => {
        touchStartX = event.changedTouches[0].clientX;
      },
      { passive: true }
    );

    viewport?.addEventListener(
      "touchend",
      (event) => {
        const touchEndX = event.changedTouches[0].clientX;
        const distance = touchEndX - touchStartX;

        if (Math.abs(distance) < 50) return;
        showSlide(distance > 0 ? currentSlide - 1 : currentSlide + 1);
      },
      { passive: true }
    );

    showSlide(0);
  }

  const showFieldError = (field, message) => {
    field.setAttribute("aria-invalid", message ? "true" : "false");
    const errorElement = field.closest(".form-row")?.querySelector(".field-error");
    if (errorElement) errorElement.textContent = message;
  };

  const validateField = (field) => {
    const value = field.value.trim();
    let message = "";

    if (field.required && !value) {
      message = "Preencha este campo.";
    } else if (
      field.type === "email" &&
      value &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
    ) {
      message = "Digite um e-mail válido.";
    }

    showFieldError(field, message);
    return !message;
  };

  contactForm?.querySelectorAll("input, textarea").forEach((field) => {
    field.addEventListener("blur", () => validateField(field));
    field.addEventListener("input", () => {
      if (field.getAttribute("aria-invalid") === "true") validateField(field);
    });
  });

  contactForm?.addEventListener("submit", (event) => {
    event.preventDefault();

    const requiredFields = [
      contactForm.elements.name,
      contactForm.elements.email,
      contactForm.elements.message,
    ];

    const isValid = requiredFields.map(validateField).every(Boolean);
    if (!isValid) {
      formStatus.textContent = "Revise os campos destacados.";
      requiredFields.find((field) => field.getAttribute("aria-invalid") === "true")?.focus();
      return;
    }

    const data = new FormData(contactForm);
    const name = data.get("name");
    const email = data.get("email");
    const projectType = data.get("projectType");
    const message = data.get("message");

    const subject = encodeURIComponent(`Novo contato — ${projectType}`);
    const body = encodeURIComponent(
      `Olá, Caio!\n\nMeu nome é ${name}.\nE-mail para retorno: ${email}\nTipo de projeto: ${projectType}\n\n${message}\n`
    );
    const recipient = CONTACT_EMAIL.trim();
    const mailtoUrl = `mailto:${recipient}?subject=${subject}&body=${body}`;

    formStatus.textContent = recipient
      ? "Abrindo seu aplicativo de e-mail..."
      : "Abrindo seu aplicativo de e-mail. Adicione o destinatário antes de enviar.";

    window.location.href = mailtoUrl;
  });

  if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
  }
})();
