tailwind.config = {
  theme: {
    extend: {
      colors: {
        primary: "#1a1a1a",
        secondary: "#151515",
        card: "#222222",
        "card-hover": "#2a2a2a",
        text: { primary: "#f0ece4", secondary: "#9e9e9e", muted: "#666666" },
        accent: { DEFAULT: "#5b9bd5", light: "#7ab3e0", hover: "#4982b6" },
        glass: { border: "rgba(255, 255, 255, 0.08)" }
      },
      fontFamily: {
        heading: ['"Playfair Display"', 'Georgia', 'serif'],
        body: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
      },
      animation: {
        'letter-reveal': 'letterReveal 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'blink': 'blink 1s step-end infinite',
      },
      keyframes: {
        letterReveal: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        blink: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0' },
        }
      }
    }
  }
}
