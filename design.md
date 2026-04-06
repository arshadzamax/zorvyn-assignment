# Finance Dashboard — UI Design Document (Bauhaus System)

## 1. Design Philosophy

The UI follows the **Bauhaus design principle**:
- Form follows function
- Minimal, no unnecessary decoration
- Strong geometry and structure
- High contrast and clarity

The interface prioritizes:
- Readability
- Fast interaction
- Visual hierarchy
- Functional clarity over aesthetics

---

## 2. Core Design Principles

### 2.1 Minimalism
- No visual clutter
- Only essential UI elements
- No shadows, gradients, or excessive effects

### 2.2 Geometry
- Strict use of rectangles and grids
- Sharp edges (minimal border radius)
- Consistent spacing

### 2.3 Contrast
- Strong contrast between elements
- Clear separation of sections
- Bold typography for hierarchy

### 2.4 Function First
- Every UI element must serve a purpose
- No decorative components

---

## 3. Color System

### Primary Colors (Bauhaus Inspired)
- Red: #FF0000 → Primary actions (Create, Delete)
- Blue: #0000FF → Navigation, highlights
- Yellow: #FFD700 → Accents, warnings

### Neutral Colors
- Black: #000000 → Text, structure
- White: #FFFFFF → Background
- Gray: #E5E5E5 → Borders, dividers

### Usage Rules
- Maximum 2–3 colors per screen
- Avoid mixing all primary colors at once
- Maintain high contrast

---

## 4. Typography

### Font
- Primary: Inter / System UI
- Fallback: sans-serif

### Scale
- Heading: 24px–32px (bold)
- Subheading: 18px–22px (semi-bold)
- Body: 14px–16px (regular)

### Rules
- Bold for emphasis
- No fancy fonts
- Clear spacing between text blocks

---

## 5. Layout System

### Grid
- 12-column grid system
- Consistent spacing (8px scale)

### Spacing Scale
- 4px, 8px, 16px, 24px, 32px

### Structure
- Sidebar (navigation)
- Topbar (user info/actions)
- Main content area

---

## 6. Component Design

### 6.1 Buttons
- Rectangular
- Solid color (no gradients)
- High contrast text

Variants:
- Primary (Red / Blue)
- Secondary (Outlined)
- Danger (Red)

---

### 6.2 Cards
- Used for dashboard stats
- Flat design (no shadows)
- Clear borders

Content:
- Title
- Value (large, bold)
- Optional trend indicator

---

### 6.3 Tables
- Clean grid layout
- Minimal borders
- Hover highlight (light gray)

Columns:
- Amount
- Type
- Category
- Date
- Actions

---

### 6.4 Forms
- Simple input fields
- Clear labels above inputs
- Error messages in red

---

### 6.5 Modals
- Centered layout
- Minimal animation
- Clear call-to-action buttons

---

## 7. Key Screens

### 7.1 Authentication (Login/Register)
- Centered form
- Minimal layout
- Bold heading
- Simple inputs

---

### 7.2 Dashboard

Components:
- Summary cards (income, expense, balance)
- Charts (monthly trends)
- Recent activity list

Layout:
- Grid-based card layout
- High contrast values

---

### 7.3 Records Page

Features:
- Table view of records
- Filters (type, category, date)
- Add/Edit modal

Actions:
- Create record (primary button)
- Edit/Delete (inline actions)

---

### 7.4 User Management (Admin)

Features:
- User list
- Role selector
- Status toggle

---

## 8. Interaction & Animation

### Framer Motion Usage
- Page transitions (fade/slide)
- Modal open/close
- Button hover

### Rules
- Keep animations subtle
- Avoid excessive motion
- Speed: 150–300ms

---

## 9. Responsiveness

### Breakpoints
- Mobile: <640px
- Tablet: 640px–1024px
- Desktop: >1024px

### Behavior
- Sidebar collapses on mobile
- Tables become scrollable
- Cards stack vertically

---

## 10. Accessibility

- High contrast text
- Clickable areas ≥ 44px
- Keyboard navigable
- Labels for all inputs

---

## 11. Design Consistency Rules

- Same spacing across pages
- Same button styles everywhere
- Same color meaning across app
- No random styles per component

---

## 12. Summary

This UI design focuses on:
- Clarity over decoration
- Function over aesthetics
- Consistency over creativity

The Bauhaus approach ensures the interface remains clean, efficient, and scalable.