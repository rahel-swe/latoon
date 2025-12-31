export type Notification = {
  _id: string;
  userId: string; // ref User
  type: 'post_update' | 'emergency_alert' | 'system';
  message: string;
  read: boolean;
  createdAt: Date;
};
