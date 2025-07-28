export interface IDoctor {
    id?: number;
    uuid?: string;
    userId: number;
    specialization: string;
    gender: string;
    officeAddress: string;
    phoneNumber: string;
    bio: string
}