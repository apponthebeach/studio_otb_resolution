import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text } from 'react-native';
import { Sport } from '../../domain/entities/Sport';
import { theme } from '../theme/theme';

interface SportSelectorProps {
  sports: Sport[];
  selectedSportId: string;
  onSelect: (sportId: string) => void;
}

export const SportSelector = ({
  sports,
  selectedSportId,
  onSelect,
}: SportSelectorProps) => (
  <ScrollView
    horizontal
    showsHorizontalScrollIndicator={false}
    contentContainerStyle={styles.content}
  >
    {sports.map(sport => {
      const selected = sport.id === selectedSportId;
      return (
        <Pressable
          accessibilityRole="button"
          key={sport.id}
          onPress={() => onSelect(sport.id)}
          style={[styles.chip, selected && styles.selected]}
        >
          <Text style={[styles.label, selected && styles.selectedLabel]}>
            {sport.name}
          </Text>
        </Pressable>
      );
    })}
  </ScrollView>
);

const styles = StyleSheet.create({
  content: {
    gap: theme.spacing.sm,
    paddingVertical: theme.spacing.sm,
  },
  chip: {
    backgroundColor: theme.colors.card,
    borderColor: theme.colors.border,
    borderRadius: 999,
    borderWidth: 1,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
  },
  selected: {
    backgroundColor: theme.colors.primary,
    borderColor: theme.colors.primary,
  },
  label: {
    color: theme.colors.text,
    fontWeight: '600',
  },
  selectedLabel: {
    color: '#FFFFFF',
  },
});
