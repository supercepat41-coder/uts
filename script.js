// MENU RESPONSIVE
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.querySelector("nav ul");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("show");
});

// SCROLL KE BAGIAN TERTENTU
function scrollToSection(id) {
  document.getElementById(id).scrollIntoView({ behavior: "smooth" });
}

// SIMULASI KIRIM FORM
document.getElementById("contactForm").addEventListener("submit", (e) => {
  e.preventDefault();
  alert("Terima kasih! Pesan Anda telah terkirim.");
  e.target.reset();
});
