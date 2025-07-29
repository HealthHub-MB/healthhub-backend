import express, { Application } from "express";
import userRoutes from './routes/user.routes';
import doctorRoutes from './routes/doctor.routes';
import { errorHandler } from "./middleware/errorHandler";

export class App{
    public app: Application;

    constructor(){
        this.app = express();
        this.initializeMiddlewares();
        this.initializeRoutes();
        this.initializeErrorHanding();
    }

    private initializeMiddlewares(): void{
        this.app.use(express.json()); //to parse json req
    }

    private initializeRoutes(): void{
        this.app.use('/api/users',userRoutes);
        this.app.use('/api/doctors',doctorRoutes);
    }

    private initializeErrorHanding(): void{
        this.app.use(errorHandler);
    }

    public getApp(): Application{
        return this.app;
    }

    public listen(port: number): void{
        this.app.listen(port, ()=>{
            console.log(`Server is running on port: ${port}`);
        })
    }
}