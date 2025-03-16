import type { Config } from "tailwindcss";

export default {
  plugins: [require("@tailwindcss/aspect-ratio")],

  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        colormidnight: "#121063",
      },
      height: {
      // '36': '36rem', // 128 = 32rem (512px)
      // '14': '15rem', // 144 = 36rem (576px)
      // '12': '12rem', // 144 = 36rem (576px)
      // '10': '10rem', // 144 = 36rem (576px)
      // '9': '9rem', // 144 = 36rem (576px)
      // '8': '8rem', // 144 = 36rem (576px)
      // '7': '7rem', // 144 = 36rem (576px)
      // '6': '6rem', // 144 = 36rem (576px)
      // '5': '5rem', // 144 = 36rem (576px)

      // '200px': '200px', // Custom 200px height
      // '450px': '450px', // Custom 450px height
    },
    
    },
  },
 
} satisfies Config;
