// ==================== BLOCK 01: MOBILE NAVIGATION ====================
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
menuToggle.addEventListener("click", () => navLinks.classList.toggle("open"));

// ==================== BLOCK 02: CLOSE MENU AFTER LINK ====================
document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => navLinks.classList.remove("open"));
});

// ==================== BLOCK 03: FUTURE JAVASCRIPT ====================
// Add future features below this line.
// Examples: dark mode, filters, image gallery, animations, contact form.
