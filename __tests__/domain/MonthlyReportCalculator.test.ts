import { Activity } from '../../src/domain/entities/Activity';
import { Sport } from '../../src/domain/entities/Sport';
import { MonthlyReportCalculator } from '../../src/domain/services/MonthlyReportCalculator';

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
];

describe('MonthlyReportCalculator', () => {
  it('calculates monthly totals and remaining annual goals', () => {
    const january = MonthlyReportCalculator.calculate(
      sport,
      activities,
      2027,
      1,
    );
    expect(january).toMatchObject({
      monthOutings: 2,
      monthDistanceKm: 30,
      remainingOutings: 148,
      remainingDistanceKm: 1470,
    });

    const february = MonthlyReportCalculator.calculate(
      sport,
      activities,
      2027,
      2,
    );
    expect(february).toMatchObject({
      monthOutings: 1,
      monthDistanceKm: 30,
      remainingOutings: 147,
      remainingDistanceKm: 1440,
    });
  });
});
