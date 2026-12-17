"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.notifyService = void 0;
const notification_service_1 = require("../../common/services/notification.service");
const database_reposatory_1 = require("../../database/reposatory/database.reposatory");
const notification_model_1 = require("./../../database/model/notification.model");
const exception_error_1 = require("../../common/exception/exception.error");
class NotifyService {
    notificationReposatory;
    constructor() {
        this.notificationReposatory = new database_reposatory_1.DatabaseReposatory(notification_model_1.notificationModel);
    }
    async notify(notification) {
        const addedNotification = await this.notificationReposatory.create(notification);
        const tokens = await notification_service_1.notificationService.getFCMs(notification.recipientId.toString());
        console.log(tokens);
        if (tokens.length) {
            await notification_service_1.notificationService.sendNotifications({
                tokens,
                notification: { title: notification.title, body: notification.body },
            });
        }
        return addedNotification;
    }
    async getUserNotifications(userId) {
        const notificationsData = await this.notificationReposatory.findAll({
            filter: { recipientId: userId },
        });
        if (!notificationsData) {
            throw new exception_error_1.NotFoundException("No notifications found");
        }
        return notificationsData;
    }
    async getNotification(userId, notificationId) {
        const notification = await this.notificationReposatory.findOne({
            filter: { _id: notificationId, recipientId: userId },
        });
        if (!notification) {
            throw new exception_error_1.NotFoundException("Notification not found");
        }
        return notification;
    }
    async readNotification(userId, notificationId) {
        const existedNotification = await this.notificationReposatory.findOne({
            filter: { _id: notificationId, recipientId: userId },
        });
        if (!existedNotification) {
            throw new exception_error_1.NotFoundException("Notification not found");
        }
        const notificationRead = await this.notificationReposatory.updateOne({
            filter: { _id: notificationId, recipientId: userId },
            updateData: { isRead: true },
        });
        if (!notificationRead) {
            throw new exception_error_1.BadRequestException("Somthing went wrong");
        }
        return notificationRead;
    }
    async readAllNotifications(userId) {
        const notificationsRead = await this.notificationReposatory.updateMany({ filter: { recipientId: userId, isRead: false }, updateData: { isRead: true } });
        if (!notificationsRead) {
            throw new exception_error_1.BadRequestException("Somthing went wrong");
        }
        return { notificationsCount: notificationsRead.modifiedCount };
    }
    async deleteNotification(userId, notificationId) {
        let existedNotification = await this.notificationReposatory.findOne({
            filter: { _id: notificationId, recipientId: userId },
        });
        if (!existedNotification) {
            throw new exception_error_1.NotFoundException("Notification not found");
        }
        else {
            let deletedNotification = await this.notificationReposatory.deleteOne({ filter: { _id: notificationId, recipientId: userId } });
            if (!deletedNotification) {
                throw new exception_error_1.BadRequestException("something went wrong");
            }
        }
    }
}
exports.notifyService = new NotifyService();
