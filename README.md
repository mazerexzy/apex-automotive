<div align="center">

<a href="https://mazerexzy.github.io/apex-automotive/"><img src="docs/hero.jpg" alt="APEX AUTOMOTIVE — Porsche 911 GT3 RS" /></a>

# apex-automotive

![Vite](https://img.shields.io/badge/Vite-6-646CFF?logo=vite&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![Three.js](https://img.shields.io/badge/Three.js-000000?logo=threedotjs&logoColor=white)
![GLSL](https://img.shields.io/badge/GLSL-5586A4?logo=opengl&logoColor=white)
![GSAP](https://img.shields.io/badge/GSAP-0AE448?logo=greensock&logoColor=black)

**[Демо](https://mazerexzy.github.io/apex-automotive/)**

</div>

Концепт интерактивного 3D-шоурума Porsche 911 GT3 RS (992) для вымышленного дилера APEX AUTOMOTIVE. Весь сайт — одна непрерывная 3D-сцена на прокрутке: стартовая архитектурная бетонная галерея с каменным монолитом `APEX` при скролле разлетается на плиты, автомобиль выходит на ночную мокрую трассу с 4 инженерными главами, камера залетает внутрь движущегося салона, а в конце цикла студия захлопывается обратно и буквы `APEX` снова падают сверху — скролл бесшовно начинается сначала.

Лучше смотреть с компьютера и со звуком.

<table>
  <tr>
    <td width="50%"><img src="docs/splash.jpg" alt="Смена цвета с жидким 3D-всплеском" /></td>
    <td width="50%"><img src="docs/track.jpg" alt="Ночная трасса и раскалённый тормозной диск PCCB" /></td>
  </tr>
  <tr>
    <td align="center">смена цвета Porsche PTS с жидким 3D-всплеском и каплями лака</td>
    <td align="center">ночной трек: выдвинутое колесо, титановая ось и 750°C ротор PCCB</td>
  </tr>
  <tr>
    <td colspan="2"><img src="docs/cockpit.jpg" alt="Пролёт камеры по салону Porsche 911 GT3 RS" /></td>
  </tr>
  <tr>
    <td colspan="2" align="center">непрерывный 6-DOF пролёт камеры внутри кокпита с живым тахометром 9,000 RPM и OLED-телеметрией</td>
  </tr>
</table>

## Что внутри

- **бетонная галерея и монолит `APEX`:** 157 отдельных 3D-кирпичей с физикой падения, осколками базальта, объёмной пылью, трещинами пола и локальной реакцией кирпичей на наведение курсора
- **интерактивный кузов в студии:** 6 локальных зон наведения (выдвижение колёс с нагревом роторов, приоткрытие карбонового капота, дверей, крыла DRS и фар PDLS+)
- **смена цвета Porsche Exclusive Manufaktur:** 6 оттенков с 3-тоновым металлик-флопом и микро-блёстками в шейдере, 10 скульптурных 3D-лент жидкого лака, 340 глянцевых брызг, ударная волна по полу и отклик подвески
- **разрушение студии и ночная трасса:** стены, потолочное LED-кольцо и пол разлетаются на плиты, открывая изогнутый мокрый трек с 4 инженерными акцентами (Front Aero, PCCB, Active DRS с вихрями, 4.0L Flat-Six с пламенем из выхлопа)
- **пролёт по салону и бесконечный цикл:** камера проходит сквозь опущенное стекло водительской двери вдоль руля, OLED-панели телеметрии и карбоновых ковшей, затем студия схлопывается и запускает новое падение `APEX` на первом экране
- **постобработка и освещение:** 32-битный Cycles HDRI, запечённый 3-канальный GI, реймарч-туман, 4-проходный AgX HDR + bloom
- **прелоудер и оптимизация:** заставка `created by alien`, дизайнерский хронограф-прелоудер с предзагрузкой моделей, текстур, HDRI и предварительным GPU-прогревом шейдеров до открытия сцены
- **звук на Web Audio API:** падение камней, механические клики узлов, жидкий всплеск краски и звук оппозитного 4.0L Flat-Six

## Стек

Vite 6, React 19, TypeScript, Three.js через React Three Fiber и Drei, кастомные GLSL-шейдеры, GSAP, Web Audio API.

## Запуск

```bash
npm install
npm run dev
```

Сборка `npm run build`, проверка типов `npm run typecheck`, тесты `npm test`. Продакшен-версия опубликована в ветке `gh-pages`.
