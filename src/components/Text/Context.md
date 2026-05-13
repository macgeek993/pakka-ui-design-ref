
# Text

Typographic primitive that pairs the Soft Dusk heading and body fonts with consistent tones.

## Props

- `variant`: `'display' | 'h1' | 'h2' | 'h3' | 'bodyLg' | 'body' | 'bodySm' | 'caption'` (default `'body'`)
- `tone`: `'primary' | 'secondary' | 'subtle' | 'accent'` (default `'primary'`)
- `as`: override the rendered HTML element

Headings use DM Serif Display; body and captions use DM Sans.

## Usage

```tsx
<Text variant="h1">Welcome back</Text>
<Text tone="secondary">Last seen 2 hours ago</Text>
<Text variant="caption" tone="subtle">META</Text>
```
