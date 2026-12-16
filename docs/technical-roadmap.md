# PRISM — Technical Roadmap

The roadmap protects the working cSignal connection and image-transfer path. Build and verify each layer before expanding scope.

## Phase 0 — Baseline and hardware inventory
**Goal:** preserve what works and establish exact capabilities.

- [x] Browser app and GitHub Pages deployment.
- [x] Web Bluetooth connection to ACT1033.
- [x] Discover FA00 service, FA02 write and FA03 notifications.
- [x] Receive transfer acknowledgements.
- [x] Transfer image frames successfully in physical tests.
- [x] Persistent frame canvas workaround for transfer source.
- [ ] Record exact firmware versions for both panels.
- [ ] Identify panel-to-panel Bluetooth pairing procedure.
- [ ] Capture current app and protocol behaviour in a repeatable test log.

**Gate:** do not refactor the BLE transport while adding unrelated UI features.

## Phase 1 — Native text engine
**Goal:** make text the best and most reliable operating mode.

- Inspect exact ACT1033 text command builder and payload layout.
- Confirm text mode on both panels and supported font/character set.
- Verify static text, scroll direction, speed, colour and supported effects.
- Test long messages and non-ASCII characters.
- Separate native text commands from raster-text fallback.
- Add a simple text-first input experience.
- Preserve the existing acknowledged image path.

**Acceptance:** the panel displays text using the native command path, verified with a protocol trace and physical output. If native text is unavailable or incomplete, document the exact limitation and retain raster fallback.

## Phase 2 — Panel memory
**Goal:** save and recall content reliably.

- Identify image and text save-slot semantics.
- Identify recall/play command and slot numbering.
- Test save, disconnect, power-cycle and recall.
- Test overwrite and empty-slot behaviour.
- Expose memory management only after persistence is proven.

**Acceptance:** saved content survives power loss and can be recalled after reconnect. A successful transfer ACK alone is not sufficient evidence.

## Phase 3 — Two-panel group manager
**Goal:** support both panels as a coherent system.

- [x] Add an experimental second independent Web Bluetooth connection in the browser controller.
- [x] Add Panel 02 connect/disconnect controls and horizontal / vertical physical arrangement setting.
- [x] Add sequential mirrored-frame delivery using the existing acknowledged transfer routine.
- [ ] Physically verify both panels can remain connected simultaneously on Android Chrome.
- [ ] Verify Panel 02 receives image and text frames; test disconnect and recovery.
- [ ] Determine hardware-linked versus separately addressable topology.
- [ ] Measure frame and animation synchronisation.
- [ ] Implement independent and extended-canvas modes as hardware permits.
- [ ] Define panel order, orientation and one-panel failure fallback.
- [ ] Implement logical canvas mapping only for confirmed extended modes.

**Acceptance:** a repeatable test demonstrates the selected two-panel mode, including reconnect and one-panel failure. Only advertise 128 × 16 after proving side-by-side mapping.

## Phase 4 — Event and notification engine
**Goal:** make multiple sources share the display safely.

- Normalised event schema and source registry.
- Source permissions and revocation.
- Priority policy, queue, expiry and deduplication.
- Interrupt, dismiss and resume.
- Per-source settings.
- Overflow-menu configuration.
- Commander as the first website integration.

**Acceptance:** a Commander event reaches the panel, respects configured priority, and returns to the previous content after expiry.

## Phase 5 — Hybrid composition
**Goal:** show image and text together.

- Logical pixel canvas and region layout.
- Avatar-left / narration-right preset.
- Independent region update timing.
- Static image + native text where hardware supports it.
- Frame composition fallback for hybrid output.
- Pair-aware layouts when two-panel mode is verified.

**Acceptance:** an avatar frame and readable narration coexist on the panel without disrupting the notification queue.

## Phase 6 — Media and animation
**Goal:** make web and radio visuals practical.

- Static image and animated GIF/video frame sampling.
- Frame-rate governor and transfer backpressure.
- Dithering, palette and brightness optimisation.
- Radio page animation as first real-world media test.
- Test sustained operation, thermal/power considerations and disconnect recovery.
- Evaluate YouTube only through supported, authorised source paths.

**Acceptance:** a sustained animation test runs at a documented stable frame rate. Do not claim conventional video playback.

## Phase 7 — Android companion
**Goal:** receive selected phone notifications.

- Native Android app and notification listener permission.
- Source/app allowlists and privacy filters.
- SMS notification forwarding toggle.
- Calls and selected device status.
- Quiet hours, pause and connection state.
- Secure delivery to active PRISM session or relay.

**Acceptance:** selected notifications arrive while the companion is active; private or excluded notifications do not leave the device.

## Phase 8 — Relay, n8n and wider integrations
**Goal:** enable remote and automated event delivery.

- Authenticated webhook endpoint.
- Source-scoped credentials and revocation.
- Rate limits, expiry and event deduplication.
- n8n workflow examples.
- Website integration SDK and docs.
- Optional persistent queue for browser-offline delivery.

**Acceptance:** an authorised remote event is delivered and displayed with the configured policy, without exposing secrets in client code.

## Release principles

- Keep the existing app functional while PRISM architecture is introduced.
- Separate verified, experimental and planned capabilities in the UI and docs.
- Never silently downgrade privacy.
- Avoid always-on promises until the Android companion and relay are implemented.
- Use hardware tests as release gates, not assumptions.
