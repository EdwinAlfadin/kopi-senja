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
