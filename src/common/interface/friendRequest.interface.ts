import { Types } from "mongoose";
import { FriendRequestEnum } from "../enums/friendRequest.enum";



export interface IFriendRequest {
    _id?: Types.ObjectId,
    senderId: Types.ObjectId,
    receiverId: Types.ObjectId,
    status?: FriendRequestEnum,
    isDeleted?: Boolean
}