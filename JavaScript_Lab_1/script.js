// Лабораторная работа № 1. Основы JavaScript
// Каждое задание в своих фигурных скобках { }, поэтому имена переменных
// в разных заданиях могут повторяться и не конфликтуют.

// Проверка работы скрипта
console.log("Hello, JavaScript!");


// ===================== 3. Переменные и типы данных =====================

// ---------- Задание 3.1. Создание переменных ----------
{
  console.log("--- Задание 3.1 ---");

  // 1. Объявляем переменные: const — то, что не меняется, let — то, что меняется
  const studentName = "Анна";   // имя не меняется -> const
  let studentAge = 19;          // возраст будем менять -> let
  let course = 2;               // курс будем менять -> let
  let averageGrade = 4.5;       // средний балл может меняться -> let
  let isStudent = true;         // статус обучения может измениться -> let

  // 2. Выводим значения всех переменных
  console.log(studentName, studentAge, course, averageGrade, isStudent);

  // 3. Меняем возраст и выводим снова
  studentAge = 20;
  console.log("Новый возраст:", studentAge);

  // 4. Меняем номер курса
  course = 3;
  console.log("Новый курс:", course);

  // 5. Пояснение: const — для значений, которые не должны меняться (studentName);
  //    let — для значений, которые меняются (возраст, курс, балл, статус).
  //    Если написать studentName = "Ира"; — будет ошибка, т.к. это const.

  // ---------- Задание 3.2. Определение типов данных ----------
  console.log("--- Задание 3.2 ---");
  console.log(typeof studentName);    // string
  console.log(typeof studentAge);     // number
  console.log(typeof course);         // number
  console.log(typeof averageGrade);   // number
  console.log(typeof isStudent);      // boolean
}


// ===================== 4. Операторы JavaScript =====================

// ---------- Задание 4.1. Арифметические операторы ----------
{
  console.log("--- Задание 4.1 ---");
  let a = 15;
  let b = 4;

  console.log("Сумма:", a + b);                // 19
  console.log("Разность:", a - b);             // 11
  console.log("Произведение:", a * b);         // 60
  console.log("Деление:", a / b);              // 3.75
  console.log("Остаток от деления:", a % b);   // 3
  console.log("Квадрат:", a ** 2);             // 225
}

// ---------- Задание 4.2. Операторы присваивания ----------
{
  console.log("--- Задание 4.2 ---");
  let number = 10;

  number += 5;                       // 1. +=  -> 15
  console.log("+= 5:", number);

  number -= 3;                       // 2. -=  -> 12
  console.log("-= 3:", number);

  number *= 2;                       // 3. *=  -> 24
  console.log("*= 2:", number);

  number /= 4;                       // 4. /=  -> 6
  console.log("/= 4:", number);

  number++;                          // 5. ++  -> 7
  console.log("++:", number);

  number--;                          // 6. --  -> 6
  console.log("--:", number);
}

// ---------- Задание 4.3. Операторы сравнения ----------
{
  console.log("--- Задание 4.3 ---");
  let firstNumber = 20;
  let secondNumber = 15;
  let thirdNumber = "20";

  console.log("1. Первое > второго:", firstNumber > secondNumber);        // true
  console.log("2. Первое < второго:", firstNumber < secondNumber);        // false
  console.log("3. Первое == второму:", firstNumber == secondNumber);      // false
  console.log("4. Первое == третьему:", firstNumber == thirdNumber);      // true
  console.log("5. Первое === третьему:", firstNumber === thirdNumber);    // false
  console.log("6. Первое !== третьему:", firstNumber !== thirdNumber);    // true

  // Пояснение: == сравнивает ТОЛЬКО значения и сам приводит типы:
  // строка "20" превращается в число 20, поэтому 20 == "20" -> true.
  // === сравнивает ещё и типы: число и строка — разные типы, поэтому false.
}

// ---------- Задание 4.4. Логические операторы ----------
{
  console.log("--- Задание 4.4 ---");
  let age = 20;
  let hasStudentCard = true;
  let isWeekend = false;
  let isHoliday = true;
  let isActive = true;

  console.log("1. Возраст >= 18 И есть студенческий:", age >= 18 && hasStudentCard);  // true
  console.log("2. Выходной ИЛИ праздник:", isWeekend || isHoliday);                    // true
  console.log("3. НЕ активный пользователь:", !isActive);                              // false
}


// ===================== 5. Условные конструкции =====================

// ---------- Задание 5.1. Проверка возраста ----------
// Чтобы проверить три значения, оформляю проверку в функцию и вызываю её 3 раза
{
  console.log("--- Задание 5.1 ---");

  function checkAccess(userAge) {
    if (userAge >= 18) {
      console.log(userAge + ": Доступ разрешён");
    } else {
      console.log(userAge + ": Доступ запрещён");
    }
  }

  checkAccess(17);   // Доступ запрещён
  checkAccess(18);   // Доступ разрешён
  checkAccess(19);   // Доступ разрешён

  // Граничное значение 18 важно проверить, потому что именно на нём легко
  // ошибиться: если написать > 18 вместо >= 18, то 18-летним доступ запретят.
}

// ---------- Задание 5.2. Определение результата экзамена ----------
{
  console.log("--- Задание 5.2 ---");

  function examResult(score) {
    // сначала проверяем, что баллы корректны: целое число от 0 до 100
    if (!Number.isInteger(score) || score < 0 || score > 100) {
      console.log(score + ": Некорректное значение баллов");
    } else if (score >= 90) {
      console.log(score + ": Отлично");
    } else if (score >= 75) {
      console.log(score + ": Хорошо");
    } else if (score >= 60) {
      console.log(score + ": Удовлетворительно");
    } else {
      console.log(score + ": Экзамен не сдан");
    }
  }

  // Проверка на значениях из задания
  examResult(95);
  examResult(82);
  examResult(67);
  examResult(45);
  examResult(-10);
  examResult(110);
  examResult(89.5);
}


// ===================== 6. Циклы =====================

// ---------- Задание 6.1. Цикл for ----------
{
  console.log("--- Задание 6.1 ---");
  for (let i = 1; i <= 20; i++) {
    console.log(i);
  }
}

// ---------- Задание 6.2. Вычисление суммы чисел ----------
{
  console.log("--- Задание 6.2 ---");
  let sum = 0;                       // 1. переменная для суммы
  for (let i = 1; i <= 100; i++) {   // 2. цикл от 1 до 100
    sum += i;                        // 3. добавляем текущее число к сумме
  }
  console.log("Сумма от 1 до 100:", sum);   // 4. результат: 5050
}

// ---------- Задание 6.3. Цикл while ----------
{
  console.log("--- Задание 6.3 ---");
  let counter = 1;
  let total = 0;
  while (counter <= 10) {
    console.log(counter);
    total += counter;
    counter++;          // без изменения счётчика цикл был бы бесконечным
  }
  console.log("Сумма чисел от 1 до 10:", total);   // 55
}

// ---------- Задание 6.4. break и continue ----------
{
  console.log("--- Задание 6.4, часть А (break) ---");
  for (let i = 1; i <= 10; i++) {
    if (i === 6) {
      break;            // на числе 6 выходим из цикла совсем
    }
    console.log(i);     // выведет 1, 2, 3, 4, 5
  }

  console.log("--- Задание 6.4, часть Б (continue) ---");
  for (let i = 1; i <= 10; i++) {
    if (i === 5) {
      continue;         // число 5 пропускаем и идём к следующему
    }
    console.log(i);     // выведет 1-4 и 6-10
  }
}
