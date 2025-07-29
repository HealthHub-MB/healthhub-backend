import { Inject, Service } from "typedi";
import { UserService } from "../services/UserService";
import { CreateUserDto } from "../common/dto/user.dto";
import { NextFunction, Request, Response } from 'express';

@Service()
export class UserController{
    constructor(@Inject() private userService: UserService){}

    async signup(req: Request, res: Response, next: NextFunction): Promise<void>{
        try{
            //Extracts data from request body and validates its shape using DTO
            const userData: CreateUserDto = req.body;
            //calls this method to handle business logic and persistence
            const {user, accessToken, refreshToken} = await this.userService.createUser(userData);

            //response a success response if the user is created
            res.status(201).json({
                message: 'User signed up successfully',
                data: {
                    user:{
                        id: user.id,
                        name: user.fullName,
                        email: user.email,
                        role: user.role
                    },
                    accessToken,
                    refreshToken
                }
            });

        }catch(error){
            // return res.status(500).json({
            //     message: 'Signup Failed',
            //     error: error instanceof Error ? error.message: 'Unknown error'
            // })
            next(error);
        }
    }

    async login(req: Request, res: Response, next: NextFunction): Promise<void>{
        try{
            const { email, password} = req.body;

            if(!email || !password){
                 res.status(400).json({
                    message: 'Email and password are required'
                })
            }

            const { user, accessToken, refreshToken} = await this.userService.loginUser(email, password);

             res.status(200).json({
                message: 'Login successfully',
                data:{
                    user,
                    accessToken,
                    refreshToken
                }
            });

        }catch(error: any){
            next(error);
        }
    }
}