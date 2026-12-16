/* CsMDR Terminal — reusable, dependency-free dock for mobile web projects.
   Include this file and add:
   <csmdr-terminal storage-key="my-project-terminal"><pre id="log">...</pre></csmdr-terminal>
*/
class CsmDrTerminal extends HTMLElement {
  constructor(){
    super();
    this.attachShadow({mode:'open'});
    this._height=0;this._pinned=false;this._startY=0;this._startHeight=0;this._dragging=false;this._leftStart=null;
    this.shadowRoot.innerHTML=`
      <style>
        :host{position:fixed;z-index:9999;left:0;right:0;bottom:0;display:block;color:#dcebf7;font:13px/1.45 system-ui,-apple-system,sans-serif;pointer-events:none;--dock-bg:#050a12;--dock-line:#24445a}
        *{box-sizing:border-box}
        .shell{pointer-events:auto;position:relative;display:flex;flex-direction:column;background:var(--dock-bg);border-top:1px solid var(--dock-line);box-shadow:0 -8px 26px #0008;padding-bottom:env(safe-area-inset-bottom);height:calc(var(--body-height,0px) + 58px + env(safe-area-inset-bottom));max-height:88dvh;transition:height .16s ease}
        .handle{height:58px;min-height:58px;display:grid;grid-template-columns:1fr 1fr;touch-action:none;user-select:none}
        .zone{display:flex;align-items:center;justify-content:center;position:relative;cursor:grab}
        .zone:active{cursor:grabbing}
        .pin-zone{border-right:1px solid #142537}
        .pin-mark{width:12px;height:12px;border:1.5px solid #91a8ba;border-radius:50%;opacity:.72;transition:background .2s,border-color .2s,box-shadow .2s}
        :host([pinned]) .pin-mark{background:#75e7ed;border-color:#75e7ed;box-shadow:0 0 0 5px #75e7ed20}
        .grip{width:48px;height:5px;border-radius:9px;background:#7891a5;opacity:.72;box-shadow:0 -8px 0 #7891a522,0 8px 0 #7891a522}
        .body{height:var(--body-height,0px);min-height:0;overflow:hidden;position:relative;border-top:1px solid #17283a}
        .body-inner{height:100%;overflow:auto;position:relative}
        ::slotted(*){display:block;margin:0;min-height:100%;width:100%;font:11px/1.55 ui-monospace,SFMono-Regular,Consolas,monospace;color:#a8c4d9;white-space:pre-wrap;overflow-wrap:anywhere}
        .copy{position:absolute;right:9px;top:8px;z-index:2;border:0;border-radius:7px;background:#15263a;color:#cfe2ef;padding:6px 9px;font-size:11px;opacity:.85}
        .copy:active{opacity:1}
        .flash{animation:softPulse .42s ease-in-out 2}
        @keyframes softPulse{0%,100%{opacity:1;filter:brightness(1)}50%{opacity:.62;filter:brightness(1.45)}}
        @media(prefers-reduced-motion:reduce){.shell{transition:none}.flash{animation:none}}
      </style>
      <section class="shell">
        <div class="handle" aria-label="Terminal dock">
          <div class="zone pin-zone" role="button" tabindex="0" aria-label="Pin terminal"><span class="pin-mark"></span></div>
          <div class="zone drag-zone" role="button" tabindex="0" aria-label="Drag terminal to resize"><span class="grip"></span></div>
        </div>
        <div class="body"><div class="body-inner"><button class="copy" type="button" aria-label="Copy terminal output">Copy</button><slot></slot></div></div>
      </section>`;
    this._shell=this.shadowRoot.querySelector('.shell');this._pin=this.shadowRoot.querySelector('.pin-zone');this._drag=this.shadowRoot.querySelector('.drag-zone');this._body=this.shadowRoot.querySelector('.body');
  }
  connectedCallback(){
    this._key=this.getAttribute('storage-key')||location.pathname+'-terminal';
    try{const saved=JSON.parse(localStorage.getItem('csmdr-terminal:'+this._key)||'{}');this._height=Math.max(0,Math.min(innerHeight*.82,Number(saved.height)||0));this._pinned=!!saved.pinned}catch(_){}
    this._apply();
    this._pin.addEventListener('pointerup',this._pinUp=e=>{if(this._dragging)return;e.stopPropagation();this._togglePin()});
    this._pin.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();this._togglePin()}});
    this._drag.addEventListener('pointerdown',this._down=e=>this._pointerDown(e));
    this._drag.addEventListener('pointermove',this._move=e=>this._pointerMove(e));
    this._drag.addEventListener('pointerup',this._up=e=>this._pointerUp(e));
    this._drag.addEventListener('pointercancel',this._up);
    this.shadowRoot.querySelector('.copy').addEventListener('click',()=>this._copy());
  }
  disconnectedCallback(){
    this._pin?.removeEventListener('pointerup',this._pinUp);this._drag?.removeEventListener('pointerdown',this._down);this._drag?.removeEventListener('pointermove',this._move);this._drag?.removeEventListener('pointerup',this._up);
  }
  _apply(){
    this.style.setProperty('--body-height',this._height+'px');
    this.toggleAttribute('pinned',this._pinned);
    this._save();
  }
  _save(){try{localStorage.setItem('csmdr-terminal:'+this._key,JSON.stringify({height:this._height,pinned:this._pinned}))}catch(_){}}
  _togglePin(){
    this._pinned=!this._pinned;
    if(this._pinned&&this._height<70)this._height=Math.min(innerHeight*.42,innerHeight*.34);
    this._apply();
    try{navigator.vibrate?.(18)}catch(_){}
    this._pin.classList.remove('flash');void this._pin.offsetWidth;this._pin.classList.add('flash');
    this.dispatchEvent(new CustomEvent('terminal-pin-change',{detail:{pinned:this._pinned},bubbles:true}));
  }
  _pointerDown(e){
    if(this._pinned)return;
    this._dragging=true;this._startY=e.clientY;this._startHeight=this._height;
    this._drag.setPointerCapture?.(e.pointerId);this._drag.style.touchAction='none';
  }
  _pointerMove(e){
    if(!this._dragging)return;
    const delta=this._startY-e.clientY;
    this._height=Math.max(0,Math.min(innerHeight*.82,this._startHeight+delta));
    this._apply();
  }
  _pointerUp(e){
    if(!this._dragging)return;
    this._dragging=false;this._drag.releasePointerCapture?.(e.pointerId);
    this._save();
    if(Math.abs(this._startY-e.clientY)<8){this._height=this._height<60?Math.min(innerHeight*.34,innerHeight*.82):0;this._apply()}
  }
  async _copy(){
    const node=this.querySelector('[slot="output"]')||this.querySelector('#log')||this.querySelector('pre,code,div');
    const text=node?.textContent||'';
    try{await navigator.clipboard.writeText(text);const b=this.shadowRoot.querySelector('.copy');b.textContent='Copied';setTimeout(()=>b.textContent='Copy',1100)}catch(_){const b=this.shadowRoot.querySelector('.copy');b.textContent='Unavailable';setTimeout(()=>b.textContent='Copy',1100)}
  }
}
if(!customElements.get('csmdr-terminal'))customElements.define('csmdr-terminal',CsmDrTerminal);
