(() => {
  const root = document.documentElement;
  const intro = document.getElementById("intro");
  const replay = document.getElementById("replay-intro");
  const skip = document.getElementById("skip-intro");
  const motionButton = document.getElementById("motion-toggle");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const pointer = matchMedia(
    "(hover: hover) and (pointer: fine) and (min-width: 901px)",
  );
  const lowPower =
    navigator.connection?.saveData ||
    (navigator.hardwareConcurrency > 0 && navigator.hardwareConcurrency <= 4);
  const pageSections = [
    document.querySelector("header"),
    document.querySelector("main"),
    document.querySelector("footer"),
  ];
  let timers = [];
  let preference = "on";
  try {
    preference = localStorage.getItem("kiana-motion") || preference;
  } catch {}
  const motionEnabled = () => !reduced.matches && preference === "on";

  function finishIntro() {
    if (!root.classList.contains("intro-boot")) return;
    timers.forEach(clearTimeout);
    timers = [];
    root.classList.remove("intro-boot");
    intro.setAttribute("aria-hidden", "true");
    pageSections.forEach((section) => {
      section.inert = false;
    });
    replay.focus({ preventScroll: true });
  }
  replay.addEventListener("click", () => {
    const animate = motionEnabled() && !lowPower;
    intro.classList.toggle("film-still", !animate);
    intro.dataset.phase = animate ? "logo" : "travel";
    intro.setAttribute("aria-hidden", "false");
    root.classList.add("intro-boot");
    pageSections.forEach((section) => {
      section.inert = true;
    });
    skip.focus({ preventScroll: true });
    if (animate) {
      timers.push(
        setTimeout(() => {
          intro.dataset.phase = "travel";
        }, 1400),
      );
      timers.push(
        setTimeout(() => {
          intro.dataset.phase = "arrival";
        }, 4200),
      );
    }
    timers.push(setTimeout(finishIntro, animate ? 5400 : 3200));
  });
  skip.addEventListener("click", finishIntro);
  intro.addEventListener("keydown", (event) => {
    if (event.key === "Escape") finishIntro();
    if (event.key === "Tab") {
      event.preventDefault();
      skip.focus();
    }
  });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) finishIntro();
  });
  window.addEventListener("pagehide", finishIntro);
  function syncMotion() {
    root.classList.toggle("motion-off", !motionEnabled());
    motionButton.textContent = motionEnabled() ? "动效 ON" : "动效 OFF";
    motionButton.setAttribute("aria-pressed", String(motionEnabled()));
    motionButton.disabled = reduced.matches;
    if (reduced.matches) motionButton.textContent = "已跟随系统减弱动态";
    if (!motionEnabled()) finishIntro();
  }
  reduced.addEventListener("change", syncMotion);
  motionButton.addEventListener("click", () => {
    preference = preference === "on" ? "off" : "on";
    try {
      localStorage.setItem("kiana-motion", preference);
    } catch {}
    syncMotion();
  });
  syncMotion();

  const hero = document.getElementById("welcome");
  const art = document.getElementById("hero-art");
  hero.addEventListener(
    "pointermove",
    (event) => {
      if (!motionEnabled() || !pointer.matches || lowPower) return;
      const rect = hero.getBoundingClientRect();
      art.style.setProperty(
        "--parallax-x",
        (event.clientX / rect.width - 0.5) * 9 + "px",
      );
      art.style.setProperty(
        "--parallax-y",
        ((event.clientY - rect.top) / rect.height - 0.5) * 6 + "px",
      );
    },
    { passive: true },
  );
  hero.addEventListener("pointerleave", () => {
    art.style.removeProperty("--parallax-x");
    art.style.removeProperty("--parallax-y");
  });
  // Visible by default, including printing and browsers without an observer.
  if ("IntersectionObserver" in window && !lowPower) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        if (motionEnabled()) entry.target.classList.add("reveal-in");
        observer.unobserve(entry.target);
      });
    });
    document
      .querySelectorAll(".chapter h2,.memory-essay,.postcard")
      .forEach((el) => observer.observe(el));
  }

  const menu = document.querySelector(".mobile-menu");
  menu.addEventListener("click", (event) => {
    if (event.target.closest("a")) menu.open = false;
  });
  document.addEventListener("click", (event) => {
    if (!menu.contains(event.target)) menu.open = false;
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menu.open) {
      menu.open = false;
      menu.querySelector("summary").focus();
    }
  });
})();
