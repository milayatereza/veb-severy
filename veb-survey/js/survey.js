/* Собирает ответы анкеты и кладёт их в sessionStorage,
   чтобы страница thanks.html могла их показать. Данные никуда не отправляются. */
(function () {
  var form = document.querySelector('.survey-form');
  if (!form) return;

  /* бегунки: показываем текущее число рядом */
  form.querySelectorAll('input[type="range"]').forEach(function (r) {
    var out = form.querySelector('output[for="' + r.id + '"]');
    if (!out) return;
    r.addEventListener('input', function () { out.textContent = r.value; });
  });
  form.addEventListener('reset', function () {
    form.querySelectorAll('output.range-value').forEach(function (o) {
      var r = form.querySelector('#' + o.getAttribute('for'));
      setTimeout(function () { o.textContent = r.value; }, 0);
    });
  });

  /* текст вопроса без пояснений в <small> и .hint */
  function clean(el) {
    var c = el.cloneNode(true);
    c.querySelectorAll('small, .hint, input, select, textarea, output').forEach(function (n) { n.remove(); });
    return c.textContent.replace(/\s+/g, ' ').trim();
  }

  form.addEventListener('submit', function () {
    var answers = [];
    form.querySelectorAll('.field').forEach(function (f) {
      var titleEl = f.querySelector('.field-title') || f.querySelector('label[for]');
      if (!titleEl) return;
      var values = [];
      f.querySelectorAll('input[type="radio"]:checked, input[type="checkbox"]:checked').forEach(function (i) {
        values.push(i.closest('label').textContent.trim());
      });
      f.querySelectorAll('select').forEach(function (s) {
        if (s.value) values.push(s.options[s.selectedIndex].text);
      });
      f.querySelectorAll('textarea, input[type="email"], input[type="range"]').forEach(function (i) {
        if (i.value.trim()) values.push(i.value.trim());
      });
      if (values.length) answers.push({ q: clean(titleEl), a: values.join(', ') });
    });
    try {
      sessionStorage.setItem('lastSurvey', JSON.stringify({
        title: document.querySelector('h2').textContent.trim(),
        answers: answers
      }));
    } catch (e) { /* хранилище недоступно: просто не покажем ответы */ }
  });
})();
