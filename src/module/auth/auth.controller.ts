import { Router } from "express";
import type { Request, Response, NextFunction } from "express";
import authService from "./auth.service"
import { successResponse } from "../../common/exception/success.response";
import { validation } from "../../common/services/validation.service";
import { loginSchema, signupSchema, updateProfileSchema } from "./auth.validation";
import { auth } from "../../common/middleware/auth.midlleware";
import { IReq } from "../../common/interface/request.interface";
import { upload } from "../../common/utils/multer";
import { MulterEnum } from "../../common/enums/multer.enums";
import { Types } from "mongoose";

const router = Router()


router.post("/login", validation(loginSchema), async(req:Request, res:Response): Promise<void>=>{
   let data = await authService.login(req.body)
   successResponse({res, message:"login successfully", data})
})


router.post("/signup", upload({storageKey:MulterEnum.DiskStorage}).single("image"), validation(signupSchema), async(req:Request, res:Response)=>{
    let data = await authService.signup(req.body, req.file as Express.Multer.File)
    successResponse({res, message: "Signup successfully", data})
})


router.get("/get-user-by-id", auth, async(req:IReq, res:Response)=>{
    let data = await authService.getUserById(req.userId as Types.ObjectId)
    successResponse({res, message: "User found", data})
})

router.get("/verify-account", async(req:Request, res:Response)=>{
    let data = await authService.verifyAccount(req.query)
    successResponse({res, message: "Account verified", data})
})


router.post("/generate-access-token", async(req:Request, res:Response)=>{
    let data = await authService.generateNewAccessToken(req.body)
    successResponse({res, message:"New access token generated", data})
})

router.post("/forget-password", auth, async(req:IReq, res:Response)=>{
    let data = await authService.forgetPassword(req.userId as Types.ObjectId)
    successResponse({res, message:"OTP sent", data})
})
router.patch("/reset-password", auth, async(req:IReq, res:Response)=>{
    let data = await authService.resetPassword(req.body, req.userId as Types.ObjectId)
    successResponse({res, message:"password changed successfully", data})
})


router.get("/get-user-profile/:id", auth, async(req:IReq, res:Response)=>{
    let data = await authService.getUserProfile(req.userId as Types.ObjectId, req.params.id as string)
    successResponse({res, message: "User details", data})
})


router.patch("/update-user", auth, validation(updateProfileSchema), async(req:IReq, res:Response)=>{
    let data = await authService.updateUser(req.userId as Types.ObjectId, req.body)
    successResponse({res, message: "User updated", data})
})

router.patch("/follow-unfollow", auth, async(req:IReq, res:Response)=>{
    let data = await authService.followSystemToggle(req.userId as Types.ObjectId, req.body)
    successResponse({res, message: data.message})
})

router.get("/search", auth, async(req:Request, res:Response)=>{
    let data = await authService.searchUsers(req.body)
    successResponse({res, data})
})

router.get("/get-suggestions", auth, async(req:IReq, res:Response)=>{
    let data = await authService.getUserSuggestions(req.userId as Types.ObjectId)
    successResponse({res, message: data.message, data})
})

router.patch("/privacy", auth, async(req:IReq, res:Response)=>{
    let {message, ...data} = await authService.togglePrivacy(req.userId as Types.ObjectId)
    successResponse({res, message, data})
})

export default router