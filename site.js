// Opens and closes the sliding fields (TEXT, UPCOMING, ABOUT / CONTACT)
// and turns a work image to colour when clicked.
document.querySelectorAll('[data-open]').forEach(function (btn) {
  var panel = document.getElementById(btn.getAttribute('data-open'));
  if (!panel) return;
  btn.setAttribute('aria-expanded', 'false');
  btn.addEventListener('click', function () {
    var open = panel.classList.toggle('open');
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
});
document.querySelectorAll('.ph').forEach(function (b) {
  b.addEventListener('click', function () { b.classList.toggle('on'); });
});
