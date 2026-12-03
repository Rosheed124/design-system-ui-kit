// Configure PostCSS to run Tailwind CSS and add browser vendor prefixes.
const config = {
  // List the CSS processors in order.
  plugins: {
    // Compile Tailwind class names into standard CSS rules.
    tailwindcss: {},
    // Add prefixes so CSS features work across all major browsers.
    autoprefixer: {},
  },
};

// Share this PostCSS config with Next.js.
export default config;
