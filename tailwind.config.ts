import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        ballpark: {
          night: "#071013",
          grass: "#135943",
          chalk: "#f3f5f0",
          warning: "#f2b84b"
        }
      }
    }
  },
  plugins: []
};

export default config;
