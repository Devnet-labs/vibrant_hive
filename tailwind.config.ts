import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        hive: {
          50: "#eef6ff",
          100: "#d9eaff",
          200: "#bcdcff",
          300: "#8cc6ff",
          400: "#54a6ff",
          500: "#2b85f7",
          600: "#1a66e0",
          700: "#1751b8",
          800: "#163f8c",
          900: "#0f2a5f",
          950: "#0a1b3d",
        },
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "hive-gradient":
          "linear-gradient(135deg, #0a1b3d 0%, #1751b8 50%, #54a6ff 100%)",
        "hive-soft":
          "radial-gradient(1200px 600px at 20% -10%, #d9eaff 0%, transparent 60%), radial-gradient(900px 500px at 100% 0%, #bcdcff 0%, transparent 55%)",
      },
      boxShadow: {
        hive: "0 10px 40px -10px rgba(23, 81, 184, 0.35)",
      },
    },
  },
  plugins: [],
};
export default config;
