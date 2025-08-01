import { Router } from "express";
import Container from "typedi";
import { PatientController } from "../controllers/patient.controller";
import authMiddleware, { RequestWithUser } from "../middleware/auth.middleware";
import { HealthRecordController } from "../controllers/health_record.controller";
import { upload } from "../middleware/multer.middleware";

const router = Router();
const patientController = Container.get(PatientController);
const healthRecordController = Container.get(HealthRecordController);

router.post('/profile', authMiddleware, (req,res,next)=>patientController.completeProfile(req, res, next));

router.post('/uploads', authMiddleware, upload.single('file'),(req, res, next) => healthRecordController.uploadHealthRecord(req as any as RequestWithUser, res, next));

router.get('/uploads', authMiddleware,(req, res, next) => healthRecordController.getAllHealthRecords(req as any as RequestWithUser, res, next));

router.get('/profile', authMiddleware, (req,res,next)=>patientController.getProfile(req,res,next));

router.put('/profile',authMiddleware,(req,res,next)=>patientController.updateProfile(req,res,next));
export default router;