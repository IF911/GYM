# Проверки зависимостей GYM

Область: `frontend/package.json` и `frontend/package-lock.json`, включая инструменты
сборки, тестирования и native assets. Публикуется локальная PWA, а native tooling
сохраняется для поддерживаемого upstream-маршрута. Данные пользователя для этих
проверок не нужны.

## Совмещение с openGym 1.4.7: 2026-12-14

Сохранены наши build/security команды, Playwright, `@capacitor/assets`, `sharp`/`uuid`/`tar`
overrides, диапазон Vite и TypeScript `typecheck`. Полный `npm audit` выявил 4 moderate
записи по `css-what` (GHSA-4x64-245j-54h4, GHSA-2xp8-p559-r942, GHSA-9j36-46c5-8qff)
в цепочках `@capacitor/assets → node-html-parser → css-select → css-what` и
`linkedom → css-select → css-what`.

Применены точечные overrides без обновления остальных зависимостей:

- `@capacitor/assets` использует `node-html-parser@9.0.22` (с `css-select@^7.0.0`);
- общий override `css-what@8.1.0` закрывает обе цепочки (`@capacitor/assets` и `linkedom`).

`check-security-tooling.mjs` расширен проверкой версий `node-html-parser@9.0.22`,
`css-what@8.1.0` (в обеих цепочках) и реального разбора HTML-таблицы через `node-html-parser`
(контракт `PwaAssetGenerator`). Node 24.24.0 / npm 11.21.3 использованы во временном runtime;
системная Node не менялась. `--force`, `--legacy-peer-deps` и отключение проверок не применялись.
Полные audits frontend, API, MCP и корневого пакета — 0 vulnerabilities.

## Совмещение с openGym 1.4.6: 2026-12-04

Сохранены наши build/security команды, Playwright, assets, sharp/uuid overrides
и диапазон Vite. Добавлен upstream TypeScript 7.0.2 и обязательный `typecheck`.
В lockfile исправлены уязвимые версии react-router/dom (7.18.7), cross-spawn
(7.1.2), glob (14.0.7), minimatch (11.0.10), ws (8.23.1) и их необходимые зависимости.
Остальные прежние версии оставлены; широкого обновления дерева не выполнялось.

Для единственного потребителя tar — Capacitor CLI 8.5.3 — закреплён tar 8.0.2.
Scoped override CLI при его переиспользовании assets npm разрешал как tar 7.5.24;
общий override `tar` обеспечивает одну безопасную версию. Реальная распаковка
через CLI, Xcode parse/write/reparse и PNG generation прошли после чистой установки.
Основной и используемый assets CLI совпадают; sharp 0.35.5 и uuid 11.1.1 сохранены.
Полный frontend audit, включая dev dependencies: 0 vulnerabilities.
Node 24.23.0 / npm 11.21.3 использованы во временном runtime; системная Node не менялась.
`--force`, `--legacy-peer-deps` и отключение проверок не применялись.

API и MCP обновили только транзитивный cross-spawn с 7.0.6 до 7.1.2.
Чистые установки и полные audits обоих пакетов — 0 vulnerabilities;
API — 1132/1132, MCP — 173/173 и plain-node import checks 25/25.
API trainer copy перегенерирована штатным скриптом из сохранённых локалей.

Основания: [cross-spawn advisory](https://github.com/advisories/GHSA-ghv9-86vm-4v8m),
[второй cross-spawn advisory](https://github.com/advisories/GHSA-m6qr-m48x-3xhh),
[tar PAX advisory](https://github.com/advisories/GHSA-mpg7-vg3p-wc3m),
[npm overrides](https://docs.npmjs.com/cli/v11/configuring-npm/package-json/#overrides).

## Совмещение с openGym 1.4.5: 2026-11-17

Сохранены команды локальной сборки и аудита, зависимости Playwright и
`@capacitor/assets`, ограничения Vite и overrides инструментов сборки.
Чистая установка frontend и полный audit/tooling прошли. API и MCP обновили
только транзитивный Hono в lockfile до 4.13.19. Чистые установки обоих пакетов
прошли с нулём уязвимостей, API — 1084 теста, MCP — 153 теста.
Исправления описаны в [релизе Hono 4.13.16](https://github.com/honojs/hono/releases/tag/v4.13.16).

## Совмещение с openGym 1.4.4: 2026-11-04

Прямые зависимости и существующие scoped overrides сохранены. Полный audit выявил
три moderate записи в одной dev-цепочке `@capacitor/cli → rimraf → glob → minimatch`.
В lockfile обновлены только `rimraf` 6.1.4, `glob` 14.0.3, `minimatch` 11.0.4
и необходимые им `path-scurry` 3.0.0 и `@isaacs/nonrecursive-glob-match` 1.0.3.
Обновление выполнено штатным npm под Node 24; `--force` и `--legacy-peer-deps`
не применялись. Прямые зависимости не расширены.

Основания: [glob AbortSignal advisory](https://github.com/advisories/GHSA-3g3m-2fjr-6pw4)
и [minimatch amplification advisory](https://github.com/advisories/GHSA-g3hv-75wg-m249).
После чистой установки lockfile полный frontend audit — 0 vulnerabilities.
Реальные consumer checks CLI tar/Xcode/PNG прошли.

В API и MCP точечно обновлён транзитивный `@hono/node-server` до 2.1.6 по
[advisory](https://github.com/advisories/GHSA-rmxm-3fg6-px4f); это совпадает с
последующим исправлением автора. Прямые manifests не менялись, `qs` 6.17.0 в MCP
сохранён. Чистые установки и полный audit API/MCP — 0 vulnerabilities;
API — 800 тестов, MCP — 138 тестов и 19 plain-node imports PASS.

## Совмещение с openGym 1.4.3: 2026-10-27

Приняты зависимости 1.4.3, включая React 19.3.1, Vite 8.3.5 и новые upstream helpers.
Vite ограничен текущей minor-веткой `~8.3.4`; Vitest/coverage остаются 4.1.12,
happy-dom — 21.0.4. Сохранены Playwright 1.62.1, `@capacitor/assets` 3.0.5 и наши
реальные consumer checks. Удаление assets из upstream не переносится в локальный проект:
проверка совместимости icon/Xcode/template tooling остаётся обязательной.

Прежние overrides для assets/CLI, sharp 0.35.5 и xcode/uuid 11.1.1 сохранены. Дополнительно
для CLI закреплён tar 7.5.22: upstream lock возвращал 7.5.21, а npm сохранял старое разрешение
после добавления override. Lock пересоздан отдельно под Node 24/npm 11 с точными прежними
прямыми версиями; затем исходные диапазоны восстановлены и выполнена чистая `npm ci`.
Флаги `--force` и `--legacy-peer-deps` не применялись. Полный frontend audit — 0;
распаковка настоящим CLI, Xcode parse/write/reparse и PNG generation проходят.

Дополнительно проверены backend-модули релиза. API audit — 0. В MCP найдены и исправлены
только две транзитивные зависимости: body-parser 2.4.0 и fast-uri 3.1.9, без изменения
прямых диапазонов MCP и без включения сервера/AI в LOCAL PWA. После обновления lockfile
MCP audit — 0, все 128 тестов и plain-node import graph проходят.
Первичные источники: [body-parser advisory](https://github.com/advisories/GHSA-27r3-jxmh-p828),
[fast-uri advisory](https://github.com/advisories/GHSA-w74x-v6f9-j3xg).

## Исправления от 2026-10-24

Исходный полный `npm audit`: 12 уязвимых пакетов — 6 moderate, 5 high и 1 critical.
Часть записей описывала одну уязвимую цепочку и её зависимые пакеты.

| Цепочка | Исправленная установленная версия |
|---|---|
| Vite | 8.1.6, текущая minor-ветка закреплена `~8.1.6` |
| Vitest, mocker и coverage | 4.1.12, без перехода на Vitest 5 |
| happy-dom | 21.0.4, исправление ESM code injection |
| assets → старый CLI → tar 6 | assets использует CLI 8.5.3 из проекта; tar 7.5.22 |
| assets → sharp/libvips | sharp 0.35.5 |
| CLI и trapezedev → xcode → uuid | uuid 11.1.1, CommonJS API для xcode сохранён |

Обновлены только четыре прямые dev dependencies. Все прямые production dependencies
сохранили версии предыдущего выпуска. Для transitive dependencies без готового
обновления родительского пакета применены scoped npm overrides:

- `@capacitor/assets` использует основной `@capacitor/cli` через `$@capacitor/cli`
  и `sharp@0.35.5`;
- `xcode` использует `uuid@11.1.1`.

Замена только tar 6 на tar 7 внутри CLI 5 несовместима: старый template consumer
вызывает default export, которого у tar 7 нет. Поэтому устаревшая копия CLI 5
удалена из дерева зависимостей, а распаковка проверяется через настоящий CLI 8.
Перенос на uuid 12+ не нужен: xcode использует CommonJS `require` и `v4()`.

При обновлении npm 10.9.9 упала в Arborist `loadPeerSet` с сообщением
`Cannot read properties of null (reading 'edgesOut')`. npm также сохраняла
устаревший nested CLI в прежнем lockfile вопреки override. Чистое разрешение
с фиксированными прежними версиями остальных прямых зависимостей выполнено
отдельно под Node 24/npm 11; затем итог проверен обычной `npm ci`. В итоговый
package.json возвращены исходные диапазоны неизменённых зависимостей.
`--force` и `--legacy-peer-deps` не применялись.

Первичные источники: [npm overrides](https://docs.npmjs.com/cli/v11/configuring-npm/package-json/#overrides),
[Vite 8.1.6](https://github.com/vitejs/vite/releases/tag/v8.1.6),
[Vitest 4.1.12](https://github.com/vitest-dev/vitest/releases/tag/v4.1.12),
[happy-dom 21.0.4](https://github.com/capricorn86/happy-dom/releases/tag/v21.0.4).
Конкретные версии и цепочки дополнительно проверяются по установленному дереву npm.

## Обязательная проверка

Под Node 24, из `frontend/` полного Git checkout (проверка xcode использует копию
native-проекта; публичный архив исходников PWA не содержит `frontend/ios/`):

```sh
npm ci
npm run check:security
npm test
npm run typecheck
node scripts/check-locales.mjs
npm run test:fatigue-probe
npm run build:local
```

`check:security` выполняет полный `npm audit --audit-level=low`, включая dev
dependencies. Audit не фильтруется через `--omit=dev` и не замалчивает ошибку.
Затем `check-security-tooling.mjs` проверяет реальные consumer API:

1. Создание synthetic tar и распаковку настоящим `extractTemplate` из CLI,
   разрешаемого в контексте assets.
2. Parse/write/reparse временной копии Xcode-проекта и генерацию UUID.
3. Загрузку synthetic PNG через `InputAsset` и генерацию иконок через
   `PwaAssetGenerator`, с проверкой формата и размеров каждого PNG.

Файлы теста создаются в отдельном временном каталоге; source native-проектов,
иконки приложения, упражнений и дневник не изменяются. В тесте нет сетевых загрузок.
Проверка закреплена в Pages release и upstream validation. Скрипт и команда
защищены updater от автоматической замены.

happy-dom 21 добавил Web Animations, которые не завершаются синхронным продвижением
Vitest fake timers. Три swipe-теста используют небольшой локальный animation mock с
виртуальным временем. Проверки удаления, Undo и RTL сохранены; анимации не отключены
глобально, production `use-swipe-row.js` не менялся. Реальное поведение PWA отдельно
проверяется браузером, без этого тестового mock.

При следующем обновлении overrides нужно одновременно проверить `npm ls`, полный
audit, эти consumer checks и обязательную проверку PWA upgrade. Нулевой audit
сам по себе не подтверждает совместимость API и сохранность дневника.
