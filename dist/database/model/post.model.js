"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.postModel = void 0;
const mongoose_1 = require("mongoose");
const postSchema = new mongoose_1.Schema({
    content: {
        type: String,
        required: true
    },
    userId: {
        type: mongoose_1.Types.ObjectId,
        required: true,
        ref: "user"
    }
}, {
    timestamps: true
});
exports.postModel = (0, mongoose_1.model)("post", postSchema);
