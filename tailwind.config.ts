import theme from "./src/constants/theme";
import type { Config } from "tailwindcss";
import { fontFamily } from "tailwindcss/defaultTheme";

export default {
  darkMode: ["class"],
  prefix: "tw-",
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        manrope: ["var(--font-manrope)", ...fontFamily.sans],
      },
      colors: {
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        chart: {
          "1": "hsl(var(--chart-1))",
          "2": "hsl(var(--chart-2))",
          "3": "hsl(var(--chart-3))",
          "4": "hsl(var(--chart-4))",
          "5": "hsl(var(--chart-5))",
        },
        barqbooks: {
          primary: {
            DEFAULT: theme.primary.default,
            dark: theme.primary.dark,
            light: theme.primary.light,
            emerald: theme.primary.emerald,
            color: theme.primary.color,
            extraLight: theme.primary.extraLight,
            extraExtraLight: theme.primary.extraExtraLight,
            alphaLight: theme.primary.alphaLight,
          },
          success: {
            DEFAULT: theme.success.default,
            light: theme.success.light,
            color: theme.success.color,
          },
          danger: {
            DEFAULT: theme.danger.default,
            light: theme.danger.light,
            dark: theme.danger.dark,
          },
          warning: {
            DEFAULT: theme.warning.default,
            extraLight: theme.warning.extraLight,
            light: theme.warning.light,
            lightGold: theme.warning.lightGold,
            gold: theme.warning.gold,
          },
          secondary: {
            DEFAULT: theme.secondary.default,
            light: theme.secondary.light,
            lightDark: theme.secondary.lightDark,
            extraLight: theme.secondary.extraLight,
            fullLight: theme.secondary.fullLight,
            dark: theme.secondary.dark,
            extraExtraDard: theme.secondary.extraExtraDard,
            extraDark: theme.secondary.extraDark,
            fullDark: theme.secondary.fullDark,
            mateDark: theme.secondary.mateDark,
            charcoalDark: theme.secondary.charcoalDark,
            gunMetal: theme.secondary.gunMetal,
            border: theme.secondary.border,
            color: theme.secondary.color,
            gray: theme.secondary.gray,
            lightGray: theme.secondary.lightGray,
            deepTeal: theme.secondary.deepTeal,
            extraGray: theme.secondary.extraGray,
            softGray: theme.secondary.softGray,
          },
          white: {
            DEFAULT: theme.white.default,
          },
          sky: {
            DEFAULT: theme.sky.default,
            lightSky: theme.sky.lightSky,
          },
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;
