(() => {
  if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const selectors = [
    "main section", "main article", "body > section",
    "#customers .grid > .group", "#partners .partner-grid > div",
    "#partners .home-international-grid > div", "#offensive > div",
    "#defensive > div", "#detail .product-hero"
  ].join(",");
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    }
  }, { threshold: 0, rootMargin: "0px 0px -24px 0px" });

  function observe(container) {
    container.querySelectorAll(selectors).forEach(element => {
      if (element.dataset.corporateObserved) return;
      element.dataset.corporateObserved = "true";
      const bounds = element.getBoundingClientRect();
      if (bounds.top < window.innerHeight * 0.92 || bounds.height > window.innerHeight * 1.1) return;
      element.classList.add("corporate-reveal");
      observer.observe(element);
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    observe(document);
    const detail = document.getElementById("detail");
    if (detail) new MutationObserver(() => observe(detail)).observe(detail, { childList: true, subtree: true });
  });
})();
