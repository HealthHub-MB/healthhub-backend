import express, { Application } from "express";

export class App{
    public app: Application;

    constructor(){
        this.app = express();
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