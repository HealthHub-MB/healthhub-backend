import { Router } from "express";
import Container from "typedi";
import { PatientController } from "../controllers/patient.controller";
import authMiddleware from "../middleware/auth.middleware";

const router = Router();
const patientController = Container.get(PatientController);

router.post('/:userId/profile', authMiddleware, (req,res,next)=>patientController.completeProfile(req, res, next));

export default router;