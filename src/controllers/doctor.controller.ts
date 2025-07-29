import { Inject, Service } from "typedi";
import { CreateDoctorDto } from "../common/dto/doctor.dto";
import { Request, Response, NextFunction } from "express";
import { DoctorService } from "../services/DoctorService";

@Service()
export class DoctorController {
  constructor(@Inject() private doctorService: DoctorService) {}

  async createProfile(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const userId = (req as any).user?.id; 

      if (!userId) {
        return next({ status: 401, message: "Unauthorized: user ID not found" });
      }

      const doctorData: CreateDoctorDto = req.body;

      const doctor = await this.doctorService.createDoctorProfile(userId, doctorData);

      res.status(201).json({
        message: "Doctor profile created successfully",
        data: doctor,
      });
    } catch (error) {
      next(error);
    }
  }
}
