import express, { Application } from "express";
import userRoutes from "./routes/user.routes";
import doctorRoutes from "./routes/doctor.routes";
import patientRoutes from './routes/patient.routes';
import doctorAvailabilityRoutes from './routes/doctor_availability.routes';
import appointmentRoutes from './routes/appointments.routes';
import { errorHandler } from "./middleware/errorHandler";
import cors from "cors";
import path from "path";
export class App {
  public app: Application;
  public cors;
  constructor() {
    this.app = express();
    this.initializeMiddlewares();
    this.initializeRoutes();
    this.initializeErrorHanding();
    this.cors = cors();
  }
  private initializeMiddlewares(): void {
    this.app.use(express.json()); //to parse json req
    this.app.use(cors());
    this.app.use('/uploads', express.static(path.join(__dirname,'uploads')));
  }
  private initializeRoutes(): void {
    this.app.use("/api/users", userRoutes);
    this.app.use("/api/doctors", doctorRoutes);
    this.app.use("/api/patients",patientRoutes);
    this.app.use("/doctor",doctorAvailabilityRoutes);
    this.app.use("/api",appointmentRoutes);
  }
  private initializeErrorHanding(): void {
    this.app.use(errorHandler);
  }
  public getApp(): Application {
    return this.app;
  }
  public listen(port: number): void {
    this.app.listen(port, () => {
      console.log(`Server is running on port: ${port}`);
    });
  }
}
