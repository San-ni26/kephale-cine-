import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as AWS from 'aws-sdk';

@Injectable()
export class S3Service {
  private s3: AWS.S3;
  private buckets: {
    videos: string;
    images: string;
    documents: string;
  };

  constructor(private configService: ConfigService) {
    this.s3 = new AWS.S3({
      endpoint: this.configService.get('S3_ENDPOINT'),
      accessKeyId: this.configService.get('S3_ACCESS_KEY'),
      secretAccessKey: this.configService.get('S3_SECRET_KEY'),
      s3ForcePathStyle: true,
      signatureVersion: 'v4',
      region: this.configService.get('S3_REGION', 'us-east-1'),
    });

    this.buckets = {
      videos: this.configService.get('S3_BUCKET_VIDEOS', 'kephale-videos'),
      images: this.configService.get('S3_BUCKET_IMAGES', 'kephale-images'),
      documents: this.configService.get('S3_BUCKET_DOCUMENTS', 'kephale-documents'),
    };
  }

  async uploadFile(
    file: Express.Multer.File,
    key: string,
    bucket: 'videos' | 'images' | 'documents',
  ): Promise<AWS.S3.ManagedUpload.SendData> {
    const params: AWS.S3.PutObjectRequest = {
      Bucket: this.buckets[bucket],
      Key: key,
      Body: file.buffer,
      ContentType: file.mimetype,
      ACL: 'public-read',
    };

    return this.s3.upload(params).promise();
  }

  async deleteFile(key: string, bucket: 'videos' | 'images' | 'documents'): Promise<void> {
    const params: AWS.S3.DeleteObjectRequest = {
      Bucket: this.buckets[bucket],
      Key: key,
    };

    await this.s3.deleteObject(params).promise();
  }

  async getSignedUrl(key: string, bucket: 'videos' | 'images' | 'documents', expiresIn = 3600): Promise<string> {
    const params = {
      Bucket: this.buckets[bucket],
      Key: key,
      Expires: expiresIn,
    };

    return this.s3.getSignedUrlPromise('getObject', params);
  }

  async createMultipartUpload(
    key: string,
    bucket: 'videos' | 'images' | 'documents',
    contentType: string,
  ): Promise<AWS.S3.CreateMultipartUploadOutput> {
    const params: AWS.S3.CreateMultipartUploadRequest = {
      Bucket: this.buckets[bucket],
      Key: key,
      ContentType: contentType,
      ACL: 'public-read',
    };

    return this.s3.createMultipartUpload(params).promise();
  }

  async getPresignedUploadUrl(
    uploadId: string,
    key: string,
    bucket: 'videos' | 'images' | 'documents',
    partNumber: number,
  ): Promise<string> {
    const params = {
      Bucket: this.buckets[bucket],
      Key: key,
      UploadId: uploadId,
      PartNumber: partNumber,
      Expires: 3600,
    };

    return this.s3.getSignedUrlPromise('uploadPart', params);
  }

  async completeMultipartUpload(
    uploadId: string,
    key: string,
    bucket: 'videos' | 'images' | 'documents',
    parts: AWS.S3.CompletedPart[],
  ): Promise<AWS.S3.CompleteMultipartUploadOutput> {
    const params: AWS.S3.CompleteMultipartUploadRequest = {
      Bucket: this.buckets[bucket],
      Key: key,
      UploadId: uploadId,
      MultipartUpload: {
        Parts: parts,
      },
    };

    return this.s3.completeMultipartUpload(params).promise();
  }

  async abortMultipartUpload(
    uploadId: string,
    key: string,
    bucket: 'videos' | 'images' | 'documents',
  ): Promise<void> {
    const params: AWS.S3.AbortMultipartUploadRequest = {
      Bucket: this.buckets[bucket],
      Key: key,
      UploadId: uploadId,
    };

    await this.s3.abortMultipartUpload(params).promise();
  }

  getFileUrl(key: string, bucket: 'videos' | 'images' | 'documents'): string {
    return `${this.configService.get('S3_ENDPOINT')}/${this.buckets[bucket]}/${key}`;
  }
}
