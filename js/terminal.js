// Makes the three buttons on the home page terminal work:
//   close      hides the terminal and shows an "open terminal" button instead
//   minimize   folds it down to its title bar (click the bar to open it again)
//   full screen  enlarges it over the page (press Esc or click outside to exit)
(function () {
  var terminal = document.getElementById('terminal');
  if (!terminal) return;
  var slot = terminal.parentElement;
  var closeBtn = terminal.querySelector('.terminal-close');
  var minBtn = terminal.querySelector('.terminal-min');
  var maxBtn = terminal.querySelector('.terminal-max');
  var bar = terminal.querySelector('.terminal-bar');
  var reopen = slot.querySelector('.terminal-reopen');
  var backdrop = null;

  function setMin(on) {
    terminal.classList.toggle('is-min', on);
    minBtn.setAttribute('aria-expanded', String(!on));
    minBtn.setAttribute('aria-label', on ? 'Restore terminal' : 'Minimize terminal');
  }

  function setMax(on) {
    if (on) {
      setMin(false);
      // keep the page from shifting while the terminal floats above it
      slot.style.minHeight = slot.offsetHeight + 'px';
      backdrop = document.createElement('div');
      backdrop.className = 'terminal-backdrop';
      backdrop.addEventListener('click', function () { setMax(false); });
      document.body.appendChild(backdrop);
      document.body.classList.add('terminal-open-max');
    } else {
      if (backdrop) backdrop.remove();
      backdrop = null;
      slot.style.minHeight = '';
      document.body.classList.remove('terminal-open-max');
    }
    terminal.classList.toggle('is-max', on);
    maxBtn.setAttribute('aria-pressed', String(on));
    maxBtn.setAttribute('aria-label', on ? 'Exit full screen' : 'Full screen terminal');
  }

  closeBtn.addEventListener('click', function () {
    setMax(false);
    terminal.hidden = true;
    reopen.hidden = false;
    reopen.focus();
  });

  reopen.addEventListener('click', function () {
    setMin(false);
    reopen.hidden = true;
    terminal.hidden = false;
    closeBtn.focus();
  });

  minBtn.addEventListener('click', function (e) {
    e.stopPropagation();
    if (terminal.classList.contains('is-max')) setMax(false);
    setMin(!terminal.classList.contains('is-min'));
  });

  // when minimized, clicking anywhere on the title bar opens it again
  bar.addEventListener('click', function (e) {
    if (e.target === bar || e.target.classList.contains('terminal-title')) {
      if (terminal.classList.contains('is-min')) setMin(false);
    }
  });

  maxBtn.addEventListener('click', function () {
    setMax(!terminal.classList.contains('is-max'));
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && terminal.classList.contains('is-max')) {
      setMax(false);
      maxBtn.focus();
    }
  });
})();
