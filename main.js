(function () {
  'use strict';
  // Año del pie de página
  var y = document.getElementById('anio');
  if (y) y.textContent = new Date().getFullYear();

  // Comparador antes/después (accesible con teclado: control deslizante nativo)
  document.querySelectorAll('[data-ba]').forEach(function (fig) {
    var input = fig.querySelector('input[type="range"]');
    if (!input) return;
    function set() { fig.style.setProperty('--pos', input.value + '%'); }
    input.addEventListener('input', set);
    set();
  });

  // Resalta en el menú la sección visible
  var links = document.querySelectorAll('.nav-list a');
  var map = {};
  links.forEach(function (a) { map[a.getAttribute('href').slice(1)] = a; });
  if ('IntersectionObserver' in window) {
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting && map[e.target.id]) {
          links.forEach(function (a) { a.removeAttribute('aria-current'); });
          map[e.target.id].setAttribute('aria-current', 'true');
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    Object.keys(map).forEach(function (id) {
      var s = document.getElementById(id);
      if (s) obs.observe(s);
    });
  }
})();
