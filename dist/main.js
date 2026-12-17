"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importStar(require("express"));
const auth_controller_1 = __importDefault(require("./module/auth/auth.controller"));
const globalHandlingError_1 = require("./common/utils/globalHandlingError");
const exception_error_1 = require("./common/exception/exception.error");
const cors_1 = __importDefault(require("cors"));
const express_rate_limit_1 = require("express-rate-limit");
const env_service_1 = require("./config/env.service");
const connection_1 = require("./database/connection");
const redis_service_1 = require("./common/services/redis.service");
const post_controller_1 = __importDefault(require("./module/post/post.controller"));
const comment_controller_1 = __importDefault(require("./module/comment/comment.controller"));
const cloud_service_1 = require("./common/services/cloud.service");
const util_1 = require("util");
const stream_1 = require("stream");
const express_2 = require("graphql-http/lib/use/express");
const schema_gql_1 = require("./module/gql/schema.gql");
const notification_controller_1 = __importDefault(require("./module/notification/notification.controller"));
const friendRequest_controller_1 = __importDefault(require("./module/friendRequest/friendRequest.controller"));
const S3GetFile = (0, util_1.promisify)(stream_1.pipeline);
const app = (0, express_1.default)();
(0, connection_1.DatabaseConnection)();
redis_service_1.redisService.connect();
const limit = (0, express_rate_limit_1.rateLimit)({
    windowMs: 10 * 60 * 1000,
    limit: 200,
    message: "Too many requests"
});
app.use(limit);
app.use((0, express_1.json)());
app.use((0, cors_1.default)({
    origin: "*"
}));
app.use("/auth", auth_controller_1.default);
app.use("/post", post_controller_1.default);
app.use("/comment", comment_controller_1.default);
app.use("/notification", notification_controller_1.default);
app.use("/friendRequest", friendRequest_controller_1.default);
app.get("/uploads/*path", async (req, res) => {
    // console.log(req.params);
    let { path } = req.params;
    console.log(path);
    let key = path.join("/");
    console.log(key);
    let { Body, ContentType } = await cloud_service_1.s3Service.getAsset({ Key: key });
    S3GetFile(Body, res);
    res.setHeader("Content-Type", ContentType || "application/octet-stream");
    res.set("Cross-Origin-Resource-Policy", "cross-origin");
    return res;
});
app.get("/", (req, res, next) => {
    throw new exception_error_1.BadRequestException("test", {});
});
// app.post("/send-notification", async(req:Request, res:Response, next:NextFunction)=>{
//     let {token} = req.body
//     notificationService.sendNotification({token, notification: {title: "test", body:"test"}})
//     console.log(token);
// })
app.all("/graphql", (0, express_2.createHandler)({ schema: schema_gql_1.schema }));
app.use(globalHandlingError_1.globalHandlingError);
app.listen(env_service_1.env.port, () => {
    console.log(`server is running on port ${env_service_1.env.port}`);
});
