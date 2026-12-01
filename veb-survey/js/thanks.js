/* Показывает ответы, которые сохранил js/survey.js. Если их нет, блок остаётся скрытым. */
(function () {
  var data;
  try { data = JSON.parse(sessionStorage.getItem('lastSurvey')); } catch (e) { return; }
  if (!data || !data.answers || !data.answers.length) return;

  document.getElementById('result-title').textContent = 'Анкета: ' + data.title;
  var list = document.getElementById('result-list');
  data.answers.forEach(function (item) {
    var dt = document.createElement('dt');
    var dd = document.createElement('dd');
    dt.textContent = item.q;
    dd.textContent = item.a;
    list.appendChild(dt);
    list.appendChild(dd);
  });
  document.getElementById('result').hidden = false;
})();
