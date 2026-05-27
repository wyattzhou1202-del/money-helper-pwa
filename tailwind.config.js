export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        surface: "#fbfcff",
        border: "#e8ebf1",
        accent: "#1fb56e",
        graysoft: "#7f8a9d"
      },
      boxShadow: {
        soft: "0 18px 40px rgba(24, 39, 75, 0.08)",
        lifted: "0 10px 30px rgba(15, 23, 42, 0.08)"
      }
    }
  },
  plugins: []
};
