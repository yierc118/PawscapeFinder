# Pawscape Design Guidelines

## Design Approach: Utility-Focused Map Application

**Primary Design Direction**: Clean, bright, and minimal interface that prioritizes the interactive map while providing quick access to essential park information. The design should feel friendly and approachable, reflecting the dog-owner community.

## Core Design Elements

### A. Color Palette

**Light Mode (Primary)**
- Background: 0 0% 100% (pure white for cards/panels)
- Surface: 0 0% 98% (subtle off-white for UI elements)
- Primary: 142 76% 36% (vibrant, friendly green - represents parks/nature)
- Accent: 199 89% 48% (bright, trustworthy blue for interactive elements)
- Text Primary: 220 13% 18% (dark slate for readability)
- Text Secondary: 220 9% 46% (medium gray for supporting text)
- Border: 220 13% 91% (subtle borders that don't compete with map)
- Success: 142 76% 36% (uses primary green)
- Map Overlay: 0 0% 100% with 95% opacity (semi-transparent white panels)

**Dark Mode** (for evening park searches)
- Background: 222 47% 11% (deep navy blue)
- Surface: 217 33% 17% (slightly lighter navy for cards)
- Text on dark: 0 0% 98% (near white)
- Borders on dark: 217 19% 27%

### B. Typography

**Font Stack**: 
- Primary: 'Inter' via Google Fonts (modern, highly readable at small sizes)
- Fallback: -apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui

**Type Scale**:
- Hero/Page Title: text-2xl sm:text-3xl, font-bold (park names in detail view)
- Section Headers: text-lg sm:text-xl, font-semibold (category labels)
- Body: text-sm sm:text-base, font-normal (park descriptions, addresses)
- Small/Labels: text-xs sm:text-sm, font-medium (district tags, navigation labels)
- Micro: text-xs (timestamps, metadata)

**Line Height**: Use relaxed line heights for readability (leading-relaxed for body text)

### C. Layout System

**Spacing Primitives**: Use Tailwind units of 2, 3, 4, 6, 8, 12, 16 for consistent rhythm
- Component padding: p-4 (cards), p-3 (compact elements)
- Section spacing: gap-6 or gap-8 between major UI sections
- Icon-to-text spacing: gap-2 or gap-3
- Bottom navigation height: h-16 with safe-area padding

**Map-Centric Layout**:
- Full viewport map as base layer (h-screen w-full)
- Floating UI panels overlay map with subtle shadows and blur backgrounds
- Bottom navigation fixed at viewport bottom (fixed bottom-0)
- Search bar floating at top (fixed top-4)
- Detail sidebar slides from right or bottom (mobile: bottom sheet, desktop: right panel)

**Grid System**:
- Search/Filter bar: Single column with flex layout for controls
- Park list (if shown): Single column cards on mobile, 2-column on tablet+
- Detail view: Single column for content, max-w-md to lg for readability

### D. Component Library

**1. Map Components**
- Custom paw print markers (SVG icon from Heroicons or Font Awesome)
- Marker colors: Primary green for regular parks, accent blue for featured/favorited
- Cluster markers: Rounded circles showing count, scale on hover
- Popup cards: White background, rounded-xl, shadow-lg, p-4
- Popup content: Park name (font-semibold), address (text-sm text-gray-600), "More Details" link (text-primary)

**2. Search & Filter Bar**
- Floating container: Fixed top-4, mx-4, rounded-full, bg-white, shadow-md
- Search input: Rounded-full, pl-10 (icon space), border-gray-200, focus:ring-primary
- Filter button: Rounded-full, text-sm, px-4, py-2, border with hover:bg-gray-50
- District filter chips: Rounded-full, px-3, py-1.5, text-xs, bg-gray-100 when inactive, bg-primary text-white when active

**3. Bottom Navigation**
- Container: Fixed bottom-0, w-full, h-16, bg-white, border-t border-gray-200
- Nav items: Flex justify-around, each item is flex-col items-center gap-1
- Icons: w-6 h-6, text-gray-600 inactive, text-primary active
- Labels: text-xs, text-gray-600 inactive, text-primary font-medium active
- Icons from Heroicons: home, map, heart (saved), user-circle (profile), photo (album)

**4. Detail Panel/Sidebar**
- Desktop: Fixed right-0, w-96, h-full, bg-white, shadow-xl, slide-in animation
- Mobile: Fixed bottom-0, w-full, max-h-[80vh], rounded-t-2xl, bg-white, drag handle at top
- Header: p-6, border-b, park name (text-2xl font-bold), close button (top-right)
- Content: p-6, space-y-4
- Sections: Address (with map pin icon), District tag, Facilities list, Directions button

**5. Park Cards** (if list view)
- Container: Rounded-xl, bg-white, shadow-sm, hover:shadow-md, transition, p-4
- Header: Flex justify-between, park name + favorite heart icon
- Body: space-y-2, district tag (badge), address (text-sm), distance (if available)
- Footer: Text link "View on map" with arrow icon, text-primary

**6. Badges & Tags**
- District tags: Inline-flex, rounded-full, px-2.5, py-0.5, text-xs font-medium
- Color coding: Sheung Wan (bg-green-100 text-green-800), Kennedy Town (bg-blue-100 text-blue-800), Sai Kung (bg-amber-100 text-amber-800)
- Facility tags: Similar style, bg-gray-100 text-gray-700

**7. Buttons**
- Primary CTA: Rounded-full, bg-primary, text-white, px-6, py-2.5, font-medium, shadow-sm, hover:bg-primary/90
- Secondary: Rounded-full, border-2 border-primary, text-primary, px-6, py-2.5, font-medium
- Icon buttons: Rounded-full, w-10 h-10, flex items-center justify-center, hover:bg-gray-100

### E. Interactive Elements

**Animations** (minimal, purposeful):
- Panel slide-ins: duration-300 ease-out
- Marker pulse on select: animate-pulse once
- Bottom sheet drag interactions (mobile)
- Smooth map panning/zooming (Leaflet default)

**Micro-interactions**:
- Favorite heart: Scale and color change on toggle
- Filter chips: Background and text color transition
- Card hover: Subtle lift with shadow increase (translate-y-[-2px])

### F. Map Styling

**Leaflet Configuration**:
- Use bright, clean OpenStreetMap tiles or Mapbox Light style
- Zoom range: 11-18 (neighborhood to street level)
- Custom paw marker: 32x32px, primary green fill, white background circle
- Selected marker: Larger scale (40x40px), accent blue
- Popup max-width: 280px on mobile, 320px on desktop

### G. Accessibility

- Minimum touch targets: 44x44px (bottom nav items, buttons)
- Color contrast ratio: 4.5:1 for text, 3:1 for interactive elements
- Focus states: ring-2 ring-primary ring-offset-2
- Screen reader labels for icon-only buttons
- Skip to map content link

### H. Imagery

**No large hero image required** - this is a map-first utility app. The interactive map IS the visual hero.

**Icon Usage**:
- Map marker icons: Custom paw print SVG (vibrant green)
- Navigation icons: Heroicons outline set
- Facility icons: Heroicons or Font Awesome (water droplet, fence, bench, etc.)
- Status icons: Check marks, location pins

**Optional decorative elements**:
- Subtle paw print pattern in empty states (very light opacity)
- Dog illustration in onboarding (if added later) - friendly, minimal line art style

## Design Principles

1. **Map-First**: Every UI decision prioritizes map visibility and interaction
2. **Information Scent**: Clear visual hierarchy guides users to park details quickly
3. **Familiar Patterns**: Use standard map interactions and mobile navigation conventions
4. **Friendly Efficiency**: Professional and clean, but warm and approachable for dog owners
5. **Performance**: Lightweight UI that doesn't slow map rendering or data fetching