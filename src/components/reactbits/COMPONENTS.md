# React Bits Component Registry — ATELIER NOIR

All 30 components below were fetched directly from the official React Bits TypeScript + CSS registry (`https://reactbits.dev/r/<Name>-TS-CSS.json`) and stored in `src/components/reactbits/<Name>/`.

| Component | Category | Dependencies | Where Used | Patches |
| :--- | :--- | :--- | :--- | :--- |
| `SplitText` | Text | `gsap`, `@gsap/react` | Section 01 Hero `h1`, Section 03 Projects heading, Section 09 Testimonials, Section 11 Final CTA, sub-page headings | None |
| `BlurText` | Text | `motion` | Section 01 Hero subtitle, Section 04 Services heading, Section 09 Quote transition, Section 11 CTA subhead, Section 12 Footer brand line | None |
| `TextType` | Text | `gsap` | Section 01 Hero specialties line | None |
| `ScrollReveal` | Text | `gsap` | Section 02 Studio Intro heading, Section 06 Philosophy quote, StudioPage practice heading | Added optional `as` prop (default `'h2'`) for semantic flexibility |
| `ScrollFloat` | Text | `gsap` | Section 10 Journal heading | Added optional `as` prop (default `'h2'`) for semantic flexibility |
| `CountUp` | Text | `motion` | Section 02 Studio stats (demo-marked), Section 07 Process stats (demo-marked) | None |
| `VariableProximity` | Text | CSS + variable font | Section 06 Design Philosophy statement (desktop pointer) | None (overridden via `src/styles/reactbits-overrides.css` to Manrope variable font) |
| `TrueFocus` | Text | `motion` | Section 06 Design Philosophy (`Clarity · Restraint · Permanence`) | None (styled via `src/styles/reactbits-overrides.css`) |
| `ShinyText` | Text | CSS/Canvas | Section 10 Journal featured monograph label | None |
| `FadeContent` | Animation | `gsap` | Section 04 Services (`develop`/`fade`/`focus`), Section 10 Journal cards, Section 11 CTA backdrop (`mist`), detail pages | None |
| `AnimatedContent` | Animation | `gsap` | Section 02 Courtyard plate (`wipe="up"`), Section 05 Before/After header, Section 09 Carousel plate, Section 12 Footer columns | None |
| `TiltedCard` | Component | Pointer + CSS | Section 03 Featured Monograph card, Section 10 Journal featured essay card | None |
| `Magnet` | Animation | Pointer spring | Section 01 Hero CTA, Section 11 Final CTA, Floating GlassSurface CTA, Section 12 Footer social links | None |
| `GlareHover` | Animation | CSS/Pointer | Section 01 Hero CTA, Section 04 Primary Service photo, Section 11 Final CTA | None |
| `GradualBlur` | Animation | CSS backdrop-filter | Section 01 Hero bottom edge, Section 06 edges, Section 08 interlude edges, Section 12 Footer top edge | None |
| `Noise` | Background | Canvas | Global subtle grain overlay (`NavigationShell`) + Section 08 Interlude & Section 11 CTA local texture | None |
| `StaggeredMenu` | Component | `gsap` | Mobile/tablet navigation (`< 1024px`, `NavigationShell`) | Added Escape-to-close, close-on-link-click, and `onNavigate` callback for SPA routing |
| `PillNav` | Component | Physics RAF | Desktop primary navigation (`>= 1024px`, `NavigationShell`) | None (logo sizing overridden via `src/styles/reactbits-overrides.css`) |
| `TargetCursor` | Animation | Pointer spring | Desktop fine-pointer reticle targeting `.cursor-target` cards and CTAs (`NavigationShell`) | None |
| `ClickSpark` | Animation | Canvas | Global subtle micro-spark feedback wrapper (`NavigationShell`) | None |
| `DomeGallery` | Component | `@use-gesture/react` | `/experience` page full-viewport dome on desktop/tablet (`ExperiencePage`) | None |
| `ChromaGrid` | Component | Pointer spotlight | `/projects` "Studio Archive" curated spotlight (`ProjectsPage`) | None |
| `BubbleMenu` | Component | `gsap` | `/experience` page exclusive experimental navigation (`ExperiencePage`) | Added `onNavigate`, Escape-to-close, and close-on-link-click |
| `GlassSurface` | Component | SVG/WebGL | Floating "Start your project" inquiry capsule (`NavigationShell`) | None (dark obsidian theme override in `src/styles/reactbits-overrides.css`) |
| `OrbitImages` | Animation | SVG Path | `/studio` Material Explorer (`MaterialExplorer`) | None |
| `CircularGallery` | Component | WebGL / Canvas | Project detail immersive gallery (`/projects/:slug`) & `/experience` mobile fallback | None |
| `ImageTrail` | Animation | `gsap` | `/studio` "Studio Moments" bounded desktop pointer panel (`StudioPage`) | None |
| `AnimatedList` | Component | `@hugeicons/react` | Section 07 Process 5-stage selector | None |
| `Masonry` | Component | `@hugeicons/react` | Section 03 Projects asymmetric grid & `/projects` index | Added `.masonry__cta` `"VIEW PROJECT ↗"` element inside caption |
| `ScrollExpand` | Animation | Scroll RAF | Section 08 Cinematic Interlude expanding frame | None |

## Custom Components (`src/components/custom/`)
- `BeforeAfterSlider.tsx` — Custom accessible pointer + touch + keyboard (`role="slider"`) before/after architectural comparison slider with pair switcher.
- `InquiryWizard.tsx` — Multi-step Zod + React Hook Form inquiry questionnaire + direct contact form wired to `POST /api/inquiry` and `POST /api/contact`.
- `InquiryModal.tsx` — Accessible dialog modal wrapping `InquiryWizard` with Escape-to-close and focus restoration.
- `MaterialExplorer.tsx` — Interactive orbital material swatch explorer backed by `OrbitImages`.
