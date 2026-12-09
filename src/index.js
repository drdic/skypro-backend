const http = require('http');

const { getUsers } = require('./modules/users');

const HOST = process.env.HOST || '0.0.0.0';
const PORT = Number(process.env.PORT) || 3003;

function sendText(response, statusCode, text) {
    response.statusCode = statusCode;
    response.setHeader('Content-Type', 'text/plain; charset=utf-8');
    response.end(text);
}

function sendJson(response, statusCode, data) {
    response.statusCode = statusCode;
    response.setHeader('Content-Type', 'application/json; charset=utf-8');
    response.end(JSON.stringify(data));
}

function sendEmpty(response, statusCode) {
    response.statusCode = statusCode;
    response.end();
}

const server = http.createServer((request, response) => {
    const url = new URL(request.url, 'http://127.0.0.1');
    const { searchParams } = url;
    const paramNames = Array.from(searchParams.keys());

    if (paramNames.length === 0) {
        sendText(response, 200, 'Hello, World!');
        return;
    }

    if (paramNames.length === 1 && paramNames[0] === 'hello') {
        const name = searchParams.get('hello');

        if (!name) {
            sendText(response, 400, 'Enter a name');
            return;
        }

        sendText(response, 200, `Hello, ${name}.`);
        return;
    }

    if (paramNames.length === 1 && paramNames[0] === 'users') {
        getUsers()
            .then((users) => sendJson(response, 200, users))
            .catch((error) => {
                console.error('Не удалось прочитать файл пользователей:', error);
                sendEmpty(response, 500);
            });
        return;
    }

    sendEmpty(response, 500);
});

server.listen(PORT, HOST, () => {
    console.log(`Сервер запущен по адресу http://127.0.0.1:${PORT}/`);
});
