// Fades in elements with class="reveal" as they scroll into view.
// Elements that appear at the same moment fade in one after another.
// Runs once per element. Visitors who ask their device to reduce motion,
// and browsers without JavaScript, see everything right away.
(function () {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (!('IntersectionObserver' in window)) return;

  document.documentElement.classList.add('animate');

  var observer = new IntersectionObserver(function (entries) {
    var shown = 0;
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      entry.target.style.transitionDelay = Math.min(shown, 6) * 0.1 + 's';
      entry.target.classList.add('is-visible');
      shown++;
      observer.unobserve(entry.target);
    });
  }, { rootMargin: '0px 0px -8% 0px' });

  document.querySelectorAll('.reveal').forEach(function (el) {
    observer.observe(el);
  });
})();
