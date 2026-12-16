"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.notifyService = void 0;
const notification_service_1 = require("../../common/services/notification.service");
const database_reposatory_1 = require("../../database/reposatory/database.reposatory");
const notification_model_1 = require("./../../database/model/notification.model");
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
}
exports.notifyService = new NotifyService();
