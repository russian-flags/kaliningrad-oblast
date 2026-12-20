# Пример

Демо показывает SVG-флаги из локальной папки `assets` и метаданные из `src/settlements.ts`.

Флаги подключаются через `import.meta.glob("../assets/*/index.svg")`, чтобы пример смотрел прямо в `assets/<slug>/index.svg`.

В `assets` лежат SVG-флаги городов из каталога. Замените `assets/<slug>/index.svg` своим флагом, и демо покажет его при следующей загрузке страницы.

## Запуск

Из корня проекта:

```bash
npm --prefix examples install
npm run example:dev
```

Или из папки `examples`:

```bash
npm install
npm run dev
```

## Сборка

```bash
npm run build
```

Пример проверяет:

- импорт списка городов из `src/settlements.ts`;
- загрузку SVG из локальной папки `assets`;
- отображение городов из каталога Калининградской области.
