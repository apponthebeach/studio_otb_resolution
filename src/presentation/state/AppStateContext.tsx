import React, {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { Activity, ActivityInput } from '../../domain/entities/Activity';
import { Sport, SportInput } from '../../domain/entities/Sport';
import { container } from '../../infrastructure/di/Container';

interface AppStateValue {
  sports: Sport[];
  activities: Activity[];
  selectedSport: Sport | null;
  selectedSportId: string | null;
  isLoading: boolean;
  selectSport: (sportId: string) => void;
  addSport: (input: SportInput) => Promise<Sport>;
  recordActivity: (input: ActivityInput) => Promise<Activity>;
  reload: () => Promise<void>;
}

const AppStateContext = createContext<AppStateValue | undefined>(undefined);

interface AppStateProviderProps {
  children: ReactNode;
}

export const AppStateProvider = ({ children }: AppStateProviderProps) => {
  const [sports, setSports] = useState<Sport[]>([]);
  const [activities, setActivities] = useState<Activity[]>([]);
  const [selectedSportId, setSelectedSportId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const reload = useCallback(async () => {
    const [sportList, activityList] = await Promise.all([
      container.sportRepository.list(),
      container.activityRepository.list(),
    ]);
    setSports(sportList);
    setActivities(activityList);
    setSelectedSportId(current =>
      current && sportList.some(sport => sport.id === current)
        ? current
        : sportList[0]?.id ?? null,
    );
  }, []);

  useEffect(() => {
    reload()
      .catch(() => undefined)
      .finally(() => setIsLoading(false));
  }, [reload]);

  const selectSport = useCallback((sportId: string) => {
    setSelectedSportId(sportId);
  }, []);

  const addSport = useCallback(
    async (input: SportInput) => {
      const sport = await container.addSportUseCase.execute(input);
      await reload();
      setSelectedSportId(sport.id);
      return sport;
    },
    [reload],
  );

  const recordActivity = useCallback(
    async (input: ActivityInput) => {
      const activity = await container.recordActivityUseCase.execute(input);
      await reload();
      return activity;
    },
    [reload],
  );

  const selectedSport = useMemo(
    () => sports.find(sport => sport.id === selectedSportId) ?? null,
    [sports, selectedSportId],
  );

  const value = useMemo(
    () => ({
      sports,
      activities,
      selectedSport,
      selectedSportId,
      isLoading,
      selectSport,
      addSport,
      recordActivity,
      reload,
    }),
    [
      sports,
      activities,
      selectedSport,
      selectedSportId,
      isLoading,
      selectSport,
      addSport,
      recordActivity,
      reload,
    ],
  );

  return (
    <AppStateContext.Provider value={value}>
      {children}
    </AppStateContext.Provider>
  );
};

export const useAppState = (): AppStateValue => {
  const context = useContext(AppStateContext);
  if (!context) {
    throw new Error('useAppState must be used within AppStateProvider');
  }
  return context;
};
