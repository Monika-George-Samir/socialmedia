"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const auth_midlleware_1 = require("../../common/middleware/auth.midlleware");
const comment_service_1 = __importDefault(require("./comment.service"));
const success_response_1 = require("../../common/exception/success.response");
const router = (0, express_1.Router)();
router.post("/add-comment/:postId", auth_midlleware_1.auth, async (req, res) => {
    let data = await comment_service_1.default.addComment(req.userId, req.params.postId, req.body);
    (0, success_response_1.successResponse)({ res, message: "Comment added successfully", data });
});
router.get("/get-post-comments/:postId", auth_midlleware_1.auth, async (req, res) => {
    let data = await comment_service_1.default.getPostComments(req.params.postId);
    (0, success_response_1.successResponse)({ res, message: "Comments on this post", data });
});
router.get("/get-comment-by-id/:commentId", auth_midlleware_1.auth, async (req, res) => {
    let data = await comment_service_1.default.getCommentById(req.params.commentId);
    (0, success_response_1.successResponse)({ res, message: "Comment found", data });
});
router.patch("/update-comment/:commentId", auth_midlleware_1.auth, async (req, res) => {
    let data = await comment_service_1.default.updateComment(req.userId, req.params.commentId, req.body);
    (0, success_response_1.successResponse)({ res, message: "Comment updated", data });
});
router.delete("/delete-comment/:commentId", auth_midlleware_1.auth, async (req, res) => {
    let data = await comment_service_1.default.deleteComment(req.userId, req.params.commentId);
    (0, success_response_1.successResponse)({ res, message: "Comment deleted successfully", data });
});
exports.default = router;
