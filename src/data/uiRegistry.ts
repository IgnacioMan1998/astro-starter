export type ComponentCategory =
  | 'Foundations'
  | 'Buttons & Actions'
  | 'Navigation'
  | 'Overlays'
  | 'Forms'
  | 'Feedback'
  | 'Data & Content'
  | 'Media'
  | 'Scheduling'
  | 'Marketing';

export interface ComponentEntry {
  name: string;
  category: ComponentCategory;
  description: string;
  props: string;
  a11yNote: string;
  exampleCode: string;
}

export const componentCategories: ComponentCategory[] = [
  'Foundations',
  'Buttons & Actions',
  'Navigation',
  'Overlays',
  'Forms',
  'Feedback',
  'Data & Content',
  'Media',
  'Scheduling',
  'Marketing',
];

export const componentCatalog: ComponentEntry[] = [
  {
    name: 'Icon',
    category: 'Foundations',
    description:
      'Crisp inline SVG icon set with 14 essential UI glyphs and zero external requests.',
    props: 'name: IconName, size?: number, label?: string',
    a11yNote:
      'Sets `aria-hidden="true"` for decorative icons and `role="img"` + `aria-label` when `label` is provided.',
    exampleCode: `<Icon name="arrow-right" size={20} />`,
  },
  {
    name: 'Container',
    category: 'Foundations',
    description: 'Centered page width container with standard and narrow editorial variants.',
    props: 'narrow?: boolean',
    a11yNote: 'Provides responsive horizontal padding so content never touches viewport edges.',
    exampleCode: `<Container narrow><p>Readable line length.</p></Container>`,
  },
  {
    name: 'Divider',
    category: 'Foundations',
    description: 'Horizontal thematic separator with optional decorative mode.',
    props: 'decorative?: boolean',
    a11yNote: 'Hides purely visual rules from assistive tech when `decorative` is true.',
    exampleCode: `<Divider decorative />`,
  },
  {
    name: 'Button',
    category: 'Buttons & Actions',
    description: 'Polymorphic action button or link with variants and three sizes.',
    props:
      "href?: string, type?: 'button'|'submit'|'reset', variant?: 'primary'|'secondary'|'ghost'|'danger', size?: 'sm'|'md'|'lg', disabled?: boolean",
    a11yNote:
      'Renders `<a>` when `href` is set and `<button>` otherwise, preserving native keyboard activation.',
    exampleCode: `<Button variant="primary" size="md">Get started</Button>`,
  },
  {
    name: 'CopyButton',
    category: 'Buttons & Actions',
    description: 'Copies a string to the clipboard and announces confirmation.',
    props: 'text: string, label?: string, copiedLabel?: string',
    a11yNote:
      'Includes a `role="status"` `aria-live="polite"` region for screen-reader confirmation.',
    exampleCode: `<CopyButton text="pnpm install" label="Copy command" />`,
  },
  {
    name: 'Breadcrumbs',
    category: 'Navigation',
    description: 'Hierarchical navigation trail showing the current page location.',
    props: 'items: { label: string; href?: string }[]',
    a11yNote: 'Marks the current item with `aria-current="page"` inside a `<nav>` landmark.',
    exampleCode: `<Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Components' }]} />`,
  },
  {
    name: 'Tabs',
    category: 'Navigation',
    description: 'Multi-instance accessible tabbed interface with arrow-key navigation.',
    props:
      'id: string, tabs: { id: string; label: string; content: string }[], label?: string, defaultIndex?: number',
    a11yNote:
      'Implements full `tablist`/`tab`/`tabpanel` ARIA roles with ArrowLeft/ArrowRight/Home/End focus management.',
    exampleCode: `<Tabs id="demo-tabs" tabs={[{ id: 'a', label: 'Overview', content: 'Tab content.' }]} />`,
  },
  {
    name: 'Pagination',
    category: 'Navigation',
    description: 'Page navigation bar with Previous/Next links and current page indicator.',
    props: 'currentPage: number, totalPages: number, baseUrl?: string, label?: string',
    a11yNote: 'Uses `rel="prev"`, `rel="next"`, `aria-current="page"`, and `aria-disabled="true"`.',
    exampleCode: `<Pagination currentPage={2} totalPages={5} baseUrl="?page=" />`,
  },
  {
    name: 'Modal',
    category: 'Overlays',
    description:
      'Native `<dialog>` modal with backdrop dismissal, Escape close, and focus restoration.',
    props:
      "id: string, title: string, triggerSelector?: string, closeLabel?: string, size?: 'sm'|'md'|'lg'",
    a11yNote:
      'Uses native `showModal()` focus trapping, `aria-labelledby`, and restores focus to the trigger on close.',
    exampleCode: `<button data-open-modal="info-modal">Open</button>\n<Modal id="info-modal" title="Details"><p>Modal body.</p></Modal>`,
  },
  {
    name: 'Tooltip',
    category: 'Overlays',
    description: 'Zero-JS hover and keyboard-focus tooltip bubble.',
    props: "id: string, text: string, position?: 'top'|'bottom'",
    a11yNote:
      'Associates trigger and tooltip via `aria-describedby` and reveals on `:focus-within`.',
    exampleCode: `<Tooltip id="tip-1" text="Keyboard shortcut: /"><span>Search</span></Tooltip>`,
  },
  {
    name: 'FormField',
    category: 'Forms',
    description: 'Form control wrapper pairing a `<label>`, control slot, and optional hint text.',
    props: 'id: string, label: string, hint?: string, required?: boolean',
    a11yNote:
      'Connects `<label for={id}>` and generates a predictable `${id}-hint` id for `aria-describedby`.',
    exampleCode: `<FormField id="email" label="Email" required><Input id="email" name="email" type="email" /></FormField>`,
  },
  {
    name: 'Input',
    category: 'Forms',
    description:
      'Styled native HTML input supporting common types, validation state, and autocomplete.',
    props:
      "id: string, name: string, type?: 'text'|'email'|'tel'|'url'|'number'|'date'|'search', value?: string, placeholder?: string, required?: boolean, describedBy?: string, invalid?: boolean, autocomplete?: string",
    a11yNote: 'Supports `aria-describedby` and `aria-invalid="true"` for accessible error states.',
    exampleCode: `<Input id="name" name="name" placeholder="Jane Doe" required />`,
  },
  {
    name: 'Textarea',
    category: 'Forms',
    description: 'Multiline text input using an explicit `value` prop instead of a slot.',
    props:
      'id: string, name: string, rows?: number, value?: string, placeholder?: string, required?: boolean, describedBy?: string, invalid?: boolean',
    a11yNote: 'Supports `aria-describedby`, `aria-invalid`, and vertical resizing.',
    exampleCode: `<Textarea id="bio" name="bio" rows={4} placeholder="Tell us about your project" />`,
  },
  {
    name: 'Select',
    category: 'Forms',
    description: 'Accessible native `<select>` dropdown rendered from typed option objects.',
    props:
      'id: string, name: string, options: { value: string; label: string }[], value?: string, required?: boolean, describedBy?: string',
    a11yNote: 'Native select guarantees full keyboard, mobile, and screen-reader support.',
    exampleCode: `<Select id="role" name="role" options={[{ value: 'dev', label: 'Developer' }]} />`,
  },
  {
    name: 'Checkbox',
    category: 'Forms',
    description: 'Accessible checkbox with clickable label and optional helper description.',
    props:
      'id: string, name: string, label: string, value?: string, checked?: boolean, required?: boolean, disabled?: boolean, description?: string',
    a11yNote:
      'Links optional description via `aria-describedby` and preserves native checkbox keyboard behavior.',
    exampleCode: `<Checkbox id="terms" name="terms" label="I accept the demo terms" />`,
  },
  {
    name: 'RadioGroup',
    category: 'Forms',
    description: 'Grouped radio choices wrapped in a semantic `<fieldset>` and `<legend>`.',
    props:
      'name: string, legend: string, options: { value: string; label: string; description?: string }[], selected?: string, required?: boolean',
    a11yNote:
      'Uses `<fieldset>`/`<legend>` so screen readers announce the group question with every option.',
    exampleCode: `<RadioGroup name="plan" legend="Choose a plan" options={[{ value: 'free', label: 'Starter' }]} />`,
  },
  {
    name: 'Switch',
    category: 'Forms',
    description: 'Toggle switch built on a native checkbox with `role="switch"`.',
    props: 'id: string, name: string, label: string, checked?: boolean, disabled?: boolean',
    a11yNote: 'Uses `role="switch"` with visible `:focus-visible` ring on the track.',
    exampleCode: `<Switch id="alerts" name="alerts" label="Enable release notifications" checked />`,
  },
  {
    name: 'Alert',
    category: 'Feedback',
    description: 'Inline status or error banner with semantic live role.',
    props: "kind?: 'info'|'error'|'success', title?: string",
    a11yNote:
      'Switches automatically between `role="alert"` for errors and `role="status"` for informational messages.',
    exampleCode: `<Alert kind="success" title="Saved">Your local preferences were updated.</Alert>`,
  },
  {
    name: 'Spinner',
    category: 'Feedback',
    description: 'Accessible CSS loading indicator in three sizes.',
    props: "size?: 'sm'|'md'|'lg', label?: string",
    a11yNote:
      'Uses `role="status"` and `aria-label` so loading state is announced to assistive tech.',
    exampleCode: `<Spinner size="md" label="Loading templates" />`,
  },
  {
    name: 'Skeleton',
    category: 'Feedback',
    description: 'Placeholder shimmer block for text, rectangular cards, or circular avatars.',
    props: "variant?: 'text'|'rect'|'circle', width?: string, height?: string",
    a11yNote: 'Marked `aria-hidden="true"` and stops animating under `prefers-reduced-motion`.',
    exampleCode: `<Skeleton variant="rect" width="100%" height="8rem" />`,
  },
  {
    name: 'Card',
    category: 'Data & Content',
    description: 'Bordered content surface with optional heading.',
    props: 'title?: string',
    a11yNote: 'Uses semantic `<article>` markup.',
    exampleCode: `<Card title="Starter Kit"><p>Zero-framework Astro template.</p></Card>`,
  },
  {
    name: 'Badge',
    category: 'Data & Content',
    description: 'Compact metadata pill in neutral or accent styling.',
    props: "variant?: 'neutral'|'accent'",
    a11yNote: 'Maintains high contrast for small label text.',
    exampleCode: `<Badge variant="accent">Astro 7</Badge>`,
  },
  {
    name: 'Avatar',
    category: 'Data & Content',
    description: 'Circular user avatar with image support and automatic initials fallback.',
    props: "name: string, src?: string, size?: 'sm'|'md'|'lg'",
    a11yNote: 'Exposes `role="img"` and `aria-label={name}` even when displaying initials.',
    exampleCode: `<Avatar name="Elena Vance" size="md" />`,
  },
  {
    name: 'Accordion',
    category: 'Data & Content',
    description: 'Zero-JS expandable disclosure section built on `<details>`/`<summary>`.',
    props: 'title: string, open?: boolean',
    a11yNote: 'Native `<details>` provides built-in keyboard toggling and screen-reader state.',
    exampleCode: `<Accordion title="How do exports work?"><p>Run the export script to copy standalone files.</p></Accordion>`,
  },
  {
    name: 'ResponsiveImage',
    category: 'Media',
    description:
      'Responsive `<figure>` image wrapper with lazy loading, async decoding, and optional caption.',
    props:
      "src: string, alt: string, width?: number, height?: number, aspectRatio?: string, caption?: string, loading?: 'lazy'|'eager'",
    a11yNote: 'Requires explicit `alt` text and associates captions via `<figcaption>`.',
    exampleCode: `<ResponsiveImage src="/hero.jpg" alt="Studio workspace" aspectRatio="16/9" />`,
  },
];
