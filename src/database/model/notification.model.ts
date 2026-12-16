import { model, Schema, Types } from "mongoose";
import { INotifaction } from "../../common/interface/notification.interface";


const notificationSchema = new Schema<INotifaction>({
    recipientId: {
        type: Types.ObjectId,
        ref: "user",
        required: true
    },
    senderId: {
        type: Types.ObjectId,
        ref: "user",
        required: true
    },
    type: {
        type: String,
        required: true
    },
    isRead:{
        type: Boolean,
        default: false
    }
},{
    timestamps: true
})


export const notificationModel = model<INotifaction>("notification", notificationSchema)