const hamburger = document.getElementById("hamburger");
const navbarMenu = document.getElementById("navbar-menu");

if (hamburger && navbarMenu) {
  // Fungsi untuk mengatur status menu
  const setMenuState = (isOpen) => {
    navbarMenu.classList.toggle("active", isOpen);

    hamburger.setAttribute("aria-expanded", String(isOpen));

    hamburger.setAttribute(
      "aria-label",
      isOpen ? "Tutup menu navigasi" : "Buka menu navigasi",
    );
  };

  // Inisialisasi kondisi awal menu
  setMenuState(false);

  // 1. Toggle hamburger menu
  hamburger.addEventListener("click", (event) => {
    event.stopPropagation();

    const isCurrentlyOpen = navbarMenu.classList.contains("active");

    setMenuState(!isCurrentlyOpen);
  });

  // 2. Tutup menu setelah link diklik
  navbarMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      setMenuState(false);
    });
  });

  // 3. Tutup menu ketika klik di luar menu
  document.addEventListener("click", (event) => {
    const isClickInsideMenu = navbarMenu.contains(event.target);

    const isClickOnHamburger = hamburger.contains(event.target);

    if (
      !isClickInsideMenu &&
      !isClickOnHamburger &&
      navbarMenu.classList.contains("active")
    ) {
      setMenuState(false);
    }
  });

  // 4. Tutup menu dengan tombol Escape
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && navbarMenu.classList.contains("active")) {
      setMenuState(false);
      hamburger.focus();
    }
  });

  // 5. Reset menu ketika berpindah ke desktop
  const desktopMediaQuery = window.matchMedia("(min-width: 769px)");

  desktopMediaQuery.addEventListener("change", (event) => {
    if (event.matches) {
      setMenuState(false);
    }
  });
}


// ===================================
// CONTACT FORM - WHATSAPP INTEGRATION
// ===================================

const contactForm = document.getElementById("contact-form");

if (contactForm) {
  contactForm.addEventListener("submit", function (event) {
    // Mencegah form melakukan reload halaman
    event.preventDefault();

    // Mengambil nilai input
    const name = document
      .getElementById("contact-name")
      .value.trim();

    const email = document
      .getElementById("contact-email")
      .value.trim();

    const message = document
      .getElementById("contact-message")
      .value.trim();

    // Validasi input
    if (!name || !email || !message) {
      alert("Please complete all fields.");
      return;
    }

    // Nomor WhatsApp tujuan (format internasional tanpa +)
    const phoneNumber = "62895401090920";

    // Membuat format pesan
    const whatsappMessage = `
Hello Kopi Senja!

My name is: ${name}
My email: ${email}

Message:
${message}

Thank you!
    `;

    // Mengubah pesan menjadi URL-friendly
    const encodedMessage = encodeURIComponent(whatsappMessage);

    // Membuat URL WhatsApp
    const whatsappURL =
      `https://wa.me/${phoneNumber}?text=${encodedMessage}`;

    // Membuka WhatsApp di tab baru
    window.open(whatsappURL, "_blank", "noopener,noreferrer");
  });
}


// ===================================
// DYNAMIC COPYRIGHT YEAR
// ===================================

const currentYear = document.getElementById("current-year");

if (currentYear) {
  currentYear.textContent = new Date().getFullYear();
}
