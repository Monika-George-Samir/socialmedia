"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.s3Service = exports.S3Service = void 0;
const client_s3_1 = require("@aws-sdk/client-s3");
const env_service_1 = require("../../config/env.service");
const exception_error_1 = require("../exception/exception.error");
const multer_enums_1 = require("../enums/multer.enums");
const fs_1 = require("fs");
const lib_storage_1 = require("@aws-sdk/lib-storage");
class S3Service {
    client;
    constructor() {
        this.client = new client_s3_1.S3Client({
            region: env_service_1.env.region,
            credentials: {
                accessKeyId: env_service_1.env.s3AccessKey,
                secretAccessKey: env_service_1.env.s3SecretKey
            }
        });
    }
    async uploadAsset({ storageKey = multer_enums_1.MulterEnum.DiskStorage, Bucket = env_service_1.env.s3BucketName, path = "general", ACL = client_s3_1.ObjectCannedACL.private, file, ContentType }) {
        const key = `socialMedia-${Date.now()}-${file.originalname}`;
        if (!key) {
            throw new exception_error_1.BadRequestException("Failed to generate unique key for uplaoded file");
        }
        const command = new client_s3_1.PutObjectCommand({
            Bucket,
            Key: key,
            ACL,
            Body: storageKey == multer_enums_1.MulterEnum.MemoryStorage ? file.buffer : (0, fs_1.createReadStream)(file.path),
            ContentType: file.mimetype || ContentType
        });
        await this.client.send(command);
        return key;
    }
    async uploadBigAsset({ storageKey = multer_enums_1.MulterEnum.DiskStorage, Bucket = env_service_1.env.s3BucketName, path = "general", ACL = client_s3_1.ObjectCannedACL.private, file, ContentType, partSize = 5 }) {
        const key = `socialMedia/${path}/${Math.round(Math.random() * 100000)}/${file.originalname}`;
        const uploadFile = new lib_storage_1.Upload({
            client: this.client,
            params: {
                Bucket,
                ACL,
                Body: storageKey == multer_enums_1.MulterEnum.MemoryStorage ? file.buffer : (0, fs_1.createReadStream)(file.path),
                ContentType,
                Key: key
            },
            partSize: partSize * 1024 * 1024
        });
        uploadFile.on("httpUploadProgress", (progress) => {
            let percent = (progress.loaded / progress.total) * 100;
            console.log(`${percent}%`);
        });
        await uploadFile.done();
        return key;
    }
    async getAsset({ Bucket = env_service_1.env.s3BucketName, Key }) {
        let image = new client_s3_1.GetObjectCommand({
            Bucket,
            Key
        });
        return await this.client.send(image);
    }
}
exports.S3Service = S3Service;
exports.s3Service = new S3Service();
