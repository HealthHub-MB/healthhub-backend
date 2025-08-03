import { Router } from "express";
import Container from "typedi";
import { DoctorController } from "../controllers/doctor.controller";
import authMiddleware from "../middleware/auth.middleware";
import { authorizeRole } from "../middleware/role.middleware";

const router = Router();
const doctorController = Container.get(DoctorController);

//POST /api/doctors/profile
router.post(
    '/profile',
    authMiddleware,
    (req,res,next)=> doctorController.createProfile(req,res,next)
);

//GET /api/doctors/profile 
router.get(
    '/profile',
    authMiddleware,
    authorizeRole('doctor'),
    (req,res,next)=> doctorController.getProfile(req,res,next)
);

//PUT /api/doctors/profile
router.put(
    '/profile',
    authMiddleware,
    (req,res,next)=> doctorController.updateProfile(req,res,next)
);

//for patients


//GET /api/doctors || /api/doctors?name=<doctor_fullname>&specialization=<doctor_spec> || /api/doctors?page=1&limit=1
router.get(
    '/',
    authMiddleware,
    authorizeRole('patient'),
    (req,res,next)=> doctorController.getAllDoctorsForPatient(req,res,next)
);

//GET /api/doctors/:id/profile
router.get(
    '/:id/profile',
    authMiddleware,
    authorizeRole('patient'),
    (req,res,next)=>doctorController.getProfileById(req,res,next)
);

//GET /api/doctors/patients/:id/profile
router.get(
    '/patients/:id/profile',
    authMiddleware,
    authorizeRole('doctor'),
    (req,res,next)=>doctorController.getPatientProfileById(req,res,next)
);

export default router;
