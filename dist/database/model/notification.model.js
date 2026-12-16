"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.notificationModel = void 0;
const mongoose_1 = require("mongoose");
const notificationSchema = new mongoose_1.Schema({
    recipientId: {
        type: mongoose_1.Types.ObjectId,
        ref: "user",
        required: true
    },
    senderId: {
        type: mongoose_1.Types.ObjectId,
        ref: "user",
        required: true
    },
    type: {
        type: String,
        required: true
    },
    isRead: {
        type: Boolean,
        default: false
    }
}, {
    timestamps: true
});
exports.notificationModel = (0, mongoose_1.model)("notification", notificationSchema);
