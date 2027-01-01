import { Activity } from '../../src/domain/entities/Activity';
import { Sport } from '../../src/domain/entities/Sport';
import { ProgressCalculator } from '../../src/domain/services/ProgressCalculator';

const sport: Sport = {
  id: 'sport-1',
  name: 'Running',
  year: 2027,
  goals: [
    { unit: 'outings', target: 150 },
    { unit: 'km', target: 1500 },
  ],
  createdAt: '2027-01-01T00:00:00.000Z',
};

const activities: Activity[] = [
  {
    id: 'a1',
    sportId: sport.id,
    date: '2027-01-10',
    distanceKm: 10,
    createdAt: '2027-01-10T10:00:00.000Z',
  },
  {
    id: 'a2',
    sportId: sport.id,
    date: '2027-01-20',
    distanceKm: 20,
    createdAt: '2027-01-20T10:00:00.000Z',
  },
  {
    id: 'a3',
    sportId: sport.id,
    date: '2027-02-01',
    distanceKm: 30,
    createdAt: '2027-02-01T10:00:00.000Z',
  },
  {
    id: 'a4',
    sportId: 'other',
    date: '2027-01-01',
    distanceKm: 100,
    createdAt: '2027-01-01T10:00:00.000Z',
  },
  {
    id: 'a5',
    sportId: sport.id,
    date: '2026-12-31',
    distanceKm: 50,
    createdAt: '2026-12-31T10:00:00.000Z',
  },
];

describe('ProgressCalculator', () => {
  it('calculates annual progress and recent outings', () => {
    const result = ProgressCalculator.calculate(
      sport,
      activities,
      new Date(2027, 0, 1, 12),
    );

    expect(result).toMatchObject({
      daysRemaining: 365,
      outings: 3,
      distanceKm: 60,
      averageKmPerOuting: 20,
      remainingOutings: 147,
      remainingDistanceKm: 1440,
      requiredAverageKmPerOuting: 9.8,
    });
    expect(result.recentActivities.map(activity => activity.id)).toEqual([
      'a3',
      'a2',
      'a1',
    ]);
  });

  it('counts the last day of the year as one remaining day', () => {
    const result = ProgressCalculator.calculate(
      sport,
      activities,
      new Date(2027, 11, 31, 12),
    );
    expect(result.daysRemaining).toBe(1);
  });
});
