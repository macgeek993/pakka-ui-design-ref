
# Avatar

Circular user image with automatic initial fallback when no image is provided or it fails to load.

## Props

- `src`: image URL
- `alt`: image alt text (defaults to `name`)
- `name`: full name used to derive initials
- `size`: `'sm' | 'md' | 'lg' | 'xl'` (default `'md'`)
- `className`: extra classes

## Usage

```tsx
<Avatar name="Yashvi Patel" src="/me.jpg" />
<Avatar name="Alex Kim" size="lg" />
<Avatar />
```
