export type Language = 'ja' | 'en';

export function getLanguage(): Language {
  // Check URL query parameter (for explicit override or testing: ?lang=ja or ?lang=en)
  if (typeof window !== 'undefined' && window.location) {
    const params = new URLSearchParams(window.location.search);
    const langParam = params.get('lang')?.toLowerCase();
    if (langParam === 'ja' || langParam === 'en') {
      return langParam;
    }
  }

  // Detect browser language
  if (typeof navigator !== 'undefined') {
    const browserLang = (
      navigator.language ||
      (navigator.languages && navigator.languages[0]) ||
      ''
    ).toLowerCase();

    if (browserLang.startsWith('ja')) {
      return 'ja';
    }
  }

  // Default to English for all non-Japanese browsers
  return 'en';
}

export const currentLang: Language = getLanguage();

export const translations = {
  docTitle: {
    ja: "Bubblin' - パズルボブル風パズルゲーム",
    en: "Bubblin' - Retro Arcade Bubble Shooter"
  },
  // Audio Controls
  bgmBtnTitle: {
    ja: 'BGM 切替',
    en: 'Toggle BGM'
  },
  seBtnTitle: {
    ja: 'SE 切替',
    en: 'Toggle Sound Effects'
  },
  bgmOn: {
    ja: 'BGM ON',
    en: 'BGM ON'
  },
  bgmOff: {
    ja: 'BGM OFF',
    en: 'BGM OFF'
  },
  seOn: {
    ja: 'SE ON',
    en: 'SE ON'
  },
  seOff: {
    ja: 'SE OFF',
    en: 'SE OFF'
  },
  // Controls panel
  swapBtnTitle: {
    ja: 'バブルを交代 (↑キー / Wキー)',
    en: 'Swap bubble (Up arrow / W key)'
  },
  swapBtnText: {
    ja: 'SWAP',
    en: 'SWAP'
  },
  // Title Modal
  titleSubtitle: {
    ja: 'Bubble Pop Arcade Puzzle',
    en: 'Retro Pop Bubble Shooter'
  },
  instructionsTitle: {
    ja: 'ルール & 操作方法',
    en: 'How to Play & Rules'
  },
  rules: {
    ja: [
      '<strong>照準</strong>: 画面を左右にスワイプ (PCでは左右キー/マウス) で狙いを定める',
      '<strong>発射</strong>: 画面をタップ (PCではスペースキー/クリック) でバブルを射出',
      '<strong>マッチ3</strong>: 同じ色のバブルを3つ以上つなげると爽快ポップ！',
      '<strong>大量落下</strong>: 天井から切り離されたバブルはまとめて落下して高得点！',
      '<strong>天井降下</strong>: 発射を続けると天井が下がります。デッドラインを超えるとゲームオーバー！'
    ],
    en: [
      '<strong>Aim</strong>: Swipe left/right on the screen (or Left/Right keys / Mouse)',
      '<strong>Launch</strong>: Tap the screen (or Spacebar / Click) to shoot',
      '<strong>Match 3</strong>: Connect 3 or more bubbles of the same color to pop!',
      '<strong>Mass Drop</strong>: Sever clusters from the ceiling for massive bonus points!',
      '<strong>Ceiling Drop</strong>: The ceiling drops on missed shots. Don\'t cross the deadline!'
    ]
  },
  startGameBtn: {
    ja: 'GAME START',
    en: 'GAME START'
  },
  // Stage Clear Modal
  stageClearedSuffix: {
    ja: ' CLEARED!',
    en: ' CLEARED!'
  },
  allStagesClearedTitle: {
    ja: 'ALL 30 STAGES CLEARED! 🏆',
    en: 'ALL 30 STAGES CLEARED! 🏆'
  },
  clearCheerNormal: {
    ja: 'EXCELLENT! 素晴らしいプレイ！',
    en: 'EXCELLENT! Outstanding shot!'
  },
  clearCheerFinal: {
    ja: 'CONGRATULATIONS! 全30ステージ完全制覇！お見事です！',
    en: 'CONGRATULATIONS! All 30 stages cleared! Incredible mastery!'
  },
  nextStageBtn: {
    ja: 'NEXT STAGE ➔',
    en: 'NEXT STAGE ➔'
  },
  timeLimitNotice: {
    ja: '⏱ 次のステージから、各ステージに90秒の時間制限がつきます！',
    en: '⏱ From the next stage on, every stage has a 90-second time limit!'
  },
  timeLimitBannerSub: {
    ja: 'ここからは90秒以内にクリア！',
    en: 'Clear each stage within 90 seconds!'
  },
  loopModeBtn: {
    ja: 'LOOP MODE (★難易度UP) ➔',
    en: 'LOOP MODE (★Harder) ➔'
  },
  // Game Over Modal
  gameOverTitle: {
    ja: 'GAME OVER',
    en: 'GAME OVER'
  },
  gameOverSub: {
    ja: 'バブルがデッドラインを超えてしまいました！',
    en: 'The bubbles crossed the deadline!'
  },
  gameOverTimeUpSub: {
    ja: '時間切れ！制限時間内にクリアできませんでした。',
    en: "Time's up! The stage wasn't cleared in time."
  },
  restartBtn: {
    ja: 'TRY AGAIN 🔄',
    en: 'TRY AGAIN 🔄'
  },
  // Multiplayer Modal
  multiModalTitle: {
    ja: '2人同時プレイ',
    en: '2 PLAYERS'
  },
  multiSubText: {
    ja: 'モードを選択して参加してください',
    en: 'Select mode and join the game'
  },
  modeVersusName: {
    ja: '対戦モード',
    en: 'Versus Mode'
  },
  modeVersusDesc: {
    ja: '左右2画面・スコア＆お邪魔競争',
    en: 'Dual screen • Score & attacks'
  },
  modeCoopName: {
    ja: '協力モード',
    en: 'Co-op Mode'
  },
  modeCoopDesc: {
    ja: '1画面2連装砲台・共同クリア',
    en: 'Shared screen • Dual cannons'
  },
  playerNameLabel: {
    ja: 'プレイヤー名:',
    en: 'Player Name:'
  },
  roomCodeLabel: {
    ja: 'ROOM CODE (ルームコード):',
    en: 'ROOM CODE:'
  },
  refreshCodeBtn: {
    ja: '🎲 再生成',
    en: '🎲 New'
  },
  startMultiBtn: {
    ja: '🎮 参加する',
    en: '🎮 Join Game'
  },
  local2pBtn: {
    ja: '🖥️ 1台のPCで2人プレイ (オフライン対戦/協力)',
    en: '🖥️ 2 Players on 1 PC (Offline Local)'
  },
  waitingText: {
    ja: '対戦相手の参加を待っています...',
    en: 'Waiting for opponent to join...'
  },
  waitingCopyBtn: {
    ja: '📋 招待リンクをコピー',
    en: '📋 Copy Invite Link'
  },
  cancelRoomBtn: {
    ja: '✕ キャンセル',
    en: '✕ Cancel'
  }
};

export function applyStaticTranslations(lang: Language = currentLang): void {
  if (typeof document === 'undefined') return;

  // HTML lang attribute
  document.documentElement.lang = lang;

  // Title
  document.title = translations.docTitle[lang];

  // Bottom controls
  const swapBtn = document.getElementById('swap-btn');
  if (swapBtn) {
    swapBtn.title = translations.swapBtnTitle[lang];
    const textEl = swapBtn.querySelector('.btn-text');
    if (textEl) textEl.textContent = translations.swapBtnText[lang];
  }

  // Title Modal
  const subtitle = document.querySelector('#title-modal .subtitle');
  if (subtitle) subtitle.textContent = translations.titleSubtitle[lang];

  const instructionsH3 = document.querySelector('.instructions-box h3');
  if (instructionsH3) instructionsH3.textContent = translations.instructionsTitle[lang];

  const instructionsUl = document.querySelector('.instructions-box ul');
  if (instructionsUl) {
    instructionsUl.innerHTML = translations.rules[lang]
      .map((item) => `<li>${item}</li>`)
      .join('');
  }

  const startBtn = document.getElementById('start-game-btn');
  if (startBtn) startBtn.textContent = translations.startGameBtn[lang];

  // Game Over Modal subtext
  const gameOverSub = document.querySelector('.gameover-sub');
  if (gameOverSub) gameOverSub.textContent = translations.gameOverSub[lang];

  const restartBtn = document.getElementById('restart-btn');
  if (restartBtn) restartBtn.textContent = translations.restartBtn[lang];

  // Multiplayer Modal static labels
  const multiModalH2 = document.querySelector('#multiplayer-modal h2');
  if (multiModalH2) multiModalH2.textContent = translations.multiModalTitle[lang];

  const multiSub = document.getElementById('multi-sub-text');
  if (multiSub) multiSub.textContent = translations.multiSubText[lang];

  const vsName = document.querySelector('#mode-tab-versus .mode-name');
  if (vsName) vsName.textContent = translations.modeVersusName[lang];

  const vsDesc = document.querySelector('#mode-tab-versus .mode-desc');
  if (vsDesc) vsDesc.textContent = translations.modeVersusDesc[lang];

  const coopName = document.querySelector('#mode-tab-coop .mode-name');
  if (coopName) coopName.textContent = translations.modeCoopName[lang];

  const coopDesc = document.querySelector('#mode-tab-coop .mode-desc');
  if (coopDesc) coopDesc.textContent = translations.modeCoopDesc[lang];

  const pNameLabel = document.querySelector('label[for="player-name-input"]');
  if (pNameLabel) pNameLabel.textContent = translations.playerNameLabel[lang];

  const rCodeLabel = document.querySelector('label[for="room-code-input"]');
  if (rCodeLabel) rCodeLabel.textContent = translations.roomCodeLabel[lang];

  const refreshBtn = document.getElementById('refresh-room-code-btn');
  if (refreshBtn) refreshBtn.textContent = translations.refreshCodeBtn[lang];

  const startMultiBtn = document.getElementById('start-multi-btn');
  if (startMultiBtn) startMultiBtn.textContent = translations.startMultiBtn[lang];

  const local2pBtn = document.getElementById('local-2p-btn');
  if (local2pBtn) local2pBtn.textContent = translations.local2pBtn[lang];

  const waitingText = document.querySelector('.waiting-text');
  if (waitingText) waitingText.textContent = translations.waitingText[lang];

  const copyUrlBtn = document.getElementById('waiting-copy-url-btn');
  if (copyUrlBtn) copyUrlBtn.textContent = translations.waitingCopyBtn[lang];

  const cancelRoomBtn = document.getElementById('cancel-room-btn');
  if (cancelRoomBtn) cancelRoomBtn.textContent = translations.cancelRoomBtn[lang];
}
