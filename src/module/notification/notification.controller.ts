import { Router } from "express";
import type{ Response } from "express";
import { auth } from "../../common/middleware/auth.midlleware";
import { IReq } from "../../common/interface/request.interface";
import { notifyService } from "./notification.service";
import { successResponse } from "../../common/exception/success.response";
import { Types } from "mongoose";
import { NotificationTypeEnum } from "../../common/enums/notification.enum";


const router = Router()

    
    
router.get("/get-all-notifications", auth, async(req:IReq, res: Response)=>{
    let data = await notifyService.getUserNotifications(req.userId as Types.ObjectId)
    successResponse({res, data})
})

router.get("/get-notification-by-id/:notificationId", auth, async(req:IReq, res:Response)=>{
    let data = await notifyService.getNotification(req.userId as Types.ObjectId, req.params.notificationId as string)
    successResponse({res, data})
})


router.patch("/read-notification/:notificationId", auth, async(req:IReq, res:Response)=>{
    let data = await notifyService.readNotification(req.userId as Types.ObjectId, req.params.notificationId as string)
    successResponse({res, data})
})


router.patch("/read-all-notifications", auth, async(req:IReq, res:Response)=>{
    let data = await notifyService.readAllNotifications(req.userId as Types.ObjectId)
    successResponse({res, data})
})

router.delete("/delete-notification-by-id/:notificationId", auth, async(req:IReq, res:Response)=>{
    let data = await notifyService.deleteNotification(req.userId as Types.ObjectId, req.params.notificationId as string)
    successResponse({res, message:"Notification deleted", data})
})

export default router