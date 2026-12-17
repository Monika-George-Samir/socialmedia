import express, {json} from "express"
import type { Request, Response, NextFunction } from "express";
import authRouter from "./module/auth/auth.controller"
import { globalHandlingError } from "./common/utils/globalHandlingError"
import { BadRequestException } from "./common/exception/exception.error";
import cors from "cors"
import { rateLimit } from 'express-rate-limit'
import { env } from "./config/env.service";
import { DatabaseConnection } from "./database/connection";
import { redisService } from "./common/services/redis.service";
import postRouter from "./module/post/post.controller"
import commentRouter from "./module/comment/comment.controller"
import { s3Service } from "./common/services/cloud.service";
import {promisify} from  "util"
import {pipeline} from "stream"
import { notificationService } from "./common/services/notification.service";
import { createHandler } from "graphql-http/lib/use/express";
import {schema} from './module/gql/schema.gql'
import notificationRouter from "./module/notification/notification.controller"
import friendRequestRouter from "./module/friendRequest/friendRequest.controller";
const S3GetFile = promisify(pipeline)

const app = express()
DatabaseConnection()
redisService.connect()
const limit = rateLimit({
    windowMs: 10*60*1000,
    limit: 200,
    message: "Too many requests"
})
app.use(limit)

app.use(json())
app.use(cors({
    origin: "*"
}))

app.use("/auth", authRouter)
app.use("/post", postRouter)
app.use("/comment", commentRouter)
app.use("/notification", notificationRouter)
app.use("/friendRequest", friendRequestRouter)

app.get("/uploads/*path", async(req:Request, res:Response)=>{
    // console.log(req.params);
    let {path} = req.params as {path: string[]}
    console.log(path);
    let key = path.join("/")
    console.log(key)

    let {Body, ContentType} = await s3Service.getAsset({Key: key})

    S3GetFile(Body as NodeJS.ReadableStream, res)
    res.setHeader("Content-Type", ContentType || "application/octet-stream")
    res.set("Cross-Origin-Resource-Policy", "cross-origin")
    return res
})
app.get("/", (req:Request, res:Response, next:NextFunction)=>{
    throw new BadRequestException("test", {})
})

// app.post("/send-notification", async(req:Request, res:Response, next:NextFunction)=>{
//     let {token} = req.body
    
//     notificationService.sendNotification({token, notification: {title: "test", body:"test"}})
//     console.log(token);
    
// })




app.all("/graphql", createHandler({schema}))



app.use(globalHandlingError)

app.listen(env.port, ()=>{
    console.log(`server is running on port ${env.port}`);
    
})