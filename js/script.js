const scrollFill = document.querySelector("[data-scroll-fill]");
const lineSection = document.querySelector(".scroll-line-section");

if (scrollFill && lineSection) {
  const updateScrollFill = () => {
    const rect = lineSection.getBoundingClientRect();
    const viewportHeight = window.innerHeight;
    const start = viewportHeight * 0.85;
    const end = -rect.height * 0.15;
    const progress = (start - rect.top) / (start - end);
    const clamped = Math.min(1, Math.max(0, progress));
    const eased = clamped * clamped;

    scrollFill.style.height = `${eased * 100}%`;
  };

  updateScrollFill();
  window.addEventListener("scroll", updateScrollFill, { passive: true });
  window.addEventListener("resize", updateScrollFill);
}

if (window.jQuery && window.jQuery.fn && window.jQuery.fn.scrolla) {
  window.jQuery(() => {
    window.jQuery(".animate").scrolla({
      mobile: true,
      once: false,
    });
  });
}

const arcSection = document.querySelector(".arc-section");
const arcStage = document.querySelector("[data-arc-stage]");
const arcInner = document.querySelector(".arc-inner");

if (arcSection && arcStage) {
  const arcItems = Array.from(arcStage.querySelectorAll("[data-arc-item]"));
  const arcPaths = Array.from(arcStage.querySelectorAll("[data-arc-path]"));
  const arcTimers = [];

  const clearArcTimers = () => {
    while (arcTimers.length) {
      clearTimeout(arcTimers.pop());
    }
  };

  const preparePaths = () => {
    arcPaths.forEach((path) => {
      path.style.transition = "none";
      path.style.strokeDashoffset = "1";
      path.getBoundingClientRect();
    });
  };

  const resetArcStage = () => {
    clearArcTimers();
    arcStage.classList.remove("is-running");

    arcItems.forEach((item) => {
      item.classList.remove("is-drawing", "is-text-visible", "is-glow");
    });

    preparePaths();
  };

  const playArcStage = () => {
    resetArcStage();
    arcStage.getBoundingClientRect();
    arcStage.classList.add("is-running");

    arcItems.forEach((item, index) => {
      const path = item.querySelector("[data-arc-path]");
      if (!path) return;

      const drawDelay = 220 + index * 520;
      const textDelay = drawDelay + 380;
      const glowDelay = textDelay + 0;

      arcTimers.push(
        setTimeout(() => {
          item.classList.add("is-drawing");
          path.style.transition = "stroke-dashoffset 560ms ease";
          path.style.strokeDashoffset = "0";
        }, drawDelay),
      );

      arcTimers.push(
        setTimeout(() => {
          item.classList.add("is-text-visible");
        }, textDelay),
      );

      if (index === arcItems.length - 1) {
        arcTimers.push(
          setTimeout(() => {
            item.classList.add("is-glow");
          }, glowDelay),
        );
      }
    });
  };

  preparePaths();

  const bindWithScrollaClass = () => {
    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (
          mutation.type !== "attributes" ||
          mutation.attributeName !== "class"
        ) {
          return;
        }

        const isActive = arcSection.classList.contains("arc-motion");
        if (isActive) {
          playArcStage();
        } else {
          resetArcStage();
        }
      });
    });

    observer.observe(arcSection, { attributes: true });

    if (arcSection.classList.contains("arc-motion")) {
      playArcStage();
    }
  };

  const bindFallbackObserver = () => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            playArcStage();
          } else {
            resetArcStage();
          }
        });
      },
      { threshold: 0.45 },
    );

    io.observe(arcSection);
  };

  if (window.jQuery && window.jQuery.fn && window.jQuery.fn.scrolla) {
    bindWithScrollaClass();
  } else {
    bindFallbackObserver();
  }
}

if (arcSection && arcInner) {
  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

  const updateArcFadeOut = () => {
    const rect = arcSection.getBoundingClientRect();
    const fadeStart = -rect.height * 0.12;
    const fadeEnd = -rect.height * 0.62;
    const progress = (fadeStart - rect.top) / (fadeStart - fadeEnd);
    const opacity = 1 - clamp(progress, 0, 1);

    arcInner.style.opacity = opacity.toFixed(3);
  };

  updateArcFadeOut();
  window.addEventListener("scroll", updateArcFadeOut, { passive: true });
  window.addEventListener("resize", updateArcFadeOut);
}

const mobileSection = document.querySelector(".mobile-service-section");

if (mobileSection) {
  const mobileCards = Array.from(mobileSection.querySelectorAll(".mobile-card"));
  const mobileTimers = [];

  const clearMobileTimers = () => {
    while (mobileTimers.length) {
      clearTimeout(mobileTimers.pop());
    }
  };

  const resetMobileCards = () => {
    clearMobileTimers();
    mobileCards.forEach((card) => card.classList.remove("is-visible"));
  };

  const playMobileCards = () => {
    resetMobileCards();
    mobileCards.forEach((card, index) => {
      mobileTimers.push(
        setTimeout(() => {
          card.classList.add("is-visible");
        }, index * 140),
      );
    });
  };

  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            playMobileCards();
          } else {
            resetMobileCards();
          }
        });
      },
      { threshold: 0.42 },
    );

    io.observe(mobileSection);
  } else {
    mobileCards.forEach((card) => card.classList.add("is-visible"));
  }
}
