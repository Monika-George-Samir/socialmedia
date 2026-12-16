import { App, cert, initializeApp } from "firebase-admin";
import { getMessaging } from "firebase-admin/messaging";
import { env } from "../../config/env.service";
import { redisService } from "./redis.service";


export class NotificationService {
    private client: App
    constructor(){
        this.client = initializeApp({
            credential: cert(JSON.parse(env.firbaseAdminSDK as unknown as string))
        })
    }

    key(userId:string){
        return `FCM::${userId}`
    }

    async hasFCMs(userId:string){
        return await redisService.sCard(this.key(userId))
    }

    async addFCM(userId:string, fcmToken:string){
        await redisService.sAdd(this.key(userId), fcmToken)
    }

    async removeFCM(userId: string, fcmToken:string){
        await redisService.sRem(this.key(userId), fcmToken)
    }

    async getFCMs(userId:string){
        return await redisService.sMembers(this.key(userId))
    }

    async removeFCMUser(userId:string){
        await redisService.del(this.key(userId))
    }

    async sendNotification({token, notification}:{
        token: string,
        notification: {
            title: string,
            body: string,
            imageUrl?: string
        }
    }){
        return await getMessaging(this.client).send({
            token, 
            notification
        })
    }


    async sendNotifications({tokens, notification}:{
        tokens: string[],
        notification: {
            title: string,
            body: string,
            imageUrl?: string
        }
    }){
        return await Promise.allSettled(
            tokens.map((token)=> this.sendNotification({token, notification}))
        )
    }
}

export const notificationService = new NotificationService()