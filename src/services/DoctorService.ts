import { Service } from "typedi";
import { Repository } from "typeorm";
import { Doctor } from "../models/Doctor";
import { AppDataSource } from "../config/database";
import { CreateDoctorDto } from "../common/dto/doctor.dto";
import { User } from "../models/User";
import { DoctorFilterOptions } from "../interfaces/doctor_filter_options.interface";
import { UpdateDoctorProfileDto } from "../common/dto/update_doctor_profile.dto";

@Service()
export class DoctorService {
  private doctorRepository: Repository<Doctor>;
  private userRepository: Repository<User>;

  constructor() {
    this.doctorRepository = AppDataSource.getRepository(Doctor);
    this.userRepository = AppDataSource.getRepository(User);
  }

  async createDoctorProfile(
    userId: number,
    data: CreateDoctorDto
  ): Promise<Doctor> {
    try {
      const existing = await this.doctorRepository.findOne({
        where: {
          userId: { id: userId },
        },
      });

      if (existing) {
        throw { status: 400, message: "Doctor profile already exists" };
      }

      const user = await this.userRepository.findOneBy({ id: userId });

      if (!user) {
        throw { status: 404, message: "User not found" };
      }

      const newDoctor = this.doctorRepository.create({
        userId: user,
        specialization: data.specialization,
        gender: data.gender,
        officeAddress: data.officeAddress,
        phoneNumber: data.phoneNumber,
        bio: data.bio || "",
      });

      return await this.doctorRepository.save(newDoctor);
    } catch (error: any) {
      if (error.status) throw error;
      throw { status: 500, message: "Failed to create doctor profile" };
    }
  }
//fetch doctor by logedin userId (doctor uses it)
  async getDoctorProfile(userId: number): Promise<Doctor | null> {
    try {
      const doctor = await this.doctorRepository.findOne({
        where: { userId: { id: userId } },
        relations: ["availabilities", "slots", "appointments", "userId"],
      });

      if (!doctor) {
        throw { status: 404, message: "Doctor not found" };
      }

      return doctor;
    } catch (error: any) {
      if (error.status) throw error;
      throw { status: 500, message: "Failed to get doctor profile" };
    }
  }

  //fetch full doctor profle by id (patient)
  async getDoctorProfileById(doctorId: number): Promise<Doctor | null> {
    try {
      const doctor = await this.doctorRepository.findOne({
        where: { id: doctorId },
        relations: ["availabilities", "slots", "appointments", "userId"],
      });

      if (!doctor) {
        throw { status: 404, message: "Doctor not found" };
      }

      return doctor;
    } catch (error: any) {
      if (error.status) throw error;
      throw { status: 500, message: "Failed to get doctor profile" };
    }
  }

  //filtering and pagination (patient)
  async getAllDoctors(options: DoctorFilterOptions = {}) {
    // return await this.doctorRepository.find({
    //   relations:{
    //     userId: true,
    //   },
    //   select: {
    //     id: true,
    //     uuid: true,
    //     specialization: true,
    //     gender: true,
    //     officeAddress: true,
    //     phoneNumber: true,
    //     bio: true,
    //     userId:{
    //       id: true,
    //       fullName: true,
    //       email: true
    //     }
    //   }
    // })

    // let's apply pagination and searching

    const { name, specialization, page = 1, limit = 20 } = options;

    const query = this.doctorRepository
      .createQueryBuilder("doctor")
      .leftJoinAndSelect("doctor.userId", "user")
      .leftJoinAndSelect("doctor.appointments", "appointments")
      .leftJoinAndSelect("doctor.slots", "slots");

    if (name) {
      query.andWhere("LOWER(user.fullName) LIKE LOWER(:name)", {
        name: `%${name}%`,
      });
    }

    if (specialization) {
      query.andWhere(
        "LOWER(doctor.specialization) LIKE LOWER(:specialization)",
        {
          specialization: `%${specialization}%`,
        }
      );
    }

    query.skip((page - 1) * limit).take(limit);

    const [doctors, total] = await query.getManyAndCount();

    return {
      data: doctors,
      total,
      page,
      limit,
    };
  }

  async updateDoctorProfile(
    userId: number,
    dto: UpdateDoctorProfileDto
  ): Promise<Doctor> {
    const doctor = await this.doctorRepository.findOne({
      where: { userId: { id: userId } },
      relations: ["userId"],
    });

    if (!doctor) {
      throw { status: 404, message: "Docotor not found" };
    }

    Object.assign(doctor, dto);

    return await this.doctorRepository.save(doctor);
  }
}
