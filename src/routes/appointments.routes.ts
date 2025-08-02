import { Router } from "express";
import Container from "typedi";
import { AppointmentController } from "../controllers/appointment.controller";
import authMiddleware from "../middleware/auth.middleware";

const router = Router();
const controller = Container.get(AppointmentController);

router.post(
    "/appointments",
    authMiddleware,
    (req, res, next)=>controller.createAppointment(req, res, next)
);

router.patch(
    '/appointments/:id',
    authMiddleware,
    (req, res, next)=>controller.updateAppointmentStatus(req,res,next)
);

router.get(
    '/appointments/upcoming',
    authMiddleware,
    (req,res,next)=>controller.getUpcomingAppointments(req,res,next)
);

router.get(
    '/appointments/past',
    authMiddleware,
    (req,res,next)=>controller.getPastAppointments(req,res,next)
);
export default router;