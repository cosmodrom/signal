/* CsMDR Terminal — reusable, dependency-free mobile dock.
   Usage:
   <script src="/components/csmdr-terminal/csmdr-terminal.js" defer></script>
   <csmdr-terminal storage-key="project-terminal"><pre id="log">...</pre></csmdr-terminal>
*/
class CsmDrTerminal extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._height = 0;
    this._pinned = false;
    this._dragging = false;
    this._startY = 0;
    this._startHeight = 0;
    this.shadowRoot.innerHTML = `
      <style>
        :host{position:fixed;z-index:9999;left:0;right:0;bottom:0;display:block;color:#dcebf7;font:12px/1.45 system-ui,sans-serif;pointer-events:none}
        *{box-sizing:border-box}
        .shell{pointer-events:auto;position:relative;display:flex;flex-direction:column;background:#050a12;padding-bottom:env(safe-area-inset-bottom);height:calc(var(--body-height,0px) + 24px + env(safe-area-inset-bottom));max-height:88dvh;transition:height .14s ease}
        .handle{height:24px;min-height:24px;display:grid;grid-template-columns:1fr 1fr;touch-action:none;user-select:none;position:relative}
        .zone{display:flex;align-items:center;justify-content:center;min-width:0;cursor:grab}
        .zone:active{cursor:grabbing}
        .left{justify-content:flex-start;padding-left:22%}
        .right{justify-content:flex-end;padding-right:22%}
        .ticks{width:24px;height:2px;background:#7891a5;opacity:.65;position:relative}
        .ticks:before,.ticks:after{content:"";position:absolute;left:0;width:24px;height:2px;background:#7891a5}
        .ticks:before{top:-5px;opacity:.48}.ticks:after{top:5px;opacity:.48}
        .gesture{position:absolute;inset:0;display:grid;place-items:center;pointer-events:none;color:#a8c4d9;font:8px/1 ui-monospace,monospace;letter-spacing:.16em;text-transform:uppercase;opacity:0;transition:opacity .1s}
        .shell.dragging .gesture{opacity:.82}
        .body{height:var(--body-height,0px);min-height:0;overflow:hidden}
        .body-inner{height:100%;overflow:auto}
        ::slotted(*){display:block;margin:0;min-height:100%;width:100%;font:11px/1.55 ui-monospace,SFMono-Regular,Consolas,monospace;color:#a8c4d9;white-space:pre-wrap;overflow-wrap:anywhere}
        @media(prefers-reduced-motion:reduce){.shell{transition:none}}
      </style>
      <section class="shell">
        <div class="handle" aria-label="Terminal handle">
          <div class="zone left" role="button" tabindex="0" aria-label="Pin terminal"><span class="ticks"></span></div>
          <div class="zone right" role="button" tabindex="0" aria-label="Copy terminal output"><span class="ticks"></span></div>
          <div class="gesture">LEFT SIDE PINS · RIGHT SIDE COPIES</div>
        </div>
        <div class="body"><div class="body-inner"><slot></slot></div></div>
      </section>`;
    this._shell = this.shadowRoot.querySelector(".shell");
    this._handle = this.shadowRoot.querySelector(".handle");
    this._left = this.shadowRoot.querySelector(".left");
    this._right = this.shadowRoot.querySelector(".right");
  }
  connectedCallback() {
    this._key = this.getAttribute("storage-key") || location.pathname + "-terminal";
    try {
      const saved = JSON.parse(localStorage.getItem("csmdr-terminal:" + this._key) || "{}");
      this._height = Math.max(0, Math.min(innerHeight * .82, Number(saved.height) || 0));
      this._pinned = !!saved.pinned;
    } catch (_) {}
    this._apply();
    this._left.addEventListener("pointerup", this._pinUp = e => {
      if (this._dragging) return;
      e.stopPropagation();
      this._togglePin();
    });
    this._left.addEventListener("keydown", e => {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); this._togglePin(); }
    });
    this._right.addEventListener("pointerup", this._copyUp = e => {
      if (this._dragging) return;
      e.stopPropagation();
      this._copy();
    });
    this._right.addEventListener("keydown", e => {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); this._copy(); }
    });
    this._handle.addEventListener("pointerdown", this._down = e => this._pointerDown(e));
    this._handle.addEventListener("pointermove", this._move = e => this._pointerMove(e));
    this._handle.addEventListener("pointerup", this._up = e => this._pointerUp(e));
    this._handle.addEventListener("pointercancel", this._up);
  }
  disconnectedCallback() {
    this._handle?.removeEventListener("pointerdown", this._down);
    this._handle?.removeEventListener("pointermove", this._move);
    this._handle?.removeEventListener("pointerup", this._up);
  }
  _apply() {
    this.style.setProperty("--body-height", this._height + "px");
    this.toggleAttribute("pinned", this._pinned);
    this._save();
  }
  _save() {
    try { localStorage.setItem("csmdr-terminal:" + this._key, JSON.stringify({ height: this._height, pinned: this._pinned })); } catch (_) {}
  }
  _togglePin() {
    this._pinned = !this._pinned;
    if (this._pinned && this._height < 70) this._height = Math.min(innerHeight * .34, innerHeight * .82);
    this._apply();
    try { navigator.vibrate?.(18); } catch (_) {}
    this.dispatchEvent(new CustomEvent("terminal-pin-change", { detail: { pinned: this._pinned }, bubbles: true }));
  }
  _pointerDown(e) {
    if (this._pinned) return;
    this._dragging = false;
    this._startY = e.clientY;
    this._startHeight = this._height;
    this._handle.setPointerCapture?.(e.pointerId);
  }
  _pointerMove(e) {
    if (this._startY === null || this._startY === undefined) return;
    const delta = this._startY - e.clientY;
    if (Math.abs(delta) > 5) {
      this._dragging = true;
      this._shell.classList.add("dragging");
      this._height = Math.max(0, Math.min(innerHeight * .82, this._startHeight + delta));
      this._apply();
    }
  }
  _pointerUp(e) {
    if (this._startY === null || this._startY === undefined) return;
    this._handle.releasePointerCapture?.(e.pointerId);
    this._startY = null;
    this._shell.classList.remove("dragging");
    if (this._dragging) this._save();
    this._dragging = false;
  }
  async _copy() {
    const node = this.querySelector('[slot="output"]') || this.querySelector("#log") || this.querySelector("pre,code,div");
    const text = node?.textContent || "";
    try {
      await navigator.clipboard.writeText(text);
      this.dispatchEvent(new CustomEvent("terminal-copy", { detail: { copied: true }, bubbles: true }));
    } catch (_) {
      this.dispatchEvent(new CustomEvent("terminal-copy", { detail: { copied: false }, bubbles: true }));
    }
  }
}
if (!customElements.get("csmdr-terminal")) customElements.define("csmdr-terminal", CsmDrTerminal);
