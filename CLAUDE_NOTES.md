# Заметки для будущих Клодов (читай первым!)

## Правила работы с владелицей проекта
- Тариф бесплатный, квоты малы: делай работу ПО ЧАСТЯМ, после каждой части коммить, пушить и обновлять этот файл.
- Делать строго ПО МЕТОДИЧКЕ (PDF в `veb_labs1/*/*.pdf`, задания преподавателя в `*.md` рядом). НЕ усложнять: владелица защищает работу и должна уметь объяснить каждую строку.
- Язык общения и комментариев в коде: русский. Код простой, с короткими комментариями «зачем».
- PDF-методички сканированные (текстового слоя нет, русского OCR нет): читать их надо глазами, растеризуя `pdftoppm -r 150 -png`.
- Токен GitHub в репозиторий и в git-конфиг не записывать.

## Проект
Сайт «Сервис анкетирования», папка `veb-survey/`. Тема: анкеты (кино, музыка, животные, отзыв).
Страницы: `index.html`, `form.html` (регистрация), `questions/` (каталог, 4 анкеты, thanks), `css/` (normalize + style), `js/` (survey.js, thanks.js), `img/survey.jpg`.

## ГОТОВОЕ РЕШЕНИЕ ЛАБЫ 1: папка `lab1_solution/`
Только то, что нужно по заданию: `index.html`, `form.html`, `css/` (normalize + style), `img/survey.jpg`. Без анкет и JS. Валидатор: 0 ошибок.
Иконки на кнопках владелица убрала намеренно (хотя в lab7.pdf есть пункт «кнопкам использовать текст и подходящие иконки»). Кнопку «Войти через Госуслуги» не возвращать.
В lab1_solution нет живого примера `:disabled` (правило в CSS есть, элемента нет).

## ГОТОВОЕ РЕШЕНИЕ ЛАБЫ 2: папка `lab2_solution/` (= lab1_solution + flex/grid)
Критерии: `lab2_flexbox_grid/*.md` (прокомментировать, как задана сетка, свойства контейнера и элемента) и lab5.pdf (display:flex, выравнивание, относительные единицы, разные способы задания цветов, пути). Всё закомментировано в `css/style.css`, блок «Лаба 2».
- flex: меню (`nav ul`), варианты ответа (`.options`), кнопки (`.buttons`), карточка (`.survey-card`, column)
- grid: каталог анкет `.survey-grid` (2 колонки, `grid-column: 1 / -1` у широкой карточки)
- цвета: имя (white), HEX, RGB, RGBA (тень), HSL, HSLA; единицы: rem, em, %, vh
- пути: относительные (`css/`, `img/`) и абсолютный URL (Google Fonts, GitVerse). Валидатор: 0 ошибок.

## ГОТОВОЕ РЕШЕНИЕ ЛАБЫ 3: папка `lab3_solution/` (= lab2_solution + lab9.pdf)
- `css/style.css`, блок «Лаба 3» (в конце): header с background-image (градиент) + background-color; transition на a, .btn, .btn-secondary, .survey-card (hover); box-shadow/text-shadow на форме (fieldset, legend, .input); loader-карточка на index.html (`.loader-card`, 3 с крутится, потом плавно исчезает и показывается текст — чистый CSS).
- `demo.html`: линейный/радиальный/конический градиенты, 2 примера 2D, 2 примера 3D, 2 примера transition. Ссылка «Демо CSS» в меню всех страниц.
- `animation/`: сюжет fish из `veb_labs1/lab3_animation/ответы`, доработан: новые объекты (медуза, краб), лодка плывёт туда-обратно и разворачивается, пузырьки внутри лодки, рыбки 2 и 4 плывут в обратную сторону, краб замирает по :hover. Места правок помечены «НОВОЕ».
- Валидатор: 0 ошибок (html и css).
- Скриншоты для проверки делал через playwright (python), файлы открывал по file://.

## ГОТОВОЕ РЕШЕНИЕ JS-ЛАБЫ: папка `JavaScript_Lab_1/` (по `veb_labs1/lab7_js1/js1.pdf`)
`index.html` + `script.js` (задания 3.1-6.4, каждое в `{ }`, чтобы имена переменных не конфликтовали) + `otvety.md` (16 контрольных вопросов и пояснения). Результат смотреть в консоли (F12) или `node script.js`.
В 5.1 и 5.2 использованы простые функции (`checkAccess`, `examResult`), чтобы проверить несколько значений без дублирования кода.
НЕ сделан отчёт (титульный лист, скриншоты консоли): нужны ФИО и группа владелицы.
ВАЖНО: `veb-survey/js/*.js` (sessionStorage) не относится к лабам; решения lab1/lab2/lab3_solution без JS.

## Лаба 1 (veb_labs1/lab1_page_layout): статус по пунктам
- [x] Лаба 3, основы CSS: шрифт Nunito (Google Fonts, кириллица), font-size/weight, line-height, text-align, color, background-color, text-decoration, border/border-radius, normalize.css + style.css
- [x] Лаба 4, позиционирование: `box-sizing: border-box`, max-width/min-height, relative + absolute (значок `.badge` в карточке), fixed (footer), z-index
- [x] Лаба 6, изображения: `figure/figcaption`, `img` с width/height, `object-fit: cover`, jpg
- [x] Лаба 7, ссылки и формы: mailto/tel, `form.html` (имя, дата рождения, пол, пароль, email, телефон, время связи), две `fieldset`, placeholder, required, label, кнопки только с текстом (иконки и кнопку «Госуслуги» владелица попросила убрать)
- [x] Лаба 8, псевдоклассы/элементы: `::selection`, hover/active/focus, `:checked` (вычёркивание), `:required`, `:disabled/:enabled`, nth-child odd/even, `first-of-type/last-of-type`, `::first-letter`, `::first-line`, `::marker`, `::before`, `::after`, `::placeholder`, `:root`, `:link/:visited`
- [x] Валидатор: 0 ошибок html и css (проверено W3C vnu, 1 декабря 2026)
- [x] Код загружен на GitHub

## Что дальше
Все лабы из `veb_labs1` выполнены (1, 2, 3, JS). Осталось по желанию: отчёт для JS-лабы (нужны ФИО/группа и скриншоты консоли), выгрузка на хостинг/GitLab mospolytech_web (делает владелица).

## Проверка валидатором
```
npm i vnu-jar --prefix /tmp/vnu
java -jar /tmp/vnu/node_modules/vnu-jar/build/dist/vnu.jar --also-check-css --skip-non-html --stdout *.html questions/*.html css/style.css
```
Пустой вывод = ошибок нет.
