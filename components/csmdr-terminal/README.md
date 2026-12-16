# CsMDR Terminal Web Component

A small, dependency-free mobile terminal dock for reuse across Cosmodrom projects.

## Add to a project

Copy `csmdr-terminal.js` into the project, then include it in the page head:

```html
<script src="/components/csmdr-terminal/csmdr-terminal.js" defer></script>
```

Add the component where the page content ends:

```html
<csmdr-terminal storage-key="my-project-terminal">
  <pre id="log">Ready.</pre>
</csmdr-terminal>
```

## Interaction

- No title bar and no close button.
- The large left half toggles pinning. On supported phones it gives a short vibration and two subtle brightness pulses.
- The right half is a thumb-sized drag handle. Drag upward to reveal more terminal; drag downward to collapse it. Tap it to toggle the default expanded height.
- Pinned state and height are saved in localStorage, namespaced by `storage-key`.
- Copy action appears only when expanded.
- Respects the device safe-area inset and reduced-motion preference.

## Notes

Requires a modern browser with Custom Elements, Pointer Events and localStorage. Vibration is best-effort and depends on browser/device support. It is intentionally framework-agnostic.
