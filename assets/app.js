(() => {
  "use strict";

  const header = document.getElementById("header");
  const burger = document.getElementById("burger");
  const mobileMenu = document.getElementById("mobileMenu");
  const mobileCallBar = document.querySelector(".mobile-call-bar");
  const year = document.getElementById("year");

  if (year) {
    year.textContent = new Date().getFullYear();
  }

  /* ----- Sticky header ----- */
  const onScroll = () => {
    if (!header) return;

    header.classList.toggle("is-scrolled", window.scrollY > 6);

    if (mobileCallBar) {
      mobileCallBar.classList.toggle("is-visible", window.scrollY > 160);
    }
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ----- Mobile menu ----- */
  const isMenuOpen = () => mobileMenu && mobileMenu.dataset.open === "true";

  const setMenu = (open) => {
    if (!burger || !mobileMenu) return;

    mobileMenu.dataset.open = open ? "true" : "false";
    burger.setAttribute("aria-expanded", open ? "true" : "false");
    burger.setAttribute("aria-label", open ? "Закрыть меню" : "Открыть меню");
    header.classList.toggle("is-menu-open", open);
    document.body.classList.toggle("menu-open", open);
  };

  if (burger && mobileMenu) {
    burger.addEventListener("click", () => setMenu(!isMenuOpen()));

    mobileMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setMenu(false));
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && isMenuOpen()) {
        setMenu(false);
        burger.focus();
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 900 && isMenuOpen()) {
        setMenu(false);
      }
    });
  }

  /* ----- Scroll reveal ----- */
  const revealItems = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window && revealItems.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  }

  /* ----- Reveal target section immediately on anchor navigation ----- */
  const revealWithin = (root) => {
    if (!root) return;

    if (root.classList && root.classList.contains("reveal")) {
      root.classList.add("is-visible");
    }

    if (root.querySelectorAll) {
      root.querySelectorAll(".reveal").forEach((item) => {
        item.classList.add("is-visible");
      });
    }
  };

  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", () => {
      const id = link.getAttribute("href").slice(1);
      if (!id) return;
      revealWithin(document.getElementById(id));
    });
  });

  if (window.location.hash.length > 1) {
    revealWithin(document.getElementById(window.location.hash.slice(1)));
  }

  /* ----- Marking card: stamp the VIN character by character ----- */
  const markFill = document.querySelector(".mark-fill");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  if (markFill && !reduceMotion.matches) {
    markFill.classList.add("is-animating", "is-typing");

    window.setInterval(() => {
      markFill.classList.add("is-fading");

      window.setTimeout(() => {
        markFill.classList.remove("is-fading", "is-typing");
        void markFill.offsetWidth;
        markFill.classList.add("is-typing");
      }, 400);
    }, 7000);
  }

  /* ----- Work photo lightbox ----- */
  const lightbox = document.getElementById("lightbox");

  if (lightbox && typeof lightbox.showModal === "function") {
    const lightboxImage = lightbox.querySelector(".lightbox__image");
    const lightboxClose = lightbox.querySelector(".lightbox__close");

    const openLightbox = (link) => {
      const src = link.getAttribute("href");
      if (!src) return;

      const card = link.closest(".work-card");
      const preview = card ? card.querySelector(".work-card__media img") : null;

      lightboxImage.src = src;
      lightboxImage.alt = preview ? preview.alt : "Фото работы";
      document.body.classList.add("lightbox-open");
      lightbox.showModal();
    };

    document
      .querySelectorAll(".work-card__media, .work-card__link")
      .forEach((link) => {
        link.addEventListener("click", (event) => {
          event.preventDefault();
          openLightbox(link);
        });
      });

    lightboxClose?.addEventListener("click", () => lightbox.close());

    lightbox.addEventListener("click", (event) => {
      if (event.target === lightbox) lightbox.close();
    });

    lightbox.addEventListener("close", () => {
      document.body.classList.remove("lightbox-open");
      lightboxImage.src = "";
    });
  }

  /* ----- Yandex Metrika: Avito clicks ----- */
  document.querySelectorAll('a[href*="avito.ru"]').forEach((link) => {
    link.addEventListener("click", () => {
      if (typeof window.ym === "function") {
        window.ym(114801262, "reachGoal", "avito_click");
      }
    });
  });
})();
