import { Types } from "mongoose";
import { INotifaction } from "../../common/interface/notification.interface";
import { notificationService } from "../../common/services/notification.service";
import { DatabaseReposatory } from "../../database/reposatory/database.reposatory";
import { notificationModel } from "./../../database/model/notification.model";
import { NotFoundException } from "../../common/exception/exception.error";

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

  async getUserNotifications(userId:Types.ObjectId){
    const notificationsData = await this.notificationReposatory.findAll({filter: {recipientId: userId}})
    if (!notificationsData) {
        throw new NotFoundException("No notifications found")
    }
    return notificationsData
  }
}

export const notifyService = new NotifyService();
