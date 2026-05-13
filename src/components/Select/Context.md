
# Select

Dropdown picker built on the native `<select>` element with consistent label, helper, and validation styling.

## Props

- `label`: `string` — visible field label
- `helperText`: `string` — neutral guidance
- `errorText`: `string` — error message; auto-applies invalid styling
- `invalid`: `boolean` — force error visual
- `placeholder`: `string` — shown as a disabled first option
- `options`: `{ label, value, disabled? }[]` — choices to render
- All native `<select>` props (`value`, `onChange`, `disabled`, etc.)

## Usage

```tsx
<Select
  label="Cadence"
  placeholder="Choose…"
  options={[
    { label: 'Daily', value: 'daily' },
    { label: 'Weekly', value: 'weekly' },
  ]}
  onChange={(e) => setCadence(e.target.value)}
/>
```
