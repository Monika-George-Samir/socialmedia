"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CommentService = void 0;
const mongoose_1 = require("mongoose");
const comment_model_1 = require("../../database/model/comment.model");
const post_model_1 = require("../../database/model/post.model");
const database_reposatory_1 = require("../../database/reposatory/database.reposatory");
const exception_error_1 = require("../../common/exception/exception.error");
class CommentService {
    commentReposatory;
    postReposatory;
    constructor() {
        this.commentReposatory = new database_reposatory_1.DatabaseReposatory(comment_model_1.commentModel);
        this.postReposatory = new database_reposatory_1.DatabaseReposatory(post_model_1.postModel);
    }
    async addComment(userId, postId, data) {
        let { content } = data;
        let existedPost = await this.postReposatory.findOne({ filter: { _id: postId } });
        if (!existedPost) {
            throw new exception_error_1.NotFoundException("Post not found");
        }
        let addedComment = await this.commentReposatory.create({ content, userId, postId: new mongoose_1.Types.ObjectId(postId) });
        if (!addedComment) {
            throw new exception_error_1.BadRequestException("Something went wrong while adding the comment");
        }
        return addedComment;
    }
    async getPostComments(postId) {
        let existedPost = await this.postReposatory.findOne({ filter: { _id: postId } });
        if (!existedPost) {
            throw new exception_error_1.NotFoundException("Post not found");
        }
        let postComments = await this.commentReposatory.findAll({ filter: { postId } });
        if (postComments.length == 0) {
            throw new exception_error_1.NotFoundException("No comments found on this post");
        }
        return postComments;
    }
    async getCommentById(commentId) {
        let existedComment = await this.commentReposatory.findByID(commentId);
        if (!existedComment) {
            throw new exception_error_1.NotFoundException("Comment not found");
        }
        return existedComment;
    }
    async updateComment(userId, commentId, data) {
        let existedComment = await this.commentReposatory.findByID(commentId);
        if (!existedComment) {
            throw new exception_error_1.NotFoundException("Comment not found");
        }
        let existedPost = await this.postReposatory.findByID(existedComment.postId.toString());
        if (!existedPost) {
            throw new exception_error_1.NotFoundException("Post not found");
        }
        if (userId.toString() !== existedComment.userId.toString()) {
            throw new exception_error_1.ForbiddenException("You are not allowed to update this comment");
        }
        let updatedComment = await this.commentReposatory.updateOne({
            filter: { _id: commentId },
            updateData: data
        });
        if (!updatedComment) {
            throw new exception_error_1.BadRequestException("Something went wrong while updating this comment");
        }
        return updatedComment;
    }
    async deleteComment(userId, commentId) {
        let existedComment = await this.commentReposatory.findByID(commentId);
        if (!existedComment) {
            throw new exception_error_1.NotFoundException("Comment not found");
        }
        let existedPost = await this.postReposatory.findByID(existedComment.postId.toString());
        if (!existedPost) {
            throw new exception_error_1.NotFoundException("Post not found");
        }
        let isCommentOwner = existedComment.userId.toString() == userId.toString();
        let isPostOwner = existedPost.userId.toString() == userId.toString();
        if (!isCommentOwner && !isPostOwner) {
            throw new exception_error_1.ForbiddenException("You are not allowed to delete this comment");
        }
        let deletedComment = await this.commentReposatory.deleteOne({ filter: { _id: commentId } });
        if (!deletedComment) {
            throw new exception_error_1.BadRequestException("Something went wrong while deleting this comment");
        }
    }
}
exports.CommentService = CommentService;
exports.default = new CommentService();
