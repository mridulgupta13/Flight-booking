import express from 'express';
import { upload } from '../../middlewares/fileHandling.middleware.js';
import { UserController } from './users.controller.js';

const userController= new UserController();
const userRouter= express.Router();

userRouter.post('/profile',upload.single("profilePic"),(req,res)=>{
    userController.updateProfile(req,res)
});

userRouter.get('/',(req,res)=>{
    userController.getUser(req,res)
});

export default userRouter;