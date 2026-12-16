# PRISM — System Architecture

## 1. Architecture overview

    Content sources
      Commander ─┐
      Websites ──┤
      Android ───┼─> Source adapters
      n8n/API ───┤       |
      Media ─────┘       v
                 Identity, permissions, filters
                           |
                           v
                    Event normaliser
                           |
                           v
                 Priority / queue / expiry
                           |
                           v
                   Layout / compositor
                           |
                           v
                Text / image / media renderers
                           |
                           v
                    Panel group manager
                       /           \
                 Panel A          Panel B

The current browser app already contains the Bluetooth connection and acknowledged frame-transfer work. The complete source/event/queue/layout architecture described here is the target architecture, not all current implementation.

## 2. Logical layers

### A. Source adapters
Adapters receive events from Commander and other Cosmodrom websites, explicitly integrated third-party websites, the Android companion, n8n and other webhook producers, and media/animation sources.

Adapters must not write directly to BLE characteristics. They submit normalised events to the engine.

### B. Identity and permissions
Every source is registered and assigned:
- source ID and human-readable name;
- credential or pairing identity;
- allowed event types and payload sizes;
- maximum priority;
- allowed display modes;
- allowed target panel group;
- enabled/disabled state;
- privacy and retention policy.

Never put a long-lived private webhook secret in public website JavaScript. Browser integrations should use a short-lived or public scoped client identity; privileged server-side events should be signed and authenticated at the server boundary.

### C. Event normalisation
A normalised event should include event ID, source ID, event type, creation time and expiry, priority, preferred mode, title and text, optional image/frame reference, privacy classification, and display/interruption hints.

The engine validates the event and drops unsupported or unauthorised payloads.

### D. Policy and scheduler
The scheduler decides whether to interrupt current content, append to a queue, replace a lower-priority item, discard expired or duplicate events, or return to the previous background scene.

A queue item should have a bounded lifetime and a maximum number of repeats. Critical events must not remain indefinitely.

### E. Layout and renderers
Renderers convert semantic content into hardware-appropriate output:
- native text command renderer (target; exact protocol and capabilities still to verify);
- raster text renderer (current known fallback);
- static image renderer;
- hybrid compositor;
- animation/video frame sampler.

A layout is expressed in logical pixels and then mapped to the active panel topology.

### F. Panel transport
The transport layer owns BLE connections, GATT discovery, packet framing, transfer windows, acknowledgements, retry policy and disconnect recovery. Only this layer talks to panel characteristics.

Known ACT1033 transport details from successful physical tests:
- BLE service: 000000fa-0000-1000-8000-00805f9b34fb
- write characteristic FA02: 0000fa02-0000-1000-8000-00805f9b34fb
- notification characteristic FA03: 0000fa03-0000-1000-8000-00805f9b34fb
- observed device name: LED_BLE_C4A76BE9
- reported resolution: 64 × 16
- image transfers use acknowledged windows; successful ACK observed as 05 00 02 00 03.

Do not conflate an acknowledged transfer with proof of permanent memory storage. Save/recall needs a separate physical test.

## 3. Two-panel topology

The user reports that the two panels can interconnect over Bluetooth. The web controller now includes an experimental second independent Web Bluetooth connection (Panel 02) and sequential mirrored-frame delivery. Horizontal and vertical settings describe the physical placement of the pair; both panels currently receive the same 64 × 16 frame. This does not yet establish a 128 × 16 or 64 × 32 extended canvas, hardware cascade, simultaneous BLE stability, or synchronised playback. Those require physical verification with both panels connected.

Candidate topologies:

| Topology | Logical output | Description | Verification |
|---|---:|---|---|
| Single | 64 × 16 | One panel | Known |
| Hardware-linked pair | Unknown until tested | One panel or controller coordinates both | Required |
| Software-managed side-by-side | 128 × 16 | Controller sends left and right regions to separate panels | Required |
| Mirrored pair | 64 × 16 duplicated | Same content on both | Required |
| Independent pair | 2 × (64 × 16) | Different scenes per panel | Required |

Questions to answer in hardware lab:
1. Does panel B appear as a separate BLE device when linked to panel A?
2. Does the interconnect establish a master/slave relationship?
3. Is the pair controlled through one BLE connection or two?
4. Does the manufacturer app expose pairing, orientation or cascade settings?
5. Does each panel retain its own frame buffer?
6. Can the two panels start an animation in sync?
7. Can a single frame be split across both panels?
8. What happens when one panel disconnects or powers off?

A 128 × 16 logical canvas is a design target for side-by-side placement, not a confirmed hardware capability. If the panels are linked internally, prefer the manufacturer's supported link mode. If controlled independently, measure BLE scheduling and synchronisation drift before promising seamless video.

## 4. Browser and Android roles

### Browser controller
The current web app is suitable for interactive foreground control and Web Bluetooth. Browser background execution and BLE continuity are constrained by Android power management and browser lifecycle.

### Android companion
The companion is a separate application. It can request Notification Listener permission, receive only notifications exposed to the listener, apply local filters and redact private content, forward selected events to the active PRISM controller or a relay, and expose pause, quiet hours and source controls.

SMS content is available only when the messaging app exposes it in a notification or through a separately justified and policy-compliant permission path. Prefer notification access; do not assume broad SMS database access.

### Optional relay / n8n
A server relay is useful when events must arrive while the browser is closed, or when several sources need routing. n8n can orchestrate workflows, but should not be required for local Bluetooth display operation.

## 5. Reliability and failure handling

- BLE disconnect: mark panel unavailable, retain only unexpired events, reconnect only with user permission.
- Transfer timeout: retry a bounded number of times, then report failure.
- Missing ACK: do not mark a frame complete.
- Source flood: rate-limit and coalesce repeated events.
- Expired queue: discard.
- Private content: redact before leaving the phone.
- One panel unavailable: degrade to remaining panel and recompute layout.
- Browser backgrounded: warn that connection may suspend; do not promise always-on behaviour.
- Media overload: lower frame rate or switch to static keyframes.

## 6. Security model

- TLS for network integrations.
- Source-scoped credentials and revocation.
- Server-side signing for privileged events.
- Strict payload size and type validation.
- Per-source rate limits.
- No arbitrary remote code execution or arbitrary URL fetches.
- User-visible Android permission state.
- Explicit consent for SMS and notification forwarding.
- Avoid storing message bodies by default.
- Never expose integration secrets in client bundles or logs.

## 7. Deployment shape

Initial: static GitHub Pages web app, browser-side BLE transport, direct integration from a connected foreground website.

Later: optional webhook gateway on Cosmodrom infrastructure or n8n, Android companion, persistent event queue for browser-offline delivery, source registry and user settings.

The requested project brief URL is p.csmdr.nl/brief. GitHub Pages needs a DNS CNAME for p.csmdr.nl pointing to cosmodrom.github.io, plus the repository Pages custom-domain setting. A repository CNAME file alone does not create the DNS record.
