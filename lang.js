// Shows one language: ?lang=xx, else the browser language, else Turkish.
// Every language is written in the page itself, so the text is readable
// even without JavaScript (Turkish is shown then).
(function () {
  var supported = ['tr', 'en'];
  var q = new URLSearchParams(location.search).get('lang');
  var nav = (navigator.language || 'tr').slice(0, 2).toLowerCase();
  var lang = supported.indexOf(q) >= 0 ? q : supported.indexOf(nav) >= 0 ? nav : 'tr';
  document.querySelectorAll('section[data-l]').forEach(function (s) {
    s.hidden = s.getAttribute('data-l') !== lang;
  });
  document.querySelectorAll('.lang a').forEach(function (a) {
    a.classList.toggle('on', a.getAttribute('data-l') === lang);
  });
  document.documentElement.lang = lang;
  document.querySelectorAll('a[data-keep-lang]').forEach(function (a) {
    a.href = a.getAttribute('href').split('?')[0] + '?lang=' + lang;
  });
})();
