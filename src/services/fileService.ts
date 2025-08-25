import AWS from 'aws-sdk';
import { Request, Response, NextFunction } from 'express';
import multer from 'multer';

const s3 = new AWS.S3();
const upload = multer({ storage: multer.memoryStorage() });

export class FileService {
  uploadFile = upload.single('file');

  async uploadToS3(req: Request, res: Response, next: NextFunction) {
    try {
      const file = req.file;
      if (!file) {
        return res.status(400).json({ message: 'No file uploaded' });
      }

      const params = {
        Bucket: process.env.AWS_BUCKET_NAME,
        Key: file.originalname,
        Body: file.buffer,
        ContentType: file.mimetype
      };

      const result = await s3.upload(params).promise();
      res.json({ message: 'File uploaded successfully', url: result.Location });
    } catch (error) {
      next(error);
    }
  }
}