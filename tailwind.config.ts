import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        porcelain: "#F5F3EE",
        ink: "#171310",
        grenat: "#5E1B26",
        "grenat-deep": "#43121B",
        laiton: "#B08D57",
        sable: "#E9E4DA",
        taupe: "#8A7F70",
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        widest2: "0.22em",
      },
    },
  },
  plugins: [],
};

export default config;
