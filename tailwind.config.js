import colors from "tailwindcss/colors";

/**
 * Syncetra light theme — white + orange + yellow.
 *
 * The app's components were written against a dark palette (e.g. `bg-slate-900`,
 * `text-slate-100`, `text-emerald-300`, `bg-emerald-900/30`). Instead of rewriting
 * thousands of class names, the palette itself is re-mapped for a light UI:
 *
 *  • slate  → warm neutral scale, INVERTED (900/950 = page, 800 = card, 100–300 = ink)
 *  • accent families → "light-adapted": text steps (50–400) become dark enough to
 *    read on white, solid steps (500–700) stay vivid, dark-tint steps (800–950)
 *    become soft pastel tints.
 *  • emerald / teal / cyan  → brand orange
 *  • indigo / violet / purple / fuchsia → amber / yellow
 */

// Light-adapt a Tailwind colour family for use on a white surface.
const adapt = (c) => ({
  50: c[900],
  100: c[900],
  200: c[800],
  300: c[700],
  400: c[600],
  500: c[500],
  600: c[600],
  700: c[700],
  800: c[100],
  900: c[50],
  950: c[50],
});

// Brand orange — slightly warmer / richer than the stock Tailwind orange.
const brandOrange = {
  ...colors.orange,
  500: "#f97316",
  600: "#ea580c",
  700: "#c2410c",
};

// Warm neutral, inverted for a light UI (names kept so existing classes still work).
const slate = {
  50: "#1c1917",
  100: "#1f1a15",
  200: "#2b241d",
  300: "#463d33",
  400: "#6b6054",
  500: "#8a7e70",
  600: "#d3b08c", // borders / faint text (peach)
  700: "#ecd5bb", // raised fills, borders (peach)
  800: "#ffffff", // cards
  900: "#fffdf9", // page
  950: "#fffcf7", // inset / inputs
};

/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        alarm: {
          red: "#dc2626",
          dark: "#fff3e0",
        },
        slate,
        // brand accents
        orange: adapt(brandOrange),
        amber: adapt(colors.amber),
        yellow: adapt(colors.yellow),
        emerald: adapt(brandOrange),
        teal: adapt(brandOrange),
        cyan: adapt(brandOrange),
        indigo: adapt(colors.amber),
        violet: adapt(colors.amber),
        purple: adapt(colors.amber),
        fuchsia: adapt(colors.yellow),
        // semantic colours (kept distinct)
        red: adapt(colors.red),
        rose: adapt(colors.rose),
        green: adapt(colors.green),
        blue: adapt(colors.blue),
        sky: adapt(colors.yellow),
      },
      fontFamily: {
        sans: ['"Inter"', "ui-sans-serif", "system-ui", "-apple-system", '"Segoe UI"', "Roboto", "sans-serif"],
      },
    },
  },
  plugins: [],
};
