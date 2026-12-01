import { Types } from "mongoose";
import { BadRequestException, NotFoundException } from "../../common/exception/exception.error";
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
}


export default new PostService()