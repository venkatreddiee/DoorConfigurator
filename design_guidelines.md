# Doorwin Configurator - Design Guidelines

## Design Approach

**Selected Framework:** Material Design with IKEA-inspired workflow patterns
**Rationale:** This is a utility-focused, information-dense B2B configurator requiring clarity, efficiency, and professional credibility. Material Design provides robust patterns for complex forms, steppers, and data visualization while maintaining a modern, trustworthy aesthetic.

**Key Design Principles:**
- **Clarity over decoration** - Every element serves a functional purpose
- **Progressive disclosure** - Complex options revealed only when relevant
- **Visual feedback** - Clear system states and validation
- **Professional trust** - Industrial aesthetic that conveys precision and reliability

---

## Core Design Elements

### A. Color Palette

**Light Mode:**
- Primary: 199 89% 48% (Professional blue - trust, precision, industrial)
- Primary Variant: 199 89% 38% (Darker blue for emphasis)
- Surface: 0 0% 100% (Pure white)
- Background: 210 20% 98% (Subtle cool gray)
- Error: 0 90% 51% (Clear red for validation)
- Success: 142 71% 45% (Confirmation green)
- Text Primary: 222 47% 11% (Near black for readability)
- Text Secondary: 215 16% 47% (Gray for labels)
- Border/Divider: 214 32% 91% (Subtle borders)

**Dark Mode:**
- Primary: 199 84% 55% (Slightly lighter for contrast)
- Surface: 222 47% 11% (Dark blue-gray)
- Background: 220 26% 14% (Deeper background)
- Text Primary: 210 20% 98% (Near white)
- Text Secondary: 217 19% 71% (Light gray)
- Border/Divider: 215 28% 17% (Subtle dark borders)

### B. Typography

**Font Stack:**
- Primary: 'Inter' (Google Fonts) - Clean, readable sans-serif ideal for technical content
- Monospace: 'Roboto Mono' (Google Fonts) - For part codes, measurements, specifications

**Type Scale:**
- Hero/Section Headers: text-4xl font-bold (36px)
- Page Titles: text-3xl font-semibold (30px)
- Step Titles: text-2xl font-semibold (24px)
- Subsection Headers: text-xl font-semibold (20px)
- Body/Forms: text-base (16px)
- Labels/Helper Text: text-sm (14px)
- Captions/Metadata: text-xs (12px)

### C. Layout System

**Spacing Primitives:** Use Tailwind units of **2, 4, 6, 8, 12, 16** for consistent rhythm
- Component padding: p-6 or p-8
- Section spacing: space-y-8 or space-y-12
- Form field gaps: gap-6
- Card padding: p-6 (mobile), p-8 (desktop)

**Grid System:**
- Main container: max-w-7xl mx-auto px-4 lg:px-8
- Two-column layout (desktop): 60/40 split (configurator left, preview right)
- Form fields: Full width on mobile, appropriate widths on desktop (w-full sm:w-1/2)

### D. Component Library

**Navigation & Workflow:**
- Horizontal stepper at top showing: Product Selection → Configuration → Accessories → Review → Submit
- Active step highlighted with primary color, completed steps with checkmark icons
- Sticky header with company logo, save draft button, and help icon
- Breadcrumb navigation for multi-level catalog browsing

**Product Catalog:**
- Card grid layout: 1 column mobile, 2 columns tablet, 3-4 columns desktop
- Product cards with: thumbnail image, product family badge, model code, key specs preview, "Configure" CTA button
- Advanced filter sidebar (collapsible on mobile): checkboxes for families, fire ratings, cleanroom classes, materials
- Search bar with autocomplete for model codes and product names

**Configuration Form:**
- Accordion sections for field grouping (Basic Info, Dimensions, Materials, Hardware, Special Requirements)
- Material Design text inputs with floating labels
- Dropdown selects for constrained options (materials, finishes, RAL codes)
- Radio buttons for mutually exclusive choices (left/right handed, inward/outward)
- Number inputs with increment/decrement buttons and unit labels (mm)
- Conditional field rendering - fields appear/disappear smoothly based on selections
- Inline validation with error messages below fields
- Helper text in text-sm text-secondary below inputs with examples
- Required field indicators with asterisks

**Visual Preview Panel:**
- Fixed right panel on desktop (sticky), full-width section on mobile/tablet
- Large SVG rendering area with door visualization
- Layer-based preview showing: frame outline, door panel, glazing (if selected), hardware placement, RAL color fill
- Dimension annotations overlaid on preview (width/height in mm)
- Zoom controls for detail viewing
- "Rotate view" button to show alternate perspectives

**Order Summary:**
- Table layout with columns: Item, Specifications, Quantity, Part Code, Status
- Expandable rows to show full spec details
- Summary cards showing: Total Items, Estimated Weight, Delivery Timeline
- Attachment thumbnails in a grid
- PDF preview button (opens modal)
- Terms & conditions checkbox with link to full terms
- Digital signature canvas area
- Primary CTA: "Submit Order" button (full width on mobile, right-aligned on desktop)

**Admin Catalog Import:**
- Drag-and-drop Excel upload zone with file format guidance
- Column mapping table: Excel Column → App Field dropdowns
- Preview table showing first 10 rows with mapped data
- Validation error list with row numbers and error descriptions
- Import progress indicator during processing
- Success/failure summary after import

**UI Patterns:**
- Modal dialogs for: RAL color picker, measurement guides, photo annotation
- Toast notifications for: save success, validation errors, submission confirmation
- Loading states: skeleton screens for catalog, spinner overlays for form submission
- Empty states: friendly illustrations for empty cart, no search results
- Tooltips on info icons for technical guidance

### E. Animations

**Minimal, purposeful only:**
- Stepper transitions: fade between steps (300ms)
- Accordion expand/collapse: height transition (200ms ease-out)
- Preview updates: fade transition when changing options (150ms)
- Form validation: shake animation on error (subtle, 300ms)
- Button interactions: Material ripple effect on click
- NO scroll animations, parallax, or decorative motion

---

## Images

**Hero Section:** Full-width hero image showing industrial cleanroom door installation (professional photography)
- Image depicts: modern cleanroom facility with stainless steel doors installed, emphasizing precision and quality
- Overlay: Dark gradient (from bottom) with white text
- Placement: Above stepper navigation on landing page
- Height: 60vh on desktop, 40vh on mobile

**Product Catalog Thumbnails:** Technical renderings or product photography
- Clean white/light gray backgrounds
- Consistent aspect ratio: 4:3
- Shows door in closed position, front view
- Size: 300x225px minimum

**Measurement Guide Images:** Annotated diagrams
- Simple line drawings showing where to measure width/height/thickness
- Displayed in modal when user clicks "How to measure" help icon
- White background with blue annotation lines and labels

**Empty State Illustrations:** Custom simple line art
- Order list empty: illustration of clipboard with checkmark
- No search results: magnifying glass with question mark
- Accent color: primary blue, minimal detail

---

## Accessibility & Quality Standards

- WCAG 2.1 AA contrast ratios maintained across all color combinations
- All interactive elements have visible focus states (2px primary color outline)
- Form inputs have proper labels, ARIA attributes, and error associations
- Keyboard navigation fully supported (Tab, Enter, Escape for modals)
- Screen reader optimized with semantic HTML and live regions for dynamic updates
- Dark mode toggle in header - persists user preference
- All form inputs maintain consistent dark mode styling (dark backgrounds, light borders, proper contrast)

**Critical UX Requirements:**
- Auto-save draft every 2 minutes with visual indicator
- Prevent data loss with "unsaved changes" warning on navigation
- Clear visual hierarchy: primary actions always prominent, destructive actions require confirmation
- Mobile-responsive: stacked layout on small screens, side-by-side on desktop
- Performance: catalog loads progressively, lazy load images, form validation runs client-side first