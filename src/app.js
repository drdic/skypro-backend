import express from 'express';
import logger from './middlewares/logger.js';
import cors from './middlewares/cors.js';
import routes from './routes/index.js';
import notFound from './middlewares/notFound.js';
import errorHandler from './middlewares/errorHandler.js';

const app = express();

app.use(logger);
app.use(cors);
app.use(express.json());
app.use('/', routes);
app.use(notFound);
app.use(errorHandler);

export default app;
