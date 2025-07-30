import { Inject, Service } from "typedi";
import { PatientService } from "../services/PatientService";
import { Request, Response, NextFunction } from 'express';
import { CompletePatientProfileDto } from "../common/dto/patient.dto";

@Service()
export class PatientController{
    constructor(@Inject() private patientService: PatientService){}

    async completeProfile(req: Request, res: Response, next: NextFunction): Promise<void>{
        try{
            const userId = (req as any).user?.id;
            // const userId = (req as any).params.userId;
            const profileData: CompletePatientProfileDto = req.body;

            const createdProfile = await this.patientService.createPatientProfile(userId, profileData);

            res.status(201).json({
                message: 'Patient profile created successfully',
                data: createdProfile
            });

        }catch(error){
            next(error);
        }
    }
}