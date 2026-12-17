# cSIGNAL — Text, Icons & Notification Roadmap

**Project:** cSIGNAL / PRISM  
**Repository:** `cosmodrom/signal`  
**Working branch:** `connector-playtest`  
**Primary goal:** turn an LED panel into a compact, glanceable information endpoint for notifications and short information blocks.

This roadmap supersedes the earlier media-first development order. Image and video handling are secondary tools, not the product's centre.

## Product principle

The panel should communicate useful information in one glance. Content is composed from text, simple icons, status markers and small structured blocks. It must remain legible on a 64 × 16 display, work on a phone, and be useful even when no external website is connected.

## Development order

### 1. Text foundation
- Make short text the default content type.
- Support static messages, multi-page messages and controlled scrolling.
- Add clear alignment, size, duration and priority rules.
- Establish safe character handling and predictable line wrapping for the physical panel.
- Keep the live LED preview visible at all times.
- Avoid requiring users to open a large settings form for routine messages.

**Acceptance:** a user can type a short message, preview it at actual panel dimensions, and send it reliably.

### 2. Icon language
- Create a small built-in monochrome icon set designed for the panel's pixel grid.
- Start with essential symbols: information, check, warning, error, message, mail, calendar, clock, link, person, location, battery/power and connection.
- Allow icon + text, icon-only and status-dot combinations.
- Icons must be drawn as native pixel patterns or deterministic bitmap glyphs; do not rely on emoji or platform fonts.
- Define a consistent 1–2 pixel stroke/spacing system and test every glyph at 64 × 16.

**Acceptance:** icons render identically in preview and on the panel, across supported Android browsers.

### 3. Information blocks
Introduce a small set of reusable layouts, not arbitrary graphic design:
- **Notice:** icon + title + one short message.
- **Status:** service/device name + state + optional value.
- **Alert:** severity icon + concise message.
- **Ticker:** one-line scrolling update.
- **Now / Next:** current item and upcoming item.
- **Counter:** label + prominent numeric value.
- **Compact list:** a few short rows with status markers.

Each block has a predictable layout, text limits, overflow behaviour and optional display duration. Users can preview the result before sending.

**Acceptance:** users select a block type, enter its content, and get a consistent panel-ready composition without manual pixel editing.

### 4. Notification queue
- Add notifications as structured items with source, title, body, icon, priority, created time and optional expiry.
- Define queue behaviours: show immediately, queue, replace by key, dismiss, expire and repeat.
- Keep urgent alerts from being silently overwritten by routine updates.
- Provide simple quiet-hours and duplicate/coalescing rules as later refinements.
- Make notification state visible in the controller without overwhelming the panel UI.

**Acceptance:** multiple notifications are handled predictably and the panel shows the right item for the right duration.

### 5. Panel presentation rules
- Establish rotation, dwell time, transitions and idle content.
- Support a pinned/important message that is not displaced by routine notifications.
- Keep animation subtle and optional; static content remains the reliable baseline.
- Treat two panels as one canvas only where physical behaviour has been verified; otherwise support independent destinations.

**Acceptance:** the panel can run unattended as a stable information display.

### 6. Web-project integration contract
Create a small, documented integration interface so another website can publish information to cSIGNAL.

Target flow:
1. A web project creates a notification or information block using a documented content schema.
2. It sends that item to a cSIGNAL endpoint using an authenticated project/device identity.
3. cSIGNAL validates, queues and routes the item to the selected panel or panel group.
4. The connected controller receives the item and renders it using the same text/icon/block renderer as manual content.
5. The website can optionally inspect delivery state and dismiss or replace its own items.

Initial integration should be designed around a server-side API and a browser controller connection. Do not expose panel Bluetooth credentials or a privileged API key in public frontend JavaScript.

Proposed message shape (illustrative, not yet an implemented API):

```json
{
  "type": "notice",
  "source": "my-web-project",
  "key": "order-4821",
  "priority": "normal",
  "icon": "info",
  "title": "New order",
  "body": "Order #4821 received",
  "duration": 12,
  "expiresAt": null
}
```

Integration capabilities to design:
- Project registration and scoped credentials.
- Device/panel pairing and routing.
- POST notification / information block.
- Replace or update an item by stable key.
- Dismiss an item.
- Delivery acknowledgement and basic status.
- Rate limits, payload limits and access controls.
- A simple JavaScript client/helper for website developers after the API contract is stable.

**Acceptance:** a separate test website can publish, update and dismiss a panel message without knowing the Bluetooth protocol.

## Later / optional
- Images and video frame extraction.
- Richer colour mapping and dithering.
- Schedules, scenes and multi-panel layouts.
- External integrations (email, calendars, project dashboards, monitoring systems).
- User-facing marketplace of panel widgets and integrations.

## Engineering constraints
- Preserve the existing working Bluetooth protocol, packet framing, acknowledgement handling and transfer path.
- Reuse the same renderer for manual content and remote content.
- Keep the panel preview permanently visible.
- Keep the interface mobile-first and thumb-friendly.
- Use deterministic pixel icons; never assume emoji glyph support.
- Separate local panel transport from the future remote API.
- Do not claim API, queue, notification delivery or multi-panel synchronisation is implemented until it is built and tested on hardware.

## Delivery sequence
1. Text foundation.
2. Pixel icon set.
3. Reusable information blocks.
4. Notification queue and priority rules.
5. Panel rotation / idle behaviour.
6. Authenticated web-project integration API and developer helper.
7. Physical testing on the target panel(s), followed by deployment.
