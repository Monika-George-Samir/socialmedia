import { Router } from "express";
import type { Request, Response } from "express";
import { IReq } from "../../common/interface/request.interface";
import postService from "./post.service"
import { successResponse } from "../../common/exception/success.response";
import { auth } from "../../common/middleware/auth.midlleware";
import { Types } from "mongoose";


const router = Router()

router.post("/add-post", auth, async(req:IReq, res:Response)=>{
    let data = await postService.addPost(req.body, req.userId as Types.ObjectId)
    successResponse({res, message: "Post added successfully", data})
})

router.get("/get-loggedIn-user-posts", auth, async(req:IReq, res:Response)=>{
    let data = await postService.getLoggedInUserPosts(req.userId as Types.ObjectId)
    successResponse({res, message: "LoggedIn user posts", data})
})

router.get("/get-post-by-id/:id", auth, async(req:Request, res:Response)=>{
    let data = await postService.getPostById(req.params.id as string)
    successResponse({res, message: "Post found", data})
})

router.patch("/update-post/:postId", auth, async(req:IReq, res: Response)=>{
    let data = await postService.updatePost(req.userId as Types.ObjectId, req.params.postId as string, req.body)
    successResponse({res, message: "Post updated successfully", data})
})

router.delete("/delete-post/:postId", auth, async(req:IReq, res:Response)=>{
    let data = await postService.deletePost(req.userId as Types.ObjectId, req.params.postId as string)
    successResponse({res, message: "Post deleted", data})
})

export default router