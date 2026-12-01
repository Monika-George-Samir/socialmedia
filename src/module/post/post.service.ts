import { Types } from "mongoose";
import { BadRequestException, ForbiddenException, NotFoundException } from "../../common/exception/exception.error";
import { IPost } from "../../common/interface/post.interface";
import { IUser } from "../../common/interface/user.interface";
import { postModel } from "../../database/model/post.model";
import { userModel } from "../../database/model/user.model";
import { DatabaseReposatory } from "../../database/reposatory/database.reposatory";


export class PostService{
    private postReposatory: DatabaseReposatory<IPost>
    private userReposatory: DatabaseReposatory<IUser>
    constructor(){
        this.postReposatory = new DatabaseReposatory<IPost>(postModel)
        this.userReposatory = new DatabaseReposatory<IUser>(userModel)
    }

    async addPost(data: IPost, userId: Types.ObjectId){
        let {content} = data
        let existedUser = await this.userReposatory.findByID(userId.toString())
        if (!existedUser) {
            throw new NotFoundException("User not found")
        }
        let adddedPost = await this.postReposatory.create({content, userId})
        if (!adddedPost) {
            throw new BadRequestException("Something went wrong while creating this post")
        }
        return adddedPost
    }

    async getLoggedInUserPosts(userId: Types.ObjectId){
        let loggedInUserPosts = await this.postReposatory.findAll({filter: {userId}})
        if (loggedInUserPosts.length == 0 ) {
            throw new NotFoundException("No posts found")
        }
        return loggedInUserPosts
    }

    async getPostById(id: string){
        let postData = await this.postReposatory.findOne({filter: {_id: id}})
        if (!postData) {
            throw new NotFoundException("Post not found")
        }
        return postData
    }

    async updatePost(userId: Types.ObjectId, postId: string, data: IPost){
        let {content} = data
        let postExisted = await this.postReposatory.findOne({filter: {_id:postId}})
        if (!postExisted) {
            throw new NotFoundException("Post not found")
        }
        if (userId.toString() !== postExisted.userId.toString()) {
            throw new ForbiddenException("You are not allowed to update this post")
        }
        let updatedPost = await this.postReposatory.updateOne({
            filter: {_id: postId},
            updateData: data
        })
        if (!updatedPost) {
            throw new BadRequestException("Something went wrong while updating the post")
        }
        return updatedPost
    }

    async deletePost(userId: Types.ObjectId, postId: string){
        let existedPost = await this.postReposatory.findOne({filter: {_id: postId}})
        if (!existedPost) {
            throw new NotFoundException("Post not found")
        }
        if (existedPost.userId.toString() !== userId.toString()) {
            throw new ForbiddenException("You are not allowed to delete the post")
        }
        let deletedPost = await this.postReposatory.deleteOne({filter: {_id: postId}})
        if (!deletedPost) {
            throw new BadRequestException("Something went wrong while deleting the post")
        }
    }
}


export default new PostService()