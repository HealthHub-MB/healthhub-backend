import { Service } from "typedi";
import { DoctorSlot } from "../models/DoctorSlots";
import { DoctorAvailability } from "../models/DoctorAvailability";
import { In, Repository } from "typeorm";
import { AppDataSource } from "../config/database";
import { CreateDoctorAvailabilityDto } from "../common/dto/doctor_availabiloty.dto";
import { generateTimeSlots } from "../common/util/generateTimeslots.util";
import { Doctor } from "../models/Doctor";
import { addDays,format } from "date-fns";

@Service()
export class DoctorAvailabilityService {
  private doctorAvailabilityRepository: Repository<DoctorAvailability>;
  private slotRepository: Repository<DoctorSlot>;
  private doctorRepository: Repository<Doctor>;

  constructor() {
    this.doctorAvailabilityRepository =
      AppDataSource.getRepository(DoctorAvailability);
    this.slotRepository = AppDataSource.getRepository(DoctorSlot);
    this.doctorRepository = AppDataSource.getRepository(Doctor);
  }

  // async createAvailabilityAndSlots(
  //   doctorId: number,
  //   dto: CreateDoctorAvailabilityDto
  // ) {
  //   const { weekDays, startTime, endTime } = dto;

  //   const doctor = await this.doctorRepository.findOne({
  //     where: {userId: { id: doctorId }},
  //   });
  //   if (!doctor) {
  //     throw { status: 404, message: "Doctor not found" };
  //   }

  //   const allSavedSlots: DoctorSlot[] = [];

  //   for (const day of weekDays) {
  //     //save doctorAvailability
  //     const availability = this.doctorAvailabilityRepository.create({
  //       doctorId: doctor,
  //       weekDay: day,
  //       startTime,
  //       endTime,
  //     });

  //     const savedAvailability = await this.doctorAvailabilityRepository.save(
  //       availability
  //     );

  //     //generate time slots via that utility func
  //     const allSlots = generateTimeSlots(startTime, endTime);

  //     //create slot for each day
  //     const slots = allSlots.map(([from, to]) =>
  //       this.slotRepository.create({
  //         doctorId: doctor,
  //         availabilityId: savedAvailability,
  //         weekDay: day,
  //         startTime: from,
  //         endTime: to,
  //       })
  //     );

  //     allSavedSlots.push(...slots);
  //   }

  //   //save all slots
  //   await this.slotRepository.save(allSavedSlots);
  //   return {
  //     availabilities: weekDays.length,
  //     slotsCreated: allSavedSlots.length,
  //   };
  // }


  async createAvailabilityAndSlots(
  doctorId: number,
  dto: CreateDoctorAvailabilityDto
) {
  const { weekDays, startTime, endTime } = dto;

  const doctor = await this.doctorRepository.findOne({
    where: { userId: { id: doctorId } },
  });

  if (!doctor) {
    throw { status: 404, message: "Doctor not found" };
  }

  // Delete previous availabilities and slots
  const existingAvailabilities = await this.doctorAvailabilityRepository.find({
    where: { doctorId: doctor },
  });

  const availabilityIds = existingAvailabilities.map((a) => a.id);
  if (availabilityIds.length) {
    // Delete slots related to those availabilities
    await this.slotRepository.delete({ availabilityId: In(availabilityIds) });

    // Delete availabilities
    await this.doctorAvailabilityRepository.delete({ doctorId: doctor });
  }

  const allSavedSlots: DoctorSlot[] = [];

  for (const day of weekDays) {
    // Save doctorAvailability
    const availability = this.doctorAvailabilityRepository.create({
      doctorId: doctor,
      weekDay: day,
      startTime,
      endTime,
    });

    const savedAvailability = await this.doctorAvailabilityRepository.save(availability);

    // Generate time slots
    const allSlots = generateTimeSlots(startTime, endTime);

    // Create slot records
    const slots = allSlots.map(([from, to]) =>
      this.slotRepository.create({
        doctorId: doctor,
        availabilityId: savedAvailability,
        weekDay: day,
        startTime: from,
        endTime: to,
      })
    );

    allSavedSlots.push(...slots);
  }

  // Save all new slots
  await this.slotRepository.save(allSavedSlots);

  return {
    availabilities: weekDays.length,
    slotsCreated: allSavedSlots.length,
  };
}


  async getDocAvailabilityAndSlots(doctorId: number, daysAhead=30){
    const doctor = await this.doctorRepository.findOne({
      where: {userId: {id: doctorId}},
    });

    if(!doctor){
      throw {status: 404, message: "Doctor not found"};
    }

    //get all slots 

    const slots = await this.slotRepository.find({
      where: { doctorId: {id: doctor.id}, isBooked: false},
      relations: ["availabilityId"],
      order: { weekDay: "ASC", startTime: "ASC"},
    });

    //mapping(week day and slots)

    const weekdaySlotsMap : Record<string, DoctorSlot[]> = {};
    for(const slot of slots){
      if(!weekdaySlotsMap[slot.weekDay]){
        weekdaySlotsMap[slot.weekDay] = [];
      }
      weekdaySlotsMap[slot.weekDay].push(slot);
    }

    //loop through next 30days and match weekdays

    const result: Array<{
      date: string;
      weekDay: string;
      slots: DoctorSlot[];
    }> = [];


    for(let i =0; i< daysAhead; i++){
      const dateObj = addDays(new Date(), i); //dateObj becomes the date that is i days from today
      const weekDay = dateObj.toLocaleString("en-US",{weekday: "long"}).toLowerCase();
      //this coverts the date to a day name like "Monday", taking full day name and then converting into lowercase

      const availableSlots = weekdaySlotsMap[weekDay];
      if(availableSlots && availableSlots.length > 0){
        result.push({
          date: format(dateObj, "yyyy-MM-dd"),
          weekDay,
          slots: availableSlots
        });
      }
    }

    return result;
  }
}
