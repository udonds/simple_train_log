import { useEffect } from "react";

import { useWorkoutStore } from "@/store/useWorkoutStore";

export function useRestTimer(): void {
  const restTimeRemaining = useWorkoutStore((s) => s.restTimeRemaining);
  const decrementRestTime = useWorkoutStore((s) => s.decrementRestTime);

  useEffect(() => {
    if (restTimeRemaining <= 0) {
      return;
    }

    const intervalId = setInterval(() => {
      decrementRestTime();
    }, 1000);

    return () => clearInterval(intervalId);
  }, [restTimeRemaining, decrementRestTime]);
}
