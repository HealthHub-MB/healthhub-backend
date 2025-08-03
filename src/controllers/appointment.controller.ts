import { Inject, Service } from "typedi";
import { AppointmentService } from "../services/AppointmentService";
import { Request, Response, NextFunction } from "express";
import { CreateAppointmentDto } from "../common/dto/create_appointment.dto";
import { UpdateAppointmentStatusDto } from "../common/dto/appointment_status.dto";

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

  async updateAppointmentStatus (req: Request, res: Response, next: NextFunction){
    try{
        const doctorId = (req as any).user?.id;
        const appointmentId = parseInt(req.params.id);
        const dto: UpdateAppointmentStatusDto = req.body;

        const result = await this.appointmentService.updateAppointmentStatus(
            doctorId,
            appointmentId,
            dto
        );

        res.status(200).json({
            message: `Appointment ${dto.status}`,
            data: result
        });

    }catch(error){
        next(error);
    }

  }

  async getUpcomingAppointments (req: Request, res: Response, next: NextFunction){
    try{
        const patientId = (req as any).user?.id;
        const data = await this.appointmentService.getUpcomingAppointments(patientId);

        console.log(data)
        res.status(200).json({
            success: true,
            data
        });
    }catch(error){
        next(error);
    }
  }

  async getPastAppointments (req: Request, res: Response, next: NextFunction){
        try{
        const patientId = (req as any).user?.id;
        const data = await this.appointmentService.getPastAppointments(patientId);

        res.status(200).json({
            success: true,
            data
        });
    }catch(error){
        next(error);
    }
  }

  async getDoctorAppointments (req: Request, res: Response, next: NextFunction){
    try{
        const doctorID = (req as any).user?.id;

        const data = await this.appointmentService.getDoctorAppointments(doctorID);
        res.status(200).json(data);

    }catch(error){
        next(error)
    }
  }
}
