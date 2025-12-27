module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
        colors: {
            primary: "#374151",
            highlight: "#F3F4F6",
            bgGray: "#FAFBFC",
            secondary: "#000000",
            tertiary: "#FFFFFF",
            quaternary: "#000000",
            quinary: "#FFFFFF",
            senary: "#000000",
            septenary: "#FFFFFF",
            octonary: "#000000",
            nonary: "#FFFFFF",
            denary: "#000000",
            },
        boxShadow: {
            'soft': '0 2px 8px rgba(0, 0, 0, 0.04)',
            'medium': '0 4px 12px rgba(0, 0, 0, 0.08)',
        },
    },
  },
  plugins: [],
};
