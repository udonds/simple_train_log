import * as Haptics from "expo-haptics";

export async function triggerLightHaptic(): Promise<void> {
  await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
}

export async function triggerSuccessHaptic(): Promise<void> {
  await Haptics.notificationAsync(
    Haptics.NotificationFeedbackType.Success,
  );
}
