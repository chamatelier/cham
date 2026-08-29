# Design System & Guidelines — Chạm Atelier

## Mission

Create implementation-ready, token-driven UI guidance for **Chạm Atelier** (`chamatelier.vn`) optimized for visual craftsmanship, accessibility (WCAG 2.2 AA), brand consistency, and performance across all digital touchpoints.

---

## Brand Identity

- **Brand Name**: Chạm Atelier (*"A Touch to Remember"*)
- **Tagline**: *"Từ thiết kế sáng tạo, in ấn cao cấp đến hệ sinh thái sản phẩm thủ công mang tinh thần Việt đương đại."*
- **Audience**: Khách hàng cá nhân và doanh nghiệp tìm kiếm giải pháp thiết kế nhận diện thương hiệu, bao bì, in ấn cao cấp và các sản phẩm quà tặng / thủ công tinh xảo.
- **Brand Personality**: Tinh tế, ấm áp, thủ công cao cấp (Warm Craftsmanship), đương đại, chỉn chu và đậm bản sắc văn hoá.

---

## Design Tokens & Foundations

### 1. Color Palette (Warm Craftsmanship Palette)

| Token | CSS Variable / Tailwind | Light Mode (Default) | Dark Mode | Usage |
| :--- | :--- | :--- | :--- | :--- |
| **Primary** | `--color-primary` / `var(--primary)` | `#6d4c2b` (Earthy Brown) | `#8d633b` | Tiêu đề chính, nút nhấn chính, brand accent |
| **Background** | `--color-background` / `var(--background)` | `#fdfbf7` (Soft Warm White) | `#1c1917` | Nền trang tổng thể |
| **Foreground** | `--color-foreground` / `var(--foreground)` | `#1c1917` (Warm Charcoal) | `#fdfbf7` | Văn bản nội dung, body text |
| **Accent** | `--color-accent` / `var(--accent)` | `#b45309` (Warm Amber/Terracotta) | `#d97706` | Điểm nhấn, hover state, link highlights, badge |
| **Accent Blue / Deep** | `--color-accent-blue` / `var(--accent-blue)` | `#78350f` (Deep Wood/Amber) | `#b45309` | Active nav, secondary accents |
| **Muted Surface** | `--color-muted` / `var(--muted)` | `#f4efe6` (Warm Beige) | `#292524` | Card background, container nền phụ, code blocks |
| **Muted Text** | `--color-muted-foreground` / `var(--muted-foreground)` | `#78716c` (Stone Gray) | `#a8a29e` | Metadata, caption, subtitle, placeholder |
| **Border** | `--color-border` / `var(--border)` | `#e7dfd5` (Soft Warm Border) | `#44403c` | Đường viền card, divider, table border |

### 2. Typography

- **Body Font (`--font-app`)**: Inter (`--font-inter`, sans-serif) — Tối ưu cho độ đọc cao, rõ ràng ở mọi kích thước văn bản.
- **Heading Font (`--font-heading`)**: Cormorant Garamond / Serif (`--font-serif-heading`, serif) — Tạo cảm giác sang trọng, thủ công mỹ thuật và thanh lịch.
- **Typography Scale**:
  - `Display / Hero H1`: 2.5rem – 3.75rem (40px – 60px), Font-weight: 600, Line-height: 1.15
  - `Section H2`: 1.875rem – 2.25rem (30px – 36px), Font-weight: 600, Line-height: 1.25
  - `Card / Subsection H3`: 1.25rem – 1.5rem (20px – 24px), Font-weight: 600, Line-height: 1.35
  - `Body / Paragraph`: 1rem (16px), Line-height: 1.75
  - `Small / Metadata / Caption`: 0.8125rem – 0.875rem (13px – 14px), Line-height: 1.5

### 3. Spacing & Layout Tokens

- **Max Layout Width**: `--max-w-app` = `80rem` (`max-w-7xl` / 1280px)
- **Container Padding**: `px-6 sm:px-8`
- **Spacing Scale**:
  - `space-1`: 0.25rem (4px)
  - `space-2`: 0.5rem (8px)
  - `space-3`: 0.75rem (12px)
  - `space-4`: 1rem (16px)
  - `space-6`: 1.5rem (24px)
  - `space-8`: 2rem (32px)
  - `space-12`: 3rem (48px)
  - `space-16`: 4rem (64px)

### 4. Radius & Elevation

- **Radius**:
  - Base: `0.375rem` (6px)
  - Large / Card: `0.75rem` – `1rem` (12px – 16px)
  - Full / Pill: `9999px` (Buttons, tags, badges)
- **Shadows**:
  - Subtle: `0 1px 3px rgba(0, 0, 0, 0.05)`
  - Elevated / Hover: `0 10px 25px -5px rgba(109, 76, 43, 0.08)`

---

## Component Guidance & States

### Interactive States Checklist
Every interactive component (Buttons, Links, Inputs, Cards) **must** define:
1. **Default**: Clear contrast and recognizable affordance.
2. **Hover**: Smooth color/transform transition (`duration-200` to `duration-300`).
3. **Focus-Visible**: Accessible 2px dashed/solid outline with offset (`outline-accent focus-visible:outline-2 focus-visible:outline-offset-2`).
4. **Active / Pressed**: Subtle scale or shade feedback.
5. **Disabled**: Reduced opacity (`opacity-50`), `pointer-events-none`, and `cursor-not-allowed`.

### Navigation & Header
- Sticky header with translucent blur on scroll (`backdrop-blur-md bg-background/90`).
- Bottom border appears on scroll (`header-scrolled`).
- Active link marked with `active-nav` class (`text-accent-blue border-b-2`).

### Quick Action / Floating Buttons (e.g. Zalo Contact)
- Fixed at viewport edge (`bottom-6 right-6`), high z-index (`z-50`).
- Pulse animation or prominent color with clear tooltip / accessible label (`aria-label="Liên hệ qua Zalo"`).

---

## Accessibility Standards (WCAG 2.2 AA)

- **Contrast**: Contrast ratio **must** be at least `4.5:1` for normal text and `3:1` for large text/headings against backgrounds.
- **Keyboard Navigation**: All interactive elements **must** be reachable and operable via standard `Tab`, `Enter`, and `Space` keys.
- **Focus Indicators**: Focus indicators **must not** be hidden (`outline: none` without replacement is strictly forbidden).
- **Semantics**: Use native semantic HTML elements (`<header>`, `<main>`, `<nav>`, `<article>`, `<section>`, `<footer>`, `<button>`, `<a>`).
- **Images**: All informational images **must** have meaningful `alt` descriptions in Vietnamese. Decorative images should have `alt=""` or `aria-hidden="true"`.

---

## Writing & Content Guidelines

- **Tone**: Trân trọng, thanh lịch, đáng tin cậy, giàu cảm xúc nhưng súc tích và hướng đến chất lượng.
- **Language**: Tiếng Việt chuẩn mực, hỗ trợ danh xưng thương hiệu nhất quán (*Chạm Atelier*).
- **Action Buttons**: Động từ rõ ràng (e.g., *"Khám phá dịch vụ"*, *"Liên hệ tư vấn"*, *"Xem chi tiết"*).

---

## Rules: Do's & Don'ts

### Do:
- **Must** use CSS token variables (`var(--primary)`, `var(--background)`, etc.) or Tailwind theme utilities rather than arbitrary hardcoded values.
- **Must** ensure responsive adaptations across Mobile (<640px), Tablet (640px–1024px), and Desktop (>1024px).
- **Must** preserve generous whitespace to maintain the artisanal, clean aesthetic.

### Don't:
- **Do not** introduce high-saturation neon colors or cold corporate blues that clash with the warm craftsmanship tone.
- **Do not** hide visible focus rings for keyboard users.
- **Do not** use low-contrast text combinations (e.g. light gray on soft white).

---

## QA & Review Checklist

- [ ] All typography uses the designated serif heading and sans body tokens.
- [ ] Color contrast passes WCAG AA check on both default light background (`#fdfbf7`) and muted containers.
- [ ] Hover and focus-visible states work reliably across all clickable components.
- [ ] Sticky header and floating CTAs do not block critical content on mobile screens.
- [ ] Images and icons scale cleanly without layout shifts.
