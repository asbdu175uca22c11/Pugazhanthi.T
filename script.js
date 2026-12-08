// Mobile navigation
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
});

document.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// Reveal sections gently as they enter the screen
const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("visible"));
}

// Back-to-top button
const backToTop = document.querySelector(".back-to-top");
window.addEventListener("scroll", () => {
  backToTop.classList.toggle("visible", window.scrollY > 450);
});

// Current year in footer
document.getElementById("year").textContent = new Date().getFullYear();

// Contact form: prepares an email in the visitor's email app.
// IMPORTANT: Replace the placeholder below with your own email address.
const YOUR_EMAIL_ADDRESS = "pugalbarani57@gmail.com";
const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  if (YOUR_EMAIL_ADDRESS === "YOUR_EMAIL_ADDRESS@example.com") {
    formStatus.textContent = "Before using this form, replace YOUR_EMAIL_ADDRESS@example.com in script.js with your email address.";
    return;
  }

  const formData = new FormData(contactForm);
  const name = String(formData.get("name")).trim();
  const senderEmail = String(formData.get("email")).trim();
  const message = String(formData.get("message")).trim();

  const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
  const body = encodeURIComponent(`Name: ${name}\nEmail: ${senderEmail}\n\nMessage:\n${message}`);
  window.location.href = `mailto:${YOUR_EMAIL_ADDRESS}?subject=${subject}&body=${body}`;
  formStatus.textContent = "Your email app should open with the message prepared. Please review and send it there.";
});
