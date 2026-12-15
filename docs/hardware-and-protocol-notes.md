# ACT1033 — Hardware & Protocol Notes

## Confirmed from physical tests

The target hardware is a Funscreen / B.K.Light ACT1033 RGB LED panel, reported as 64 × 16 pixels.

Observed device name: LED_BLE_C4A76BE9

Known GATT:
- Service: 000000fa-0000-1000-8000-00805f9b34fb
- Write: 0000fa02-0000-1000-8000-00805f9b34fb
- Notify: 0000fa03-0000-1000-8000-00805f9b34fb

Physical transfer logs showed GATT connected, FA02 write characteristic discovered, FA03 notifications enabled, frame transfer started, transfer window acknowledged and transfer completed successfully.

Observed ACK: 05 00 02 00 03

This proves successful acknowledged frame transfer in the tested session. It does not by itself prove save-to-memory, recall after power loss, native text commands or two-panel synchronisation.

## Transfer behaviour known from implementation/research

- Image data is sent using framed payloads and CRC32.
- Transfers use acknowledged windows of approximately 12 KiB.
- Chunk writes are sized around 244 bytes.
- FA03 notifications are used to observe acknowledgements.
- The current web implementation has a persistent frame canvas to avoid a preview-canvas lifecycle issue.

Preserve this known-good path while adding new renderers.

## Text status

The current text UI renders text to pixels and sends it through the image-transfer path. It is not yet a verified native text command implementation.

Research into the pypixelcolor project indicates glyph bitmap data and text command construction exist for this device family. Exact command framing, effect identifiers, save-slot semantics and firmware compatibility must be verified before implementation. Check upstream licensing before copying any code. Prefer an independent implementation based on protocol understanding.

## Memory status

Image/text save-slot fields appear in related protocol implementations. The current app's transfer ACK must not be interpreted as proof that a frame has been saved persistently. Determine slot numbering and valid range, zero/no-save semantics, text versus image save behaviour, recall/play command, overwrite and erase behaviour, and persistence after full power-off.

## Two-panel test plan

The user has two panels and reports that they can interconnect over Bluetooth. No dual-panel mode has yet been confirmed in the browser app.

1. Record each panel's BLE name and device information separately.
2. Connect them using the manufacturer's app and note every pairing action.
3. Observe whether one or two BLE peripherals are exposed afterward.
4. Test whether the master panel can address the second panel.
5. Test a simple static image split across the physical pair.
6. Test mirrored output.
7. Test independent messages.
8. Test animation start synchronisation and drift over time.
9. Disconnect or power off one panel and observe fallback behaviour.
10. Repeat after a full power cycle.

Record firmware, panel orientation, interconnect method, app settings and exact results.

## Browser constraints

- Web Bluetooth requires HTTPS and a supported browser.
- Chrome for Android is the preferred initial target.
- The user should disconnect iPixel Color before connecting cSignal; the panel generally accepts one BLE controller at a time.
- Android may suspend BLE when the browser is backgrounded or the screen is locked.
- A native Android foreground service may be needed for dependable always-on phone notification forwarding.

## Protocol research references

- https://github.com/akandr/ble-led-panel
- https://github.com/lucagoc/pypixelcolor

These repositories informed protocol research. Review their licences before reusing or porting code. This project should retain attribution and licence compliance if any upstream code is ever incorporated.
