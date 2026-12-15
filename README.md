# cSignal

**cSignal** is a mobile-first browser control surface for the Funscreen / B.K.Light ACT1033 LED panel.

> Hardware target: 64 × 16 pixels. Bluetooth LE service `FA00`, write characteristic `FA02`, notification characteristic `FA03`.

## Live deployment

GitHub Pages is configured through `.github/workflows/pages.yml`. In the repository settings, ensure **Settings → Pages → Build and deployment → Source: GitHub Actions**. The workflow publishes the root `index.html`.

After the first successful workflow, the site is available at:

`https://cosmodrom.github.io/signal/`

A custom domain such as `signal.csmdr.nl` can be attached later by adding the DNS record and configuring it under Settings → Pages. Do not change existing Caddy or FounderOS configuration as part of this GitHub Pages deployment.

## Use on Android

1. Open the live HTTPS URL in **Chrome for Android**.
2. Close/disconnect iPixel Color first; the panel generally accepts one BLE controller at a time.
3. Tap **Connect panel** and select the device (usually named `LED_BLE.…`).
4. Keep the page in the foreground while testing.

## Current implementation status

- [x] Mobile control UI and 64 × 16 preview.
- [x] Web Bluetooth device picker filtered by `LED_BLE`.
- [x] Connect/disconnect to GATT service `FA00`.
- [x] Resolve write characteristic `FA02`.
- [x] Subscribe to notifications on `FA03` and show raw notification bytes.
- [x] Local image selection and metadata.
- [ ] Image/text packet encoder and acknowledged 12 KiB transfer windows.
- [ ] Verified physical write to ACT1033.
- [ ] Notification gateway / Commander / FounderOS / n8n integrations.

**Important:** this first build intentionally does not transmit image data. The protocol uses framed payloads, CRC32 and per-window acknowledgements. Sending incomplete or unverified frames could leave a transfer incomplete. Connection and notifications are real; the preview is illustrative, not a live screen mirror.

## Known browser constraints

- Web Bluetooth requires HTTPS and a supported browser. Chrome for Android is the target for the first test.
- Android may suspend Bluetooth when the browser is backgrounded or the phone is locked. A native companion service may be needed for reliable always-on notifications.
- Disconnect iPixel Color before connecting cSignal.

## Protocol research / attribution

Protocol research was informed by:
- [akandr/ble-led-panel](https://github.com/akandr/ble-led-panel)
- [lucagoc/pypixelcolor](https://github.com/lucagoc/pypixelcolor)

Review the upstream repositories' licences before copying or porting implementation code. This project currently implements its own minimal browser connection layer and does not bundle their code.

## Development

No build step or package manager is required. Serve the repository root over HTTPS (or use a local static server for UI-only development). Web Bluetooth will not work from an ordinary insecure remote HTTP origin.
