// AUTO-GENERATED — do not edit manually.
// Re-run the design system builder to regenerate.

import type { ComponentPreviewModule } from './previewTypes';
import __AvatarPreviews from './Avatar/Avatar.previews';
import __BadgePreviews from './Badge/Badge.previews';
import __ButtonPreviews from './Button/Button.previews';
import __CardPreviews from './Card/Card.previews';
import __InputPreviews from './Input/Input.previews';
import __LinkPreviews from './Link/Link.previews';
import __ModalPreviews from './Modal/Modal.previews';
import __SelectPreviews from './Select/Select.previews';
import __TextPreviews from './Text/Text.previews';
import __TooltipPreviews from './Tooltip/Tooltip.previews';
const __contextMd: Record<string, string> = {
  "Avatar": `
# Avatar

Circular user image with automatic initial fallback when no image is provided or it fails to load.

## Props

- \`src\`: image URL
- \`alt\`: image alt text (defaults to \`name\`)
- \`name\`: full name used to derive initials
- \`size\`: \`'sm' | 'md' | 'lg' | 'xl'\` (default \`'md'\`)
- \`className\`: extra classes

## Usage

\`\`\`tsx
<Avatar name="Yashvi Patel" src="/me.jpg" />
<Avatar name="Alex Kim" size="lg" />
<Avatar />
\`\`\`
`,
  "Badge": `
# Badge

Compact label used for statuses, counts, and categories.

## Props

- \`variant\`: \`'neutral' | 'accent' | 'met' | 'partial' | 'missed'\` (default \`'neutral'\`)
- \`size\`: \`'sm' | 'md'\` (default \`'md'\`)
- All native \`<span>\` props

Status variants (\`met\`, \`partial\`, \`missed\`) align with the design system's habit-tracking semantics.

## Usage

\`\`\`tsx
<Badge variant="accent">New</Badge>
<Badge variant="met">Met</Badge>
<Badge size="sm">7</Badge>
\`\`\`
`,
  "Button": `
# Button

Primary call-to-action element with multiple visual variants for hierarchy.

## Props

- \`variant\`: \`'primary' | 'secondary' | 'ghost'\` — visual emphasis (default \`'primary'\`)
- \`size\`: \`'sm' | 'md' | 'lg'\` — control height (default \`'md'\`)
- \`fullWidth\`: \`boolean\` — stretch to container width
- All native \`<button>\` props (\`onClick\`, \`disabled\`, \`type\`, etc.)

## Usage

\`\`\`tsx
<Button onClick={handleSave}>Save</Button>
<Button variant="secondary">Cancel</Button>
<Button variant="ghost" size="sm">Skip</Button>
\`\`\`

Primary uses the brand accent; secondary uses muted neutrals; ghost is transparent for low-prominence actions.
`,
  "Card": `
# Card

Surface container for grouping related content with optional header/body/footer regions.

## Props

- \`elevated\`: \`boolean\` — adds a soft shadow
- \`padded\`: \`boolean\` — applies default inner padding (default \`true\`)
- All native \`<div>\` props

## Subcomponents

- \`Card.Header\` — title area with bottom divider
- \`Card.Body\` — main content
- \`Card.Footer\` — right-aligned action row with top divider

## Usage

\`\`\`tsx
<Card>
  <Card.Header><Text variant="h3">Title</Text></Card.Header>
  <Card.Body>Content…</Card.Body>
  <Card.Footer><Button>Save</Button></Card.Footer>
</Card>
\`\`\`
`,
  "Input": `
# Input

Single-line text input with optional label, helper text, and validation messaging.

## Props

- \`label\`: \`string\` — visible field label
- \`helperText\`: \`string\` — neutral guidance shown below the field
- \`errorText\`: \`string\` — error message; auto-sets invalid styling
- \`invalid\`: \`boolean\` — force the error visual without a message
- All native \`<input>\` props (\`value\`, \`onChange\`, \`type\`, \`placeholder\`, \`disabled\`, etc.)

## Usage

\`\`\`tsx
<Input label="Email" placeholder="you@example.com" />
<Input label="Password" type="password" errorText="Too short" />
\`\`\`

When \`errorText\` is set, validation styling is applied automatically and the message is linked via \`aria-describedby\`.
`,
  "Link": `
# Link

Styled anchor with consistent hover, focus, and visited states.

## Props

- \`tone\`: \`'accent' | 'subtle'\` (default \`'accent'\`)
- \`underline\`: \`'always' | 'hover' | 'none'\` (default \`'hover'\`)
- \`external\`: \`boolean\` — sets \`target="_blank"\` and safe \`rel\`
- All native \`<a>\` props (\`href\`, \`onClick\`, etc.)

## Usage

\`\`\`tsx
<Link href="/docs">Read the docs</Link>
<Link href="https://example.com" external>Open site</Link>
<Link tone="subtle" underline="none">Skip</Link>
\`\`\`
`,
  "Modal": `
# Modal

Overlay dialog for confirmations, forms, and focused detail views. Closes on Escape and backdrop click by default.

## Props

- \`open\`: \`boolean\` — controls visibility
- \`onClose\`: \`() => void\` — required handler invoked from close button, Escape, and backdrop
- \`title\`: \`string\` — heading
- \`description\`: \`string\` — supporting text below the title
- \`children\`: body content
- \`footer\`: \`ReactNode\` — action area, typically buttons
- \`size\`: \`'sm' | 'md' | 'lg'\` (default \`'md'\`)
- \`closeOnBackdrop\`: \`boolean\` (default \`true\`)

## Usage

\`\`\`tsx
<Modal
  open={open}
  onClose={() => setOpen(false)}
  title="Confirm"
  footer={<Button onClick={confirm}>Confirm</Button>}
>
  Are you sure?
</Modal>
\`\`\`

Locks page scroll while open and traps focus via the dialog role.
`,
  "Select": `
# Select

Dropdown picker built on the native \`<select>\` element with consistent label, helper, and validation styling.

## Props

- \`label\`: \`string\` — visible field label
- \`helperText\`: \`string\` — neutral guidance
- \`errorText\`: \`string\` — error message; auto-applies invalid styling
- \`invalid\`: \`boolean\` — force error visual
- \`placeholder\`: \`string\` — shown as a disabled first option
- \`options\`: \`{ label, value, disabled? }[]\` — choices to render
- All native \`<select>\` props (\`value\`, \`onChange\`, \`disabled\`, etc.)

## Usage

\`\`\`tsx
<Select
  label="Cadence"
  placeholder="Choose…"
  options={[
    { label: 'Daily', value: 'daily' },
    { label: 'Weekly', value: 'weekly' },
  ]}
  onChange={(e) => setCadence(e.target.value)}
/>
\`\`\`
`,
  "Text": `
# Text

Typographic primitive that pairs the Soft Dusk heading and body fonts with consistent tones.

## Props

- \`variant\`: \`'display' | 'h1' | 'h2' | 'h3' | 'bodyLg' | 'body' | 'bodySm' | 'caption'\` (default \`'body'\`)
- \`tone\`: \`'primary' | 'secondary' | 'subtle' | 'accent'\` (default \`'primary'\`)
- \`as\`: override the rendered HTML element

Headings use DM Serif Display; body and captions use DM Sans.

## Usage

\`\`\`tsx
<Text variant="h1">Welcome back</Text>
<Text tone="secondary">Last seen 2 hours ago</Text>
<Text variant="caption" tone="subtle">META</Text>
\`\`\`
`,
  "Tooltip": `
# Tooltip

Small contextual hint that appears on hover or keyboard focus of its trigger element.

## Props

- \`content\`: \`ReactNode\` — tooltip body
- \`placement\`: \`'top' | 'bottom' | 'left' | 'right'\` (default \`'top'\`)
- \`children\`: a single React element used as the trigger

## Usage

\`\`\`tsx
<Tooltip content="Save your changes">
  <Button>Save</Button>
</Tooltip>
\`\`\`

The trigger receives \`aria-describedby\` when visible. Use for short, supplementary text — not critical content.
`
};

export const componentRegistry: ComponentPreviewModule[] = [
__AvatarPreviews,
__BadgePreviews,
__ButtonPreviews,
__CardPreviews,
__InputPreviews,
__LinkPreviews,
__ModalPreviews,
__SelectPreviews,
__TextPreviews,
__TooltipPreviews].

filter((m) => m && m.componentName).
map((m) => ({ ...m, contextMd: __contextMd[m.componentName] ?? m.contextMd })).
sort((a, b) => a.componentName.localeCompare(b.componentName));