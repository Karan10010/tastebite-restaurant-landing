// Reservation form handler + Hero Slider
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("reservationForm");
  const status = document.getElementById("res-status");

  form.addEventListener("submit", function(e) {
    e.preventDefault();

    status.textContent = "✅ Reservation Confirmed! Thank you for booking.";
    status.style.color = "green";
    form.reset();
    setTimeout(() => { status.textContent = ""; }, 5000);
  });

  // Hero Background Slider (restaurant images)
  const hero = document.querySelector(".hero");
  const heroImages = [
    "images/hero1.jpg",
    "images/hero2.jpg",
    "images/hero3.jpg",
    "images/hero4.jpg"
  ];
  let current = 0;

  function changeHeroBackground() {
    hero.style.backgroundImage = `url('${heroImages[current]}')`;
    current = (current + 1) % heroImages.length;
  }

  // Initialize + auto change every 5s
  changeHeroBackground();
  setInterval(changeHeroBackground, 5000);
});





// Back to Top Button
const backToTopBtn = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
  if (window.scrollY > 300) {
    backToTopBtn.style.display = "block";
  } else {
    backToTopBtn.style.display = "none";
  }
});

backToTopBtn.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});




// Contact Form Handler
const contactForm = document.getElementById("contactForm");
const contactStatus = document.getElementById("contact-status");

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();

  contactStatus.textContent = "✅ Message Sent! We'll get back to you soon.";
  contactStatus.style.color = "green";

  contactForm.reset();

  setTimeout(() => {
    contactStatus.textContent = "";
  }, 5000);
});
