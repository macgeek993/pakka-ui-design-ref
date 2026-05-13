
# Button

Primary call-to-action element with multiple visual variants for hierarchy.

## Props

- `variant`: `'primary' | 'secondary' | 'ghost'` — visual emphasis (default `'primary'`)
- `size`: `'sm' | 'md' | 'lg'` — control height (default `'md'`)
- `fullWidth`: `boolean` — stretch to container width
- All native `<button>` props (`onClick`, `disabled`, `type`, etc.)

## Usage

```tsx
<Button onClick={handleSave}>Save</Button>
<Button variant="secondary">Cancel</Button>
<Button variant="ghost" size="sm">Skip</Button>
```

Primary uses the brand accent; secondary uses muted neutrals; ghost is transparent for low-prominence actions.
