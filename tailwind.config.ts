import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          bg: "#111418",
          surface: "#1C2128",
          accent: "#F5C518",
        },
        danger: "#E53E3E",
        success: "#38A169",
        warning: "#DD6B20",
        text: {
          primary: "#F0F0F0",
          muted: "#8B949E",
        },
      },
      fontFamily: {
        display: ["Bebas Neue", "sans-serif"],
        mono: ["IBM Plex Mono", "monospace"],
        body: ["DM Sans", "sans-serif"],
      },
      borderRadius: {
        DEFAULT: "4px",
      },
      boxShadow: {
        "hard": "2px 2px 0px 0px rgba(0, 0, 0, 0.5)",
      },
    },
  },
  plugins: [],
};

export default config;
