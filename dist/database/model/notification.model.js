"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.notificationModel = void 0;
const mongoose_1 = require("mongoose");
const notification_enum_1 = require("../../common/enums/notification.enum");
const notificationSchema = new mongoose_1.Schema({
    recipientId: {
        type: mongoose_1.Types.ObjectId,
        ref: "user",
        required: true
    },
    senderId: {
        type: mongoose_1.Types.ObjectId,
        ref: "user",
    },
    type: {
        type: String,
        enum: notification_enum_1.NotificationTypeEnum,
        required: true
    },
    title: {
        type: String,
        required: true
    },
    body: {
        type: String,
        required: true
    },
    isRead: {
        type: Boolean,
        default: false
    },
    imageUrl: {
        type: String
    }
}, {
    timestamps: true
});
exports.notificationModel = (0, mongoose_1.model)("notification", notificationSchema);
