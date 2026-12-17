"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const auth_midlleware_1 = require("../../common/middleware/auth.midlleware");
const notification_service_1 = require("./notification.service");
const success_response_1 = require("../../common/exception/success.response");
const router = (0, express_1.Router)();
router.get("/get-all-notifications", auth_midlleware_1.auth, async (req, res) => {
    let data = await notification_service_1.notifyService.getUserNotifications(req.userId);
    (0, success_response_1.successResponse)({ res, data });
});
router.get("/get-notification-by-id/:notificationId", auth_midlleware_1.auth, async (req, res) => {
    let data = await notification_service_1.notifyService.getNotification(req.userId, req.params.notificationId);
    (0, success_response_1.successResponse)({ res, data });
});
router.patch("/read-notification/:notificationId", auth_midlleware_1.auth, async (req, res) => {
    let data = await notification_service_1.notifyService.readNotification(req.userId, req.params.notificationId);
    (0, success_response_1.successResponse)({ res, data });
});
router.patch("/read-all-notifications", auth_midlleware_1.auth, async (req, res) => {
    let data = await notification_service_1.notifyService.readAllNotifications(req.userId);
    (0, success_response_1.successResponse)({ res, data });
});
router.delete("/delete-notification-by-id/:notificationId", auth_midlleware_1.auth, async (req, res) => {
    let data = await notification_service_1.notifyService.deleteNotification(req.userId, req.params.notificationId);
    (0, success_response_1.successResponse)({ res, message: "Notification deleted", data });
});
exports.default = router;
