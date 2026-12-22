// Opens walkthrough images (.walk-card links) in a full-screen viewer.
// Without JavaScript, the links still open the image file directly.
(function () {
  var cards = document.querySelectorAll('.walk-card');
  if (!cards.length || typeof HTMLDialogElement !== 'function') return;

  var dialog = document.createElement('dialog');
  dialog.className = 'lightbox';
  dialog.innerHTML =
    '<button class="lightbox-close" type="button" aria-label="Close">&times;</button>' +
    '<img alt="">';
  document.body.appendChild(dialog);

  var img = dialog.querySelector('img');
  var opener = null;

  cards.forEach(function (card) {
    card.addEventListener('click', function (e) {
      // let Cmd/Ctrl/Shift-click open the image in a new tab as usual
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
      e.preventDefault();
      var thumb = card.querySelector('img');
      img.src = card.href;
      img.alt = thumb ? thumb.alt : '';
      opener = card;
      dialog.showModal();
    });
  });

  dialog.querySelector('.lightbox-close').addEventListener('click', function () {
    dialog.close();
  });
  // clicking the dark area around the image closes it
  dialog.addEventListener('click', function (e) {
    if (e.target === dialog) dialog.close();
  });
  dialog.addEventListener('close', function () {
    img.removeAttribute('src');
    if (opener) opener.focus();
  });
})();
