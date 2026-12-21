# @russian-flags/kaliningrad-oblast

[English version](./README.en.md)

ESM-коллекция SVG-флагов городов Калининградской области. Пакет можно использовать как npm-зависимость в JavaScript/TypeScript-проекте или как подключаемый набор SVG-файлов и ленивых загрузчиков.

[Список городов Калининградской области](https://ru.wikipedia.org/wiki/Города_Калининградской_области) содержит 22 записи. В пакет включено флагов — 18. Посёлки и сёла исключены.

Для части городов указан флаг округа или района. Реконструкции могут отличаться от оригиналов в деталях.

Файлы находятся в `assets/<slug>/index.svg`; при сборке их копии попадают в `dist/flags/<slug>.svg`.

## Состав коллекции

В коллекцию не вошли Мамоново, Полесск, Приморск и Светлый.

Для Гурьевска, Зеленоградска и Светлогорска показаны флаги муниципальных образований. Статус прежнего флага Правдинска после муниципальной реформы не подтверждён.

## Превью

Нажмите на название города, чтобы открыть исходное изображение флага на Викискладе.

| Город | Флаг | slug |
| --- | --- | --- |
| [Багратионовск](https://commons.wikimedia.org/wiki/File:Bagrationovsk_flag.svg) | <img src="./assets/bagrationovsk/index.svg" width="120" alt="Багратионовск"> | `bagrationovsk` |
| [Балтийск](https://commons.wikimedia.org/wiki/File:Flag_of_Baltiysk.png) | <img src="./assets/baltiysk/index.svg" width="120" alt="Балтийск"> | `baltiysk` |
| [Гвардейск](https://commons.wikimedia.org/wiki/File:Flag_of_Gvardeysky_district.png) | <img src="./assets/gvardeysk/index.svg" width="120" alt="Гвардейск"> | `gvardeysk` |
| [Гурьевск](https://commons.wikimedia.org/wiki/File:Flag_of_Guryevsky_district.png) | <img src="./assets/gurevsk/index.svg" width="120" alt="Гурьевск"> | `gurevsk` |
| [Гусев](https://commons.wikimedia.org/wiki/File:ROS_Gusiew_flag.svg) | <img src="./assets/gusev/index.svg" width="120" alt="Гусев"> | `gusev` |
| [Зеленоградск](https://commons.wikimedia.org/wiki/File:Flag_of_Zelenogradsky_urban_okrug.png) | <img src="./assets/zelenogradsk/index.svg" width="120" alt="Зеленоградск"> | `zelenogradsk` |
| [Калининград](https://commons.wikimedia.org/wiki/File:Flag_of_Kaliningrad.svg) | <img src="./assets/kaliningrad/index.svg" width="120" alt="Калининград"> | `kaliningrad` |
| [Краснознаменск](https://commons.wikimedia.org/wiki/File:Flag_of_Krasnoznamensk_(Kaliningrad_oblast).png) | <img src="./assets/krasnoznamensk/index.svg" width="120" alt="Краснознаменск"> | `krasnoznamensk` |
| [Ладушкин](https://commons.wikimedia.org/wiki/File:Flag_of_Ladushkin_(Kaliningrad_oblast).png) | <img src="./assets/ladushkin/index.svg" width="120" alt="Ладушкин"> | `ladushkin` |
| [Неман](https://commons.wikimedia.org/wiki/File:Флаг_Немана.svg) | <img src="./assets/neman/index.svg" width="120" alt="Неман"> | `neman` |
| [Нестеров](https://commons.wikimedia.org/wiki/File:Nesterov_flag.svg) | <img src="./assets/nesterov/index.svg" width="120" alt="Нестеров"> | `nesterov` |
| [Озёрск](https://commons.wikimedia.org/wiki/File:Flag_of_Ozyorsky_rayon_(Kaliningrad_oblast).png) | <img src="./assets/ozyorsk/index.svg" width="120" alt="Озёрск"> | `ozyorsk` |
| [Пионерский](https://commons.wikimedia.org/wiki/File:Flag_of_Pionersky_(Kaliningrad_oblast).png) | <img src="./assets/pionersky/index.svg" width="120" alt="Пионерский"> | `pionersky` |
| [Правдинск](https://commons.wikimedia.org/wiki/File:Flag_of_Pravdinsk_(Kaliningrad_oblast).png) | <img src="./assets/pravdinsk/index.svg" width="120" alt="Правдинск"> | `pravdinsk` |
| [Светлогорск](https://commons.wikimedia.org/wiki/File:Flag_of_Svetlogorsky_rayon_(Kaliningrad_oblast).png) | <img src="./assets/svetlogorsk/index.svg" width="120" alt="Светлогорск"> | `svetlogorsk` |
| [Славск](https://commons.wikimedia.org/wiki/File:Flag_of_Slavsky_rayon_(Kaliningrad_oblast).png) | <img src="./assets/slavsk/index.svg" width="120" alt="Славск"> | `slavsk` |
| [Советск](https://commons.wikimedia.org/wiki/File:Flag_of_Sovetsk.png) | <img src="./assets/sovetsk/index.svg" width="120" alt="Советск"> | `sovetsk` |
| [Черняховск](https://commons.wikimedia.org/wiki/File:Flag_of_Chernyakhovsk_(2023).svg) | <img src="./assets/chernyakhovsk/index.svg" width="120" alt="Черняховск"> | `chernyakhovsk` |

## Возможности

- Метаданные и SVG-флаги городов в каталоге (18).
- ESM-сборка с TypeScript-типами.
- Ленивые загрузчики для каждого флага.
- Поиск флага по slug, коду, русскому/английскому названию или alias.
- Прямой импорт SVG-файлов через `flags/<slug>` или `svg/<slug>`.

## Установка

После публикации в npm:

```bash
npm install @russian-flags/kaliningrad-oblast
```

Для локальной проверки из другого проекта:

```bash
npm install /path/to/kaliningrad-oblast
```

## Быстрый старт

```js
import { loadFlag, settlements } from "@russian-flags/kaliningrad-oblast";

console.log(settlements[0]);
// {
//   "slug": "bagrationovsk",
//   "code": "BAGRATIONOVSK",
//   "nameRu": "Багратионовск",
//   "nameEn": "Bagrationovsk",
//   "aliases": []
// }

const image = await loadFlag("kaliningrad", {
  alt: "Флаг города Калининград",
  className: "flag",
});

document.body.append(image);
```

`loadFlag` — алиас для `loadFlagImage`. Функция лениво импортирует модуль нужного флага, создаёт `<img>` и по умолчанию задаёт `loading="lazy"` и `decoding="async"`.

API создания изображений (`loadFlag`, `loadFlagImage`, `createFlagImage`) рассчитан на браузер и требует глобальный `Image`/DOM. Метаданные и функции поиска можно использовать в Node.js без DOM.

## Подключение SVG напрямую

```js
import flagUrl from "@russian-flags/kaliningrad-oblast/flags/kaliningrad";
import svgUrl from "@russian-flags/kaliningrad-oblast/svg/kaliningrad";

console.log(flagUrl);
console.log(svgUrl);
```

Вариант с расширением тоже поддерживается:

```js
import flagUrl from "@russian-flags/kaliningrad-oblast/flags/kaliningrad.svg";
import svgUrl from "@russian-flags/kaliningrad-oblast/svg/kaliningrad.svg";
```

`flags/<slug>` и `svg/<slug>` указывают на один и тот же файл внутри пакета:

```text
dist/flags/<slug>.svg
```

Default-импорт SVG возвращает URL-строку и требует сборщик с поддержкой SVG-ассетов, например Vite, webpack или Parcel. Нативный Node.js не импортирует `.svg` как JavaScript-модуль; для него используйте API метаданных или обычный путь к файлу.

После публикации пакет также можно использовать как источник SVG через npm CDN:

```html
<img src="https://unpkg.com/@russian-flags/kaliningrad-oblast@0.1.0/dist/flags/kaliningrad.svg" alt="Флаг города Калининград" />
```

## Поиск города

В большинство функций можно передавать:

- slug: `"chernyakhovsk"`;
- код: `"CHERNYAKHOVSK"`;
- русское название: `"Черняховск"`;
- английское название: `"Chernyakhovsk"`;
- alias: `"Chernyakhovsk"`.

```js
import {
  resolveSettlementSlug,
  settlementSlugs,
  settlements,
} from "@russian-flags/kaliningrad-oblast";

console.log(settlements.length); // 18
console.log(settlementSlugs.includes("kaliningrad")); // true

console.log(resolveSettlementSlug("KALININGRAD")); // "kaliningrad"
console.log(resolveSettlementSlug("Калининград")); // "kaliningrad"
console.log(resolveSettlementSlug("CHERNYAKHOVSK")); // "chernyakhovsk"
console.log(resolveSettlementSlug("Chernyakhovsk")); // "chernyakhovsk"
console.log(resolveSettlementSlug("unknown")); // undefined
```

Ввод нормализуется: пробелы по краям удаляются, регистр не важен, `ё` считается как `е`, пробелы и `_` заменяются на `-`.

## Preload

`preloadFlag` запускает загрузку модуля SVG без ожидания результата. Это удобно на `hover`, `focus` или перед появлением строки во viewport.

```js
import { preloadFlag } from "@russian-flags/kaliningrad-oblast";

button.addEventListener("pointerenter", () => {
  preloadFlag("kaliningrad");
});
```

Неизвестные значения игнорируются и не выбрасывают ошибку.

## API

| Экспорт | Описание |
| --- | --- |
| `settlements` | Массив метаданных `{ slug, code, nameRu, nameEn, aliases }`. |
| `settlementSlugs` | Массив всех доступных slug. |
| `normalizeSettlementInput(input)` | Нормализует пользовательский ввод перед поиском. |
| `resolveSettlementSlug(input)` | Возвращает slug по slug, коду, названию или alias. |
| `getFlagModuleLoader(input)` | Возвращает ленивый загрузчик модуля флага или `undefined`. |
| `loadFlagModule(input)` | Лениво импортирует модуль флага. Бросает ошибку для неизвестного значения. |
| `loadFlagImage(input, options)` | В браузере загружает флаг и возвращает `HTMLImageElement`; отклоняет Promise для неизвестного значения. |
| `loadFlag(input, options)` | Алиас для `loadFlagImage` с тем же поведением. |
| `preloadFlag(input)` | Запускает загрузку модуля без ожидания результата. |
| `createFlagImage(src, defaultAlt, options)` | Создаёт и настраивает `<img>` для SVG-флага. |

## Типы

```ts
import type {
  FlagImageOptions,
  FlagImageAttributeValue,
  FlagImageFactory,
  FlagModule,
  SettlementInput,
  SettlementMeta,
  SettlementSlug,
} from "@russian-flags/kaliningrad-oblast";
```

## Демо

```bash
cd examples
npm install
npm run dev
```

Vite откроет страницу примера в браузере. В отличие от npm API пакета, пример отображает SVG напрямую из `assets`.

## Разработка

```bash
npm install
npm run build
npm test
npm run typecheck
npm run pack:dry
npm run release:check
```

Сборка:

1. `scripts/build-source.js` читает `src/settlements.ts`, проверяет `assets/<slug>/index.svg` и генерирует TypeScript-исходники.
2. `scripts/build.js` собирает JavaScript через `esbuild` и копирует SVG в `dist/flags/<slug>.svg`.
3. `tsc -p tsconfig.build.json` генерирует `.d.ts` в `dist`.

Чтобы обновить флаг, замените файл `assets/<slug>/index.svg` и запустите `npm run build`. Сохраните у SVG атрибуты `xmlns="http://www.w3.org/2000/svg"` и `viewBox`: они нужны для проверки и масштабирования.

Каталог `examples/` исключён из npm-пакета через поле `files` в `package.json` и дополнительно через `.npmignore`.

## Репозиторий

- GitHub: <https://github.com/russian-flags/kaliningrad-oblast>
- Issues: <https://github.com/russian-flags/kaliningrad-oblast/issues>

## Лицензия

Код пакета распространяется по лицензии MIT. SVG-флаги изображают официальные муниципальные символы и не лицензируются этим пакетом на условиях MIT. Использование названий, эмблем и официальных символов может регулироваться отдельно; подробности см. в [LICENSE](./LICENSE).
