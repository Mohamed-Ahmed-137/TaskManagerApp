export interface IMilestone {
  milestoneId: number,
  milestoneName: string,
  description: string,
  targetDate: string,
  isCompleted: boolean
}

export interface ICreateMilestoneRequest {
  milestoneName: string,
  description: string,
  targetDate: string,
}