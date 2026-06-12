// RGBカラーの型定義
interface RGB {
    r: number;
    g: number;
    b: number;
  }
  
  // アニメーションの定数管理
  const ANIMATION_CONFIG = {
    DURATION: 2500, // 片道にかける時間（2500ミリ秒 = 2.5秒）
    START_COLOR: { r: 255, g: 99, b: 71 } as RGB,  // Tomato (#FF6347)
    END_COLOR: { r: 30, g: 144, b: 255 } as RGB,   // DodgerBlue (#1E90FF)
  };
  
  // 線形補間（Lerp）関数：2つの値の間を滑らかに繋ぐ数値を出力
  function lerp(start: number, end: number, amt: number): number {
    return (1 - amt) * start + amt * end;
  }
  
  class ColorAnimator {
    private element: HTMLElement;
    private animationId: number | null = null;
    
    // 時間管理用プロパティ
    private startTime: number | null = null;
    private pausedTimeOffset: number = 0; // 一時停止時の経過時間を保持
    private isForward: boolean = true;
  
    constructor(elementId: string) {
      const target = document.getElementById(elementId);
      if (!target) {
        throw new Error(`要素 (ID: ${elementId}) が見つかりません。`);
      }
      this.element = target;
    }
  
    // アニメーションループ関数（矢印関数で定義して `this` の文脈を固定）
    private loop = (timestamp: number): void => {
      if (this.startTime === null) {
        // 一時停止からの再開を考慮して開始時間を設定
        this.startTime = timestamp - this.pausedTimeOffset;
      }
  
      const elapsed = timestamp - this.startTime;
      
      // 進捗率（0.0 〜 1.0）を計算
      let progress = elapsed / ANIMATION_CONFIG.DURATION;
  
      if (progress >= 1) {
        // 100%に達したら、方向を反転させて時間をリセット
        this.isForward = !this.isForward;
        this.startTime = timestamp;
        progress = 0;
        this.pausedTimeOffset = 0;
      }
  
      // 往路（Start->End）か復路（End->Start）かで実質的な進捗率を判定
      const currentProgress = this.isForward ? progress : 1 - progress;
  
      // RGB各色の補間計算
      const r = Math.round(lerp(ANIMATION_CONFIG.START_COLOR.r, ANIMATION_CONFIG.END_COLOR.r, currentProgress));
      const g = Math.round(lerp(ANIMATION_CONFIG.START_COLOR.g, ANIMATION_CONFIG.END_COLOR.g, currentProgress));
      const b = Math.round(lerp(ANIMATION_CONFIG.START_COLOR.b, ANIMATION_CONFIG.END_COLOR.b, currentProgress));
  
      // DOMへの色反映
      this.element.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;
  
      // ループの継続
      this.animationId = requestAnimationFrame(this.loop);
    };
  
    // アニメーション開始
    public start(): void {
      if (this.animationId !== null) return; // 既に動いている場合は何もしない
      this.animationId = requestAnimationFrame(this.loop);
    }
  
    // アニメーション停止
    public stop(): void {
      if (this.animationId !== null) {
        cancelAnimationFrame(this.animationId);
        this.animationId = null;
  
        // 現在のフレームの経過時間を保存しておき、再開時にカクつかないようにする
        if (this.startTime !== null) {
          // パフォーマンスAPIから現在の高精度タイムスタンプを取得
          const now = performance.now(); 
          this.pausedTimeOffset = now - this.startTime;
        }
        this.startTime = null; // 開始時間をクリア
      }
    }
  }
  
  // --- 初期化とイベントリスナーの登録 ---
  document.addEventListener('DOMContentLoaded', () => {
    try {
      const animator = new ColorAnimator('animation-box');
  
      const startBtn = document.getElementById('btn-start');
      const stopBtn = document.getElementById('btn-stop');
  
      startBtn?.addEventListener('click', () => animator.start());
      stopBtn?.addEventListener('click', () => animator.stop());
  
      // 自動で初期スタート
      animator.start();
  
    } catch (error) {
      console.error(error);
    }
  });