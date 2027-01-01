import { createInstance } from 'i18next';
import { Activity } from '../../src/domain/entities/Activity';
import { Sport } from '../../src/domain/entities/Sport';
import { MonthlyReportCalculator } from '../../src/domain/services/MonthlyReportCalculator';
import { en } from '../../src/infrastructure/i18n/resources/en';
import { fr } from '../../src/infrastructure/i18n/resources/fr';
import { buildMonthlyReportMessage } from '../../src/presentation/utils/monthlyReport';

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
    distanceKm: 150,
    createdAt: '2027-01-10T10:00:00.000Z',
  },
  {
    id: 'a2',
    sportId: sport.id,
    date: '2027-01-20',
    distanceKm: 20,
    createdAt: '2027-01-20T10:00:00.000Z',
  },
];

describe('buildMonthlyReportMessage', () => {
  it.each([
    [
      'fr',
      'Au mois de janvier',
      'Plus que',
      '2 sorties',
      '170 kilomètres',
      '148 sorties',
    ],
    ['en', 'In January', 'Only', '2 outings', '170 kilometers', '148 outings'],
  ])(
    'builds a %s status message',
    async (
      language,
      expectedStart,
      expectedRemaining,
      expectedOutings,
      expectedDistance,
      expectedRemainingOutings,
    ) => {
      const i18n = createInstance();
      await i18n.init({
        resources: { fr, en },
        lng: language,
        fallbackLng: 'fr',
        interpolation: { escapeValue: false },
      });
      const report = MonthlyReportCalculator.calculate(
        sport,
        activities,
        2027,
        1,
      );
      const message = buildMonthlyReportMessage(report, i18n.t, language);

      expect(message).toContain(expectedStart);
      expect(message).toContain(expectedRemaining);
      expect(message).toContain(expectedOutings);
      expect(message).toContain(expectedDistance);
      expect(message).toContain(expectedRemainingOutings);
    },
  );
});
