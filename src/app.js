import express from 'express';
import mongoose from 'mongoose';
import cookieParser from 'cookie-parser';
import swaggerUi from 'swagger-ui-express';
import { swaggerSpec } from './utils/swagger.js';
import "dotenv/config";

import usersRouter from './routes/users.router.js';
import petsRouter from './routes/pets.router.js';
import adoptionsRouter from './routes/adoption.router.js';
import sessionsRouter from './routes/sessions.router.js';
import mocksRouter from './routes/api/mocks.router.js';

const app = express();
const PORT = process.env.PORT||8080;

//mongoose
mongoose.set('strictQuery', false);
mongoose.connect(`${process.env.MONGO_URL}`);

//cookie-parser
app.use(express.json());
app.use(cookieParser());

//swagger
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.use('/api/mocks', mocksRouter);
app.use('/api/users', usersRouter);
app.use('/api/pets', petsRouter);
app.use('/api/adoptions', adoptionsRouter);
app.use('/api/sessions', sessionsRouter);

/**
 * @swagger
 * /saludo:
 *  get:
 *    summary: Test Route
 *    responses:
 *      200:
 *        description: Success
 */
app.use('/saludo', (req, res, next) => {
  res.send('Hola mundo');
});

app.get('/swagger.json', (req, res) => {
  res.setHeader('Content-Type', 'application/json');
  res.send(swaggerSpec);
});

app.listen(PORT,()=>console.log(`App listening on ${PORT}`));

export default app;
