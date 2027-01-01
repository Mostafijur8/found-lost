import express, { type ErrorRequestHandler } from 'express';
import cors from 'cors';
import itemRouter from './modules/item/item.route.js';

const app = express();

// middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// other routes
app.use('/api/items', itemRouter);

// routes
app.get('/', (req, res) => {
  res.send('Hello, World!');
});



export default app;
