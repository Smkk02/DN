
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import "./App.css";
import "./components/WelcomeControls.css";
import SKIntro from "./components/SKIntro";
import "./components/ModernDialogs.css";
import EntranceGate from "./components/EntranceGate";
import metalLogo from "./assets/sk-metal-logo.png";

const SITE_VERSION = "1.0.2";

const navigation = [
  { id: "settings", label: "Настройки", icon: "settings" },
  { id: "faq", label: "FAQ", icon: "faq" },
  { id: "about", label: "О сайте", icon: "info" },
  { id: "profile", label: "Справка", icon: "info" }
];

const transitionLayers = [
  "transition-graphite",
  "transition-red",
  "transition-smoke",
  "transition-light"
];

const directions = [
  {
    id: "web", number: "01", title: "Веб-разработка",
    description: "Как создаются сайты и веб-приложения",
    keywords: "сайты html css javascript frontend backend react api",
    image: "https://images.cloudclusters.io/1817b254cc4e493b922c8146f3e17107/FFmpeg4.jpg",
    imageAlt: "Рабочее место разработчика с несколькими экранами и кодом",
    topics: [
      { id: "html", title: "HTML", summary: "Язык разметки, который задаёт структуру веб-страницы.", what: "HTML расшифровывается как HyperText Markup Language. Он описывает содержимое страницы: заголовки, абзацы, изображения, ссылки, формы и другие элементы. HTML не является языком программирования: он задаёт структуру документа.", purpose: "Браузер читает HTML и превращает его в дерево элементов, на основе которого отображает страницу.", uses: "Любые сайты и веб-приложения: от простой страницы до сложного интерфейса.", details: "Семантические элементы, атрибуты, вложенность, формы, доступность и корректная структура документа." },
      { id: "css", title: "CSS", summary: "Язык стилей, отвечающий за внешний вид и расположение элементов.", what: "CSS расшифровывается как Cascading Style Sheets. Он определяет цвета, размеры, шрифты, отступы, расположение блоков, адаптацию под экран и анимации интерфейса.", purpose: "Отделяет оформление от структуры страницы и позволяет создавать единый визуальный стиль.", uses: "Оформление сайтов, адаптивные интерфейсы, дизайн-системы и анимации.", details: "Селекторы, каскад, специфичность, Flexbox, Grid, media queries, переменные и transitions." },
      { id: "javascript", title: "JavaScript", summary: "Язык программирования, который добавляет сайтам поведение и интерактивность.", what: "JavaScript позволяет странице реагировать на действия пользователя, менять содержимое, обрабатывать данные и взаимодействовать с серверами.", purpose: "Делает веб-страницы интерактивными и обеспечивает логику клиентской части приложения.", uses: "Интерактивные сайты, веб-приложения, серверы на Node.js, автоматизация и инструменты разработчика.", details: "Переменные, функции, объекты, массивы, события, асинхронность, DOM и работа с API." },
      { id: "react", title: "React", summary: "Библиотека JavaScript для создания интерфейсов из компонентов.", what: "React помогает собирать интерфейс из независимых компонентов. Каждый компонент отвечает за отдельную часть экрана и может обновляться при изменении данных.", purpose: "Упрощает разработку крупных интерфейсов и повторное использование элементов.", uses: "Одностраничные приложения, личные кабинеты, панели управления и сложные веб-сервисы.", details: "Компоненты, props, state, события, хуки, маршрутизация и управление состоянием." },
      { id: "backend", title: "Backend", summary: "Серверная часть приложения, которая обрабатывает запросы и данные.", what: "Backend работает на сервере. Он принимает запросы от интерфейса, выполняет бизнес-логику, обращается к базе данных и возвращает результат.", purpose: "Обеспечивает работу аккаунтов, хранения данных, авторизации и серверных функций.", uses: "Сайты с регистрацией, интернет-магазины, API, социальные сервисы и мобильные приложения.", details: "Серверы, маршруты, базы данных, авторизация, безопасность, обработка ошибок и API." },
      { id: "api", title: "API", summary: "Правила, по которым разные программы обмениваются данными.", what: "API (Application Programming Interface) задаёт доступные операции и формат взаимодействия между программами. В вебе часто используется HTTP API, которое возвращает данные в формате JSON.", purpose: "Позволяет интерфейсу, серверу и внешним сервисам обмениваться информацией.", uses: "Авторизация, карты, платежи, погодные данные, интеграции и мобильные приложения.", details: "HTTP-методы, URL, заголовки, статусы ответов, JSON, REST и ключи доступа." }
    ]
  },
  {
    id: "code", number: "02", title: "Программирование",
    description: "Языки программирования и логика программ",
    keywords: "код python javascript java c c++ алгоритмы git",
    image: "https://cdn.prod.website-files.com/60742f6cabb8945a71074706/6202656674f50c4d75000351_computer-with-software-at-office-2021-08-27-22-39-07-utc.jpg",
    imageAlt: "Большие мониторы с исходным кодом",
    topics: [
      { id: "python", title: "Python", summary: "Универсальный язык с понятным синтаксисом.", what: "Python — высокоуровневый язык программирования. Его синтаксис сравнительно прост для чтения, поэтому он часто подходит для первого знакомства с программированием.", purpose: "Позволяет быстро создавать программы, автоматизировать задачи и работать с данными.", uses: "Автоматизация, анализ данных, искусственный интеллект, backend-разработка, научные вычисления и скрипты.", details: "Типы данных, условия, циклы, функции, модули, классы, исключения и виртуальные окружения." },
      { id: "javascript", title: "JavaScript", summary: "Основной язык интерактивности в браузере.", what: "JavaScript — динамический язык программирования, который выполняется в браузерах и вне браузера, например в среде Node.js.", purpose: "Управляет логикой интерфейсов и позволяет создавать приложения, работающие на разных платформах.", uses: "Frontend, backend, мобильные и настольные приложения, автоматизация.", details: "Типы, функции, объекты, массивы, замыкания, промисы, async/await и модули." },
      { id: "cpp", title: "C++", summary: "Компилируемый язык для производительных программ.", what: "C++ — язык общего назначения с поддержкой низкоуровневого управления памятью и объектно-ориентированного программирования.", purpose: "Даёт разработчику высокий контроль над ресурсами компьютера и производительностью.", uses: "Игровые движки, системное ПО, графика, встроенные системы и высокопроизводительные приложения.", details: "Типы, указатели, ссылки, классы, шаблоны, стандартная библиотека и управление памятью." },
      { id: "c", title: "C", summary: "Низкоуровневый язык, близкий к устройству компьютера.", what: "C — компилируемый процедурный язык, который позволяет напрямую работать с памятью и системными ресурсами.", purpose: "Используется там, где важны скорость, компактность и контроль над аппаратными ресурсами.", uses: "Операционные системы, драйверы, микроконтроллеры, системные библиотеки и встроенное ПО.", details: "Указатели, адреса памяти, структуры, функции, заголовочные файлы и компиляция." },
      { id: "java", title: "Java", summary: "Объектно-ориентированный язык для крупных приложений.", what: "Java — статически типизированный язык. Программы обычно компилируются в байт-код и выполняются виртуальной машиной Java (JVM).", purpose: "Позволяет создавать переносимые приложения и крупные серверные системы.", uses: "Корпоративные сервисы, backend, Android-разработка и серверная инфраструктура.", details: "Классы, интерфейсы, коллекции, обобщения, исключения, потоки и JVM." },
      { id: "kotlin", title: "Kotlin", summary: "Современный язык, тесно связанный с экосистемой Java.", what: "Kotlin — статически типизированный язык, который работает на JVM и взаимодействует с Java. Он поддерживает лаконичный синтаксис и безопасную работу с null.", purpose: "Помогает писать компактный и выразительный код, особенно в Android-проектах.", uses: "Android-приложения, серверные сервисы и мультиплатформенные проекты.", details: "Null safety, функции, классы данных, корутины, расширения и совместимость с Java." },
      { id: "rust", title: "Rust", summary: "Системный язык с акцентом на безопасность памяти.", what: "Rust — компилируемый язык, который использует систему владения и заимствования для контроля памяти без обязательного сборщика мусора.", purpose: "Позволяет создавать быстрые программы с сильными гарантиями безопасности памяти.", uses: "Системное программирование, сетевые сервисы, инструменты разработчика и WebAssembly.", details: "Ownership, borrowing, lifetimes, типы Result и Option, traits и Cargo." },
      { id: "go", title: "Go", summary: "Компилируемый язык для сетевых и серверных систем.", what: "Go (Golang) — статически типизированный язык с простым синтаксисом и встроенными средствами конкурентного выполнения.", purpose: "Упрощает создание быстрых серверных программ и сетевых инструментов.", uses: "Backend, облачная инфраструктура, микросервисы, CLI-инструменты и DevOps-системы.", details: "Горутины, каналы, интерфейсы, структуры, пакеты и обработка ошибок." },
      { id: "algorithms", title: "Алгоритмы", summary: "Последовательности действий для решения задач.", what: "Алгоритм — точное описание шагов, которые преобразуют входные данные в результат.", purpose: "Помогает оценивать эффективность программ и выбирать подходящий способ решения задачи.", uses: "Поиск, сортировка, обработка данных, маршрутизация и вычислительные задачи.", details: "Сложность O-нотации, массивы, списки, деревья, графы, поиск и сортировка." },
      { id: "git", title: "Git", summary: "Система контроля версий исходного кода.", what: "Git сохраняет историю изменений проекта и позволяет нескольким разработчикам работать над кодом параллельно.", purpose: "Помогает отслеживать изменения, возвращаться к предыдущим версиям и объединять работу.", uses: "Практически любая командная и индивидуальная разработка.", details: "Репозитории, commit, branch, merge, rebase, remote и pull request." }
    ]
  },
  {
    id: "networks", number: "04", title: "Сетевые технологии",
    description: "Как устроены сети и передача данных",
    keywords: "сети tcp ip dns dhcp маршрутизация vpn прокси интернет osint",
    image: "https://www.sistemdc.com/resources/uploads/fonpagebuilder/bg/teknik-destek-hizmetleri-bg-2.webp",
    imageAlt: "Центр мониторинга сетевой инфраструктуры с картой сети",
    topics: [
      { id: "tcpip", title: "TCP/IP", summary: "Набор протоколов, на котором работает интернет.", what: "TCP/IP — семейство сетевых протоколов, определяющих, как устройства адресуют, передают и получают данные в сети.", purpose: "Обеспечивает совместимую передачу данных между устройствами и сетями.", uses: "Интернет, локальные сети, серверы, приложения и сетевые устройства.", details: "IP-адресация, TCP, UDP, порты, пакеты и уровни сетевого взаимодействия." },
      { id: "dns", title: "DNS", summary: "Система, которая связывает доменные имена с сетевыми адресами.", what: "DNS (Domain Name System) — распределённая система имён. Она позволяет находить сетевые адреса по понятным человеку доменам.", purpose: "Избавляет пользователей и приложения от необходимости запоминать IP-адреса.", uses: "Открытие сайтов, электронная почта, обнаружение сервисов и внутренняя инфраструктура.", details: "Рекурсивные и авторитетные серверы, записи A, AAAA, CNAME, MX и DNS-кэш." },
      { id: "dhcp", title: "DHCP", summary: "Автоматическая выдача сетевых настроек устройствам.", what: "DHCP — протокол, с помощью которого устройство получает IP-адрес и другие параметры сети от DHCP-сервера.", purpose: "Упрощает подключение большого количества устройств и снижает число ошибок настройки.", uses: "Домашние роутеры, офисные сети, Wi-Fi и корпоративная инфраструктура.", details: "Аренда адреса, пул адресов, шлюз по умолчанию, DNS и резервирование." },
      { id: "routing", title: "Маршрутизация", summary: "Выбор пути, по которому пакеты проходят через сеть.", what: "Маршрутизация определяет, через какие сетевые узлы отправить пакет, чтобы он достиг нужной сети или устройства.", purpose: "Соединяет отдельные сети и обеспечивает передачу данных между ними.", uses: "Интернет-провайдеры, корпоративные сети, дата-центры и домашние маршрутизаторы.", details: "Таблицы маршрутизации, шлюзы, статические и динамические маршруты, BGP и OSPF." },
      { id: "vpn", title: "VPN и прокси", summary: "Технологии посредничества и защищённого сетевого соединения.", what: "VPN создаёт защищённый туннель между устройством и удалённой сетью. Прокси принимает запросы от клиента и передаёт их дальше от своего имени.", purpose: "VPN часто используют для защищённого удалённого доступа, а прокси — для посредничества и управления сетевыми запросами.", uses: "Удалённая работа, соединение филиалов, тестирование и управление доступом.", details: "Туннелирование, шифрование, маршруты, DNS, типы прокси и ограничения доверия к провайдеру." },
      { id: "osi", title: "Модель OSI", summary: "Модель из семи уровней для понимания сетевого взаимодействия.", what: "OSI — концептуальная модель, которая разделяет сетевое взаимодействие на семь уровней от физической передачи сигнала до прикладных протоколов.", purpose: "Помогает объяснять работу сетей и системно искать причины неполадок.", uses: "Обучение сетям, проектирование инфраструктуры и диагностика соединений.", details: "Физический, канальный, сетевой, транспортный, сеансовый, представления и прикладной уровни." }
    ]
  },
  {
    id: "privacy", number: "05", title: "Киберанонимность",
    description: "Приватность и защита личности в сети",
    keywords: "анонимность tor vpn прокси приватность личность браузер",
    image: "https://m.media-amazon.com/images/M/MV5BMTQzNDczNTYzN15BMl5BanBnXkFtZTgwMzczMzE2MjE%40._V1_.jpg",
    imageAlt: "Кадр из фильма Who Am I с человеком в маске в вагоне метро",
    topics: [
      { id: "tor", title: "Tor", summary: "Сеть для передачи трафика через несколько узлов.", what: "Tor — сеть, которая направляет соединение через несколько добровольных узлов, затрудняя прямое связывание пользователя с конечным сайтом.", purpose: "Помогает снизить возможность отслеживания сетевого маршрута и поддерживает доступ к onion-сервисам.", uses: "Защита приватности, обход сетевых ограничений там, где это законно, и доступ к onion-сервисам.", details: "Маршрутизация через узлы, цепочки соединений, onion-сервисы и ограничения модели анонимности." },
      { id: "vpn", title: "VPN", summary: "Зашифрованное соединение с удалённым VPN-сервером.", what: "VPN создаёт защищённый канал между устройством и VPN-сервером. Внешние сайты обычно видят адрес сервера, а не исходный адрес клиента.", purpose: "Защищает трафик в недоверенных сетях и позволяет подключаться к частным сетям.", uses: "Удалённая работа, корпоративный доступ и защита соединения в общественных Wi-Fi.", details: "Протоколы, шифрование, утечки DNS, доверие к оператору и различие между приватностью и полной анонимностью." },
      { id: "proxy", title: "Прокси", summary: "Промежуточный сервер между устройством и интернет-ресурсом.", what: "Прокси принимает запрос клиента и отправляет его целевому ресурсу. Он может фильтровать, кэшировать или перенаправлять трафик.", purpose: "Позволяет централизовать сетевой доступ и менять точку выхода запроса.", uses: "Корпоративные сети, тестирование сайтов, кэширование и фильтрация.", details: "HTTP-прокси, SOCKS, обратный прокси, журналирование и доверие к оператору." },
      { id: "browser", title: "Приватность браузера", summary: "Настройки и технологии, влияющие на сбор данных о пользователе.", what: "Браузер передаёт сайтам техническую информацию и хранит данные о сессиях. Настройки приватности помогают ограничивать ненужный сбор и хранение.", purpose: "Уменьшает объём данных, доступных сайтам и рекламным трекерам.", uses: "Повседневный веб-сёрфинг, работа с аккаунтами и защита личной информации.", details: "Cookies, разрешения сайтов, блокировка трекеров, изоляция сессий и обновления браузера." },
      { id: "passwords", title: "Пароли и менеджеры паролей", summary: "Безопасное создание и хранение учётных данных.", what: "Менеджер паролей хранит уникальные пароли в зашифрованном хранилище и помогает не использовать одну комбинацию на разных сайтах.", purpose: "Снижает последствия утечки пароля и упрощает безопасную авторизацию.", uses: "Личные аккаунты, рабочие сервисы и администрирование систем.", details: "Уникальные пароли, мастер-пароль, многофакторная защита и проверка утечек." },
      { id: "encryption", title: "Шифрование данных", summary: "Защита содержимого от чтения посторонними.", what: "Шифрование преобразует данные в форму, которую можно прочитать только при наличии соответствующего ключа.", purpose: "Защищает содержимое файлов, переписки и сетевого обмена.", uses: "Мессенджеры, диски, резервные копии, HTTPS и защищённые хранилища.", details: "Шифрование при передаче и хранении, ключи, сквозное шифрование и резервное восстановление." }
    ]
  },
  {
    id: "footprint", number: "06", title: "Цифровой след",
    description: "Данные, которые остаются после действий в сети",
    keywords: "osint цифровой след ip cookies метаданные fingerprinting поиск",
    image: "https://cdn.media.amplience.net/i/epammarketplace/digital_footprint_header_1?v=1191243471156",
    imageAlt: "Кадр из фильма Searching с цифровым расследованием на экране компьютера",
    topics: [
      { id: "ip", title: "IP-адрес", summary: "Сетевой адрес устройства или интерфейса.", what: "IP-адрес идентифицирует сетевой интерфейс в IP-сети и помогает доставлять пакеты к нужному адресу.", purpose: "Обеспечивает адресацию и обмен данными между устройствами.", uses: "Интернет-соединения, серверы, локальные сети и диагностика подключения.", details: "IPv4, IPv6, публичные и частные адреса, динамическая выдача и NAT." },
      { id: "cookies", title: "Cookies", summary: "Небольшие данные, которые сайт сохраняет в браузере.", what: "Cookies — записи, которые браузер хранит для сайта. Они могут поддерживать сессию, сохранять настройки и использоваться для аналитики.", purpose: "Помогают сайтам узнавать браузер в рамках последующих запросов.", uses: "Авторизация, корзины интернет-магазинов, настройки и аналитика.", details: "Сессионные и постоянные cookies, first-party, third-party, SameSite и срок хранения." },
      { id: "metadata", title: "Метаданные", summary: "Дополнительная информация о файлах и цифровых объектах.", what: "Метаданные описывают свойства другого объекта: время создания, формат, автора, устройство или параметры съёмки.", purpose: "Помогают системам организовывать данные, но иногда раскрывают больше информации, чем само содержимое.", uses: "Фотографии, документы, публикации, цифровые архивы и расследования по открытым источникам.", details: "EXIF, свойства документов, временные метки, авторство и удаление лишних данных перед публикацией." },
      { id: "fingerprint", title: "Browser fingerprinting", summary: "Определение браузера по совокупности его технических признаков.", what: "Fingerprinting объединяет характеристики браузера и устройства, например размер экрана, набор шрифтов и особенности графики, чтобы отличать одну конфигурацию от другой.", purpose: "Может использоваться для защиты от мошенничества, аналитики и отслеживания.", uses: "Антифрод-системы, аналитика и рекламные технологии.", details: "Canvas, WebGL, часовой пояс, язык, User-Agent и энтропия отпечатка." },
      { id: "osint", title: "OSINT", summary: "Сбор и анализ информации из открытых источников.", what: "OSINT (Open Source Intelligence) — метод получения и проверки сведений из общедоступных источников. Важная часть процесса — проверка происхождения и достоверности данных.", purpose: "Помогает находить связи между публичными сведениями и строить обоснованную картину событий.", uses: "Журналистика, исследование угроз, проверка фактов и анализ публичной инфраструктуры.", details: "Поисковые операторы, архивы, геолокация по открытым материалам, проверка источников и этические ограничения. Не предназначен для преследования частных лиц." },
      { id: "identity", title: "Цифровая идентичность", summary: "Совокупность аккаунтов и данных, связанных с человеком в сети.", what: "Цифровая идентичность складывается из профилей, публикаций, действий, идентификаторов и других данных, которые могут быть связаны между собой.", purpose: "Помогает понять, как онлайн-активность формирует представление о пользователе.", uses: "Авторизация, репутационные системы, персонализация и управление приватностью.", details: "Публичные профили, псевдонимы, корреляция данных, настройки видимости и управление аккаунтами." }
    ]
  },
  {
    id: "technology", number: "07", title: "Технологии",
    description: "Компьютеры, операционные системы и инфраструктура",
    keywords: "технологии linux windows серверы процессоры оборудование компьютеры",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1400&q=85",
    imageAlt: "Материнская плата и компьютерные компоненты",
    topics: [
      { id: "linux", title: "Linux", summary: "Семейство Unix-подобных операционных систем.", what: "Linux — ядро операционной системы, на основе которого созданы многочисленные дистрибутивы. Они объединяют ядро, системные утилиты и приложения.", purpose: "Даёт гибкую среду для настольных компьютеров, серверов и встроенных устройств.", uses: "Серверы, облака, суперкомпьютеры, разработка и сетевое оборудование.", details: "Дистрибутивы, файловая система, права доступа, процессы, пакеты, shell и systemd." },
      { id: "windows", title: "Windows", summary: "Операционная система Microsoft для ПК и серверов.", what: "Windows — семейство операционных систем с графическим интерфейсом, системными службами и широкой поддержкой программ и оборудования.", purpose: "Обеспечивает работу персональных компьютеров и корпоративных систем.", uses: "Домашние ПК, офисы, рабочие станции, игровые компьютеры и Windows Server.", details: "Файловая система, службы, учётные записи, реестр, PowerShell и обновления." },
      { id: "cpu", title: "Процессор", summary: "Основной вычислительный компонент компьютера.", what: "CPU выполняет инструкции программ, обрабатывает данные и координирует вычислительные операции.", purpose: "Выполняет основную часть общих вычислений в системе.", uses: "Компьютеры, серверы, смартфоны, игровые консоли и встроенные устройства.", details: "Ядра и потоки, тактовая частота, кэш, архитектура команд и энергопотребление." },
      { id: "memory", title: "Оперативная память", summary: "Быстрое временное хранилище данных для работающих программ.", what: "RAM хранит данные и инструкции, к которым процессору нужен быстрый доступ во время работы устройства. После отключения питания её содержимое обычно теряется.", purpose: "Позволяет одновременно запускать приложения и быстро переключаться между задачами.", uses: "Компьютеры, смартфоны, серверы и игровые системы.", details: "Объём, частота, пропускная способность, каналы памяти, DDR и виртуальная память." },
      { id: "servers", title: "Серверы", summary: "Компьютеры и программы, предоставляющие услуги другим устройствам.", what: "Сервер принимает запросы клиентов и предоставляет ресурсы: страницы, файлы, вычисления, базы данных или сетевые функции.", purpose: "Позволяет централизованно обслуживать пользователей и приложения.", uses: "Сайты, облачные платформы, корпоративные сети, хранилища и игровые сервисы.", details: "Процессоры, память, хранилища, виртуализация, резервирование и мониторинг." },
      { id: "virtualization", title: "Виртуализация", summary: "Запуск нескольких изолированных систем на одном физическом устройстве.", what: "Виртуализация создаёт программные версии вычислительных ресурсов. Гипервизор позволяет запускать виртуальные машины с отдельными операционными системами.", purpose: "Повышает эффективность оборудования и упрощает тестирование и управление инфраструктурой.", uses: "Дата-центры, облака, тестовые среды и серверная консолидация.", details: "Гипервизоры, виртуальные машины, контейнеры, снимки состояния и распределение ресурсов." }
    ]
  }
];

function TransitionEffect({ phase, onFinalLayer }) {
  if (phase !== "covering") return null;

  return (
    <div className="darknet-transition" aria-hidden="true">
      {transitionLayers.map((layer, index) => (
        <div
          key={layer}
          className={`transition-layer ${layer}`}
          style={{
            "--start-x": `${index * 25}vw`,
            animationDelay: `${index * 0.52}s`,
            zIndex: 10 - index
          }}
          onAnimationEnd={index === transitionLayers.length - 1 ? onFinalLayer : undefined}
        />
      ))}
      <div className="transition-logo">
        <img src={metalLogo} alt="" draggable="false" />
      </div>
    </div>
  );
}

function TransitionStyles() {
  return (
    <style>{`
      .darknet-transition{position:fixed;z-index:1000000;inset:0;overflow:hidden;pointer-events:all;isolation:isolate;background:#030303}
      .transition-layer{position:absolute;inset:0;width:100%;height:100%;transform:translateX(var(--start-x,0));will-change:transform;overflow:hidden;animation:darknet-sheet-leave 1.15s cubic-bezier(.76,0,.18,1) both}
      @keyframes darknet-sheet-leave{0%{transform:translateX(var(--start-x,0))}100%{transform:translateX(-105%)}}
      .transition-layer::after{content:"";position:absolute;top:0;right:0;width:2px;height:100%;background:rgba(255,255,255,.2);box-shadow:0 0 24px rgba(255,255,255,.12)}
      .transition-graphite{background:radial-gradient(ellipse at 30% 50%,rgba(90,90,90,.16),transparent 60%),linear-gradient(110deg,#242424,#151515 45%,#090909)}
      .transition-red{background:radial-gradient(ellipse at 75% 50%,rgba(111,19,32,.34),transparent 55%),linear-gradient(110deg,#250d12,#10090b 60%,#080808)}
      .transition-smoke{background:radial-gradient(ellipse at 25% 35%,rgba(105,105,105,.17),transparent 42%),radial-gradient(ellipse at 70% 75%,rgba(48,48,48,.5),transparent 55%),linear-gradient(120deg,#181818,#080808)}
      .transition-light{background:linear-gradient(108deg,#050505 0%,#111111 37%,#777777 48%,#f0f0f0 49%,#555555 50%,#111111 54%,#050505 100%)}
      .transition-logo{position:absolute;z-index:20;top:50%;left:50%;width:min(42vw,230px);aspect-ratio:1;pointer-events:none;transform:translate(-50%,-50%);animation:darknet-logo-approach 2.71s cubic-bezier(.2,.65,.25,1) both;will-change:transform,opacity,filter}
      .transition-logo img{display:block;width:100%;height:100%;object-fit:contain;user-select:none;-webkit-user-drag:none;filter:drop-shadow(0 0 18px rgba(255,255,255,.12)) drop-shadow(0 0 42px rgba(115,20,35,.18))}
      @keyframes darknet-logo-approach{0%{opacity:.18;transform:translate(-50%,-50%) scale(.28);filter:blur(7px)}24%{opacity:.72;transform:translate(-50%,-50%) scale(.56);filter:blur(2px)}52%{opacity:1;transform:translate(-50%,-50%) scale(.88);filter:blur(0)}76%{opacity:1;transform:translate(-50%,-50%) scale(1.18);filter:blur(0)}88%{opacity:.7;transform:translate(-50%,-50%) scale(1.32);filter:blur(2px)}100%{opacity:0;transform:translate(-50%,-50%) scale(1.48);filter:blur(12px)}}
      @media(max-width:600px){.transition-logo{width:min(58vw,230px)}}
      @media(prefers-reduced-motion:reduce){.transition-layer{animation-duration:.15s;animation-delay:0s!important}.transition-logo{animation-duration:.65s}}
    `}</style>
  );
}

function Icon({ name }) {
  const paths = {
    settings: <><path d="M10.1 2.8h3.8l.55 2.05a7.5 7.5 0 0 1 1.55.9l2.02-.62 1.9 3.3-1.48 1.53c.12.68.12 1.38 0 2.06l1.48 1.53-1.9 3.3-2.02-.62a7.5 7.5 0 0 1-1.55.9l-.55 2.05h-3.8l-.55-2.05a7.5 7.5 0 0 1-1.55-.9l-2.02.62-1.9-3.3 1.48-1.53a6.1 6.1 0 0 1 0-2.06L4.08 8.43l1.9-3.3L8 5.75a7.5 7.5 0 0 1 1.55-.9z"/><circle cx="12" cy="11" r="3.1"/></>,
    faq: <><path d="M5.2 4.2h13.6a2.2 2.2 0 0 1 2.2 2.2v8.1a2.2 2.2 0 0 1-2.2 2.2h-7.1l-4.9 3v-3.1a2.2 2.2 0 0 1-3.8-2.1V6.4a2.2 2.2 0 0 1 2.2-2.2z"/><path d="M9.6 9a2.45 2.45 0 1 1 4.2 1.75c-1.05 1.02-1.8 1.25-1.8 2.75"/><path d="M12 16.3h.01"/></>,
    info: <><path d="M12 2.8 20.8 7.5v9L12 21.2l-8.8-4.7v-9z"/><path d="M12 10.6v5.1"/><path d="M12 7.5h.01"/></>,
    user: <><circle cx="12" cy="8" r="3.35"/><path d="M4.6 20a7.4 7.4 0 0 1 14.8 0"/><path d="M7.1 18.1c1.3-1.1 3-1.7 4.9-1.7s3.6.6 4.9 1.7"/></>
  };

  return (
    <svg className={`icon-svg icon-${name}`} data-icon={name} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths[name]}
    </svg>
  );
}

function BackButton({ onClick }) {
  return <button className="page-back" onClick={onClick} aria-label="Вернуться назад">Назад</button>;
}

function ScreenHeading({ title, subtitle }) {
  return <div className="screen-heading"><h1>{title}</h1><p>{subtitle}</p></div>;
}

function SupportModal({ onClose }) {
  return (
    <div className="support-overlay" onClick={onClose}>
      <section className="support-modal" onClick={(event) => event.stopPropagation()} role="dialog" aria-modal="true" aria-labelledby="support-title">
        <button type="button" className="support-close" onClick={onClose} aria-label="Закрыть">×</button>
        <span className="modal-eyebrow">ЦЕНТР ПОМОЩИ</span>
        <h2 id="support-title">Поддержка</h2>
        <p>Канал связи с командой проекта пока готовится. Здесь появится возможность задать вопрос и получить помощь.</p>
        <button type="button" className="support-confirm" onClick={onClose}>Понятно</button>
      </section>
    </div>
  );
}

function WelcomeScreen({ onSupport, onEnter, introComplete, onIntroComplete }) {
  return <div className="welcome-screen">{introComplete ? <EntranceGate onEnter={onEnter} onSupport={onSupport}/> : <SKIntro onComplete={onIntroComplete}/>}</div>;
}

function Home({ onOpenDirection }) {
  const [search, setSearch] = useState("");
  const normalizedSearch = search.trim().toLocaleLowerCase("ru");
  const filteredDirections = useMemo(() => directions.filter((direction) => {
    const searchableText = [direction.title, direction.description, direction.keywords].join(" ").toLocaleLowerCase("ru");
    return searchableText.includes(normalizedSearch);
  }), [normalizedSearch]);

  return (
    <section className="home-screen">
      <div className="home-search">
        <svg className="search-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 4.2 4.2"/></svg>
        <input type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Поиск по направлениям" aria-label="Поиск по направлениям"/>
        {search && <button type="button" className="search-clear" onClick={() => setSearch("")} aria-label="Очистить поиск">×</button>}
      </div>

      <div className="home-heading">
        <span className="home-kicker">DARKNET / ОБУЧЕНИЕ</span>
        <h1>Направления</h1>
        <p>Выбери область технологий, которую хочешь изучить.</p>
      </div>

      <div className="direction-grid">
        {filteredDirections.map((direction) => (
          <button type="button" className={`direction-panel direction-${direction.id}`} key={direction.id} onClick={() => onOpenDirection(direction.id)} aria-label={`Открыть раздел ${direction.title}`}>
            <img className="direction-image" src={direction.image} alt={direction.imageAlt} loading={direction.number === "01" || direction.number === "02" ? "eager" : "lazy"}/>
            <span className="direction-shade" aria-hidden="true"/>
            <span className="direction-copy">
              <span className="direction-title">{direction.title}</span>
              <span className="direction-description">{direction.description}</span>
            </span>
          </button>
        ))}
      </div>

      {filteredDirections.length === 0 && <div className="search-empty"><p>По этому запросу ничего не найдено.</p></div>}
    </section>
  );
}

function DirectionPage({ direction, onOpenTopic }) {
  return (
    <section className="direction-page">
      <div className="direction-hero">
        <img src={direction.image} alt={direction.imageAlt}/>
        <div className="direction-hero-shade"/>
        <div className="direction-hero-copy">
          <h1>{direction.title}</h1>
          <p>{direction.description}</p>
        </div>
      </div>
      <div className="topic-area">
        <div className="topic-area-heading">
          <span className="home-kicker">МАТЕРИАЛЫ РАЗДЕЛА</span>
          <h2>Темы</h2>
          <p>Выбери тему, чтобы узнать, что она означает и где применяется.</p>
        </div>
        <div className="topic-grid">
          {direction.topics.map((topic) => (
            <button type="button" className="topic-card" key={topic.id} onClick={() => onOpenTopic(direction.id, topic.id)}>
              <span className="topic-card-title">{topic.title}</span>
              <span className="topic-card-summary">{topic.summary}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

function DirectionTopicPage({ direction, topic }) {
  return (
    <article className="content-screen topic-detail">
      <h1 className="topic-detail-title">{topic.title}</h1>
      <p className="topic-detail-lead">{topic.summary}</p>
      <div className="topic-explanation">
        <section className="topic-text-block">
          <h2>Что это</h2>
          <p>{topic.what}</p>
        </section>
        <section className="topic-text-block">
          <h2>Для чего нужно</h2>
          <p>{topic.purpose}</p>
        </section>
        <section className="topic-text-block">
          <h2>Где применяется</h2>
          <p>{topic.uses}</p>
        </section>
        <section className="topic-text-block">
          <h2>Основные понятия</h2>
          <p>{topic.details}</p>
        </section>
      </div>
    </article>
  );
}

function Settings({ motionEnabled, setMotionEnabled, compact, setCompact }) {
  return (
    <section className="content-screen settings-screen">
      <ScreenHeading title="Настройки" subtitle="Управление интерфейсом"/>
      <div className="settings-group">
        <div className="group-heading">ВНЕШНИЙ ВИД</div>
        <div className="setting-row"><div><strong>Анимации</strong><p>Плавные переходы между страницами</p></div><button className={`switch ${motionEnabled ? "enabled" : ""}`} onClick={() => setMotionEnabled(!motionEnabled)} role="switch" aria-checked={motionEnabled} aria-label="Анимации"><span/></button></div>
        <div className="setting-row"><div><strong>Компактный режим</strong><p>Уменьшенные отступы интерфейса</p></div><button className={`switch ${compact ? "enabled" : ""}`} onClick={() => setCompact(!compact)} role="switch" aria-checked={compact} aria-label="Компактный режим"><span/></button></div>
      </div>
      <div className="settings-group">
        <div className="group-heading">ИНФОРМАЦИЯ</div>
        <div className="update-panel">
          <div className="update-panel-top"><div className="update-icon"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20 7v5h-5"/><path d="M4.8 9a8 8 0 0 1 13.5-2L20 12"/><path d="M4 17v-5h5"/><path d="M19.2 15a8 8 0 0 1-13.5 2L4 12"/></svg></div><span className="update-status"><i/>Текущая версия</span></div>
          <div className="update-version-label">ВЕРСИЯ САЙТА</div><div className="update-version"><strong>{SITE_VERSION}</strong><span>VERSION</span></div><p className="update-description">Информация о текущей версии интерфейса</p>
        </div>
      </div>
    </section>
  );
}

const faqItems = [
  { question: "Что такое эта платформа?", answer: "Это образовательная площадка о программировании, веб-разработке, технологиях и цифровой безопасности." },
  { question: "Нужно ли уметь программировать?", answer: "Нет. Материалы рассчитаны в том числе на начинающих. Можно постепенно переходить от основ к более сложным темам." },
  { question: "Какие темы здесь изучаются?", answer: "Веб-разработка, языки программирования, сетевые технологии, приватность, цифровой след и устройство компьютеров." },
  { question: "Будут ли практические задания?", answer: "Платформа предусматривает практические материалы, задания и безопасные демонстрации принципов работы технологий." }
];

function FAQ() {
  const [opened, setOpened] = useState(null);
  return (
    <section className="content-screen">
      <ScreenHeading title="FAQ" subtitle="Ответы на основные вопросы"/>
      <div className="faq-list">{faqItems.map((item, index) => <div className={`faq-item ${opened === index ? "opened" : ""}`} key={item.question}><button className="faq-question" onClick={() => setOpened(opened === index ? null : index)} aria-expanded={opened === index}><strong>{item.question}</strong><span className="faq-plus">{opened === index ? "−" : "+"}</span></button>{opened === index && <p className="faq-answer">{item.answer}</p>}</div>)}</div>
    </section>
  );
}

function About() {
  return (
    <section className="content-screen">
      <ScreenHeading title="О сайте" subtitle="О проекте и его направлениях"/>
      <div className="about-block"><div className="about-symbol">D<span>N</span></div><p className="about-lead">Пространство для изучения технологий и понимания цифрового мира.</p><p className="about-description">Здесь собраны направления веб-разработки, программирования, сетевых технологий и цифровой приватности. Цель проекта — объяснять сложные вещи понятным языком и постепенно добавлять практические материалы.</p><div className="about-bottom"><span>ПРОГРАММИРОВАНИЕ</span><span>ТЕХНОЛОГИИ</span><span>БЕЗОПАСНОСТЬ</span></div></div>
    </section>
  );
}

function Profile() {
  return (
    <section className="content-screen help-screen">
      <ScreenHeading title="Справка" subtitle="Информация о создании проекта"/>

      <div className="help-content">
        <section className="help-section">
          <h2>О разработке</h2>
          <p>
            DARKNET разрабатывается с помощью мобильного редактора
            Editor. Весь процесс создания проекта выполняется
            непосредственно на iPhone.
          </p>
        </section>

        <section className="help-section">
          <h2>Технологии</h2>
          <p>
            В основе проекта используются React, Vite и JavaScript.
            Структура интерфейса создаётся с помощью компонентов React,
            а CSS отвечает за оформление, адаптацию под экраны
            и визуальные эффекты.
          </p>
        </section>

        <section className="help-section">
          <h2>Среда разработки</h2>
          <p>
            Проект создаётся и проверяется в мобильной среде.
            Для работы используются редактор кода, консоль
            и предпросмотр интерфейса. Это эксперимент по созданию
            полноценного веб-приложения без использования компьютера.
          </p>
        </section>

        <section className="help-section">
          <h2>О проекте</h2>
          <p>
            DARKNET находится в разработке. Содержание разделов
            и образовательные материалы будут постепенно
            дополняться и расширяться.
          </p>
        </section>
      </div>

      <div className="help-footer">
        <img src={metalLogo} alt="SK" draggable="false" />
        <p>Спасибо за внимание</p>
      </div>
    </section>
  );
}

function Snowfall() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const context = canvas.getContext("2d", { alpha: true });
    if (!context) return undefined;

    let width = 0;
    let height = 0;
    let frame = 0;
    let lastTime = 0;
    let flakes = [];
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const createFlake = (initial = false) => ({
      x: Math.random() * width,
      y: initial ? Math.random() * height : -8,
      radius: 0.65 + Math.random() * 1.65,
      speed: 15 + Math.random() * 27,
      drift: (Math.random() - 0.5) * 13,
      phase: Math.random() * Math.PI * 2,
      opacity: 0.18 + Math.random() * 0.38
    });

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      const count = width < 600 ? 48 : 86;
      flakes = Array.from({ length: count }, () => createFlake(true));
      draw();
    };

    const draw = () => {
      context.clearRect(0, 0, width, height);
      for (const flake of flakes) {
        context.beginPath();
        context.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);
        context.fillStyle = `rgba(235, 241, 248, ${flake.opacity})`;
        context.fill();
      }
    };

    const animate = (time) => {
      if (!lastTime) lastTime = time;
      const delta = Math.min((time - lastTime) / 1000, 0.04);
      lastTime = time;
      context.clearRect(0, 0, width, height);
      for (const flake of flakes) {
        flake.phase += delta * 0.45;
        flake.y += flake.speed * delta;
        flake.x += (flake.drift + Math.sin(flake.phase) * 5) * delta;
        if (flake.y > height + 8) Object.assign(flake, createFlake());
        if (flake.x < -8) flake.x = width + 8;
        if (flake.x > width + 8) flake.x = -8;
        context.beginPath();
        context.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);
        context.fillStyle = `rgba(235, 241, 248, ${flake.opacity})`;
        context.fill();
      }
      frame = window.requestAnimationFrame(animate);
    };

    const onVisibilityChange = () => {
      if (document.hidden) {
        window.cancelAnimationFrame(frame);
      } else if (!reducedMotion) {
        lastTime = 0;
        frame = window.requestAnimationFrame(animate);
      }
    };

    resize();
    window.addEventListener("resize", resize, { passive: true });
    document.addEventListener("visibilitychange", onVisibilityChange);
    if (!reducedMotion) frame = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, []);

  return <canvas ref={canvasRef} className="snowfall-canvas" aria-hidden="true"/>;
}

function App() {
  const [active, setActive] = useState("home");
  const [entered, setEntered] = useState(false);
  const [introComplete, setIntroComplete] = useState(false);
  const [motionEnabled, setMotionEnabled] = useState(true);
  const [compact, setCompact] = useState(false);
  const [supportOpen, setSupportOpen] = useState(false);
  const [transitionPhase, setTransitionPhase] = useState("idle");

  const completeIntro = useCallback(() => setIntroComplete(true), []);

  const navigate = (page) => {
    if (!entered || transitionPhase !== "idle") return;
    setActive(page);
    window.scrollTo({ top: 0, behavior: motionEnabled ? "smooth" : "auto" });
  };

  const openDirection = (id) => navigate(`direction:${id}`);
  const openDirectionTopic = (directionId, topicId) => navigate(`topic:${directionId}:${topicId}`);

  const unlock = (mode) => {
    if (entered || transitionPhase !== "idle") return;
    if (mode === "pc" || mode === "phone") document.documentElement.dataset.deviceMode = mode;
    setSupportOpen(false);
    setActive("home");
    setEntered(true);
    setTransitionPhase("covering");
  };

  const finishTransition = (event) => {
    if (event.target !== event.currentTarget) return;
    window.scrollTo({ top: 0, behavior: "auto" });
    setTransitionPhase("idle");
  };

  const renderScreen = () => {
    if (active.startsWith("direction:")) {
      const directionId = active.split(":")[1];
      const direction = directions.find((item) => item.id === directionId);
      return direction ? <DirectionPage direction={direction} onOpenTopic={openDirectionTopic}/> : <Home onOpenDirection={openDirection}/>;
    }

    if (active.startsWith("topic:")) {
      const [, directionId, topicId] = active.split(":");
      const direction = directions.find((item) => item.id === directionId);
      const topic = direction?.topics.find((item) => item.id === topicId);
      return direction && topic ? <DirectionTopicPage direction={direction} topic={topic}/> : <Home onOpenDirection={openDirection}/>;
    }

    switch (active) {
      case "settings": return <Settings motionEnabled={motionEnabled} setMotionEnabled={setMotionEnabled} compact={compact} setCompact={setCompact}/>;
      case "faq": return <FAQ/>;
      case "about": return <About/>;
      case "profile": return <Profile/>;
      default: return <Home onOpenDirection={openDirection}/>;
    }
  };

  const isHome = active === "home";
  const isTopicPage = active.startsWith("topic:");
  const backTarget = isTopicPage ? `direction:${active.split(":")[1]}` : "home";

  return (
    <main className={["app-shell", compact ? "compact-mode" : "", entered ? "is-unlocked" : "is-locked"].join(" ")}>
      <TransitionStyles/>
      {entered && <Snowfall/>}
      {entered && (
        <header className="topbar">
          <button className="brand" onClick={() => navigate("home")} aria-label="На главную">
            <img
              src={metalLogo}
              alt="SK"
              draggable="false"
              style={{
                width: "46px",
                height: "46px",
                objectFit: "contain",
                display: "block"
              }}
            />
          </button>
          {!isHome && <BackButton onClick={() => navigate(backTarget)} />}
        </header>
      )}
      {!entered ? <WelcomeScreen onSupport={() => setSupportOpen(true)} onEnter={unlock} introComplete={introComplete} onIntroComplete={completeIntro}/> : <div key={active} className={`page-content ${motionEnabled ? "motion-enabled" : "motion-disabled"}`}>{renderScreen()}</div>}
      {entered && <nav className="bottom-dock dock-enabled" aria-label="Основная навигация">{navigation.map((item) => <button key={item.id} type="button" data-nav={item.id} className={`dock-item dock-item-${item.id} ${active === item.id ? "active" : ""}`} onClick={() => navigate(item.id)} aria-current={active === item.id ? "page" : undefined}><span className="dock-icon"><Icon name={item.icon}/></span><span className="dock-label">{item.label}</span></button>)}</nav>}
      {supportOpen && !entered && <SupportModal onClose={() => setSupportOpen(false)}/>}
      <TransitionEffect phase={transitionPhase} onFinalLayer={finishTransition}/>
    </main>
  );
}

export default App;
