# Web Panel

Панель управления окружениями и хранилищем. React + Vite.

## Запуск и сборка

Node.js 22.12+.

```sh
npm ci
npm run dev
npm run build
npm run preview
```

Готовый frontend находится в `dist/`. Сервер размещения должен возвращать `index.html` для клиентских маршрутов `/dashboard`, `/deploy` и `/storage`.

## Источник данных

По умолчанию используется локальный источник (`VITE_DATA_SOURCE=local`). Backend не требуется. Начальные значения взяты из `db.json` без API-ключей. Изменения сохраняются в Local Storage текущего origin: `web-panel-data-v1`. Локальная конфигурация не запускает инфраструктуру. Пользовательские поля и валидация совпадают с API-режимом.

Для подключения backend задай в `.env.local`:

```dotenv
VITE_DATA_SOURCE=api
VITE_API_BASE_URL=https://your-backend.example/api
```

Перезапусти Vite или пересобери frontend: значения Vite подставляются при сборке. Переменные `VITE_` публичны: секреты в них не хранятся.

## Контракт подключения

Контракт адаптера frontend; соответствие будущему backend нужно согласовать. Пути сосредоточены в `src/services/deployService.js` и `src/services/storageService.js`.

- `GET /deploy`: массив конфигураций.
- `POST /deploy`: поля формы; `cpu_cores`, `memory_gb`, `storage_limit_gb`, `day_work` — числа. Ответ JSON с id или 204.
- `GET /storage/catalog`: массив `{org_name, pvdc_name, storage_policy_name, capacity_gb}`.
- `PATCH /storage`: `{org_name, pvdc_name, storage_policy_name, new_capacity}`. Ответ JSON или 204.

Валидация, загрузка, ошибки, отмена запросов и защита от повторной отправки находятся в hooks и model. Транспорт переключается в `src/services/apiClient.js`; локальное сохранение — `src/services/localApi.js`.

При относительном `/api` сервер размещения должен направлять запросы на backend. При отдельном домене backend должен разрешить CORS. Авторизация, права доступа и настройки размещения согласуются с backend и DevOps отдельно.

## Статусы операций

Dashboard получает операции через `GET /tasks` (массив). Поля записи: `id`, `type` (`deploy` / `storage`), `status` (`pending` / `running` / `completed` / `failed`), `org_name`, `display_name`, `started_at` (ISO 8601 или null), `duration_seconds` (число или null). Значение `success` также отображается как Completed. Неизвестные статусы отображаются как Unknown.

Пока используется локальный источник, исходные операции находятся в `src/data/initialTasks.js`. Для существующих локальных данных записи берутся из `tasks`, если массив уже существует. Сохранение конфигурации не переводит операцию автоматически в Running или Completed. Dashboard обновляется при открытии и по кнопке «Обновить»; автоматический polling или push-события подключаются после согласования API.
