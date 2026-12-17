"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.friendRequestModel = void 0;
const mongoose_1 = require("mongoose");
const friendRequest_enum_1 = require("../../common/enums/friendRequest.enum");
const friendRerquestSchema = new mongoose_1.Schema({
    senderId: {
        type: mongoose_1.Types.ObjectId,
        ref: "user",
        required: true
    },
    receiverId: {
        type: mongoose_1.Types.ObjectId,
        ref: "user",
        required: true
    },
    status: {
        type: Number,
        enum: friendRequest_enum_1.FriendRequestEnum,
        default: friendRequest_enum_1.FriendRequestEnum.Pending
    },
    isDeleted: {
        type: Boolean,
        default: false
    }
}, {
    timestamps: true
});
exports.friendRequestModel = (0, mongoose_1.model)("friendRequest", friendRerquestSchema);
