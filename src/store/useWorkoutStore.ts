import { create } from "zustand";

export type WorkoutSet = {
  id: string;
  weight: number;
  reps: number;
  completedAt: number;
};

interface WorkoutState {
  weight: number;
  reps: number;
  completedSets: WorkoutSet[];
  restTimeRemaining: number;
  incrementWeight: () => void;
  decrementWeight: () => void;
  incrementReps: () => void;
  decrementReps: () => void;
  completeSet: () => void;
  decrementRestTime: () => void;
}

function createSetId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

export const useWorkoutStore = create<WorkoutState>((set) => ({
  weight: 20,
  reps: 10,
  completedSets: [],
  restTimeRemaining: 0,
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
  completeSet: () =>
    set((state) => ({
      completedSets: [
        ...state.completedSets,
        {
          id: createSetId(),
          weight: state.weight,
          reps: state.reps,
          completedAt: Date.now(),
        },
      ],
      restTimeRemaining: 60,
    })),
  decrementRestTime: () =>
    set((state) => ({
      restTimeRemaining: Math.max(0, state.restTimeRemaining - 1),
    })),
}));
