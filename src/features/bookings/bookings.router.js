import express from 'express';
import BookingController from './bookings.controller.js';
import { adminOnly } from '../../middlewares/adminOnly.middleware.js';


const bookingController= new BookingController();

const bookingRouter= express.Router();

bookingRouter.post('/',(req,res)=>{
    bookingController.createBooking(req,res)
})

bookingRouter.get('/:id',(req,res)=>{
    bookingController.getById(req,res)
})

bookingRouter.put('/:id/cancel-req',(req,res)=>{
    bookingController.cancelRequested(req,res)
})

bookingRouter.put('/:id/cancel',adminOnly,(req,res)=>{
    bookingController.cancelBooking(req,res)
})


export default bookingRouter;