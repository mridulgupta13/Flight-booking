import mongoose from 'mongoose';

const url='mongodb://localhost:27017/flightdb';

export const connectUsingMongoose=async()=>{
    try{
        await mongoose.connect(url);
        console.log("MongoDB is connected using Mongoose");
    }catch(err){
        console.log(err);
    }
}