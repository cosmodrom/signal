# PRISM — formerly cSignal

**PRISM** is the proposed product identity for a multi-source, multi-display LED information system. The current repository and working browser controller remain named cSignal until the brand decision and migration are approved.

The project starts with two user-owned Funscreen / B.K.Light ACT1033 LED panels (reported 64 × 16 each). The goal is to turn website events, Commander notifications, selected Android notifications, media and automation workflows into a clear physical visual layer.

## Project brief

**Presentation:** https://p.csmdr.nl/brief  
**GitHub Pages fallback:** https://cosmodrom.github.io/signal/brief/

The presentation includes the product vision, operating modes, architecture, two-panel strategy, integrations, settings model, delivery roadmap and implementation status.

## Documentation

- [Product brief & vision](docs/PRISM-product-brief.md)
- [System architecture](docs/system-architecture.md)
- [Website integrations & event API](docs/integrations-and-event-api.md)
- [Technical roadmap](docs/technical-roadmap.md)
- [ACT1033 hardware & protocol notes](docs/hardware-and-protocol-notes.md)
- [Decisions & open questions](docs/decisions-and-open-questions.md)

## Product direction

1. **Text first:** native text commands are the primary target; raster text remains a fallback.
2. **Hybrid:** combine image/animation regions with narration or status text.
3. **Media:** render images, animations and selected video-derived frames at panel resolution.
4. **Multi-source:** Commander and integrated websites, Android companion, and later n8n/webhooks.
5. **Two panels:** single, mirrored, independent or extended layouts where actual hardware capability permits.

## Important status distinctions

The browser app has physically connected to an ACT1033 and successfully transferred image frames with acknowledgements. Native text commands, memory persistence, dual-panel synchronisation, the notification engine, Android companion and public SDK are not yet verified/implemented. A 128 × 16 combined canvas is a target pending hardware validation.

## Controller shortcut\n\n- Controller: https://p.csmdr.nl/go/\n- The presentation header button and opening LED visual both link to the controller.\n\n## Existing controller

- Live app: https://cosmodrom.github.io/signal/
- Repository: https://github.com/cosmodrom/signal
- GitHub Pages workflow: .github/workflows/pages.yml

Use Chrome for Android over HTTPS for Web Bluetooth tests. Disconnect iPixel Color before connecting cSignal.

## Domain

The requested brief URL is https://p.csmdr.nl/brief. GitHub Pages must be configured with the custom domain p.csmdr.nl, and DNS must point that hostname to cosmodrom.github.io. The repository includes a CNAME file for GitHub Pages, but DNS and the Pages custom-domain setting must still be configured and verified separately.

## Naming

PRISM is a working proposal, not yet final legal or domain clearance. The repository name stays signal to avoid breaking the existing live controller while the product name is reviewed.
