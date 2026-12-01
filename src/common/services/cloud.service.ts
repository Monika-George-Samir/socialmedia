
import {ObjectCannedACL, PutObjectCommand, S3Client} from "@aws-sdk/client-s3"
import { env } from "../../config/env.service"
import { BadRequestException } from "../exception/exception.error"
import { MulterEnum } from "../enums/multer.enums"
import {createReadStream} from "fs"


export class S3Service {
    private client: S3Client
    constructor(){
        this.client = new S3Client({
            region: env.region,
            credentials: {
                accessKeyId: env.s3AccessKey,
                secretAccessKey: env.s3SecretKey
            }
        })
    }


    async uploadAsset({
        storageKey = MulterEnum.DiskStorage,
        Bucket = env.s3BucketName,
        path = "general",
        ACL = ObjectCannedACL.private,
        file,
        ContentType
    }:{
        storageKey?: MulterEnum
        Bucket?: string,
        path?: string,
        ACL?: ObjectCannedACL,
        file: Express.Multer.File,
        ContentType?: string
    }){
        const key = `socialMedia-${Date.now()}-${file.originalname}`
        if (!key) {
            throw new BadRequestException("Failed to generate unique key for uplaoded file")
        }

        const command = new PutObjectCommand({
            Bucket,
            Key: key,
            ACL,
            Body: storageKey == MulterEnum.MemoryStorage ? file.buffer : createReadStream(file.path),
            ContentType: file.mimetype || ContentType
        })

        await this.client.send(command)
        return key 
    }
}


export const s3Service = new S3Service()