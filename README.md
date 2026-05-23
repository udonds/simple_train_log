# 筋トレ記録アプリ（ワークアウト記録 UI プロトタイプ）

React Native (Expo / Expo Router) + TypeScript + NativeWind + Zustand + expo-haptics で構築した、Fat Finger 対策版ワークアウト記録画面の MVP です。

## 必要なパッケージ

`package.json` に記載済みです。初回セットアップ:

```bash
npm install
npx expo install babel-preset-expo expo-router expo-linking expo-constants expo-splash-screen expo-haptics react-native-reanimated react-native-safe-area-context react-native-screens react-native-worklets
npm install zustand nativewind tailwindcss@3.4.17 --legacy-peer-deps
```

## 起動方法

```bash
npm start
# iOS シミュレータ
npm run ios
# Android エミュレータ
npm run android
```

> **注意**: プロジェクトが Google ドライブ (`G:\マイドライブ\...`) 上にある場合、`npm install` が `EBADF` / `EPERM` で失敗することがあります。その場合はローカルディスク（例: `C:\dev\04_training_memo`）にコピーしてから実行してください。

## プロジェクト構成

| パス | 説明 |
|------|------|
| `src/store/useWorkoutStore.ts` | 重量・回数の Zustand ストア（オンメモリ） |
| `src/utils/haptics.ts` | 触覚フィードバックヘルパー |
| `src/components/ui/GiantStepper.tsx` | 巨大 +/- ステッパー |
| `src/app/index.tsx` | ワークアウト記録メイン画面 |

## Git 履歴

1. `Initial commit` — Expo blank TypeScript テンプレート
2. `feat: ワークアウト記録UI（Fat Finger対策版）プロトタイプを実装`
