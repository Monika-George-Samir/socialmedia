"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.notificationService = exports.NotificationService = void 0;
const firebase_admin_1 = require("firebase-admin");
const messaging_1 = require("firebase-admin/messaging");
const env_service_1 = require("../../config/env.service");
const redis_service_1 = require("./redis.service");
class NotificationService {
    client;
    constructor() {
        this.client = (0, firebase_admin_1.initializeApp)({
            credential: (0, firebase_admin_1.cert)(JSON.parse(env_service_1.env.firbaseAdminSDK))
        });
    }
    key(userId) {
        return `FCM::${userId}`;
    }
    async hasFCMs(userId) {
        return await redis_service_1.redisService.sCard(this.key(userId));
    }
    async addFCM(userId, fcmToken) {
        await redis_service_1.redisService.sAdd(this.key(userId), fcmToken);
    }
    async removeFCM(userId, fcmToken) {
        await redis_service_1.redisService.sRem(this.key(userId), fcmToken);
    }
    async getFCMs(userId) {
        return await redis_service_1.redisService.sMembers(this.key(userId));
    }
    async removeFCMUser(userId) {
        await redis_service_1.redisService.del(this.key(userId));
    }
    async sendNotification({ token, notification }) {
        return await (0, messaging_1.getMessaging)(this.client).send({
            token,
            notification
        });
    }
    async sendNotifications({ tokens, notification }) {
        return await Promise.allSettled(tokens.map((token) => this.sendNotification({ token, notification })));
    }
}
exports.NotificationService = NotificationService;
exports.notificationService = new NotificationService();
