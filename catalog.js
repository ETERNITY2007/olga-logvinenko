const categories = [
  "Физика",
  "Астрономия",
  "Информатика",
  "Математика",
  "Педагогика",
  "Работы студентов"
];
const materials = [
  [
    0,
    "Физика атома. Физика атомного ядра — открытое занятие",
    "/npo-spo/estestvennye-nauki/library/2021/10/23/otkrytoe-uchebnoe-zanyatie-po-fizike-na-temu-fizika"
  ],
  [
    1,
    "Искусственные спутники Земли. Гравитационное взаимодействие",
    "/ap/library/nauchno-tekhnicheskoe-tvorchestvo/2013/12/14/nominatsiya-fizika-kosmosa-tema-iskusstvennye"
  ],
  [
    2,
    "Табличный процессор — ввод, редактирование и форматирование данных",
    "/shkola/informatika-i-ikt/library/2025/01/07/prakticheskoe-zanyatie-no31-tablichnyy-protsessor-priemy"
  ],
  [
    0,
    "Мастер-класс «Физика вокруг нас»",
    "/shkola/fizika/library/2015/12/08/master-klass-po-fizike-na-temu-fizika-vokrug-nas"
  ],
  [
    2,
    "Викторина «В мире информатики»",
    "/npo-spo/informatika-i-vychislitelnaya-tekhnika/library/2021/10/22/viktorina-v-mire-informatiki-rsk"
  ],
  [
    4,
    "Дистанционное обучение с применением BOOK.RU",
    "/npo-spo/estestvennye-nauki/library/2021/10/23/distantsionnoe-obuchenie-s-primeneniem-book-ru"
  ],
  [
    0,
    "Условия плавания тел — урок-исследование в 7 классе",
    "/shkola/fizika/library/2013/03/27/urok-issledovanie-po-fizike-v-7-klasse-tema-usloviya-plavaniya-tel"
  ],
  [
    2,
    "MS Excel — практические занятия для второго курса",
    "/npo-spo/informatika-i-vychislitelnaya-tekhnika/library/2021/10/24/prakticheskie-zanyatiya-po-ud"
  ],
  [
    0,
    "Сила трения. Трение скольжения, качения и покоя",
    "/shkola/fizika/library/2013/01/28/urok-issledovanie-po-fizike-v-7-klasse-po-teme-sila-treniya-trenie"
  ],
  [
    5,
    "Исследование влияния мобильных телефонов на здоровье студентов",
    "/npo-spo/estestvennye-nauki/library/2021/10/23/poiskovo-issledovatelskaya-rabota-po-distsipline"
  ],
  [
    5,
    "Творческие работы студентов",
    "/npo-spo/estestvennye-nauki/library/2021/10/23/tvorcheskie-raboty-studentov"
  ],
  [
    5,
    "Исследовательская работа студентов РТЭК",
    "/ap/library/drugoe/2018/04/23/poiskovo-issledovatelskaya-rabota-studentov-rtek"
  ],
  [
    0,
    "Применение ИКТ на уроках физики",
    "/blog/shkola/obshcheshkolnaya-tematika/all/2014/12/25/primenenie-ikt-na-urokakh-fiziki"
  ],
  [
    3,
    "Материалы для одарённых детей по математике",
    "/shkola/algebra/library/2014/12/25/materialy-dlya-odarennykh-detey-po-matematike"
  ],
  [
    3,
    "Помощь ученикам с трудностями в математике",
    "/shkola/algebra/library/2014/12/25/materialy-dlya-slabo-uspevayushchikh-i-odarennykh-detey-po"
  ],
  [
    2,
    "Информационные системы и автоматизация информационных процессов",
    "/npo-spo/informatika-i-vychislitelnaya-tekhnika/library/2021/10/22/otkrytoe-uchebnoe-zanyatie-na-temu"
  ],
  [
    2,
    "Практические занятия по информатике для второго курса",
    "/npo-spo/informatika-i-vychislitelnaya-tekhnika/library/2021/10/22/prakticheskie-zanyatiya-po-ud"
  ],
  [
    2,
    "Практические занятия по информатике для первого курса",
    "/shkola/informatika-i-ikt/library/2021/10/22/prakticheskie-zanyatiya-po-ud-informatika-1-kurs-rsk"
  ],
  [
    2,
    "Рабочая программа по информатике для 8–9 классов",
    "/shkola/informatika-i-ikt/library/2014/12/25/rabochaya-programma-po-informatike-8-9"
  ],
  [
    4,
    "Классный час",
    "/shkola/klassnoe-rukovodstvo/library/2014/12/25/klassnyy-chas"
  ],
  [
    4,
    "Памятки по безопасности для группы СО-11",
    "/shkola/klassnoe-rukovodstvo/library/2014/12/25/pamyatki-bezopasnosti"
  ],
  [
    4,
    "План воспитательной работы группы А-35 на 2022/23 учебный год",
    "/shkola/klassnoe-rukovodstvo/library/2025/01/08/plan-vr-gr-a-35-22-23-u-g"
  ],
  [
    4,
    "План воспитательной работы группы СО-11 на 2021/22 учебный год",
    "/shkola/klassnoe-rukovodstvo/library/2025/01/08/plan-vr-gr-so-11-21-22-u-g"
  ],
  [
    4,
    "План воспитательной работы группы СО-21 на 2022/23 учебный год",
    "/shkola/klassnoe-rukovodstvo/library/2025/01/08/plan-vr-gr-so-21-22-23-u-g"
  ],
  [
    4,
    "Сайты для учащихся и родителей",
    "/shkola/materialy-dlya-roditelei/library/2014/12/25/sayty-dlya-uchashchikhsya-i-roditeley"
  ],
  [
    4,
    "Выступления на заседаниях комиссии и конкурсе «Учитель года»",
    "/shkola/materialy-k-attestatsii/library/2014/12/15/moi-vystupleniya"
  ],
  [
    4,
    "Обратная связь и профориентация в строительном колледже",
    "/npo-spo/obrazovanie-i-pedagogika/library/2021/10/22/obratnaya-svyaz"
  ],
  [
    0,
    "Рабочая программа по физике для 7 класса",
    "/shkola/fizika/library/2013/12/02/moi-rabochie-programmy-po-fizike"
  ],
  [
    0,
    "Импульс тела — урок в 9 классе",
    "/shkola/fizika/library/2014/12/25/impuls-tela-urok-v-9-klasse"
  ],
  [
    0,
    "Материалы по физике для одарённых детей",
    "/shkola/fizika/library/2014/12/25/materialy-dlya-odarennykh-detey-po-fizike"
  ],
  [
    0,
    "Помощь ученикам с трудностями в физике",
    "/shkola/fizika/library/2014/12/25/materialy-dlya-slabo-uspevayushchikh-i-odarennykh-detey-po-fizike"
  ],
  [
    0,
    "Рекомендации по организации самостоятельной работы студентов РТЭК",
    "/shkola/fizika/library/2017/12/05/metodicheskie-rekomendatsii-po-organizatsii-i-vypolneniyu"
  ],
  [
    0,
    "Условия плавания тел — опыт работы и открытый урок",
    "/shkola/fizika/library/2015/12/08/opyt-raboty-i-otkrytyy-urok-na-temu-usloviya-plavaniya-tel"
  ],
  [
    0,
    "Программа кружка по физике для 7 класса",
    "/shkola/fizika/library/2014/12/25/programma-kruzhka-po-fizike-7"
  ],
  [
    0,
    "Программа кружка по физике для 8 класса",
    "/shkola/fizika/library/2014/12/25/programmy-kruzhkov-po-fizike"
  ],
  [
    0,
    "Программа кружка по физике для 9 класса",
    "/shkola/fizika/library/2014/12/25/programma-kruzhka-po-fizike-9-klass"
  ],
  [
    0,
    "Рабочая программа по физике для 8 класса",
    "/shkola/fizika/library/2014/12/25/rabochaya-programma-po-fizike-8"
  ],
  [
    0,
    "Рабочая программа по физике для 9 класса",
    "/shkola/fizika/library/2014/12/25/rabochaya-programma-po-fizike-9"
  ],
  [
    0,
    "Рабочие программы для Ростовского торгово-экономического колледжа",
    "/shkola/fizika/library/2017/10/11/rabochie-programmy-dlya-rostovskogo-torgovo-ekonomicheskogo"
  ],
  [
    0,
    "Изменение агрегатных состояний вещества",
    "/shkola/fizika/library/2013/12/14/urok-povtorenie-na-temu-izmenenie-agregatnykh-sostoyaniy"
  ]
];
const albums = [
  [
    "РСК, РТЭК, школа № 1",
    "/albom/2014/12/15/arutyunyan-olga-viktorovna/shkolnye-fotografii"
  ],
  [
    "Мои учебники и учебные пособия",
    "/albom/2021/10/23/moi-uchebniki-i-uchebnye-posobiya"
  ],
  [
    "Занятия в кружках",
    "/albom/2024/12/22/rabota-v-kruzhkah-po-prepodavaemoy-distsipline"
  ],
  [
    "Мои фото",
    "/albom/2013/02/22/arutyunyan-olga-viktorovna/moi-foto"
  ],
  [
    "Дипломы педагога и курсы повышения квалификации",
    "/albom/2014/12/17/arutyunyan-olga-viktorovna/diplomy-pedagoga-podgotovivshego-pobediteley"
  ],
  [
    "Благодарности",
    "/albom/2024/12/23/blagodarnosti"
  ],
  [
    "Дипломы моих студентов и учеников",
    "/albom/2014/12/15/arutyunyan-olga-viktorovna/diplomy-pobediteley-moikh-uchenikov"
  ],
  [
    "Некоторые главные  достижения",
    "/albom/2013/03/27/arutyunyan-olga-viktorovna/moi-dostizheniya"
  ],
  [
    "Классное руководство 2019-2024",
    "/albom/2024/12/22/klassnoe-rukovodstvo-2019-2024"
  ]
];
