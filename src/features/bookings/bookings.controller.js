import { BookingRepositry } from "./bookings.repository.js";
import { applicationError } from "../../middlewares/errorHandling.middleware.js";

export default class BookingController{
    constructor(){
        this.bookingRepository = new BookingRepositry();
    }

    async createBooking(req,res){
        try{
            const {flightId, passengers} = req.body;
            if (!flightId || !passengers || !Array.isArray(passengers) || passengers.length === 0) {
                throw new applicationError("flightId and passengers array are required", 400);
            }
            const createdBooking= await this.bookingRepository.createBooking(req.userId,flightId,passengers);
            res.status(201)
            .json({
                message:"Booking Created successfully",
                booking: createdBooking
            })
        }catch(err){
            console.log(err);
            res.status(500).json({ error: "An error occurred while adding the booking." });
        }
    }

    async getById(req,res){
        try{
            const bookingId= req.params.id;
            const bookingDetails= await this.bookingRepository.bookingById(bookingId);
            res.status(200)
            .json({
                message:"Fetched Booking details successfully",
                booking: bookingDetails
            })
        }catch(err){
            console.log(err);
            res.status(500).json({ error: "An error occurred while adding the booking." });
        }
    }

    async cancelRequested(req,res){
        try{
            const bookingId= req.params.id;
            const bookingDetails= await this.bookingRepository.cancelRequested(bookingId);
            res.status(200).json({
                message: "Cancellation requested successfully",
                booking: bookingDetails
            });
        }catch(err){
            console.log(err);
            res.status(500).json({ error: "An error occurred while adding the booking." });
        }
    }

    async cancelBooking(req,res){
        try{
            const bookingId= req.params.id;
            const bookingDetails= await this.bookingRepository.cancelBooking(bookingId);
            res.status(200).json({
                message: "Booking cancelled successfully",
                booking: bookingDetails
            });
        }catch(err){
            console.log(err);
            res.status(500).json({ error: "An error occurred while adding the booking." });
        }
    }
}