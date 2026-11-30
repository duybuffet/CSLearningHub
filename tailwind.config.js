/** @type {import('tailwindcss').Config} */
// Theme tokens are RGB channels defined in src/index.css (light + dark).
const token = (name) => `rgb(var(--${name}) / <alpha-value>)`;
const MONO = ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'];

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        'bg-primary': token('bg-primary'),
        'bg-sheet': token('bg-sheet'),
        'bg-card': token('bg-card'),
        'bg-panel': token('bg-panel'),
        'bg-code': token('bg-code'),
        'text-primary': token('text-primary'),
        'text-secondary': token('text-secondary'),
        'text-muted': token('text-muted'),
        'border-subtle': token('border'),
        accent: token('accent'),
        active: token('active'),
        edge: token('edge'),
        'chip-orange': token('chip-orange'),
        'chip-violet': token('chip-violet'),
        marker: token('marker'),
        'marker-ink': token('marker-ink'),
        success: token('success'),
        danger: token('danger'),
        warn: token('warn'),
        'accent-orange': token('accent-orange'),
        'accent-green': token('accent-green'),
        'accent-blue': token('accent-blue'),
        'accent-purple': token('accent-purple'),
      },
      // One monospace face everywhere; sans/serif stay as aliases so components keep their roles.
      fontFamily: {
        sans: MONO,
        serif: MONO,
        mono: MONO,
      },
      borderRadius: {
        card: '12px',
        btn: '8px',
      },
      boxShadow: {
        pop: '1.5px 2.5px 0 rgb(var(--drop))',
      },
      maxWidth: {
        prose: '68ch',
      },
    },
  },
  plugins: [],
};
