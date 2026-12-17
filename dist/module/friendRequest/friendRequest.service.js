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
        await notification_service_1.notifyService.notify({
            title: "Friendd request",
            body: `${existedUser.name} sent you a friend request`,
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
}
exports.FriendRequestService = FriendRequestService;
const friendRequest = new FriendRequestService();
exports.default = friendRequest;
