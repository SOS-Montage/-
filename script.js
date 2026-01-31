document.addEventListener("DOMContentLoaded", function () {
  /* Language Toggle Functionality */
  const toggleButton = document.getElementById("toggle-lang");
  let currentLang = "fr";
  toggleButton.addEventListener("click", function() {
    if (currentLang === "fr") {
      document.querySelectorAll(".lang-fr").forEach(el => el.style.display = "none");
      document.querySelectorAll(".lang-en").forEach(el => el.style.display = "");
      toggleButton.textContent = "FR";
      currentLang = "en";
      document.documentElement.lang = "en";
    } else {
      document.querySelectorAll(".lang-en").forEach(el => el.style.display = "none");
      document.querySelectorAll(".lang-fr").forEach(el => el.style.display = "");
      toggleButton.textContent = "EN";
      currentLang = "fr";
      document.documentElement.lang = "fr";
    }
  });

  /* Smooth Scrolling for Navigation Links */
  const navLinks = document.querySelectorAll("nav ul.nav-links li a");
  navLinks.forEach(link => {
    link.addEventListener("click", function(e) {
      e.preventDefault();
      const targetID = this.getAttribute("href").substring(1);
      const targetSection = document.getElementById(targetID);
      window.scrollTo({
        top: targetSection.offsetTop - 70, // adjust for fixed header
        behavior: "smooth"
      });
      // Close mobile nav after click if on smaller screens
      if (window.innerWidth <= 768) {
        document.querySelector("nav ul.nav-links").classList.remove("mobile-active");
      }
    });
  });

  /* Dynamic Hero Background Slider */
  const heroSection = document.querySelector(".hero");
  const images = [
    "construction1.webp",
    "construction2.jpg",
    "construction3.png"
  ];
  let currentIndex = 0;
  // Set the initial background image
  heroSection.style.backgroundImage = `url('${images[0]}')`;
  heroSection.style.backgroundSize = "cover";
  heroSection.style.backgroundPosition = "center";
  function changeHeroBackground() {
    currentIndex = (currentIndex + 1) % images.length;
    heroSection.style.backgroundImage = `url('${images[currentIndex]}')`;
  }
  setInterval(changeHeroBackground, 5000);

  /* Mobile Hamburger Menu Toggle */
  const hamburger = document.querySelector(".hamburger");
  const navLinksContainer = document.querySelector("nav ul.nav-links");
  hamburger.addEventListener("click", function() {
    navLinksContainer.classList.toggle("mobile-active");
  });

  /* Intersection Observer for Scroll Animations */
  const animElements = document.querySelectorAll('.anim-element');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });
  animElements.forEach(el => observer.observe(el));
});
