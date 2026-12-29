import { UserRepository } from './users.repositry.js';
import bcrypt from 'bcrypt';

export class UserController{
    constructor(){
        this.userRepository= new UserRepository();
    }

    async getUser(req,res){
        const userId= req.userId;
        try{
            const userDetails= await this.userRepository.getUser(userId);
            res.status(200)
            .json({
                message:"User fetched successfully",
                user: userDetails
            });
        }catch(err){
            console.log(err);
        }
    }

    async updateProfile(req,res){
        const userId= req.userId;
        try{
            const updatedData= {...req.body};
            delete updatedData.type;

            if(updatedData.password){
                updatedData.password= await bcrypt.hash(updatedData.password, 10);
            }

            if (req.file) {
                updatedData.profilePic = req.file.path;
            }

            const updatedUser= await this.userRepository.updateProfile(userId,updatedData);
            res.status(200).json({
                message: "Profile updated successfully",
                user: updatedUser
            });
        }catch(err){
            console.log(err);
        }
    }
}