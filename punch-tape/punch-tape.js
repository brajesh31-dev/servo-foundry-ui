/* Servo Foundry / Punch Tape — original local sequence editor. No dependencies.
 * Compatible with a classic script or a side-effect ES module import. */
(() => {
 'use strict';
 const TOKENS=Object.freeze({inspect:{label:'Inspect',mark:'I',holes:[0,2]},clean:{label:'Clean',mark:'C',holes:[1,2,3]},label:{label:'Label',mark:'L',holes:[0,3,4]}});
 const ids=Object.keys(TOKENS);
 const normalize=(v,n)=>Array.isArray(v)?v.filter(x=>ids.includes(x)).slice(0,n):[];
 const TAG='rf-punch-tape';
 if(customElements.get(TAG))return;
 class PunchTape extends HTMLElement {
  static formAssociated=true;
  static observedAttributes=['value','maxlength','disabled'];
  #internals;#sequence=[];#cursor=0;#max=12;#fieldsetDisabled=false;#strike=null;
  constructor(){
   super();
   this.#internals=this.attachInternals();
   this.attachShadow({mode:'open'}).innerHTML=`
   <style>
   :host{display:block;min-width:0;max-width:100%;font:13px/1.45 system-ui,sans-serif;color:#213d35;container-type:inline-size}
   *{box-sizing:border-box}button{font:inherit}
   .shell{position:relative;padding:13px;background:linear-gradient(150deg,#697d73,#42594d 62%,#31493d);border:1px solid #293e35;border-radius:9px;box-shadow:inset 0 1px 1px #e0e8d1a6,inset 0 -3px 3px #172e26,0 4px 6px #263a2b44;overflow:hidden}
   .shell:before,.shell:after{content:'';position:absolute;width:7px;height:7px;border-radius:50%;background:linear-gradient(25deg,#4e6458 43%,#b2c4b0 45%,#8c9c8d 59%,#536c5b 62%);border:1px solid #364b41;box-shadow:0 1px 1px #182b23;top:9px}.shell:before{left:8px}.shell:after{right:8px}
   .serial{display:flex;align-items:center;justify-content:space-between;gap:6px;color:#e8e9d7;font:650 9px/1.3 ui-monospace,monospace;letter-spacing:.09em;margin:2px 7px 9px}
   .serial b{font-size:12px;letter-spacing:.13em;color:#fff0d4}
   .mechanism{position:relative;isolation:isolate;background:repeating-linear-gradient(90deg,#6c807130 0 1px,transparent 1px 62px),radial-gradient(ellipse at 50% 0,#536158,#243931 76%);border:1px solid #1f392e;border-radius:5px;box-shadow:inset 0 4px 6px #1b2c24;padding:0 0 10px;height:132px;overflow:hidden}
   .die{z-index:3;position:absolute;height:53px;width:70px;left:50%;top:-7px;transform:translateX(-50%);filter:drop-shadow(0 4px 3px #101d18aa);pointer-events:none}
   .die-head{position:absolute;top:0;width:100%;height:24px;background:linear-gradient(#f5f0da,#b9bfb0 70%,#788e80);border:1px solid #738e80;border-radius:7px 7px 3px 3px;box-shadow:inset 0 1px #f9f7e6}
   .die-hammer{position:absolute;top:22px;left:17px;width:36px;height:28px;border:1px solid #364d40;border-radius:2px;background:linear-gradient(90deg,#9caf9d,#d7d7c3 32%,#687c69 64%,#b6c3af);box-shadow:0 3px 0 #152d22,inset 0 2px 0 #fff8;transform-origin:50% 0}
   .die[data-fire="true"] .die-hammer{animation:punch .31s ease-in-out}
   @keyframes punch{0%,100%{transform:translateY(0)}35%,60%{transform:translateY(16px)}}
   .path{position:absolute;top:54px;height:52px;left:0;right:0;overflow:hidden;background:#172d26;border-block:3px solid #59715e;box-shadow:inset 0 2px 4px #182d2422}
   .tape{--cell:48px;position:absolute;height:100%;display:flex;align-items:stretch;left:calc(50% - var(--cell)/2);transform:translateX(calc(-1 * var(--cursor,0) * var(--cell)));transition:transform .28s cubic-bezier(.3,.8,.3,1);min-width:100%;background:#e5d8ae;background-image:linear-gradient(#f1e7ce,#dcc99b);box-shadow:0 2px 2px #162a23aa;will-change:transform}
   .cell{position:relative;flex:0 0 var(--cell);border-right:1px dashed #9f986f;display:grid;grid-template-columns:repeat(3,1fr);grid-template-rows:12px 12px;align-content:center;padding:5px 6px 12px;gap:2px 1px;min-width:0}
   .cell::before,.cell::after{content:'';position:absolute;width:4px;height:4px;background:#746847;border-radius:50%;left:calc(50% - 2px)}.cell::before{top:3px}.cell::after{bottom:3px}
   .cell i{width:7px;height:7px;margin:auto;border-radius:50%;border:1px solid #b3a77a;background:#e1cfa6;box-shadow:inset 0 1px #f6edd2}
   .cell i.hole{background:#243a30;border:1px solid #867b57;box-shadow:inset 0 2px 3px #13261d,0 1px 0 #f5eed5}
   .cell b{position:absolute;left:7px;bottom:2px;font:700 9px ui-monospace,monospace;color:#655d3f}
   .cell.active{outline:2px solid #d5924b;outline-offset:-3px}
   .cursor-line{position:absolute;left:50%;top:105px;transform:translateX(-50%);width:0;height:0;border:6px solid transparent;border-bottom:0;border-top:9px solid #edb56d;pointer-events:none}
   .rollers{position:absolute;inset:42px 5px auto;height:20px;display:flex;justify-content:space-between;pointer-events:none;z-index:2}.roller{width:22px;border:1px solid #1f3428;border-radius:5px;background:repeating-linear-gradient(90deg,#8b9b85 0 2px,#53684e 2px 4px);box-shadow:0 4px 2px #19291daa,inset 0 1px 1px #ccd6be}
   .panel{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:9px;align-items:start;margin-top:10px}
   .keys{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:5px}
   button{border:1px solid #213c30;min-height:42px;border-radius:4px;cursor:pointer;box-shadow:0 3px 0 #1e3329,inset 0 1px 0 #fcf3d0a6;color:#263f34;background:linear-gradient(#f0e6c9,#ceb981 65%,#b3a06d);padding:5px;display:grid;align-content:center;justify-items:center;gap:2px;font-size:11px;font-weight:750;min-width:0}
   button .glyph{font:800 16px/1 ui-monospace,monospace;color:#5b4321}button:active:not(:disabled){transform:translateY(2px);box-shadow:0 1px 0 #1e3329}button:focus-visible{outline:3px solid #ffd18f;outline-offset:2px}button:disabled{opacity:.48;cursor:default}
   .move{display:grid;grid-template-columns:repeat(2,minmax(28px,1fr));gap:5px}.move button{background:linear-gradient(#d3ddd0,#98ae99);min-height:42px;color:#213c30}.move button.erase{grid-column:1/-1;min-height:29px;font-size:10px;background:linear-gradient(#e0bb89,#b88954)}
   .readout{display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-top:11px;padding:7px 9px;background:#172e26;color:#c9ddd0;border:1px solid #11271d;border-radius:3px;box-shadow:inset 0 2px 2px #0f261c; font:600 10px/1.4 ui-monospace,monospace}.readout output{color:#f3c78c}.caption{font:600 10px/1.35 system-ui;color:#e5e9d7;margin:7px 1px 0}
   @container(max-width:280px){.shell{padding:9px}.panel{gap:5px}.keys{gap:3px}.move{gap:3px}.move button{min-height:38px}.keys button{padding:3px;font-size:10px;min-height:38px}.serial{margin-inline:6px}.serial b{font-size:10px}.tape{--cell:42px}}
   @media(prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important}}
   </style>
   <div class="shell" part="housing">
    <div class="serial"><b>PUNCH / 051</b><span>LOCAL SEQUENCE LOOM</span></div>
    <div class="mechanism" part="mechanism" aria-hidden="true">
     <div class="die" data-fire="false"><div class="die-head"></div><div class="die-hammer"></div></div>
     <div class="path"><div class="tape"></div></div><div class="rollers"><i class="roller"></i><i class="roller"></i></div><i class="cursor-line"></i>
    </div>
    <div class="panel"><div class="keys" role="group" aria-label="Punch insert">
     ${ids.map(id=>`<button type="button" data-token="${id}"><span class="glyph" aria-hidden="true">${TOKENS[id].mark}</span>${TOKENS[id].label}</button>`).join('')}
    </div><div class="move" role="group" aria-label="Tape transport"><button type="button" data-action="left" aria-label="Move cursor left">◀</button><button type="button" data-action="right" aria-label="Move cursor right">▶</button><button type="button" class="erase" data-action="erase">Remove previous</button></div></div>
    <div class="readout"><output class="summary" aria-live="polite"></output><span class="position" aria-live="polite"></span></div>
    <p class="caption">Punch a sample step into the tape. Transport selects an insertion point; remove deletes the previous step.</p>
   </div>`;
   this.shadowRoot.addEventListener('click',e=>{
    const b=e.target.closest('button');if(!b||this.#inactive())return;
    if(b.dataset.token)this.insert(b.dataset.token);
    else if(b.dataset.action==='left')this.moveCursor(this.#cursor-1);
    else if(b.dataset.action==='right')this.moveCursor(this.#cursor+1);
    else if(b.dataset.action==='erase')this.removePrevious();
   });
  }
  connectedCallback(){this.#draw()}
  disconnectedCallback(){this.#clearStrike()}
  attributeChangedCallback(name,old,value){if(old===value)return;
   if(name==='maxlength'){this.#max=this.#bounded(value);this.#sequence=this.#sequence.slice(0,this.#max);this.#cursor=Math.min(this.#cursor,this.#sequence.length)}
   if(name==='value'){this.#max=this.#bounded(this.getAttribute('maxlength'));this.#sequence=normalize((value||'').split(',').map(x=>x.trim()),this.#max);this.#cursor=this.#sequence.length}
   this.#draw()
  }
  get value(){return this.#sequence.slice()}
  set value(v){this.#sequence=normalize(v,this.#max);this.#cursor=this.#sequence.length;this.#draw()}
  get cursor(){return this.#cursor}
  get maxLength(){return this.#max}
  set maxLength(v){this.setAttribute('maxlength',String(v))}
  get disabled(){return this.hasAttribute('disabled')}
  set disabled(v){this.toggleAttribute('disabled',Boolean(v))}
  get form(){return this.#internals.form}
  get name(){return this.getAttribute('name')||''}
  formDisabledCallback(v){this.#fieldsetDisabled=v;this.#draw()}
  formResetCallback(){this.reset()}
  formStateRestoreCallback(v){try{this.value=JSON.parse(v)}catch{this.reset()}}
  reset(){this.#clearStrike();this.#sequence=normalize((this.getAttribute('value')||'').split(',').map(x=>x.trim()),this.#max);this.#cursor=this.#sequence.length;this.#draw()}
  insert(id){if(this.#inactive()||!ids.includes(id)||this.#sequence.length>=this.#max)return false;
   this.#sequence.splice(this.#cursor,0,id);this.#cursor++;
   this.#draw();this.#strikeDie();this.#emit();return true}
  removePrevious(){if(this.#inactive()||this.#cursor===0)return false;
   this.#sequence.splice(this.#cursor-1,1);this.#cursor--;this.#draw();this.#emit();return true}
  moveCursor(v){if(this.#inactive()||!Number.isFinite(v))return;const next=Math.max(0,Math.min(this.#sequence.length,Math.trunc(v)));if(next!==this.#cursor){this.#cursor=next;this.#draw();this.dispatchEvent(new CustomEvent('cursor-change',{bubbles:true,composed:true,detail:{cursor:next}}))}}
  #bounded(v){const n=Number(v);return v==null||v===''||!Number.isFinite(n)?12:Math.min(16,Math.max(1,Math.trunc(n)))}
  #inactive(){return this.disabled||this.#fieldsetDisabled}
  #clearStrike(){if(this.#strike!==null){clearTimeout(this.#strike);this.#strike=null}const die=this.shadowRoot?.querySelector('.die');if(die)die.dataset.fire='false'}
  #strikeDie(){const die=this.shadowRoot.querySelector('.die');this.#clearStrike();void die.offsetWidth;die.dataset.fire='true';this.#strike=setTimeout(()=>{die.dataset.fire='false';this.#strike=null},310)}
  #emit(){for(const t of ['input','change'])this.dispatchEvent(new CustomEvent(t,{bubbles:true,composed:true,detail:{value:this.value,cursor:this.#cursor}}))}
  #draw(){const s=this.shadowRoot;if(!s)return;const tape=s.querySelector('.tape');tape.style.setProperty('--cursor',this.#cursor);
   const cells=[...this.#sequence,null].map((id,index)=>{const cell=document.createElement('div');cell.className='cell'+(index===this.#cursor?' active':'');if(id){const token=TOKENS[id];for(let h=0;h<6;h++){const pin=document.createElement('i');if(token.holes.includes(h))pin.className='hole';cell.append(pin)}const mark=document.createElement('b');mark.textContent=token.mark;cell.append(mark)}return cell});tape.replaceChildren(...cells);
   const display=this.#sequence.map(id=>TOKENS[id].label).join(' · ');s.querySelector('.summary').textContent=display||'Blank tape';
   s.querySelector('.position').textContent=this.#cursor+' / '+this.#sequence.length+' · '+this.#max+' max';
   const off=this.#inactive();s.querySelectorAll('[data-token]').forEach(b=>b.disabled=off||this.#sequence.length>=this.#max);s.querySelector('[data-action="left"]').disabled=off||this.#cursor===0;s.querySelector('[data-action="right"]').disabled=off||this.#cursor===this.#sequence.length;s.querySelector('[data-action="erase"]').disabled=off||this.#cursor===0;
   this.#internals.setFormValue(JSON.stringify(this.#sequence))
  }
 }
 customElements.define(TAG,PunchTape);
})();
