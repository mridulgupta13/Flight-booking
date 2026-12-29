import express from 'express';
import { upload } from '../../middlewares/fileHandling.middleware.js';
import { adminOnly } from '../../middlewares/adminOnly.middleware.js';
import { FlightController } from './flights.controller.js';


const flightController= new FlightController();
const flightRouter= express.Router();

flightRouter.get('/',adminOnly,upload.single('airlineLogo'),(req,res)=>{
    flightController.searchFlights(req,res)
});

flightRouter.post('/',adminOnly,upload.single('airlineLogo'),(req,res)=>{
    flightController.addFlight(req,res)
});

flightRouter.get('/:id',(req,res)=>{
    flightController.getFlight(req,res)
})

flightRouter.put('/:id',adminOnly,upload.single('airlineLogo'),(req,res)=>{
    flightController.updateFlightDetails(req,res)
})

flightRouter.delete('/:id',adminOnly,(req,res)=>{
    flightController.deleteFlight(req,res)
})


export default flightRouter;