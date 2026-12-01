import { model, Schema, Types } from "mongoose";
import { IComment } from "../../common/interface/comment.interface";


const commentSchema = new Schema<IComment>({
    content: {
        type: String,
        required: true
    },
    userId: {
        type: Types.ObjectId,
        required: true,
        ref: "user"
    },
    postId: {
        type: Types.ObjectId,
        required: true,
        ref: "post"
    }
},{
    timestamps: true
})

export const commentModel = model<IComment>("comment", commentSchema)