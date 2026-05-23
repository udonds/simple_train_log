import { Pressable, Text, View } from "react-native";

import { triggerLightHaptic } from "@/utils/haptics";

type GiantStepperProps = {
  label: string;
  value: number;
  onIncrement: () => void;
  onDecrement: () => void;
};

function formatValue(value: number): string {
  return Number.isInteger(value) ? String(value) : value.toFixed(1);
}

export function GiantStepper({
  label,
  value,
  onIncrement,
  onDecrement,
}: GiantStepperProps) {
  const handleIncrement = () => {
    void triggerLightHaptic();
    onIncrement();
  };

  const handleDecrement = () => {
    void triggerLightHaptic();
    onDecrement();
  };

  return (
    <View className="w-full gap-3">
      <Text className="text-center text-lg font-semibold text-slate-300">
        {label}
      </Text>
      <View className="w-full flex-row items-stretch gap-2">
        <Pressable
          accessibilityLabel={`${label}を減らす`}
          accessibilityRole="button"
          onPress={handleDecrement}
          className="min-h-[120px] flex-1 items-center justify-center rounded-2xl bg-slate-700 active:bg-slate-600"
        >
          <Text className="text-6xl font-bold leading-none text-white">−</Text>
        </Pressable>

        <View className="min-h-[120px] min-w-[100px] flex-[1.2] items-center justify-center rounded-2xl border-2 border-slate-600 bg-slate-800 px-2">
          <Text className="text-5xl font-black text-emerald-400">
            {formatValue(value)}
          </Text>
        </View>

        <Pressable
          accessibilityLabel={`${label}を増やす`}
          accessibilityRole="button"
          onPress={handleIncrement}
          className="min-h-[120px] flex-1 items-center justify-center rounded-2xl bg-emerald-600 active:bg-emerald-500"
        >
          <Text className="text-6xl font-bold leading-none text-white">+</Text>
        </Pressable>
      </View>
    </View>
  );
}
