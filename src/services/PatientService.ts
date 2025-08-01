import { Service } from "typedi";
import { Patient } from "../models/Patient";
import { Repository } from "typeorm";
import { User } from "../models/User";
import { AppDataSource } from "../config/database";
import { CompletePatientProfileDto } from "../common/dto/patient.dto";
import { MedicalHistory } from "../models/MedicalHistory";
import { UpdatePatientProfileDto } from "../common/dto/update_patient_profile.dto";

@Service()
export class PatientService {
  private patientRepository: Repository<Patient>;
  private userRepository: Repository<User>;
  private medicalHistoryRepository: Repository<MedicalHistory>;

  constructor() {
    this.medicalHistoryRepository = AppDataSource.getRepository(MedicalHistory);
    this.patientRepository = AppDataSource.getRepository(Patient);
    this.userRepository = AppDataSource.getRepository(User);
  }

  async createPatientProfile(
    userId: number,
    profileData: CompletePatientProfileDto
  ): Promise<Patient> {
    try {
      //   const user = await this.userRepository.findOne({
      //     where: { id: userId },
      //     relations: ["user"],
      //   });

      const user = await this.userRepository.findOneBy({ id: userId });

      if (!user) {
        throw { status: 404, message: "User not found" };
      }

      //newcode added

      const existingPatient = await this.patientRepository.findOne({
        where: { userId: { id: userId } }, // 'userId' is a User object
      });

      if (existingPatient) {
        throw { status: 400, message: "Patient profile already exists" };
      }

      const patient = this.patientRepository.create({
        userId: user,
        age: profileData.age,
        gender: profileData.gender,
        contactNumber: profileData.contactNumber,
      });

      const savedPatient = await this.patientRepository.save(patient);

      const medicalHistory = this.medicalHistoryRepository.create({
        patientId: savedPatient,
        condition: profileData.conditions || "",
        allergies: profileData.allergies || "",
        medications: profileData.medications || [],
      });

      await this.medicalHistoryRepository.save(medicalHistory);
      // await this.patientRepository.save(medicalHistory);

      return savedPatient;
    } catch (error: any) {
      if (error.status) throw error;
      throw { status: 500, message: "Failed to create patient profile" };
    }
  }

  async getPatientProfile(userId: number): Promise<Patient> {
    try {
      const patient = await this.patientRepository.findOne({
        where: { userId: { id: userId } },
        relations: ["healthRecords", "medicalHistories", "userId"],
      });

      if (!patient) {
        throw { status: 404, message: "Patient not found" };
      }

      return patient;
    } catch (error: any) {
      if (error.status) throw error;
      throw { status: 500, message: "Failed to fetch patient profile" };
    }
  }

  async updatePatientProfile(
    userId: number,
    dto: UpdatePatientProfileDto
  ): Promise<Patient> {
    const patient = await this.patientRepository.findOne({
      where: { userId: { id: userId } },
      relations: ["userId"],
    });

    if (!patient) {
      throw { status: 404, message: "Patient not found" };
    }

    //update patient with everything from "dto"
    Object.assign(patient, dto); //simplified version of manual copy from one to another

    //can also use spread operator but that will create new object and since we are using typeorm use this instead

    return await this.patientRepository.save(patient);
  }
}
