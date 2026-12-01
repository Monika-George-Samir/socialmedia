import { Request } from "express";
import { Types } from "mongoose";

export interface IReq extends Request{
    userId?: Types.ObjectId
}
