import { Activity } from '../entities/Activity';
import { GoalUnit, Sport } from '../entities/Sport';
import { getDaysRemainingInYear, toISODate } from '../utils/date';

export interface GoalProgress {
  unit: GoalUnit;
  target: number;
  completed: number;
  remaining: number;
  ratio: number;
}

export interface DashboardData {
  sport: Sport;
  year: number;
  daysRemaining: number;
  outings: number;
  distanceKm: number;
  averageKmPerOuting: number;
  requiredAverageKmPerOuting?: number;
  remainingOutings?: number;
  remainingDistanceKm?: number;
  goals: GoalProgress[];
  recentActivities: Activity[];
}

const round = (value: number): number => Math.round(value * 10) / 10;

export class ProgressCalculator {
  static calculate(
    sport: Sport,
    activities: Activity[],
    today: Date,
  ): DashboardData {
    const yearPrefix = `${sport.year}-`;
    const yearActivities = activities.filter(
      activity =>
        activity.sportId === sport.id && activity.date.startsWith(yearPrefix),
    );
    const outings = yearActivities.length;
    const distanceKm = round(
      yearActivities.reduce(
        (total, activity) => total + (activity.distanceKm ?? 0),
        0,
      ),
    );
    const goals = sport.goals.map(goal => {
      const completed = goal.unit === 'outings' ? outings : distanceKm;
      const remaining = Math.max(0, round(goal.target - completed));
      return {
        unit: goal.unit,
        target: goal.target,
        completed,
        remaining,
        ratio: Math.min(1, completed / goal.target),
      };
    });
    const outingsGoal = goals.find(goal => goal.unit === 'outings');
    const distanceGoal = goals.find(goal => goal.unit === 'km');
    const recentActivities = [...yearActivities]
      .sort(
        (left, right) =>
          right.date.localeCompare(left.date) ||
          right.createdAt.localeCompare(left.createdAt),
      )
      .slice(0, 5);
    const requiredAverageKmPerOuting =
      distanceGoal && outingsGoal && outingsGoal.remaining > 0
        ? round(distanceGoal.remaining / outingsGoal.remaining)
        : undefined;

    return {
      sport,
      year: sport.year,
      daysRemaining: getDaysRemainingInYear(sport.year, toISODate(today)),
      outings,
      distanceKm,
      averageKmPerOuting: outings > 0 ? round(distanceKm / outings) : 0,
      requiredAverageKmPerOuting,
      remainingOutings: outingsGoal?.remaining,
      remainingDistanceKm: distanceGoal?.remaining,
      goals,
      recentActivities,
    };
  }
}
