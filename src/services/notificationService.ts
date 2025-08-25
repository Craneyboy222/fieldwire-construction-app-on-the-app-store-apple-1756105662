import { Notification } from '../models/Notification';
import { logger } from '../utils/logger';
import WebSocket from 'ws';

export class NotificationService {
  private wsServer: WebSocket.Server;

  constructor(server: WebSocket.Server) {
    this.wsServer = server;
  }

  public async getNotificationsByUserId(userId: string): Promise<Notification[]> {
    try {
      const notifications = await Notification.findAll({ where: { userId } });
      return notifications;
    } catch (error) {
      logger.error('Error fetching notifications for user ID:', error);
      throw new Error('Error fetching notifications.');
    }
  }

  public async sendNotification(userId: string, message: string): Promise<void> {
    try {
      const notification = await Notification.create({ userId, message });
      this.broadcastNotification(userId, message);
    } catch (error) {
      logger.error('Error sending notification:', error);
      throw new Error('Error sending notification.');
    }
  }

  private broadcastNotification(userId: string, message: string): void {
    this.wsServer.clients.forEach(client => {
      if (client.readyState === WebSocket.OPEN) {
        client.send(JSON.stringify({ userId, message }));
      }
    });
  }
}
