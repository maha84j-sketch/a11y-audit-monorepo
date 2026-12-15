# Accessibility and Architecture Audit

- **Website:** Integrated Government Online Directory (IGOD), https://igod.gov.in/
- **Page tested:** Home page
- **Date:** 15 December 2026, 3:15 PM IST
- **Browser / device:** Chrome (Chromium 158), desktop emulation, Lighthouse 13.5.0

## Lighthouse scores
| Performance | Accessibility | Best practices | SEO |
|---|---|---|---|
| 74 | 83 | 100 | 100 |

Screenshots: `screenshots/lighthouse.png`, `screenshots/issues-overview.png`

Performance metrics: First Contentful Paint 1.0 s, Largest Contentful Paint 2.2 s, Total Blocking Time 290 ms, Cumulative Layout Shift 0.001, Speed Index 1.7 s.

## Keyboard-only pass
| Check | Pass/Fail | Notes |
|---|---|---|
| Skip link present | Pass | "Skip to main content" is shown at the top of the page |
| Focus is visible | Pass | Clear outline seen on the myScheme link (india.gov.in test); repeat on IGOD |
| Tab order follows the visual order | _TODO_ | |
| Menus open with Enter/Space and close with Esc | _TODO_ | |
| No keyboard trap | _TODO_ | |

## Issues
Priority: **High** blocks a task, **Medium** makes it hard, **Low** is a minor annoyance.

### Issue 1: Carousel buttons have no accessible name
- **Type:** Accessibility (Lighthouse: Names and labels)
- **Where:** `button.owl-prev.disabled`, `button.owl-next` (carousel previous/next buttons)
- **Evidence:** Lighthouse failing elements (screenshot: `screenshots/issue-1.png`)
- **Impact:** Screen readers announce only "button", so blind users cannot tell what the buttons do.
- **Priority:** High
- **Fix:** Add `aria-label="Previous slide"` and `aria-label="Next slide"` (or visible text), and use `aria-disabled` for the disabled state.

### Issue 2: Link has no discernible name
- **Type:** Accessibility (Lighthouse: Names and labels)
- **Where:** `a.cat-menu` (categories menu link)
- **Evidence:** Lighthouse failing element (screenshot: `screenshots/issue-2.png`)
- **Impact:** A screen reader user hears an unnamed link and cannot know it opens the categories menu.
- **Priority:** High
- **Fix:** Add link text or `aria-label="Organization categories"`. If it contains an icon only, give the icon an accessible name.

### Issue 3: Text and background colours lack sufficient contrast
- **Type:** Accessibility (Lighthouse: Contrast)
- **Where:** `a.font-increase`, `a.font-decrease`, `span.m-hide`, `span.btn`, `div.btn-cat` and several `span` / `ul` elements in the header
- **Evidence:** Lighthouse lists 14 failing elements (screenshot: `screenshots/issue-3.png`)
- **Impact:** Low-vision users and anyone in bright light may be unable to read header and menu text.
- **Priority:** Medium
- **Fix:** Darken the text or change the background so contrast is at least 4.5:1 for normal text (3:1 for large text).

### Issue 4: Touch targets too small or too close together
- **Type:** Accessibility (Lighthouse: Best practices)
- **Where:** Four `a` links flagged by Lighthouse
- **Evidence:** Lighthouse failing elements (screenshot: `screenshots/issue-4.png`)
- **Impact:** Users with tremors, large fingers or motor impairments tap the wrong link, especially on mobile.
- **Priority:** Medium
- **Fix:** Make targets at least 24×24 CSS px (ideally 44×44) and add spacing between neighbouring links.

### Issue 5: `role="none"` / `role="presentation"` conflicts on carousel buttons
- **Type:** Accessibility / code structure (Lighthouse: Best practices)
- **Where:** `button.owl-prev.disabled`, `button.owl-next`
- **Evidence:** Lighthouse failing elements (screenshot: `screenshots/issue-5.png`)
- **Impact:** The role tells assistive technology to ignore the element, yet it is focusable, so the result is unpredictable. This is the same pair of buttons as Issue 1.
- **Priority:** Low
- **Fix:** Remove `role="none"` / `role="presentation"` from the buttons. Fix this together with Issue 1.

## Remediation order
1. Issues 1 and 5 (same buttons, one change)
2. Issue 2
3. Issue 3
4. Issue 4
