"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.commentModel = void 0;
const mongoose_1 = require("mongoose");
const commentSchema = new mongoose_1.Schema({
    content: {
        type: String,
        required: true
    },
    userId: {
        type: mongoose_1.Types.ObjectId,
        required: true,
        ref: "user"
    },
    postId: {
        type: mongoose_1.Types.ObjectId,
        required: true,
        ref: "post"
    }
}, {
    timestamps: true
});
exports.commentModel = (0, mongoose_1.model)("comment", commentSchema);
