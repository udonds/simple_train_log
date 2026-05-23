import { Pressable, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { GiantStepper } from "@/components/ui/GiantStepper";
import { useWorkoutStore } from "@/store/useWorkoutStore";
import { triggerSuccessHaptic } from "@/utils/haptics";

const EXERCISE_NAME = "バーベル・ベンチプレス";

export default function ActiveWorkoutScreen() {
  const weight = useWorkoutStore((s) => s.weight);
  const reps = useWorkoutStore((s) => s.reps);
  const incrementWeight = useWorkoutStore((s) => s.incrementWeight);
  const decrementWeight = useWorkoutStore((s) => s.decrementWeight);
  const incrementReps = useWorkoutStore((s) => s.incrementReps);
  const decrementReps = useWorkoutStore((s) => s.decrementReps);

  const handleSetComplete = () => {
    void triggerSuccessHaptic();
    // MVP: セット完了の記録ロジックは今後のフェーズで実装
  };

  return (
    <SafeAreaView className="flex-1 bg-slate-900" edges={["top", "bottom"]}>
      <View className="flex-1 px-4 pb-4">
        <View className="py-6">
          <Text className="text-center text-3xl font-black text-white">
            {EXERCISE_NAME}
          </Text>
        </View>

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
