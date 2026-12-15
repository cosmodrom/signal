# ORBIT — Connected Experiences Platform

**Status:** Concept / product discovery  
**Working product name:** ORBIT (proposed; not final)  
**Ecosystem:** Cosmodrom / CsMDR  
**Initial hardware:** Funscreen / B.K.Light ACT1033 LED matrix panels  
**Prototype foundation:** [cosmodrom/signal](https://github.com/cosmodrom/signal)

## Executive vision

ORBIT is a service platform that lets people activate useful and creative digital experiences and route them to connected physical devices. The first output devices are the two existing LED matrix panels, but the platform must be designed to support additional hardware later.

The product is not merely an LED controller. It is a catalogue of independent services, a device manager and a control centre. A user signs in, connects one or more devices, chooses services, configures them and decides which device receives each experience.

**Product principle:** build the ecosystem around services; treat panels as the first supported output, not the product boundary.

## Product experience

The website should feel like an application launcher and control dashboard rather than a conventional marketing website.

Core user journey:
1. Create an account using the wider Cosmodrom identity.
2. Add and connect compatible devices.
3. Browse the service catalogue.
4. Activate individual services.
5. Configure each service and choose its output device(s).
6. Combine services into Scenes or modes.
7. Monitor service and device status.

Services should be independent: activating PRISM must not require activating MuSics. Users can route different services to different devices and change those assignments at any time.

### Initial service catalogue

Names and descriptions below are proposals, not final product commitments.

| Service | Purpose | Initial scope |
|---|---|---|
| **PRISM** | Notifications | Deliver selected Android phone notifications, calls, reminders and alerts to a panel. |
| **MuSics** | Music experience | Now-playing metadata, music visualisation and, where supported, audio-reactive modes. |
| **CHRONOS** | Time and planning | Clock, calendar, countdowns, timers and reminders. |
| **ATMOS** | Environment | Weather, temperature and forecast information. |
| **PULSE** | Information streams | RSS headlines, market data, sports results and selected feeds. |
| **PIXEL** | Creative display | Pixel art, custom messages, images, animations and themes. |
| **NEXUS** | Smart-home events | Sensor status, doorbell alerts, automation events and connected-device status. |

Possible later services: FLUX (live data streams), ECHO (audio-reactive experiences), BEACON (proximity-based alerts), MATRIX (multi-display orchestration), AMBIENT (ambient display modes) and CAST (broadcast messages).

## Scenes and multi-device behaviour

A Scene is a saved combination of service activation, routing and display preferences.

Examples:
- **Work:** PRISM + CHRONOS, with priority alerts on Panel 01.
- **Studio:** MuSics on Panel 02, clock on Panel 01.
- **Night:** dimmed clock and priority-only alerts.
- **Party:** music visualisation and animations across selected panels.

The system must support multiple devices from the start. The current proof-of-concept uses two panels. A service may target one panel, several panels or a group, subject to hardware capabilities.

## Architecture proposal

The platform has four logical layers:

1. **Web dashboard / PWA** — account, service catalogue, device management, configuration, Scenes and status.
2. **Companion application / local gateway** — device permissions, local integrations and reliable execution. Android is the first target.
3. **Service engine** — common lifecycle and contract for activation, configuration, input, processing, output and status.
4. **Device adapters** — hardware-specific transport and protocol implementations, initially ACT1033 over Bluetooth Low Energy.

Conceptual flow:

User dashboard → service configuration and account backend → companion app / local gateway → device adapter → one or more panels.

Cloud coordination should handle identity, service configuration and integrations that genuinely need it. Local execution should handle Bluetooth and private phone data where possible.

### Important notification constraint

A normal website cannot reliably read all smartphone notifications. PRISM therefore requires an Android companion application using Android's user-granted Notification Listener access. The user must explicitly grant permission and choose which apps or notification categories are forwarded.

Notification content should remain on the phone and be sent directly to the local display whenever practical. Do not route private message contents through the cloud without a clear, necessary reason and explicit user understanding.

iOS has different platform restrictions. Do not promise Android-equivalent notification access on iPhone until a supported integration path has been validated.

### Service Engine contract

Each service should expose a consistent model:

- Identity: stable ID, name, icon, description and version.
- Lifecycle: activate, pause, stop and restart.
- Configuration: validated user preferences.
- Inputs: events or data sources.
- Processing: formatting, filtering, prioritisation and rendering.
- Outputs: compatible device(s) and presentation modes.
- Status: active, inactive, disconnected, degraded or error.
- Permissions: explicit declaration of required access and data handling.

This contract should make future services additive rather than requiring a redesign of the platform.

## Existing cSignal foundation

The existing [cosmodrom/signal repository](https://github.com/cosmodrom/signal) is the starting point for the device communication layer. Preserve the working prototype; do not discard it or rewrite it prematurely.

The current README documents:
- Funscreen / B.K.Light ACT1033 target, 64 × 16 pixels.
- BLE service FA00, write characteristic FA02 and notification characteristic FA03.
- Browser-based connection and device selection.
- GATT connection and notification subscription.
- GitHub Pages deployment.
- A local image-selection and preview interface.

The repository also explicitly records that full image/text packet encoding, acknowledged transfer windows and verified physical writes are not yet complete. The preview is not a live screen mirror. Treat those capabilities as unfinished until physically tested.

A native companion app may ultimately be required for dependable background Bluetooth and always-on notification delivery. Browser Bluetooth is a useful prototype and diagnostic path, not a sufficient long-term assumption for background services.

## Roadmap proposal

### Phase 0 — Product and protocol foundation
- Preserve and document cSignal.
- Verify the ACT1033 write protocol and acknowledgement behaviour.
- Test both panels, including simultaneous connection and addressing limitations.
- Define device capability descriptors and the adapter interface.
- Confirm the ORBIT name and domain strategy.

### Phase 1 — Platform skeleton
- Responsive web dashboard and account integration with Cosmodrom identity.
- Device registry and pairing flow.
- Service catalogue and activation lifecycle.
- Service-to-device routing.
- Basic health/status reporting.
- Initial privacy and permission model.

### Phase 2 — PRISM MVP
- Android companion application.
- User-granted notification access.
- Per-app and category selection.
- Filters, priority and message formatting.
- Local delivery to one or both panels.
- Reconnection, queueing and failure feedback.
- Clear pause/disable controls and privacy explanation.

### Phase 3 — MuSics and creative services
- Now-playing metadata.
- Visualisation modes.
- PIXEL messages, images and animations.
- CHRONOS clock and reminders.
- Scene presets.

### Phase 4 — Platform expansion
- More hardware adapters and display types.
- Smart-home and information integrations.
- Developer API and service SDK.
- Community service catalogue / marketplace.
- Premium services and commercial integrations, subject to product and licensing review.

## Business model direction

Potential future model:
- Free core services and basic device support.
- Paid advanced services, premium visualisations and automation.
- Community-developed services.
- Commercial integrations and business deployments.
- A service marketplace with clear publisher identity, compatibility and permissions.

This is a future opportunity, not a launch requirement. First prove that the core experience is useful, reliable and easy to set up.

## Product principles

1. **One identity:** use the Cosmodrom identity rather than creating a disconnected account system.
2. **One dashboard:** services and devices are managed in one place.
3. **Independent services:** users activate only what they want.
4. **Device independence:** start with ACT1033, but avoid hard-coding the platform around one manufacturer.
5. **Local-first privacy:** minimise cloud handling of private phone data.
6. **Multi-device from day one:** the two existing panels are a real initial use case.
7. **Honest compatibility:** clearly distinguish tested hardware and capabilities from planned ones.
8. **Extensible by design:** new services and adapters should fit stable interfaces.

## Open decisions and risks

- Is ORBIT the final platform name? Check trademarks, domains and naming conflicts before public launch.
- Which exact ACT1033 protocol operations are fully verified, including display writes and two-panel operation?
- Can the two panels be connected concurrently from the intended Android hardware, or will the companion app need a specific BLE strategy?
- Which Android implementation approach best supports persistent background operation and BLE reliability?
- What is the minimum backend required, given that much of PRISM should operate locally?
- How will user identity and device ownership integrate with Cosmodrom authentication?
- Which services can be delivered without paid third-party APIs?
- What are the support and compatibility boundaries for iOS?
- What data is stored, where, for how long, and how can users delete it?

## Immediate next actions

1. Treat ORBIT as the working product concept, not a final brand decision.
2. Keep cSignal as the protocol prototype and technical reference.
3. Create a verified test matrix for one panel and two panels.
4. Define the device adapter and Service Engine contracts.
5. Prototype the Android notification listener and local delivery path for PRISM.
6. Build the first dashboard only after the hardware and local gateway assumptions are validated.

## Decision record

**Agreed direction from this concept discussion:** create a website-led platform of selectable services that connect digital information and experiences to user devices. The two existing LED panels are the initial hardware target. PRISM (notifications) is the proposed first service; MuSics is the proposed second service.

**Proposals, not yet approved:** ORBIT as the final platform name, the complete service list, pricing, marketplace, public launch domain and technical stack.

**Source prototype:** https://github.com/cosmodrom/signal
