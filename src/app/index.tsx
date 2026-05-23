import { Pressable, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { GiantStepper } from "@/components/ui/GiantStepper";
import { useRestTimer } from "@/hooks/useRestTimer";
import { useWorkoutStore } from "@/store/useWorkoutStore";
import { triggerSuccessHaptic } from "@/utils/haptics";

const EXERCISE_NAME = "バーベル・ベンチプレス";

function formatValue(value: number): string {
  return Number.isInteger(value) ? String(value) : value.toFixed(1);
}

export default function ActiveWorkoutScreen() {
  useRestTimer();

  const weight = useWorkoutStore((s) => s.weight);
  const reps = useWorkoutStore((s) => s.reps);
  const completedSets = useWorkoutStore((s) => s.completedSets);
  const restTimeRemaining = useWorkoutStore((s) => s.restTimeRemaining);
  const incrementWeight = useWorkoutStore((s) => s.incrementWeight);
  const decrementWeight = useWorkoutStore((s) => s.decrementWeight);
  const incrementReps = useWorkoutStore((s) => s.incrementReps);
  const decrementReps = useWorkoutStore((s) => s.decrementReps);
  const completeSet = useWorkoutStore((s) => s.completeSet);

  const handleSetComplete = () => {
    completeSet();
    void triggerSuccessHaptic();
  };

  const isResting = restTimeRemaining > 0;

  return (
    <SafeAreaView className="flex-1 bg-slate-900" edges={["top", "bottom"]}>
      <View className="flex-1 px-4 pb-4">
        <View className="pt-6 pb-2">
          <Text className="text-center text-3xl font-black text-white">
            {EXERCISE_NAME}
          </Text>
        </View>

        {completedSets.length > 0 && (
          <View className="mb-3 gap-1 rounded-2xl bg-slate-800/80 px-4 py-3">
            {completedSets.map((set, index) => (
              <Text
                key={set.id}
                className="text-base text-slate-200"
                accessibilityLabel={`${index + 1}セット目: ${formatValue(set.weight)}キログラム ${set.reps}回`}
              >
                {index + 1}セット目: {formatValue(set.weight)}kg × {set.reps}回
              </Text>
            ))}
          </View>
        )}

        {isResting && (
          <View
            className="mb-4 items-center rounded-2xl border-2 border-amber-400/60 bg-amber-500/15 px-4 py-5"
            accessibilityLiveRegion="polite"
            accessibilityLabel={`休憩中、残り${restTimeRemaining}秒`}
          >
            <Text className="text-lg font-semibold text-amber-300">休憩中</Text>
            <Text className="text-5xl font-black text-amber-400">
              {restTimeRemaining}秒
            </Text>
          </View>
        )}

        <View className="flex-1 justify-center gap-10">
          <GiantStepper
            label="重量 (kg)"
            value={weight}
            onIncrement={incrementWeight}
            onDecrement={decrementWeight}
          />
          <GiantStepper
            label="回数"
            value={reps}
            onIncrement={incrementReps}
            onDecrement={decrementReps}
          />
        </View>

        <Pressable
          accessibilityLabel="セット完了"
          accessibilityRole="button"
          onPress={handleSetComplete}
          className="min-h-[80px] w-full items-center justify-center rounded-2xl bg-orange-500 active:bg-orange-400"
        >
          <Text className="text-2xl font-black text-white">セット完了</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}
