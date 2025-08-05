// Reveal sections on scroll
const sections = document.querySelectorAll("section");
const revealOnScroll = () => {
  const trigger = window.innerHeight * 0.8;
  sections.forEach((sec) => {
    const top = sec.getBoundingClientRect().top;
    if (top < trigger) sec.classList.add("visible");
  });
};
window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);

// Theme toggle
const toggleBtn = document.getElementById("theme-toggle");
toggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
});

// Language toggle
const langBtn = document.getElementById("lang-toggle");
let currentLang = "ar";

langBtn.addEventListener("click", () => {
  if (currentLang === "ar") {
    switchToEnglish();
    currentLang = "en";
  } else {
    switchToArabic();
    currentLang = "ar";
  }
});

function switchToEnglish() {
  document.documentElement.lang = "en";
  document.documentElement.dir = "ltr";
  document.querySelector("header .logo").textContent = "My Portfolio";

  document.getElementById("nav-about").textContent = "About";
  document.getElementById("nav-web").textContent = "Web Projects";
  document.getElementById("nav-ui").textContent = "UI Designs";

  document.getElementById("hero-title").textContent = "Welcome!";
  document.getElementById("hero-desc").textContent =
    "I’m a web developer and UI/UX designer.";
  document.getElementById("hire-me").textContent = "Hire Me";
  document.getElementById("download-cv").textContent = "Download CV";

  document.getElementById("about-title").textContent = "About Me";
  document.getElementById("about-desc").textContent =
    "I’m passionate about building beautiful and functional websites.";

  document.getElementById("web-title").textContent = "Web Projects";
  document.getElementById("ui-title").textContent = "UI Designs";
}

function switchToArabic() {
  document.documentElement.lang = "ar";
  document.documentElement.dir = "rtl";
  document.querySelector("header .logo").textContent = "ملفي الشخصي";

  document.getElementById("nav-about").textContent = "نبذة عني";
  document.getElementById("nav-web").textContent = "أعمال الويب";
  document.getElementById("nav-ui").textContent = "تصاميم UI";

  document.getElementById("hero-title").textContent = "مرحبًا!";
  document.getElementById("hero-desc").textContent =
    "أنا مطورة ويب ومصممة واجهات.";
  document.getElementById("hire-me").textContent = "وظفني";
  document.getElementById("download-cv").textContent = "تحميل السيرة الذاتية";

  document.getElementById("about-title").textContent = "نبذة عني";
  document.getElementById("about-desc").textContent =
    "أحب تصميم المواقع الجميلة والعملية.";

  document.getElementById("web-title").textContent = "أعمال الويب";
  document.getElementById("ui-title").textContent = "تصاميم واجهة المستخدم";
}
