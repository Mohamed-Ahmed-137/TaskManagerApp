import { ICreateMilestoneRequest, IMilestone } from "./imilestone";

export interface IGoal {
  goalId: number,
  goalName: string,
  description: string,
  startDate: string,
  endDate: string,
  isAchieved: boolean,
  userId: number,
  milestones: IMilestone[]
}

export interface ICreateGoalRequest {
  goalName: string,
  description: string,
  startDate: string,
  endDate: string,
  userId: number,
  milestones: ICreateMilestoneRequest[]
}