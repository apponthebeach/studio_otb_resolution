import { Activity } from '../entities/Activity';
import { Sport } from '../entities/Sport';

export interface MonthlyReportData {
  sport: Sport;
  year: number;
  month: number;
  monthOutings: number;
  monthDistanceKm: number;
  remainingOutings?: number;
  remainingDistanceKm?: number;
}

const round = (value: number): number => Math.round(value * 10) / 10;
const pad = (value: number): string => String(value).padStart(2, '0');

export class MonthlyReportCalculator {
  static calculate(
    sport: Sport,
    activities: Activity[],
    year: number,
    month: number,
  ): MonthlyReportData {
    const start = `${year}-${pad(month)}-01`;
    const end =
      month === 12 ? `${year + 1}-01-01` : `${year}-${pad(month + 1)}-01`;
    const yearStart = `${year}-01-01`;
    const sportActivities = activities.filter(
      activity => activity.sportId === sport.id,
    );
    const monthActivities = sportActivities.filter(
      activity => activity.date >= start && activity.date < end,
    );
    const cumulativeActivities = sportActivities.filter(
      activity => activity.date >= yearStart && activity.date < end,
    );
    const monthDistanceKm = round(
      monthActivities.reduce(
        (total, activity) => total + (activity.distanceKm ?? 0),
        0,
      ),
    );
    const cumulativeOutings = cumulativeActivities.length;
    const cumulativeDistanceKm = round(
      cumulativeActivities.reduce(
        (total, activity) => total + (activity.distanceKm ?? 0),
        0,
      ),
    );
    const outingsGoal = sport.goals.find(goal => goal.unit === 'outings');
    const distanceGoal = sport.goals.find(goal => goal.unit === 'km');
    const remainingOutings = outingsGoal
      ? Math.max(0, round(outingsGoal.target - cumulativeOutings))
      : undefined;
    const remainingDistanceKm = distanceGoal
      ? Math.max(0, round(distanceGoal.target - cumulativeDistanceKm))
      : undefined;
    return {
      sport,
      year,
      month,
      monthOutings: monthActivities.length,
      monthDistanceKm,
      remainingOutings,
      remainingDistanceKm,
    };
  }
}
