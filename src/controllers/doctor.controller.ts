import { Inject, Service } from "typedi";
import { CreateDoctorDto } from "../common/dto/doctor.dto";
import { Request, Response, NextFunction } from "express";
import { DoctorService } from "../services/DoctorService";
import { UpdateDoctorProfileDto } from "../common/dto/update_doctor_profile.dto";
import { PatientService } from "../services/PatientService";

@Service()
export class DoctorController {
  constructor(@Inject() private doctorService: DoctorService, @Inject() private patientService: PatientService) {}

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
//fetch own profile using jwt (doctor uses it)
  async getProfile(req: Request, res: Response, next: NextFunction): Promise<void> {
    try{
      const userId = (req as any).user?.id;

      if(!userId){
        return next({
          status: 401, message: 'User not found'
        })
      }

      const doctor = await this.doctorService.getDoctorProfile(userId);

      if(!doctor){
        res.status(404).json({message: "Doctor profile not found"});
      }

      res.status(200).json({
        message: 'Doctor profile fetched successfully',
        data: doctor
      })
    }catch(error){
      next(error);
    }
  }

  //fetch doctor profile by doctorId(params) (patient uses it)
    async getProfileById(req: Request, res: Response, next: NextFunction): Promise<void> {
    try{
      // const doctorId = (req as any).user?.id;
      const doctorId = parseInt(req.params.id);

      if(!doctorId){
        return next({
          status: 400, message: 'Invalid doctor ID'
        })
      }

      const doctor = await this.doctorService.getDoctorProfileById(doctorId);

      if(!doctor){
        res.status(404).json({message: "Doctor profile not found"});
      }

      res.status(200).json({
        message: 'Doctor profile fetched successfully',
        data: doctor
      })
    }catch(error){
      next(error);
    }
  }

  //fetch paginated list of doctors (patient uses it)
  async getAllDoctorsForPatient(req: Request, res: Response, next: NextFunction): Promise<Response | void>{
    try{
      // const doctors = await this.doctorService.getAllDoctors();
      const {name, specialization, page, limit} = req.query;

      const doctors = await this.doctorService.getAllDoctors({
        name: name as string,
        specialization: specialization as string,
        page: page ? parseInt(page as string) : undefined,
        limit: limit ? parseInt(limit as string) : undefined
      })

      return res.status(200).json({doctors});
    }catch(error){
      next(error);
    }
  }

  async updateProfile(req: Request, res: Response, next: NextFunction): Promise<void>{
    try{
      const dto: UpdateDoctorProfileDto = req.body;

      const userId = (req as any).user?.id;

      const updatedProfile = await this.doctorService.updateDoctorProfile(
        userId,
        dto
      );

      res.status(200).json({
        message: "Doctor updated successfully",
        data: updatedProfile,
      });

    }catch(error){
      next(error);
    }
  }

  //doctor can get patient profile id
  async getPatientProfileById(req: Request, res: Response, next: NextFunction){
    try{
      const patientId = parseInt(req.params.id);

      if(!patientId){
        return next({
          status: 400,
          message: "Invalid patient ID"
        })
      }

      const patient = await this.patientService.getPatientProfile(patientId);

      if(!patient){
        return res.status(404).json({
          message: "Patient not found"
        });
      }

      return res.status(200).json({
        message: "Patient profile fetched successfully!",
        data: patient
      });
    }catch(error){
      next(error)
    }
  }
}
