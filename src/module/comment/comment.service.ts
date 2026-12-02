import { Types } from "mongoose";
import { IComment } from "../../common/interface/comment.interface";
import { IPost } from "../../common/interface/post.interface";
import { commentModel } from "../../database/model/comment.model";
import { postModel } from "../../database/model/post.model";
import { DatabaseReposatory } from "../../database/reposatory/database.reposatory";
import { BadRequestException, NotFoundException } from "../../common/exception/exception.error";


export class CommentService{
    private commentReposatory: DatabaseReposatory<IComment>
    private postReposatory: DatabaseReposatory<IPost>
    constructor(){
        this.commentReposatory = new DatabaseReposatory<IComment>(commentModel)
        this.postReposatory = new DatabaseReposatory<IPost>(postModel)
    }

    async addComment(userId: Types.ObjectId, postId: string, data: IComment){
        let {content} = data
        let existedPost = await this.postReposatory.findOne({filter: {_id: postId}})
        if (!existedPost) {
            throw new NotFoundException("Post not found")
        }
        let addedComment = await this.commentReposatory.create({content, userId, postId: new Types.ObjectId(postId)})
        if (!addedComment) {
            throw new BadRequestException("Something went wrong while adding the comment")
        }
        return addedComment
    }

    async getPostComments(postId: string){
        let existedPost = await this.postReposatory.findOne({filter: {_id:postId}})
        if (!existedPost) {
            throw new NotFoundException("Post not found")
        }
        let postComments = await this.commentReposatory.findAll({filter: {postId}})
        if (postComments.length == 0) {
            throw new NotFoundException("No comments found on this post")
        }
        return postComments
    }

    async getCommentById(commentId: string){
        let existedComment = await this.commentReposatory.findByID(commentId)
        if (!existedComment) {
            throw new NotFoundException("Comment not found")
        }
        return existedComment
    }
}

export default new CommentService()