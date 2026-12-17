"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const auth_midlleware_1 = require("../../common/middleware/auth.midlleware");
const friendRequest_service_1 = __importDefault(require("./friendRequest.service"));
const success_response_1 = require("../../common/exception/success.response");
const router = (0, express_1.Router)();
router.post("/send-friend-request/:receiverId", auth_midlleware_1.auth, async (req, res) => {
    let data = await friendRequest_service_1.default.sendRequest(req.userId, req.params.receiverId);
    (0, success_response_1.successResponse)({ res, message: "Friend request sent", data });
});
router.get("/get-friend-requests", auth_midlleware_1.auth, async (req, res) => {
    let data = await friendRequest_service_1.default.getRequests(req.userId);
    (0, success_response_1.successResponse)({ res, data });
});
router.put("/accept-friend-request/:requestId", auth_midlleware_1.auth, async (req, res) => {
    let data = await friendRequest_service_1.default.acceptRequest(req.params.requestId, req.userId);
    (0, success_response_1.successResponse)({ res, message: "You are now friends", data });
});
router.put("/cancel-friend-request/:requestId", auth_midlleware_1.auth, async (req, res) => {
    let data = await friendRequest_service_1.default.cancelRequest(req.params.requestId, req.userId);
    (0, success_response_1.successResponse)({ res, message: "Friend request cancelled", data });
});
exports.default = router;
