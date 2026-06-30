export interface IReminder {
  reminderId: number,
  title: string,
  description: string,
  reminderDateTime: string,
  isAcknowledged: boolean,
  userId: number
}

export interface ICreateReminderRequest {
  title: string,
  description: string,
  reminderDateTime: string,
  userId: number
}
