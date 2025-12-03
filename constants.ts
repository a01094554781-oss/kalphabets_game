import { Jamo } from './types';

// Korean Unicode Logic Constants
export const HANGEUL_BASE = 0xAC00;
export const INITIAL_BASE = 0x1100;
export const MEDIAL_BASE = 0x1161;
export const FINAL_BASE = 0x11A7;

export const INITIALS = [
  'ㄱ', 'ㄲ', 'ㄴ', 'ㄷ', 'ㄸ', 'ㄹ', 'ㅁ', 'ㅂ', 'ㅃ', 'ㅅ', 'ㅆ', 'ㅇ', 'ㅈ', 'ㅉ', 'ㅊ', 'ㅋ', 'ㅌ', 'ㅍ', 'ㅎ'
];

export const MEDIALS = [
  'ㅏ', 'ㅐ', 'ㅑ', 'ㅒ', 'ㅓ', 'ㅔ', 'ㅕ', 'ㅖ', 'ㅗ', 'ㅘ', 'ㅙ', 'ㅚ', 'ㅛ', 'ㅜ', 'ㅝ', 'ㅞ', 'ㅟ', 'ㅠ', 'ㅡ', 'ㅢ', 'ㅣ'
];

export const FINALS = [
  '', 'ㄱ', 'ㄲ', 'ㄳ', 'ㄴ', 'ㄵ', 'ㄶ', 'ㄷ', 'ㄹ', 'ㄺ', 'ㄻ', 'ㄼ', 'ㄽ', 'ㄾ', 'ㄿ', 'ㅀ', 'ㅁ', 'ㅂ', 'ㅄ', 'ㅅ', 'ㅆ', 'ㅇ', 'ㅈ', 'ㅊ', 'ㅋ', 'ㅌ', 'ㅍ', 'ㅎ'
];

// Helper to display friendly names or grouping if needed
export const JAMO_DISPLAY_MAP: Record<string, string> = {
  'ㄱ': 'G/K', 'ㄴ': 'N', 'ㄷ': 'D', 'ㄹ': 'R/L', 'ㅁ': 'M', 'ㅂ': 'B', 'ㅅ': 'S', 'ㅇ': 'Ng/-', 'ㅈ': 'J', 'ㅊ': 'Ch', 'ㅋ': 'K', 'ㅌ': 'T', 'ㅍ': 'P', 'ㅎ': 'H',
  'ㅏ': 'A', 'ㅑ': 'Ya', 'ㅓ': 'Eo', 'ㅕ': 'Yeo', 'ㅗ': 'O', 'ㅛ': 'Yo', 'ㅜ': 'U', 'ㅠ': 'Yu', 'ㅡ': 'Eu', 'ㅣ': 'I'
};

export const TRANSLATIONS = {
  en: {
    title: "Hangeul Kwaja",
    subtitle: "Korean Bakery",
    desc: "Bake tasty Korean words!",
    start: "Start Baking",
    difficulty: "Difficulty",
    mode: "Game Mode",
    relaxed: "Relaxed",
    blitz: "Blitz (Timer)",
    target: "Order",
    tray: "Baking Tray",
    clear: "Clear",
    bake: "Bake!",
    success: "Delicious!",
    failure: "Burnt!",
    next: "Bake Another",
    menu: "Menu",
    loading: "Preheating Oven...",
    initial: "Start",
    medial: "Middle",
    final: "End",
    empty: "Empty",
    selectLang: "Language",
    hint_easy: "Simple words",
    hint_medium: "Common words",
    hint_hard: "Complex words",
  },
  ko: {
    title: "한글 과자",
    subtitle: "단어 베이커리",
    desc: "맛있는 한글 단어를 구워보세요!",
    start: "굽기 시작",
    difficulty: "난이도",
    mode: "게임 모드",
    relaxed: "여유롭게",
    blitz: "타임어택",
    target: "주문",
    tray: "쿠키 트레이",
    clear: "지우기",
    bake: "굽기!",
    success: "맛있어요!",
    failure: "탔어요!",
    next: "다음 단어",
    menu: "메뉴",
    loading: "오븐 예열 중...",
    initial: "초성",
    medial: "중성",
    final: "종성",
    empty: "없음",
    selectLang: "언어",
    hint_easy: "쉬운 단어",
    hint_medium: "보통 단어",
    hint_hard: "어려운 단어",
  },
  es: {
    title: "Galletas Hangeul",
    subtitle: "Panadería Coreana",
    desc: "¡Hornea palabras coreanas!",
    start: "Hornear",
    difficulty: "Dificultad",
    mode: "Modo de Juego",
    relaxed: "Relajado",
    blitz: "Bombardeo",
    target: "Orden",
    tray: "Bandeja",
    clear: "Borrar",
    bake: "¡Hornear!",
    success: "¡Delicioso!",
    failure: "¡Quemado!",
    next: "Otra vez",
    menu: "Menú",
    loading: "Calentando...",
    initial: "Inicio",
    medial: "Medio",
    final: "Final",
    empty: "Vacío",
    selectLang: "Idioma",
    hint_easy: "Palabras simples",
    hint_medium: "Palabras comunes",
    hint_hard: "Palabras complejas",
  },
  ja: {
    title: "ハングルお菓子",
    subtitle: "韓国語ベーカリー",
    desc: "おいしい韓国語を焼こう！",
    start: "スタート",
    difficulty: "難易度",
    mode: "ゲームモード",
    relaxed: "リラックス",
    blitz: "タイムアタック",
    target: "注文",
    tray: "トレイ",
    clear: "クリア",
    bake: "焼く！",
    success: "おいしい！",
    failure: "焦げた！",
    next: "次の単語",
    menu: "メニュー",
    loading: "予熱中...",
    initial: "初声",
    medial: "中声",
    final: "終声",
    empty: "なし",
    selectLang: "言語",
    hint_easy: "簡単な単語",
    hint_medium: "普通の単語",
    hint_hard: "難しい単語",
  }
};
