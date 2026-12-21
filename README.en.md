# @russian-flags/kaliningrad-oblast

[Русская версия](./README.md)

Native ESM collection of SVG city flags and city metadata for Kaliningrad Oblast, Russia. The package can be used as an npm dependency in JavaScript/TypeScript projects or as a local set of SVG files and lazy loaders.

The [city list](https://ru.wikipedia.org/wiki/Города_Калининградской_области) contains 22 cities. The package includes 18 flags. Townships and villages are excluded.

Some entries represent the surrounding municipality. Reconstructions may differ in detail.

Files live at `assets/<slug>/index.svg`, and the build copies them to `dist/flags/<slug>.svg`.

## Coverage

The collection omits Mamonovo, Polessk, Primorsk and Svetly.

The collection uses municipal flags for Gurevsk, Zelenogradsk and Svetlogorsk. The status of Pravdinsk's former flag after municipal reform remains unconfirmed.

## Preview

City names link to the original flag images on Wikimedia Commons.

| City | Flag | slug |
| --- | --- | --- |
| [Bagrationovsk](https://commons.wikimedia.org/wiki/File:Bagrationovsk_flag.svg) | <img src="./assets/bagrationovsk/index.svg" width="120" alt="Bagrationovsk"> | `bagrationovsk` |
| [Baltiysk](https://commons.wikimedia.org/wiki/File:Flag_of_Baltiysk.png) | <img src="./assets/baltiysk/index.svg" width="120" alt="Baltiysk"> | `baltiysk` |
| [Gvardeysk](https://commons.wikimedia.org/wiki/File:Flag_of_Gvardeysky_district.png) | <img src="./assets/gvardeysk/index.svg" width="120" alt="Gvardeysk"> | `gvardeysk` |
| [Gurevsk](https://commons.wikimedia.org/wiki/File:Flag_of_Guryevsky_district.png) | <img src="./assets/gurevsk/index.svg" width="120" alt="Gurevsk"> | `gurevsk` |
| [Gusev](https://commons.wikimedia.org/wiki/File:ROS_Gusiew_flag.svg) | <img src="./assets/gusev/index.svg" width="120" alt="Gusev"> | `gusev` |
| [Zelenogradsk](https://commons.wikimedia.org/wiki/File:Flag_of_Zelenogradsky_urban_okrug.png) | <img src="./assets/zelenogradsk/index.svg" width="120" alt="Zelenogradsk"> | `zelenogradsk` |
| [Kaliningrad](https://commons.wikimedia.org/wiki/File:Flag_of_Kaliningrad.svg) | <img src="./assets/kaliningrad/index.svg" width="120" alt="Kaliningrad"> | `kaliningrad` |
| [Krasnoznamensk](https://commons.wikimedia.org/wiki/File:Flag_of_Krasnoznamensk_(Kaliningrad_oblast).png) | <img src="./assets/krasnoznamensk/index.svg" width="120" alt="Krasnoznamensk"> | `krasnoznamensk` |
| [Ladushkin](https://commons.wikimedia.org/wiki/File:Flag_of_Ladushkin_(Kaliningrad_oblast).png) | <img src="./assets/ladushkin/index.svg" width="120" alt="Ladushkin"> | `ladushkin` |
| [Neman](https://commons.wikimedia.org/wiki/File:Флаг_Немана.svg) | <img src="./assets/neman/index.svg" width="120" alt="Neman"> | `neman` |
| [Nesterov](https://commons.wikimedia.org/wiki/File:Nesterov_flag.svg) | <img src="./assets/nesterov/index.svg" width="120" alt="Nesterov"> | `nesterov` |
| [Ozyorsk](https://commons.wikimedia.org/wiki/File:Flag_of_Ozyorsky_rayon_(Kaliningrad_oblast).png) | <img src="./assets/ozyorsk/index.svg" width="120" alt="Ozyorsk"> | `ozyorsk` |
| [Pionersky](https://commons.wikimedia.org/wiki/File:Flag_of_Pionersky_(Kaliningrad_oblast).png) | <img src="./assets/pionersky/index.svg" width="120" alt="Pionersky"> | `pionersky` |
| [Pravdinsk](https://commons.wikimedia.org/wiki/File:Flag_of_Pravdinsk_(Kaliningrad_oblast).png) | <img src="./assets/pravdinsk/index.svg" width="120" alt="Pravdinsk"> | `pravdinsk` |
| [Svetlogorsk](https://commons.wikimedia.org/wiki/File:Flag_of_Svetlogorsky_rayon_(Kaliningrad_oblast).png) | <img src="./assets/svetlogorsk/index.svg" width="120" alt="Svetlogorsk"> | `svetlogorsk` |
| [Slavsk](https://commons.wikimedia.org/wiki/File:Flag_of_Slavsky_rayon_(Kaliningrad_oblast).png) | <img src="./assets/slavsk/index.svg" width="120" alt="Slavsk"> | `slavsk` |
| [Sovetsk](https://commons.wikimedia.org/wiki/File:Flag_of_Sovetsk.png) | <img src="./assets/sovetsk/index.svg" width="120" alt="Sovetsk"> | `sovetsk` |
| [Chernyakhovsk](https://commons.wikimedia.org/wiki/File:Flag_of_Chernyakhovsk_(2023).svg) | <img src="./assets/chernyakhovsk/index.svg" width="120" alt="Chernyakhovsk"> | `chernyakhovsk` |

## Features

- Metadata and SVG flags for 18 cities.
- ESM build with TypeScript types.
- Lazy loaders for every flag.
- Flag lookup by slug, code, Russian/English name, or alias.
- Direct SVG imports through `flags/<slug>` or `svg/<slug>`.

## Installation

After publication to npm:

```bash
npm install @russian-flags/kaliningrad-oblast
```

For a local check from a separate consumer project:

```bash
npm install /path/to/kaliningrad-oblast
```

## Quick Start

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
  alt: "Flag of Kaliningrad",
  className: "flag",
});

document.body.append(image);
```

`loadFlag` is an alias for `loadFlagImage`. It lazily imports the requested flag module, creates an `<img>`, and sets `loading="lazy"` and `decoding="async"` by default.

The image creation APIs target browsers and require a global `Image`/DOM. Metadata and lookup helpers work in Node.js without a DOM.

## Direct SVG Imports

```js
import flagUrl from "@russian-flags/kaliningrad-oblast/flags/kaliningrad";
import svgUrl from "@russian-flags/kaliningrad-oblast/svg/kaliningrad";

console.log(flagUrl);
console.log(svgUrl);
```

The extension variant is supported too:

```js
import flagUrl from "@russian-flags/kaliningrad-oblast/flags/kaliningrad.svg";
import svgUrl from "@russian-flags/kaliningrad-oblast/svg/kaliningrad.svg";
```

`flags/<slug>` and `svg/<slug>` point to the same package file:

```text
dist/flags/<slug>.svg
```

Default-importing an SVG returns a URL string and requires a bundler with SVG asset support, such as Vite, webpack, or Parcel. Native Node.js does not import `.svg` files as JavaScript modules; use the metadata API or a regular file path there.

After publication, the package can also serve SVG files through an npm CDN:

```html
<img src="https://unpkg.com/@russian-flags/kaliningrad-oblast@0.1.0/dist/flags/kaliningrad.svg" alt="Flag of Kaliningrad" />
```

## City Lookup

Most functions accept:

- slug: `"chernyakhovsk"`;
- code: `"CHERNYAKHOVSK"`;
- Russian name: `"Черняховск"`;
- English name: `"Chernyakhovsk"`;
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

Input is normalized: leading/trailing whitespace is trimmed, case does not matter, `ё` is treated as `е`, and spaces or `_` are replaced with `-`.

## Preload

`preloadFlag` starts loading an SVG module without waiting for it. This is useful on `hover`, `focus`, or before a row enters the viewport.

```js
import { preloadFlag } from "@russian-flags/kaliningrad-oblast";

button.addEventListener("pointerenter", () => {
  preloadFlag("kaliningrad");
});
```

Unknown values are ignored and do not throw.

## API

| Export | Description |
| --- | --- |
| `settlements` | Metadata array `{ slug, code, nameRu, nameEn, aliases }`. |
| `settlementSlugs` | Array of all available slugs. |
| `normalizeSettlementInput(input)` | Normalizes user input before lookup. |
| `resolveSettlementSlug(input)` | Returns a slug by slug, code, name, or alias. |
| `getFlagModuleLoader(input)` | Returns a lazy flag module loader or `undefined`. |
| `loadFlagModule(input)` | Lazily imports a flag module and throws for unknown input. |
| `loadFlagImage(input, options)` | Loads a flag in the browser and returns an `HTMLImageElement`; rejects for unknown input. |
| `loadFlag(input, options)` | Alias for `loadFlagImage` with the same behavior. |
| `preloadFlag(input)` | Starts module loading without awaiting it. |
| `createFlagImage(src, defaultAlt, options)` | Creates and configures an `<img>` for an SVG flag. |

## Types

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

## Demo

```bash
cd examples
npm install
npm run dev
```

Vite opens the example page in the browser. Unlike the package npm API, the example displays SVG directly from `assets`.

## Development

```bash
npm install
npm run build
npm test
npm run typecheck
npm run pack:dry
npm run release:check
```

Build flow:

1. `scripts/build-source.js` reads `src/settlements.ts`, checks `assets/<slug>/index.svg`, and generates TypeScript sources.
2. `scripts/build.js` builds JavaScript with `esbuild` and copies SVG files to `dist/flags/<slug>.svg`.
3. `tsc -p tsconfig.build.json` emits `.d.ts` files into `dist`.

To update a flag, replace `assets/<slug>/index.svg` and run `npm run build`. Keep the `xmlns="http://www.w3.org/2000/svg"` and `viewBox` attributes for validation and scaling.

The `examples/` directory is excluded from the npm package by `package.json#files` and explicitly by `.npmignore`.

## Repository

- GitHub: <https://github.com/russian-flags/kaliningrad-oblast>
- Issues: <https://github.com/russian-flags/kaliningrad-oblast/issues>

## License

Package code is MIT-licensed. The SVG flags depict official municipal symbols and are not licensed under MIT by this package. Use of names, emblems, and official symbols may be regulated separately; see [LICENSE](./LICENSE) for details.
