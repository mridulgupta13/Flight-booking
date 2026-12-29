import { ObjectId } from "mongodb";
import mongoose from "mongoose";
import { bookingSchema } from "./bookings.schema.js";
import { applicationError } from "../../middlewares/errorHandling.middleware.js";
import { flightSchema } from "../flights/flights.schema.js";

const bookingModel= mongoose.model('booking',bookingSchema);
const flightModel= mongoose.model('flight',flightSchema);

export class BookingRepositry{
    
    async createBooking(userId,flightId,passengers){
        const session = await mongoose.startSession();
        session.startTransaction();
        try{
            const bookedSeats= passengers.length;
            const updatedFlight= await flightModel.findOneAndUpdate({
                _id: new ObjectId(flightId),
                noOfSeat:{$gte:bookedSeats}
            },{
                $inc: {noOfSeat:-bookedSeats}
            },{
                returnDocument: 'after',session 
            })
            if(!updatedFlight){
                throw new applicationError("Flight not found or no enough seats found",404);
            }
            const totalPrice= updatedFlight.price*bookedSeats;
            const booking= new bookingModel({
                user:userId,
                flight:flightId,
                passengers:passengers,
                totalPrice:totalPrice,
                bookedSeats:bookedSeats,
                status:'confirmed',
                cancellationRequested:false,
            })
            await booking.save({session});
            await session.commitTransaction();
            session.endSession();
            return booking;
        }catch(err){
            await session.abortTransaction();
            session.endSession();
            console.log(err);
            throw new applicationError("Something went wrong",500);
        }
    }

    async bookingById(bookingId){
        try{
            const bookingDetails= await bookingModel.findById(bookingId);
            return bookingDetails;
        }catch(err){
            console.log(err);
            throw new applicationError("Something went wrong",500);
        }
    }

    async cancelRequested(bookingId){
        try{
            const booking= await bookingModel.findById(bookingId);
            if(!booking){
                throw new applicationError("Booking not found",404);
            }
            if(booking.status=='cancelled' || booking.status=='cancel-requested'){
                throw new applicationError("Booking is already cancelled or in the process",400);
            }
            booking.status= 'cancel-requested';
            booking.cancellationRequested= true;
            await booking.save();
            return booking;
        }catch(err){
            console.log(err);
            throw new applicationError("Something went wrong",500);
        }
    }

    async cancelBooking(bookingId){
        try{
            const booking= await bookingModel.findById(bookingId);
            if(!booking){
                throw new applicationError("Booking not found",404);
            }
            if(booking.status=='cancelled' || booking.status!='cancel-requested'){
                throw new applicationError("Booking is already cancelled or cancellation request has not been made",400);
            }
            booking.status="cancelled";
            booking.cancellationRequested= false;
            await booking.save();
            
            await flightModel.findByIdAndUpdate(booking.flight,{
                $inc:{noOfSeat:booking.bookedSeats}
            });
            return booking;
        }catch(err){
            console.log(err);
            throw new applicationError("Something went wrong",500);
        }
    }
}