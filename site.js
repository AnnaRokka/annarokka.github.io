// Opens and closes the sliding fields (TEXT, UPCOMING, ABOUT / CONTACT),
// turns a clicked image to colour, and fades in the video when scrolled to.
document.querySelectorAll('[data-open]').forEach(function (btn) {
  var panel = document.getElementById(btn.getAttribute('data-open'));
  if (!panel) return;
  btn.addEventListener('click', function () {
    var open = !panel.classList.contains('open');
    // only one field open at a time
    document.querySelectorAll('.txt.open,.upx.open,.abx.open').forEach(function (p) { p.classList.remove('open'); });
    document.querySelectorAll('[data-open]').forEach(function (b) { b.setAttribute('aria-expanded', 'false'); });
    if (open) panel.classList.add('open');
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    var idx = document.querySelector('.idx');
    if (idx) idx.classList.remove('show');
  });
});
var cells = document.querySelectorAll('.cell');
cells.forEach(function (c) {
  c.addEventListener('click', function () {
    var on = !c.classList.contains('on');
    cells.forEach(function (o) { o.classList.remove('on'); });
    if (on) c.classList.add('on');
  });
});
document.querySelectorAll('.reveal').forEach(function (s) {
  if (!('IntersectionObserver' in window)) { s.classList.add('seen'); return; }
  var io = new IntersectionObserver(function (es) {
    var on = es.some(function (e) { return e.isIntersecting; });
    if (on) s.classList.add('seen');
    document.querySelectorAll('.vcue').forEach(function (c) { c.classList.toggle('away', on); });
  }, { threshold: 0.25 });
  io.observe(s);
});
// On touch screens the index opens and closes with a tap on the left edge
var edge = document.querySelector('.edge'), idx = document.querySelector('.idx'), root = document.documentElement;
function isTouch() { return root.classList.contains('touch'); }
if (window.matchMedia('(hover: none)').matches) root.classList.add('touch');
window.addEventListener('touchstart', function () { root.classList.add('touch'); }, { once: true, passive: true });
// On touch screens the TEXT field opens and closes with a tap on the right edge
var tab = document.querySelector('.tab'), txt = document.querySelector('.txt');
if (tab && txt) {
  tab.addEventListener('click', function () { if (isTouch()) txt.classList.toggle('show'); });
  document.addEventListener('click', function (e) {
    if (txt.classList.contains('show') && !txt.contains(e.target) && !tab.contains(e.target)) txt.classList.remove('show');
  });
}
if (edge && idx) {
  edge.querySelector('a').addEventListener('click', function (e) {
    if (!isTouch()) return;
    e.preventDefault(); idx.classList.toggle('show');
  });
  document.addEventListener('click', function (e) {
    if (idx.classList.contains('show') && !idx.contains(e.target) && !edge.contains(e.target)) idx.classList.remove('show');
  });
}
