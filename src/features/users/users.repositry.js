import mongoose from "mongoose";
import { userSchema } from "./users.schema.js";
import { applicationError } from "../../middlewares/errorHandling.middleware.js";

const userModel = mongoose.model('user',userSchema);

export class UserRepository{
    
    async getUser(userId){
        try{
            const user= await userModel.findById(userId);
            if(!user){
                throw new applicationError("User not found",404);
            }
            return user;
        }catch(err){
            console.log(err);
            throw new applicationError("Something went wrong",500);
        }
    }

    async updateProfile(userId,updateData){
        try{
            const updatedUser= await userModel.findByIdAndUpdate(userId,{
                $set:updateData,       
            },{
                returnDocument: 'after',
                runValidators: true
            })
            if(!updatedUser){
                throw new applicationError("User not found",404);
            }
            return updatedUser;
        }catch(err){
            console.log(err);
            throw new applicationError("Something went wrong",500);
        }
    }
}