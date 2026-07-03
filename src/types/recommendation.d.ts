export interface IRecommendation {
  action: string,
  actionDescription: string,
  function: ModuleFunctionType,
  type: GoalType;
  businessGoalId: string | DatabaseId,
}

export interface IRecommendationWithTask {
  _id: string;
  action: string;
  actionDescription: string;
  actionShortDescription: string;
  businessGoalId: string;
  function: string;
  heading: string;
  industry: string;
  subHeading: string;
  text: string;
  type: string;
  dueDate: string;
  percentage: number;
  percentageDescription: string;
}