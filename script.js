// MF Choices — site behavior
// Minimal for now: smooth-scroll fallback for in-page anchors.
// (Modern browsers honor CSS `scroll-behavior: smooth`; this covers the rest.)

document.addEventListener('DOMContentLoaded', function () {
  var links = document.querySelectorAll('a[href^="#"]');

  links.forEach(function (link) {
    link.addEventListener('click', function (e) {
      var id = link.getAttribute('href');
      if (id.length < 2) return; // ignore bare "#"

      var target = document.querySelector(id);
      if (!target) return;

      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
});
