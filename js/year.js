// Keeps the footer copyright year current: fills every .copyright-year
// with this year. Without JavaScript the year written in the HTML shows.
(function () {
  var year = String(new Date().getFullYear());
  document.querySelectorAll('.copyright-year').forEach(function (el) {
    el.textContent = year;
  });
})();
