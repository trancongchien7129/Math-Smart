# Duolingo-Inspired Motion Design Plan for Math Smart

## Project Context
- **Tech Stack**: Vanilla HTML/CSS/JS (no frameworks)
- **Pages**: 10 main pages + auth pages (login, register)
- **Current Animation System**: Basic CSS transitions + keyframes in `design-system.css` + `components.css`
- **Goal**: Upgrade to polished, playful Duolingo-style motion system

---

## 1. Motion Design Tokens (CSS Custom Properties)

### 1.1 Timing Tokens (Extend `:root` in `design-system.css`)
```css
:root {
  /* Duration tokens - Duolingo uses quick, snappy timings */
  --motion-duration-instant: 50ms;    /* Micro-interactions */
  --motion-duration-fast: 120ms;      /* Button presses, hover */
  --motion-duration-base: 200ms;      /* Standard transitions */
  --motion-duration-slow: 300ms;      /* Modals, drawers */
  --motion-duration-slower: 450ms;    /* Page transitions */
  --motion-duration-celebration: 800ms; /* Level up, achievements */

  /* Easing tokens - Natural, spring-like curves */
  --motion-ease-linear: linear;
  --motion-ease-out: cubic-bezier(0.25, 0.46, 0.45, 0.94);      /* Standard exit */
  --motion-ease-in: cubic-bezier(0.55, 0.06, 0.68, 0.19);       /* Standard enter */
  --motion-ease-in-out: cubic-bezier(0.42, 0, 0.58, 1);         /* Smooth both ways */
  --motion-ease-spring: cubic-bezier(0.34, 1.56, 0.64, 1);      /* Bouncy, playful */
  --motion-ease-spring-gentle: cubic-bezier(0.34, 1.2, 0.64, 1); /* Gentler spring */
  --motion-ease-sharp: cubic-bezier(0.4, 0, 0.2, 1);            /* Material-style sharp */
  --motion-ease-elastic: cubic-bezier(0.68, -0.55, 0.27, 1.55); /* Elastic (celebration) */

  /* Composite motion tokens for common patterns */
  --motion-button-press: transform var(--motion-duration-instant) var(--motion-ease-out);
  --motion-button-release: transform var(--motion-duration-fast) var(--motion-ease-spring);
  --motion-card-hover: transform var(--motion-duration-fast) var(--motion-ease-out), 
                       box-shadow var(--motion-duration-fast) var(--motion-ease-out);
  --motion-modal-enter: opacity var(--motion-duration-base) var(--motion-ease-out),
                        transform var(--motion-duration-base) var(--motion-ease-spring);
  --motion-modal-exit: opacity var(--motion-duration-fast) var(--motion-ease-in),
                       transform var(--motion-duration-fast) var(--motion-ease-in);
  --motion-progress-fill: width var(--motion-duration-slow) var(--motion-ease-out);
  --motion-tab-indicator: transform var(--motion-duration-base) var(--motion-ease-spring-gentle);
  --motion-nav-transition: transform var(--motion-duration-base) var(--motion-ease-out),
                           opacity var(--motion-duration-base) var(--motion-ease-out);
}
```

### 1.2 Reduced Motion Override
```css
@media (prefers-reduced-motion: reduce) {
  :root {
    --motion-duration-instant: 0.01ms;
    --motion-duration-fast: 0.01ms;
    --motion-duration-base: 0.01ms;
    --motion-duration-slow: 0.01ms;
    --motion-duration-slower: 0.01ms;
    --motion-duration-celebration: 0.01ms;
  }
}
```

---

## 2. Interactive Component Animations

### 2.1 Buttons - Physical Press Effect
**File**: `design-system.css` (`.btn` and variants)

| State | Transform | Shadow | Duration | Easing |
|-------|-----------|--------|----------|--------|
| Rest | `translateY(0) scale(1)` | `var(--shadow-sm)` | - | - |
| Hover | `translateY(-2px)` | `var(--shadow-md), var(--shadow-glow)` | 120ms | ease-out |
| **Active (Press)** | `translateY(1px) scale(0.98)` | `var(--shadow-sm)` | **50ms** | ease-out |
| Focus-visible | `translateY(-1px)` | + ring | 120ms | ease-out |
| Disabled | `translateY(0) scale(1)` | none | - | - |

**Primary Button Special**: Add subtle glow pulse on hover (not infinite, just once)

### 2.2 Cards - Subtle Lift
**File**: `components.css` (`.card`, `.chapter-card`, `.lesson-card`, `.achievement-card`, etc.)

| State | Transform | Shadow | Border |
|-------|-----------|--------|--------|
| Rest | `translateY(0)` | `var(--shadow-sm)` | `var(--border)` |
| Hover | `translateY(-4px)` | `var(--shadow-lg)` | `var(--primary)` / accent |
| Active | `translateY(-1px)` | `var(--shadow-md)` | - |

Add `will-change: transform, box-shadow` to card bases for performance.

### 2.3 Navigation - Smooth Active Transitions
**Files**: `components.css` (`.sidebar`, `.bottom-nav`), `navigation.js`

- **Sidebar items**: Sliding indicator bar (like Duolingo's side nav)
- **Bottom nav**: Animated indicator pill that slides between tabs
- **Mobile sidebar**: Slide-in/out with `transform: translateX()` + overlay fade

### 2.4 Progress Bars - Animated Updates
**Files**: `design-system.css` (`.progress-fill`), `dashboard.js`, `hanh-trinh.js`

- Use `width` transition with `--motion-progress-fill` token
- Add shimmer sweep on complete (level up)
- Stagger multiple bars on page load (`.stagger-in` exists)

### 2.5 Tabs - Smooth Indicator Movement
**Files**: `learning.css` (chapter tabs), `hanh-trinh.css` (level tabs)

- Animated underline/pill using `transform: translateX()` 
- Match Duolingo's tab indicator: fluid, spring-based movement

### 2.6 Modals - Scale + Fade Entrance/Exit
**Files**: `components.css` (`.modal`, `.modal-overlay`)

| Phase | Animation |
|-------|-----------|
| Enter | `opacity: 0 → 1` + `scale(0.95) → scale(1)` | 200ms | spring |
| Exit | `opacity: 1 → 0` + `scale(1) → scale(0.95)` | 120ms | ease-in |
| Overlay | `opacity: 0 → 1` | 120ms | ease-out |

### 2.7 Dropdowns - Smooth Expansion
**Files**: `components.css` (`.dropdown-menu`), `navigation.js`

- Enter: `opacity: 0 → 1` + `translateY(-8px) → 0` + `scale(0.98) → 1` | 150ms | spring-gentle
- Exit: Reverse | 100ms | ease-in
- Anchor to trigger with `transform-origin`

### 2.8 Tooltips - Subtle Fade + Movement
**Files**: `components.css` (new `.tooltip` component)

- Enter: `opacity: 0 → 1` + `translateY(4px) → 0` | 120ms | ease-out
- Exit: Reverse | 80ms | ease-in
- Position with CSS `anchor-positioning` where supported, fallback to JS

---

## 3. Learning Experience Animations

### 3.1 Correct Answer - Satisfying Success
**Files**: `quiz.js`, `design-system.css` (new keyframes)

**Sequence** (total ~600ms):
1. **Instant** (0ms): Button press feedback
2. **50ms**: Checkmark appears with `scale(0) → 1` spring + green flash
3. **150ms**: XP popup animates up + fade (`--motion-duration-celebration`)
4. **300ms**: Progress bar fills with shimmer
5. **Optional**: Confetti burst (CSS-only, reduced-motion safe)

**CSS Keyframes**:
```css
@keyframes answerCorrect {
  0% { transform: scale(0.5); opacity: 0; }
  50% { transform: scale(1.1); }
  100% { transform: scale(1); opacity: 1; }
}
@keyframes xpPopup {
  0% { transform: translateY(0) scale(1); opacity: 1; }
  100% { transform: translateY(-40px) scale(1.1); opacity: 0; }
}
@keyframes progressShimmer {
  0% { background-position: -200% 0; }
  100% { background-position: 200% 0; }
}
```

### 3.2 Incorrect Answer - Subtle Shake
**Files**: `quiz.js`, `design-system.css`

- **Shake**: `translateX(-6px) → 6px → -4px → 4px → 0` | 400ms | ease-out
- **Color flash**: Border turns danger color, then fades back
- **No harsh red screen** - gentle, encouraging
- **Haptic feedback** (if supported): `navigator.vibrate([50, 30, 50])`

### 3.3 Lesson/Level Completion - Celebratory
**Files**: `hanh-trinh.js`, `quiz.js`, `design-system.css`

**Level Complete** (~1200ms):
1. **Progress bar** fills completely with shimmer sweep
2. **Star burst** animation (3 stars, staggered)
3. **XP counter** animates number (count-up)
4. **Level badge** pulse + scale (spring)
5. **Confetti** (CSS, respects reduced-motion)

**Chapter Complete** (~2000ms):
- All above + chapter card celebration animation
- Unlock next chapter with "unlock" animation (lock → open)

### 3.4 XP & Score Updates - Animated Number Transitions
**Files**: `dashboard.js`, `gamification.js`, `design-system.css`

- **Count-up animation**: Use `requestAnimationFrame` or CSS `@property` for numeric interpolation
- **XP bar**: Smooth width transition + shimmer on milestone
- **Level badge**: Scale pulse on level up
- **Stat cards**: Number counter with comma formatting

### 3.5 Question Transitions - Smooth Slide/Fade
**File**: `quiz.js` (renderQuestion function)

- **Exit current**: `opacity: 1 → 0` + `translateX(-20px)` | 150ms | ease-in
- **Enter next**: `opacity: 0 → 1` + `translateX(20px) → 0` | 200ms | spring-gentle
- **Stagger**: Question text → Options → Timer
- **Preserve scroll position** for long questions

### 3.6 Progress Updates - Animated Visual Feedback
**Files**: `dashboard.js`, `hanh-trinh.js`, `ban-do-nang-luc.js`

- **Radar chart** (competency map): Animate path drawing on load
- **Chapter mastery rings**: Stroke-dashoffset animation
- **Level nodes** (learning path): Pulse on unlock, slide on progress
- **Stat trends**: Slide-in from bottom on dashboard load

---

## 4. Visual Quality Standards

### 4.1 Easing Philosophy
- **Default**: `--motion-ease-out` (natural deceleration)
- **Playful/Entrance**: `--motion-ease-spring-gentle` 
- **Celebration**: `--motion-ease-elastic` (slight overshoot)
- **Exit**: `--motion-ease-in` (quick departure)
- **Continuous**: `--motion-ease-linear` (spinners, progress)

### 4.2 Duration Consistency
| Interaction Type | Duration |
|------------------|----------|
| Micro (button press, checkbox) | 50-80ms |
| Standard (hover, focus, tooltip) | 120-200ms |
| Component (modal, dropdown, tab) | 200-300ms |
| Page/Section (sidebar, nav) | 300-450ms |
| Celebration (level up, achievement) | 800-2000ms |

### 4.3 Theme Compatibility
- All animations use CSS variables (`var(--primary)`, `var(--shadow-glow)`)
- Works identically in light/dark mode
- Shadows adapt: lighter in light mode, deeper in dark mode

### 4.4 Reduced Motion Compliance
- All keyframe animations wrapped in `@media (prefers-reduced-motion: reduce)`
- JavaScript animations check `window.matchMedia('(prefers-reduced-motion: reduce)').matches`
- Instant transitions (0.01ms) for reduced motion users
- No motion-sickness triggers (no parallax, no large-scale rotations)

---

## 5. Performance Optimization

### 5.1 CSS-Only Where Possible
- Prefer `transform` + `opacity` (compositor-only)
- Avoid animating `width`, `height`, `top`, `left`, `margin`
- Use `will-change` sparingly on active elements only
- Remove `will-change` after animation ends (JS cleanup)

### 5.2 Minimize Layout Thrashing
- Batch DOM reads/writes in JS animations
- Use `requestAnimationFrame` for JS-driven animations
- CSS animations preferred over JS for simple transitions

### 5.3 Box-Shadow Animation Care
- Animate `box-shadow` only on hover/active (short duration)
- Use `filter: drop-shadow()` for complex shapes (cheaper)
- Avoid animating blur radius on large elements

### 5.4 Low-End Device Testing
- Test with CPU throttling (4x slowdown)
- Ensure 60fps on 10-year-old hardware
- Disable non-essential animations if FPS drops

---

## 6. Implementation Tasks (Ordered)

### Phase 1: Foundation (Motion Tokens)
- [ ] **Task 1.1**: Add motion tokens to `design-system.css` `:root`
- [ ] **Task 1.2**: Add reduced motion overrides for new tokens
- [ ] **Task 1.3**: Create base keyframes (answerCorrect, xpPopup, progressShimmer, etc.)
- [ ] **Task 1.4**: Create utility classes (`.motion-safe`, `.motion-reduced`)

### Phase 2: Core Components
- [ ] **Task 2.1**: Upgrade `.btn` press states in `design-system.css`
- [ ] **Task 2.2**: Upgrade card hover/lift in `components.css`
- [ ] **Task 2.3**: Add sidebar/bottom-nav indicator animations in `components.css` + `navigation.js`
- [ ] **Task 2.4**: Upgrade progress bars in `design-system.css`
- [ ] **Task 2.5**: Add tab indicator animation in `learning.css` + `components.css`
- [ ] **Task 2.6**: Upgrade modal enter/exit in `components.css`
- [ ] **Task 2.7**: Upgrade dropdown animations in `components.css`
- [ ] **Task 2.8**: Add tooltip component in `components.css`

### Phase 3: Learning Experience
- [ ] **Task 3.1**: Correct answer animation in `quiz.js` + `design-system.css`
- [ ] **Task 3.2**: Incorrect answer shake in `quiz.js` + `design-system.css`
- [ ] **Task 3.3**: Level completion celebration in `hanh-trinh.js` + `quiz.js`
- [ ] **Task 3.4**: XP count-up animation in `gamification.js` + `dashboard.js`
- [ ] **Task 3.5**: Question transition animations in `quiz.js`
- [ ] **Task 3.6**: Progress visualizations (radar, rings, nodes) in respective JS files

### Phase 4: Page Audit & Polish
- [ ] **Task 4.1**: Dashboard - XP bar, stat cards, chapter cards, activity feed
- [ ] **Task 4.2**: Learning (hoc-toan) - chapter tabs, lesson cards, detail modal
- [ ] **Task 4.3**: Learning Path (hanh-trinh) - level nodes, progress rings, unlock
- [ ] **Task 4.4**: Quiz (lam-bai) - all answer feedback, timer, result screen
- [ ] **Task 4.5**: Competency Map - radar chart draw, node interactions
- [ ] **Task 4.6**: Mistake Notebook - list items, detail modal, resolve action
- [ ] **Task 4.7**: Math Lab - tool switching, canvas interactions
- [ ] **Task 4.8**: Achievements - card unlock, rarity glow, progress
- [ ] **Task 4.9**: Settings - toggles, dropdowns, save feedback
- [ ] **Task 4.10**: Auth pages - form validation, submit feedback

### Phase 5: Testing & Validation
- [ ] **Task 5.1**: Cross-browser testing (Chrome, Firefox, Safari, Edge)
- [ ] **Task 5.2**: Reduced motion verification
- [ ] **Task 5.3**: Dark/light theme verification
- [ ] **Task 5.4**: Performance profiling (Lighthouse, DevTools)
- [ ] **Task 5.5**: Mobile testing (iOS Safari, Chrome Android)
- [ ] **Task 5.6**: Accessibility audit (focus order, motion, contrast)

---

## 7. Files to Modify

### Core CSS
| File | Changes |
|------|---------|
| `css/design-system.css` | Motion tokens, keyframes, button upgrades, progress bars, utility classes |
| `css/components.css` | Cards, modals, dropdowns, tooltips, sidebar/bottom-nav indicators, tabs |
| `css/learning.css` | Chapter tab indicator |
| `css/auth.css` | Form validation feedback |

### JavaScript
| File | Changes |
|------|---------|
| `js/quiz.js` | Answer feedback, question transitions, result celebration |
| `js/hanh-trinh.js` | Level node animations, progress rings, unlock effects |
| `js/dashboard.js` | XP bar animation, stat counters, chapter card entrance |
| `js/gamification.js` | XP count-up, level up trigger |
| `js/navigation.js` | Sidebar/bottom-nav smooth transitions |
| `js/learning.js` | Lesson card entrance, modal transitions |
| `js/ban-do-nang-luc.js` | Radar chart draw animation, node interactions |
| `js/mistakes.js` | List item animations, modal |
| `js/lab.js` | Tool transitions |
| `js/thanh-tich.js` | Achievement unlock, progress animation |
| `js/cai-dat.js` | Toggle animations, save feedback |

---

## 8. Risk Mitigation

| Risk | Mitigation |
|------|------------|
| Animation jank on low-end | Test with CPU throttling; provide `--motion-reduced` class for manual override |
| Browser compatibility | Use `@supports` for modern features; graceful degradation |
| Reduced motion not respected | Central `prefersReducedMotion` check in `app.js`; all JS animations gate through it |
| Breaking existing functionality | Incremental rollout per page; regression test checklist |
| Over-animation fatigue | Strict duration limits; celebration only on meaningful milestones |

---

## 9. Validation Criteria

### Functional
- [ ] All existing interactions work identically
- [ ] No console errors introduced
- [ ] Supabase/auth integration unchanged
- [ ] Data flow unchanged

### Visual
- [ ] Buttons feel "physical" on press
- [ ] Cards lift naturally on hover
- [ ] Navigation indicators glide smoothly
- [ ] Progress bars animate on value change
- [ ] Correct answers feel rewarding
- [ ] Incorrect answers feel gentle
- [ ] Level ups feel celebratory
- [ ] Page transitions feel coherent

### Technical
- [ ] `prefers-reduced-motion` disables all non-essential motion
- [ ] 60fps on 4x CPU throttle
- [ ] No layout shift (CLS = 0)
- [ ] Works in light/dark themes
- [ ] No new dependencies added

---

## 10. Open Questions

1. **Celebration intensity**: How much confetti/particles? (Duolingo uses canvas confetti; we prefer CSS-only for performance)
2. **Sound feedback**: Duolingo uses sound; should we add optional audio cues?
3. **Haptic feedback**: Use `navigator.vibrate()` on mobile for button press/errors?
4. **Page transition style**: Slide? Fade? None? (Current: instant with class toggle)
5. **Stagger delays**: Use fixed 60ms increments or Fibonacci-based?

---

## 11. Recommended Next Step

**Start with Phase 1 (Foundation)** - Establish motion tokens and keyframes in `design-system.css`. This is the lowest-risk, highest-impact starting point that enables all subsequent work.

Would you like me to proceed with creating the detailed implementation plan for Phase 1, or do you have preferences on any of the open questions above?