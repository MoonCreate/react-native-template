import nativewind from "nativewind/preset";

/** @type {import('tailwindcss').Config} */
export default {
  // NOTE: Update this to include the paths to all files that contain Nativewind classes.
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  presets: [nativewind],
  theme: {
    extend: {
      colors: {
        "skbw": "#FCF0E3",
        "skpurple": "#6A88F8",
        "skyellow": "#FCD343"
      }
    },
  },
  plugins: [],
}