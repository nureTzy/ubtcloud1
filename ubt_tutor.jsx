import { useState, useRef, useEffect } from "react";

const COLORS = {
  bg: "#0a0e1a",
  card: "#111827",
  cardBorder: "#1f2937",
  accent1: "#3b82f6",
  accent2: "#10b981",
  accent3: "#f59e0b",
  danger: "#ef4444",
  text: "#f1f5f9",
  muted: "#94a3b8",
  surface: "#1e293b",
};

const TOPICS = {
  programming: [
    { id: "algorithms", title: "Алгоритм түрлері", icon: "🔀", level: "Негіз" },
    { id: "blockscheme", title: "Блок-схемалар", icon: "📊", level: "Негіз" },
    { id: "datatypes", title: "Мәліметтер типтері", icon: "🔢", level: "Орта" },
    { id: "oop", title: "ОББ принциптері", icon: "🧩", level: "Орта" },
    { id: "loops", title: "Циклдер", icon: "🔄", level: "Орта" },
    { id: "functions", title: "Функциялар", icon: "⚡", level: "Орта" },
    { id: "operators", title: "Операторлар", icon: "➕", level: "Негіз" },
    { id: "csharp", title: "C# негіздері", icon: "💻", level: "Жоғары" },
  ],
  math: [
    { id: "trig", title: "Тригонометриялық теңдеулер", icon: "📐", level: "Орта" },
    { id: "integral", title: "Интегралдар", icon: "∫", level: "Жоғары" },
    { id: "derivative", title: "Туындылар", icon: "Δ", level: "Орта" },
    { id: "functions_math", title: "Функциялар және графиктер", icon: "📈", level: "Орта" },
    { id: "logarithm", title: "Логарифм және дәрежелер", icon: "🔢", level: "Орта" },
    { id: "geometry", title: "Стереометрия", icon: "🔷", level: "Жоғары" },
    { id: "irrational", title: "Иррационал өрнектер", icon: "√", level: "Негіз" },
  ],
};

const TOPIC_CONTENT = {
  algorithms: {
    theory: `## Алгоритм түрлері — 3 негізгі тип

**1. Сызықтық алгоритм (линейный)**
- Командалар бірінен соң бірі кезекпен орындалады
- Тармақталу немесе қайталау жоқ
- Операторлары: меншіктеу (a=5), енгізу (input), шығару (print)
- Мысал: a = 5; b = 3; c = a + b; print(c)

**2. Тармақталу алгоритмі (ветвление)**
- Шартқа байланысты екі жолдың бірі таңдалады
- Операторы: if...else
- Блок-схемада: РОМБ (◇) белгісімен көрсетіледі
- Мысал: if (x > 0) { print("оң") } else { print("теріс") }

**3. Циклдік алгоритм (цикл)**
- Бір іс-әрекет бірнеше рет қайталанады
- Операторлары: for, while, do...while, foreach
- Блок-схемада: РОМБ + кері оқ
- Мысал: for (i=0; i<10; i++) { print(i) }

### 🎯 ҰБТ лайфхак:
- Ромб (◇) = шарт = тармақталу немесе цикл
- Тіктөртбұрыш = іс-әрекет = сызықтық
- Сопақша = басы/соңы`,
    questions: [
      {
        q: "Қандай алгоритм типінде if...else операторы қолданылады?",
        options: ["Сызықтық", "Тармақталу", "Циклдік", "Рекурсивтік"],
        answer: 1,
        explanation: "if...else — шартқа байланысты екі жолдың бірін таңдайды, яғни тармақталу алгоритмі.",
      },
      {
        q: "Блок-схемада РОМБ (◇) пішіні нені білдіреді?",
        options: ["Іс-әрекет блогы", "Шарт тексеру", "Бастапқы мән", "Программаның соңы"],
        answer: 1,
        explanation: "Ромб — шартты тексеру блогы. 'Иә' немесе 'Жоқ' деп екі жол шығады.",
      },
      {
        q: "Сызықтық алгоритмде қандай операторлар кездеседі?",
        options: ["if, else, switch", "for, while, do-while", "Меншіктеу, енгізу, шығару", "try, catch, finally"],
        answer: 2,
        explanation: "Сызықтық алгоритм тек ретімен орындалатын командалардан тұрады: меншіктеу (a=5), енгізу (input), шығару (print).",
      },
    ],
  },
  blockscheme: {
    theory: `## Блок-схема фигуралары

| Фигура | Атауы | Мағынасы |
|--------|-------|----------|
| Сопақша (овал) | Терминатор | Басталу / Аяқталу |
| Тіктөртбұрыш | Процесс | Есептеу, меншіктеу |
| Параллелограмм | Енгізу/Шығару | input / output |
| Ромб | Шарт | if / while шарты |
| Тіктөртбұрыш (екі сызық) | Функция | Функция шақыру |

### Алгоритмді бейнелеу тәсілдері:
1. **Графикалық** — блок-схемалар (ең көрнекі)
2. **Сөздік** — табиғи тілде жазу
3. **Псевдокод** — бағдарламалауға жақын тіл
4. **Программалау тілі** — нақты код (Python, C# т.б.)

### 🎯 ҰБТ лайфхак:
- "Алгоритмді бейнелеу тәсілі?" → блок-схемалар (графикалық)
- foreach цикл блок-схемасы: ромб + оң жақта кері оқ`,
    questions: [
      {
        q: "Параллелограмм пішіні блок-схемада нені білдіреді?",
        options: ["Есептеу амалы", "Енгізу немесе шығару", "Шарт тексеру", "Программа соңы"],
        answer: 1,
        explanation: "Параллелограмм = I/O (Input/Output) — деректерді енгізу немесе нәтижені шығару блогы.",
      },
      {
        q: "Алгоритмді графикалық бейнелеу тәсілі қалай аталады?",
        options: ["Псевдокод", "Блок-схема", "Натуралды тіл", "Код"],
        answer: 1,
        explanation: "Блок-схема — алгоритмдерді геометриялық фигуралар арқылы графикалық бейнелеу тәсілі.",
      },
    ],
  },
  datatypes: {
    theory: `## C# мәліметтер типтері

### Бүтін сандар (Integer types):
| Тип | Биттер | Мін | Макс |
|-----|--------|-----|------|
| **sbyte** | 8 | -128 | 127 |
| byte | 8 | 0 | 255 |
| short | 16 | -32,768 | 32,767 |
| int | 32 | -2,147M | 2,147M |
| long | 64 | өте үлкен | өте үлкен |

### Нақты сандар:
- **float** — 7 цифрлық дәлдік
- **double** — 15-16 цифрлық дәлдік
- **decimal** — қаржылық есептер үшін

### Басқалар:
- **bool** — true / false
- **char** — бір таңба
- **string** — мәтін

### 🎯 Жаттап алу:
- sbyte = **s**igned byte = **таңбалы** байт = -128...127
- byte = **таңбасыз** байт = 0...255
- "-128-ден 127-ге дейін" → **sbyte**`,
    questions: [
      {
        q: "-128-ден 127-ге дейінгі мәндер ауқымы қай типке жатады?",
        options: ["byte", "short", "int", "sbyte"],
        answer: 3,
        explanation: "sbyte (signed byte) — 8 биттік таңбалы бүтін сан. Ауқымы: -128-ден 127-ге дейін.",
      },
      {
        q: "C# тілінде 'true' немесе 'false' мәнін сақтайтын тип қайсы?",
        options: ["int", "char", "bool", "string"],
        answer: 2,
        explanation: "bool типі тек екі мән қабылдайды: true (шын) және false (жалған).",
      },
      {
        q: "int типіндегі мәнді long типіне автоматты түрлендіру қалай аталады?",
        options: ["Айқын түрлендіру", "Айқын емес түрлендіру", "Мәжбүрлі каст", "Конверсия"],
        answer: 1,
        explanation: "Кіші типтен үлкен типке (int→long) автоматты ауысу — айқын емес (implicit) түрлендіру. Деректер жоғалмайды.",
      },
    ],
  },
  oop: {
    theory: `## ОББ (Объектіге бағытталған бағдарламалау) — 4 принцип

### 1. Инкапсуляция (Encapsulation)
- Мәліметтерді ішкі жасыру
- private, protected, public модификаторлары
- Деректерді сыртқы кедергіден қорғайды

### 2. Мұрагерлік (Inheritance)
- Класс басқа кластан қасиет алады
- Код қайталануын азайтады
- C#: class Dog : Animal {}

### 3. Полиморфизм (Polymorphism)
- Бір әдіс әртүрлі объектілерде әртүрлі орындалады
- virtual/override арқылы жасалады
- Мысал: Shape[] shapes = {new Circle(), new Square()};
  foreach(var s in shapes) s.Draw(); // әрқайсысы өзінше салады

### 4. Абстракция (Abstraction)
- Маңызды бөліктерді ғана көрсету
- abstract class, interface арқылы

### 🎯 Маңызды терминдер:
- **Конструктор** — объект жасалғанда автоматты шақырылатын әдіс
- **this** — ағымдағы объектіге сілтеме
- **new** — жаңа объект жасайды
- **Делегат** — әдістерге сілтеме жасайтын тип`,
    questions: [
      {
        q: "Shape[] жиымына Circle және Hexagon объектілерін салып, foreach арқылы Draw() шақыру қандай принцип?",
        options: ["Инкапсуляция", "Полиморфизм", "Мұрагерлік", "Абстракция"],
        answer: 1,
        explanation: "Бір интерфейс (Draw()) арқылы әртүрлі объектілер өз іс-әрекетін орындайды — бұл полиморфизм.",
      },
      {
        q: "Объект жасалғанда автоматты шақырылатын арнайы әдіс қалай аталады?",
        options: ["Деструктор", "Делегат", "Конструктор", "Интерфейс"],
        answer: 2,
        explanation: "Конструктор — сыныптың жаңа нысанын (объектісін) жасау кезінде автоматты орындалатын арнайы әдіс.",
      },
      {
        q: "'this' кілттік сөзі не үшін қолданылады?",
        options: ["Жаңа объект жасауға", "Ағымдағы объектіге сілтеме жасауға", "Кластан мұрагерлік алуға", "Қателерді өңдеуге"],
        answer: 1,
        explanation: "'this' — ағымдағы классың экземплярына (объектісіне) сілтеме. Класс ішінде өз өрістеріне хабарласуға қолданылады.",
      },
    ],
  },
  loops: {
    theory: `## Циклдер (Loops) — C#

### 1. for цикл
\`\`\`csharp
for (int i = 0; i < 10; i++) {
    Console.WriteLine(i);
}
\`\`\`
- Орындалу саны белгілі болса қолданылады

### 2. foreach цикл
\`\`\`csharp
foreach (var item in collection) {
    Console.WriteLine(item);
}
\`\`\`
- Коллекция/массив элементтерін кезекпен өтеді
- Ең ыңғайлы итерация тәсілі

### 3. while цикл
\`\`\`csharp
while (шарт) {
    // ...
}
\`\`\`
- Шарт алдымен тексерілмеді — орындалмауы мүмкін

### 4. do...while цикл
\`\`\`csharp
do {
    // ...
} while (шарт);
\`\`\`
- Шарт соңында тексерілді — кем дегенде 1 рет орындалады

### Маңызды операторлар:
- **break** — циклді тоқтатады
- **continue** — кезекті итерацияны өткізіп жібереді

### 🎯 ҰБТ лайфхак:
- "Коллекциядан итерация" → **foreach**
- "Кем дегенде 1 рет" → **do...while**
- "switch" — цикл ЕМЕС, таңдау операторы`,
    questions: [
      {
        q: "Массивтің барлық элементтерін кезекпен қарауға арналған цикл қайсы?",
        options: ["while", "do...while", "for", "foreach"],
        answer: 3,
        explanation: "foreach — коллекция/массивтің барлық элементтерін бірінен соң бірі автоматты өтетін цикл.",
      },
      {
        q: "Қай цикл кем дегенде бір рет орындалуға кепілдік береді?",
        options: ["for", "while", "do...while", "foreach"],
        answer: 2,
        explanation: "do...while циклінде шарт СОҢЫНДА тексеріледі. Сондықтан тело кем дегенде бір рет орындалады.",
      },
      {
        q: "break операторы не істейді?",
        options: ["Кезекті итерацияны өткізеді", "Циклді толығымен тоқтатады", "Жаңа цикл бастайды", "Шартты тексереді"],
        answer: 1,
        explanation: "break — циклді (немесе switch-ті) дереу тоқтатады және одан шығады.",
      },
    ],
  },
  functions: {
    theory: `## Функциялар (Functions) — C#

### Функция жариялау синтаксисі:
\`\`\`
қайтарылатын_тип АТ(параметр1, параметр2)
{
    // денесі
    return мән;
}
\`\`\`

### Мысал:
\`\`\`csharp
float Salary(int tabNom, int mes) {
    return tabNom * mes * 1.5f;
}
\`\`\`

### Функция түрлері:
- **void** — мән қайтармайды
- **int, float, string** т.б. — мән қайтарады

### 🎯 ҰБТ лайфхак:
- Дұрыс жариялау: \`float salary(int a, int b)\` ✅
- Қате — типсіз: \`salary(int a)\` ❌
- "for (i=0, i++, do 12)" — функция емес, цикл!
- "using System; class Hello" — функция емес, класс!`,
    questions: [
      {
        q: "Қай нұсқа функцияны дұрыс жариялайды?",
        options: [
          "salary(int TabNom)",
          "float salary(int TabNom, int Mes)",
          "for(i=0; i<12; i++)",
          "using System; class Hello"
        ],
        answer: 1,
        explanation: "Дұрыс: қайтарылатын_тип + аты + (параметрлер). float salary(int TabNom, int Mes) — толық дұрыс жариялау.",
      },
    ],
  },
  operators: {
    theory: `## Операторлар — C#

### Инкремент және Декремент:
- **x++** немесе **++x** — x мәнін 1-ге **арттырады**
- **x--** немесе **--x** — x мәнін 1-ге **кемітеді**

### Префикстік vs Постфикстік:
\`\`\`csharp
int x = 5;
int a = x++;  // a = 5, x = 6 (алдымен береді, сонан арттырады)
int b = ++x;  // b = 7, x = 7 (алдымен арттырады, сонан береді)
\`\`\`

### Меншіктеу операторлары:
- = меншіктеу
- += қосып меншіктеу (x += 3 → x = x + 3)
- -= алып меншіктеу
- *= көбейтіп меншіктеу

### Салыстыру:
- == тең, != тең емес
- > үлкен, < кіші, >=, <=

### 🎯 ҰБТ лайфхак:
- C#-та ** (дәрежелеу) операторы ЖОҚ → Math.Pow(x,2) қолданылады
- ++ арттырады, -- кемітеді (кері ЕМЕС)`,
    questions: [
      {
        q: "C# тілінде инкремент және декремент операторлары қайсылар?",
        options: ["+x және -x", "x** және x//", "x++ және x--", "x-- арттырады, x++ кемітеді"],
        answer: 2,
        explanation: "x++ (немесе ++x) — 1-ге арттырады; x-- (немесе --x) — 1-ге кемітеді.",
      },
      {
        q: "int x = 5; деп берілсе, x++ нәтижесінде x қанша болады?",
        options: ["4", "5", "6", "7"],
        answer: 2,
        explanation: "x++ постфикс: алдымен мәнді пайдаланады, сонан 1-ге арттырады. Нәтижесінде x = 6.",
      },
    ],
  },
  csharp: {
    theory: `## C# негіздері — ҰБТ-ға арналған

### Тұрақтылар (Constants):
\`\`\`csharp
const double pi = 3.14;
const double g = 9.8;
Console.WriteLine("пи саны тең\\t" + pi);
// Нәтиже: пи саны тең    3.14
\`\`\`
- \\t — TAB (табуляция)
- \\n — жаңа жол

### Тарихи бағдарламалау тілдері:
- **COBOL** — экономика/бизнес, математика аз дамыған
- **FORTRAN** — ғылыми-инженерлік есептер
- **BASIC** — жаңадан бастаушылар үшін
- **Pascal** — оқыту тілі

### Указатель (Pointer) — C#:
\`\`\`csharp
unsafe {
    int n = 10;
    int* p;        // указатель жариялау
    p = &n;        // n-нің адресін алу
    *p = 200;      // мәнді өзгерту
}
\`\`\`

### 🎯 ҰБТ лайфхак:
- COBOL = бизнес/экономика
- "бағдарлама" = символдардың операциялар жиыны`,
    questions: [
      {
        q: "COBOL бағдарламалау тілі негізінен қандай есептер үшін жасалған?",
        options: [
          "Файлдармен жұмыс",
          "Объектілі-бағытталған тапсырмалар",
          "Математикалық құралдары аз дамыған экономикалық есептер",
          "Графикалық тапсырмалар"
        ],
        answer: 2,
        explanation: "COBOL (Common Business-Oriented Language) — 60-жылдары бизнес/қаржы есептері үшін жасалды. Математикалық мүмкіндіктері шектеулі.",
      },
      {
        q: "C# кодында \\t символы нені білдіреді?",
        options: ["Жаңа жол", "Бос орын", "Табуляция (TAB)", "Тырнақша"],
        answer: 2,
        explanation: "\\t — табуляция (TAB белгісі). \\n — жаңа жол (newline).",
      },
    ],
  },
  trig: {
    theory: `## Тригонометриялық теңдеулер

### sin(x) = a теңдеуінің жалпы шешімі:
$$x = (-1)^n · arcsin(a) + πn,  n ∈ Z$$

### cos(x) = a теңдеуінің жалпы шешімі:
$$x = ± arccos(a) + 2πn,  n ∈ Z$$

### tan(x) = a теңдеуінің жалпы шешімі:
$$x = arctan(a) + πn,  n ∈ Z$$

### Жиі қолданылатын мәндер (кесте):
| Бұрыш | sin | cos | tan |
|-------|-----|-----|-----|
| 0° | 0 | 1 | 0 |
| 30° (π/6) | 1/2 | √3/2 | 1/√3 |
| 45° (π/4) | √2/2 | √2/2 | 1 |
| 60° (π/3) | √3/2 | 1/2 | √3 |
| 90° (π/2) | 1 | 0 | — |

### 🎯 Жаттап алу (sin):
"Нөл бір жарты жарты үш" → 0, 1/2, √2/2, √3/2, 1

### arccos теңдеуі: arccos(f(x)) = β
→ f(x) = cos(β) деп жазып, одан шешесің`,
    questions: [
      {
        q: "sin(x) = √3/2 теңдеуінің жалпы шешімі қайсы?",
        options: [
          "x = π/3 + 2πn",
          "x = ±π/3 + 2πn",
          "x = (-1)^n · π/3 + πn",
          "x = π/6 + πn"
        ],
        answer: 2,
        explanation: "sin(x) = a → x = (-1)^n · arcsin(a) + πn. arcsin(√3/2) = π/3. Сонымен x = (-1)^n · π/3 + πn.",
      },
      {
        q: "cos(60°) = ?",
        options: ["√3/2", "√2/2", "1/2", "1"],
        answer: 2,
        explanation: "cos(60°) = cos(π/3) = 1/2. Бұл ең жиі кездесетін мән, жаттап алу керек.",
      },
    ],
  },
  integral: {
    theory: `## Интегралдар — Негізгі формулалар

### Дәрежелік функция:
$$∫ xⁿ dx = xⁿ⁺¹/(n+1) + C,  n ≠ -1$$

### Жиі кездесетін формулалар:
$$∫ dx = x + C$$
$$∫ a·f(x) dx = a · ∫ f(x) dx$$
$$∫ (u ± v) dx = ∫ u dx ± ∫ v dx$$

### Мысал: ∫5√(x³) dx = ?
1. √(x³) = x^(3/2) — дәрежеге айналдыр
2. ∫5·x^(3/2) dx
3. = 5 · x^(3/2+1)/(3/2+1) + C
4. = 5 · x^(5/2)/(5/2) + C
5. = 5 · (2/5) · x^(5/2) + C
6. = **2x^(5/2) + C = 2x²√x + C**

### 🎯 ҰБТ лайфхак:
- √xⁿ → дәрежеге айналдыр: √x = x^(1/2), ∛x = x^(1/3)
- Соңғы жауапты x²√x немесе x^(5/2) түрінде жаз
- C — интегралдаудың еркін тұрақтысы (ҰМЫТПА!)`,
    questions: [
      {
        q: "∫5√(x³) dx = ?",
        options: [
          "2x²√x + C",
          "5x²/2 + C",
          "10x√x + C",
          "5/2·x^(5/2) + C"
        ],
        answer: 0,
        explanation: "√x³ = x^(3/2). ∫5x^(3/2)dx = 5·x^(5/2)/(5/2)+C = 2x^(5/2)+C = 2x²√x + C",
      },
      {
        q: "∫x⁴ dx = ?",
        options: ["4x³ + C", "x⁵/5 + C", "x³/3 + C", "5x⁴ + C"],
        answer: 1,
        explanation: "∫xⁿ dx = xⁿ⁺¹/(n+1) + C. n=4 болса: x⁵/5 + C",
      },
    ],
  },
  derivative: {
    theory: `## Туындылар — Формулалар

### Негізгі формулалар:
- (C)' = 0 (тұрақтының туындысы нөл)
- (xⁿ)' = n·xⁿ⁻¹
- (sin x)' = cos x
- (cos x)' = -sin x
- (eˣ)' = eˣ
- (ln x)' = 1/x

### Бөліндінің туындысы (Quotient Rule):
$$(u/v)' = (u'v - uv') / v²$$

### Мысал: f(x) = (x-3)/(x+2)
- u = x-3 → u' = 1
- v = x+2 → v' = 1
- f'(x) = (1·(x+2) - (x-3)·1) / (x+2)²
- = (x+2-x+3) / (x+2)²
- = **5 / (x+2)²**

### Туындының қосындысы мен айырмасы:
$$(u ± v)' = u' ± v'$$
$$(u·v)' = u'v + uv'$$

### 🎯 ҰБТ лайфхак:
- Бөліндінің туындысы: алымдан баста, "алым'·бөлім - алым·бөлім'" / бөлім²
- (x-a)' = 1 әрқашан`,
    questions: [
      {
        q: "f(x) = (x-3)/(x+2) функциясының туындысы?",
        options: [
          "5/(x+2)²",
          "1/(x+2)²",
          "(2x-1)/(x+2)²",
          "-5/(x+2)²"
        ],
        answer: 0,
        explanation: "Бөліндінің туындысы: u=x-3, u'=1; v=x+2, v'=1. f'=(1·(x+2)-(x-3)·1)/(x+2)²=(x+2-x+3)/(x+2)²=5/(x+2)²",
      },
      {
        q: "(x⁵)' = ?",
        options: ["x⁴", "5x⁴", "5x⁶/6", "4x³"],
        answer: 1,
        explanation: "(xⁿ)' = n·xⁿ⁻¹. n=5 болса: 5·x⁴ = 5x⁴",
      },
    ],
  },
  functions_math: {
    theory: `## Функциялар және олардың анықталу облысы

### Анықталу облысын табу ережелері:
1. **Бөлімде 0 болмасын**: x+2≠0 → x≠-2
2. **Түбір астындағы өрнек ≥ 0**: x-1≥0 → x≥1
3. **Логарифм аргументі > 0**: x>0
4. **Дәрежелік функция**: барлық нақты сандар (-∞;+∞)

### Функция түрлері:
| Функция | Анықталу облысы | Мәндер облысы |
|---------|-----------------|---------------|
| y = a^x | (-∞;+∞) | (0;+∞) |
| y = log_a(x) | (0;+∞) | (-∞;+∞) |
| y = √x | [0;+∞) | [0;+∞) |
| y = 1/x | x≠0 | y≠0 |

### Бөлшек-сызықтық функция:
y = (ax+b)/(cx+d), мұндағы ad-bc ≠ 0
Графигі — **гипербола**

### 🎯 ҰБТ лайфхак:
- y=(2/3)^(x-2) → анықталу облысы (-∞;+∞), өйткені дәрежеде шектеу жоқ
- y=log_3(x) → анықталу облысы тек (0;+∞)`,
    questions: [
      {
        q: "y = log₃(x) функциясының анықталу облысы қайсы?",
        options: ["(-∞;+∞)", "[-1;1]", "(0;+∞)", "[0;+∞)"],
        answer: 2,
        explanation: "Логарифм аргументі тек оң болады: x>0. Сондықтан анықталу облысы (0;+∞).",
      },
      {
        q: "y = (2/3)^(x-2) функциясының анықталу облысы қайсы?",
        options: ["(0;+∞)", "(-∞;+∞)", "x≠2", "(-∞;2)"],
        answer: 1,
        explanation: "Дәрежелік функцияда дәреже кез келген нақты мән болуы мүмкін. Сондықтан анықталу облысы (-∞;+∞).",
      },
    ],
  },
  logarithm: {
    theory: `## Логарифм және Дәрежелер

### Логарифм анықтамасы:
log_a(b) = c  ↔  a^c = b

### Логарифм қасиеттері:
- log_a(x·y) = log_a(x) + log_a(y)
- log_a(x/y) = log_a(x) - log_a(y)
- log_a(xⁿ) = n·log_a(x)
- log_a(a) = 1
- log_a(1) = 0

### Дәрежелер қасиеттері:
- aᵐ · aⁿ = aᵐ⁺ⁿ
- aᵐ / aⁿ = aᵐ⁻ⁿ
- (aᵐ)ⁿ = aᵐ·ⁿ
- a⁰ = 1
- a⁻ⁿ = 1/aⁿ

### Иррационал өрнектер — бөлімді рационалдау:
8/(1+∛7) = ?
- a³+b³ = (a+b)(a²-ab+b²) формуласы
- a=1, b=∛7
- Бөлімге (1-∛7+∛49) көбейт
- Бөлім: 1+7=8
- **Жауап: 1-∛7+∛49**

### 🎯 ҰБТ лайфхак:
- Текше түбір бөлімде → кубтар суммасы формуласы
- √(1/2) = √2/2 (бөлімді рационалдау)`,
    questions: [
      {
        q: "log₂(8) = ?",
        options: ["2", "3", "4", "6"],
        answer: 1,
        explanation: "log₂(8) = x → 2^x = 8 = 2³ → x = 3",
      },
      {
        q: "8/(1+∛7) = ?",
        options: [
          "1-∛7+∛49",
          "8-8∛7",
          "1+∛7-∛49",
          "4/(∛7)"
        ],
        answer: 0,
        explanation: "a³+b³=(a+b)(a²-ab+b²) формуласы. a=1, b=∛7. Бөлім=(1+∛7)(1-∛7+∛49)=1+7=8. 8/8=1. Жауап: 1-∛7+∛49",
      },
    ],
  },
  geometry: {
    theory: `## Стереометрия — Формулалар

### Цилиндр:
- Бүйір беті: **S = 2πrh = πDh**
- Толық беті: S = 2πr(r+h)
- Көлемі: V = πr²h

### Конус:
- Бүйір беті: S = πrl (l — апофема/жанама)
- Толық беті: S = πr(r+l)
- Көлемі: V = (1/3)πr²h

### Қиық конус:
- Бүйір беті: S = π(R+r)l
- Көлемі: V = (πh/3)(R²+Rr+r²)

### Шар:
- Беті: S = 4πr²
- Көлемі: V = (4/3)πr³

### 🎯 Есеп мысалы (цилиндр):
Осьтік қима диагоналі d=24, бұрышы 60°
- Биіктік: h = d·sin(60°) = 24·(√3/2) = 12√3
- Диаметр: D = d·cos(60°) = 24·(1/2) = 12
- Бүйір беті: S = π·D·h = π·12·12√3 = **144√3π**`,
    questions: [
      {
        q: "Цилиндрдің бүйір бетінің ауданын есептеу формуласы?",
        options: ["S = πr²", "S = 2πr²", "S = 2πrh", "S = πr²h"],
        answer: 2,
        explanation: "Цилиндрдің бүйір беті = 2πrh немесе πDh (D=2r — диаметр, h — биіктік).",
      },
      {
        q: "Цилиндр осьтік қимасының диагоналі 24 см, бұрышы 60°. Бүйір беті?",
        options: ["72π√3 см²", "144√3π см²", "288π см²", "48π см²"],
        answer: 1,
        explanation: "h=24sin60°=12√3, D=24cos60°=12. S=πDh=π·12·12√3=144√3π см²",
      },
    ],
  },
  irrational: {
    theory: `## Иррационал өрнектер

### Бөлімді рационалдау (иррационалдықтан құтылу):
1/(√a) → √a/a деп жаз (алымын √a-ға көбейт)
1/(√a + √b) → (√a - √b)/(a-b) деп жаз
1/(∛a + ∛b) → (∛a² - ∛ab + ∛b²)/(a+b)

### Дәрежелік жазу:
- √x = x^(1/2)
- ∛x = x^(1/3)
- ⁴√x = x^(1/4)
- √(x³) = x^(3/2)
- ∛(x²) = x^(2/3)

### Есептер:
- √(1/2) = 1/√2 = √2/2 ✅
- ±√(1/2) = ±√2/2

### 🎯 ҰБТ лайфхак:
- arccos(3x²-1)=π/3 → 3x²-1=cos(π/3)=1/2 → x²=1/2 → x=±√2/2
- Бөлімде квадрат түбір: конъюгатпен көбейт`,
    questions: [
      {
        q: "√(x³) дәрежелік жазылуы қайсы?",
        options: ["x²", "x^(2/3)", "x^(3/2)", "x^(1/3)"],
        answer: 2,
        explanation: "√(x³) = (x³)^(1/2) = x^(3/2). Бірақ бұл x²√x деп де жазылады.",
      },
      {
        q: "arccos(3x²-1) = π/3 теңдеуін шешіңіз",
        options: ["x = ±1/2", "x = ±√2/2", "x = ±√3/2", "x = ±1"],
        answer: 1,
        explanation: "3x²-1=cos(π/3)=1/2. 3x²=3/2. x²=1/2. x=±√(1/2)=±√2/2",
      },
    ],
  },
};

const SubjectCard = ({ subject, title, desc, color, icon, onClick }) => (
  <div
    onClick={() => onClick(subject)}
    style={{
      background: `linear-gradient(135deg, ${color}22, ${color}11)`,
      border: `1px solid ${color}44`,
      borderRadius: 16,
      padding: "28px 24px",
      cursor: "pointer",
      transition: "all 0.2s",
      display: "flex",
      flexDirection: "column",
      gap: 12,
    }}
    onMouseEnter={e => e.currentTarget.style.transform = "translateY(-3px)"}
    onMouseLeave={e => e.currentTarget.style.transform = "translateY(0)"}
  >
    <div style={{ fontSize: 40 }}>{icon}</div>
    <div style={{ fontSize: 20, fontWeight: 700, color: COLORS.text }}>{title}</div>
    <div style={{ fontSize: 14, color: COLORS.muted }}>{desc}</div>
    <div style={{ fontSize: 13, color, marginTop: 4, fontWeight: 600 }}>→ Дайындықты бастау</div>
  </div>
);

const ProgressBar = ({ value, max, color }) => (
  <div style={{ background: "#ffffff15", borderRadius: 99, height: 6, overflow: "hidden" }}>
    <div style={{
      width: `${(value / max) * 100}%`,
      height: "100%",
      background: color,
      borderRadius: 99,
      transition: "width 0.4s ease",
    }} />
  </div>
);

const Badge = ({ text, color }) => (
  <span style={{
    background: `${color}22`,
    color,
    border: `1px solid ${color}44`,
    borderRadius: 99,
    padding: "2px 10px",
    fontSize: 12,
    fontWeight: 600,
  }}>{text}</span>
);

export default function UBTTutor() {
  const [screen, setScreen] = useState("home"); // home, topics, learn, test
  const [subject, setSubject] = useState(null);
  const [currentTopic, setCurrentTopic] = useState(null);
  const [tab, setTab] = useState("theory"); // theory, test
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState({ prog: 0, math: 0 });
  const [aiChat, setAiChat] = useState([]);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiInput, setAiInput] = useState("");
  const chatRef = useRef(null);

  useEffect(() => {
    if (chatRef.current) chatRef.current.scrollTop = chatRef.current.scrollHeight;
  }, [aiChat]);

  const subjectColor = subject === "programming" ? COLORS.accent1 : COLORS.accent2;

  const handleSelectAnswer = (qIdx, aIdx) => {
    if (submitted) return;
    setAnswers(prev => ({ ...prev, [qIdx]: aIdx }));
  };

  const handleSubmitTest = () => {
    const qs = TOPIC_CONTENT[currentTopic]?.questions || [];
    let correct = 0;
    qs.forEach((q, i) => { if (answers[i] === q.answer) correct++; });
    setSubmitted(true);
    if (correct === qs.length) {
      setScore(prev => ({
        ...prev,
        [subject === "programming" ? "prog" : "math"]: prev[subject === "programming" ? "prog" : "math"] + correct,
      }));
    }
  };

  const resetTest = () => {
    setAnswers({});
    setSubmitted(false);
  };

  const askAI = async () => {
    if (!aiInput.trim() || aiLoading) return;
    const userMsg = aiInput;
    setAiInput("");
    setAiChat(prev => [...prev, { role: "user", text: userMsg }]);
    setAiLoading(true);
    try {
      const topicTitle = TOPICS[subject]?.find(t => t.id === currentTopic)?.title || "";
      const systemPrompt = `Сіз қазақстандық ҰБТ мұғаліміміз. Оқушы ${subject === "programming" ? "Алгоритмдеу және бағдарламалау негіздері" : "Математика"} пәнінен "${topicTitle}" тақырыбын оқып жатыр. 
Жауабыңыз:
- Қазақ тілінде болсын
- Қысқа және нақты (2-5 сөйлем)
- ҰБТ-ға бағытталған
- Мысал келтіріңіз
- Егер тест сұрағы болса, жауабын түсіндіріп беріңіз`;

      const resp = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          system: systemPrompt,
          messages: [
            ...aiChat.map(m => ({ role: m.role, content: m.text })),
            { role: "user", content: userMsg }
          ],
        }),
      });
      const data = await resp.json();
      const text = data.content?.find(c => c.type === "text")?.text || "Қате орын алды.";
      setAiChat(prev => [...prev, { role: "assistant", text }]);
    } catch {
      setAiChat(prev => [...prev, { role: "assistant", text: "Интернет қосылымында қате. Қайталап көріңіз." }]);
    }
    setAiLoading(false);
  };

  // Home screen
  if (screen === "home") {
    return (
      <div style={{
        minHeight: "100vh", background: COLORS.bg, color: COLORS.text,
        fontFamily: "'Segoe UI', sans-serif", padding: 24,
      }}>
        <div style={{ maxWidth: 720, margin: "0 auto" }}>
          <div style={{ textAlign: "center", padding: "40px 0 32px" }}>
            <div style={{ fontSize: 48, marginBottom: 12 }}>🎓</div>
            <h1 style={{ fontSize: 28, fontWeight: 800, margin: 0, color: COLORS.text }}>
              ҰБТ Жеке Мұғалім
            </h1>
            <p style={{ color: COLORS.muted, fontSize: 15, marginTop: 8 }}>
              4S06130105 · Ақпараттық жүйелер технигі · 70+ балл мақсат
            </p>
            <div style={{ display: "flex", gap: 12, justifyContent: "center", marginTop: 16, flexWrap: "wrap" }}>
              <Badge text="Математика: 20 сұрақ" color={COLORS.accent2} />
              <Badge text="Алгоритмдеу: 40 сұрақ" color={COLORS.accent1} />
              <Badge text="Мақсат: 70+ балл" color={COLORS.accent3} />
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 32 }}>
            <SubjectCard
              subject="programming"
              title="Алгоритмдеу және бағдарламалау"
              desc="Алгоритмдер, C#, ОББ, циклдер, массивтер — 8 тақырып"
              color={COLORS.accent1}
              icon="💻"
              onClick={s => { setSubject(s); setScreen("topics"); }}
            />
            <SubjectCard
              subject="math"
              title="Математика"
              desc="Тригонометрия, туындылар, интегралдар, геометрия — 7 тақырып"
              color={COLORS.accent2}
              icon="📐"
              onClick={s => { setSubject(s); setScreen("topics"); }}
            />
          </div>

          <div style={{
            background: COLORS.card, border: `1px solid ${COLORS.cardBorder}`,
            borderRadius: 12, padding: 20,
          }}>
            <div style={{ fontWeight: 700, marginBottom: 12, fontSize: 15 }}>📊 Дайындық прогресі</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4, fontSize: 13 }}>
                  <span>Бағдарламалау</span>
                  <span style={{ color: COLORS.accent1 }}>{score.prog} ұпай</span>
                </div>
                <ProgressBar value={score.prog} max={20} color={COLORS.accent1} />
              </div>
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4, fontSize: 13 }}>
                  <span>Математика</span>
                  <span style={{ color: COLORS.accent2 }}>{score.math} ұпай</span>
                </div>
                <ProgressBar value={score.math} max={20} color={COLORS.accent2} />
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Topics screen
  if (screen === "topics") {
    const topics = TOPICS[subject] || [];
    const levelColor = { "Негіз": COLORS.accent2, "Орта": COLORS.accent3, "Жоғары": COLORS.danger };
    return (
      <div style={{
        minHeight: "100vh", background: COLORS.bg, color: COLORS.text,
        fontFamily: "'Segoe UI', sans-serif", padding: 24,
      }}>
        <div style={{ maxWidth: 720, margin: "0 auto" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 24 }}>
            <button onClick={() => setScreen("home")} style={{
              background: COLORS.surface, border: "none", color: COLORS.text,
              borderRadius: 8, padding: "8px 14px", cursor: "pointer", fontSize: 14,
            }}>← Артқа</button>
            <h2 style={{ margin: 0, fontSize: 20, fontWeight: 700 }}>
              {subject === "programming" ? "💻 Алгоритмдеу және бағдарламалау" : "📐 Математика"}
            </h2>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            {topics.map(topic => (
              <div
                key={topic.id}
                onClick={() => { setCurrentTopic(topic.id); setTab("theory"); resetTest(); setScreen("learn"); }}
                style={{
                  background: COLORS.card, border: `1px solid ${COLORS.cardBorder}`,
                  borderRadius: 12, padding: 18, cursor: "pointer", transition: "all 0.2s",
                  display: "flex", flexDirection: "column", gap: 8,
                }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = subjectColor; e.currentTarget.style.transform = "translateY(-2px)"; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = COLORS.cardBorder; e.currentTarget.style.transform = "none"; }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontSize: 24 }}>{topic.icon}</span>
                  <Badge text={topic.level} color={levelColor[topic.level]} />
                </div>
                <div style={{ fontWeight: 600, fontSize: 14 }}>{topic.title}</div>
                <div style={{ fontSize: 12, color: subjectColor }}>
                  {TOPIC_CONTENT[topic.id]?.questions?.length || 0} тест сұрағы →
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Learn screen
  if (screen === "learn") {
    const topic = TOPICS[subject]?.find(t => t.id === currentTopic);
    const content = TOPIC_CONTENT[currentTopic];
    if (!content || !topic) return null;
    const qs = content.questions || [];

    const renderMarkdown = (text) => {
      return text.split("\n").map((line, i) => {
        if (line.startsWith("## ")) return <h3 key={i} style={{ color: subjectColor, margin: "16px 0 8px", fontSize: 16 }}>{line.slice(3)}</h3>;
        if (line.startsWith("### ")) return <h4 key={i} style={{ color: COLORS.text, margin: "12px 0 6px", fontSize: 14 }}>{line.slice(4)}</h4>;
        if (line.startsWith("- ") || line.startsWith("* ")) {
          const content = line.slice(2).replace(/\*\*(.*?)\*\*/g, '<strong style="color:#f1f5f9">$1</strong>');
          return <div key={i} style={{ padding: "3px 0 3px 16px", borderLeft: `2px solid ${subjectColor}33`, marginBottom: 4, fontSize: 14, color: COLORS.muted, lineHeight: 1.6 }} dangerouslySetInnerHTML={{ __html: "• " + content }} />;
        }
        if (line.startsWith("| ")) {
          const cells = line.split("|").filter(c => c.trim());
          return (
            <div key={i} style={{ display: "flex", fontSize: 13 }}>
              {cells.map((c, j) => (
                <div key={j} style={{
                  flex: 1, padding: "4px 8px", borderBottom: `1px solid ${COLORS.cardBorder}`,
                  background: i === 0 ? COLORS.surface : "transparent", color: COLORS.text
                }}>{c.trim()}</div>
              ))}
            </div>
          );
        }
        if (line.trim() === "---") return <hr key={i} style={{ border: `1px solid ${COLORS.cardBorder}`, margin: "12px 0" }} />;
        if (line.startsWith("$$") || line.startsWith("$")) {
          const formula = line.replace(/\$\$/g, "").replace(/\$/g, "");
          return <div key={i} style={{ background: COLORS.surface, padding: "8px 14px", borderRadius: 8, fontFamily: "monospace", fontSize: 14, color: COLORS.accent3, margin: "6px 0" }}>{formula}</div>;
        }
        if (line.startsWith("```")) return null;
        const formatted = line.replace(/\*\*(.*?)\*\*/g, '<strong style="color:#f1f5f9">$1</strong>');
        return line.trim() ? <p key={i} style={{ margin: "4px 0", fontSize: 14, color: COLORS.muted, lineHeight: 1.7 }} dangerouslySetInnerHTML={{ __html: formatted }} /> : <br key={i} />;
      });
    };

    return (
      <div style={{
        minHeight: "100vh", background: COLORS.bg, color: COLORS.text,
        fontFamily: "'Segoe UI', sans-serif", padding: 24,
      }}>
        <div style={{ maxWidth: 760, margin: "0 auto" }}>
          {/* Header */}
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
            <button onClick={() => setScreen("topics")} style={{
              background: COLORS.surface, border: "none", color: COLORS.text,
              borderRadius: 8, padding: "8px 14px", cursor: "pointer", fontSize: 14,
            }}>← Артқа</button>
            <div>
              <div style={{ fontWeight: 700, fontSize: 17 }}>{topic.icon} {topic.title}</div>
              <Badge text={topic.level} color={subjectColor} />
            </div>
          </div>

          {/* Tabs */}
          <div style={{ display: "flex", gap: 4, marginBottom: 20, background: COLORS.surface, padding: 4, borderRadius: 10 }}>
            {["theory", "test", "ai"].map(t => (
              <button key={t} onClick={() => setTab(t)} style={{
                flex: 1, padding: "10px 0", borderRadius: 8, border: "none", cursor: "pointer", fontWeight: 600, fontSize: 14,
                background: tab === t ? subjectColor : "transparent",
                color: tab === t ? "#fff" : COLORS.muted,
                transition: "all 0.2s",
              }}>
                {t === "theory" ? "📖 Теория" : t === "test" ? "✏️ Тест" : "🤖 ИИ Мұғалім"}
              </button>
            ))}
          </div>

          {/* Theory Tab */}
          {tab === "theory" && (
            <div style={{ background: COLORS.card, border: `1px solid ${COLORS.cardBorder}`, borderRadius: 12, padding: 24 }}>
              {renderMarkdown(content.theory)}
              <div style={{ marginTop: 20, paddingTop: 16, borderTop: `1px solid ${COLORS.cardBorder}` }}>
                <button onClick={() => setTab("test")} style={{
                  background: subjectColor, border: "none", color: "#fff",
                  padding: "12px 24px", borderRadius: 8, cursor: "pointer", fontWeight: 700, fontSize: 15,
                }}>
                  ✏️ Тест тапсыру →
                </button>
              </div>
            </div>
          )}

          {/* Test Tab */}
          {tab === "test" && (
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              {qs.map((q, qi) => {
                const userAns = answers[qi];
                const isCorrect = submitted && userAns === q.answer;
                const isWrong = submitted && userAns !== undefined && userAns !== q.answer;
                return (
                  <div key={qi} style={{
                    background: COLORS.card, border: `1px solid ${submitted ? (isCorrect ? COLORS.accent2 : isWrong ? COLORS.danger : COLORS.cardBorder) : COLORS.cardBorder}`,
                    borderRadius: 12, padding: 20, transition: "border 0.3s",
                  }}>
                    <div style={{ fontWeight: 600, marginBottom: 14, fontSize: 15 }}>
                      {qi + 1}. {q.q}
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                      {q.options.map((opt, oi) => {
                        let bg = COLORS.surface;
                        let border = `1px solid ${COLORS.cardBorder}`;
                        let textColor = COLORS.text;
                        if (userAns === oi && !submitted) { bg = `${subjectColor}33`; border = `1px solid ${subjectColor}`; }
                        if (submitted && oi === q.answer) { bg = `${COLORS.accent2}22`; border = `1px solid ${COLORS.accent2}`; textColor = COLORS.accent2; }
                        if (submitted && userAns === oi && oi !== q.answer) { bg = `${COLORS.danger}22`; border = `1px solid ${COLORS.danger}`; textColor = COLORS.danger; }
                        return (
                          <div key={oi} onClick={() => handleSelectAnswer(qi, oi)} style={{
                            background: bg, border, borderRadius: 8, padding: "10px 14px",
                            cursor: submitted ? "default" : "pointer", color: textColor, fontSize: 14, transition: "all 0.15s",
                          }}>
                            {String.fromCharCode(65 + oi)}) {opt}
                          </div>
                        );
                      })}
                    </div>
                    {submitted && (
                      <div style={{
                        marginTop: 12, padding: 12, borderRadius: 8,
                        background: isCorrect ? `${COLORS.accent2}11` : `${COLORS.danger}11`,
                        color: isCorrect ? COLORS.accent2 : COLORS.danger, fontSize: 13,
                      }}>
                        {isCorrect ? "✅ Дұрыс! " : `❌ Қате. Дұрысы: ${String.fromCharCode(65 + q.answer)}) `}
                        {q.explanation}
                      </div>
                    )}
                  </div>
                );
              })}

              <div style={{ display: "flex", gap: 12 }}>
                {!submitted ? (
                  <button onClick={handleSubmitTest} disabled={Object.keys(answers).length < qs.length} style={{
                    background: Object.keys(answers).length < qs.length ? COLORS.surface : subjectColor,
                    border: "none", color: Object.keys(answers).length < qs.length ? COLORS.muted : "#fff",
                    padding: "12px 24px", borderRadius: 8, cursor: Object.keys(answers).length < qs.length ? "not-allowed" : "pointer",
                    fontWeight: 700, fontSize: 15, flex: 1,
                  }}>
                    {Object.keys(answers).length < qs.length ? `${Object.keys(answers).length}/${qs.length} жауап берілді` : "✅ Тексеру"}
                  </button>
                ) : (
                  <>
                    <button onClick={resetTest} style={{
                      background: COLORS.surface, border: `1px solid ${COLORS.cardBorder}`,
                      color: COLORS.text, padding: "12px 24px", borderRadius: 8, cursor: "pointer", fontWeight: 600, fontSize: 15,
                    }}>🔄 Қайта тапсыру</button>
                    <button onClick={() => setTab("ai")} style={{
                      background: subjectColor, border: "none", color: "#fff",
                      padding: "12px 24px", borderRadius: 8, cursor: "pointer", fontWeight: 700, fontSize: 15, flex: 1,
                    }}>🤖 ИИ-дан сұрау</button>
                  </>
                )}
              </div>
            </div>
          )}

          {/* AI Tab */}
          {tab === "ai" && (
            <div style={{ background: COLORS.card, border: `1px solid ${COLORS.cardBorder}`, borderRadius: 12, overflow: "hidden" }}>
              <div style={{ padding: "14px 20px", borderBottom: `1px solid ${COLORS.cardBorder}`, fontWeight: 600 }}>
                🤖 ИИ Мұғалім — {topic.title}
              </div>
              <div ref={chatRef} style={{ height: 360, overflowY: "auto", padding: 16, display: "flex", flexDirection: "column", gap: 12 }}>
                {aiChat.length === 0 && (
                  <div style={{ color: COLORS.muted, fontSize: 14, textAlign: "center", marginTop: 40 }}>
                    Сұрағыңызды жазыңыз! Мысалы:<br />
                    "foreach мен for айырмасы?"<br />
                    "Бұл тақырыпты оңай жаттауға лайфхак бер"<br />
                    "Маған жаңа тест сұрағы бер"
                  </div>
                )}
                {aiChat.map((msg, i) => (
                  <div key={i} style={{
                    display: "flex", justifyContent: msg.role === "user" ? "flex-end" : "flex-start",
                  }}>
                    <div style={{
                      background: msg.role === "user" ? subjectColor : COLORS.surface,
                      color: COLORS.text, borderRadius: 12, padding: "10px 14px",
                      maxWidth: "85%", fontSize: 14, lineHeight: 1.6, whiteSpace: "pre-wrap",
                    }}>
                      {msg.text}
                    </div>
                  </div>
                ))}
                {aiLoading && (
                  <div style={{ display: "flex", gap: 4, padding: "10px 14px" }}>
                    {[0, 1, 2].map(i => (
                      <div key={i} style={{
                        width: 8, height: 8, borderRadius: "50%", background: COLORS.muted,
                        animation: "bounce 1s infinite", animationDelay: `${i * 0.15}s`,
                      }} />
                    ))}
                  </div>
                )}
              </div>
              <div style={{ padding: 12, borderTop: `1px solid ${COLORS.cardBorder}`, display: "flex", gap: 8 }}>
                <input
                  value={aiInput}
                  onChange={e => setAiInput(e.target.value)}
                  onKeyDown={e => e.key === "Enter" && !e.shiftKey && askAI()}
                  placeholder="Сұрағыңызды жазыңыз..."
                  style={{
                    flex: 1, background: COLORS.surface, border: `1px solid ${COLORS.cardBorder}`,
                    borderRadius: 8, padding: "10px 14px", color: COLORS.text, fontSize: 14, outline: "none",
                  }}
                />
                <button onClick={askAI} disabled={aiLoading} style={{
                  background: subjectColor, border: "none", color: "#fff",
                  padding: "10px 18px", borderRadius: 8, cursor: "pointer", fontWeight: 700,
                }}>→</button>
              </div>
              <style>{`@keyframes bounce { 0%,80%,100%{transform:translateY(0)} 40%{transform:translateY(-8px)} }`}</style>
            </div>
          )}
        </div>
      </div>
    );
  }

  return null;
}