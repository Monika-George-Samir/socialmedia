import { Router } from "express";
import type{ Response } from "express";
import { auth } from "../../common/middleware/auth.midlleware";
import { IReq } from "../../common/interface/request.interface";
import friendRequest from "./friendRequest.service";
import { Types } from "mongoose";
import { successResponse } from "../../common/exception/success.response";



const router = Router()


router.post("/send-friend-request/:receiverId", auth, async(req:IReq, res:Response)=>{
    let data = await friendRequest.sendRequest(req.userId as Types.ObjectId, req.params.receiverId as string)
    successResponse({res, message:"Friend request sent", data})
})

router.get("/get-friend-requests", auth, async(req:IReq, res: Response)=>{
    let data = await friendRequest.getRequests(req.userId as Types.ObjectId)
    successResponse({res, data})
})

router.put("/accept-friend-request/:requestId", auth, async(req:IReq, res:Response)=>{
    let data = await friendRequest.acceptRequest(req.params.requestId as string, req.userId as Types.ObjectId)
    successResponse({res, message:"You are now friends", data})
})

router.put("/cancel-friend-request/:requestId", auth, async(req:IReq, res:Response)=>{
    let data = await friendRequest.cancelRequest(req.params.requestId as string, req.userId as Types.ObjectId)
    successResponse({res, message: "Friend request cancelled", data})
})

export default router