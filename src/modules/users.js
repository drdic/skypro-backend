const fs = require('fs');
const path = require('path');

const USERS_FILE_PATH = path.join(__dirname, '..', 'data', 'users.json');

function getUsers() {
    return new Promise((resolve, reject) => {
        fs.readFile(USERS_FILE_PATH, 'utf8', (error, data) => {
            if (error) {
                reject(error);
                return;
            }

            try {
                resolve(JSON.parse(data));
            } catch (parseError) {
                reject(parseError);
            }
        });
    });
}

module.exports = { getUsers };
