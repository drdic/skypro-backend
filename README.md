# skypro-backend

Домашние задания по курсу «Бэкенд» (Skypro). Репозиторий содержит отдельную ветку на каждое задание.

## Ветки

| Ветка | Задание | Что внутри |
|---|---|---|
| `main` | база | исходный шаблон проекта `backend-02` (условия задания, package.json) |
| `hw-1` | hw-1 — анализ сетевого запроса | отчёт [`backend-02/hw-1.md`](hw-1.md): IP-адрес, тело ответа и версия HTTP для GET-запроса к внутреннему API аналитики Skypro |
| `hw-2` | hw-2 — сервер на Node.js | http-сервер на модулях `http` и `fs`, модуль чтения `users.json`, nodemon, скрипты `dev`/`start`, README с инструкцией запуска |

## Структура проекта

```
backend-02/
├── package.json          # зависимости и скрипты (dev — nodemon, start — node)
├── README.md             # условие задания hw-2 + инструкция запуска
├── hw-1.md               # отчёт по hw-1 (ветка hw-1)
└── src/
    ├── index.js          # HTTP-сервер и обработчик запросов
    ├── data/
    │   └── users.json    # данные пользователей
    └── modules/
        └── users.js      # модуль чтения users.json (fs + path)
```

## Быстрый старт (ветка `hw-2`)

```bash
git checkout hw-2
cd backend-02
npm install
npm run dev        # nodemon
# или
npm start          # обычный запуск
```

Сервер поднимается на `http://127.0.0.1:3003/` (порт можно переопределить переменной окружения `PORT`).

## Сценарии (hw-2)

| Запрос | Ответ | Код |
|---|---|---|
| `/` | `Hello, World!` | 200 |
| `/?hello=Иван` | `Hello, Иван.` | 200 |
| `/?hello` | `Enter a name` | 400 |
| `/?users` | JSON из `users.json` | 200 |
| `/?foo=bar` | (пусто) | 500 |

## Деплой

Приложение развёрнуто на VPS: Node.js-процесс под `pm2` (имя `skypro-hw2`, порт 3003), перед ним — nginx как reverse-proxy (vhost `skypro.zev.su`, HTTP → HTTPS), сертификат Let's Encrypt.
