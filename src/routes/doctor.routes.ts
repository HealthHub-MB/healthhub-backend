import { Router } from "express";
import Container from "typedi";
import { DoctorController } from "../controllers/doctor.controller";
import authMiddleware from "../middleware/auth.middleware";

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
    (req,res,next)=> doctorController.getProfile(req,res,next)
);

//GET /api/doctors || /api/doctors?name=<doctor_fullname>&specialization=<doctor_spec> || /api/doctors?page=1&limit=1
router.get(
    '/',
    authMiddleware,
    (req,res,next)=> doctorController.getAllDoctors(req,res,next)
);

//PUT /api/doctors/profile
router.put(
    '/profile',
    authMiddleware,
    (req,res,next)=> doctorController.updateProfile(req,res,next)
);

export default router;
