import { Router } from "express";
import Container from "typedi";
import authMiddleware from "../middleware/auth.middleware";
import { DoctorAvailabilityController } from "../controllers/doctor_availability.controller";

const router = Router();
const doctorAvailabilityController = Container.get(DoctorAvailabilityController);

router.post(
    '/availability',
    authMiddleware,
    (req,res,next)=>doctorAvailabilityController.createAvailability(req,res,next)
);

router.get(
    '/availability',
    authMiddleware,
    (req,res,next)=>doctorAvailabilityController.getDocAvailability(req,res,next)
)

export default router;