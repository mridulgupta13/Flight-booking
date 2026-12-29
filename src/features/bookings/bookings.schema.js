
import mongoose from "mongoose";

export const bookingSchema= mongoose.Schema({
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'user',
        required:true
    },
    flight:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'flight',
        required:true
    },
    passengers:[{
        name: { type: String, required: true },
        age: { type: Number, required: true },
        gender: { type: String, required: true }
    }],
    totalPrice:{
        type:Number,
        required:true
    },
    bookedSeats:{
        type:Number,
        required:true
    },
    status:{
        type:String,
        required:true,
        enum:['cancel-requested','confirmed','cancelled'],
    },
    cancellationRequested:{
        type:Boolean,
        default:false,
    },
    bookingDate: {
        type: Date,
        default: Date.now,
  },
})