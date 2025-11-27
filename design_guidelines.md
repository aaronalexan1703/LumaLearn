# LumaLearn Design Guidelines

## Design Philosophy
Create an Apple.com-inspired experience: calm, minimal, premium, and highly polished with slight gamification elements.

## Global Layout

### Background
- Full viewport height
- Soft gradient: lilac `#F4E7FF` (top) to near-white `#F7F3FF` (bottom)
- Content centered horizontally and vertically

### Main Card Container
- White background
- Rounded corners: `rounded-3xl`
- Soft shadow: `shadow-xl` with blurred, subtle appearance
- Width: `max-w-lg` on desktop, `w-full px-4` on mobile
- Should feel like a floating Apple product panel

## Color Palette

### Primary Colors
- Accent purple: `#7C3AED`
- Background gradient start: `#F4E7FF`
- Background gradient end: `#F7F3FF`
- Body text: soft gray (`text-slate-600`)
- White: card backgrounds and button text

## Typography

### System Font Stack
Use Apple-inspired system fonts with these specifications:

**Page Titles**
- Size: `text-3xl md:text-4xl`
- Weight: `font-semibold`
- Tracking: `tracking-tight`

**Body Text**
- Color: `text-slate-600`
- Line height: `leading-relaxed`

**Step Headers**
- Small, subtle text for "Step X of 5"
- Paired with page subtitle

## Components

### Buttons

**Primary Buttons**
- Full width on mobile, comfortable width on desktop
- Purple background (`#7C3AED`), white text
- Rounded: `rounded-full`
- Hover: slight scale up with smooth transition
- Focus: clear accessibility ring

**Secondary Buttons**
- Outline or subtle style
- Same rounded treatment

### Progress Bar
- Thin bar at top of card
- Fills from 0-100% across the 5 steps
- Step 1: ~10%, Step 2: ~25%, Step 3: ~50%, Step 4: ~75%, Step 5: ~100%
- Purple accent color for fill

### Mood Pills
- Rounded pill buttons with emoji and labels
- Selected state: purple background, white text
- Unselected: subtle border, gray text
- Five options: 😞 Very low, 😕 Low, 😐 Neutral, 🙂 Good, 😄 Very good

### Branding
- LumaLearn logo at top center on every page
- Larger on landing page as hero element
- Subtle, transparent pill container or standalone with spacing

## Animations & Interactions

### Page Transitions
- Card fade-in on load with slight upward translate (`translate-y`)
- Content cross-fade or smooth slide between steps
- No jarring jumps

### Micro-interactions
- Button hover: small scale up + shadow change
- Quick, smooth transitions (no cheap effects)
- Final submission: subtle confetti or glow animation behind card (premium, not cartoonish)

### Audio Player (Page 4)
- Apple Music mini-player style
- Minimal play/pause button
- Purple seek bar matching accent color
- Timer showing elapsed/total time

## Page-Specific Layouts

### Landing Page (Page 1)
- Logo at top
- Hero card with eyebrow text, main headline, subtext
- Single primary CTA: "Take the free test"
- Three small bullet points with icons below fold
- Progress: Step 1 of 5 (~10%)

### Sign Up/Sign In (Page 2)
- Tabbed interface for sign up vs sign in
- Minimal fields: Name, Email, Password
- Clean input styling: rounded, subtle borders, clear focus
- Progress: Step 2 of 5 (~25%)

### Quiz + Mood Selector (Page 3)
- One question visible at a time
- "Question X of 7" indicator within card
- Seven single-choice questions with 5 answers each
- Mood selector below quiz (5 emoji pills)
- "Next" button disabled until all complete
- Progress: Step 3 of 5 (~50%)

### Audio Listening Module (Page 4)
- Title: "Why You Feel Safer Alone"
- Short description
- Custom audio player
- "Continue" disabled until audio played ~10 seconds
- Progress: Step 4 of 5 (~75%)

### Post-Listening Check-in (Page 5)
- Five-point Likert scale (horizontal radio-style)
- Two pill buttons: "I feel better" / "I feel the same"
- Submit triggers final animation
- Progress: Step 5 of 5 (~100%)

## Responsive Design

### Breakpoints
- Mobile (iPhone width): single column, full-width card with padding
- Tablet: moderate spacing
- Desktop: constrained `max-w-lg` centered card

### Critical Rules
- NO horizontal scrolling at any viewport
- Text and buttons must not overflow on small devices
- Vertical scrolling only

## Spacing & Layout
- Large, generous white space throughout
- Clear visual hierarchy
- Comfortable padding within cards
- Breathing room between elements

## Images
- LumaLearn logo (provided asset) used at top of every page
- No large hero background images
- Logo is primary visual brand element