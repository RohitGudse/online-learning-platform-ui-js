/* ---------- SCROLL ANIMATION ---------- */
window.addEventListener("scroll", () => {
  document.querySelectorAll(".reveal").forEach(el => {
    const top = el.getBoundingClientRect().top;
    if (top < window.innerHeight - 100) {
      el.classList.add("active");
    }
  });
});

/* ---------- PROGRESS BAR ANIMATION ---------- */
window.addEventListener("load", () => {
  document.querySelectorAll(".bar").forEach(bar => {
    const value = bar.getAttribute("data");
    bar.style.width = value + "%";
  });
});