
# Modal

Overlay dialog for confirmations, forms, and focused detail views. Closes on Escape and backdrop click by default.

## Props

- `open`: `boolean` — controls visibility
- `onClose`: `() => void` — required handler invoked from close button, Escape, and backdrop
- `title`: `string` — heading
- `description`: `string` — supporting text below the title
- `children`: body content
- `footer`: `ReactNode` — action area, typically buttons
- `size`: `'sm' | 'md' | 'lg'` (default `'md'`)
- `closeOnBackdrop`: `boolean` (default `true`)

## Usage

```tsx
<Modal
  open={open}
  onClose={() => setOpen(false)}
  title="Confirm"
  footer={<Button onClick={confirm}>Confirm</Button>}
>
  Are you sure?
</Modal>
```

Locks page scroll while open and traps focus via the dialog role.
