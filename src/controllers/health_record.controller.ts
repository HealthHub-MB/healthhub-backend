import { Response, NextFunction } from "express";
import { Inject, Service } from "typedi";
import { HealthRecordService } from "../services/HealthRecordService";
import { RequestWithUser } from "../middleware/auth.middleware";

@Service()
export class HealthRecordController {
  constructor(@Inject() private healthRecordService: HealthRecordService) {}

  async uploadHealthRecord(
    req: RequestWithUser,
    res: Response,
    next: NextFunction
  ): Promise<Response | void> {
    const { file } = req;
    if (!file) {
      return res.status(400).json({ message: "File is required" });
    }

    if (req.user.role !== "patient") {
      return res
        .status(403)
        .json({ message: "Only patients can upload health records" });
    }

    
    
    try {
      const fileUrl = `${req.protocol}://${req.get('host')}/uploads/health_records/${file.filename}`;
      const record = await this.healthRecordService.createHealthRecord(
        req.user.id,
        file.filename,
        fileUrl,
        file.mimetype
      );

      return res.status(201).json({
        message: "Health record uploaded successfully",
        data: {
          ...record,
          filePath: fileUrl
        },
      });
    } catch (err: any) {
      next(err);
    }
  }

  async getAllHealthRecords(
    req: RequestWithUser,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    try {
      const userId = (req as any).user?.id;

      if (!userId) {
        return next({
          status: 401,
          message: "User not found",
        });
      }

      const allRecords = await this.healthRecordService.fetchHealthRecords(
        userId
      );

      res.status(200).json({
        message: "Health Records Fetch Successfully",
        data: allRecords,
      });
    } catch (error) {
      next(error);
    }
  }
}
