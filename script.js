const navbar = document.querySelector(".navbar");
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelectorAll(".nav-links a");
const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

if (menuToggle && navbar) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navbar.classList.toggle("nav-open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });
}

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    navbar?.classList.remove("nav-open");
    menuToggle?.setAttribute("aria-expanded", "false");
  });
});

if (contactForm && formMessage) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(contactForm);
    const name = String(formData.get("name") || "").trim();

    formMessage.textContent = `Thanks${name ? `, ${name}` : ""}. Your message has been captured. I'll get back to you soon.`;
    formMessage.classList.add("success");
    contactForm.reset();
  });
}
