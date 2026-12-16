import { Router } from "express";
import type{ Response } from "express";
import { auth } from "../../common/middleware/auth.midlleware";
import { IReq } from "../../common/interface/request.interface";
import { notifyService } from "./notification.service";
import { successResponse } from "../../common/exception/success.response";
import { Types } from "mongoose";
import { NotificationTypeEnum } from "../../common/enums/notification.enum";


const router = Router()

    
    




export default router