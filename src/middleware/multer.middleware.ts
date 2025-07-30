import multer from 'multer';
import path from 'path';
import fs from 'fs';


const uploadPath = path.join(__dirname,"../uploads/health_records");
if(!fs.existsSync(uploadPath)){
    fs.mkdirSync(uploadPath, {recursive: true});
}

const storage = multer.diskStorage({
    destination: function (_req, _file, cb){
        cb(null, uploadPath);
    },
    filename: function(_req, file, cb){
        const timestamp = Date.now();
        const ext = path.extname(file.originalname);
        const baseName = path.basename(file.originalname, ext);
        cb(null, `${baseName}-${timestamp}${ext}`);
    }
});


const fileFilter = function (_req: any, file: Express.Multer.File, cb: multer.FileFilterCallback){
    const allowedTypes = ['application/pdf','image/jpg','image/jpeg','image/png'];

    if(allowedTypes.includes(file.mimetype)){
        cb(null, true)
    }else{
        cb( null, false)
    }
};

export const upload = multer({
    storage,
    fileFilter,
})