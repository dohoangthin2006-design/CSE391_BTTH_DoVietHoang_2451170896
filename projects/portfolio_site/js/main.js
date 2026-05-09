const menuToggle = document.getElementById("menu-toggle");
document.querySelectorAll(".nav a").forEach((link) => {
  link.addEventListener("click", () => {
    menuToggle.checked = false;
  });
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const bar = entry.target;
        const width = bar.getAttribute("data-width");
        bar.style.width = width + "%";
        observer.unobserve(bar);
      }
    });
  },
  { threshold: 0 },
);

document.querySelectorAll(".skill-progress").forEach((bar) => {
  observer.observe(bar);
});
