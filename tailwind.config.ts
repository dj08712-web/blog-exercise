import type { Config } from "tailwindcss";
import typography from "@tailwindcss/typography";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          50: "#f7f5f2",
          100: "#ebe6df",
          200: "#d6cdc0",
          700: "#3d3429",
          800: "#2a231c",
          900: "#1a1612",
        },
        accent: {
          DEFAULT: "#c45c26",
          soft: "#f3e0d4",
        },
      },
      fontFamily: {
        sans: [
          "Pretendard",
          "Apple SD Gothic Neo",
          "Malgun Gothic",
          "sans-serif",
        ],
        serif: ["Georgia", "Times New Roman", "serif"],
      },
    },
  },
  plugins: [typography],
};

export default config;
