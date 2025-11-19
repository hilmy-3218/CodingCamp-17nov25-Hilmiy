
// Toggle Navbar
document.getElementById("nav-toggle").addEventListener("click", function () {
    document.querySelector(".nav").classList.toggle("nav-active");
});

// Mengisi sapaan "Hai Nama" di halaman beranda
document.addEventListener('DOMContentLoaded', () => {
    const nameInput = document.querySelector('#nameInput');
    const greetText = document.querySelector('#greetName');

    if (nameInput && greetText) {
        nameInput.addEventListener('input', () => {
            greetText.textContent = nameInput.value || "Pengunjung";
        });
    }
});

// kontak
document.getElementById("contact-form").addEventListener("submit", function(e) {
    e.preventDefault();

    // Ambil value
    let nama = document.getElementById("nama").value.trim();
    let email = document.getElementById("email").value.trim();
    let pesan = document.getElementById("pesan").value.trim();

    if (nama.length < 3) {
        alert("Nama minimal 3 karakter!");
        return;
    }

    if (!email.includes("@")) {
        alert("Email tidak valid!");
        return;
    }

    if (pesan.length < 10) {
        alert("Pesan minimal 10 karakter!");
        return;
    }

    const resultBox = document.getElementById("submit-result");
    const resultJSON = document.getElementById("result-json");

    resultJSON.innerHTML = `
    <div class="hasil-item">
        <strong>Nama:</strong> <span>${nama}</span>
        <strong>Email:</strong> <span>${email}</span>
        <strong>Pesan:</strong> <span class="pesan-text">${pesan}</span>
    </div>
    `;

    resultBox.hidden = false;
});


// Smooth scroll untuk navigasi menu
const navLinks = document.querySelectorAll('a[href^="#"]');
navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            window.scrollTo({
                top: target.offsetTop - 70,
                behavior: 'smooth'
            });
        }
    });
});

// Efek fade-in saat scroll
const fadeElements = document.querySelectorAll('.fade');

function fadeInOnScroll() {
    fadeElements.forEach(el => {
        const position = el.getBoundingClientRect().top;
        const screen = window.innerHeight;
        if (position < screen - 100) {
            el.classList.add('show');
        }
    });
}

window.addEventListener('scroll', fadeInOnScroll);
fadeInOnScroll();

// 
// Menjalankan prompt saat halaman pertama kali dimuat
window.addEventListener("load", function () {
    let name = prompt("Masukkan nama Anda:");

    // Jika user klik cancel atau input kosong
    if (name === null || name.trim() === "") {
        document.getElementById("user-name").textContent = "Pengunjung";
    } else {
        document.getElementById("user-name").textContent = name.trim();
    }
});
