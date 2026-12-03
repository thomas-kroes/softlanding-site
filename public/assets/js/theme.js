// Runs in <head>, before the page paints, so a chosen theme never flashes.
// It also marks the page as having JavaScript, which shows the theme toggle.
(function () {
  document.documentElement.classList.add('js');
  try {
    var t = localStorage.getItem('theme');
    if (t === 'light' || t === 'dark') document.documentElement.setAttribute('data-theme', t);
  } catch (e) {}
})();
