import dotenv from 'dotenv';
import mongoose from 'mongoose';
import app from './app.js';

dotenv.config();

const PORT = process.env.PORT || 3005;
const HOST = process.env.HOST || '127.0.0.1';
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/library';

const start = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('Подключение к MongoDB установлено');

    app.listen(PORT, HOST, () => {
      console.log(`Сервер запущен: http://${HOST}:${PORT}`);
    });
  } catch (error) {
    console.error('Не удалось запустить сервер:', error.message);
    process.exit(1);
  }
};

start();
