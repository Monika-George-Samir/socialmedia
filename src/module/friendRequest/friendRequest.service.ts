
import { Model, Types } from 'mongoose';
import { IFriendRequest } from '../../common/interface/friendRequest.interface';
import { friendRequestModel } from '../../database/model/friendRequest.model';
import { DatabaseReposatory } from './../../database/reposatory/database.reposatory';
import { IUser } from '../../common/interface/user.interface';
import { userModel } from '../../database/model/user.model';
import { BadRequestException, NotFoundException } from '../../common/exception/exception.error';
import { FriendRequestEnum } from '../../common/enums/friendRequest.enum';
import { notifyService } from '../notification/notification.service';
import { NotificationTypeEnum } from '../../common/enums/notification.enum';


export class FriendRequestService {
    private friendRequestReposatory : DatabaseReposatory<IFriendRequest>
    private userModel: Model<IUser>
    constructor(){
        this.friendRequestReposatory = new DatabaseReposatory<IFriendRequest>(friendRequestModel)
        this.userModel = userModel
    }


    async sendRequest(senderId: Types.ObjectId, receiverId: string){
        let existedUser = await this.userModel.findById(receiverId)
        if (!existedUser) {
            throw new NotFoundException("User not found")
        }
        if (senderId.toString() == receiverId) {
            throw new BadRequestException("you cannot send friend request to yourself")
        }
        let existedRequest = await this.friendRequestReposatory.findOne({filter: {
            senderId,
            receiverId,
            status: FriendRequestEnum.Pending
        }})
        if (existedRequest) {
            throw new BadRequestException("The friend request already exists")
        }
        let addedFriendRequest = await this.friendRequestReposatory.create({senderId, receiverId: new Types.ObjectId(receiverId)})
        if (!addedFriendRequest) {
            throw new BadRequestException("Something went wrong while sending friend request")
        }
        await notifyService.notify({
            title: "Friendd request",
            body: `${existedUser.name} sent you a friend request`,
            type: NotificationTypeEnum.FriendRequest,
            recipientId: new Types.ObjectId(receiverId)
        })
        return addedFriendRequest
    }

    async getRequests(userId: Types.ObjectId){
        let requestsData = await this.friendRequestReposatory.findAll({filter: {receiverId: userId}})
        if (!requestsData.length) {
            throw new NotFoundException("No friend requests found")
        }
        return requestsData
    }
}


const friendRequest = new FriendRequestService()
export default friendRequest