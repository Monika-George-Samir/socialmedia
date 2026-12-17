"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FriendRequestService = void 0;
const mongoose_1 = require("mongoose");
const friendRequest_model_1 = require("../../database/model/friendRequest.model");
const database_reposatory_1 = require("./../../database/reposatory/database.reposatory");
const user_model_1 = require("../../database/model/user.model");
const exception_error_1 = require("../../common/exception/exception.error");
const friendRequest_enum_1 = require("../../common/enums/friendRequest.enum");
const notification_service_1 = require("../notification/notification.service");
const notification_enum_1 = require("../../common/enums/notification.enum");
class FriendRequestService {
    friendRequestReposatory;
    userModel;
    constructor() {
        this.friendRequestReposatory = new database_reposatory_1.DatabaseReposatory(friendRequest_model_1.friendRequestModel);
        this.userModel = user_model_1.userModel;
    }
    async sendRequest(senderId, receiverId) {
        let existedUser = await this.userModel.findById(receiverId);
        if (!existedUser) {
            throw new exception_error_1.NotFoundException("User not found");
        }
        if (senderId.toString() == receiverId) {
            throw new exception_error_1.BadRequestException("you cannot send friend request to yourself");
        }
        let existedRequest = await this.friendRequestReposatory.findOne({ filter: {
                senderId,
                receiverId,
                status: friendRequest_enum_1.FriendRequestEnum.Pending
            } });
        if (existedRequest) {
            throw new exception_error_1.BadRequestException("The friend request already exists");
        }
        let addedFriendRequest = await this.friendRequestReposatory.create({ senderId, receiverId: new mongoose_1.Types.ObjectId(receiverId) });
        if (!addedFriendRequest) {
            throw new exception_error_1.BadRequestException("Something went wrong while sending friend request");
        }
        let senderData = await this.userModel.findById(senderId);
        await notification_service_1.notifyService.notify({
            title: "Friendd request",
            body: `${senderData?.name} sent you a friend request`,
            type: notification_enum_1.NotificationTypeEnum.FriendRequest,
            recipientId: new mongoose_1.Types.ObjectId(receiverId)
        });
        return addedFriendRequest;
    }
    async getRequests(userId) {
        let requestsData = await this.friendRequestReposatory.findAll({ filter: { receiverId: userId } });
        if (!requestsData.length) {
            throw new exception_error_1.NotFoundException("No friend requests found");
        }
        return requestsData;
    }
    async acceptRequest(requestId, receiverId) {
        const requestData = await this.friendRequestReposatory.findOne({ filter: { _id: requestId, receiverId: receiverId, isDeleted: false } });
        if (!requestData || requestData.status == friendRequest_enum_1.FriendRequestEnum.Accepted) {
            throw new exception_error_1.BadRequestException("Requet not valid");
        }
        else {
            let senderData = await this.userModel.findById(requestData.senderId);
            let receiverData = await this.userModel.findById(receiverId);
            if (!senderData) {
                throw new exception_error_1.NotFoundException("User not found");
            }
            requestData.status = friendRequest_enum_1.FriendRequestEnum.Accepted;
            requestData.isDeleted = true;
            requestData.save();
            senderData.friends?.push(receiverId);
            receiverData?.friends?.push(requestData.senderId);
            senderData.save();
            receiverData?.save();
        }
    }
    async cancelRequest(requestId, receiverId) {
        let requestData = await this.friendRequestReposatory.findOne({ filter: { _id: requestId, receiverId: receiverId, isDeleted: false } });
        if (!requestData || requestData.status == friendRequest_enum_1.FriendRequestEnum.Accepted) {
            throw new exception_error_1.BadRequestException("Request not valid");
        }
        else {
            requestData.status = friendRequest_enum_1.FriendRequestEnum.Rejected;
            requestData.isDeleted = true;
            requestData.save();
        }
    }
}
exports.FriendRequestService = FriendRequestService;
const friendRequest = new FriendRequestService();
exports.default = friendRequest;
