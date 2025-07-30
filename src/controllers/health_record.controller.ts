import { Response, NextFunction } from "express";
import { Inject, Service } from "typedi";
import { HealthRecordService } from "../services/HealthRecordService";
import { CreateHealthRecordDto } from "../common/dto/health_records.dto";
import { RequestWithUser } from "../middleware/auth.middleware";
import { plainToInstance } from "class-transformer";

@Service()
export class HealthRecordController {
  constructor(@Inject() private healthRecordService: HealthRecordService) {}

  async uploadHealthRecord(
    req: RequestWithUser,
    res: Response,
    next: NextFunction
  ): Promise<Response | void>  {
    const { file } = req;
    const dto = plainToInstance(CreateHealthRecordDto, req.body);

    if (!file) {
      return res.status(400).json({ message: "File is required" });
    }

    if (req.user.role !== "patient") {
      return res
        .status(403)
        .json({ message: "Only patients can upload health records" });
    }

        try {
      const record = await this.healthRecordService.createHealthRecord(
        req.user.id,
        dto,
        file.path,
        file.mimetype
      );

      return res.status(201).json({
        message: "Health record uploaded successfully",
        data: record,
      });
    } catch (err: any) {
        next(err);
    }
  }
}
