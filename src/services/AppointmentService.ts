import { DeepPartial, Repository } from "typeorm";
import { Appointments } from "../models/Appointments";
import { DoctorSlot } from "../models/DoctorSlots";
import { Patient } from "../models/Patient";
import { AppDataSource } from "../config/database";
import { CreateAppointmentDto } from "../common/dto/create_appointment.dto";
import { status, type } from "../interfaces/appointments.interface";
import { Service } from "typedi";

@Service()
export class AppointmentService{
    private appointmentRepository: Repository<Appointments>;
    private slotRepository: Repository<DoctorSlot>;
    private patientRepository: Repository<Patient>;

    constructor(){
        this.appointmentRepository = AppDataSource.getRepository(Appointments);
        this.slotRepository = AppDataSource.getRepository(DoctorSlot);
        this.patientRepository = AppDataSource.getRepository(Patient);
    } 

    async createAppointment(patientId:number, appointmentDto: CreateAppointmentDto){
        const {appointmentDate, slotId} = appointmentDto;

        const slot = await this.slotRepository.findOne({
            where: {id: slotId},
            relations: ["doctorId"]
        });

        if(!slot) throw {message: "Invalid slot selected"};

        const patient = await this.patientRepository.findOne({
            where: {userId: {id: patientId}},
            relations: ["userId"]
        });

        if(!patient) throw {message: "Invalid patient"};

        const existingAppointment = await this.appointmentRepository.findOne({
            where:{
                appointmentDate,
                slotId: {id: slotId},
            },
        });

        if(existingAppointment){
            throw {message: "Slot already booked on selected date"};
        }

        const appointment = this.appointmentRepository.create({
            appointmentDate,
            slotId: slot,
            patientId: patient,
            doctorId: slot.doctorId,
            status: status.PENDING,
            type: type.CONSULTATION
        }as DeepPartial<Appointments>)

        //used this type casting to fix the issue over "appintmentDate" 
        //bcz ts thinks that we are calling array version of the method create
        //and to treat it as a single object

        return await this.appointmentRepository.save(appointment);
    }

}
