import express from 'express';
import session from 'express-session';
import cookieParser from 'cookie-parser';

import userRouter from './src/features/users/users.routes.js';
import authRouter from './src/features/auth/auth.routes.js';
import flightRouter from './src/features/flights/flights.router.js';
import bookingRouter from './src/features/bookings/bookings.router.js';

import jwtAuth from './src/middlewares/jwtAuth.middleware.js';
import { applicationError } from './src/middlewares/errorHandling.middleware.js';
import { connectUsingMongoose } from './src/config/mongoose.js';

const server = express();

server.use(express.json());
server.use(express.urlencoded({ extended: true }));

server.use(cookieParser());

server.use(session({
    name: 'sid',
    secret: 'mySessionSecret123',
    resave: false,
    saveUninitialized: false
}));



server.use('/api/auth',authRouter);
server.use('/api/users',jwtAuth,userRouter);
server.use('/api/flights',jwtAuth,flightRouter);
server.use('/api/booking',jwtAuth,bookingRouter);

server.use((err, req, res, next)=>{
  console.log(err);
  if (err instanceof applicationError){
    res.status(err.code).send(err.message);
  }
  res.status(500).send('Something went wrong, please try later');
});

server.use((req,res)=>{
    res.status(404).send("API Not Found")
})

server.listen(3100,() => {
    connectUsingMongoose();
    console.log('Server is running on port 3100');
});