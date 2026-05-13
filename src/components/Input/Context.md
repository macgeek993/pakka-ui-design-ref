
# Input

Single-line text input with optional label, helper text, and validation messaging.

## Props

- `label`: `string` — visible field label
- `helperText`: `string` — neutral guidance shown below the field
- `errorText`: `string` — error message; auto-sets invalid styling
- `invalid`: `boolean` — force the error visual without a message
- All native `<input>` props (`value`, `onChange`, `type`, `placeholder`, `disabled`, etc.)

## Usage

```tsx
<Input label="Email" placeholder="you@example.com" />
<Input label="Password" type="password" errorText="Too short" />
```

When `errorText` is set, validation styling is applied automatically and the message is linked via `aria-describedby`.
