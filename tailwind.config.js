export default {content: [
  './index.html',
  './src/**/*.{js,ts,jsx,tsx}'
],
  theme: {
    extend: {
      colors: {
        background: 'var(--background)',
        'background-muted': 'var(--background-muted)',
        'background-elevated': 'var(--background-elevated)',
        'text-primary': 'var(--text-primary)',
        'text-secondary': 'var(--text-secondary)',
        'text-subtle': 'var(--text-subtle)',
        accent: 'var(--accent)',
        'accent-hover': 'var(--accent-hover)',
        'accent-elevated': 'var(--accent-elevated)',
        'accent-coach': 'var(--accent-coach)',
        'accent-coach-hover': 'var(--accent-coach-hover)',
        'accent-coach-elevated': 'var(--accent-coach-elevated)',
        'status-met': 'var(--status-met)',
        'status-met-hover': 'var(--status-met-hover)',
        'status-met-elevated': 'var(--status-met-elevated)',
        'status-partial': 'var(--status-partial)',
        'status-partial-hover': 'var(--status-partial-hover)',
        'status-partial-elevated': 'var(--status-partial-elevated)',
        'status-missed': 'var(--status-missed)',
        'status-missed-hover': 'var(--status-missed-hover)',
        'status-missed-elevated': 'var(--status-missed-elevated)'
      },
      fontFamily: {
        heading: ['"DM Serif Display"'],
        body: ['"DM Sans"']
      },
      borderRadius: {
        sm: 'var(--radius-sm)',
        md: 'var(--radius-md)',
        lg: 'var(--radius-lg)',
        xl: 'var(--radius-xl)'
      }
    }
  }
}