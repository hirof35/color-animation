# 🌈 TypeScript Color Animation (Vanilla TS)

TypeScript を使用して、端末のフレームレート（リフレッシュレート）に依存しない、高精度で滑らかなカラーアニメーションを実装したプロジェクトです。

外部のアニメーションライブラリ（GSAP 等）を使用せず、ブラウザの標準 API のみで記述されています。
<img width="868" height="923" alt="スクリーンショット 2026-06-13 082218" src="https://github.com/user-attachments/assets/90027c17-8ef5-4ffa-a602-375932aca48f" />

## ✨ 主な機能と特徴

- **時間ベースのアニメーション (Timestamp Control)**
  `requestAnimationFrame` が提供するタイムスタンプを使用。60Hz や 120Hz など、ユーザーのディスプレイ環境に関わらず常に一定の速度（2.5 秒で片道）で色が変化します。
- **線形補間 (Lerp: Linear Interpolation)**
  始点（Tomato）と終点（DodgerBlue）の RGB 値を数式で滑らかに補間し、美しいグラデーションの変化を表現しています。
- **ミリ秒単位の一時停止・再開ロジック**
  「ストップ」を押した瞬間の経過時間を保持。再開時に色がジャンプ（瞬間移動）することなく、止まったその瞬間の色から滑らかにアニメーションを再開します。
- **型安全な設計 (TypeScript)**
  DOM 要素の取得や状態管理をクラス（`ColorAnimator`）としてカプセル化し、堅牢で再利用性の高いコード設計を行っています。

## 📁 フォルダ構成

```text
color-animation/
├── index.html          # UI（ボックス、コントロールボタン）
├── style.css           # スタイリング（Flexboxによる中央配置）
├── app.ts              # TypeScript ソースコード（メインロジック）
├── tsconfig.json       # TypeScript コンパイル設定
├── package.json        # 開発スクリプトの管理
└── dist/
    └── app.js          # 自動生成された JavaScript（ES モジュール形式）
🚀 開発環境の起動方法
プロジェクトを実行、またはコードを編集する場合は以下の手順を行います。

1. 依存関係の準備
プロジェクトのルートディレクトリで、必要な開発ツール一式を確認します。

Bash
# 必要に応じて（初めて環境構築する場合）
npm install
2. コンパイルと自動監視（ウォッチモード）の起動
TypeScript ファイルを監視し、変更を保存するたびに自動で JavaScript へ変換します。

Bash
npm run dev
ターミナルに Starting compilation in watch mode... と表示されれば成功です。

3. ブラウザで確認
index.html をブラウザで直接開くか、Live Server などのローカルサーバーを用いて起動してください。

🛠️ 技術スタック
Language: TypeScript

Module System: ESNext (ES Modules)

API: requestAnimationFrame, performance.now()
