const hamburger = document.getElementById("hamburger");
const navbarMenu = document.getElementById("navbar-menu");

if (hamburger && navbarMenu) {
  // Fungsi tunggal agar status menu, aria-expanded, dan aria-label selalu sinkron
  const setMenuState = (isOpen) => {
    navbarMenu.classList.toggle("active", isOpen);
    hamburger.setAttribute("aria-expanded", String(isOpen));
    hamburger.setAttribute(
      "aria-label",
      isOpen ? "Tutup menu navigasi" : "Buka menu navigasi",
    );
  };

  // 1. Toggle saat tombol hamburger diklik
  hamburger.addEventListener("click", (event) => {
    event.stopPropagation();
    const isCurrentlyOpen = navbarMenu.classList.contains("active");
    setMenuState(!isCurrentlyOpen);
  });

  // 2. Tutup menu saat salah satu link navigasi diklik
  navbarMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setMenuState(false));
  });

  // 3. Tutup menu saat pengguna klik di luar area menu & tombol hamburger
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

  // 4. Tutup menu saat tombol Escape ditekan & kembalikan fokus ke tombol hamburger
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && navbarMenu.classList.contains("active")) {
      setMenuState(false);
      hamburger.focus(); // Mengembalikan fokus keyboard ke tombol agar urutan Tab tidak hilang
    }
  });
}

const desktopMediaQuery = window.matchMedia("(min-width: 769px)");

desktopMediaQuery.addEventListener("change", (event) => {
  if (event.matches) {
    setMenuState(false);
  }
});
