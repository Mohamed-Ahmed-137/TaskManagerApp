export interface ITask {
  taskId: number,
  taskName: string,
  description: string,
  frequency: TaskFrequency,
  createdDate: string,
  startDate: string,
  dueDate: string,
  isCompleted: boolean,
  userId: number
}

export interface ICreateTaskRequest {
  taskName: string,
  description: string,
  frequency: TaskFrequency,
  startDate: string,
  dueDate: string,
  userId: number
}

export type TaskFrequency = 'Daily' | 'Weekly' | 'Monthly'; 
