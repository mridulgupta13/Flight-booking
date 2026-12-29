import mongoose from "mongoose";
import { flightSchema } from "./flights.schema.js";
import { applicationError } from "../../middlewares/errorHandling.middleware.js";

const flightModel= mongoose.model('flight',flightSchema);

export class FlighRepository{

    async addFlight(flightData){
        try{
            const newFlight= new flightModel(flightData);
            await newFlight.save();
            return newFlight;
        }catch(err){
            console.log(err);
            throw new applicationError("Something went wrong",500);
        }
    }

    async flightById(flightId){
        try{
            const flightDetails= await flightModel.findById(flightId);
            return flightDetails;
        }catch(err){
            console.log(err);
            throw new applicationError("Something went wrong",500);
        }
    }

    async updateFlight(flightId,flightData){
        try{
            const updatedFlight= await flightModel.findByIdAndUpdate(flightId,{
                $set:flightData
            },{
                returnDocument: 'after',
                runValidators: true
            })
            if(!updatedFlight){
                throw new applicationError("Flight not found",404);
            }
            return updatedFlight;
        }catch(err){
            console.log(err);
            throw new applicationError("Something went wrong",500);
        }
    }

    async deleteFlight(flightId){
        try{
            if(!flightId){
                throw new applicationError("Flight not found",404);
            }
            return await flightModel.findByIdAndDelete(flightId);
        }catch(err){
            console.log(err);
            throw new applicationError("Something went wrong",500);
        }
    }

    async searchFlights(deptCity,ArrivalCity,departureTime,flightClass){
        try{
            const searchedFlights={};
            if(deptCity){
                searchedFlights.deptCity=deptCity;
            }
            if(ArrivalCity){
                searchedFlights.ArrivalCity=ArrivalCity;
            }
            if(flightClass){
                searchedFlights.flightClass=flightClass;
            }
            if (departureTime) {
                const startOfDay = new Date(departureTime);
                startOfDay.setHours(0, 0, 0, 0);
                const endOfDay = new Date(startOfDay);
                endOfDay.setDate(endOfDay.getDate() + 1);
                searchedFlights.departureTime = {
                    $gte: startOfDay,
                    $lt: endOfDay
                };
            }
            return await flightModel.find(searchedFlights);
        }catch(err){
            console.log(err);
            throw new applicationError("Something went wrong",500);
        }
    }
}