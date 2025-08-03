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

  // async createPatientProfile(
  //   userId: number,
  //   profileData: CompletePatientProfileDto
  // ) {
  //   try {
  //     //   const user = await this.userRepository.findOne({
  //     //     where: { id: userId },
  //     //     relations: ["user"],
  //     //   });

  //     const user = await this.userRepository.findOneBy({ id: userId });

  //     if (!user) {
  //       throw { status: 404, message: "User not found" };
  //     }

  //     //newcode added
  //     if (!profileData?.patientId) {
  //       const existingPatient = await this.patientRepository.findOne({
  //         where: { userId: { id: userId } }, // 'userId' is a User object
  //       });

  //       if (existingPatient) {
  //         throw { status: 400, message: "Patient profile already exists" };
  //       }

  //       const patient = this.patientRepository.create({
  //         userId: user,
  //         age: profileData.age,
  //         gender: profileData.gender,
  //         contactNumber: profileData.contactNumber,
  //       });

  //       return this.patientRepository.save(patient);
  //     } else {
  //       // if (!profileData?.patientId) {
  //       //   throw { status: 400, message: "Patient profile not exists" };
  //       // }

  //       const medicalHistory = this.medicalHistoryRepository.create({
  //         patientId: profileData?.patientId,
  //         condition: profileData.conditions || "",
  //         allergies: profileData.allergies || "",
  //         medications: profileData.medications || [],
  //       });

  //       return this.medicalHistoryRepository.save(medicalHistory);
  //     }
  //   } catch (error: any) {
  //     if (error.status) throw error;
  //     throw { status: 500, message: "Failed to create patient profile" };
  //   }
  // }

  async createPatientProfile(
    userId: number,
    profileData: CompletePatientProfileDto
  ) {
    try {
      //1. check user
      const user = await this.userRepository.findOneBy({ id: userId });
      if (!user) {
        throw { status: 404, message: "User not found" };
      }

      let patientId: number;

      //2. if patient doesn't exists create it,

      const existingPatient = await this.patientRepository.findOne({
        where: { userId: { id: userId } },
      });

      if (existingPatient) {
        patientId = existingPatient.id;
      } else {
        const patient = this.patientRepository.create({
          userId: user,
          age: profileData.age,
          gender: profileData.gender,
          contactNumber: profileData.contactNumber,
        });
        const savedPatient = await this.patientRepository.save(patient);
        patientId = savedPatient.id;
      }

      //3. If medical history is provided, save it

      if (
        profileData.conditions ||
        profileData.allergies ||
        (profileData.medications && profileData.medications.length > 0)
      ) {
        const medicalHistory = this.medicalHistoryRepository.create({
          patientId,
          condition: profileData.conditions || "",
          allergies: profileData.allergies || "",
          medications: profileData.medications || [],
        });

        const savedHistory = await this.medicalHistoryRepository.save(
          medicalHistory
        );

        return {
          message: "Patient profile and medical history saved",
          patientId,
          history: savedHistory,
        };
      }
      return { message: "Patient profile saved", patientId };
    } catch (error: any) {
      if (error.status) throw error;
      throw { status: 500, message: "Failed to create patient profile" };
    }
  }

  async getPatientProfile(userId: number) {
    try {
      const patient = await this.patientRepository.findOne({
        where: { userId: { id: userId } },
        relations: ["healthRecords", "medicalHistories", "userId"],
      });

      if (!patient) {
        throw { status: 404, message: "Patient not found" };
      }

      const medicalHistory = await this.medicalHistoryRepository.findOne({
        where: {patientId: patient.id}
      });

      return {
        id: patient.id,
        fullName: patient.userId.fullName,
        email: patient.userId.email,
        age: patient.age,
        gender: patient.gender,
        contactNumber: patient.contactNumber,
        medicalHistory: medicalHistory || null,
      };
    } catch (error: any) {
      if (error.status) throw error;
      throw { status: 500, message: "Failed to fetch patient profile" };
    }
  }

  async updatePatientProfile(
    userId: number,
    profileData: UpdatePatientProfileDto
  ) {
    try {
      const patient = await this.patientRepository.findOne({
        where: { userId: { id: userId } },
        relations: ["userId", "medicalHistories"],
      });

      if (!patient) {
        throw { status: 404, message: "Patient not found" };
      }

      //update patient with everything from "dto"
      Object.assign(patient, profileData);
      //simplified version of manual copy from one to another

      //can also use spread operator but that will create new object and since we are using typeorm use this instead

      // patient.age = profileData.age;
      // patient.gender = profileData.gender;
      // patient.contactNumber = profileData.contactNumber;

      const updatedPatient = await this.patientRepository.save(patient);

      const existingHistory = await this.medicalHistoryRepository.findOne({
        where: { patientId: patient.id },
      });

      if (
        profileData.conditions ||
        profileData.allergies ||
        (profileData.medications && profileData.medications.length > 0)
      ) {
        if (existingHistory) {
          existingHistory.condition = profileData.conditions || "";
          existingHistory.allergies = profileData.allergies || "";
          existingHistory.medications = profileData.medications || [];

          const updatedHistory = await this.medicalHistoryRepository.save(
            existingHistory
          );

          return {
            message: "PAtient profile and medical history updated",
            patientId: updatedPatient.id,
            history: updatedHistory,
          };
        } else {
          const newHistory = this.medicalHistoryRepository.create({
            patientId: updatedPatient.id,
            condition: profileData.conditions || "",
            allergies: profileData.allergies || "",
            medications: profileData.medications || [],
          });

          const savedHistory = await this.medicalHistoryRepository.save(
            newHistory
          );

          return {
            message: "Patient profile updated with new medical history",
            patientId: updatedPatient.id,
            history: savedHistory,
          };
        }
      }
      return {
        message: "Patient profile updated",
        patientId: updatedPatient.id,
      };
    } catch (error: any) {
      if (error.status) throw error;
      throw { status: 500, message: "Failed to update patient profile" };
    }
  }
}
