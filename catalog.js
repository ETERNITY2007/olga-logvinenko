const facts = [
  "Сатурн — шестая планета от Солнца. Его кольца состоят из бесчисленных частиц льда с примесью пыли и камня. Ближе к планете частицы движутся быстрее, чем на внешнем краю колец.",
  "Нептун — самая далёкая от Солнца планета Солнечной системы. Один оборот по орбите занимает около 165 земных лет. После открытия в 1846 году Нептун завершил свой первый полный оборот в 2011 году.",
  "Луна делает оборот вокруг своей оси за то же время, что и вокруг Земли. Поэтому мы видим в основном одно её полушарие. Из-за небольших видимых покачиваний, либраций, с Земли можно рассмотреть около 59 % лунной поверхности."
];

const books = [
  {
    "id": 69,
    "title": "Физика",
    "kind": "Учебник",
    "description": "Учебник рекомендован Экспертным советом УМО для всех специальностей и профессий среднего профессионального образования, в том числе для профессий из списка ТОП-50. В 2021 году получил диплом книжной премии «Золотой фонд» в номинации «Признанный лидер». К этому учебнику я также подготовила практикум по физике.",
    "zoom": 1.45,
    "x": "0%",
    "y": "0%"
  },
  {
    "id": 67,
    "title": "Астрономия",
    "kind": "Учебник",
    "description": "Учебник для всех специальностей среднего профессионального образования. В 2019 и 2020 годах отмечен дипломами «Золотого фонда» в номинации «Признанный лидер». В 2021 году ту же награду получил комплект из учебника и практикума.",
    "zoom": 1.28,
    "x": "3%",
    "y": "-3%"
  },
  {
    "id": 66,
    "title": "Астрономия",
    "kind": "Практикум",
    "description": "Учебно-практическое пособие к курсу астрономии. В 2019 году получило диплом «Открытие года» Всероссийской книжной премии «Золотой фонд», а в 2020 году — «Признанный лидер».",
    "zoom": 1.32,
    "x": "4%",
    "y": "-1%"
  },
  {
    "id": 70,
    "title": "Естествознание",
    "kind": "Учебное пособие",
    "description": "В соавторстве с О. Е. Саенко и Т. П. Трушиной. На обложке этого издания моя фамилия — Арутюнян. Пособие рекомендовано Федеральным институтом развития образования для программ начального и среднего профессионального образования. Удостоено диплома «За высокий интерес и востребованность у образовательного сообщества России».",
    "zoom": 1.09,
    "x": "0%",
    "y": "0%"
  },
  {
    "id": 68,
    "title": "Естествознание",
    "kind": "Практикум",
    "description": "В соавторстве с О. Е. Саенко и С. С. Буровой. Победитель федерального конкурса «Учебник года» в номинации «Лучший практикум» и обладатель диплома «Открытие года» премии «Золотой фонд» в 2019 году.",
    "zoom": 1.33,
    "x": "1%",
    "y": "-3%"
  }
];

const docs = [
  {
    "id": 80,
    "title": "Заслуженный автор «КноРус»"
  },
  {
    "id": 83,
    "title": "«Учитель года Дона»"
  },
  {
    "id": 74,
    "title": "«Учебник года»"
  },
  {
    "id": 79,
    "title": "Премия «Золотой фонд»"
  },
  {
    "id": 71,
    "title": "Астрономия. Практикум"
  },
  {
    "id": 72,
    "title": "Астрономия"
  },
  {
    "id": 73,
    "title": "Естествознание"
  },
  {
    "id": 75,
    "title": "«Признанный лидер»"
  },
  {
    "id": 76,
    "title": "«Признанный лидер»"
  },
  {
    "id": 77,
    "title": "Диплом лауреата"
  },
  {
    "id": 78,
    "title": "«Признанный лидер»"
  },
  {
    "id": 84,
    "title": "Портфолио педагога"
  },
  {
    "id": 85,
    "title": "«Мой выбор — профобразование»"
  },
  {
    "id": 86,
    "title": "Общественное признание"
  },
  {
    "id": 87,
    "title": "Лучший сайт педагога"
  },
  {
    "id": 93,
    "title": "Благодарность"
  }
];

const awards = [
  {
    "years": "2021–2023",
    "title": "Победы студентов на олимпиадах",
    "description": "В 2021/22 учебном году первокурсники заняли первое, второе и третье места во Всероссийской олимпиаде по информатике на портале «Профобразование». Год спустя второкурсники заняли второе и третье места. В 2019–2021 годах студенты также становились призёрами олимпиад по физике."
  },
  {
    "years": "2021–2022",
    "title": "Профессиональные конкурсы",
    "description": "В 2022 году получила диплом III степени конкурса «Лучший сайт педагога» и диплом «Общественное признание». В 2021 году заняла второе место во Всероссийском конкурсе эссе «Мой выбор — профобразование» и третье в конкурсе «Портфолио педагога профессионального образования»."
  },
  {
    "years": "2021–2022",
    "title": "Работа в жюри",
    "description": "Оценивала студенческие исследования и эксперименты по физике на областном и международном этапах конкурсов. В 2022 году вошла в жюри конкурса «Путешествие по космическим дорогам» и международного конкурса методических разработок по физике и астрономии."
  },
  {
    "years": "2017–2021",
    "title": "Книжные премии и звание «Заслуженный автор»",
    "description": "Издательство «КноРус» присвоило мне звание заслуженного автора и вручило именную золотую карту «VIP-автор». Учебники и пособия неоднократно получали дипломы «Признанный лидер» и «Открытие года» премии «Золотой фонд». В 2019 году практикум по естествознанию стал лучшим на конкурсе «Учебник года»."
  },
  {
    "years": "2017–2019",
    "title": "Исследовательские проекты",
    "description": "Два учебных года подряд мои студенты занимали второе место на территориальном этапе выставки-конкурса исследовательских и экспериментальных работ по физике. В 2019 году получила благодарственное письмо РТЭК за подготовку призёра научно-практической конференции."
  },
  {
    "years": "2015",
    "title": "«Учитель года»",
    "description": "Победила в конкурсе «Учитель года Мясниковского района» и в первом туре конкурса «Учитель года Дона». Получила сертификат на премию главы района «Развитие педагогического потенциала»."
  }
];

const categories = [
  "Физика",
  "Астрономия",
  "Информатика",
  "Математика",
  "Педагогика",
  "Работы студентов"
];

const materials = [
  {
    "category": 0,
    "title": "Физика атома. Физика атомного ядра — открытое занятие",
    "url": "https://nsportal.ru/npo-spo/estestvennye-nauki/library/2021/10/23/otkrytoe-uchebnoe-zanyatie-po-fizike-na-temu-fizika"
  },
  {
    "category": 1,
    "title": "Искусственные спутники Земли. Гравитационное взаимодействие",
    "url": "https://nsportal.ru/ap/library/nauchno-tekhnicheskoe-tvorchestvo/2013/12/14/nominatsiya-fizika-kosmosa-tema-iskusstvennye"
  },
  {
    "category": 2,
    "title": "Табличный процессор — ввод, редактирование и форматирование данных",
    "url": "https://nsportal.ru/shkola/informatika-i-ikt/library/2025/01/07/prakticheskoe-zanyatie-no31-tablichnyy-protsessor-priemy"
  },
  {
    "category": 0,
    "title": "Мастер-класс «Физика вокруг нас»",
    "url": "https://nsportal.ru/shkola/fizika/library/2015/12/08/master-klass-po-fizike-na-temu-fizika-vokrug-nas"
  },
  {
    "category": 2,
    "title": "Викторина «В мире информатики»",
    "url": "https://nsportal.ru/npo-spo/informatika-i-vychislitelnaya-tekhnika/library/2021/10/22/viktorina-v-mire-informatiki-rsk"
  },
  {
    "category": 4,
    "title": "Дистанционное обучение с применением BOOK.RU",
    "url": "https://nsportal.ru/npo-spo/estestvennye-nauki/library/2021/10/23/distantsionnoe-obuchenie-s-primeneniem-book-ru"
  },
  {
    "category": 0,
    "title": "Условия плавания тел — урок-исследование в 7 классе",
    "url": "https://nsportal.ru/shkola/fizika/library/2013/03/27/urok-issledovanie-po-fizike-v-7-klasse-tema-usloviya-plavaniya-tel"
  },
  {
    "category": 2,
    "title": "MS Excel — практические занятия для второго курса",
    "url": "https://nsportal.ru/npo-spo/informatika-i-vychislitelnaya-tekhnika/library/2021/10/24/prakticheskie-zanyatiya-po-ud"
  },
  {
    "category": 0,
    "title": "Сила трения. Трение скольжения, качения и покоя",
    "url": "https://nsportal.ru/shkola/fizika/library/2013/01/28/urok-issledovanie-po-fizike-v-7-klasse-po-teme-sila-treniya-trenie"
  },
  {
    "category": 5,
    "title": "Исследование влияния мобильных телефонов на здоровье студентов",
    "url": "https://nsportal.ru/npo-spo/estestvennye-nauki/library/2021/10/23/poiskovo-issledovatelskaya-rabota-po-distsipline"
  },
  {
    "category": 5,
    "title": "Творческие работы студентов",
    "url": "https://nsportal.ru/npo-spo/estestvennye-nauki/library/2021/10/23/tvorcheskie-raboty-studentov"
  },
  {
    "category": 5,
    "title": "Исследовательская работа студентов РТЭК",
    "url": "https://nsportal.ru/ap/library/drugoe/2018/04/23/poiskovo-issledovatelskaya-rabota-studentov-rtek"
  },
  {
    "category": 0,
    "title": "Применение ИКТ на уроках физики",
    "url": "https://nsportal.ru/blog/shkola/obshcheshkolnaya-tematika/all/2014/12/25/primenenie-ikt-na-urokakh-fiziki"
  },
  {
    "category": 3,
    "title": "Материалы для одарённых детей по математике",
    "url": "https://nsportal.ru/shkola/algebra/library/2014/12/25/materialy-dlya-odarennykh-detey-po-matematike"
  },
  {
    "category": 3,
    "title": "Помощь ученикам с трудностями в математике",
    "url": "https://nsportal.ru/shkola/algebra/library/2014/12/25/materialy-dlya-slabo-uspevayushchikh-i-odarennykh-detey-po"
  },
  {
    "category": 2,
    "title": "Информационные системы и автоматизация информационных процессов",
    "url": "https://nsportal.ru/npo-spo/informatika-i-vychislitelnaya-tekhnika/library/2021/10/22/otkrytoe-uchebnoe-zanyatie-na-temu"
  },
  {
    "category": 2,
    "title": "Практические занятия по информатике для второго курса",
    "url": "https://nsportal.ru/npo-spo/informatika-i-vychislitelnaya-tekhnika/library/2021/10/22/prakticheskie-zanyatiya-po-ud"
  },
  {
    "category": 2,
    "title": "Практические занятия по информатике для первого курса",
    "url": "https://nsportal.ru/shkola/informatika-i-ikt/library/2021/10/22/prakticheskie-zanyatiya-po-ud-informatika-1-kurs-rsk"
  },
  {
    "category": 2,
    "title": "Рабочая программа по информатике для 8–9 классов",
    "url": "https://nsportal.ru/shkola/informatika-i-ikt/library/2014/12/25/rabochaya-programma-po-informatike-8-9"
  },
  {
    "category": 4,
    "title": "Классный час",
    "url": "https://nsportal.ru/shkola/klassnoe-rukovodstvo/library/2014/12/25/klassnyy-chas"
  },
  {
    "category": 4,
    "title": "Памятки по безопасности для группы СО-11",
    "url": "https://nsportal.ru/shkola/klassnoe-rukovodstvo/library/2014/12/25/pamyatki-bezopasnosti"
  },
  {
    "category": 4,
    "title": "План воспитательной работы группы А-35 на 2022/23 учебный год",
    "url": "https://nsportal.ru/shkola/klassnoe-rukovodstvo/library/2025/01/08/plan-vr-gr-a-35-22-23-u-g"
  },
  {
    "category": 4,
    "title": "План воспитательной работы группы СО-11 на 2021/22 учебный год",
    "url": "https://nsportal.ru/shkola/klassnoe-rukovodstvo/library/2025/01/08/plan-vr-gr-so-11-21-22-u-g"
  },
  {
    "category": 4,
    "title": "План воспитательной работы группы СО-21 на 2022/23 учебный год",
    "url": "https://nsportal.ru/shkola/klassnoe-rukovodstvo/library/2025/01/08/plan-vr-gr-so-21-22-23-u-g"
  },
  {
    "category": 4,
    "title": "Сайты для учащихся и родителей",
    "url": "https://nsportal.ru/shkola/materialy-dlya-roditelei/library/2014/12/25/sayty-dlya-uchashchikhsya-i-roditeley"
  },
  {
    "category": 4,
    "title": "Выступления на заседаниях комиссии и конкурсе «Учитель года»",
    "url": "https://nsportal.ru/shkola/materialy-k-attestatsii/library/2014/12/15/moi-vystupleniya"
  },
  {
    "category": 4,
    "title": "Обратная связь и профориентация в строительном колледже",
    "url": "https://nsportal.ru/npo-spo/obrazovanie-i-pedagogika/library/2021/10/22/obratnaya-svyaz"
  },
  {
    "category": 0,
    "title": "Рабочая программа по физике для 7 класса",
    "url": "https://nsportal.ru/shkola/fizika/library/2013/12/02/moi-rabochie-programmy-po-fizike"
  },
  {
    "category": 0,
    "title": "Импульс тела — урок в 9 классе",
    "url": "https://nsportal.ru/shkola/fizika/library/2014/12/25/impuls-tela-urok-v-9-klasse"
  },
  {
    "category": 0,
    "title": "Материалы по физике для одарённых детей",
    "url": "https://nsportal.ru/shkola/fizika/library/2014/12/25/materialy-dlya-odarennykh-detey-po-fizike"
  },
  {
    "category": 0,
    "title": "Помощь ученикам с трудностями в физике",
    "url": "https://nsportal.ru/shkola/fizika/library/2014/12/25/materialy-dlya-slabo-uspevayushchikh-i-odarennykh-detey-po-fizike"
  },
  {
    "category": 0,
    "title": "Рекомендации по организации самостоятельной работы студентов РТЭК",
    "url": "https://nsportal.ru/shkola/fizika/library/2017/12/05/metodicheskie-rekomendatsii-po-organizatsii-i-vypolneniyu"
  },
  {
    "category": 0,
    "title": "Условия плавания тел — опыт работы и открытый урок",
    "url": "https://nsportal.ru/shkola/fizika/library/2015/12/08/opyt-raboty-i-otkrytyy-urok-na-temu-usloviya-plavaniya-tel"
  },
  {
    "category": 0,
    "title": "Программа кружка по физике для 7 класса",
    "url": "https://nsportal.ru/shkola/fizika/library/2014/12/25/programma-kruzhka-po-fizike-7"
  },
  {
    "category": 0,
    "title": "Программа кружка по физике для 8 класса",
    "url": "https://nsportal.ru/shkola/fizika/library/2014/12/25/programmy-kruzhkov-po-fizike"
  },
  {
    "category": 0,
    "title": "Программа кружка по физике для 9 класса",
    "url": "https://nsportal.ru/shkola/fizika/library/2014/12/25/programma-kruzhka-po-fizike-9-klass"
  },
  {
    "category": 0,
    "title": "Рабочая программа по физике для 8 класса",
    "url": "https://nsportal.ru/shkola/fizika/library/2014/12/25/rabochaya-programma-po-fizike-8"
  },
  {
    "category": 0,
    "title": "Рабочая программа по физике для 9 класса",
    "url": "https://nsportal.ru/shkola/fizika/library/2014/12/25/rabochaya-programma-po-fizike-9"
  },
  {
    "category": 0,
    "title": "Рабочие программы для Ростовского торгово-экономического колледжа",
    "url": "https://nsportal.ru/shkola/fizika/library/2017/10/11/rabochie-programmy-dlya-rostovskogo-torgovo-ekonomicheskogo"
  },
  {
    "category": 0,
    "title": "Изменение агрегатных состояний вещества",
    "url": "https://nsportal.ru/shkola/fizika/library/2013/12/14/urok-povtorenie-na-temu-izmenenie-agregatnykh-sostoyaniy"
  }
];

const albums = [
  {
    "title": "РСК, РТЭК, школа № 1",
    "url": "https://nsportal.ru/albom/2014/12/15/arutyunyan-olga-viktorovna/shkolnye-fotografii"
  },
  {
    "title": "Мои учебники и учебные пособия",
    "url": "https://nsportal.ru/albom/2021/10/23/moi-uchebniki-i-uchebnye-posobiya"
  },
  {
    "title": "Занятия в кружках",
    "url": "https://nsportal.ru/albom/2024/12/22/rabota-v-kruzhkah-po-prepodavaemoy-distsipline"
  },
  {
    "title": "Мои фото",
    "url": "https://nsportal.ru/albom/2013/02/22/arutyunyan-olga-viktorovna/moi-foto"
  },
  {
    "title": "Дипломы педагога и курсы повышения квалификации",
    "url": "https://nsportal.ru/albom/2014/12/17/arutyunyan-olga-viktorovna/diplomy-pedagoga-podgotovivshego-pobediteley"
  },
  {
    "title": "Благодарности",
    "url": "https://nsportal.ru/albom/2024/12/23/blagodarnosti"
  },
  {
    "title": "Дипломы моих студентов и учеников",
    "url": "https://nsportal.ru/albom/2014/12/15/arutyunyan-olga-viktorovna/diplomy-pobediteley-moikh-uchenikov"
  },
  {
    "title": "Некоторые главные  достижения",
    "url": "https://nsportal.ru/albom/2013/03/27/arutyunyan-olga-viktorovna/moi-dostizheniya"
  },
  {
    "title": "Классное руководство 2019-2024",
    "url": "https://nsportal.ru/albom/2024/12/22/klassnoe-rukovodstvo-2019-2024"
  }
];
