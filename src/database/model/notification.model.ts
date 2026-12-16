import { model, Schema, Types } from "mongoose";
import { INotifaction } from "../../common/interface/notification.interface";
import { NotificationTypeEnum } from "../../common/enums/notification.enum";


const notificationSchema = new Schema<INotifaction>({
    recipientId: {
        type: Types.ObjectId,
        ref: "user",
        required: true
    },
    senderId: {
        type: Types.ObjectId,
        ref: "user",
    },
    type: {
        type: String,
        enum: NotificationTypeEnum,
        required: true
    },
    title:{
        type: String,
        required: true
    },
    body:{
        type: String,
        required: true
    },
    isRead:{
        type: Boolean,
        default: false
    },
    imageUrl:{
        type: String
    }
},{
    timestamps: true
})


export const notificationModel = model<INotifaction>("notification", notificationSchema)