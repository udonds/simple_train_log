# 筋トレ記録アプリ（ワークアウト記録 UI プロトタイプ）

React Native (Expo / Expo Router) + TypeScript + NativeWind + Zustand + expo-haptics で構築した、Fat Finger 対策版ワークアウト記録画面の MVP です。

## 必要なパッケージ

初回セットアップ時に以下をインストールしてください（`package.json` に記載済み）:

- `expo-router`, `expo-linking`, `expo-constants`, `expo-splash-screen`
- `expo-haptics`
- `zustand`
- `nativewind`, `tailwindcss`
- `react-native-reanimated`, `react-native-safe-area-context`, `react-native-screens`

```bash
npm install
npx expo install expo-router expo-linking expo-constants expo-splash-screen expo-haptics react-native-reanimated react-native-safe-area-context react-native-screens
```

## 起動方法

```bash
npm start
# iOS シミュレータ
npm run ios
# Android エミュレータ
npm run android
```

> **注意**: プロジェクトが Google ドライブ上にある場合、`npm install` が失敗することがあります。その場合はローカルディスク（例: `C:\dev\04_training_memo`）にコピーしてから実行してください。

## プロジェクト構成

| パス | 説明 |
|------|------|
| `src/store/useWorkoutStore.ts` | 重量・回数の Zustand ストア |
| `src/utils/haptics.ts` | 触覚フィードバックヘルパー |
| `src/components/ui/GiantStepper.tsx` | 巨大 +/- ステッパー |
| `src/app/index.tsx` | ワークアウト記録メイン画面 |
