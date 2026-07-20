// ==========================================================================
// BMB Space — Custom Script
// Note: navbar toggle & FAQ accordion are handled automatically by
// Bootstrap's own bundle.js (via data-bs-toggle attributes in the HTML).
// This file handles: scroll-reveal animation, "scroll to section" buttons,
// and sending the contact form to WhatsApp.
// ==========================================================================

// !! Ganti nomor ini dengan nomor WhatsApp BMB Space yang sebenarnya (format: kode negara tanpa "+" atau "0" di depan) !!
const WHATSAPP_NUMBER = "6281234567890";

document.addEventListener("DOMContentLoaded", function () {
  // ---- Scroll reveal on section entry ----
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("reveal-visible");
        }
      });
    },
    { threshold: 0.1 }
  );

  document.querySelectorAll(".reveal").forEach((section) => {
    revealObserver.observe(section);
  });

  // ---- "Scroll to section" buttons (Book Now, Book a Tour, Learn More, etc.) ----
  document.querySelectorAll(".scroll-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetId = btn.getAttribute("data-target");
      const target = document.querySelector(targetId);
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      }
    });
  });

  // ---- "Tanya Paket Ini" buttons on each product -> open WhatsApp with product name ----
  document.querySelectorAll(".ask-package-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const product = btn.getAttribute("data-product");
      const text = `Halo BMB Space, saya ingin tanya-tanya soal paket ${product}. Bisa dibantu infonya?`;
      const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
      window.open(waUrl, "_blank");
    });
  });

  // ---- Contact form -> send as a WhatsApp message ----
  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();

      const name = document.getElementById("formName").value.trim();
      const email = document.getElementById("formEmail").value.trim();
      const service = document.getElementById("formService").value;
      const message = document.getElementById("formMessage").value.trim();

      if (!name || !email || !message) {
        alert("Mohon lengkapi Nama, Email, dan Pesan terlebih dahulu.");
        return;
      }

      const text =
        `Halo BMB Space, saya ingin bertanya:\n\n` +
        `Nama: ${name}\n` +
        `Email: ${email}\n` +
        `Layanan: ${service}\n` +
        `Pesan: ${message}`;

      const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
      window.open(waUrl, "_blank");

      contactForm.reset();
    });
  }
});