import { Service } from "typedi";
import { Repository } from "typeorm";
import { HealthRecord } from "../models/HealthRecords";
import { AppDataSource } from "../config/database";
import { Patient } from "../models/Patient";

@Service()
export class HealthRecordService {
  private patientRepository: Repository<Patient>;
  private healthRecordRepository: Repository<HealthRecord>;

  constructor() {
    this.patientRepository = AppDataSource.getRepository(Patient);
    this.healthRecordRepository = AppDataSource.getRepository(HealthRecord);
  }

  async createHealthRecord(
    patientId: number,
    fileName: string,
    filePath: string,
    fileType: string
  ) {
    try {
      const patient = await this.patientRepository.findOne({
        where: { userId: { id: patientId } },
      });

      if (!patient) {
        throw { status: 404, message: "Patient not found" };
      }

      const record = this.healthRecordRepository.create({
        title: fileName,
        filePath,
        fileType,
        patient,
      });

      return await this.healthRecordRepository.save(record);
    } catch (error: any) {
      if (error.status) throw error;
      throw { status: 500, message: "Failed to add Health Record" };
    }
  }

  async fetchHealthRecords(patientId: number) {
    try {
      const patient = await this.patientRepository.findOne({
        where: { userId: { id: patientId } },
        relations: ['userId'],
      });
      console.log("patientId", patient);
      if (!patient) {
        throw { status: 404, message: "Patient not found" };
      }

      const records = await this.healthRecordRepository.find({
        where: { patient: { id: patient.id } },
        order: { uploadedAt: "DESC" },
      });

      console.log("records", records);

      return records;
    } catch (e) {
      throw { status: 500, message: "Failed to fetch Health Record" };
    }
  }
}
