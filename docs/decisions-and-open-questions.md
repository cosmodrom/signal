# PRISM — Decisions & Open Questions

## Decisions captured

1. Product direction expands from a panel controller into a multi-source display engine.
2. Proposed product name: PRISM. Repository remains cosmodrom/signal until naming is approved.
3. Text mode is the primary experience.
4. Hybrid text + image is a first-class mode.
5. Media mode includes images, animations and selected video-derived frames.
6. Website integrations and phone notifications are both required.
7. Commander is the first website integration.
8. Android-wide notification forwarding requires a companion app and explicit permissions.
9. n8n is a future event-routing and automation layer, not a dependency of the display engine.
10. Advanced settings live behind a three-dot overflow control.
11. Two panels must be treated as a first-class hardware target.
12. Two-panel canvas size and synchronisation remain unverified.

## Open hardware questions

- What exact model and firmware version does each panel report?
- What is the manufacturer's procedure for interconnecting the two panels?
- Does the interconnect use one BLE controller, two independent BLE devices, or a panel-to-panel link?
- Can the pair be driven as a side-by-side 128 × 16 surface?
- Can the panels show different content?
- Is synchronised animation possible?
- What are the memory slot and recall semantics?
- Which native text effects are actually supported by this firmware?

## Open product questions

- Should PRISM be a full brand rename, or remain a product identity under cSignal?
- Should a connected website control only its own content or also request layout changes?
- Should notifications be displayed as overlays, interrupting full-screen content, or as a queue?
- Should a persistent background scene be the default when no notification is active?
- Which Android notifications should be enabled by default? Recommended default: none until explicitly selected.
- What is the preferred relay location: n8n, a small dedicated service, or both?

## Naming recommendation

PRISM is the current recommendation. It communicates the aggregation and transformation of many sources into a visual output. Before changing the repository name, app title, domain or public SDK namespace, check trademark/domain availability and agree on the final identity.

## Release labels

Use these labels consistently:
- **Verified:** physically tested on the target panel.
- **Implemented:** present in source, but may still need physical validation.
- **Experimental:** partial implementation or unverified hardware behaviour.
- **Planned:** documented target, not yet implemented.
