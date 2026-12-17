# skypro-backend

Домашние задания по курсу «Бэкенд» (Skypro). Репозиторий содержит отдельную ветку на каждое задание.

## Ветки

| Ветка | Задание | Что внутри |
|---|---|---|
| `main` | база | исходный шаблон проекта `backend-02` (условия задания, package.json) |
| `hw-1` | hw-1 — анализ сетевого запроса | отчёт [`backend-02/hw-1.md`](hw-1.md): IP-адрес, тело ответа и версия HTTP для GET-запроса к внутреннему API аналитики Skypro |
| `hw-2` | hw-2 — сервер на Node.js | http-сервер на модулях `http` и `fs`, модуль чтения `users.json`, nodemon, скрипты `dev`/`start` |
| `hw-4` | hw-4 — Express.js и MongoDB | REST API для библиотеки: пользователи и книги, Mongoose, `.env`, CORS, логирование, обработка 404 и 500 (эта ветка) |

## Структура проекта (ветка `hw-4`)

```
backend-02/
├── .env.example          # пример переменных окружения (PORT, HOST, MONGO_URI)
├── package.json          # зависимости и скрипты (dev — nodemon, start — node)
├── README.md             # описание репозитория + условие hw-4 + инструкция запуска
├── hw-1.md               # отчёт по hw-1 (ветка hw-1)
└── src/
    ├── index.js          # загрузка .env, подключение к MongoDB, запуск сервера
    ├── app.js            # настройка Express: middleware, роуты, 404, ошибки
    ├── controllers/
    │   ├── users.controller.js   # логика пользователей
    │   └── books.controller.js   # логика книг
    ├── middlewares/
    │   ├── logger.js     # логирование originalUrl
    │   ├── cors.js       # CORS для localhost
    │   ├── notFound.js   # 404 в формате JSON
    │   └── errorHandler.js # 404/500 в формате JSON
    ├── models/
    │   ├── User.js       # схема и валидация пользователя
    │   └── Book.js       # схема и валидация книги
    └── routes/
        ├── index.js      # объединение роутов
        ├── users.routes.js
        └── books.routes.js
```

## Быстрый старт (ветка `hw-4`)

```bash
git checkout hw-4
cd backend-02
npm install
cp .env.example .env   # при необходимости поправьте MONGO_URI
npm run dev            # nodemon
# или
npm start              # обычный запуск
```

Перед запуском должна быть запущена MongoDB (локально на `127.0.0.1:27017` или по адресу из `MONGO_URI`).
Сервер поднимается на `http://127.0.0.1:3005`.

## Методы API (hw-4)

Пользователи:

| Метод | URL | Назначение |
|---|---|---|
| GET | `/users` | список всех пользователей |
| POST | `/users` | создать пользователя |
| GET | `/users/:id` | пользователь по id |
| PATCH | `/users/:id` | изменить пользователя по id |
| DELETE | `/users/:id` | удалить пользователя по id |

Книги:

| Метод | URL | Назначение |
|---|---|---|
| GET | `/books` | список всех книг |
| POST | `/books` | создать книгу |
| GET | `/books/:id` | книга по id |
| PATCH | `/books/:id` | изменить книгу по id |
| DELETE | `/books/:id` | удалить книгу по id |

Форматы данных:

- Пользователь: `name` (строка, 2–20 символов), `lastName` (строка, 2–20 символов),
  `username` (строка, 5 символов).
- Книга: `title` (строка, 2–20 символов), `author` (строка, 2–20 символов),
  `year` (число).

Ошибки возвращаются в JSON:

- несуществующий маршрут или сущность — `404` с полем `message`;
- ошибка валидации или некорректный JSON — `500` с описанием;
- непредвиденная ошибка — `500` с описанием, сервер продолжает работать.

## Деплой

Приложение развёрнуто на VPS: Node.js-процесс под `pm2` (имя `skypro-hw4`, порт 3005), перед ним — nginx как reverse-proxy (vhost `test.zev.su`), сертификат Let's Encrypt.

Стенд: https://test.zev.su (например, https://test.zev.su/users и https://test.zev.su/books).
