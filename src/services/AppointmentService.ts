import {
  DeepPartial,
  Equal,
  LessThan,
  MoreThanOrEqual,
  Repository,
} from "typeorm";
import { Appointments } from "../models/Appointments";
import { DoctorSlot } from "../models/DoctorSlots";
import { Patient } from "../models/Patient";
import { AppDataSource } from "../config/database";
import { CreateAppointmentDto } from "../common/dto/create_appointment.dto";
import { status, type } from "../interfaces/appointments.interface";
import { Service } from "typedi";
import { sendEmail } from "../common/util/sendEmail.util";
import {
  AppointmentStatus,
  UpdateAppointmentStatusDto,
} from "../common/dto/appointment_status.dto";
import { Doctor } from "../models/Doctor";
// import { sendEmail } from "../common/util/sendEmail.util";

@Service()
export class AppointmentService {
  private appointmentRepository: Repository<Appointments>;
  private slotRepository: Repository<DoctorSlot>;
  private patientRepository: Repository<Patient>;
  private doctorRepository: Repository<Doctor>;

  constructor() {
    this.appointmentRepository = AppDataSource.getRepository(Appointments);
    this.slotRepository = AppDataSource.getRepository(DoctorSlot);
    this.patientRepository = AppDataSource.getRepository(Patient);
    this.doctorRepository = AppDataSource.getRepository(Doctor);
  }

  async createAppointment(
    patientId: number,
    appointmentDto: CreateAppointmentDto
  ) {
    const { appointmentDate, slotId } = appointmentDto;

    const slot = await this.slotRepository.findOne({
      where: { id: slotId },
      relations: ["doctorId", "doctorId.userId"],
    });

    if (!slot) throw { message: "Invalid slot selected" };

    const patient = await this.patientRepository.findOne({
      where: { userId: { id: patientId } },
      relations: ["userId"],
    });

    console.log("patient:", patientId);

    if (!patient) throw { message: "Invalid patient" };

    const existingAppointment = await this.appointmentRepository.findOne({
      where: {
        appointmentDate,
        slotId: { id: slotId },
      },
    });

    if (existingAppointment) {
      throw { message: "Slot already booked on selected date" };
    }

    const appointment = this.appointmentRepository.create({
      appointmentDate,
      slotId: slot,
      patientId: patient,
      doctorId: slot.doctorId,
      status: status.PENDING,
      type: type.CONSULTATION,
    } as DeepPartial<Appointments>);

    //used this type casting to fix the issue over "appintmentDate"
    //bcz ts thinks that we are calling array version of the method create
    //and to treat it as a single object

    const savedAppo = await this.appointmentRepository.save(appointment);

    // slot.isBooked=true;
    // await this.slotRepository.save(slot);

    await sendEmail({
      to: slot.doctorId.userId.email,
      subject: "New Appointment Request",
      html: `
               <h1>Hi Dr. ${slot.doctorId.userId.fullName},</h1>
               <h3>You have a new appointment from <strong>${patient.userId.fullName}</strong>
                   on <strong>${appointmentDate}.</strong>
               </h3>
            
               <p>
                  <a href="http://frontend.com/doctor/appointments/${savedAppo.id}">
                     Go to Dashboard
                  </a>
               </p>
            `,
    });

    return savedAppo;
  }

  async updateAppointmentStatus(
    doctorId: number,
    appointmentId: number,
    statusDto: UpdateAppointmentStatusDto
  ) {
    const appointment = await this.appointmentRepository.findOne({
      where: { id: appointmentId },
      relations: [
        "doctorId",
        "doctorId.userId",
        "patientId",
        "patientId.userId",
        "slotId",
      ],
    });

    // console.log("doctorID",doctorId);
    // console.log("appointmentId",appointmentId);
    // console.log("appointment id of the doctor",appointment?.doctorId.id);
    // console.log("appoint belongs to doctor:",appointment?.doctorId.userId.id);
    if (!appointment) throw { message: "Appointment not found" };

    if (appointment?.doctorId?.userId?.id !== doctorId) {
      console.log("doctor not authorized");
      throw { message: "Unauthorized to update this appointment" };
    }

    appointment.status = statusDto.status.toLowerCase() as status;

    const updatedAppointment = await this.appointmentRepository.save(
      appointment
    );

    const patientEmail = appointment.patientId.userId.email;
    const doctorNAme = appointment.doctorId.userId.fullName;
    const patientNAme = appointment.patientId.userId.fullName;

    // console.log(statusDto.status);
    // console.log(AppointmentStatus.ACCEPTED);
    const emailHtml =
      statusDto.status === AppointmentStatus.ACCEPTED
        ? `
      <p>Hi ${patientNAme},</p>
      <p>Your appointment with Dr. ${doctorNAme} on <strong>${appointment.appointmentDate}</strong> at <strong>${appointment.slotId.startTime} - ${appointment.slotId.endTime}</strong> has been <strong>accepted</strong>.</p>
      <p><a href="http://yourfrontend.com/patient/my-appointments">View Appointment</a></p>
    `
        : `
      <p>Hi ${patientNAme},</p>
      <p>Your appointment with Dr. ${doctorNAme} on <strong>${appointment.appointmentDate}</strong> has been <strong>declined</strong>.</p>
      <p>You may try booking another slot.</p>
      <p><a href="http://yourfrontend.com/patient/my-appointments">View Appointment</a></p>
    `;

    await sendEmail({
      to: patientEmail,
      subject: `Your appointment has been ${statusDto.status}`,
      html: emailHtml,
    });

    return updatedAppointment;
  }

  async getUpcomingAppointments(patientId: number) {
    const today = new Date().toISOString().split("T")[0];
    //to just take the date in rquired format i.e. YYYY-MM-DD

    console.log(today);
    console.log(patientId);

    const patient = await this.patientRepository.findOne({
      where: { userId: { id: patientId } },
    });
    if (!patient) {
      throw new Error("Patient profile not found");
    }

    return this.appointmentRepository.find({
      where: {
        patientId: { id: patient.id },
        appointmentDate: MoreThanOrEqual(today),
      },
      relations: ["doctorId", "slotId", "patientId"],
      order: { appointmentDate: "ASC" },
    });
  }

  async getPastAppointments(patientId: number) {
    const today = new Date().toISOString().split("T")[0];

    const patient = await this.patientRepository.findOne({
      where: { userId: { id: patientId } },
    });
    if (!patient) {
      throw new Error("Patient profile not found");
    }
    return this.appointmentRepository.find({
      where: {
        patientId: { id: patient.id },
        appointmentDate: LessThan(today),
      },
      relations: ["doctorId", "slotId", "patientId"],
      order: { appointmentDate: "DESC" },
    });
  }

  async getDoctorAppointments(doctorID: number) {
    const today = new Date().toISOString().split("T")[0];

    const doctor = await this.doctorRepository.findOne({
      where: { userId: {id: doctorID} },
    });
    if (!doctor) {
      throw new Error("Doctor profile not found");
    }

    const upcomingAppointments = await this.appointmentRepository.find({
      where: {
        doctorId: { id: doctor.id },
        status: Equal(status.ACCEPTED),
        appointmentDate: MoreThanOrEqual(today),
      },
      relations: ["patientId","patientId.userId"],
      order: {
        appointmentDate: "ASC",
      },
    });

    const requestedAppointments = await this.appointmentRepository.find({
      where: {
        doctorId: { id: doctor.id },
        status: Equal(status.PENDING),
      },
      relations: ["patientId","patientId.userId"],
      order: {
        appointmentDate: "ASC",
      },
    });

    return {
      upcomingAppointments,
      requestedAppointments,
    };
  }
}
