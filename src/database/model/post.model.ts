import { model, Schema, Types } from "mongoose";
import { IPost } from "../../common/interface/post.interface";


const postSchema = new Schema<IPost>({
    content: {
        type: String,
        required: true
    },
    userId: {
        type: Types.ObjectId,
        required: true,
        ref: "user"
    }
},{
    timestamps: true
})


export const postModel = model<IPost>("post", postSchema)