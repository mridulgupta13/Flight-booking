import { FlighRepository } from "./flights.repository.js";

export class FlightController{
    constructor(){
        this.flightRepository= new FlighRepository();
    }

    async addFlight(req,res){
        const flightData= {...req.body,
            createdBy: req.userId,
            airlineLogo: req.file.filename
        }
        try{
            const newFlight= await this.flightRepository.addFlight(flightData);
            res.status(201)
            .json({
                message:"Flight added successfully",
                flight: newFlight
            })
        }catch(err){
            console.log(err);
        }
    }

    async getFlight(req,res){
        const flightId= req.params.id;
        try{
            const flightDetails= await this.flightRepository.flightById(flightId);
            res.status(200)
            .json({
                message:"Fetched flight details successfully",
                flight: flightDetails
            })
        }catch(err){
            console.log(err);
        }
    }

    async updateFlightDetails(req,res){
        const updatedData={...req.body};
        const flightId= req.params.id;
        try{
            if (req.file) {
                updatedData.profilePic = req.file.path;
            }
            const updatedFligh= await this.flightRepository.updateFlight(flightId,updatedData);
            res.status(200).json({
                message: "Flight updated successfully",
                user: updatedFligh
            });
        }catch(err){
            console.log(err);
        }
    }

    async deleteFlight(req,res){
        const flightId= req.params.id;
        try{
            await this.flightRepository.deleteFlight(flightId);
            res.status(200).json({
                message: "Flight deleted successfully"
            });
        }catch(err){
            console.log(err);
        }
    }

    async searchFlights(req,res){
        try{
            const {deptCity,ArrivalCity,departureTime,flightClass} = req.body;
            console.log(req.body);
            const flights = await this.flightRepository.searchFlights(deptCity,ArrivalCity,departureTime,flightClass);
            res.status(200).json({
                count: flights.length,
                flights
            });
        }catch(err){
            console.log(err);
        }
    }
        
}