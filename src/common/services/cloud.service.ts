
import {GetObjectCommand, ObjectCannedACL, PutObjectCommand, S3Client} from "@aws-sdk/client-s3"
import { env } from "../../config/env.service"
import { BadRequestException } from "../exception/exception.error"
import { MulterEnum } from "../enums/multer.enums"
import {createReadStream} from "fs"
import { Upload } from "@aws-sdk/lib-storage"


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

    async uploadBigAsset({
        storageKey = MulterEnum.DiskStorage,
        Bucket = env.s3BucketName,
        path = "general",
        ACL = ObjectCannedACL.private,
        file,
        ContentType,
        partSize = 5
    }:{
        storageKey?: MulterEnum,
        Bucket?: string,
        path?: string,
        ACL?: ObjectCannedACL
        file: Express.Multer.File,
        ContentType?: string,
        partSize?: number
    }){
        const key = `socialMedia/${path}/${Math.round(Math.random()*100000)}/${file.originalname}`

        const uploadFile = new Upload({
            client: this.client,
            params: {
                Bucket,
                ACL,
                Body: storageKey == MulterEnum.MemoryStorage ? file.buffer : createReadStream(file.path),
                ContentType,
                Key: key
            },
            partSize: partSize * 1024 * 1024
        })

        uploadFile.on("httpUploadProgress", (progress)=>{
            let percent = ((progress.loaded as number) / (progress.total as number)) * 100
            console.log(`${percent}%`);
            
        })

        await uploadFile.done()
        return key
    }

    async getAsset({
        Bucket = env.s3BucketName,
        Key
    }:{
        Bucket?: string
        Key: string
    }){
        let image = new GetObjectCommand({
            Bucket,
            Key
        })

        return await this.client.send(image)
    }
}


export const s3Service = new S3Service()