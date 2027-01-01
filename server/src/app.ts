import express from 'express';
import cors from 'cors';
import itemRouter from './modules/item/item.route.js';
import { errorHandler } from './middlewares/errorHandler.js';

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/items', itemRouter);

app.get('/', (req, res) => {
  res.send('Hello, World!');
});

// Keep the error handler after all routes.
app.use(errorHandler);

export default app;
