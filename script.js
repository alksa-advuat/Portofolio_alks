// script.js

// 1. Dark Mode Toggle
const themeBtn = document.getElementById("themeBtn");
if (themeBtn) {
    // Cek preferensi sebelumnya
    if(localStorage.getItem("theme") === "dark") {
        document.body.classList.add("dark-mode");
        themeBtn.textContent = "☀️ Light";
    }

    // Event listener untuk klik tombol
    themeBtn.addEventListener("click", () => {
        document.body.classList.toggle("dark-mode");
        if (document.body.classList.contains("dark-mode")) {
            localStorage.setItem("theme", "dark");
            themeBtn.textContent = "☀️ Light";
        } else {
            localStorage.setItem("theme", "light");
            themeBtn.textContent = "🌙 Dark";
        }
    });
}

// 2. Filter Portfolio Data
function filterProjects(category, event) {
    const projects = document.querySelectorAll('.project-card');
    const buttons = document.querySelectorAll('.filter-btn');

    // Reset style tombol
    buttons.forEach(btn => {
        btn.classList.add('btn-outline');
        btn.classList.remove('active-filter');
    });
    
    // Set tombol yang diklik jadi aktif
    event.target.classList.remove('btn-outline');
    event.target.classList.add('active-filter');

    // Tampilkan/Sembunyikan card sesuai kategori
    projects.forEach(project => {
        if (category === 'all' || project.dataset.category === category) {
            project.style.display = 'block';
            setTimeout(() => project.style.opacity = '1', 50);
        } else {
            project.style.opacity = '0';
            setTimeout(() => project.style.display = 'none', 300);
        }
    });
}

// 3. Form Validation Real-time
const contactForm = document.getElementById("contactForm");
if (contactForm) {
    contactForm.addEventListener("submit", function(event) {
        event.preventDefault(); // Mencegah reload halaman
        
        const name = document.getElementById("nama").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("pesan").value.trim();
        const feedback = document.getElementById("formFeedback");

        if (!name || !email || !message) {
            feedback.innerHTML = "⚠️ Semua kolom form wajib diisi!";
            feedback.style.color = "#dc2626"; // Merah
        } else if (!email.includes("@") || !email.includes(".")) {
            feedback.innerHTML = "⚠️ Format email tidak valid!";
            feedback.style.color = "#dc2626";
        } else {
            feedback.innerHTML = `✅ Pesan berhasil terkirim! Terima kasih, ${name}.`;
            feedback.style.color = "#16a34a"; // Hijau
            contactForm.reset(); // Kosongkan form
        }
    });
}