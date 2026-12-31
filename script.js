// Menu navigasi pada layar HP
const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");

menuToggle.addEventListener("click", () => {
  const opened = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", opened);
  menuToggle.textContent = opened ? "✕" : "☰";
});

// Tutup menu setelah tautan dipilih
nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  });
});

// Tombol salin email
const copyButton = document.getElementById("copyEmail");
const copyMessage = document.getElementById("copyMessage");

copyButton.addEventListener("click", async () => {
  const email = copyButton.dataset.email;
  try {
    await navigator.clipboard.writeText(email);
    copyMessage.textContent = "Alamat email berhasil disalin!";
  } catch {
    copyMessage.textContent = "Silakan salin alamat email: " + email;
  }
});

// Animasi elemen saat masuk ke area layar
const animatedElements = document.querySelectorAll(
  ".section, .skill-card, .project-card, .hero-content"
);

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  animatedElements.forEach((element) => {
    element.classList.add("reveal");
    observer.observe(element);
  });
}
