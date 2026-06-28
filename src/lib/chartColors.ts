// Concrete hex values for chart fills/strokes. SVG presentation attributes do
// not resolve CSS var(), so charts must use these directly. Values mirror the
// design tokens in tokens.css.
export const CHART = {
  brandPrimary: "#1B6B3A",
  accent: "#F5A623",
  accentSoft: "#FFF3DC",
  success: "#27AE60",
  warning: "#E67E22",
  destructive: "#C0392B",
  info: "#2980B9",
  scoreRed: "#C0392B",
  scoreOrange: "#E67E22",
  scoreYellow: "#F5A623",
  scoreGreen: "#27AE60",
  grey: "#5C6B73",
  border: "#E2E8E4",
};

// Ordered categorical palette for multi-series charts.
export const CATEGORY_COLORS = [
  "#1B6B3A",
  "#2980B9",
  "#F5A623",
  "#8E44AD",
  "#16A085",
  "#C0392B",
  "#E67E22",
  "#2C3E50",
];
