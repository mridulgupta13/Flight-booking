import express from 'express';
import AuthController from './auth.controller.js';
import { upload } from '../../middlewares/fileHandling.middleware.js';

const authController= new AuthController();

const authRouter= express.Router();

authRouter.post('/register',upload.single("profilePic"),(req,res)=>{
    authController.signUp(req,res)
})

authRouter.post('/login',(req,res)=>{
    authController.signIn(req,res)
})

authRouter.post('/logout',(req,res)=>{
    authController.signOut(req,res)
})

export default authRouter;