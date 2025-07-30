import { Service } from "typedi";
import { Repository } from "typeorm";
import { HealthRecord } from "../models/HealthRecords";
import { AppDataSource } from "../config/database";
import { Patient } from "../models/Patient";
import { CreateHealthRecordDto } from "../common/dto/health_records.dto";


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
    dto: CreateHealthRecordDto,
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
        title: dto.title,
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
}
