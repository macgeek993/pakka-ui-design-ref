
# Link

Styled anchor with consistent hover, focus, and visited states.

## Props

- `tone`: `'accent' | 'subtle'` (default `'accent'`)
- `underline`: `'always' | 'hover' | 'none'` (default `'hover'`)
- `external`: `boolean` — sets `target="_blank"` and safe `rel`
- All native `<a>` props (`href`, `onClick`, etc.)

## Usage

```tsx
<Link href="/docs">Read the docs</Link>
<Link href="https://example.com" external>Open site</Link>
<Link tone="subtle" underline="none">Skip</Link>
```
