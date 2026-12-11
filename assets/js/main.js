(() => {
  "use strict";

  const reveal = () => {
    const items = Array.from(document.querySelectorAll("[data-reveal]"));
    if (!items.length) return;

    // Stagger items inside a group so a row fades up as a sequence.
    document.querySelectorAll("[data-stagger]").forEach((group) => {
      Array.from(group.querySelectorAll("[data-reveal]")).forEach((el, index) => {
        el.style.setProperty("--d", Math.min(index * 70, 420) + "ms");
      });
    });

    const show = (el) => el.classList.add("is-in");
    const showAll = () => items.forEach(show);

    // Above-the-fold cards: reveal once on load, after the first paint.
    const heroItems = Array.from(document.querySelectorAll(".hero-grid [data-reveal]"));
    requestAnimationFrame(() => requestAnimationFrame(() => heroItems.forEach(show)));

    if (!("IntersectionObserver" in window)) {
      showAll();
      return;
    }

    // Everything else: reveal once when it first enters the viewport, then stop observing.
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          show(entry.target);
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );

    items.filter((el) => !heroItems.includes(el)).forEach((el) => observer.observe(el));
  };

  try {
    reveal();
  } catch (error) {
    // Never leave content hidden if the reveal script fails.
    document.querySelectorAll("[data-reveal]").forEach((el) => el.classList.add("is-in"));
  }
})();