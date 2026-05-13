
# Tooltip

Small contextual hint that appears on hover or keyboard focus of its trigger element.

## Props

- `content`: `ReactNode` — tooltip body
- `placement`: `'top' | 'bottom' | 'left' | 'right'` (default `'top'`)
- `children`: a single React element used as the trigger

## Usage

```tsx
<Tooltip content="Save your changes">
  <Button>Save</Button>
</Tooltip>
```

The trigger receives `aria-describedby` when visible. Use for short, supplementary text — not critical content.
