import { Service } from "typedi";
import { Repository } from "typeorm";
import { User } from "../models/User";
import { AppDataSource } from "../config/database";
// import { CreateUserDto } from "../common/dto/user.dto";
import bcrypt from "bcryptjs";
// import { IUser, UserRole } from "../interfaces/user.interface";
import { CreateUserDto } from "../common/dto/user.dto";
import { generateAccessToken, generateRefershToken } from "../common/util/jwt.util";
// import { status } from "../interfaces/appointments.interface";

@Service()
export class UserService {
  private userRepository: Repository<User>;

  constructor() {
    this.userRepository = AppDataSource.getRepository(User);
  }

  async createUser(data: CreateUserDto): Promise<{user: User; accessToken: string; refreshToken: string}> {
    try {
      //checks if user already exists based on email(to prevent duplicates)  
      const existing = await this.userRepository.findOne({
        where: { email: data.email },
      });

      if (existing) {
        // throw new Error("User with this email already exists.");
        throw {status: 400, message: "User with this email already exists"}
      }

      //hashes the password using bcrypt begore storing(security purpose)
      const hashedPassword = await bcrypt.hash(data.password, 10);

      //creates and persistes a new user entity
      const user = this.userRepository.create({
        fullName: data.fullName,
        email: data.email,
        password: hashedPassword,
        role: data.role,
        // ...data,
        // role: data.role as UserRole,
      });

      const savedUser = await this.userRepository.save(user);

      //Cretes(generates) JWT tokens
      const payload = { id: savedUser.id, email: savedUser.email, role: savedUser.role};

      const accessToken = generateAccessToken(payload);
      const refreshToken = generateRefershToken(payload);

      return {user: savedUser, accessToken, refreshToken}
    } catch (error:any) {
      if(error.status){
        throw error;
      }
      throw {status: 500, message: 'Failed to create user'}
    }
  }

  async loginUser(email: string, password: string){
    try{
        const user = await this.userRepository.findOne({
            where: {email}
        });

        if(!user){
            throw {status: 404, message: 'User not found'};
        }

        const isPasswordValid = await bcrypt.compare(password, user.password);

        if(!isPasswordValid){
            throw{ status: 401, message: "Invalid credentials"};
        } 

        const payload = {
            id: user.id,
            email: user.email,
            role: user.role
        }

        const accessToken = generateAccessToken(payload);
        const refreshToken = generateRefershToken(payload);

        return{
            user:{
                id: user.id,
                name: user.fullName,
                email: user.email,
                role: user.role,
            },
            accessToken,
            refreshToken,
        };

    }catch(error: any){
        if(error.status){
            throw error; //rethrow known errir
        }
        throw { status: 500, message: 'Login Failed'}
    }
  }
}
