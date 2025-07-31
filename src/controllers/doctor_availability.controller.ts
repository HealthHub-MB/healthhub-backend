import { Inject, Service } from "typedi";
import { DoctorAvailabilityService } from "../services/DoctorAvailabilityService";
import { Request, Response, NextFunction } from "express";
import { CreateDoctorAvailabilityDto } from "../common/dto/doctor_availabiloty.dto";

@Service()
export class DoctorAvailabilityController {
  constructor(@Inject() private doctorAvailabilityService: DoctorAvailabilityService) {}

  async createAvailability(req: Request, res: Response, next: NextFunction) {
    try {
      const doctorId = (req as any).user?.id;

      if (!doctorId) {
        return next({
          status: 401,
          message: "Unauthorized: user ID not found",
        });
      }

      const doctorData: CreateDoctorAvailabilityDto = req.body;

      const result = await this.doctorAvailabilityService.createAvailabilityAndSlots(doctorId, doctorData);

      res.status(201).json({message: "Avaialability and slots saved successfully", data: result});
    } catch (error) {
      next(error);
    }
  }

  async getDocAvailability(req: Request, res: Response, next: NextFunction){
    try{
      const doctorId = (req as any).user?.id;

      const data = await this.doctorAvailabilityService.getDocAvailabilityAndSlots(doctorId);

      res.status(200).json({
        success: true,
        message: "Doctor availability and slots fetched successfully",
        data
      });

    }catch(error){
      next(error)
    }
  }
}
