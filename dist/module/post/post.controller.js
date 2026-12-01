"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const post_service_1 = __importDefault(require("./post.service"));
const success_response_1 = require("../../common/exception/success.response");
const auth_midlleware_1 = require("../../common/middleware/auth.midlleware");
const router = (0, express_1.Router)();
router.post("/add-post", auth_midlleware_1.auth, async (req, res) => {
    let data = await post_service_1.default.addPost(req.body, req.userId);
    (0, success_response_1.successResponse)({ res, message: "Post added successfully", data });
});
router.get("/get-loggedIn-user-posts", auth_midlleware_1.auth, async (req, res) => {
    let data = await post_service_1.default.getLoggedInUserPosts(req.userId);
    (0, success_response_1.successResponse)({ res, message: "LoggedIn user posts", data });
});
router.get("/get-post-by-id/:id", auth_midlleware_1.auth, async (req, res) => {
    let data = await post_service_1.default.getPostById(req.params.id);
    (0, success_response_1.successResponse)({ res, message: "Post found", data });
});
router.patch("/update-post/:postId", auth_midlleware_1.auth, async (req, res) => {
    let data = await post_service_1.default.updatePost(req.userId, req.params.postId, req.body);
    (0, success_response_1.successResponse)({ res, message: "Post updated successfully", data });
});
router.delete("/delete-post/:postId", auth_midlleware_1.auth, async (req, res) => {
    let data = await post_service_1.default.deletePost(req.userId, req.params.postId);
    (0, success_response_1.successResponse)({ res, message: "Post deleted", data });
});
exports.default = router;
