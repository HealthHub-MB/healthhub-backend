export enum weekDay{
    MONDAY="monday",
    TUESDAY="tuesday",
    WEDNESDAY="wednesday",
    THURSDAY="thursday",
    FRIDAY="friday",
    SATURDAY="saturday",
    SUNDAY="sunday"
}

export interface IDoctorAvailability {
  id?: number;
  uuid?: string;
  doctorId: number;
  day: weekDay;
  startTime: string;
  endTime: string;  
}