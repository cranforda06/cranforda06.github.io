// Types out any heading with the data-typewriter attribute, letter by letter,
// with a blinking cursor that fades once it's done (same as the home page).
// The full text stays in the HTML for search engines and screen readers.
// Visitors who ask their device to reduce motion see the heading right away.
(function () {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  document.querySelectorAll('[data-typewriter]').forEach(function (el) {
    var text = el.textContent.trim();
    el.style.minHeight = el.offsetHeight + 'px'; // keep the layout still
    el.setAttribute('aria-label', text);
    el.textContent = '';
    var typed = document.createElement('span');
    typed.setAttribute('aria-hidden', 'true');
    var caret = document.createElement('span');
    caret.className = 'caret';
    caret.setAttribute('aria-hidden', 'true');
    el.append(typed, caret);

    var i = 0;
    setTimeout(function next() {
      typed.textContent = text.slice(0, ++i);
      if (i < text.length) {
        setTimeout(next, 85);
      } else {
        setTimeout(function () { caret.classList.add('caret-done'); }, 2000);
      }
    }, 350);
  });
})();
