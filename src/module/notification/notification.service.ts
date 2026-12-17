import { Types } from "mongoose";
import { INotifaction } from "../../common/interface/notification.interface";
import { notificationService } from "../../common/services/notification.service";
import { DatabaseReposatory } from "../../database/reposatory/database.reposatory";
import { notificationModel } from "./../../database/model/notification.model";
import {
  BadRequestException,
  NotFoundException,
} from "../../common/exception/exception.error";

class NotifyService {
  private notificationReposatory: DatabaseReposatory<INotifaction>;
  constructor() {
    this.notificationReposatory = new DatabaseReposatory<INotifaction>(
      notificationModel,
    );
  }

  async notify(notification: INotifaction) {
    const addedNotification =
      await this.notificationReposatory.create(notification);

    const tokens = await notificationService.getFCMs(
      notification.recipientId.toString(),
    );
    console.log(tokens);
    if (tokens.length) {
      await notificationService.sendNotifications({
        tokens,
        notification: { title: notification.title, body: notification.body },
      });
    }
    return addedNotification;
  }

  async getUserNotifications(userId: Types.ObjectId) {
    const notificationsData = await this.notificationReposatory.findAll({
      filter: { recipientId: userId },
    });
    if (!notificationsData) {
      throw new NotFoundException("No notifications found");
    }
    return notificationsData;
  }

  async getNotification(userId: Types.ObjectId, notificationId: string) {
    const notification = await this.notificationReposatory.findOne({
      filter: { _id: notificationId, recipientId: userId },
    });
    if (!notification) {
      throw new NotFoundException("Notification not found");
    }
    return notification;
  }

  async readNotification(userId: Types.ObjectId, notificationId: string) {
    const existedNotification = await this.notificationReposatory.findOne({
      filter: { _id: notificationId, recipientId: userId },
    });
    if (!existedNotification) {
      throw new NotFoundException("Notification not found");
    }
    const notificationRead = await this.notificationReposatory.updateOne({
      filter: { _id: notificationId, recipientId: userId },
      updateData: { isRead: true },
    });
    if (!notificationRead) {
      throw new BadRequestException("Somthing went wrong");
    }
    return notificationRead;
  }

  async readAllNotifications(userId: Types.ObjectId){
    const notificationsRead = await this.notificationReposatory.updateMany({filter: {recipientId: userId, isRead: false}, updateData:{isRead: true}})
    if (!notificationsRead) {
        throw new BadRequestException("Somthing went wrong")
    }
    return {notificationsCount: notificationsRead.modifiedCount}
  }

  async deleteNotification(userId: Types.ObjectId, notificationId: string){
    let existedNotification = await this.notificationReposatory.findOne({
      filter: { _id: notificationId, recipientId: userId },
    });
    if (!existedNotification) {
      throw new NotFoundException("Notification not found");
    }else{
      let deletedNotification = await this.notificationReposatory.deleteOne({filter: { _id: notificationId, recipientId: userId }})
      if (!deletedNotification) {
        throw new BadRequestException("something went wrong")
      }
    }
  }

}



export const notifyService = new NotifyService();
