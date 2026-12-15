# PRISM — Product Brief & Vision

**Working product name:** PRISM  
**Current repository and app identity:** cSignal (cosmodrom/signal)  
**Status:** Product proposal and architecture baseline — not a claim that every feature is implemented  
**Hardware:** Two user-owned Funscreen / B.K.Light ACT1033 LED panels, each reported as 64 × 16 pixels

## Executive brief

PRISM is a multi-source, multi-display information system built around compact LED panels. It turns events and live content from websites, Commander, Android notifications, automation services and media sources into clear, prioritised visual experiences.

The first hardware target is the ACT1033 64 × 16 RGB LED panel. One panel works as a standalone display. Two panels can be operated as a coordinated pair, subject to validating their pairing behaviour, supported topology and synchronisation. A side-by-side pair would provide a logical 128 × 16 surface if the hardware and transport support that arrangement.

PRISM is not merely a Bluetooth remote control. It is a display runtime with source adapters, permissions, a content queue, priority rules, layout composition, rendering and panel transport.

## Vision

Make information tangible. Important digital events should be visible at a glance, without requiring a person to keep a browser tab or phone screen open.

A website should decide what it wants to show; a person should decide what their phone may share; and one central engine should arbitrate what appears on the physical display.

The system should scale from a single LED panel on a desk to a coordinated pair, and from one Commander notification to a collection of websites, phones and automations.

## Product principles

1. **Text first.** Readable text is the default for notifications and status.
2. **Hybrid by design.** Text and imagery can coexist in one composition.
3. **Sources are independent.** Commander is the first client, not the owner of the display engine.
4. **User control and privacy.** Every source is opt-in, configurable and filterable.
5. **Graceful interruption.** Urgent events can interrupt; ordinary events queue; background content resumes.
6. **Hardware truth.** Never promise smooth video, native text, memory persistence or dual-panel sync until verified on the actual panels.
7. **Mobile-first operation.** The current controller is a browser app; reliable background phone notification forwarding may require a native Android companion.
8. **Open integration model.** Websites and automation tools use a documented event contract, not one-off custom code.

## Core experiences

### 1. Text mode — primary
- Static or scrolling text, with readable sizing and alignment.
- Direction, speed, colour, duration and supported effects.
- Native text protocol where the ACT1033 supports it and where it has been verified.
- Text-file input and multi-page messages.
- Notification titles, summaries and status messages.

The current browser build has a pixel-rendered text path. Native text command support is a development target and must be validated independently; do not describe the current path as native text.

### 2. Text + image mode — hybrid
- Divide the display into configurable regions.
- Example: animated avatar on the left, scrolling narration on the right.
- Each region can have its own content, timing and update rate.
- Layouts adapt to one panel or a coordinated two-panel surface.
- Hybrid compositions may need to be rendered as frames even when text-only mode uses native text commands.

### 3. Media mode
- Static images, short animations, generated visualisations and supported video sources.
- Convert content to the panel's resolution, colour capabilities and safe frame rate.
- Radio-page animation is a strong early media use case.
- YouTube is an example source, not a promise of direct browser capture. Protected players, cross-origin restrictions and source terms may prevent direct capture. Prefer an authorised video file, stream or source-provided frames.

## Two-panel strategy

The user has two ACT1033 panels and reports that they can interconnect over Bluetooth. Treat this as a first-class product capability, but keep implementation gated by hardware tests.

Possible operating profiles:
- **Single:** one panel, full 64 × 16 canvas.
- **Pair / linked:** use the panel's own interconnect mode, if it exposes a combined canvas.
- **Pair / extended:** side-by-side panels form a logical 128 × 16 canvas, only if hardware or software transport supports addressing and synchronising both panels.
- **Pair / independent:** one panel shows notifications while the other keeps a persistent dashboard, if both can be controlled independently.
- **Pair / mirrored:** same content on both panels, if useful and supported.

Required validation: discover whether one panel acts as master, whether the second appears as a separate BLE peripheral, whether the app must connect to both, how pairing is configured, and whether frame timing is synchronised. Do not assume the panels are two independent BLE devices until tested.

## Notification sources

### Website integrations
Websites explicitly integrate with PRISM using a JavaScript client for a connected foreground controller and/or a server-to-server webhook for remote events. Each registered source has its own identity, allowed event types, priority ceiling, display preferences and permissions.

Commander is the first integration target. Other Cosmodrom pages, radio, dashboards and third-party sites can follow.

### Android companion
A separate Android companion can use Android's Notification Listener access to receive notifications the user permits. It forwards selected metadata and, where allowed, notification text. SMS can be surfaced when the SMS application exposes it as a notification and the user enables that source. This is not equivalent to unrestricted SMS database access.

The companion must include app/contact filters, preview controls, private-content suppression, quiet hours, pause and revoke controls. Calls and sensitive notifications should be separately configurable.

### Automation and n8n
n8n can later act as an event router: receive webhooks, apply conditions, enrich or summarise events, then forward authorised PRISM events. Keep the display engine independent of n8n.

## Content arbitration

Each event has a source, type, priority, expiry, display mode and payload. The engine applies:
- source enablement and permissions;
- priority and interruption policy;
- queue policy and expiry;
- quiet hours and do-not-disturb;
- privacy redaction;
- layout and output capability checks;
- return-to-background-content behaviour.

Suggested defaults:
- Critical: interrupt immediately.
- High: interrupt or display next.
- Normal: queue.
- Background: persistent content such as an avatar idle loop or radio animation.

The user must be able to override these defaults per source and per event type.

## Product surface

Keep the main cSignal/PRISM controller minimal:
- connection state and panel selection;
- preview and current content;
- text, image and media input;
- compact playback/transfer controls.

Put advanced configuration behind a single overflow (three-dot) menu:
- sources and permissions;
- panel group and topology;
- display mode and layout;
- text and animation parameters;
- priority, queue and interruption;
- privacy filters and quiet hours;
- integration keys and diagnostics.

## Scope boundaries

PRISM does not turn a 64 × 16 LED panel into a conventional video monitor. It translates content into a small visual language. Fine detail, high frame rates, audio and full browser rendering are outside the hardware's natural strengths.

A browser page cannot read arbitrary notifications from other websites or Android apps. Website integrations require explicit participation; phone-wide notifications require a separately installed Android companion with explicit OS permission.

## Success criteria

- Native text mode is reliable and legible on the actual panel.
- Image transfer remains stable and acknowledged.
- Panel memory save/recall is demonstrated across disconnect and power cycle before being advertised.
- One- and two-panel connection and layout behaviours are documented from physical tests.
- Commander can send an authenticated, configurable notification.
- Notification priority, queue, expiry and resume work predictably.
- Hybrid avatar + narration can be rendered at a useful refresh rate.
- A radio animation can run for a sustained period without losing connection.
- Privacy controls are understandable and default to minimum disclosure.

## Product naming

PRISM is the proposed product name because it expresses the product's role: bringing many sources together and translating them into one or more visual outputs. It is a working proposal, not yet a repository rename. Keep the repository signal and the existing app route intact until the user approves a final brand decision and migration plan.
