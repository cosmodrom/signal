# Connector — Minimal Interface & Interaction Specification

**Project:** cSignal / PRISM (repository: `cosmodrom/signal`)  
**Status:** Approved product direction; implementation and hardware verification are tracked separately.  
**Primary interface:** `https://p.csmdr.nl/`  
**Controller shortcut:** `/go`  
**Presentation:** `/brief`

## Product rule

The Connector is a control surface, not a conventional website. Every visible element must either communicate state or perform an immediate action. Prefer one-step actions, contextual controls and direct manipulation. Do not add captions, field descriptions, decorative borders, extra buttons or explanatory copy when the object itself can communicate the action.

Keep the existing working Bluetooth and media-transfer paths intact while changing the interface. The default screen should show one complete, useful view of the selected object—not a collection of unrelated controls.

## 1. Contextual Info / Help

- Keep help hidden by default, visually tucked beneath the page title.
- Briefly animate the title letters into a contextual word such as **INFO** or **HELP**, then restore the normal title.
- The title itself is the entry point; do not add a permanent help button.
- Help is contextual to the currently selected object or action.
- Prefer one complete visual explanation at a time: a short animation, annotated infographic, interaction example or full view of the selected object.
- Keep explanations concise and dismissible; no generic tutorial wall.
- Show only the information needed for the current state; never expose a separate help dashboard.

## 2. Minimal reusable terminal

- The collapsed terminal is a borderless strip at the bottom edge.
- No title, top border, close control, copy button or pin button.
- Exactly three short grip lines remain visible as the pull handle.
- The left half of the handle pins/unpins. The right half copies the terminal output.
- Pin feedback is a short device vibration only; no extra visual flourish.
- While the user drags, show a very thin uppercase hint: **LEFT SIDE PINS · RIGHT SIDE COPIES**.
- The three-line handle remains the only visible affordance when collapsed.
- Keep the terminal as an independent, dependency-free web component, configurable per project and with its expanded height/pin state persisted locally.
- Dragging should work from the handle surface without requiring a dedicated drag button.
- The collapsed handle must remain thumb-accessible without obscuring the active controller.

## 3. Connection selection

- Replace the large connection panel with one or two small status dots.
- Tapping a dot immediately opens the device list; no intermediate screen or extra confirmation step.
- Choosing a device connects to it in that same flow.
- If another panel is already connected, choosing a different one should switch the active connection and leave the previous circuit cleanly.
- Show only the minimum useful state: available device, connected device, connecting/failure.
- Keep two-panel grouping and arrangement options contextual, not permanently visible.
- Do not claim a unified dual-panel canvas or synchronisation until tested on the physical hardware.

## 4. Media-first controls

- The central LED preview is always visible on the main screen; it is the live pixel preview, not a separate feature or mode.
- The preview updates immediately as content, crop, position, colour or animation settings change, and remains visible while editing and after sending.
- The preview must not be hidden inside a collapsible panel or replaced by a send/status screen.
- The main surface should show only controls relevant to the selected content.
- Image selected: image controls only. Video selected: video controls only. Text selected: text controls only.
- No explanatory captions, form labels or field descriptions in the default view.
- Selecting an image or video should expose a direct crop/region selector.
- Allow drag-to-position, pinch/scroll zoom where supported, and fit/fill modes. Preview the exact region that will be sent.
- For video, select a frame or a time range only where the source file and browser capabilities permit it. The LED panel receives rendered frames, not a promise of full-motion video playback.
- Keep source files local in the browser unless the user explicitly chooses an upload or connected destination.
- When media is selected, remove all controls that do not apply to that media type.
- Default to one clean preview; reveal crop, frame and colour controls only while editing.

## 5. Power-up animation

Replace the existing default power-up animation with a restrained new sequence: a short, clean scan that assembles the LED field from dark to active, then settles into the selected content. Avoid the old default effect, excessive glow and long waits. Respect reduced-motion settings and never replay the animation on routine UI redraws.

## 6. Clean Connector copy

Maintain a clean, reusable Connector build separate from experimental presentation material. It must preserve the stable controller behaviour and component boundaries, use the same minimal design rules, and be deployable without demo-only content, debug captions or unrelated presentation sections. Keep the public routes stable while the clean build is prepared.

## 7. Additional options worth adding

These are product candidates, not claims of current hardware support:

- **Crop presets:** centre, face/subject focus, custom region, fit and fill.
- **Frame extraction:** choose a video still or a short sequence of representative frames.
- **Colour mapping:** reduce colours to the panel palette; optional dithering for gradients.
- **Scene memory:** save a few named image/text/layout presets locally.
- **Quick swap:** switch between recently selected panels without returning to a settings page.
- **Ambient mode:** optional low-brightness idle content and quiet-hours behaviour, if panel protocol supports it.
- **One-tap test:** a small diagnostic pattern for alignment, colour and dead-pixel checks.
- **Undo last send:** restore the previous preview/source where practical.
- **Source-aware Info:** explain only the currently selected control, media type or connection state.
- **Smart crop suggestion:** offer a subject-centred crop when local browser image analysis can identify a likely focal region; always allow manual adjustment.
- **Motion sampler:** extract a few representative frames from a local video and preview them as a short sequence before sending.
- **Palette preview:** show how the chosen image will look after panel colour and resolution reduction.
- **Display-safe area:** preview the crop against the actual panel aspect ratio, including a two-panel canvas only when validated.
- **Quick scene recall:** a small set of one-tap saved looks, surfaced only when a saved scene exists.

## 8. Non-negotiable constraints

- Mobile-first, thumb-friendly and especially usable on Android.
- Preserve the existing working connection and transfer implementation.
- No extra terminal controls.
- No always-visible help button.
- No redundant copy or field descriptions.
- Do not advertise video, multi-panel synchronisation, persistent memory or native effects as verified until physically tested.
- All new motion should be subtle, short and reduced-motion aware.
- One action per interaction; do not make users pass through an options screen to reach the object they selected.

## 9. Delivery sequence

1. Preserve a known-good working controller snapshot.
2. Finish the terminal interaction and reusable component.
3. Rework the connection picker into the one-step dot interaction.
4. Add contextual title-based Info/Help.
5. Simplify the main content surface and implement crop/position preview for images.
6. Add video frame selection only after validating the browser input path.
7. Replace the power-up animation.
8. Prepare and verify the clean Connector copy.
9. Test on the actual Android phone and both physical panels; confirm that all previously working send/receive paths still work.
