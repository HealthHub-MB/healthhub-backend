import { Inject, Service } from "typedi";
import { AppointmentService } from "../services/AppointmentService";
import { Request, Response, NextFunction } from "express";
import { CreateAppointmentDto } from "../common/dto/create_appointment.dto";

@Service()
export class AppointmentController {
  constructor(@Inject() private appointmentService: AppointmentService) {}

  async createAppointment(req: Request, res: Response, next: NextFunction) {
    try {
      const patientId = (req as any).user?.id;

      const appointmentData: CreateAppointmentDto = req.body;

      const appointment = await this.appointmentService.createAppointment(patientId, appointmentData);

      res.status(201).json({
        message: "Appointment requested",
        appointment
      });
    } catch (error) {
      next(error);
    }
  }
}
