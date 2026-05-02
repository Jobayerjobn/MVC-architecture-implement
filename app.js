import express from "express";
import userRouter from './routes/user.route.js';
import getRouter from './routes/user.route.js';


const app = express();

app.use('api/users', userRouter);
app.use('api/users', getRouter);


export default app;
