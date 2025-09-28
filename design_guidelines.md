# RURAL-TWIN Web Application Design Guidelines

## Design Approach: Utility-Focused Design System
**Selected Framework:** Material Design adapted for government/civic applications
**Justification:** This platform serves district officials, frontline workers, and community members who need efficient, reliable access to critical village development data. The utility-focused approach prioritizes usability, accessibility, and clear information hierarchy over visual flair.

## Core Design Elements

### A. Color Palette
**Primary:** 
- Light mode: 25 85% 45% (Deep Blue-Green - trustworthy government tone)
- Dark mode: 25 75% 65% (Softer variant for readability)

**Secondary:**
- Light mode: 120 60% 40% (Forest Green - represents rural/agricultural context)
- Dark mode: 120 50% 55%

**Neutral grays:** Standard Material Design gray scale
**Status colors:** Standard semantic colors (red for alerts, green for success, amber for warnings)

### B. Typography
**Primary:** Inter or Roboto from Google Fonts
**Secondary:** Source Sans Pro for data-heavy sections
**Hierarchy:** Clear 6-level system (h1-h6) with consistent scaling
**Data display:** Monospace font (Roboto Mono) for metrics and technical values

### C. Layout System
**Spacing:** Tailwind units of 2, 4, 8, and 16 for consistent rhythm
**Grid:** 12-column responsive grid with generous gutters
**Containers:** Max-width constraints for optimal reading on large screens
**Breakpoints:** Standard Tailwind responsive breakpoints

### D. Component Library

**Navigation:**
- Top navigation bar with breadcrumbs
- Collapsible sidebar for module navigation
- Tab-based sub-navigation for complex sections

**Data Display:**
- Card-based layout for village summaries
- Time-series charts with consistent styling
- Interactive map component using Leaflet
- Evidence viewer with hash verification indicators

**Forms:**
- Clear label hierarchy
- Inline validation with helpful error messages
- Progress indicators for multi-step processes
- Offline status indicators

**Status & Feedback:**
- Toast notifications for sync status
- Loading states with skeleton screens
- Verification badges for tamper-evident data
- Offline/online status indicators throughout

### E. Key Features

**Dashboard Layout:**
- Geographic map as primary interface
- Time slider for historical data exploration
- Collapsible panels for detailed metrics
- Village comparison tools

**Evidence Verification:**
- Visual hash verification indicators
- Media preview with metadata
- Verification status badges
- Immutable evidence timeline

**Responsive Design:**
- Mobile-first approach for field workers
- Touch-friendly controls for kiosk interfaces
- Progressive enhancement for desktop users

**Accessibility:**
- High contrast ratios for all text
- Keyboard navigation throughout
- Screen reader compatibility
- Multi-language support consideration

**Performance:**
- Skeleton loading states
- Progressive image loading
- Offline-capable interface elements
- Minimal animation to preserve battery

## Images
**No large hero images** - This is a utility application focused on data and functionality rather than marketing appeal. Images will be primarily user-generated evidence photos and satellite/drone imagery displayed within data cards and evidence viewers.

This design system emphasizes reliability, clarity, and efficiency - essential qualities for a government platform serving rural development needs with limited connectivity constraints.