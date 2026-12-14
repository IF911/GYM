# GYM PWA: передача результата

Дата актуализации: 2026-12-14. Source: `IF911/GYM`, `main`; upstream
`DuarteSantos8/openGym@1160bc003c7f568482331a089dcba18e6a472036` (релиз `v1.4.7` `30ae44c5` + обновление образов Kubernetes).
История upstream сохранена. Рабочая копия: `work/gym`.

## Ручное обновление до openGym 1.4.7 и улучшения: 2026-12-14

Пользователь разрешил совмещение с 1.4.7 и внедрение предложенных улучшений. База GYM —
`ee5caf98d575e57640a29c87e23e49e659bd6e9b`. Автоматика ранее штатно остановилась в
[issue #32](https://github.com/IF911/GYM/issues/32) из-за изменений в 14 защищённых файлах.

Выполнено:
- Приведена в порядок рабочая копия `work/gym`: удалены prunable worktrees (`1.4.5`/`1.4.6`)
  и слитая ветка `codex/gym-1.4.6-20261204`, зафиксированы `AGENTS.md` и ссылка `@AGENTS.md`
  в `CLAUDE.md` (`9038df57a`).
- Совмещён `upstream/main` (`1160bc003`, релиз `1.4.7`) с сохранением обоих родителей
  (`6addf1722`). Сохранены LOCAL без аккаунта и API, приватный импорт плана, русский каталог,
  15 пользовательских формулировок UI, калории `met-v1`, GYM-Health v2, JSON/ZIP backup,
  подтверждаемая перезагрузка и ограничения upstream-workflows. Импорты локальных модулей
  переведены на новые `.ts`-пути (`workout-model.ts`, `exercises.ts`, `plates.ts`, `bar.ts`,
  `format.ts`, `history.ts`, `dumbbells.ts`, `gym-inventory.ts`, `sync-merge.ts`).
  В `vite.config.js` принят upstream-фильтр `lazy` (#1968) поверх локального `sw-local.js`.
  В `settings-pages.js` сохранена проверка активной Christmas-темы для Advent calendar; в
  `StreakCalendar.test.jsx` устранён сбой перехода границы месяца, в `Stats.ex-remember.test.jsx`
  выбран валидный для 1RM barbell squat (`0043`).
- В `frontend/package.json` закрыты 4 moderate записи `css-what` (GHSA-4x64-245j-54h4,
  GHSA-2xp8-p559-r942, GHSA-9j36-46c5-8qff) через overrides `node-html-parser@9.0.22` (внутри
  `@capacitor/assets`) и `css-what@8.1.0`; `check-security-tooling.mjs` расширен проверкой
  версий и реального разбора HTML через `node-html-parser`.
- Улучшения (`03a9588c7`): принято исправление техники `0137` («бади-ап») в русском каталоге,
  убрано дублирование текста после «Примечание к исходнику:» в 22 карточках с регрессией в
  `ru-catalogue.test.js`; `catalogue/i18n/ru.json` добавлен в `isProtected` (`upstream-sync.mjs`);
  уведомления о блокировке расширены тегом релиза upstream, числом коммитов и ссылкой `compare`;
  проверка `build-health-shortcut.test.py` добавлена в job `validate` в `upstream-sync.yml`.

Проверки под временным Node 24.24.0 / npm 11.21.3:
- Frontend: 1047 файлов, 12 029/12 029 тестов PASS, `check:native-localizations` PASS, `typecheck` PASS.
- API: 1177/1177 PASS (после регенерации `api/trainers/push-copy.js`); MCP: 13 файлов, 218/218 PASS.
- Полные audits frontend, API, MCP и корневого пакета — 0 vulnerabilities; `check-security-tooling.mjs` PASS.
- `upstream-sync.test.mjs`: 13/13 PASS; `build-health-shortcut.test.py`: 7/7 PASS.
- Локали: 29 языков по 6070 ключей; `catalogue/build.mjs --check`, `build-coach-assets.mjs --check`,
  `build-api-docs.mjs --check` PASS.
- Fatigue/history probes: 108 000 и 2100 сравнений PASS.
- `build:local` PASS: 6554 stills, 6554 animations, `source.tar.gz` — 9166 исходных файлов.
- Мобильный Chrome (`390×844`): переходы `1.4.6 → 1.4.7` (понедельник `2026-10-26` и вторник
  `2026-10-27`) и same-build `1.4.7 → 1.4.7` PASS: сохранены история, активная тренировка и
  продолжение подхода, программы, вес, custom exercise и 68 B IndexedDB media, JSON/ZIP export и
  офлайн-импорт, язык, калории и Health markers; внешних/API/write-запросов и page errors — 0.

Релиз `5242c6956` отправлен в `main`.
- [GYM local PWA 49355606788](https://github.com/IF911/GYM/actions/runs/49355606788) — `success`,
  опубликована версия `1.4.7` на [if911.github.io/GYM](https://if911.github.io/GYM/).
- [GYM upstream sync 49355606186](https://github.com/IF911/GYM/actions/runs/49355606186) — `success`,
  [issue #32](https://github.com/IF911/GYM/issues/32) закрыта автоматически как `completed`.
- На живом сайте сверены SHA-256 `index.html`, `sw.js`, `manifest.json`, `GYM-Health` v2,
  `LICENSE`, `NOTICE.md` и всех 69 подключённых оболочкой бандлов (`assets/index-Do_yVhun.js`
  содержит `"1.4.7"`): 100% совпадение с локальной сборкой.

Остаётся за владельцем:
- В настройках GitHub репозитория `IF911/GYM` отключить Dependabot version updates и закрыть
  8 устаревших Dependabot PR (`#3, #17, #18, #21, #23, #25, #28, #31`) — локальный `gh` не авторизован.
- Живая проверка записи `GYM-Health v2` в Apple Health на физическом iPhone.

Откат: приостановить `GYM upstream sync`, сохранить JSON/ZIP backup в приложении, затем выполнить
`git revert 5242c6956 03a9588c7` и `git revert -m 1 6addf1722` с проверкой и штатной публикацией
через `GYM local PWA`. Реальный дневник телефона не использовался; credentials не менялись,
ротация не требуется.

## Ручное обновление до openGym 1.4.6: 2026-12-04

Пользователь разрешил обновление с сохранением наших доработок. База GYM —
`9c2bd803750cdc9da0f105decd7361e5787e0be3`; предыдущая публикация — `70a24b083`.
Совмещён стабильный тег 1.4.6. Изменения 10 защищённых файлов ранее остановили
автоматику в [issue #27](https://github.com/IF911/GYM/issues/27).

Сохранены LOCAL без аккаунта и API, приватный импорт плана, русский каталог,
калории `met-v1`, GYM-Health v2, JSON/ZIP backup и подтверждаемая перезагрузка.
В истории сохранена наша карточка калорий; новый native-расчёт автора выключен
в LOCAL, поэтому запасной вес 75 кг и вторая оценка не подменяют данные владельца.
В новинках скрыта недоступная функция часов. Новый workflow проверки Android
release assets ограничен repository автора. TypeScript-проверка 1.4.6 включена
в локальную публикацию и upstream validation, команда защищена updater.

| Поведение | Проверки |
|---|---|
| Наши калории без native-оценки; прежние Health markers | `sheets.local-energy.test.jsx`, `WorkoutEnergy.test.jsx`, `workout-calories.test.js` |
| LOCAL, backup, отсутствие аккаунта и сетевых запросов | `useStore.local.test.js`, `local.test.js`, `Settings.local.test.jsx`, `Integrations.local.test.jsx` |
| Русский каталог, прежние тексты и новые UI строки | `ru-catalogue.test.js`, `exercise-names.test.js`, `check-locales.mjs` |
| Подходы, оборудование, разминки и статистика 1.4.6 | upstream `history`, `dumbbells`, `warmup-ramp`, `relative-strength`, `effort-stats` suites |
| Прежний дневник, активная тренировка и JSON/ZIP с медиа после обновления | `check-local-upgrade.mjs`, два дня недели, искусственные записи |
| Только доступные новинки; безопасная автоматика | `whats-new.local.test.js`, `upstream-sync.test.mjs` |

Совмещение и проверки выполнены в отдельной рабочей копии. Frontend — 984 файла,
11 022/11 022 теста; API — 1132/1132; MCP — 173/173 и 25 plain-node import checks.
Typecheck и native localization checks прошли. Полные audits frontend, API, MCP
и корневого package — 0 vulnerabilities; реальные tar/Xcode/PNG consumer checks прошли.
Updater — 12/12, GYM-Health — 7/7. Локали — 26 языков по 5973 общих ключа;
русские названия, инструкции и все 5632 описания упражнений сохранены.
Проверки catalogue, coach assets и API docs прошли после штатной генерации.
Fatigue/history probes — 108 000 и 2100 сравнений. LOCAL build и проверка shell прошли.

Chrome с изолированным профилем прошёл переход 1.4.5 → 1.4.6 для понедельника
и вторника: подтверждение обновления, сохранение незавершённого ввода, дневника,
активной тренировки и продолжение нового подхода с повторной перезагрузкой.
JSON и ZIP восстановлены офлайн; байты custom media, язык, калории и Health markers
совпали. Внешних/API/write-запросов и page errors — 0. Повторный сценарий
1.4.6 → 1.4.6 также прошёл: тест выбирает новый workout layout через настоящий UI.
Файл sheets.jsx с нашими калориями дополнительно защищён от автоматической замены.

Релиз `c399061005329bfef5ce4de47845045205da504b` отправлен в `main`.
[GitHub Pages 47294274088](https://github.com/IF911/GYM/actions/runs/47294274088)
успешно повторил проверки и опубликовал 1.4.6.
[Upstream sync 47294274100](https://github.com/IF911/GYM/actions/runs/47294274100)
успешно проверил текущую базу и оба браузерных сценария; issue #27 автоматически
закрыта как completed. Непроверенных upstream commits в опубликованный релиз не добавлялось.

На [публичном GYM](https://if911.github.io/GYM/) сверены SHA-256 всех 254 файлов
оболочки и двух образцов лицензированных медиа; 9035 файлов source.tar.gz совпали
с Git blobs релиза. Подписанный GYM-Health v2 и notices совпали. Изолированный
мобильный Chrome подтвердил версию 1.4.6, сохранение и продолжение тренировки,
русские описания онлайн/офлайн, экспорт и офлайн-импорт JSON/ZIP с побайтовым
восстановлением искусственного изображения и сохранением калорий/Health markers.
Ручная проверка обновления сообщает актуальную версию без повторного баннера.
Внешних/API/write-запросов и page errors — 0.

Основная рабочая копия fast-forward обновлена; frontend зависимости установлены
из проверенного lockfile, локальная сборка прошла и совпала по 254 shell-файлам.
Обязательных незавершённых этапов релиза нет. Опциональная проверка владельцем —
реальная запись Apple Health на физическом iPhone. Нового backlog релиза нет.
Этот документационный commit фиксирует delivery и не меняет опубликованную сборку.
Реальный дневник телефона не использовался. Признаков компрометации credentials
нет, ротация не требуется. Фактическая запись в Apple Health на физическом iPhone
остаётся проверкой владельца; браузерная проверка не заменяет Apple runtime.

Откат — `git revert -m 1 c39906100`, проверка и штатная Pages-публикация;
для удержания прежней версии сначала приостановить upstream sync. Данные телефона
не очищаются. Перед откатом сохранять JSON/ZIP backup в самом приложении.

## Ручное обновление до openGym 1.4.5: 2026-11-17

База GYM — `3212841851e50238e490ce05993504ae71299e3f`, последняя опубликованная 1.4.4.
Стабильная 1.4.5 совмещена вместе с двумя последующими изменениями документации
автора до `e4a68a94`. Блокировка ручного разбора защищённых файлов —
[issue #27](https://github.com/IF911/GYM/issues/27).

Пауза тренировки, оборудование, отдельные веса и заметки по залам, журнал,
интервалы и настройки замен приняты из 1.4.5. Сохранены наш приватный импорт
программ и отложенный тур на его экране, вычисление калорий, GYM-Health,
настройки русского каталога, сетевые ограничения и подтверждаемая перезагрузка
после получения обновления. В LOCAL WebDAV, openNutrition и OIDC блокируются до
транспорта. Настройки показывают возможности устройства, а маршруты файлового
импорта и CSV остаются доступны. Задачи CI автора ограничены его репозиторием.

Проверка перехода использует искусственный дневник и оболочку предыдущей
публикации. Она сверяет незавершённую тренировку, продолжает её через UI и
проверяет сохранение нового подхода после перезагрузки. Старые JSON и ZIP
экспортируются из 1.4.4 и восстанавливаются в 1.4.5 без сети. Перед импортом
ZIP исходный тестовый blob удаляется из IndexedDB, после импорта сравниваются
все байты и ссылка на медиа. Тесты также проверяют сохранённые калории и отметки
Health. Сборка и интеграционные тесты GYM-Health проверяют подписанный файл,
его целостность и передачу параметров в «Команды». Фактическая запись в Apple
Health на физическом iPhone требует проверки владельцем устройства.

Перед публикацией прошли 918 файлов и 10 219 frontend тестов, 1084 API теста
и 153 MCP теста. Аудит зависимостей чистый. Проверки сборки GYM-Health — 7/7,
updater — 12/12, интерфейс — 25 языков по 5830 общих ключей. Русский каталог
из 5632 упражнений и пакет GYM-Health совпадают с 1.4.4. Проверка расчётов
нагрузки прошла 108 000 сравнений, истории — 2100 сравнений. Локальная сборка
прошла, архив исходников проверен. Браузерные сценарии обоих дней сохраняют
историю, язык, вес, программы и активную тренировку. Внешних/API-запросов
и ошибок страницы не обнаружено.

Релиз `70a24b083cbb10700ea3dd49b8d4c07aeb45106f` отправлен в `main`.
[GitHub Pages 44076793442](https://github.com/IF911/GYM/actions/runs/44076793442)
прошёл сборку, полный набор проверок и публикацию. Сверены SHA-256 всех 243 файлов
оболочки и двух образцов медиа. Все 8890 файлов публичного архива исходников
совпадают с Git blobs релиза. Подписанный GYM-Health v2 на сайте совпал по SHA-256.
Изолированный браузер на [опубликованном GYM](https://if911.github.io/GYM/)
прошёл запись и продолжение тренировки, повторную проверку актуальности версии,
экспорт и офлайн-импорт JSON/ZIP с медиа. Сетевые запросы ограничены GET к файлам
GYM, ошибок страницы нет. Реальный дневник телефона в проверках не использовался.

Обязательных незавершённых этапов релиза нет. Отдельный ознакомительный запуск
на физическом iPhone проверит системное подтверждение и фактическую запись в
Apple Health. Upstream `e4a68a94` уже в истории `main`. Проверки updater
прошли локально, отдельный удалённый запуск upstream-sync на момент публикации
ещё не наблюдался. Этот документационный commit не меняет сборку сайта.

Откат этой версии — `git revert -m 1 70a24b083` с проверкой и публикацией
через GYM local PWA. Если требуется удержать старую версию, предварительно
приостановить GYM upstream sync. Данные телефона при откате не очищаются.
Признаков компрометации credentials нет, ротация не требуется.

## Ручное обновление до openGym 1.4.4: 2026-11-04

После аудита пользователь разрешил обновление, проверки и публикацию («окей, делай»).
База GYM — `6b4157438e6a1833510a2e457a3aba517f2ece24`; принят стабильный тег 1.4.4,
а не непроверенная замена нашей ветки. Оба родителя истории сохраняются.
Автоматический sync остановился в issue #24 на защищённых файлах: это ожидаемая
проверка границ локального режима, а не потеря дневника.

Первый локальный merge — `ecf2da4de`. Дополнительно проверены и совмещены 10
последующих коммитов автора до `a75b92218`: они не меняют runtime интерфейса PWA,
но исправляют дату недели программы в coach payload, Hono, отмену параллельных
попыток входа и нестабильные fixtures/CI. Ошибка недели воспроизведена штатным
API-тестом (3 вместо ожидаемых 2); авторский перенос `now` исправляет её, итоговый
API suite — 800/800. Native/mirror workflows сохраняют guard repository автора.

Приняты сравнение подходов, заметки к отдельным подходам и их CSV-экспорт, подсказки
замен, модули интерфейса, программы блоками, исправления iPhone PWA и доступности.
Запуск программы остаётся явным действием пользователя и не меняет прежний A/B план
сам по себе. Классификация мышц 668 упражнений меняет расчёт нагрузки старой истории;
русские имена, описания, техника и локальные примечания должны оставаться прежними.

LOCAL Modules показывает только поддерживаемые разделы; presets не меняют скрытые
Health/Watch/Coach/Integrations flags. Integrations и поиск предлагают только импорт
файла и CSV; native/server API не вызываются. Наши калории и Health Shortcut не
зависят от native Health-модуля. YouTube в LOCAL открывается явной внешней ссылкой,
без iframe внутри PWA. Эти локальные overlays и их тесты добавлены в защиту updater.

При проверке same-build обнаружена гонка QA fixture: после Nice! отложенный effect
ChallengesCard записывал runtime state поверх прямой тестовой подстановки в
localStorage. Трасса показала запись через 9–17 ms после seed. Реальный UI
Create exercise → Save → немедленный export → reload → offline export сохраняет
упражнение. Исправлен только seeding браузерной проверки: сначала пустой
same-origin документ тестового сервера, затем seed и запуск приложения; все
проверки сохранности остаются. То же сделано для offline reset. Проверочный профиль
явно уже видел tour (`gym_tour_v1.offered`), чтобы обучающий overlay не перекрывал
сценарий дневника; App/Tour не меняются. Production storage и Challenges не меняются.

Проверки сохранности: `useStore.local.test.js` (старый backup, merge/replace,
calorie/Health markers), LOCAL API/privacy и service-worker tests, Health builder,
RU catalogue и locale checker; новые функции покрываются upstream set-note,
set-trend, alternatives, modules и programmes suites. Настоящий переход со сборки
1.4.3 проверяется `check-local-upgrade.mjs` с искусственным дневником, активной
тренировкой, программами, весом и IndexedDB media, JSON export и offline import.

Проверки перед публикацией под Node 24.22.1:

- Frontend: 670 файлов, 7943 теста PASS. Старые проверки More раскрывают настоящее
  подменю; Stats выбирает валидный для 1RM barbell squat вместо sled leg press.
- API: 800/800; MCP: 138/138 и 19 plain-node imports PASS.
- Полный frontend/API/MCP audit — 0 vulnerabilities. Consumer checks CLI tar,
  Xcode и PNG PASS; прямые frontend dependencies сохранены.
- Health builder — 7/7; updater — 12/12; locales — 19 × 3616 ключей.
- Fatigue — 108000, history-edit — 1800 сравнений, PASS. LOCAL build прошёл.
- 13 исходных runtime LOCAL/Health/worker/backup компонентов
  и все 5 русских catalogue/name/description/technique/review файлов побайтно
  совпадают с прежней версией. Storage key остаётся `gym_state_v1`.
- Старый → новый release: Monday/Tuesday paths PASS. Финальный trusted script
  same-build Monday и upgrade Tuesday прошёл параллельно: история, active,
  3 программы, вес, custom exercise, 8 bytes media, язык, calorie/Health сохранены;
  JSON export/offline import PASS; external/API/write requests и page errors — 0.

Состояние: commit/push и публикация завершены. Продуктовый release —
`8b7ba905ddd487ee9aea7f6ec25a41e22b256ccd`, включая два merge и исправление тура.
[Pages 41825186828](https://github.com/IF911/GYM/actions/runs/41825186828) — success,
включая полный frontend suite с новой регрессией, security/tooling, Health,
locales, fatigue, build и deploy.
[Upstream verification 41823821977](https://github.com/IF911/GYM/actions/runs/41823821977)
— success: оба browser paths прошли, promote корректно skipped без новых изменений.
[Issue #24](https://github.com/IF911/GYM/issues/24) закрыта как completed.

Дополнительная проверка LOCAL entrypoints обнаружила пересечение первого тура с
`/import-plan`: предложение тура перекрывало ввод защищённой ссылки и кода.
App откладывает предложение только на этом LOCAL экране; вход отменяет ожидающий
таймер, выход сохраняет возможность тура на Home. Новый `App.local-tour.test.jsx`
использует настоящие App/PlanLink/Tour: до исправления 4/5 FAIL, после — все 5 PASS;
вместе с существующими PlanLink/Tour suites — 4 файла / 68 тестов PASS. Другие
маршруты сохраняют прежний timing. Публикация merge `690f76cbe` прошла
[Pages 41823821892](https://github.com/IF911/GYM/actions/runs/41823821892);
отдельный fix `8b7ba905d` также опубликован и прошёл финальную live-проверку.

Live сверка `https://if911.github.io/GYM/`:

- SHA-256 всех 176 файлов оболочки (без media и gzip-контейнера исходников)
  совпадает с окончательной локальной сборкой. Прочитаны все 8234 уникальных файла
  публичного source archive и сравнены с Git blobs release `8b7ba905d`;
  private/runtime/env файлов и личных записей тренировок нет. LICENSE/NOTICE сохранены.
- Проверены образцы still/clip `0001`, manifest — GYM, standalone, scope/start `./`.
- Изолированный mobile Chrome 390 × 844 на настоящем сайте: сохранены история,
  active, 3 программы, вес, custom exercise, media 8 bytes, calorie/Health и язык;
  JSON export, перезапуск, offline import и проверка актуальной версии PASS.
  Повторено с датой Halloween и с текущей датой. External/API/write requests и
  page errors — 0; новые экраны Modules/Integrations просмотрены.
- Окончательный локальный build `8b7ba905d`: старый → новый Monday и same-build
  Tuesday PASS. Фактическая проверка на физическом iPhone/Safari не выполнялась;
  это остаётся необязательной проверкой владельца.

Обязательных незавершённых этапов выпуска нет. Необязательный backlog: прежняя
неассоциативность слияния трёх конкурирующих копий workout (описана в записи
2026-10-28 ниже), физический iPhone/Safari. Синхронизация между устройствами и
native HealthKit остаются вне LOCAL PWA. Реальный дневник телефона не читался.
Новые credentials не создавались, признаки компрометации не обнаружены,
ротация не требуется. Следующий documentation commit фиксирует этот delivery;
он не меняет опубликованные код и source archive release `8b7ba905d`.

Откат полного выпуска: сначала приостановить GYM upstream sync, сохранить JSON/ZIP
в приложении, затем локально выполнить `git revert 8b7ba905d`,
`git revert -m 1 690f76cbe`, `git revert -m 1 ecf2da4de`; проверить результат
и отправить одним push для штатной Pages публикации. Не применять reset/force push.
Данные телефона не откатываются и не очищаются; перед сменой формата хранить backup.
Реальные записи телефона не используются ни локальными тестами, ни GitHub Actions.
Новые credentials не создаются; признаков компрометации нет, ротация не требуется.

## Исправление повторного баннера обновления: 2026-10-28

Пользователь сообщил, что «Обновить» не убирает баннер на iPhone, и разрешил исправление
с сохранением наших доработок и дневника. На текущем release `a86d4a598` точный симптом
воспроизведён в отдельном mobile Chrome: manual check → Update → настоящий reload → manual
check → повторный баннер. Entry документа и worker совпадают, но document styles содержат
`index.css` и lazy `halloween.css`, тогда как HTML shell worker содержит только `index.css`.
Прежний compareShell принимал поздние стили за обновление; кнопка штатно перезагружала ту же
версию. Искусственный дневник при RED-проверке сохранился.

Updater теперь фиксирует entry и первоначальные stylesheet при создании; main запускает его
до React render, async registration и lazy theme/screen imports. Проверка CSS-only обновлений
сохранена, имена CSS не фильтруются. Worker, storage key, дневник и backup format не меняются.
Новая unit regression сначала RED (`available: true` вместо `false`), после исправления PASS.

В browser smoke устранено слепое место: наличие updater больше не определяется только по
изменяемой надписи Check for GYM updates. Когда старый клиент уже пишет Update GYM, тест
по-прежнему использует его настоящую кнопку. После reload и загрузки lazy CSS smoke вручную
проверяет актуальность и требует отсутствия баннера. Раньше такой сценарий мог пройти через
собственный page.reload(), а повторный ложный баннер оставался незамеченным.

Проверка upstream на 28 октября: stable release по-прежнему
[v1.4.3](https://github.com/DuarteSantos8/openGym/releases/tag/v1.4.3).
`upstream/main@b6cfe2bbd` после нашей базы меняет только README и изображения. Ветка
`release-1.4.4@b4c327afd` ещё не опубликована как stable и содержит отдельный большой набор
новых функций; исправления этого LOCAL updater в ней нет. Android updater fix `2479b4b50`
уже входит в нашу 1.4.3. Срочных новых upstream исправлений для GYM не найдено; ветка
release-1.4.4 не сливалась. README-only изменения main приняла штатная автоматика ниже.

Проверки перед публикацией: targeted updater/banner/settings — 3 files / 25 tests PASS,
итоговый полный frontend — 559 files / 6644 tests PASS, security — 0 vulnerabilities и consumers PASS,
Health builder — 7 tests PASS, locales — 19 × 2576 keys, fatigue/history — 108000 + 1800
comparisons PASS. LOCAL build прошёл. Исходный same-build browser repro теперь GREEN:
lazy Halloween CSS загружен, manual checks и reload не возвращают ложный баннер.
Настоящий переход со старого release прошёл с controllerchange, `deliberateUpdateUI: true`
и `currentVersionAfterReload: true`. Сохранены история, active workout, 3 программы, вес,
custom exercise, 8 bytes IndexedDB media, калории, Health и язык; JSON export и offline import
прошли, external/API/write requests и page errors — 0.

Первый Pages run 40713725317 остановился в property suite на seed `-1750993981`, path
`50:2:1:1:1:2:1:2:1`. Минимальный пример содержал исправление 60 kg на те же 60 kg:
генератор ошибочно ставил новый stamp workout и таким no-op перевешивал удаление другой копии.
Прямой вызов настоящего `editCompletedSession → saveWorkoutEdit → stampChange` подтвердил:
workout stamp при таком Save не меняется, а profile timestamp меняется. Исправлена только
модель no-op в property fixture; общий stampChange, распределение операций и merge oracle
сохранены. Добавлены producer parity и минимальная regression; исходный seed replay PASS,
6 properties × 2000 runs и 2 regressions PASS. Production merge-код не менялся.

Независимый upstream validation 40713725556 прошёл полный suite и browser upgrade для обеих
дат, после чего штатная автоматика приняла последний README-only commit автора `b6cfe2bbd`
как `af462d7de`. Код исправления updater сохранён. [Pages 40714587452](https://github.com/IF911/GYM/actions/runs/40714587452)
завершился success и опубликовал исправленное приложение. Test-only коррекция fixture
`45593dfd99bce10a86ae5ef8d2e2d3ad4c9d1e2a` также отправлена и опубликована:
[Pages 40715724531](https://github.com/IF911/GYM/actions/runs/40715724531) — success,
включая полный suite, security, Health, locales, fatigue, build и deploy.

Финальная live сверка подтвердила SHA-256 всех 156 static files и 7822 уникальных source
files в публичном archive; все совпадают с release `45593dfd9`. Повторный live mobile smoke
после этой публикации подтвердил `currentVersionAfterReload: true`: баннер не возвращается
после reload и manual check при загруженной Halloween теме. История, active, программы,
вес, custom media, калории, Health markers и язык сохраняются; export/offline import PASS,
external/API/write requests и page errors — 0. Все тестовые записи искусственные; реальный
дневник телефона не читался и не отправлялся в GitHub.

Обязательных незавершённых этапов hotfix нет. Следующий documentation commit фиксирует
delivery; опубликованное приложение и archive соответствуют `45593dfd9`.
Для отката updater выполнить `git revert 4218f19e4` и штатную Pages публикацию;
test-only коррекция `45593dfd9` может оставаться. Данные не откатываются и не очищаются. Новых credentials нет,
признаков компрометации нет; ротация не требуется. Физический iPhone/Safari остаётся
опциональной проверкой владельца.

Отдельный backlog: существующая ещё до 1.4.3 неассоциативность merge при трёх независимых
копиях одного workout. A добавляет set, B позднее удаляет workout, C ещё позднее меняет
только note; порядок merge определяет, сохранится ли set из A при восстановлении workout
версией C. Это воспроизведено реальными producer helpers в отдельном временном harness
`/private/tmp/gym-sync-triage/real-note.mjs`; тот же пример падает и на upstream 1.4.2.
Обычный LOCAL save/reload/update одной актуальной копии не затронут. Случай относится к
конфликтам трёх копий, в том числе старых конкурентных вкладок (`joinTabs`), и требует
отдельного изменения семантики resurrection с регрессиями. Обычный LOCAL importBackup
использует `prefer: 'a'`, Replace не делает normal merge; данный oracle непосредственно к
ним не относится. В hotfix updater эта логика и данные пользователя не меняются.

## Ручное обновление до openGym 1.4.3: 2026-10-27

Пользователь разрешил ручное обновление, все проверки и публикацию с сохранением наших
правок и дневника. База GYM — `487daa9e`; автор — релизный код `922b586a` и три последующих
документационных коммита до `e6a95c28`. Основание — issue #14 / upstream run 40469783494:
автоматика корректно остановилась до merge из-за изменения защищённых файлов.
Оба родителя истории сохраняются; force push и замена нашей ветки upstream не используются.

Приняты функции 1.4.3: ступени веса тренажёров, быстрые запасные упражнения, CSV export,
карта мышц программы, настройки отдыха, статистика и ускорение загрузки. Native-only
Apple Watch/Health/GPS возможности не становятся функциями LOCAL PWA. Все jobs девяти
upstream workflows ограничены repository автора; наши Pages/upstream workflows сохранены.
Устаревший catalogue workflow удалён вслед за upstream, публикация русского каталога
по-прежнему проверяется локальной сборкой и тестами. Префикс защиты `local` уточнён так,
чтобы `locale-*` tests не считались модулями privacy; настоящие local boundaries защищены.

Ручное совмещение сохраняет LOCAL boot без аккаунта, API/Beacon/media/pairing guards,
русский default, LocalPwaUpdateBanner, `/import-plan`, инструменты нагрузки, калории и Health v2.
Редактор ступеней веса отделён от разрешения показывать калькулятор блинов: он доступен
для cable/lever machines в карточке, настройках и меню тренировки. Workout передаёт готовый
plate-policy flag в sheet; legacy прямые вызовы сохраняют Off/явный opt-in и прежний editor.
Caller regressions нажимают настоящее меню и проверяют открытый editor, включая added-load
bodyweight. Это сохраняет наши ограничения и новую функцию автора одновременно.
15 критических собственных файлов, включая worker, local mode, PlanLink, Health shortcut,
calorie helpers, русские source packs/review, побайтно совпадают с базой. Generated names,
descriptions и technique структурно сохраняют все 5632 наших значения; names/instr получили
упаковку JSON.parse из 1.4.3. Сохранены все 16 наших UI-формулировок относительно общей базы,
новые переводы автора приняты; 19 языков содержат одинаковые 2576 ключей.

Новый draft/stateJson механизм принят с прежним `gym_state_v1`. Восстановление старого backup
теперь сохраняет GYM-only calorie/Health поля и при Replace: текущие transfer id/status
не откатываются старой копией. Контракт active/carryActive и конвертации единиц сохранён;
account/server handover не смешивает владельцев. Новые регрессии грузят raw состояние 1.4.2,
проверяют draft update и обе ветки импорта без чтения реального дневника.

Во время проверки исправлены два подтверждённых дефекта:

- Подбор блинов: greedy exact-fit обходил минимизацию количества. Для 55 с заданным inventory
  получалось 5 блинов вместо 25+15+15. Убран только ранний exact-fit return; cap огромного target
  и heavy tie-break сохранены. Regression сначала RED, затем PASS; property oracle не ослаблен.
- Offline shell: Vite удаляет CSS-only JS chunks после раннего generateBundle. Список SW включал
  phantom `leaflet-D5ygxVXx.js`, что блокировало install. `lazyAssets` перенесён в writeBundle;
  реальный integration build-тест сначала RED на отсутствующий файл, затем PASS. В итоговом
  LOCAL worker 88 существующих lazy assets, все RU chunks сохранены. Браузерный переход
  со старой версии после исправления подтверждает controllerchange и явную кнопку Update.

| Проверка | Результат перед публикацией |
|---|---|
| Полный frontend suite | 559 files / 6641 tests PASS под Node 24.22.1 |
| Store/API/LOCAL targeted | 21 files / 185 tests PASS |
| Plates regression + property | 49 tests PASS при PROPERTY_RUNS=2000; исходный seed replay PASS |
| Frontend security / CLI/Xcode/PNG consumers | 0 vulnerabilities, все consumers PASS |
| API / MCP | 696 / 128 tests PASS; MCP plain-node import graph PASS |
| API / MCP audit | 0 / 0 после совместимых MCP transitive fixes |
| Updater / Health / locales | 12 / 7 tests PASS; 19 locales × 2576 keys |
| Fatigue/history probes | 108000 + 1800 comparisons PASS |
| Local build / media | PASS; 6554 stills и 6554 animations |
| Upgrade 1.4.2 → 1.4.3 | PASS для понедельника и вторника, buildsEqual=false, controllerchange и Update |
| Сохранность данных при upgrade | История, active, 3 программы, вес, customEx, 8 bytes IDB, calorie/Health/lang PASS |
| Backup / privacy при upgrade | JSON export/offline import PASS; 0 external/API/write requests и page errors |
| Реальная новая UI | CSV скачан и проверен; русская техника доступна после offline reload |
| Stack/plate caller policy | 5 files / 48 tests PASS; stack, явный opt-in и added-load bodyweight сохранены |
| Workflow safeguards | Все 11 YAML разобраны; все upstream jobs author-only |

В native-tooling сохранены assets, Playwright, happy-dom 21 и scoped overrides. Lock пересоздан
с фиксированными прямыми версиями, чтобы сохранить tar 7.5.22; проверки не ослаблялись.
В MCP исправлены body-parser/fast-uri; прямые диапазоны не менялись. Причины и команды —
в DEPENDENCY_SECURITY.md. Сборка предупреждает о размерах некоторых translation chunks
и совместном static/dynamic import; это не ошибка сборки. Повторный полный suite зелёный.

Основной merge `a581962ebc2bd6daa729f129dcadde7ccb0561af` отправлен в main.
[Pages 40500009373](https://github.com/IF911/GYM/actions/runs/40500009373) и
[upstream verification 40500009346](https://github.com/IF911/GYM/actions/runs/40500009346)
завершились success. Итоговый stack/plate UI fix `a86d4a598ff709b1a9b4e4c0d04c010e48e9cb21`
также отправлен обычным push; [Pages 40502370232](https://github.com/IF911/GYM/actions/runs/40502370232)
завершился success после полного suite, security, Health, locales и fatigue checks.
UI-only commit не запускает отдельный upstream verification по path filter; merge проверен
run 40500009346. Автоматика закрыла [issue #14](https://github.com/IF911/GYM/issues/14) как completed.

После публикации 156 live static files побайтно совпали с проверенным выпуском. Архив
`source.tar.gz` содержит 7818 уникальных source files; SHA-256 каждого совпал с snapshot
итогового release. Live mobile smoke в отдельном чистом Chromium подтвердил сохранение
истории и active workout, 3 программ, веса, custom exercise, 8 bytes IndexedDB media,
калорий, Health markers и языка. JSON export и offline JSON import прошли; external/API/write
requests и page errors — 0. Отдельная live проверка открыла Weight stack из меню тренировки,
задала 5 / 11.8 / 18.6 / 25.4 kg и подтвердила сохранение после offline reload; несвязанный
plate editor скрыт. Все данные этих проверок искусственные, реальные дневники/backup
телефона не читались и не отправлялись в GitHub.

Обязательных незавершённых этапов нет. Последующий documentation commit фиксирует delivery;
опубликованные приложение и source archive соответствуют `a86d4a598`. Физический iPhone/Safari
и реальная запись Health v2 остаются опциональной проверкой владельца.
Для полного отката выполнить `git revert --no-commit a86d4a598`, затем
`git revert --no-commit -m 1 a581962eb`, создать rollback commit и выполнить штатный push
с публикацией. Origin и storage key не меняются, очистка Safari не требуется.
Новые credentials не создавались, признаков компрометации нет; ротация не требуется.

## Исправление календарной зависимости автопроверки: 2026-10-26

Пользователь разрешил оценить новые изменения и добавить полезное с сохранением локальных
доработок. Три новых коммита автора меняют только issue/PR templates, CONTRIBUTING и FAQ.
Они приняты отдельным merge `7e9adadf` с обоими родителями; новых функций приложения в них нет.
Шесть открытых Dependabot PR оценены и не применялись: API/Docker не участвуют в LOCAL PWA,
переход Vitest на major 5 и групповое обновление React/Vite не решают подтверждённой задачи
этого выпуска. Чистая установка прежнего lockfile и полный security check показывают 0 уязвимостей.

Основание исправления — [issue #13](https://github.com/IF911/GYM/issues/13) и
[run 40288058463](https://github.com/IF911/GYM/actions/runs/40288058463): сборка, security и
frontend suite прошли, но browser upgrade smoke остановился до `promote`. Ошибка локально
воспроизведена на двух одинаковых сборках: `locator.waitFor: Timeout 30000ms exceeded`,
ожидание checkbox `Set 1 done` после выбора Full Body A. По понедельникам название находится
в неинтерактивной карточке Today's plan, где нужна кнопка Start Full Body A; в остальные дни
программу можно запустить через строку Other routines. Приложение работало штатно, ошибался
выбор fixture в тестовом скрипте.

`startFixtureWorkout` выбирает точную кнопку запуска или единственную строку другой программы.
Он используется для обеих тренировок в smoke. `GYM_UPGRADE_TEST_DATE` позволяет повторить
конкретный день через browser clock, не останавливая таймеры. Workflow теперь выполняет полный
smoke для понедельника и вторника при каждом запуске. Ни одна проверка сохранности данных,
сети или ошибок страницы не убрана и не ослаблена.

| Поведение / проверка | Подтверждение перед публикацией |
|---|---|
| Тест запускает выбранную программу в обоих разделах | Browser smoke PASS на всех 7 днях: 26.10–01.11.2026 |
| Сохранённая и активная тренировки переживают reload | PASS во всех 7 сценариях |
| Программы, вес, custom exercise, IndexedDB media | PASS; 3 программы и 8 bytes synthetic media сохранены |
| Калории, Health duplicate guards и выбранный язык | PASS во всех 7 сценариях |
| JSON export и import без сети | PASS во всех 7 сценариях |
| Privacy / page errors | 0 external/API/write requests, 0 page errors |
| Полный frontend suite | 463 files / 5656 tests PASS под Node 24.22.1 |
| Security / реальные consumers overrides | 0 vulnerabilities; tar/Xcode/PNG consumers PASS |
| Updater / Health integrity / locales | 11 tests / 7 tests / 18 locales × 2413 keys PASS |
| Fatigue/history probes | 108000 + 1800 comparisons PASS |
| Local build / source archive | PASS; 6554 stills + 6554 animations; все 7646 source files проверены |
| Переход с предыдущего выпуска | PASS; HTML/JS/CSS/SW совпадают, все данные сохранены |
| Реальная смена worker в отдельной QA-копии | PASS; controllerchange получен, незаконченный ввод и активная тренировка сохранены |
| Синтаксис workflow и скрипта | Все 10 YAML разобраны; node --check и git diff --check PASS |

Production paths `frontend/src`, `frontend/public`, package/lockfile, Vite config и `catalogue`
побайтно сохранены относительно `2430052b`. Локальные guards, русские тексты, backup,
защищённые ссылки, калории и Health v2 не менялись. Тесты используют только отдельный
искусственный дневник; реальные данные телефона не читались. В полном unit suite было
предупреждение Node `MaxListenersExceededWarning`, без failed tests или unhandled errors.

Исправление `83887d32a8c3b56483cb92734c48fb4970ae1601` отправлено обычным push в `main`.
[Pages 40297589221](https://github.com/IF911/GYM/actions/runs/40297589221) — success:
build и deploy прошли. [Upstream verification 40297589199](https://github.com/IF911/GYM/actions/runs/40297589199)
— success: prepare, validate с обеими датами и report прошли; promote корректно пропущен
для verify без новых изменений автора. Автоматика закрыла issue #13 как completed.

После deploy 30 статических файлов live побайтно совпали с проверенным выпуском, весь
публичный архив прочитан: 7646 уникальных source files, SHA-256 каждого совпал с release.
HTML/JS/CSS/SW совпадают и с предыдущим выпуском. Live mobile smoke в отдельном чистом
Chromium подтвердил сохранение тренировки и активной сессии, 3 программ, веса, custom exercise,
8 bytes media, калорий, Health markers и языка; JSON export и offline import прошли,
0 external/API/write requests и page errors. Реальные данные телефона не использовались.

Обязательных незавершённых этапов нет. Последующий documentation commit фиксирует delivery;
опубликованный source archive и исправление соответствуют `83887d32`. Для отката исправления
— `git revert 83887d32`; для документационного merge — `git revert -m 1 7e9adadf`.
Откат кода не очищает хранилище телефона. Опционально остаются рассмотренные Dependabot PR,
проверка физического iPhone/Safari и реальное выполнение Health v2.
Новые credentials не создавались, признаков компрометации нет; ротация не требуется.

## Исправление 12 npm-уязвимостей: 2026-10-24

Пользователь разрешил исправление всех 12 npm-уязвимостей, проверки и публикацию с
сохранением локального режима, переводов, доработок и дневника. База — `1dd0ed8c`.
Полный audit: **12 → 0** (critical 1 → 0, high 5 → 0, moderate 6 → 0).
Runtime audit `--omit=dev`: также 0. Оба результата получены после чистой `npm ci`.
Уязвимые пакеты не исключались из audit, инструменты native/тестирования не удалялись.

Четыре прямые dev dependencies обновлены: Vite 8.1.6, Vitest/coverage 4.1.12,
happy-dom 21.0.4. Scoped overrides переводят assets на root CLI 8.5.3 и sharp 0.35.5,
xcode — на uuid 11.1.1. В дереве больше нет вложенного CLI 5/tar 6; CLI использует tar
7.5.22. Все прямые production dependencies сохранили прежние версии. Подробности,
первичные источники и причины разрешения зависимостей: [DEPENDENCY_SECURITY.md](DEPENDENCY_SECURITY.md).

`check:security` закреплён в обоих workflows: полный audit и проверки реальных consumers
на synthetic tar/Xcode/PNG fixtures. Новый скрипт и команда защищены updater от замены.
Проверены extraction, UUID, parse/write/reparse проекта и размеры PNG. Никакие source assets
или native проекты при smoke не изменяются.

happy-dom 21 реализует Web Animations, которые не следуют синхронному продвижению Vitest
fake timers. Первый полный прогон показал 8 неуспешных проверок и 8 AbortError в трёх swipe
suites. Исправлено только их тестовое управление анимациями: локальный virtual-time mock
сохранён в `src/test/swipe-animation.js`. Assertions удаления/Undo/RTL не ослаблены.
Production `use-swipe-row.js`, остальной исполняемый код `frontend/src`, хранилище и privacy
не менялись. Русские packs/review/UI translations и оба подписанных Health v2 файла
побайтно совпадают с предыдущим выпуском.

| Проверка | Результат перед выпуском |
|---|---|
| Чистая установка и полный audit | npm ci PASS; 0 во всех severity |
| Реальные consumers overrides | PASS под Node 24.22.1 / npm 11.21.1 |
| Полный frontend suite | 463 files / 5656 tests PASS, 0 unhandled errors |
| Updater guard, включая security script/command | 11 tests PASS |
| Health shortcut builder/integrity | 7 tests PASS |
| Переводы | 18 locales / 2413 keys PASS; 5632 exercise packs и 92 notes сохранены |
| Fatigue/history probes | 108000 + 1800 comparisons PASS |

Local build под Node 24 прошла: 6554 stills / 6554 animations. Исполняемые HTML/JS/CSS/SW
совпадают с предыдущим выпуском, поэтому browser upgrade принял ту же сборку без нового
controllerchange или баннера. Проверка reload/deploy сохранила историю, активную тренировку,
3 программы, вес, собственное упражнение, 8 bytes IndexedDB media, калории, Health markers и язык.
JSON export и offline import прошли, 0 external/API/write requests и page errors.
Отдельный mobile smoke подтвердил русский default, описание и 5 шагов техники после offline
reload, PlanLink offline, LOCAL settings/updater и Health v2. Реальный Chrome без test mock
удалил искусственную программу жестом и восстановил её через Undo, 0 page errors/API/external writes.
Все 10 workflow YAML разобраны, `git diff --check` пройден.

Security commit `f4b89cc669569628b8015a31855ef983d5e5502f` отправлен обычным push в main.
[Pages 40094079147](https://github.com/IF911/GYM/actions/runs/40094079147) — success:
чистая установка, полный audit/native consumers, полный suite, shortcut/locales/fatigue,
сборка и deploy под Node 24. [Upstream verification 40094079139](https://github.com/IF911/GYM/actions/runs/40094079139)
— success: prepare/validate/report прошли, promote корректно пропущен для verify.
Новая security gate прошла и на Linux runner, без исключения dev dependencies.

Live проверен после deploy: 27 статических файлов побайтно совпадают с проверенными,
весь опубликованный source archive — 7645 уникальных файлов, каждый hash совпал с релизом.
В чистом mobile browser на рабочем HTTPS origin подтверждены ru default, русские описание
и шаги после offline reload, PlanLink offline, LOCAL settings/updater, offline калории и Health v2;
0 external/API/write requests и page errors. HTML/JS/CSS/SW остались теми же, что до исправления
инструментов, поэтому отдельный restart/новая миграция дневника не требуются.

Обязательных незавершённых этапов этого security-выпуска нет. Последующий documentation
commit фиксирует результаты; опубликованные исходники и код соответствуют `f4b89cc6`.
Откат — `git revert f4b89cc6` и штатный Pages release; он вернёт старые tooling
зависимости, поэтому не является устранением уязвимостей. Origin и ключи дневника не меняются.
Реальные тренировки и данные телефона не читались; проверки используют искусственный дневник.
Физический iPhone/Safari, выполнение Health и полный native archive остаются отдельной проверкой;
этот выпуск публикует статическую PWA. Признаков компрометации credentials не обнаружено,
новые credentials не создавались, ротация не требуется.

## Ручное совмещение openGym 1.4.2: 2026-10-24

Пользователь явно разрешил ручное совмещение, проверки и публикацию с сохранением дневника,
локального режима и всех переводов. Основание — issue #9 / upstream-sync run 40073579115:
изменены 9 защищённых путей; до merge и публикации автоматизация не дошла.
Сохранены оба родителя истории: GYM `4bae34fe` и upstream `7a3ace53`; force push не используется.
Ручные конфликты App/main/sheets/Settings/settings-pages совмещают upstream UI и наши LOCAL guards.
Новый iOS workflow ограничен `DuarteSantos8/openGym` во всех jobs, как остальные native workflows.

Все 5632 русских названия, описания и наборы шагов, 30709 шагов техники и файл review с 92
uncertain source entries побайтно сохранены. 155 новых UI-ключей upstream уже переведены на русский;
прежние 2258 значений не изменены. Русский default, осознанный выбор другого языка и offline packs
сохранены. PlanLink, exercise-tools, локальный updater, калории, source archive и shortcut v2 сохранены.

В новой upstream-ветке объединения локального backup найден и исправлен сброс полей GYM:
`localEnergy`/`localHealth` отсутствуют в общем sync merger. Regression сначала получила
`localEnergy === undefined`, затем прошла после сохранения полей в device merge. Карты калорий
объединяются с приоритетом импортных значений, exports Health — с приоритетом текущих markers.
Обычная осознанная замена backup не изменена. Установленная команда Health и дневник не мигрируют.

| Сохраняемое поведение | Проверка |
|---|---|
| Полная русская библиотека, старые формулировки и примечания | byte comparison с GYM base, `ru-catalogue.test.js`, locale check |
| LOCAL без аккаунта/AI/синхронизации, source/licensing, PlanLink и exercise-tools | local/store/Settings/plan-link/exercise-tools suites |
| Объединение старого backup без потери калорий и Health markers | две новые регрессии `useStore.local.test.js` |
| История, активная тренировка, программы, вес, медиа, prefs/Health и язык при обновлении | расширенный `check-local-upgrade.mjs` на предыдущей и новой сборке |
| Отложенный restart по кнопке без потери ввода, offline import | тот же browser upgrade check |
| Shortcut v2 без пересоздания, отсутствие внешних запросов | 7 builder tests, integrity и browser smoke |

Локально пройдены: 463 frontend files / 5655 tests, 11 updater tests, 7 shortcut tests,
18 locales / 2413 keys, 108000 fatigue и 1800 history comparisons. Node локальной проверки —
22.23.4; обязательные workflows выполняют полный suite и сборку под Node 24.
Предыдущая сборка `4bae34fe` сохранена отдельно для upgrade проверки; реальные дневники не читались.
Browser upgrade на 390×844 сохранил все проверяемые данные, 0 external/API/write requests и page errors.

Финальный mobile smoke подтвердил русский default, русские описание и 5 шагов выбранного
упражнения после полного offline reload, offline форму PlanLink, отсутствие native Watch/AI/server
в локальных настройках, локальный update row, offline калории и ссылку shortcut v2.
0 external/API/write requests и page errors. Source archive: 7642 уникальных пути, содержимое
каждого файла совпало с worktree, private/data/.env отсутствуют. SHA-256 обеих копий команды
сохранён: `36f673aaf6e979db91370ea6eee6c6b960675c5b905c9c8befd113f0be951925`.
Все 10 workflow YAML разобраны; лишние пустые строки в новых upstream-файлах удалены для
прохождения `git diff --check`, без изменения поведения.

Релиз `344452d58760fdcc4fbe3f7740d73606e226f264` отправлен обычным push в main.
[Pages 40091405759](https://github.com/IF911/GYM/actions/runs/40091405759) — success,
включая полный suite, shortcut/locales/fatigue, build и deploy под Node 24.
[Upstream verification 40091405751](https://github.com/IF911/GYM/actions/runs/40091405751)
— success: prepare/validate/report прошли, promote пропущен для verify без новых upstream commits.
[Issue #9](https://github.com/IF911/GYM/issues/9) закрыта автоматически с reason completed.
Все upstream native/server jobs, в том числе новый iOS, пропущены в форке.

Live `https://if911.github.io/GYM/` отдаёт точные 27 проверенных файлов выпуска: HTML,
`index-sSVrhLvs.js`, CSS, связанные модули, SW, manifest, лицензии и обе копии shortcut v2.
Публичный source archive проверен целиком: 7642 уникальных файла, SHA-256 каждого совпал с
проверенными исходниками релиза. Live mobile smoke на новом synthetic профиле подтвердил ru default,
русское описание и шаги после offline reload, PlanLink offline, LOCAL settings/updater,
offline калории и Health v2. 0 внешних/API/write requests и page errors.

Обязательных незавершённых этапов этого выпуска нет. Документационный commit после релиза
фиксирует live результат; исполняемый код сайта соответствует `344452d5`.
Данные телефона не используются и не передаются GitHub; проверки используют искусственный дневник.
Откат: `git revert -m 1 344452d5` и штатный Pages release, без очистки Safari или смены origin.
Откат кода не восстанавливает удалённое хранилище телефона; обычный JSON/ZIP backup остаётся полезен.

Опциональный backlog: физический iPhone/Safari и реальное выполнение Health v2 требуют проверки
владельцем. На момент того выпуска npm audit сообщал 12 проблем build/test/native-tooling (6 moderate / 5 high / 1 critical),
включая tar в Capacitor CLI; все отмеченные пакеты — dev dependencies и не входят в статическую PWA.
Автоматический audit fix/major update не выполнялся в том merge; все 12 проблем устранены
последующим security update, описанным выше. Уязвимости не считаются устранёнными прохождением тестов.
Новые credentials не создавались, признаков компрометации не обнаружено; ротация не требуется.

## Исправление неизвестных переменных команды Health: 2026-10-21

Владелец проверил первоначальный файл на iPhone. После выдачи разрешений в редакторе видны
красные «Неизвестная переменная» в длительности и калориях; поле даты пустое. Это несовместимость
сериализации самого файла. Прежние пять проверок структуры повторяли ошибочное предположение
генератора и не подтверждали распознавание полей iPhone. Общая ошибка Shortcuts не доказывала
причину; скрин редактора дал конкретное наблюдение на границе импорта.

Для `WFQuantityFieldValue.Value.Magnitude` нужен прямой словарь `ActionOutput`, без вложенных
`Value`/`WFSerializationType`. Это сверено с независимым сериализатором Cherri
`makeQuantityFieldValue` → `variableValueWithSerialization(..., "")`. `WFWorkoutDate` теперь
содержит inline `WFTextTokenString` с одним U+FFFC и `attachmentsByRange`, как native date-field
exports. Дата по-прежнему ссылается на исходное начало тренировки, а не на время импорта.
Дистанция не задана: «10 км» — placeholder из определения Apple action, не значение в файле.
Две новые регрессии формата падали на старом генераторе и проходят после исправления; проверяются
также producer UUID и соответствие исходным ключам `minutes`/`activeKcal`. Это контракт формата,
а не подтверждение исполнения Apple Health runtime.

Файл переподписан штатным CLI без запуска команды/Health. Новая ссылка —
`shortcuts/v2/GYM-Health.shortcut`; basename и имя команды сохранены. Корневой старый файл содержит
те же байты для совместимости. SHA-256 source/alias/v2 проверены по integrity metadata.
Versioned path защищает повторную установку от старого файла в Safari cache; worker кэширует
новый файл, UI использует единую константу пути, updater защищает его от замены upstream.

Прежний флаг установки без `shortcutRevision: 2` требует повторной ручной отметки установки.
В recovery показана инструкция замены, «Передать повторно» недоступна до этой отметки.
Подтверждение установки само передачу не запускает и pending record не удаляет. Веса, подходы,
программы, дневник, media и прежние отметки не мигрируют и не очищаются. Payload/локальный расчёт
и ограничения сети не менялись. Сообщение при ручном запуске без входных данных переведено на русский.
Явный retry теперь заменяет marker одним сохранением вместо удаления и последующей вставки.
Read-back проверяет также номер попытки и timestamp: одинаковый payload id прежней попытки не
маскирует ошибку сохранения. Регрессия с теми же данными и тем же временем была red до проверки
attempt и проходит после неё; при отказе storage native URL не открывается, прежняя запись остаётся.

Доступ к native редактору Shortcuts на Mac не разрешён (`Computer Use was not approved to use
Shortcuts`); ограничение не обходилось через другую UI-автоматизацию. Подпись статического общего
файла — отдельная операция, без установки/запуска и без тренировочных данных. На физическом iPhone
нужно ещё подтвердить исчезновение красных полей и реальную запись исправленной команды.
Локально пройдены 7 проверок source/signature/формата команды, targeted UI/bridge/store/SW,
11 upstream sync tests, 18 locales / 2258 keys, 108000 fatigue и 1800 history comparisons.
Build local успешен: 6554 stills / 6554 animations. Mobile smoke 390×844 с iPhone UA проверил
реальный download нового пути с ожидаемым SHA, замену старого setup-флага без очистки pending,
честный статус, offline калории и JSON backup round-trip. Upgrade smoke сохранил историю,
активную тренировку, незаконченный ввод до перезапуска, программы, вес, custom exercise и media.
Во всех browser сценариях 0 внешних/API/write requests и page errors. Health native action не запускался.
Полный suite: 417 файлов / 5152 теста — PASS. Исправление опубликовано из
`9902e0969172bee95e355897f854c4e25243b7d3`; Pages
[39630565228](https://github.com/IF911/GYM/actions/runs/39630565228) — success.
Live отдаёт точный `index-B1Wx0y8_.js`, SW, source plist, metadata и оба подписанных файла;
SHA-256 v2 — `36f673aaf6e979db91370ea6eee6c6b960675c5b905c9c8befd113f0be951925`.
Все 7574 файла source archive прочитаны и совпадают с опубликованными исходниками. Live mobile
smoke повторно прошёл: download v2, ручная замена старого setup-флага, сохранение pending,
offline расчёт/backup round-trip и summary; 0 внешних/API/write requests и page errors.
Открытый этап: владелец переустанавливает v2 на iPhone и подтверждает нативную запись.
Новых credentials нет, признаков компрометации нет, ротация не требуется.
Откат web-кода — revert `9902e096` и штатный Pages release. Он не очищает дневник; установленную команду iPhone обновляет
сам владелец. Старый файл первого выпуска возвращать не рекомендуется из-за подтверждённой ошибки.

## Оценка расхода и передача в Apple Health: 2026-10-21

Для завершённой силовой тренировки добавлена карточка «Примерный расход» в итоговом экране
и истории. Активные калории считаются на устройстве по массе тела, всей длительности сессии
с паузами и выбранной интенсивности: `(MET - 1) × 3.5 × кг / 200 × минуты`, MET 3 / 3.5 / 6,
округление до 10 ккал. Рабочие веса и повторы не используются как множитель расхода.
Без веса или корректной длительности число не подставляется; чистые cardio-записи не оцениваются.
Уточнение веса не создаёт взвешивание и не изменяет подходы. `localEnergy` и `localHealth` —
необязательные поля обычного локального состояния, включённые в JSON/ZIP backup.

Подписанная команда `GYM-Health.shortcut` устанавливается один раз на iPhone под именем
`GYM-Health`. Кнопка «Добавить в Здоровье» открывает её через native URL scheme с минимальным
JSON: версия/id/начало/конец/минуты/активные ккал. Упражнения, заметки и масса тела не передаются.
Нет HTTP endpoint, clipboard, callback URL или автоматического экспорта. До запуска на телефоне
сохраняется pending marker; ошибка сохранения запрещает запуск. Обычный повтор заблокирован,
восстановление требует явного retry с предупреждением о дубле. Открытие URL не выдается за запись:
пользователь отмечает наличие тренировки после проверки в «Здоровье». Правка/удаление в GYM
не меняет уже созданную запись Apple Health. Команда показывает отдельное подтверждение с отменой
и предупреждением о записи той же тренировки часами/другим приложением.

У команды только локальная обработка и `Log Workout` типа Traditional Strength Training с
динамическими датой, минутами и active kcal. Отдельный Health sample калорий не создаётся.
Источник plist воспроизводим; macOS `shortcuts sign --mode anyone` успешно подписал общий код
без тренировок. SHA-256 source/signed проверяются по integrity metadata. Файл включён в offline
shell; новые файлы защищены от автоматической замены upstream. Синхронизация Apple Health
через iCloud остаётся выбором владельца; пользователь явно разрешил её.

Локальные проверки: 417 frontend files / 5149 tests, 5 shortcut structure/integrity tests,
11 upstream sync tests, 18 locales / 2258 keys, 108000 fatigue и 1800 history comparisons — PASS.
Local build успешен: 6554 stills / 6554 animations. Полный набор тестов выдаёт
`MaxListenersExceededWarning`; ошибок тестов нет. Реальная установка и запись на физическом
iPhone не проверялись: доступ к устройству отсутствует. Структурные тесты и подпись не заменяют
проверку выполнения Health action на телефоне.

Upgrade smoke прошёл в viewport 390×844: новая версия применена кнопкой обновления, незаконченный
ввод сохранился до перезапуска, активная тренировка, история, 3 программы, вес, custom exercise
и 8 bytes IndexedDB media не изменились, JSON export и offline restore успешны; 0 внешних/API/write
requests и page errors. Сценарий smoke исправлен: явное открытие chooser не зависит от того,
запускает ли кнопка Start сегодняшнюю программу в конкретный день недели.
Отдельная регрессия worker воспроизвела возврат HTML вместо файла команды при navigation click.
Теперь только корневой документ использует fallback на index, а файл получает свои байты из кэша;
проверка проходит также без сети. Уточнено доступное имя переключателя интенсивности.

Мобильный UI smoke с iPhone UA, viewport 390×844 прошёл: точная подсказка отсутствующего веса,
ввод 80 кг без создания взвешивания/правки истории, изменение интенсивности (210 → 420 ккал),
реальный click по установочной ссылке и скачивание AEA1 с ожидаемым SHA-256, ручная отметка
установки, synthetic pending/confirmed/retry-warning без запуска native Health. Без сети
оценка меняется до 170 ккал, JSON экспорт и восстановление `localEnergy`/`localHealth` сохраняют
историю; обычное завершение сессии показывает карточку в summary. 0 внешних/API/write requests,
query-параметров с данными и page errors. Визуально проверены карточка, настройки и установка;
лицензированные media скрыты при снимке.

| Поведение | Проверка |
|---|---|
| MET, активные калории, единицы, legacy timestamps и неполные записи | `workout-calories.test.js` |
| Минимальный native payload, save-before-open и запрет обычного повтора | `health-shortcut.test.js`, `useStore.local.test.js` |
| Уточнение веса, setup, pending/confirmed и backup | `WorkoutEnergy.test.jsx`, `useStore.local.test.js`, mobile runtime smoke |
| Navigation по файлу и безопасное offline обновление | `sw-local.test.js`, `check-local-upgrade.mjs` |
| Воспроизводимый plist, поля Health, отсутствие сетевых действий и SHA-256 | `build-health-shortcut.test.py` |

Функциональный commit `2997399ff18324d54777ad54da2a72c754b6a285` отправлен в `main`.
Pages [39599182668](https://github.com/IF911/GYM/actions/runs/39599182668) завершился success,
включая повторные обязательные проверки. Live отдаёт ожидаемый `index-BMtCy1ke.js`, точный SW,
подписанную команду и лицензии. Все 7573 файла публичного source archive прочитаны и совпадают
с опубликованными исходниками; личных файлов в них нет. Повторный mobile runtime smoke на live
успешен: реальное скачивание файла, local preferences, честные статусы передачи, offline расчёт,
JSON round-trip и finish summary; 0 внешних/API/write requests и page errors.

Обязательных незавершённых этапов нет. Опциональная проверка владельцем — один импорт и реальная
запись на физическом iPhone с разрешением Health: её нельзя подтвердить desktop-тестом. Новых
credentials нет, признаков компрометации нет, ротация не требуется. Для отката — revert `2997399f`
и штатный Pages release; данные дневника и существующие записи Apple Health откат кода не удаляет.

## Обновление уже открытой PWA: 2026-10-20

На присланном iPhone-скрине отсутствовали новая кнопка импорта и более ранний пункт личной ссылки.
Live Pages при этом отдавал ожидаемый выпуск `4b4497b3`. В изолированном мобильном браузере
воспроизведён механизм: новый worker установлен и получил управление через `controllerchange`,
но документ продолжил старый bundle и не показал кнопку. Прежний upgrade smoke сам делал reload,
поэтому не проверял наличие понятного действия для уже открытого клиента.

Добавлены lifecycle checks local worker на старте/resume/online, ручная проверка в «О приложении
и обновления», баннер готового обновления и явный перезапуск по кнопке. MessageChannel передаёт
только публичные URL JS/CSS установленного shell; первый claim той же версии не вызывает баннер.
Обновление только CSS также распознаётся. Сохранены атомарная установка shell и cache-first offline
navigation. Нет автоматического reload/navigate, чтения дневника обновлятором или изменения схемы.
Старый клиент без нового listener требует одного полного перезапуска после установки worker:
без этого заменить загруженный React-код, сохранив незаконченный ввод, невозможно.

| Поведение | Проверка |
|---|---|
| Stale shell, первый claim, CSS-only, resume throttle, timeout и гонка lifecycle | `local-pwa-update.test.js` |
| Ответ worker только своему scope и публичные URL shell | `sw-local.test.js` |
| Баннер/ручная проверка/error copy, reload только по клику, ввод не меняется | `LocalPwaUpdate.test.jsx` |
| Legacy restart, future CSS-only update через UI, активная тренировка и незаконченный ввод | `check-local-upgrade.mjs` |
| История, программы, вес, custom exercise, IndexedDB и backup после обновления | тот же browser smoke |

Пройдены 414 frontend test files / 5126 tests, 11 sync tests, parity 18 locales / 2258 keys,
108000 fatigue и 1800 history comparisons. Build local успешен (6554 stills / 6554 animations).
Оба upgrade сценария прошли в mobile viewport 390×844: одна сохранённая и одна активная тренировка,
3 программы, вес, custom exercise и 8 bytes IndexedDB media сохранены; JSON export и offline restore
успешны, незаконченный ввод оставался до явного restart. Future update проверен настоящей сменой
worker и нажатием баннера; synthetic CSS release не публиковался. Tools/import smoke также прошёл:
кнопка плана, понятное поле, скрытие неподходящих инструментов и приватный импорт офлайн сохранили
дневник и overrides. Во всех сценариях 0 внешних/API/write requests и page errors.
Проверка physical iPhone/Safari остаётся за владельцем: доступ к телефону отсутствует.

Первый выпуск опубликован из `8b6e8a0d62bab2f8c015e5d59264dc6f385818f9`;
Pages [39483545538](https://github.com/IF911/GYM/actions/runs/39483545538) завершился success.
Live tools/import smoke и публичный архив (7562 файла) проверены: текущий JS/SW совпадают,
личного плана, ссылки и кода в архиве нет. Дополнительный live check выявил неверный статус
ручной проверки в offline режиме. Исправление явно учитывает `navigator.onLine`, сохраняет
готовое обновление при ошибке и допускает повтор после восстановления сети. Новый регрессионный
тест и local mobile check ручной проверки/offline прошли; повторный upgrade через баннер сохранил
активную тренировку, дневник, media и незаконченный ввод, backup восстановлен офлайн.
Финальное offline-дополнение опубликовано из `13b6f710ad49f470f06699adeff65ae573cbf224`;
Pages [39484917065](https://github.com/IF911/GYM/actions/runs/39484917065) завершился success.
Live отдаёт ожидаемый `index-Bn2r--Au.js` и точный SW. Повторные live mobile checks прошли:
ручная проверка, первый claim без ложного баннера, понятный offline-статус, проверка после reconnect,
видимая кнопка плана, карточки упражнений и приватный импорт офлайн. Дневник и старые overrides
не изменились; 0 внешних/API/write requests и page errors. Все 7562 файла публичного архива
прочитаны, updater/UI/SW/LICENSE/NOTICE совпадают с source; личной ссылки и кода нет.
Обязательных незавершённых этапов нет. Физический iPhone/Safari не проверялся.
Откат offline-дополнения — revert `13b6f710`; полный откат updater — затем revert `8b6e8a0d`
и штатный Pages release. Опциональная проверка владельцем — получение обновления с домашней иконки.
Формат данных/backup не менялся; дневник не откатывается. Личные материалы остались вне Git,
новых credentials нет, признаков компрометации нет, ротация не требуется.

## Понятные инструменты нагрузки и видимый импорт: 2026-10-20

Воспроизведены оба исходных симптома в мобильном браузере: у упражнения `4209` (прыжок)
показаны блины и калькулятор максимума, в «План» нет видимой кнопки вставки ссылки — импорт
спрятан за иконкой share с доступным именем «Параметры плана».

Добавлена видимая кнопка импорта над переключателем видов плана. Форма объясняет вставку
на iPhone и называет поле «Ссылка на программу». Общая политика видимости инструментов
убирает их из неподходящих упражнений во всех связанных экранах, сохраняет нужные инструменты
для силовой работы и явный выбор тренажёра с блинами в настройках упражнения.
Калькулятор без истории не подставляет `20 × 5`. Русские подписи и пояснения уточнены.

| Поведение | Проверка |
|---|---|
| Импорт виден без меню в обоих видах, с пустым и заполненным планом | `Plan.link-import.test.jsx` |
| Категории/оборудование/режим, старые overrides и подходящая силовая работа | `exercise-tools.test.js` |
| Настоящая карточка прыжка/core/удержания, штанга, cable, настройки тренажёра | `sheets.exercise-tools.test.jsx` |
| Приватная расшифровка и preview не меняют дневник до подтверждения | `PlanLink.test.jsx`, browser smoke |

Локально пройдены 412 test files / 5109 tests, 11 upstream sync tests, locale check,
108000 fatigue comparisons и 1800 history comparisons. Local build успешен: 6554 stills,
6554 animations, source archive из 7558 файлов полностью прочитан, личного плана/ссылки/кода нет,
LICENSE/NOTICE сохранены. Мобильный browser smoke проверил кнопку без меню, поле вставки,
прыжок/core/удержание без лишних инструментов, историю прыжка без максимума, cable без блинов,
штангу с нужными инструментами и пустой калькулятор без истории. Личный импорт офлайн сохранил
старые программы, историю, расписание, вес, custom exercises и даже старые loadKind overrides.
Upgrade smoke принял новый SW: сохранены дневник, 3 программы, вес, custom exercise и 8 bytes
IndexedDB media, JSON экспорт и восстановление офлайн прошли. 0 внешних/API/write requests
и page errors. Новый «План» и форма проверены визуально при ширине 390 px; упражнение на
снимке замаскировано, лицензированные изображения не использовались как AI input.

Выпуск опубликован из `4b4497b369e9442e968463e08d476a03c6deb522`, push в `main` выполнен.
Pages [39478443105](https://github.com/IF911/GYM/actions/runs/39478443105) завершился `success`.
Публичный сайт отдаёт ожидаемый module `index-DgEwsoCY.js`. Live mobile smoke подтвердил
видимую кнопку, понятное поле вставки, скрытие инструментов у jump/core/hold и в истории прыжка,
cable без блинов, штангу с нужными инструментами, пустой калькулятор без истории и приватный
импорт офлайн с сохранением прежнего дневника/overrides. 0 внешних/API/write requests и page errors.
Все 7558 файлов публичного архива прочитаны; policy, sheets, Plan, PlanLink и RU copy совпадают
с опубликованным source, личных материалов в архиве нет. Обязательных незавершённых этапов нет.
Физический iPhone/Safari не проверялся.
Личные программы/коды не публикуются; схема дневника и формат backup не меняются.
Откат — revert функционального commit и обычная публикация Pages; записи дневника сохраняются.

## Личная ссылка и исправление языка: 2026-10-20

Симптом: уже установленная PWA показывает английские описания после публикации русского
каталога. Воспроизведено на старом состоянии `lang: en, langAuto: false`: boot сохранял `en`.
Перевод был в сборке; прежняя проверка en → ru вручную не проверяла этот путь.
Добавлена однократная локальная миграция отображения в русский и RU-only названия по умолчанию;
уже настроенные предпочтения названий сохраняются. Ошибки хранилища не останавливают boot,
маркер перехода записывается только после проверки сохранённого языка.
Новые пользователи также получают русский по умолчанию; последующий ручной выбор сохраняется.

Добавлен local-only маршрут личного плана по зашифрованному fragment и отдельному коду.
Вставка внутри установленного приложения позволяет не зависеть от перехода Safari → PWA.
Никаких личных планов, кодов или ссылок в source/build нет. Формат и ограничения описаны
в `LOCAL_PWA.md`; общая ссылка без кода не раскрывает содержимое, ссылка с кодом даёт доступ.

| Поведение | Проверка |
|---|---|
| Старое English состояние становится RU, записи сохранены, последующий выбор языка не сбрасывается | `useStore.local.test.js` |
| Unicode roundtrip, неверный код, tamper, ограничения, gzip bomb, неподдерживаемые API | `plan-link.test.js` |
| Очистка адреса, отказ без изменения дневника, preview и отмена pending decode | `PlanLink.test.jsx` |
| Личные ссылки и local overlay защищены от будущей автоматической замены | `upstream-sync.test.mjs` |

Локально пройдены 409 test files / 5095 tests, 11 upstream sync tests, locale check,
108000 fatigue comparisons и 1800 history comparisons. Финальная сборка содержит 6554 stills
и 6554 animations. В мобильном browser smoke старое English состояние автоматически стало RU;
description/steps проверены без ручного выбора языка, личный план добавлен офлайн по коду,
preview/неверный код/отмена не изменяли дневник, сохранены старые программы и история.
В upgrade smoke принят новый SW и сохранены 1 тренировка, 3 программы, вес, custom exercise,
8 bytes IndexedDB media; JSON export и восстановление офлайн прошли. Оба сценария: 0 внешних,
API или write requests, 0 page errors. Архив исходников проверен на отсутствие личного плана,
ссылки и кода; LICENSE/NOTICE сохранены. Форма проверена визуально при ширине 390 px.

Выпуск опубликован из `98887193780b65485e672ea3ae789210e053878d`, push в `main` выполнен.
Pages [39472897975](https://github.com/IF911/GYM/actions/runs/39472897975) и upstream compatibility
[39472897969](https://github.com/IF911/GYM/actions/runs/39472897969) завершились `success` на этом SHA.
Live mobile smoke повторил сценарий без ручной смены языка: RU description/steps, неверный код,
preview, офлайн-импорт 2 программ / 12 позиций с сохранением прежнего дневника, прямой переход,
очистка адреса и отмена. 0 внешних/API/write requests и page errors. HTTP 200 для оболочки,
manifest, LICENSE, NOTICE и source archive. Все 7554 файла публичного архива прочитаны,
новый codec/view/store совпадают с source, личного плана/ссылки/кода нет.
Обязательных незавершённых этапов нет. Физический iPhone/Safari не проверялся.
Личные материалы находятся вне Git. Откат — revert функционального commit и штатный Pages workflow;
язык после отката можно выбрать вручную. Схема данных не меняется, дневник не откатывается.

## Русская библиотека: обновление 2026-10-20

Все 5632 canonical упражнения получили русские названия, описания и 30709 шагов техники.
922 `variantOf` — рисунки тех же движений, они наследуют основной текст. ID, структура
дневника и формат резервных копий не менялись. Перевод выполнен субагентами Luna;
проверены полнота, числовые параметры и оборудование, отдельно разобраны 165 кандидатов
с ошибками перевода или противоречиями источника. В 92 случаях исходник остаётся
неоднозначным: в карточке есть конкретное примечание и, где нужно, указание сначала
уточнить вариант с тренером. Решения сохранены в `catalogue/ru-review.json`.
Это текстовая проверка; лицензированные изображения не использовались как AI input.

| Поведение | Проверка |
|---|---|
| RU name/description/instructions для каждого canonical ID | `ru-catalogue.test.js` |
| Сохранение инвентаря и устранение буквального «согните штангу» | `ru-catalogue.test.js`, отдельный content QA |
| Сохранение qualifiers и генерация name packs | `exercise-names.test.js`, catalogue `--check` |
| RU UI/names/instructions в установочном кэше | `sw-lazy.test.js`, изолированный browser smoke |
| Переключение en → ru без сети, описание и техника, reload | реальный SW в headless browser, IDs `7583` и `1000` |
| Добавление файла плана без замены дневника и расписания | `plan-share.test.js`, импорт через UI офлайн |

Личная программа и пояснения подготовлены отдельными локальными файлами вне repository.
В public source/archive нет персонального плана или профиля здоровья. Для добавления программы
использовать «План → Импортировать файл плана», а не импорт backup. На искусственном дневнике
подтверждено добавление 2 программ / 12 позиций с сохранением прежних программ, истории,
расписания, веса, custom exercises и языка. Диапазоны повторов проверены, включая 6–8 на сторону.

Русская библиотека опубликована из `6d70dd0bf3c0f060198eaede4f102483073e6356`.
Workflow **GYM local PWA** [39455957195](https://github.com/IF911/GYM/actions/runs/39455957195)
завершился `success`: build и deploy пройдены. На публичном сайте повторно проверены
переключение en → ru без сети, RU descriptions/steps для `7583` и `1000`, офлайн-reload;
0 внешних/API/write requests и 0 page errors. Публичный архив (7550 файлов) полностью
прочитан: RU JSON совпадает с source commit, LICENSE/NOTICE сохранены, личного плана нет.
Обязательных незавершённых этапов этого выпуска нет. Физический iPhone/Safari не проверялся.
Личная PDF-инструкция проверена рендером всех пяти страниц; она и JSON остались вне Git.

## Реализовано

| Поведение | Проверка |
|---|---|
| Пустой локальный дневник без demo seed, аккаунта и API | `useStore.local.test.js` |
| Сохранение и повторная загрузка дневника, восстановление JSON | `useStore.local.test.js` |
| API, pairing, upload и beacon заблокированы до отправки | `useStore.local.test.js` |
| Только статические same-origin GET/HEAD, без cookies/referrer | `local.test.js` |
| В настройках доступны backup/import, серверные функции скрыты | `Settings.local.test.jsx` |
| Офлайн-запуск с `/GYM/`, изоляция кэшей, MP4 Range для Safari | `sw-local.test.js` |
| Предпочтительный исходный код без данных пользователя | проверка состава и целостности готового архива |
| Обновления через GitHub Pages, каталог с того же origin | `local-pwa.yml`, `build:local` |
| Ежедневный sync, merge без force, конфликт и защита local overlay | `scripts/upstream-sync.test.mjs` |
| Точный проверенный SHA, защита от гонки main, один issue без спама | `scripts/upstream-sync.test.mjs` |
| Дневник, вес, custom exercise, media и JSON backup после обновления | `frontend/scripts/check-local-upgrade.mjs` |

Настройки, программы, записи тренировок и вес сохраняются в localStorage. Фото/видео
пользователя — в IndexedDB; для полного переноса с медиа нужен ZIP backup. JSON backup
не переносит сами фото/видео. Файлы экспорта не загружаются в Git или на сервер.
GitHub получает запросы статических ресурсов и IP, но не содержимое дневника.
`IF911/GYM` публичный; код, лицензии и материалы сайта доступны всем. Дневник в repository
не хранится. Приложение опубликовано: [if911.github.io/GYM](https://if911.github.io/GYM/).

## Проверки

- Полный frontend suite: 407 файлов, 5080 тестов успешно.
- Финальный targeted проход после текстовых правок: 83 теста (RU coverage/терминология и все name packs) успешно.
- Локали: 18 packs, 2258 ключей, синхронны.
- Fatigue probe: 108000 сравнений, максимальный рост 0; history-edit probe: 1800 сравнений, PASS.
- `npm run build:local`: успешно, 6554 stills и 6554 анимации, около 227 MiB суммарного размера файлов.
- Runtime npm audit (`--omit=dev`): 0 уязвимостей.
- Все workflow YAML проверены, включая отсутствие повторных ключей и guards для upstream jobs.
- Исходный архив проверен на состав и целостность перед push.
- Перед публичной публикацией повторно прошли 15 targeted проверок local API/store/settings/service
  worker и полная локальная сборка. Архив из 7543 исходных файлов полностью прочитан; `LICENSE`
  и `NOTICE.md` в сборке совпадают с файлами repository.
- Автоматический smoke в отдельном headless Chromium, viewport 390×844: создана Full Body программа,
  записан подход 60 кг × 8, тренировка сохранилась после reload; JSON скачан через UI;
  дневник очищен в изолированном тестовом контексте и полностью восстановлен из файла без сети.
  Восстановлены 1 тренировка и 3 программы; 0 внешних запросов, 0 page errors.
- Повторный smoke на опубликованном `https://if911.github.io/GYM/` прошёл тот же сценарий:
  сохранение 60 кг × 8, reload, скачивание JSON, офлайн-запуск и восстановление 1 тренировки
  и 3 программ; 0 внешних запросов, 0 page errors.
- На публичном сайте HTTP 200 для приложения, manifest, обоих media/root notices, LICENSE
  и `source.tar.gz`; manifest задаёт `GYM`, standalone, start/scope `./`.
- Для русского выпуска повторно пройдены 11 sync-тестов, catalogue validation/генератор,
  locales и оба fatigue/history probes. Архив из 7550 исходных файлов полностью прочитан;
  русский JSON совпадает с актуальным source, LICENSE/NOTICE сохранены, личных файлов в нём нет.
- Browser check перехода со старой сборки на русскую: новый SW принят через controllerchange;
  сохранены тренировка, 3 программы, вес, custom exercise и 8 bytes тестового IndexedDB media;
  JSON экспорт и восстановление офлайн успешны. Переключение en → ru и ранее не открытые
  RU descriptions/steps доступны офлайн. В трёх сценариях — 0 внешних/API/write requests и 0 page errors.

## Delivery

Автообновления настроены и проверены. Локально прошли 11 sync-тестов и browser smoke
для одинаковых сборок и для worker с изменившимся содержимым при неизменном URL.
Ежедневное расписание — 02:17 UTC / 05:17 Москва; workflow зарегистрирован `active`.
GitHub run [39445530036](https://github.com/IF911/GYM/actions/runs/39445530036)
на `806b47dc8b99f4a48de5956371389bfebf16672e` завершился успешно: prepare, полный frontend
suite, locales/fatigue, обе сборки, browser compatibility check и закрытие issue после проверки.
Новых коммитов upstream на момент настройки нет (`e348fc17`), поэтому promote корректно пропущен.
Push и dispatch точного SHA проверены fixture-тестами; реальная первая поставка нового upstream
ещё не происходила. Совместимость критических
изменений хранения, backup, local mode, workflow и лицензий автоматически не предполагается:
они останавливаются как конфликт защитных условий и создают один issue.

- Обязательные этапы реализации, тестирования, push, публикации и настройки автообновлений завершены.
- Текущий функциональный выпуск опубликован из `4b4497b369e9442e968463e08d476a03c6deb522` в `main`;
  история upstream сохранена. Отдельный documentation commit фиксирует результат публикации.
- GitHub Actions [run 39478443105](https://github.com/IF911/GYM/actions/runs/39478443105):
  build и deploy завершены `success`, включая полный frontend suite, locales и fatigue probe.
- Лицензия и уведомления сохранены; local build публикует собственные `LICENSE`, `NOTICE.md`
  и архив исходников. README обозначает некоммерческую производную версию и дату изменений.
- Public и Pages → Source: GitHub Actions включены владельцем; это подтверждено публичным
  GitHub API и успешным deployment. Вход GitHub CLI отменён; использован существующий SSH-доступ.
- Установка на iPhone: открыть сайт в Safari → Поделиться → На экран «Домой».
  Проверка на физическом iPhone остаётся за владельцем устройства; мобильный viewport
  в тестовом Chromium не подтверждает поведение Safari на устройстве.

## Откат

Чтобы остановить будущие автоматические обновления, выбрать Actions → GYM upstream sync →
Disable workflow. Уже опубликованный сайт и локальные данные продолжат работать.
Отменить конкретный проблемный commit через `git revert`, отправить новый commit в `main`
и дождаться workflow. Старый app cache удаляется только после успешной установки нового shell;
media cache переживает обновления. Данные дневника при обновлении не очищаются.
Для merge commit, созданного updater, использовать `git revert -m 1 <merge-SHA>`.
Перед изменением формата состояния сохранять JSON/ZIP backup. Удалённые данные Safari или
потерянный телефон восстанавливаются только из сделанной пользователем резервной копии.

## Необязательный backlog и ограничения

- Upstream dev/build dependencies: npm сообщает 7 уязвимостей (3 moderate, 3 high, 1 critical).
  В runtime dependencies их нет; автоматический массовый upgrade в этой задаче не выполнялся.
- Нет синхронизации между устройствами. Для переноса использовать backup.
- Нет фоновых push-уведомлений. Таймер в открытом приложении остаётся штатным.
- Хранилище браузера может быть очищено; запрос persistent storage не гарантирует разрешение.
- Сохранение backup в iCloud Drive или другой облачный сервис передаст файл выбранному сервису.
  Для полностью локальной копии выбрать «На моём iPhone» или свой компьютер.
- Другие сайты в том же origin GitHub Pages контролируются тем же владельцем; отдельный
  custom domain можно использовать для изоляции origin, если позже появится такая потребность.

Credentials не скомпрометированы, значения ключей/токенов не выводились и не сохранялись.
Ротация credentials не требуется. Использован существующий SSH-доступ к указанному владельцем repo.
