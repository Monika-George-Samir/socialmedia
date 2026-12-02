import { Router } from "express";
import type { Request, Response } from "express";
import { auth } from "../../common/middleware/auth.midlleware";
import commentReposatory from "./comment.service"
import { IReq } from "../../common/interface/request.interface";
import { Types } from "mongoose";
import { successResponse } from "../../common/exception/success.response";

const router = Router()

router.post("/add-comment/:postId", auth, async(req:IReq, res:Response)=>{
    let data = await commentReposatory.addComment(req.userId as Types.ObjectId, req.params.postId as string, req.body)
    successResponse({res, message: "Comment added successfully", data})
})

router.get("/get-post-comments/:postId", auth, async(req:Request, res:Response)=>{
    let data = await commentReposatory.getPostComments(req.params.postId as string)
    successResponse({res, message: "Comments on this post", data})
})


router.get("/get-comment-by-id/:commentId", auth, async(req:Request, res:Response)=>{
    let data = await commentReposatory.getCommentById(req.params.commentId as string)
    successResponse({res, message: "Comment found", data})
})

router.patch("/update-comment/:commentId", auth, async(req:IReq, res: Response)=>{
    let data = await commentReposatory.updateComment(req.userId as Types.ObjectId ,req.params.commentId as string, req.body)
    successResponse({res, message: "Comment updated", data})
})

router.delete("/delete-comment/:commentId", auth, async(req:IReq, res:Response)=>{
    let data = await commentReposatory.deleteComment(req.userId as Types.ObjectId, req.params.commentId as string)
    successResponse({res, message: "Comment deleted successfully", data})
})

export default router