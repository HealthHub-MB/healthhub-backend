import { Router } from "express";
import Container from "typedi";
import { DoctorController } from "../controllers/doctor.controller";
import authMiddleware from "../middleware/auth.middleware";

const router = Router();
const doctorController = Container.get(DoctorController);

router.post(
    '/profile',
    authMiddleware,
    (req,res,next)=> doctorController.createProfile(req,res,next)
);

router.get(
    '/profile',
    authMiddleware,
    (req,res,next)=> doctorController.getProfile(req,res,next)
);

export default router;
