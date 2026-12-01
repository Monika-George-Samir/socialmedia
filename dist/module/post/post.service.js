"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PostService = void 0;
const exception_error_1 = require("../../common/exception/exception.error");
const post_model_1 = require("../../database/model/post.model");
const user_model_1 = require("../../database/model/user.model");
const database_reposatory_1 = require("../../database/reposatory/database.reposatory");
class PostService {
    postReposatory;
    userReposatory;
    constructor() {
        this.postReposatory = new database_reposatory_1.DatabaseReposatory(post_model_1.postModel);
        this.userReposatory = new database_reposatory_1.DatabaseReposatory(user_model_1.userModel);
    }
    async addPost(data, userId) {
        let { content } = data;
        let existedUser = await this.userReposatory.findByID(userId.toString());
        if (!existedUser) {
            throw new exception_error_1.NotFoundException("User not found");
        }
        let adddedPost = await this.postReposatory.create({ content, userId });
        if (!adddedPost) {
            throw new exception_error_1.BadRequestException("Something went wrong while creating this post");
        }
        return adddedPost;
    }
    async getLoggedInUserPosts(userId) {
        let loggedInUserPosts = await this.postReposatory.findAll({ filter: { userId } });
        if (loggedInUserPosts.length == 0) {
            throw new exception_error_1.NotFoundException("No posts found");
        }
        return loggedInUserPosts;
    }
    async getPostById(id) {
        let postData = await this.postReposatory.findOne({ filter: { _id: id } });
        if (!postData) {
            throw new exception_error_1.NotFoundException("Post not found");
        }
        return postData;
    }
    async updatePost(userId, postId, data) {
        let { content } = data;
        let postExisted = await this.postReposatory.findOne({ filter: { _id: postId } });
        if (!postExisted) {
            throw new exception_error_1.NotFoundException("Post not found");
        }
        if (userId.toString() !== postExisted.userId.toString()) {
            throw new exception_error_1.ForbiddenException("You are not allowed to update this post");
        }
        let updatedPost = await this.postReposatory.updateOne({
            filter: { _id: postId },
            updateData: data
        });
        if (!updatedPost) {
            throw new exception_error_1.BadRequestException("Something went wrong while updating the post");
        }
        return updatedPost;
    }
    async deletePost(userId, postId) {
        let existedPost = await this.postReposatory.findOne({ filter: { _id: postId } });
        if (!existedPost) {
            throw new exception_error_1.NotFoundException("Post not found");
        }
        if (existedPost.userId.toString() !== userId.toString()) {
            throw new exception_error_1.ForbiddenException("You are not allowed to delete the post");
        }
        let deletedPost = await this.postReposatory.deleteOne({ filter: { _id: postId } });
        if (!deletedPost) {
            throw new exception_error_1.BadRequestException("Something went wrong while deleting the post");
        }
    }
}
exports.PostService = PostService;
exports.default = new PostService();
