import { Types } from "mongoose";



export interface INotifaction {
    _id?: Types.ObjectId | undefined,
    recipientId: Types.ObjectId,
    senderId: Types.ObjectId,
    type: string,
    isRead: Boolean,
}