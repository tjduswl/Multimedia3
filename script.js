/* =========================================================
   1. Dark mode toggle
   Used on every page (Home, About, Experience, Projects, Skills, Contact)
   ========================================================= */
const themeToggle = document.getElementById("theme-toggle");

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
      themeToggle.textContent = "☀️ Light Mode";
    } else {
      themeToggle.textContent = "🌙 Dark Mode";
    }
  });
}

/* =========================================================
   2. Timeline expand / collapse
   Used only on experience.html
   Clicking a timeline header toggles the "open" class on that
   item only, which shows/hides its detail paragraph (see CSS).
   ========================================================= */
const timelineItems = document.querySelectorAll(".timeline-item");

timelineItems.forEach((item) => {
  const header = item.querySelector(".timeline-header");

  header.addEventListener("click", () => {
    item.classList.toggle("open");
  });
});
