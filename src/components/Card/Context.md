
# Card

Surface container for grouping related content with optional header/body/footer regions.

## Props

- `elevated`: `boolean` — adds a soft shadow
- `padded`: `boolean` — applies default inner padding (default `true`)
- All native `<div>` props

## Subcomponents

- `Card.Header` — title area with bottom divider
- `Card.Body` — main content
- `Card.Footer` — right-aligned action row with top divider

## Usage

```tsx
<Card>
  <Card.Header><Text variant="h3">Title</Text></Card.Header>
  <Card.Body>Content…</Card.Body>
  <Card.Footer><Button>Save</Button></Card.Footer>
</Card>
```
