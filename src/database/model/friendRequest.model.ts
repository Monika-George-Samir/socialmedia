import { model, Schema, Types } from "mongoose";
import { IFriendRequest } from "../../common/interface/friendRequest.interface";
import { FriendRequestEnum } from "../../common/enums/friendRequest.enum";


const friendRerquestSchema = new Schema<IFriendRequest>({
    senderId:{
        type: Types.ObjectId,
        ref: "user",
        required: true
    },
    receiverId:{
        type: Types.ObjectId,
        ref: "user",
        required: true
    },
    status:{
        type: Number,
        enum: FriendRequestEnum,
        default: FriendRequestEnum.Pending
    },
    isDeleted:{
        type: Boolean,
        default: false
    }
},{
    timestamps: true
})


export const friendRequestModel = model<IFriendRequest>("friendRequest", friendRerquestSchema)