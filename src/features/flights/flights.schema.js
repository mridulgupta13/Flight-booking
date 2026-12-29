
import mongoose from "mongoose";

export const flightSchema= mongoose.Schema({
    name:{
        type:String,
        required:true,
        trim:true,
        minLength:5
    },
    flightNumber:{
        type:String,
        required:true,
        unique:true
    },
    deptCity:{
        type:String,
        required:true,
    },
    ArrivalCity:{
        type:String,
        required:true,
    },
    departureTime: {
        type: Date,
        required: true,
    },
    arrivalTime: {
        type: Date,
        required: true,
        validate: {
            validator: function (value) {
                return value > this.departureTime;
            },message: 'Arrival time must be after departure time',
        },
    },
    price:{
        type:Number,
        required:true
    },
    noOfSeat:{
        type:Number,
        min:10,
        required:true
    },
    flightClass:{
        type:String,
        required:true,
        enum:['economy','first class','admin']
    },
    airlineLogo:{
        type:String,
        required:true,
    },
    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "user",
        required: true
    }
})