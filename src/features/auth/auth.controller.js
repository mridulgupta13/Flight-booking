import { AuthRepository } from "./auth.repository.js";
import bcrypt from 'bcrypt';
import session from "express-session";
import { promisify } from 'util';
import jwt from 'jsonwebtoken';

export default class AuthController{
    constructor(){
        this.authRepository = new AuthRepository();
    }

    async signUp(req,res){
        try{
            const userData= {...req.body,
                profilePic: req.file.filename
            };
            userData.password = await bcrypt.hash(userData.password, 10);

            const newUser= await this.authRepository.signUp(userData);
            res.status(201)
            .json({
                message:"SignUp successfully",
                user: newUser
            })
        }catch(err){
            console.log(err);
            res.status(500).json({ error: "An error occurred while adding the user." });
        }
    }

    async signIn(req,res){
        try{
            const user= await this.authRepository.findByEmail(req.body.email);
            if(!user){
                return res.status(400).send("First sign up");
            }
            const match= await bcrypt.compare(req.body.password,user.password);
            if(match){
                const token= jwt.sign({
                    userId: user._id,
                    type: user.type,
                    email: user.email,
                },'AIb6d35fvJM4O9pXqXQNla2jBCH9kuLz',{
                    expiresIn:'5D'
                });
                await promisify(req.session.regenerate.bind(req.session))();

                if (!req.session) {
                    throw new Error("Session not configured");
                }
                
                if (req.session) {
                    req.session.user = { id: user._id, type: user.type, email: user.email };
                }

                await promisify(req.session.save.bind(req.session))();
                res.cookie('token', token, {
                    httpOnly: true,
                    secure: false,
                    sameSite: 'strict',
                    maxAge: 7 * 24 * 60 * 60 * 1000,
                });

                res.status(200).json({
                    message:"Login successfully",
                    token: token
                })
            }else{
                return res.status(400).send("Invalid credentials!!");
            }
        }catch(err){
            console.log(err);
            res.status(500).json({ error: "An error occurred while logging in" });
        }
    }

    async signOut(req, res) {
        try {
            if (req.session) {
                await promisify(req.session.destroy.bind(req.session))();
            }
            
            res.clearCookie('token', {
                httpOnly: true,
                secure: false,
            });
            
            res.clearCookie('sid', {
                httpOnly: true,
                secure: false,
            });
            
            return res.status(200).json({
                message: "Logout successfully"
            });
        }catch (err) {
            console.log(err);
        }
    }
}