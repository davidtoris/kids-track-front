const CATEGORY_LABELS_ES: Record<string, string> = {
  home: 'Hogar',
  routine: 'Rutina',
  school: 'Escuela',
  emotional: 'Emocional',
  health: 'Salud',
  system: 'Sistema',
  reward: 'Premio',
};

export function getCategoryLabel(category?: string): string {
  if (!category) return 'General';
  return CATEGORY_LABELS_ES[category.toLowerCase()] || category;
}

export const HABIT_CATEGORY_OPTIONS: { id: string; label: string }[] = [
  { id: 'all', label: 'Todas' },
  { id: 'school', label: 'Escuela' },
  { id: 'home', label: 'Hogar' },
  { id: 'routine', label: 'Rutina' },
  { id: 'emotional', label: 'Emocional' },
  { id: 'health', label: 'Salud' },
];
