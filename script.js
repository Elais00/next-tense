const reveals = document.querySelectorAll('.reveal, .muncul');

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('active');
    }
  });
}, { threshold: 0.5 });

// BAGIAN INI YANG KURANG - observe setiap elemen
reveals.forEach(reveal => {
  observer.observe(reveal);
});

// Fungsi buka (terima ID pop-up)
function buka(idPopup) {
  document.getElementById(idPopup).classList.add('active');
}

// Fungsi tutup
function tutup(idPopup) {
  document.getElementById(idPopup).classList.remove('active');
}

// Tutup semua popup jika klik overlay
document.querySelectorAll('.pop-up').forEach(popup => {
  popup.addEventListener('click', function(e) {
    if (e.target === popup) {
      popup.classList.remove('active');
    }
  });
});

document.addEventListener("DOMContentLoaded", () => {
    // Ambil semua elemen yang mau diberi animasi
    const animatedItems = document.querySelectorAll(".fade-slide");

    const observer = new IntersectionObserver(
        entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("show");
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.2 }
    );

    animatedItems.forEach(el => observer.observe(el));
});

