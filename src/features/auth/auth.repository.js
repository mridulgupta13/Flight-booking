import mongoose from "mongoose";
import { userSchema } from "../users/users.schema.js";
import { applicationError } from "../../middlewares/errorHandling.middleware.js";

const userModel = mongoose.model('user',userSchema);

export class AuthRepository{
    async signUp(userData){
        try{
            const newUser= new userModel(userData);
            await newUser.save();
            return newUser;
        }catch(err){
            console.log(err);
            throw new applicationError("Something went wrong",500);
        }
    }

    async findByEmail(email){
        try{
            return await userModel.findOne({email}); 
        }catch(err){
            console.log(err);
            throw new applicationError("Something went wrong",500);
        }
    }

    async getAll(){

    }
}