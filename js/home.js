// Home page animations:
// 1. "Hi, I'm Alex" types out letter by letter.
// 2. The terminal on the right then types its commands and prints the output.
// 3. The intro line, links and About me text fade in as they come into view.
// The full text is always in the HTML, so search engines and screen readers
// read it normally. Visitors who ask their device to reduce motion see no
// animation.
(function () {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (!('IntersectionObserver' in window)) return;

  document.documentElement.classList.add('animate');

  function wait(ms) {
    return new Promise(function (resolve) { setTimeout(resolve, ms); });
  }
  // types text into el one character at a time
  function type(el, text, speed) {
    var i = 0;
    return new Promise(function (resolve) {
      (function next() {
        el.textContent = text.slice(0, ++i);
        if (i >= text.length) return resolve();
        setTimeout(next, text[i - 1] === ',' ? speed * 3 : speed);
      })();
    });
  }

  // --- set up the headline ---
  var title = document.getElementById('hero-title');
  var titleText = title.textContent;
  title.style.minHeight = title.offsetHeight + 'px'; // keep the layout still
  title.setAttribute('aria-label', titleText);
  title.textContent = '';
  var typed = document.createElement('span');
  typed.setAttribute('aria-hidden', 'true');
  var caret = document.createElement('span');
  caret.className = 'caret';
  caret.setAttribute('aria-hidden', 'true');
  title.append(typed, caret);

  // --- set up the terminal: hide everything after the first prompt ---
  var terminal = document.querySelector('.terminal');
  var steps = [];
  if (terminal) {
    terminal.querySelectorAll('.terminal-body > *').forEach(function (el) {
      var cmd = el.querySelector('.t-cmd');
      steps.push({ el: el, cmd: cmd, text: cmd ? cmd.textContent : '' });
      if (cmd) cmd.textContent = '';
      el.classList.add('t-wait');
    });
  }

  async function run() {
    await wait(350);
    await type(typed, titleText, 85);
    document.querySelector('.hero').classList.add('typed');
    if (!steps.length) {
      setTimeout(function () { caret.classList.add('caret-done'); }, 2400);
      return;
    }
    await wait(500);
    caret.classList.add('caret-done'); // the cursor "moves" to the terminal
    for (var k = 0; k < steps.length; k++) {
      var step = steps[k];
      step.el.classList.remove('t-wait');
      if (step.cmd) {
        await wait(450);
        await type(step.cmd, step.text, 70);
        await wait(250);
      } else {
        await wait(120);
      }
    }
  }
  run();

  // --- fade in on scroll ---
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { rootMargin: '0px 0px -10% 0px' });
  document.querySelectorAll('.reveal').forEach(function (el) { observer.observe(el); });
})();
