import { Types } from "mongoose";
import { NotificationTypeEnum } from "../enums/notification.enum";



export interface INotifaction {
    _id?: Types.ObjectId | undefined,
    recipientId: Types.ObjectId,
    senderId?: Types.ObjectId | undefined,
    type: NotificationTypeEnum,
    title: string,
    body: string,
    isRead?: boolean | undefined,
    imageUrl?: string
}