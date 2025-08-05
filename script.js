const menuToggle = document.getElementById('menuToggle');
const sidebar = document.getElementById('sidebar');

menuToggle.addEventListener('click', () => {
  sidebar.classList.toggle('show');
});
    function toggleDarkMode() {
      document.body.classList.toggle("dark-mode");
    }

    function toggleLanguage() {
      const html = document.documentElement;
      const isArabic = html.lang === "ar";
      const isEnglish = !isArabic;
      html.lang = isArabic ? "en" : "ar";
      html.dir = isArabic ? "rtl" : "ltr";
 
     
      document.getElementById("name").innerText = isEnglish ? "Somaya Almutairi" : "سٌميه المطيري";
      document.getElementById("nav-about").innerText = isEnglish ? "About Me" : "نبذة عني";
      document.getElementById("nav-cv").innerText = isEnglish ? "CV" : "السيرة الذاتية";
      document.getElementById("nav-skills").innerText = isEnglish ? "Skills" : "المهارات";
      document.getElementById("nav-frontend").innerText = isEnglish ? "Front-End Projects" : "مشاريع Front-End";
      document.getElementById("nav-projects").innerText = isEnglish ? "UI Projects" : "مشاريع UI";
      document.getElementById("nav-contact").innerText = isEnglish ? "Contact" : "تواصل";
        document.getElementById("intro-title").innerText = isEnglish ? "Welcome to My Portfolio" : "مرحبًا بك في ملف أعمالي";
      document.getElementById("intro-text").innerText = isEnglish ? "Front-End developer passionate about web development and UI design." : "مطورة واجهات أمامية مهتمة بتطوير الويب وتصميم واجهات المستخدم.";

      document.getElementById("about-title").innerText = isEnglish ? "About Me" : "نبذة عني";
      document.getElementById("about-text").innerText = isEnglish ? "Computer Science graduate from Taibah University, Front-End developer passionate about creating beautiful and user-friendly websites, and interested in UI design. Constantly working on improving my skills." : "خريجة بكالوريوس في علوم الحاسب الآلي من جامعة طيبة، مطورة ويب (Front-End) وأسعى لبناء مواقع جميلة وسهلة الاستخدام، ومهتمة أيضًا بتصميم واجهات المستخدم أسعى لتطوير مهاراتي وقدراتي باستمرار في هذا المجال.";

      document.getElementById("cv-title").innerText = isEnglish ? "Resume" : "السيرة الذاتية";
      document.getElementById("cv-text").innerText = isEnglish ? "Bachelor in Computer Science, experienced in HTML, CSS, JavaScript, with basic knowledge of UI/UX." : "بكالوريوس علوم حاسب، خبرة في HTML, CSS, JavaScript، لدي أساسيات في UI/UX.";
      document.getElementById("download-cv").innerText = isEnglish ? "📄 Download Resume" : "📄 تحميل السيرة الذاتية";

      // document.getElementById("personal-skills-title").innerText = isEnglish ? "Personal Skills" : "المهارات الشخصية";
      // document.getElementById("technical-skills-title").innerText = isEnglish ? "Technical Skills" : "المهارات التقنية";

      // const personalSkills = document.querySelectorAll("#personal-skills .card");
      // const personalSkillsEn = ["Teamwork", "Problem Solving", "Time Management", "Adaptability", "Communication", "Collaboration"];
      // const personalSkillsAr = ["العمل الجماعي", "حل المشكلات", "إدارة الوقت", "المرونة والقدرة على التكيف", "التواصل", "التعاون"];

      personalSkills.forEach((el, i) => {
        el.innerText = isEnglish ? personalSkillsEn[i] : personalSkillsAr[i];
      });

      document.getElementById("project1-text").innerText = isEnglish ? "My site discusses various nature concepts in a simplified way such as types of nature, natural resources, wildlife, plants, and elements like water, fire, soil, and minerals." : "يناقش موقعي بطريقة مبسطة مفاهيم مختلفة تتعلق بالطبيعة مثل أنواع الطبيعة والموارد الطبيعية والعوامل الطبيعية والحياة البرية والنباتات وعناصر الطبيعة مثل الماء، والنار، والتربة، والمعادن.";

      document.getElementById("project2-text").innerText = isEnglish ? "A simple contribution from me in the front-end design of the site." : "مشاركه بسيطه مني في تصميم (Front-End) للموقع";
      document.getElementById("title2").innerText= isEnglish ? "Saudi open source projects" : "مشاريع سعوديه مفتوحة المصدر"

      document.getElementById("project3-text").innerText = isEnglish ? "Participation in the Hajj & Umrah Hackathon by building a simple idea presentation website." : "مشاركة في هاكثون خدمه ضيوف الرحمن في بناء موقع يوضح الفكره البسيطه";
      document.getElementById("title3").innerText= isEnglish ? "Maser" : "مسير"

      document.getElementById("contact-title").innerText = isEnglish ? "Contact Me" : "تواصل معي";

 
    }