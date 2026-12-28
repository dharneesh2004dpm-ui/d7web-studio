# D7Web Studio — Demo Theme Notes & Anti-Repetition Matrix

Before building each demo, verify it differs from every demo already built across **all 12 dimensions** below.

---

## Comparison Matrix

| Dimension | 09 · D7 Auto (`/auto`) | 01 · D7 Cafe (`/cafe`) | 02 · D7 Gym (`/gym`) | 04 · D7 Clinic (`/clinic`) | 03 · D7 Academy (`/institute`) |
|---|---|---|---|---|---|
| **Hero Composition** | Dark studio chamber (`185vh` pinned scroll stage) with centered 3D object & giant word behind | Light warm-linen asymmetric split (`min-h-[82vh]`): left serif intro, right soft window-lit 3D cup | Dark concrete arena (`min-h-[82vh]`): top-left condensed headline, center-right 3D dumbbell, right rest-timer rail | Calm centered vertical sanctuary: headline above floating 3D tooth, soft rounded quick-slot bar below | Ruled-notebook split cover: left gold-ruled serif intro, right 3D open hardcover book |
| **3D Object & Motion** | Wheel & brake assembly — axial **scroll-explode** along Z | Ceramic cup & saucer — rising **steam curls**, beans drift on scroll | Knurled hex steel dumbbell — **scroll-driven kinetic rotation** under hard amber rim light | Sculpted continuous porcelain molar tooth — **calm breathing float** + gentle halo rings | Hardcover open book — **curved pages turn** & **geometric knowledge modules lift** on scroll |
| **Camera Move** | Front-3/4 tilting smoothly to wide lateral isometric on scroll | Quiet seated window perspective with subtle slow elevation | Low-angle athletic framing arcing sideways on scroll | Eye-level centered portrait lens with whisper-soft dolly | Elevated scholarly reading angle looking down into printed spread |
| **Nav Style** | Floating dark glass pill nav | Classic **centered emblem header** with flanking links | Flush-left stencil bar + live `OPEN 05:00–22:00` mono readout + sharp amber button | Spacious left-logo / center-links / right soft-outlined pill `Book Visit` | **Double-tier academic masthead**: navy utility strip over white bar with gold rule |
| **Headline Placement** | Giant uppercase `PRECISION` **behind** wheel + bottom-left title | Left-aligned `Cormorant Garamond` beside cup | Giant stacked `Oswald` headline **top-left** beside dumbbell | Centered `DM Serif Display` headline **above** floating tooth | Left-aligned `Merriweather` serif beside gold accent bar |
| **Section Layouts** | Stats strip → rounded Bay panel → 2×2 tariff grid → interactive Job Card → booking slip | 2-photo story → printed 2-column menu + photo thumbnails → centered visit sign-off | Zone strip → concrete mosaic → coaches + demo results → dark pricing table → FAQ + trial slip | Reassurance strip → 3-col photo treatments → sanctuary tour → doctors + notes → fee guide + FAQ → slot form | Cert-bordered counters → syllabus/tuition table → 3-col campus gallery → alumni notes → ruled FAQ + form |
| **Card Style** | Sharp industrial cards with `SRV-01` monospace codes | Dotted-rule printed menu lines + framed thumbnails | Hard-edged matte concrete slabs (`0px`) with `4px` black offset shadow | Generous `rounded-2xl` porcelain cards with whisper-thin `#DCE8E6` borders | Crisp `0px` rectangular sheets with **double gold certificate inset borders** |
| **Buttons** | Crisp `4px` uppercase racing-rust buttons (`#A63429`) | Quiet terracotta solid & espresso hairline buttons (`1px`) | Sharp `0px` uppercase condensed amber `#D99A4E` & thick `2px` outline | Soft `rounded-full` eucalyptus teal `#134E4A` pills | Deep navy `#0F223D` rectangular buttons with gold `#B59451` bottom rule |
| **Forms** | Boxed garage drop-off slip (`Car`/`Bike` switch) | Direct WhatsApp order-ahead prompt | Dark athletic intake slip with selectable goal toggle buttons | Airy rounded appointment form with pill time-slot chips | Gold-framed rectangular admissions sheet with program pre-select |
| **Scroll Animation** | Taut scrubbed mechanical axial explode + `0.45s` power2 reveals | Slow morning drift on beans + unhurried `0.9s` `sine.out` fades | Kinetic dumbbell torque + snappy `0.35s` `power3.out` reveals | Serene `0.8s` `sine.out` gentle fades + soft tooth drift | Deliberate `0.65s` `power2.inOut` scholarly reveals + page-turn scrub |
| **Texture** | Brushed gunmetal steel lines + blueprint micro-grid | Cotton paper grain + coffee-ring watermark + window light | Dark poured concrete grain + rubber mat dimple pattern | Soft porcelain radial wash + translucent eucalyptus halo disk | Horizontal **ruled-notebook lines** + double gold certificate rules |
| **Footer** | Dark industrial horizontal bar with monospace specs | Espresso-toned centered sign-off with framed emblem | Oversized `05 AM — 10 PM` typographic schedule footer | Airy light porcelain two-column hours & calm WhatsApp note | Deep `#0F223D` navy 3-column academic footer with gold top rule |

---

## Theme Notes

### 09 · D7 Auto (`/auto`) — *Approved*
- **Mood:** Disciplined working multi-brand garage — brushed steel, honest mechanical clarity, zero fluff.
- **Palette:** Cool workshop stone `#F2F3F5`, gunmetal slate `#1B2026` (hero chamber `#090C10` → `#12161B`), heritage racing rust `#A63429`.
- **Type:** `Space Grotesk` + `Inter` + monospace job-card codes (`SRV-01`, `D7-JC04`, `tabular-nums`).
- **Signature Element:** Exploded 3D wheel & brake assembly (CNC split-spoke alloy rim, cross-drilled rotor, 6-piston caliper, treaded tire, hub), live radial explode gauge, floating pill nav, interactive Job Card checklist.
- **Motion Style:** Crisp mechanical detent — GSAP `ScrollTrigger` scrubbed axial explode, strong key/rim lighting with deep shadow trough.

### 01 · D7 Cafe (`/cafe`) — *Approved*
- **Mood:** Slow, warm morning espresso bar — unhurried daylight, tactile paper, quiet hospitality.
- **Palette:** Warm cotton linen `#F4EFE6`, deep espresso `#231815`, terracotta `#9C4A33`, parchment dividers `#D8CDBE`.
- **Type:** `Cormorant Garamond` (classic editorial serif & italics) + `Inter` (quiet readable body).
- **Signature Element:** Soft window-lit 3D ceramic latte cup & saucer with rising procedural steam wisps and drifting roasted coffee beans, faint coffee-ring paper accents, printed two-column menu with side photo thumbnails.
- **Motion Style:** Slow, gentle morning drift — unhurried `sine.out` fades, subtle bean parallax on scroll, calm breathing steam curl.

### 02 · D7 Gym (`/gym`) — *Batch 1 (Ready for Review)*
- **Mood:** Raw iron focus — dark concrete, rubber shock flooring, honest strength coaching, zero neon hype.
- **Palette:** Matte charcoal `#0C0C0D`, chalk white `#F5F5F3`, gunmetal rules `#28282A`, single warm amber `#D99A4E`.
- **Type:** `Oswald` / `Barlow Condensed` giant uppercase + `Inter` + monospace timer/rack specs.
- **Signature Element:** Knurled steel 20 KG hex dumbbell rotating dynamically on scroll under a hard amber spotlight, interactive right-edge rest stopwatch rail, concrete/rubber textures.
- **Motion Style:** Heavy, crisp athletic snap — `0.35s` `power3.out` reveals and scrubbed scroll torque.

### 04 · D7 Clinic (`/clinic`) — *Batch 1 (Ready for Review)*
- **Mood:** Quiet Scandinavian medical sanctuary — spotless, reassuring, unhurried, never intimidating.
- **Palette:** Clinical porcelain `#F8FBFA`, pure white `#FFFFFF`, eucalyptus teal `#134E4A`, calm slate `#334155`.
- **Type:** `DM Serif Display` + `DM Sans`.
- **Signature Element:** Single-mesh sculpted glossy porcelain molar tooth gently floating over a pale eucalyptus halo disk with orbital rings, pill time-slot booking bar.
- **Motion Style:** Whisper-soft calm breathing — unhurried `0.8s` `sine.out` fades and subtle elevation float.

### 03 · D7 Academy (`/institute`) — *Approved*
- **Mood:** Established, trustworthy college mentorship — ruled notebooks, small labs, structured ambition.
- **Palette:** Crisp academic white `#FFFFFF` / ruled cream `#FBFAF6`, deep navy `#0F223D`, antique gold `#B59451`.
- **Type:** `Merriweather` (classic scholarly serif) + `Source Sans 3`.
- **Signature Element:** Hardcover open 3D book turning curved printed pages and lifting a graduation cap with gold tassel, 3-bar chart, yellow pencil, and rolled certificate diploma on scroll, double gold certificate borders.
- **Motion Style:** Deliberate academic pace — `0.65s` `power2.inOut` reveals and scrubbed page turns.

### 05 · D7 Interiors (`/interiors`) — *Batch 2 (Ready for Review)*
- **Mood:** Quiet architectural luxury — warm travertine stone, honest teak joinery, calm daylight.
- **Palette:** Travertine sand `#F2ECE4`, charcoal ink `#1E1C1A`, brushed bronze `#8B6F47`, warm plaster `#EFE8DC`.
- **Type:** `Playfair Display` (refined serif & italics) + `Plus Jakarta Sans`.
- **Signature Element:** Full-viewport 3D miniature living room diorama whose camera glides forward inside on scroll, transparent overlay nav, interactive material swatches + SVG spatial floor plan, zig-zag 6-room monograph.
- **Motion Style:** Unhurried editorial glide — scrubbed camera push-in and slow `0.85s` `power2.out` fades.

### 06 · D7 Bakery / Store (`/store`) — *Batch 2 (Ready for Review)*
- **Mood:** Warm artisan patisserie fresh from the oven — butter paper, golden crust, hand-stamped craft.
- **Palette:** Butter-paper cream `#FFFBF4`, cocoa brown `#3B2418`, burnt caramel `#B86B35`, blush peach `#FCEFE2`.
- **Type:** `Fraunces` (warm expressive serif) + `Inter`.
- **Signature Element:** Split full-height hero with 3D layered cake separating gently on scroll (dark chocolate shards, macaron discs, gold leaf), hand-stamped dashed price tags, slide-over bag & Demo UPI QR / Razorpay checkout (`DEMO ONLY`).
- **Motion Style:** Warm playful patisserie bounce on bag add + gentle layer lift.

### 07 · D7 Mart (`/mart`) — *Approved*
- **Mood:** Quick, bright daily grocery shopping — clean aisles, clear prices, effortless mobile tap targets.
- **Palette:** Crisp white `#FFFFFF`, pantry green `#1B5E3A`, harvest yellow `#E9B949`, soft tile tint `#F6FAF7`.
- **Type:** `Plus Jakarta Sans` (clean modern geometric sans).
- **Signature Element:** Short compact hero with 3D kraft grocery bag where produce items drop in one by one, sticky live search & category aisle bar, 8 real-photo tiles with `-`/`+`, sticky bottom WhatsApp order bar.
- **Motion Style:** Crisp instant tap feedback + playful entrance drop-in bounce on groceries.

### 08 · D7 Studio (`/studio`) — *Batch 3 (Ready for Review)*
- **Mood:** Quiet fine-art gallery & darkroom — strict monochrome frame, photographs are the only color.
- **Palette:** Pure gallery white `#FFFFFF`, museum black `#0A0A0A`, neutral hairline grays `#E5E5E5`/`#666666`.
- **Type:** `Bodoni Moda` (high-contrast editorial serif) + monospace film-frame indices.
- **Signature Element:** Centered museum darkroom hero with 3D camera lens whose 8-blade iris opens on scroll to reveal a color photograph inside, 35mm sprocket edge markers, asymmetric 6-photo gallery with keyboard/swipe lightbox.
- **Motion Style:** Slow deliberate optical aperture glide.

### Home · D7Web Studio (`/`) — *Batch 3 (Ready for Review)*
- **Mood:** Calm, veteran web design practice — warm editorial restraint with signature spatial preview.
- **Palette:** Warm off-white `#FAF9F6` / matte obsidian `#121210` (dark mode), deep forest accent `#1E3A2F` / `#4A7C59`.
- **Type:** `Lora` + `Inter` + `Noto Sans Tamil` (full English / Tanglish / Tamil support).
- **Signature Element:** 9 floating clickable 3D browser screens rendered from real screenshots of all 9 demos, followed by brand-themed 3×3 showcase grid, services, process, sample pricing, FAQ, and WhatsApp contact.
- **Motion Style:** Quiet pointer-tracked parallax arc + smooth 200ms theme transitions.
