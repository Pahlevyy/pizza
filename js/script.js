/**
 * ==================================================
 * VENDOR LINKS
 * ==================================================
 *
 * Semua link eksternal dikumpulkan di sini.
 * Jika ada perubahan nomor atau akun media sosial,
 * cukup ubah bagian ini.
 */

const vendorLinks = {
  whatsappNumber: '6285238772324',

  defaultWhatsappMessage: 'Halo Azira Pizza, saya ingin bertanya mengenai menu, reservasi, atau delivery.',

  instagram: 'https://www.instagram.com/azira.pizza/',

  address: 'Azira Pizza Delivery Cafe & Restaurant, Jl. Raya Pariwisata, Jl. Mawun, Mekar Sari, Kecamatan Praya Barat, Kabupaten Lombok Tengah, Nusa Tenggara Barat 83572',
};

vendorLinks.googleMaps = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(vendorLinks.address)}`;

document.addEventListener('DOMContentLoaded', function () {
  const siteHeader = document.getElementById('siteHeader');
  const navbarMenu = document.getElementById('mainNavbarMenu');
  const navLinks = document.querySelectorAll('#mainNavbarMenu .nav-link');

  /**
   * Mengubah tampilan navbar ketika halaman discroll.
   */
  function updateNavbar() {
    if (!siteHeader) return;

    siteHeader.classList.toggle('is-scrolled', window.scrollY > 35);
  }

  updateNavbar();

  window.addEventListener('scroll', updateNavbar, {
    passive: true,
  });

  /**
   * Menutup menu mobile setelah salah satu link dipilih.
   */
  navLinks.forEach(function (link) {
    link.addEventListener('click', function () {
      if (!navbarMenu || window.innerWidth >= 992) return;

      const menuInstance = bootstrap.Collapse.getOrCreateInstance(navbarMenu);

      menuInstance.hide();
    });
  });

  /**
   * Memberikan status active pada link yang dipilih.
   */
  navLinks.forEach(function (link) {
    link.addEventListener('click', function () {
      navLinks.forEach(function (item) {
        item.classList.remove('active');
      });

      link.classList.add('active');
    });
  });
  /**
   * Efek parallax ringan pada background hero.
   */
  const heroBackground = document.getElementById('heroBackground');

  function updateHeroParallax() {
    if (!heroBackground) return;

    const scrollPosition = window.scrollY;
    const movement = Math.min(scrollPosition * 0.12, 70);

    heroBackground.style.transform = `translateY(${movement}px) scale(1.08)`;
  }

  updateHeroParallax();

  window.addEventListener('scroll', updateHeroParallax, {
    passive: true,
  });

  /**
   * Animasi elemen ketika masuk viewport.
   */
  const revealItems = document.querySelectorAll('.reveal-item');

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;

          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        });
      },
      {
        threshold: 0.15,
      },
    );

    revealItems.forEach(function (item) {
      revealObserver.observe(item);
    });
  } else {
    revealItems.forEach(function (item) {
      item.classList.add('is-visible');
    });
  }

  const currentYear = document.getElementById('currentYear');

  if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
  }

  /**
   * ==================================================
   * EXTERNAL VENDOR LINKS
   * ==================================================
   */

  const whatsappButtons = document.querySelectorAll('[data-whatsapp]');

  const instagramButtons = document.querySelectorAll('[data-instagram]');

  const googleMapsButtons = document.querySelectorAll('[data-google-maps]');

  /**
   * WhatsApp links
   */
  whatsappButtons.forEach(function (button) {
    const customMessage = button.getAttribute('data-wa-message') || vendorLinks.defaultWhatsappMessage;

    button.href = `https://wa.me/${vendorLinks.whatsappNumber}` + `?text=${encodeURIComponent(customMessage)}`;

    button.target = '_blank';
    button.rel = 'noopener noreferrer';
  });

  /**
   * Instagram links
   */
  instagramButtons.forEach(function (button) {
    button.href = vendorLinks.instagram;
    button.target = '_blank';
    button.rel = 'noopener noreferrer';
  });

  /**
   * Google Maps links
   */
  googleMapsButtons.forEach(function (button) {
    button.href = vendorLinks.googleMaps;
    button.target = '_blank';
    button.rel = 'noopener noreferrer';
  });
});
