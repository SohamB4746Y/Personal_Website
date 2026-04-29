const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  { threshold: 0.16 }
);

document.querySelectorAll(".reveal").forEach((section, index) => {
  section.style.transitionDelay = `${Math.min(index * 0.08, 0.35)}s`;
  observer.observe(section);
});

const yearNode = document.getElementById("year");
if (yearNode) {
  yearNode.textContent = String(new Date().getFullYear());
}

const header = document.querySelector(".site-header");
window.addEventListener(
  "scroll",
  () => {
    if (!header) {
      return;
    }

    const addShadow = window.scrollY > 24;
    header.style.boxShadow = addShadow ? "0 12px 30px rgba(0, 0, 0, 0.32)" : "none";
  },
  { passive: true }
);
