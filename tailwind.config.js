/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#0F766E",
        "primary-light": "#14B8A6",
        cta: "#0369A1",
        "cta-hover": "#0284C7",
        bg: "#F0FDFA",
        "bg-white": "#FFFFFF",
        text: "#134E4A",
        "text-muted": "#475569",
        border: "#D1D5DB",
        "section-alt": "#F8FAFC",
      },
      fontFamily: {
        heading: ['"Lexend"', "sans-serif"],
        body: ['"Source Sans 3"', "sans-serif"],
      },
    },
  },
  plugins: [],
};
