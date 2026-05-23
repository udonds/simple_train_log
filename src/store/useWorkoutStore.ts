import { create } from "zustand";

interface WorkoutState {
  weight: number;
  reps: number;
  incrementWeight: () => void;
  decrementWeight: () => void;
  incrementReps: () => void;
  decrementReps: () => void;
}

export const useWorkoutStore = create<WorkoutState>((set) => ({
  weight: 20,
  reps: 10,
  incrementWeight: () =>
    set((state) => ({
      weight: state.weight + 2.5,
    })),
  decrementWeight: () =>
    set((state) => ({
      weight: Math.max(0, state.weight - 2.5),
    })),
  incrementReps: () =>
    set((state) => ({
      reps: state.reps + 1,
    })),
  decrementReps: () =>
    set((state) => ({
      reps: Math.max(0, state.reps - 1),
    })),
}));
