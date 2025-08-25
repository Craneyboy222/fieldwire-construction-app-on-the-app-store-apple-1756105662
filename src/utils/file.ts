import AWS from 'aws-sdk';

const s3 = new AWS.S3({
  accessKeyId: process.env.AWS_ACCESS_KEY_ID,
  secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY
});

export const uploadFile = (file: Buffer, bucket: string, key: string) => {
  const params = {
    Bucket: bucket,
    Key: key,
    Body: file
  };

  return s3.upload(params).promise();
};