(() => {
  const root = document.documentElement;
  const menu = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".site-nav");
  if (menu && nav) {
    root.classList.add("js-ready");
    const close = () => { nav.classList.remove("is-open"); menu.setAttribute("aria-expanded","false"); };
    menu.addEventListener("click", () => { const open = nav.classList.toggle("is-open"); menu.setAttribute("aria-expanded",String(open)); });
    nav.addEventListener("click", e => { if (e.target.closest("a")) close(); });
    document.addEventListener("keydown", e => { if (e.key === "Escape" && nav.classList.contains("is-open")) { close(); menu.focus(); } });
    window.matchMedia("(min-width:1051px)").addEventListener("change",close);
  }
  if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const targets = [...document.querySelectorAll(".hero-copy,.hero-media,.section-heading,.card,.gallery-card,.panel,.page-intro,.article figure,.article .sources,.article .next")].filter(el => !el.parentElement.closest(".panel,.card"));
    const observer = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (!e.isIntersecting) return;
        e.target.classList.add("in-view");
        observer.unobserve(e.target);
        setTimeout(() => e.target.classList.add("settled"),1000);
      });
    }, {threshold:0.04});
    targets.forEach(el => {
      el.setAttribute("data-reveal","");
      if (el.classList.contains("card") || el.classList.contains("gallery-card")) el.style.setProperty("--reveal-delay",String([...el.parentElement.children].indexOf(el)%3*75)+"ms");
      observer.observe(el);
    });
    root.classList.add("motion-ready");
  }
  if ("serviceWorker" in navigator && location.protocol === "https:") window.addEventListener("load", () => navigator.serviceWorker.register("/sw.js", {updateViaCache:"none"}).catch(() => {}));
})();