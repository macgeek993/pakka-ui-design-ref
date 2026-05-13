
# Badge

Compact label used for statuses, counts, and categories.

## Props

- `variant`: `'neutral' | 'accent' | 'met' | 'partial' | 'missed'` (default `'neutral'`)
- `size`: `'sm' | 'md'` (default `'md'`)
- All native `<span>` props

Status variants (`met`, `partial`, `missed`) align with the design system's habit-tracking semantics.

## Usage

```tsx
<Badge variant="accent">New</Badge>
<Badge variant="met">Met</Badge>
<Badge size="sm">7</Badge>
```
