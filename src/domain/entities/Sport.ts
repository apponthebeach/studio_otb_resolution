export type GoalUnit = 'km' | 'outings';

export interface Goal {
  unit: GoalUnit;
  target: number;
}

export interface Sport {
  id: string;
  name: string;
  year: number;
  goals: Goal[];
  createdAt: string;
}

export interface SportInput {
  name: string;
  goals: Goal[];
}
