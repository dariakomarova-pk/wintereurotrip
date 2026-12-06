import React, { useState, useEffect, useMemo, useRef } from 'react';
import { ArrowUpRight, Copy, Check, X, ChevronLeft, ChevronRight } from 'lucide-react';

// Данные маршрута по дням (без блока чек-листа брони)
const DAYS_DATA = [
  {
    id: '30-dec',
    shortLabel: '30 дек (Ср)',
    fullDate: '30 декабря, среда',
    route: 'Дортмунд → Амстердам (через Эссен)',
    subtitle: 'Опциональный заезд в Эссен (~35 минут от Дортмунда)',
    locations: [
      {
        id: 'zollverein',
        order: 1,
        title: 'Шахта Цольферайн (Zeche Zollverein)',
        city: 'Эссен',
        optional: true,
        timeHint: 'По пути',
        image: 'images/zollverein.jpg',
        what: 'Монументальный индустриальный комплекс угольной шахты эпохи Баухаус и объект Всемирного наследия ЮНЕСКО.',
        why: 'Выглядит как декорации к футуристическому фильму — гигантские ржавые конструкции, красные башни и огромный оранжевый эскалатор. Зимой здесь часто заливают каток вдоль коксовых печей.',
        links: [
          { type: 'site', label: 'Сайт', url: 'https://www.zollverein.de/' },
          { type: 'map', label: 'Карты', q: 'Zeche Zollverein, Essen', url: 'https://www.google.com/maps/place//data=!4m2!3m1!19sChIJiZ9p4O7nuEcRGmxbuL9Y9Xg' }
        ]
      },
      {
        id: 'red-dot',
        order: 2,
        title: 'Red Dot Design Museum',
        city: 'Эссен',
        optional: true,
        timeHint: '11:00 – 18:00',
        image: 'images/red-dot.jpg',
        what: 'Крупнейший в мире музей современного промышленного дизайна в бывшей котельной шахты Цольферайн (реконструкция Нормана Фостера).',
        why: 'Около 2000 лучших гаджетов, мебели, транспорта и предметов быта со всего мира — и почти всё можно трогать руками! Открыт 30 декабря с 11:00 до 18:00.',
        links: [
          { type: 'site', label: 'Сайт', url: 'https://www.red-dot-design-museum.de/' },
          { type: 'map', label: 'Карты', q: 'Red Dot Design Museum, Essen', url: 'https://www.google.com/maps/place//data=!4m2!3m1!19sChIJiZ9p4O7nuEcR4kf3P0UR3MA' },
          { type: 'insta', label: 'Instagram', url: 'https://www.instagram.com/reddotdesignmuseum/' }
        ]
      }
    ]
  },
  {
    id: '31-dec',
    shortLabel: '31 дек (Чт)',
    fullDate: '31 декабря, четверг',
    route: 'Амстердам',
    subtitle: 'Предновогодний променад, огни каналов и встреча Нового года',
    locations: [
      {
        id: 'jordaan-9-streets',
        order: 3,
        title: '«9 улочек» (De Negen Straatjes) и район Йордан',
        city: 'Амстердам',
        optional: false,
        timeHint: 'Днём',
        image: 'images/jordaan.jpg',
        what: 'Самые открыточные кварталы в поясе каналов с узкими мостиками, винтажными лавками, концепт-сторами и уютными кафе.',
        why: 'Идеально для предновогоднего бранча и неспешного променада. Обязательно попробовать oliebollen — традиционные новогодние голландские пончики с сахарной пудрой из уличных киосков.',
        links: [
          { type: 'site', label: 'Гид по 9 улочкам', url: 'http://www.de9straatjes.nl/' },
          { type: 'map', label: 'Карта: 9 улочек', q: 'De Negen Straatjes, Amsterdam', url: 'https://www.google.com/maps/place//data=!4m2!3m1!19sChIJE2ABp8MJxkcRLPM1iYnuoIA' },
          { type: 'map', label: 'Карта: Йордан', q: 'Jordaan, Amsterdam', url: 'https://www.google.com/maps/place//data=!4m2!3m1!19sChIJf-GU6NoJxkcRHOqk5aT6MoY' },
          { type: 'insta', label: 'Instagram', url: 'https://www.instagram.com/de9straatjes/' }
        ]
      },
      {
        id: 'light-festival',
        order: 4,
        title: 'Amsterdam Light Festival (Фестиваль света)',
        city: 'Амстердам',
        optional: false,
        timeHint: '16:30 – 21:00',
        image: 'images/light-festival.jpg',
        what: 'Ежегодный фестиваль световых арт-инсталляций современных художников вдоль каналов и на воде (маршрут ~4,5 км).',
        why: 'Город превращается в ночную галерею под открытым небом. Можно пройти пешком по набережным или взять тёплый кораблик. Важно: 31 декабря работает с 16:30 только до 21:00!',
        links: [
          { type: 'site', label: 'Сайт и маршрут', url: 'https://amsterdamlightfestival.com/' },
          { type: 'map', label: 'Карты', q: 'Amsterdam Light Festival, Amsterdam', url: 'https://www.google.com/maps/place//data=!4m2!3m1!19sChIJgWwiUlUJxkcRtKLZPO92VRI' },
          { type: 'insta', label: 'Instagram', url: 'https://www.instagram.com/amsterdamlightfestival/' }
        ]
      },
      {
        id: 'museumplein-nye',
        order: 5,
        title: 'Встреча Нового года на Museumplein',
        city: 'Амстердам',
        optional: false,
        timeHint: 'К 22:30 – 00:00',
        image: 'images/museumplein.jpg',
        what: 'Главная новогодняя площадь Амстердама перед Рейксмюсеумом со свето-лазерным и пиротехническим шоу Electric Fireworks.',
        why: 'В Нидерландах запрещены частные фейерверки, поэтому весь город собирается здесь ради масштабного шоу с обратным отсчётом и музыкой (приходить лучше к 22:30–23:00).',
        links: [
          { type: 'site', label: 'Сайт', url: 'https://www.museumplein.nl/' },
          { type: 'map', label: 'Карты', q: 'Museumplein, Amsterdam', url: 'https://www.google.com/maps/place//data=!4m2!3m1!19sChIJ8fHAr5oJxkcRYbV0gKUKxfk' }
        ]
      }
    ]
  },
  {
    id: '01-jan',
    shortLabel: '1 янв (Пт)',
    fullDate: '1 января, пятница',
    route: 'Амстердам',
    subtitle: 'Современное искусство, паром через реку Эй и стрит-арт на севере',
    locations: [
      {
        id: 'stedelijk-kusama',
        order: 6,
        title: 'Музей Стеделейк: ретроспектива Яёи Кусамы',
        city: 'Амстердам',
        optional: false,
        timeHint: '10:00 – 18:00',
        image: 'images/stedelijk-kusama.jpg',
        what: 'Главный музей современного искусства и дизайна в Амстердаме («здание-ванна» на Музейной площади).',
        why: 'Грандиозная ретроспектива Яёи Кусамы — 70 лет творчества, легендарные зеркальные комнаты бесконечности, скульптуры в горошек и новые инсталляции. Открыт 1 января с 10:00 до 18:00.',
        links: [
          { type: 'site', label: 'Сайт выставки', url: 'https://www.stedelijk.nl/en/exhibitions/yayoi-kusama-en' },
          { type: 'map', label: 'Карты', q: 'Stedelijk Museum Amsterdam', url: 'https://www.google.com/maps/place//data=!4m2!3m1!19sChIJKzDpZ-UJxkcR6tvKHK2aPOw' },
          { type: 'insta', label: 'Instagram', url: 'https://www.instagram.com/stedelijkmuseum/' }
        ]
      },
      {
        id: 'ndsm-straat',
        order: 7,
        title: 'Паром в район NDSM и музей стрит-арта STRAAT',
        city: 'Амстердам',
        optional: false,
        timeHint: '10:00 – 17:00',
        image: 'images/straat.jpg',
        what: 'Бывшая судоверфь на северном берегу реки Эй (бесплатный паром от Central Station идёт 15 мин) и гигантский музей уличного искусства в ангаре 8000 м².',
        why: 'Контраст с открыточным центром: индустриальные краны, граффити-кварталы, модные бары у воды и больше 180 монументальных муралов внутри STRAAT (1 января открыт с 10:00 до 17:00).',
        links: [
          { type: 'site', label: 'Сайт STRAAT', url: 'https://straatmuseum.com/' },
          { type: 'site', label: 'Сайт NDSM', url: 'http://www.ndsm.nl/' },
          { type: 'map', label: 'Карты', q: 'STRAAT Museum, NDSM, Amsterdam', url: 'https://www.google.com/maps/place//data=!4m2!3m1!19sChIJWyBBSNQJxkcRg0yZycbgw-k' },
          { type: 'insta', label: 'Instagram', url: 'https://www.instagram.com/straatmuseum/' }
        ]
      },
      {
        id: 'eye-film',
        order: 8,
        title: 'Музей кино Eye (Eye Filmmuseum)',
        city: 'Амстердам',
        optional: false,
        timeHint: 'Вечер',
        image: 'images/eye.jpg',
        what: 'Футуристическое белое здание на набережной Северного Амстердама, похожее на космический корабль, посвящённое кинематографу.',
        why: 'Интерактивная экспозиция об истории кино в подвале, временные выставки и супер-видовой ресторан-бар с панорамными окнами на воду.',
        links: [
          { type: 'site', label: 'Сайт', url: 'https://www.eyefilm.nl/en' },
          { type: 'map', label: 'Карты', q: 'Eye Filmmuseum, Amsterdam', url: 'https://www.google.com/maps/place//data=!4m2!3m1!19sChIJ2eGVTbQJxkcRuT5BhGHEIrM' },
          { type: 'insta', label: 'Instagram', url: 'https://www.instagram.com/eyefilmmuseum/' }
        ]
      }
    ]
  },
  {
    id: '02-jan',
    shortLabel: '2 янв (Сб)',
    fullDate: '2 января, суббота',
    route: 'Амстердам → Роттердам → Брюгге',
    subtitle: 'Смелая архитектура Голландии днём и сказочный Брюгге вечером',
    locations: [
      {
        id: 'voorlinden',
        order: 9,
        title: 'Museum Voorlinden',
        city: 'Вассенар',
        optional: false,
        timeHint: 'Утро',
        image: 'images/voorlinden.jpg',
        what: 'Частный музей современного искусства в дюнах под Гаагой — светлый павильон посреди парка.',
        why: 'Гиперреалистичные скульптуры Рона Мьюека и «бассейн» Леандро Эрлиха, под водой которого можно ходить. Это одна из двух арт-остановок дня: выбираем Voorlinden или Depot Boijmans.',
        links: [
          { type: 'site', label: 'Сайт', url: 'http://www.voorlinden.nl/' },
          { type: 'map', label: 'Карты', q: 'Museum Voorlinden, Wassenaar', url: 'https://www.google.com/maps/place//data=!4m2!3m1!19sChIJEdU4eNG5xUcR73LfUY3FVcY' }
        ]
      },
      {
        id: 'depot-boijmans',
        order: 10,
        title: 'Depot Boijmans Van Beuningen',
        city: 'Роттердам',
        optional: false,
        timeHint: 'Утро / День',
        image: 'images/depot.jpg',
        what: 'Первое в мире открытое для публики фондохранилище музея — зеркальная «чаша» у Музейного парка Роттердама.',
        why: 'Зеркальный атриум с парящими лестницами и стеклянными витринами, а на крыше — берёзовая роща и смотровая площадка. Удобнее, если едем сразу в центр Роттердама. Альтернатива — Voorlinden.',
        links: [
          { type: 'site', label: 'Сайт', url: 'https://www.boijmans.nl/depot' },
          { type: 'map', label: 'Карты', q: 'Depot Boijmans Van Beuningen, Rotterdam', url: 'https://www.google.com/maps/place//data=!4m2!3m1!19sChIJO92km581xEcRVv_uxle7wow' },
          { type: 'insta', label: 'Instagram', url: 'https://www.instagram.com/boijmans/' }
        ]
      },
      {
        id: 'markthal',
        order: 11,
        title: 'Markthal',
        city: 'Роттердам',
        optional: false,
        timeHint: 'Обед',
        image: 'images/markthal.jpg',
        what: 'Гигантская жилая арка с крытым гастрорынком внутри.',
        why: 'Под сводом — самое большое в мире потолочное панно «Рог изобилия», а внизу десятки прилавков и кафе. Идеальное место для обеда.',
        links: [
          { type: 'map', label: 'Карты', q: 'Markthal, Rotterdam', url: 'https://www.google.com/maps/place//data=!4m2!3m1!19sChIJf27if1wzxEcRw_fCZOEpock' },
          { type: 'insta', label: 'Instagram', url: 'https://www.instagram.com/markthalrotterdam/' }
        ]
      },
      {
        id: 'cube-houses',
        order: 12,
        title: 'Кубические дома (Kubuswoningen)',
        city: 'Роттердам',
        optional: false,
        timeHint: 'После обеда',
        image: 'images/cubes.jpg',
        what: 'Квартал жёлтых домов-кубов, поставленных на угол под 45°, архитектор Пит Блом.',
        why: 'Прямо через дорогу от Markthal. Один из домов открыт как музей — можно зайти и посмотреть, как живут внутри наклонного куба.',
        links: [
          { type: 'site', label: 'Сайт', url: 'https://kubuswoning.nl/' },
          { type: 'map', label: 'Карты', q: 'Kubuswoningen, Rotterdam', url: 'https://www.google.com/maps/place//data=!4m2!3m1!19sChIJme9_VUMzxEcRvqXxlJ200FY' }
        ]
      },
      {
        id: 'bruges-evening',
        order: 13,
        title: 'Вечерний Брюгге: Рождественская ярмарка и Winter Glow',
        city: 'Брюгге',
        optional: false,
        timeHint: 'Вечер (до 23:30)',
        image: 'images/bruges-market.jpg',
        what: 'Средневековый фламандский город-сказка с каналами, пряничными домиками и праздничной иллюминацией.',
        why: 'Рождественские рынки на площади Маркт и Simon Stevinplein работают до 3 января включительно (в субботу до 23:30)! Успеваем застать глинтвейн, бельгийские вафли и вечернюю подсветку.',
        links: [
          { type: 'site', label: 'Winter Glow', url: 'https://www.visitbruges.be/en/winter-glow/christmas-markets' },
          { type: 'map', label: 'Карты', q: 'Markt, Brugge', url: 'https://www.google.com/maps/place//data=!4m2!3m1!19sChIJDUIewdBQw0cR902DyFrzoho' },
          { type: 'insta', label: 'Instagram', url: 'https://www.instagram.com/visitbruges/' }
        ]
      }
    ]
  },
  {
    id: '03-jan',
    shortLabel: '3 янв (Вс)',
    fullDate: '3 января, воскресенье',
    route: 'Брюгге → (Гент / Ахен) → Кёльн',
    subtitle: 'Утренние каналы без толп, дорога в Германию и шоколадный фонтан',
    locations: [
      {
        id: 'bruges-morning',
        order: 14,
        title: 'Утренний Брюгге: Маркт, Бург, каналы и Бегинаж',
        city: 'Брюгге',
        optional: false,
        timeHint: 'Выезд ~09:00',
        image: 'images/bruges-morning.jpg',
        what: 'Классический утренний маршрут по историческому центру Брюгге до прибытия туристических автобусов.',
        why: 'Пройтись от рыночной площади Маркт с башней Белфорт к площади Бург, заглянуть на набережную Розенхудскай и в тихий Бегинаж (дворик с белыми домиками XIII века). Выезд около 9:00.',
        links: [
          { type: 'map', label: 'Карта: Маркт', q: 'Markt, Brugge', url: 'https://www.google.com/maps/place//data=!4m2!3m1!19sChIJ3X8JDNBQw0cRboJw-O2qc6o' },
          { type: 'map', label: 'Карта: Бург', q: 'Burg, Brugge', url: 'https://www.google.com/maps/place//data=!4m2!3m1!19sChIJjSnBjM9Qw0cRFEWgrLOGujM' },
          { type: 'map', label: 'Карта: Бегинаж', q: 'Begijnhof, Brugge', url: 'https://www.google.com/maps/place//data=!4m2!3m1!19sChIJH7XA2txQw0cRK-buBeYdJl8' }
        ]
      },
      {
        id: 'ghent',
        order: 15,
        title: 'Гент: набережная Граслей и замок Гравенстен',
        city: 'Гент',
        optional: true,
        timeHint: 'Если выедем раньше',
        image: 'images/gent.jpg',
        what: 'Средневековый фламандский город в 40 минутах от Брюгге.',
        why: 'Набережная Граслей с гильдейскими домами и графский замок прямо в центре. Короткая остановка на кофе и прогулку, если выедем из Брюгге раньше 9:00. Альтернатива — Ахен.',
        googleSearches: [
          { label: 'Погуглить', query: 'Гент Бельгия что посмотреть' }
        ],
        links: [
          { type: 'site', label: 'Сайт', url: 'http://www.gent.be/' },
          { type: 'map', label: 'Карты', q: 'Graslei, Gent', url: 'https://www.google.com/maps/place//data=!4m2!3m1!19sChIJrUOUM-Fww0cRQFFNL6uZAAQ' }
        ]
      },
      {
        id: 'aachen',
        order: 16,
        title: 'Ахен: собор Карла Великого',
        city: 'Ахен',
        optional: true,
        timeHint: 'По пути в Кёльн',
        image: 'images/aachen.jpg',
        what: 'Древний имперский город прямо на границе Бельгии и Германии.',
        why: 'Собор Карла Великого — первый объект ЮНЕСКО в Германии — и знаменитые пряники Aachener Printen. Альтернатива — Гент.',
        googleSearches: [
          { label: 'Погуглить', query: 'Ахен Германия что посмотреть' }
        ],
        links: [
          { type: 'site', label: 'Сайт', url: 'http://www.aachen.de/' },
          { type: 'map', label: 'Карты', q: 'Aachener Dom, Aachen', url: 'https://www.google.com/maps/place//data=!4m2!3m1!19sChIJHRmKsHyZwEcRT0QOC64Oo2M' }
        ]
      },
      {
        id: 'cologne-chocolate',
        order: 17,
        title: 'Музей шоколада в Кёльне (Schokoladenmuseum)',
        city: 'Кёльн',
        optional: false,
        timeHint: 'К 15:30 (до 18:00)',
        image: 'images/chocolate.jpg',
        what: 'Интерактивный музей на полуострове на Рейне, построенный в форме корабля.',
        why: 'Настоящая мини-фабрика шоколада Lindt за стеклом, тропическая оранжерея с какао-деревьями и трёхметровый золотой шоколадный фонтан с вафлями. Работает до 18:00 — лучше быть к 15:30.',
        links: [
          { type: 'site', label: 'Сайт музея', url: 'https://www.schokoladenmuseum.de/en/' },
          { type: 'map', label: 'Карты', q: 'Schokoladenmuseum, Köln', url: 'https://www.google.com/maps/place//data=!4m2!3m1!19sChIJMQAB7LQlv0cRtfDva5AogLU' },
          { type: 'insta', label: 'Instagram', url: 'https://www.instagram.com/schokoladenmuseum_koeln/' }
        ]
      }
    ]
  },
  {
    id: '04-jan',
    shortLabel: '4 янв (Пн)',
    fullDate: '4 января, понедельник',
    route: 'Кёльн',
    subtitle: 'Готика, современная архитектура и самые живые кварталы города',
    locations: [
      {
        id: 'cologne-cathedral',
        order: 18,
        title: 'Кёльнский собор (Kölner Dom)',
        city: 'Кёльн',
        optional: false,
        timeHint: 'Утро (€12)',
        image: 'images/dom.jpg',
        what: 'Грандиозный готический собор высотой 157 метров, который строили больше 600 лет.',
        why: 'Внутри поражают масштаб сводов, витражи (включая пиксельный витраж Герхарда Рихтера) и золотой ларец волхвов. Можно подняться на южную башню (533 ступени) за панорамой города (€12).',
        links: [
          { type: 'site', label: 'Сайт', url: 'https://www.koelner-dom.de/' },
          { type: 'map', label: 'Карты', q: 'Kölner Dom, Köln', url: 'https://www.google.com/maps/place//data=!4m2!3m1!19sChIJLz2cNqUlv0cRxqnjljiR7Ck' },
          { type: 'insta', label: 'Instagram', url: 'https://www.instagram.com/koelnerdom_official/' }
        ]
      },
      {
        id: 'hohenzollern-bridge',
        order: 19,
        title: 'Мост Гогенцоллернов (Hohenzollernbrücke)',
        city: 'Кёльн',
        optional: false,
        timeHint: 'Днём / Закат',
        image: 'images/hohenzollern.jpg',
        what: 'Знаменитый арочный мост через Рейн прямо за собором, увешанный сотнями тысяч замочков.',
        why: 'С противоположного берега (район Дойц) открывается самый классический открыточный ракурс на мост и шпили Кёльнского собора, особенно на закате.',
        links: [
          { type: 'map', label: 'Карты', q: 'Hohenzollernbrücke, Köln', url: 'https://www.google.com/maps/place//data=!4m2!3m1!19sChIJBYVbfEhov0cR8QZkCAwSP6s' }
        ]
      },
      {
        id: 'kolumba-museum',
        order: 20,
        title: 'Музей Колумба (Kolumba)',
        city: 'Кёльн',
        optional: false,
        timeHint: '12:00 – 17:00',
        image: 'images/kolumba.jpg',
        what: 'Художественный музей архиепархии Кёльна, спроектированный швейцарским архитектором Петером Цумтором.',
        why: 'Архитектурный шедевр: здание из серого кирпича встроено в руины готической церкви. Внутри — тишина, игра света и диалог средневековых икон и современного искусства (по понедельникам открыт с 12:00 до 17:00).',
        links: [
          { type: 'site', label: 'Сайт', url: 'http://www.kolumba.de/' },
          { type: 'map', label: 'Карты', q: 'Kolumba, Köln', url: 'https://www.google.com/maps/place//data=!4m2!3m1!19sChIJlYtXVK4lv0cRNgWmALxVvkc' },
          { type: 'insta', label: 'Instagram', url: 'https://www.instagram.com/kolumbakoeln/' }
        ]
      },
      {
        id: 'belgisches-ehrenfeld',
        order: 21,
        title: 'Бельгийский квартал и Эренфельд',
        city: 'Кёльн',
        optional: false,
        timeHint: 'Вечер',
        image: 'images/belgisches.jpg',
        what: 'Два самых живых и нетуристических района Кёльна.',
        why: 'В Бельгийском квартале (вокруг Brüsseler Platz) — дизайнерские шоурумы, спешелти-кофейни и винные бары. В Эренфельде — бывшие фабрики, мощный стрит-арт, винтаж и ужин с кёльшем.',
        links: [
          { type: 'map', label: 'Бельгийский квартал', q: 'Brüsseler Platz, Köln', url: 'https://www.google.com/maps/place//data=!4m2!3m1!19sChIJdxtQNwQlv0cRfJAU0LGasGQ' },
          { type: 'map', label: 'Эренфельд', q: 'Ehrenfeld, Köln', url: 'https://www.google.com/maps/place//data=!4m2!3m1!19sChIJK9SDMK46v0cRtjCXyHdW5nQ' }
        ]
      }
    ]
  },
  {
    id: '05-jan',
    shortLabel: '5 янв (Вт)',
    fullDate: '5 января, вторник',
    route: 'Кёльн → Аэропорт ✈️',
    subtitle: 'Прощальная прогулка вдоль Рейна и вылет домой',
    locations: [
      {
        id: 'cologne-altstadt',
        order: 22,
        title: 'Старый город Кёльна (Altstadt) → Аэропорт ✈️',
        city: 'Кёльн',
        optional: false,
        timeHint: 'До вылета',
        image: 'images/altstadt.jpg',
        what: 'Исторический центр вдоль набережной Рейна с разноцветными узкими домиками на площади Фишмаркт и старинными пивными (Brauhaus).',
        why: 'Спокойная финальная прогулка, покупка сувениров (одеколона 4711 или горчицы), бокал свежего кёльша на дорожку — и выезд в аэропорт.',
        links: [
          { type: 'map', label: 'Карты', q: 'Fischmarkt, Köln', url: 'https://www.google.com/maps/place//data=!4m2!3m1!19sChIJXyVykKUlv0cRcNctSvxgJwU' }
        ]
      }
    ]
  }
];

const REACTION_TYPES = [
  { key: 'love', emoji: '🔥', label: 'Круто, хочу' },
  { key: 'maybe', emoji: '🤔', label: 'Под вопросом' }
];

const LINK_TYPE_LABEL = { site: 'Web', map: 'Map', insta: 'IG' };

// URL веб-приложения Google Apps Script (заканчивается на /exec).
// Пусто — голоса хранятся только в браузере каждого участника.
const VOTES_API = 'https://script.google.com/macros/s/AKfycbzLt38y3UK_ULDkQQkgEWEHqL8gAyeGDCIZHbheR0NEli9Uy6ERqq_QMhYPmehLJFtCkw/exec';

// На iPhone и iPad ссылки «Карты» открывают Apple Карты, на остальных — Google Карты
const IS_IOS =
  typeof navigator !== 'undefined' &&
  (/iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1));
const linkHref = (link) =>
  link.type === 'map' && link.q && IS_IOS ? `https://maps.apple.com/?q=${encodeURIComponent(link.q)}` : link.url;

const pad = (n) => String(n).padStart(2, '0');
const normName = (s) => String(s || '').trim().toLowerCase();
const plural = (n, [one, few, many]) => {
  const m10 = n % 10;
  const m100 = n % 100;
  if (m10 === 1 && m100 !== 11) return one;
  if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return few;
  return many;
};

// Глобальные стили: шрифт, фон, скрытый скроллбар
const GlobalStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Inter+Tight:wght@300;400;500;600&family=JetBrains+Mono:wght@400;500&display=swap');
    .font-grotesk { font-family: 'Inter Tight', 'Helvetica Neue', Helvetica, Arial, sans-serif; }
    .font-mono-ui { font-family: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace; }
    .no-scrollbar::-webkit-scrollbar { display: none; }
    .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
  `}</style>
);

// Маленькая моно-метка в стиле студийных сайтов: (01) LABEL
function Label({ children, className = '' }) {
  return (
    <span className={`font-mono-ui text-[11px] uppercase tracking-[0.08em] text-neutral-500 ${className}`}>
      {children}
    </span>
  );
}

// Фото карточки. image — путь к фото, пусто (плашка с городом)
// или массив { src, label } — тогда это галерея, которую листают свайпом или стрелками.
function LocationImage({ src, alt, city, order }) {
  const slides = (Array.isArray(src) ? src : [src])
    .map((item) => (typeof item === 'string' ? { src: item, label: '' } : item))
    .filter((item) => item && item.src);
  const [failed, setFailed] = useState({});
  const [index, setIndex] = useState(0);
  const trackRef = useRef(null);
  const visible = slides.filter((item) => !failed[item.src]);
  const isGallery = visible.length > 1;

  const goTo = (i) => {
    const track = trackRef.current;
    if (!track) return;
    const next = Math.max(0, Math.min(visible.length - 1, i));
    track.scrollTo({ left: next * track.clientWidth, behavior: 'smooth' });
  };

  const onScroll = () => {
    const track = trackRef.current;
    if (track && track.clientWidth) setIndex(Math.round(track.scrollLeft / track.clientWidth));
  };

  const onKeyDown = (e) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      goTo(index + 1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goTo(index - 1);
    }
  };

  if (visible.length === 0) {
    return (
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-neutral-200">
        <div className="flex h-full w-full flex-col justify-between bg-[#E6E4DE] p-5 transition-colors duration-500 group-hover:bg-[#DEDBD3]">
          <Label>{pad(order)}</Label>
          <span className="text-4xl leading-none font-light tracking-[-0.03em] text-neutral-900 sm:text-5xl">
            {city}
          </span>
        </div>
      </div>
    );
  }

  const arrowClass =
    'absolute top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center bg-[#F2F1ED]/90 text-neutral-900 backdrop-blur-sm transition hover:bg-[#F2F1ED] disabled:pointer-events-none disabled:opacity-0 sm:opacity-0 sm:group-hover:opacity-100 sm:focus-visible:opacity-100';

  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden bg-neutral-200">
      <div
        ref={trackRef}
        onScroll={isGallery ? onScroll : undefined}
        onKeyDown={isGallery ? onKeyDown : undefined}
        tabIndex={isGallery ? 0 : undefined}
        aria-roledescription={isGallery ? 'галерея' : undefined}
        aria-label={isGallery ? `${alt}: ${visible.map((v) => v.label).join(', ')}` : undefined}
        className="no-scrollbar flex h-full w-full snap-x snap-mandatory overflow-x-auto outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-inset"
      >
        {visible.map((item, i) => (
          <div key={item.src} className="relative h-full w-full shrink-0 snap-start overflow-hidden">
            <img
              src={item.src}
              alt={item.label ? `${alt} — ${item.label}` : alt}
              loading={i === 0 ? 'lazy' : 'eager'}
              draggable={false}
              onError={() => setFailed((prev) => ({ ...prev, [item.src]: true }))}
              className="h-full w-full object-cover grayscale-[35%] transition duration-700 ease-out group-hover:scale-[1.03] group-hover:grayscale-0"
            />
          </div>
        ))}
      </div>

      {isGallery && (
        <>
          <button
            type="button"
            onClick={() => goTo(index - 1)}
            disabled={index === 0}
            aria-label="Предыдущее фото"
            className={`${arrowClass} left-3`}
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => goTo(index + 1)}
            disabled={index >= visible.length - 1}
            aria-label="Следующее фото"
            className={`${arrowClass} right-3`}
          >
            <ChevronRight className="h-4 w-4" />
          </button>

          {/* Подпись текущего фото и переключатели */}
          <div className="pointer-events-none absolute right-3 bottom-3 left-3 flex items-end justify-between gap-3">
            <span className="bg-[#F2F1ED]/90 px-2.5 py-1.5 font-mono-ui text-[11px] uppercase tracking-[0.08em] text-neutral-900 backdrop-blur-sm">
              {visible[index]?.label}
              <span className="ml-2 text-neutral-500">
                {index + 1}/{visible.length}
              </span>
            </span>
            <div className="pointer-events-auto flex gap-1.5">
              {visible.map((item, i) => (
                <button
                  key={item.src}
                  type="button"
                  onClick={() => goTo(i)}
                  aria-label={`Показать: ${item.label || i + 1}`}
                  className="flex h-6 w-6 items-center justify-center"
                >
                  <span className={`block h-1.5 w-1.5 transition-colors ${i === index ? 'bg-white' : 'bg-white/45'}`} />
                </button>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default function App() {
  const [selectedDay, setSelectedDay] = useState('all');
  // Мои голоса: { [locationId]: { love: true } | { maybe: true } }
  const [userVotes, setUserVotes] = useState(() => {
    try {
      const saved = localStorage.getItem('eurotrip_2026_votes');
      const parsed = saved ? JSON.parse(saved) : {};
      // Миграция со старой версии: «Мастхэв» и «Точно идём» объединены в «Круто, хочу»
      const migrated = {};
      Object.entries(parsed).forEach(([id, v]) => {
        if (v.love || v.fire) migrated[id] = { love: true };
        else if (v.maybe) migrated[id] = { maybe: true };
      });
      return migrated;
    } catch {
      return {};
    }
  });
  const [voterName, setVoterName] = useState(() => {
    try {
      return localStorage.getItem('eurotrip_2026_voter_name') || '';
    } catch {
      return '';
    }
  });
  // Голоса всех участников из Google Таблицы: [{ name, location, reaction }]
  const [sharedVotes, setSharedVotes] = useState([]);
  const [syncState, setSyncState] = useState(VOTES_API ? 'loading' : 'off');
  const [nameDialog, setNameDialog] = useState(null); // { pending?: { locationId, reactionKey } }
  const [nameDraft, setNameDraft] = useState('');
  const [isSummaryOpen, setIsSummaryOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [copiedTitleId, setCopiedTitleId] = useState(null);
  const [copiedGroup, setCopiedGroup] = useState(false);
  const pendingRef = useRef(0);

  const isShared = Boolean(VOTES_API);

  useEffect(() => {
    try {
      localStorage.setItem('eurotrip_2026_votes', JSON.stringify(userVotes));
    } catch {
      // Игнорируем ошибки хранилища
    }
  }, [userVotes]);

  useEffect(() => {
    try {
      localStorage.setItem('eurotrip_2026_voter_name', voterName);
    } catch {
      // Игнорируем ошибки хранилища
    }
  }, [voterName]);

  // Закрытие окон по Esc
  useEffect(() => {
    if (!isSummaryOpen && !nameDialog) return;
    const onKey = (e) => {
      if (e.key !== 'Escape') return;
      setIsSummaryOpen(false);
      setNameDialog(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isSummaryOpen, nameDialog]);

  // ——— Синхронизация с Google Таблицей ———

  const callApi = async (params = {}) => {
    const query = new URLSearchParams({ ...params, t: String(Date.now()) }).toString();
    const res = await fetch(`${VOTES_API}?${query}`);
    const data = await res.json();
    if (!data || !data.ok || !Array.isArray(data.votes)) throw new Error('bad response');
    return data.votes;
  };

  const mineFrom = (votes, name) => {
    const key = normName(name);
    const mine = {};
    votes.forEach((v) => {
      if (normName(v.name) === key) mine[v.location] = { [v.reaction]: true };
    });
    return mine;
  };

  const applyServer = (votes, name) => {
    setSharedVotes(votes);
    if (name) setUserVotes(mineFrom(votes, name));
  };

  // Отправить голос; reaction = '' снимает голос
  const sendVote = async (name, locationId, reaction) => {
    pendingRef.current += 1;
    setSyncState('saving');
    try {
      const votes = await callApi({ action: 'vote', name, location: locationId, reaction });
      pendingRef.current -= 1;
      if (pendingRef.current === 0) {
        applyServer(votes, name);
        setSyncState('ok');
      }
    } catch {
      pendingRef.current -= 1;
      setSyncState('error');
    }
  };

  // Если в браузере остались голоса, а в таблице под этим именем пусто — отправляем их
  const uploadLocalIfNeeded = async (votes, name, local) => {
    const serverMine = mineFrom(votes, name);
    if (Object.keys(serverMine).length > 0 || Object.keys(local).length === 0) {
      applyServer(votes, name);
      return;
    }
    for (const [locationId, v] of Object.entries(local)) {
      await sendVote(name, locationId, v.love ? 'love' : 'maybe');
    }
  };

  const refresh = async (isFirst = false) => {
    if (!isShared || pendingRef.current > 0) return;
    try {
      const votes = await callApi();
      if (pendingRef.current > 0) return;
      if (isFirst && voterName.trim()) {
        await uploadLocalIfNeeded(votes, voterName.trim(), userVotes);
      } else {
        applyServer(votes, voterName.trim());
      }
      setSyncState('ok');
    } catch {
      setSyncState('error');
    }
  };

  // Первая загрузка, обновление раз в 30 секунд и при возврате на вкладку
  const refreshRef = useRef(refresh);
  refreshRef.current = refresh;
  useEffect(() => {
    if (!isShared) return;
    refreshRef.current(true);
    const timer = setInterval(() => refreshRef.current(), 30000);
    const onVisible = () => document.visibilityState === 'visible' && refreshRef.current();
    document.addEventListener('visibilitychange', onVisible);
    return () => {
      clearInterval(timer);
      document.removeEventListener('visibilitychange', onVisible);
    };
  }, [isShared]);

  // ——— Действия ———

  const applyReaction = (name, locationId, reactionKey) => {
    const current = userVotes[locationId] || {};
    const nextReaction = current[reactionKey] ? '' : reactionKey;

    // Реакции взаимоисключающие: либо «хочу», либо «под вопросом»
    setUserVotes((prev) => {
      const { [locationId]: _, ...rest } = prev;
      return nextReaction ? { ...rest, [locationId]: { [nextReaction]: true } } : rest;
    });

    if (isShared) {
      const key = normName(name);
      setSharedVotes((prev) => {
        const rest = prev.filter((v) => !(normName(v.name) === key && v.location === locationId));
        return nextReaction ? [...rest, { name, location: locationId, reaction: nextReaction }] : rest;
      });
      sendVote(name, locationId, nextReaction);
    }
  };

  const toggleReaction = (locationId, reactionKey) => {
    const name = voterName.trim();
    if (isShared && !name) {
      setNameDraft('');
      setNameDialog({ pending: { locationId, reactionKey } });
      return;
    }
    applyReaction(name, locationId, reactionKey);
  };

  const openNameDialog = () => {
    setNameDraft(voterName);
    setNameDialog({});
  };

  const submitName = async (e) => {
    e.preventDefault();
    const name = nameDraft.trim().slice(0, 40);
    if (!name) return;
    const pending = nameDialog && nameDialog.pending;
    const changed = normName(name) !== normName(voterName);
    setVoterName(name);
    setNameDialog(null);

    if (isShared && changed) {
      const local = userVotes;
      if (pending) {
        // Голос, ради которого спросили имя, учитываем сразу
        const cur = local[pending.locationId] || {};
        const next = { ...local };
        if (cur[pending.reactionKey]) delete next[pending.locationId];
        else next[pending.locationId] = { [pending.reactionKey]: true };
        setUserVotes(next);
        await uploadLocalIfNeeded(sharedVotes, name, next);
        return;
      }
      await uploadLocalIfNeeded(sharedVotes, name, local);
      return;
    }
    if (pending) applyReaction(name, pending.locationId, pending.reactionKey);
  };

  const resetAllVotes = async () => {
    const name = voterName.trim();
    const mine = Object.keys(userVotes);
    setUserVotes({});
    if (isShared && name) {
      const key = normName(name);
      setSharedVotes((prev) => prev.filter((v) => normName(v.name) !== key));
      for (const locationId of mine) {
        await sendVote(name, locationId, '');
      }
    }
  };

  const allLocations = useMemo(
    () =>
      DAYS_DATA.flatMap((day) =>
        day.locations.map((loc) => ({ ...loc, dayLabel: day.shortLabel, fullDate: day.fullDate }))
      ),
    []
  );

  const stats = useMemo(() => {
    let loveCount = 0;
    let maybeCount = 0;
    Object.values(userVotes).forEach((v) => {
      if (v.love) loveCount++;
      else if (v.maybe) maybeCount++;
    });
    return { loveCount, maybeCount, votedLocations: loveCount + maybeCount };
  }, [userVotes]);

  // Голоса всех по местам: { [locationId]: { love: [имена], maybe: [имена] } }
  const votesByLocation = useMemo(() => {
    const map = {};
    sharedVotes.forEach((v) => {
      if (!map[v.location]) map[v.location] = { love: [], maybe: [] };
      if (map[v.location][v.reaction]) map[v.location][v.reaction].push(v.name);
    });
    return map;
  }, [sharedVotes]);

  const participants = useMemo(() => {
    const seen = new Map();
    sharedVotes.forEach((v) => {
      const key = normName(v.name);
      if (!seen.has(key)) seen.set(key, v.name);
    });
    return [...seen.values()];
  }, [sharedVotes]);

  // Лидеры общего голосования по 🔥
  const leaders = useMemo(() => {
    return allLocations
      .map((loc) => ({ loc, love: (votesByLocation[loc.id]?.love || []).length }))
      .filter((x) => x.love > 0)
      .sort((a, b) => b.love - a.love || a.loc.order - b.loc.order)
      .slice(0, 5);
  }, [allLocations, votesByLocation]);

  const visibleDays = useMemo(() => {
    return DAYS_DATA.filter((day) => selectedDay === 'all' || day.id === selectedDay);
  }, [selectedDay]);

  // Текст для чата (Telegram / WhatsApp)
  const buildShareText = () => {
    const header = voterName.trim()
      ? `🚗 Мой выбор по маршруту 30.12 – 05.01 (${voterName.trim()}):`
      : `🚗 Мой выбор по маршруту 30.12 – 05.01:`;

    const loved = [];
    const doubtful = [];

    allLocations.forEach((loc) => {
      const v = userVotes[loc.id];
      if (!v) return;
      const itemStr = `${loc.order}. ${loc.title} (${loc.city})`;
      if (v.love) loved.push(itemStr);
      else if (v.maybe) doubtful.push(itemStr);
    });

    if (loved.length === 0 && doubtful.length === 0) {
      return `${header}\nПока не проставил(а) реакции — смотрю маршрут! 👀`;
    }

    const lines = [header, ''];
    if (loved.length > 0) {
      lines.push('🔥 Круто, хочу:');
      loved.forEach((i) => lines.push(`• ${i}`));
      lines.push('');
    }
    if (doubtful.length > 0) {
      lines.push('🤔 Под вопросом:');
      doubtful.forEach((i) => lines.push(`• ${i}`));
      lines.push('');
    }
    return lines.join('\n').trim();
  };

  const copyText = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      try {
        const textarea = document.createElement('textarea');
        textarea.value = text;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      } catch {
        // Буфер обмена недоступен
      }
    }
  };

  const handleCopyTitle = async (loc) => {
    await copyText(`${loc.title}, ${loc.city}`);
    setCopiedTitleId(loc.id);
    setTimeout(() => setCopiedTitleId((cur) => (cur === loc.id ? null : cur)), 1800);
  };

  // Сводка всей группы для чата: места с голосами, по убыванию 🔥
  const buildGroupText = () => {
    const lines = [
      '🗳 Итоги голосования — евротур 30.12 – 05.01',
      `Участники (${participants.length}): ${participants.join(', ')}`,
      ''
    ];
    const ranked = allLocations
      .map((loc) => ({ loc, v: votesByLocation[loc.id] || { love: [], maybe: [] } }))
      .filter(({ v }) => v.love.length + v.maybe.length > 0)
      .sort((a, b) => b.v.love.length - a.v.love.length || b.v.maybe.length - a.v.maybe.length || a.loc.order - b.loc.order);
    ranked.forEach(({ loc, v }, i) => {
      lines.push(`${i + 1}. ${loc.title} (${loc.city}) — 🔥${v.love.length} 🤔${v.maybe.length}`);
      const who = [];
      if (v.love.length) who.push(`🔥 ${v.love.join(', ')}`);
      if (v.maybe.length) who.push(`🤔 ${v.maybe.join(', ')}`);
      lines.push(`   ${who.join(' · ')}`);
    });
    const untouched = allLocations.length - ranked.length;
    if (untouched > 0) lines.push('', `Без голосов: ${untouched} ${plural(untouched, ['место', 'места', 'мест'])}`);
    return lines.join('\n');
  };

  const handleCopyGroupResults = async () => {
    await copyText(buildGroupText());
    setCopiedGroup(true);
    setTimeout(() => setCopiedGroup(false), 2500);
  };

  const handleCopyResults = async () => {
    await copyText(buildShareText());
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const syncLabel = {
    off: null,
    loading: 'Загружаю голоса…',
    saving: 'Сохраняю…',
    ok: `Общее голосование · ${participants.length} ${plural(participants.length, ['участник', 'участника', 'участников'])}`,
    error: 'Нет связи с таблицей — голос мог не сохраниться'
  }[syncState];

  const cities = ['Дортмунд', '(Эссен)', 'Амстердам', 'Роттердам', 'Брюгге', '(Гент / Ахен)', 'Кёльн'];

  const tabClass = (active) =>
    `shrink-0 border-b py-3 font-mono-ui text-[11px] uppercase tracking-[0.08em] transition-colors ${
      active
        ? 'border-neutral-900 text-neutral-900'
        : 'border-transparent text-neutral-400 hover:text-neutral-900'
    }`;

  return (
    <div className="font-grotesk min-h-screen bg-[#F2F1ED] text-neutral-900 antialiased selection:bg-neutral-900 selection:text-[#F2F1ED]">
      <GlobalStyles />

      {/* Верхняя строка-меню */}
      <div className="border-b border-neutral-900/10">
        <div className="mx-auto flex max-w-[1400px] items-center justify-between px-5 py-4 sm:px-8">
          <div className="flex min-w-0 items-center gap-4">
            <Label className="shrink-0 text-neutral-900">Eurotrip / 2026–27</Label>
            {syncLabel && (
              <Label className={`hidden truncate md:inline ${syncState === 'error' ? 'text-red-700' : ''}`}>
                <span className={`mr-1.5 inline-block h-1.5 w-1.5 rounded-full align-middle ${
                  syncState === 'error' ? 'bg-red-700' : syncState === 'ok' ? 'bg-emerald-600' : 'bg-neutral-400'
                }`} />
                {syncLabel}
              </Label>
            )}
          </div>
          <div className="flex shrink-0 items-center gap-5">
            {(isShared || voterName) && (
              <button
                onClick={openNameDialog}
                className="font-mono-ui text-[11px] uppercase tracking-[0.08em] text-neutral-500 underline-offset-4 hover:text-neutral-900 hover:underline"
              >
                {voterName ? `Вы: ${voterName}` : 'Представиться'}
              </button>
            )}
            <button
              onClick={() => setIsSummaryOpen(true)}
              className="font-mono-ui text-[11px] uppercase tracking-[0.08em] text-neutral-900 underline-offset-4 hover:underline"
            >
              Мои голоса ({pad(stats.votedLocations)})
            </button>
          </div>
        </div>
      </div>

      {/* Шапка */}
      <header className="mx-auto max-w-[1400px] px-5 pt-16 pb-14 sm:px-8 sm:pt-24 sm:pb-20">
        <Label>(00) 30.12 — 05.01 · Зимний автотрип с друзьями</Label>
        <h1 className="mt-6 max-w-5xl text-[13vw] leading-[0.9] font-medium tracking-[-0.04em] sm:text-[8.5vw] xl:text-[120px]">
          Новогодний
          <br />
          евротур
        </h1>

        <div className="mt-14 grid gap-10 border-t border-neutral-900/15 pt-6 md:grid-cols-12">
          <div className="md:col-span-7">
            <Label>Маршрут</Label>
            <p className="mt-3 text-lg leading-snug font-light tracking-tight sm:text-2xl">
              {cities.map((c, i) => (
                <span key={c}>
                  <span className={c.startsWith('(') ? 'text-neutral-400' : ''}>{c}</span>
                  {i < cities.length - 1 && <span className="mx-2 text-neutral-300">—</span>}
                </span>
              ))}
            </p>
          </div>
          <div className="md:col-span-5">
            <Label>Как голосовать</Label>
            <p className="mt-3 text-sm leading-relaxed text-neutral-600">
              {isShared
                ? 'Отмечайте места: 🔥 Круто, хочу или 🤔 Под вопросом. Голоса видны всем — на карточках и в рейтинге ниже. Название места можно скопировать кнопкой рядом с ним.'
                : 'Отмечайте места: 🔥 Круто, хочу или 🤔 Под вопросом — и отправьте свой список в общий чат. Название места можно скопировать кнопкой рядом с ним.'}
            </p>
            <div className="mt-4 flex gap-6 font-mono-ui text-xs text-neutral-900">
              {isShared && <span className="text-neutral-500">Мои:</span>}
              <span>🔥 {pad(stats.loveCount)}</span>
              <span>🤔 {pad(stats.maybeCount)}</span>
            </div>
          </div>
        </div>

        {isShared && (
          <div className="mt-12 border-t border-neutral-900/15 pt-6">
            <div className="flex items-baseline justify-between gap-4">
              <Label>Общий рейтинг · 🔥</Label>
              {syncState === 'error' && (
                <button
                  onClick={() => refresh()}
                  className="font-mono-ui text-[11px] uppercase tracking-[0.08em] text-red-700 underline underline-offset-4"
                >
                  Обновить
                </button>
              )}
            </div>
            {leaders.length === 0 ? (
              <p className="mt-3 text-sm text-neutral-500">
                {syncState === 'loading' ? 'Загружаю…' : 'Пока никто не голосовал — будьте первым.'}
              </p>
            ) : (
              <ol className="mt-3">
                {leaders.map(({ loc, love }) => (
                  <li
                    key={loc.id}
                    className="grid grid-cols-[2.5rem_minmax(0,1fr)_auto] items-baseline gap-3 border-b border-neutral-900/10 py-2.5"
                  >
                    <Label>{pad(loc.order)}</Label>
                    <span className="min-w-0">
                      <span className="text-base font-medium tracking-tight sm:text-lg">{loc.title}</span>
                      <span className="ml-2 text-sm text-neutral-500">{votesByLocation[loc.id].love.join(', ')}</span>
                    </span>
                    <span className="font-mono-ui text-sm whitespace-nowrap">🔥 {love}</span>
                  </li>
                ))}
              </ol>
            )}
          </div>
        )}
      </header>

      {/* Липкая навигация по дням */}
      <nav className="sticky top-0 z-30 border-y border-neutral-900/10 bg-[#F2F1ED]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-6 px-5 sm:px-8">
          <div className="no-scrollbar flex items-center gap-6 overflow-x-auto">
            <button onClick={() => setSelectedDay('all')} className={tabClass(selectedDay === 'all')}>
              Все ({pad(allLocations.length)})
            </button>
            {DAYS_DATA.map((day) => (
              <button key={day.id} onClick={() => setSelectedDay(day.id)} className={tabClass(selectedDay === day.id)}>
                {day.shortLabel}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Контент */}
      <main className="mx-auto max-w-[1400px] px-5 sm:px-8">
        {visibleDays.map((day) => {
            const dayIndex = DAYS_DATA.findIndex((d) => d.id === day.id) + 1;
            return (
              <section key={day.id} className="grid gap-8 border-b border-neutral-900/15 py-14 md:grid-cols-12 md:py-20">
                {/* Левая колонка: заголовок дня */}
                <div className="md:col-span-4">
                  <div className="md:sticky md:top-20">
                    <Label>(Day {pad(dayIndex)})</Label>
                    <h2 className="mt-3 text-4xl leading-none font-medium tracking-[-0.03em] sm:text-5xl">
                      {day.fullDate.split(',')[0]}
                    </h2>
                    <p className="mt-1 text-lg font-light text-neutral-400">{day.fullDate.split(',')[1]?.trim()}</p>
                    <p className="mt-6 text-sm font-medium">{day.route}</p>
                    <p className="mt-1 max-w-xs text-sm leading-relaxed text-neutral-500">{day.subtitle}</p>
                  </div>
                </div>

                {/* Правая колонка: локации */}
                <div className="grid gap-x-6 gap-y-16 sm:grid-cols-2 md:col-span-8">
                  {day.locations.map((loc) => {
                    const vote = userVotes[loc.id] || {};
                    const isPicked = vote.love;

                    return (
                      <article key={loc.id} className="group flex flex-col">
                        <LocationImage src={loc.image} alt={loc.title} city={loc.city} order={loc.order} />

                        {/* Метаданные под фото */}
                        <div className="mt-3 flex items-center justify-between gap-3 border-b border-neutral-900/15 pb-3">
                          <Label className="text-neutral-900">
                            {pad(loc.order)} — {loc.city}
                          </Label>
                          <Label>
                            {loc.optional && <span className="mr-2 text-neutral-900">[опц.]</span>}
                            {loc.timeHint}
                          </Label>
                        </div>

                        <div className="mt-4 flex items-start justify-between gap-3">
                          <h3 className="flex items-start gap-2 text-xl leading-tight font-medium tracking-tight">
                            {isPicked && <span className="mt-2 inline-block h-2 w-2 shrink-0 bg-neutral-900" />}
                            {loc.title}
                          </h3>
                          <button
                            type="button"
                            onClick={() => handleCopyTitle(loc)}
                            title="Скопировать название"
                            aria-label={`Скопировать название: ${loc.title}`}
                            className={`-mt-1 -mr-2 flex h-9 shrink-0 items-center gap-1.5 px-2 font-mono-ui text-[10px] uppercase tracking-[0.08em] transition-colors ${
                              copiedTitleId === loc.id ? 'text-neutral-900' : 'text-neutral-400 hover:text-neutral-900'
                            }`}
                          >
                            {copiedTitleId === loc.id ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                            <span className={copiedTitleId === loc.id ? '' : 'sr-only'}>Скопировано</span>
                          </button>
                        </div>

                        <p className="mt-3 text-sm leading-relaxed text-neutral-900">{loc.what}</p>
                        <p className="mt-2 text-sm leading-relaxed text-neutral-500">{loc.why}</p>

                        {/* Ссылки */}
                        <ul className="mt-5 flex flex-wrap gap-x-4 gap-y-1.5">
                          {loc.links.map((link, idx) => (
                            <li key={idx}>
                              <a
                                href={linkHref(link)}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group/link inline-flex items-center gap-1 text-[13px] text-neutral-900"
                              >
                                <span className="font-mono-ui text-[10px] text-neutral-400 uppercase">
                                  {LINK_TYPE_LABEL[link.type] || 'Web'}
                                </span>
                                <span className="underline decoration-neutral-900/25 underline-offset-4 transition group-hover/link:decoration-neutral-900">
                                  {link.label}
                                </span>
                                <ArrowUpRight className="h-3 w-3 text-neutral-400 transition group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5 group-hover/link:text-neutral-900" />
                              </a>
                            </li>
                          ))}
                          {(loc.googleSearches || [{ label: 'Погуглить', query: `${loc.title} ${loc.city}` }]).map((g) => (
                            <li key={g.label}>
                              <a
                                href={`https://www.google.com/search?q=${encodeURIComponent(g.query)}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group/link inline-flex items-center gap-1 text-[13px] text-neutral-900"
                              >
                                <span className="font-mono-ui text-[10px] text-neutral-400 uppercase">G</span>
                                <span className="underline decoration-neutral-900/25 underline-offset-4 transition group-hover/link:decoration-neutral-900">
                                  {g.label}
                                </span>
                                <ArrowUpRight className="h-3 w-3 text-neutral-400 transition group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5 group-hover/link:text-neutral-900" />
                              </a>
                            </li>
                          ))}
                        </ul>

                        {/* Реакции */}
                        <div className="min-h-6 flex-1" />
                        <div className="grid grid-cols-2 border border-neutral-900/25">
                          {REACTION_TYPES.map((r, i) => {
                            const isActive = Boolean(vote[r.key]);
                            return (
                              <button
                                key={r.key}
                                type="button"
                                aria-pressed={isActive}
                                onClick={() => toggleReaction(loc.id, r.key)}
                                className={`flex items-center justify-center gap-1 px-1 py-2.5 text-[11px] transition-colors sm:gap-1.5 sm:px-2 sm:text-xs ${
                                  i > 0 ? 'border-l border-neutral-900/15' : ''
                                } ${
                                  isActive
                                    ? 'bg-neutral-900 text-[#F2F1ED]'
                                    : 'bg-white/60 text-neutral-900 hover:bg-white'
                                }`}
                              >
                                <span>{r.emoji}</span>
                                <span className="truncate">{r.label}</span>
                                {isShared && (votesByLocation[loc.id]?.[r.key] || []).length > 0 && (
                                  <span className="font-mono-ui opacity-60">{votesByLocation[loc.id][r.key].length}</span>
                                )}
                              </button>
                            );
                          })}
                        </div>
                        {isShared && votesByLocation[loc.id] && (
                          <div className="mt-2.5 space-y-1 text-xs leading-relaxed text-neutral-500">
                            {REACTION_TYPES.map((r) =>
                              votesByLocation[loc.id][r.key].length > 0 ? (
                                <p key={r.key}>
                                  <span className="mr-1.5">{r.emoji}</span>
                                  {votesByLocation[loc.id][r.key].join(', ')}
                                </p>
                              ) : null
                            )}
                          </div>
                        )}
                      </article>
                    );
                  })}
                </div>
              </section>
            );
          })}
      </main>

      {/* Футер: общие итоги голосования */}
      <footer id="results" className="mx-auto max-w-[1400px] px-5 pt-20 pb-12 sm:px-8">
        <Label>(Итоги)</Label>
        {isShared ? (
          <>
            <div className="mt-4 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
              <div>
                <h2 className="text-4xl leading-[1.05] font-medium tracking-[-0.03em] sm:text-6xl">Общие итоги</h2>
                <p className="mt-3 text-sm text-neutral-500">
                  {participants.length > 0
                    ? `${participants.length} ${plural(participants.length, ['участник', 'участника', 'участников'])} · ${sharedVotes.length} ${plural(sharedVotes.length, ['голос', 'голоса', 'голосов'])}: ${participants.join(', ')}`
                    : 'Пока никто не голосовал'}
                </p>
              </div>
              <button
                onClick={handleCopyGroupResults}
                disabled={sharedVotes.length === 0}
                className="flex shrink-0 items-center justify-center gap-2 bg-neutral-900 px-5 py-3 font-mono-ui text-[11px] uppercase tracking-[0.08em] text-[#F2F1ED] transition hover:bg-neutral-700 disabled:bg-neutral-400"
              >
                {copiedGroup ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                {copiedGroup ? 'Скопировано — вставляй в чат' : 'Скопировать итоги в чат'}
              </button>
            </div>

            {/* Таблица всех мест по дням */}
            <div className="mt-12">
              {DAYS_DATA.map((day) => (
                <div key={day.id} className="grid gap-x-8 border-t border-neutral-900/15 py-5 md:grid-cols-12">
                  <div className="pb-3 md:col-span-3 md:pb-0">
                    <Label className="text-neutral-900">{day.shortLabel}</Label>
                    <p className="mt-1 text-xs text-neutral-500">{day.route}</p>
                  </div>
                  <ul className="md:col-span-9">
                    {day.locations.map((loc) => {
                      const v = votesByLocation[loc.id] || { love: [], maybe: [] };
                      const empty = v.love.length === 0 && v.maybe.length === 0;
                      return (
                        <li
                          key={loc.id}
                          className="grid grid-cols-[2rem_minmax(0,1fr)] gap-x-3 border-b border-neutral-900/10 py-3 last:border-b-0 sm:grid-cols-[2.5rem_minmax(0,1fr)_7.5rem]"
                        >
                          <Label className="pt-0.5">{pad(loc.order)}</Label>
                          <div className="min-w-0">
                            <p className={`text-[15px] leading-snug ${empty ? 'text-neutral-400' : 'font-medium'}`}>{loc.title}</p>
                            {!empty && (
                              <p className="mt-1 text-xs leading-relaxed text-neutral-500">
                                {v.love.length > 0 && <span className="mr-3">🔥 {v.love.join(', ')}</span>}
                                {v.maybe.length > 0 && <span>🤔 {v.maybe.join(', ')}</span>}
                              </p>
                            )}
                          </div>
                          <div className="col-start-2 mt-1.5 flex gap-4 font-mono-ui text-xs whitespace-nowrap sm:col-start-auto sm:mt-0 sm:justify-end">
                            <span className={v.love.length ? 'text-neutral-900' : 'text-neutral-300'}>🔥 {v.love.length}</span>
                            <span className={v.maybe.length ? 'text-neutral-900' : 'text-neutral-300'}>🤔 {v.maybe.length}</span>
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </div>
          </>
        ) : (
          <div className="mt-4 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <p className="max-w-3xl text-4xl leading-[1.05] font-medium tracking-[-0.03em] sm:text-6xl">
              Готовы поделиться
              <br />
              <span className="text-neutral-400">реакциями с ребятами?</span>
            </p>
            <button
              onClick={() => setIsSummaryOpen(true)}
              className="bg-neutral-900 px-5 py-3 font-mono-ui text-[11px] uppercase tracking-[0.08em] text-[#F2F1ED] transition hover:bg-neutral-700"
            >
              Итоги для чата ({pad(stats.votedLocations)}) →
            </button>
          </div>
        )}
        <div className="mt-16 flex flex-wrap justify-between gap-3 border-t border-neutral-900/15 pt-4">
          <Label>{isShared ? 'Голоса хранятся в общей Google Таблице' : 'Отметки хранятся в этом браузере'}</Label>
          <Label>30.12 — 05.01</Label>
        </div>
      </footer>

      {/* Модальное окно итогов */}
      {isSummaryOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-neutral-900/40 backdrop-blur-sm sm:items-center sm:p-6"
          onClick={() => setIsSummaryOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            className="flex max-h-[90vh] w-full max-w-xl flex-col bg-[#F2F1ED] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-neutral-900/15 px-6 py-4">
              <Label className="text-neutral-900">Мой выбор по маршруту</Label>
              <button
                onClick={() => setIsSummaryOpen(false)}
                aria-label="Закрыть"
                className="-mr-1 p-1 text-neutral-500 transition hover:text-neutral-900"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-8 overflow-y-auto px-6 py-6">
              <div className="flex items-end justify-between gap-4 border-b border-neutral-900/20 pb-2">
                <div className="min-w-0">
                  <Label>Ваше имя</Label>
                  <p className={`mt-2 truncate text-2xl font-light tracking-tight ${voterName ? '' : 'text-neutral-300'}`}>
                    {voterName || 'Не указано'}
                  </p>
                </div>
                <button
                  onClick={openNameDialog}
                  className="shrink-0 pb-1 font-mono-ui text-[11px] uppercase tracking-[0.08em] underline underline-offset-4"
                >
                  {voterName ? 'Сменить' : 'Указать'}
                </button>
              </div>

              <div>
                <div className="mb-3 flex items-center justify-between">
                  <Label>Предпросмотр</Label>
                  <Label>
                    {pad(stats.votedLocations)} / {pad(allLocations.length)}
                  </Label>
                </div>
                <pre className="font-grotesk border-l border-neutral-900 pl-4 text-sm leading-relaxed whitespace-pre-wrap text-neutral-800">
                  {buildShareText()}
                </pre>
              </div>
            </div>

            <div className="flex items-stretch border-t border-neutral-900/15">
              {stats.votedLocations > 0 && (
                <button
                  onClick={resetAllVotes}
                  className="border-r border-neutral-900/15 px-6 py-4 font-mono-ui text-[11px] uppercase tracking-[0.08em] text-neutral-500 transition hover:text-neutral-900"
                >
                  Очистить
                </button>
              )}
              <button
                onClick={handleCopyResults}
                className={`flex flex-1 items-center justify-center gap-2 px-6 py-4 font-mono-ui text-[11px] uppercase tracking-[0.08em] transition-colors ${
                  copied ? 'bg-neutral-700 text-[#F2F1ED]' : 'bg-neutral-900 text-[#F2F1ED] hover:bg-neutral-700'
                }`}
              >
                {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                {copied ? 'Скопировано — вставляй в чат' : 'Скопировать для чата'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Окно ввода имени */}
      {nameDialog && (
        <div
          className="fixed inset-0 z-[60] flex items-end justify-center bg-neutral-900/40 backdrop-blur-sm sm:items-center sm:p-6"
          onClick={() => setNameDialog(null)}
        >
          <form
            role="dialog"
            aria-modal="true"
            aria-labelledby="name-dialog-title"
            onSubmit={submitName}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md bg-[#F2F1ED] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-neutral-900/15 px-6 py-4">
              <Label className="text-neutral-900">
                <span id="name-dialog-title">Как вас зовут?</span>
              </Label>
              <button
                type="button"
                onClick={() => setNameDialog(null)}
                aria-label="Закрыть"
                className="-mr-1 p-1 text-neutral-500 transition hover:text-neutral-900"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="px-6 py-6">
              <p className="text-sm leading-relaxed text-neutral-600">
                {isShared
                  ? 'Имя покажется рядом с вашими реакциями. Под этим же именем можно голосовать с другого телефона или ноутбука.'
                  : 'Имя подпишет ваш список, когда вы скопируете его в чат.'}
              </p>
              <input
                type="text"
                autoFocus
                value={nameDraft}
                maxLength={40}
                onChange={(e) => setNameDraft(e.target.value)}
                placeholder="Например: Саша"
                className="mt-5 w-full border-b border-neutral-900/20 bg-transparent py-2 text-2xl font-light tracking-tight outline-none placeholder:text-neutral-300 focus:border-neutral-900"
              />
            </div>
            <button
              type="submit"
              disabled={!nameDraft.trim()}
              className="w-full bg-neutral-900 px-6 py-4 font-mono-ui text-[11px] uppercase tracking-[0.08em] text-[#F2F1ED] transition hover:bg-neutral-700 disabled:bg-neutral-400"
            >
              {nameDialog.pending ? 'Сохранить и проголосовать' : 'Сохранить'}
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
