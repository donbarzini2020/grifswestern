// Nav dropdowns: hover opens them on desktop (CSS). On phones, the arrow
// buttons (and the Western Boots button) open and close each list.
(function () {
  const items = document.querySelectorAll('.nav-item');
  items.forEach((item) => {
    const toggles = item.querySelectorAll('.nav-sub-toggle, button.nav-link');
    toggles.forEach((btn) => {
      btn.addEventListener('click', () => {
        const isOpen = item.classList.toggle('open');
        toggles.forEach((t) => t.setAttribute('aria-expanded', isOpen));
      });
    });
  });
})();
