/* Servo Foundry UI · original software, MIT. Fictional local part transfer. */
(()=>{'use strict';if(customElements.get('rf-precision-cradle'))return;
const models=['ring','hex','pin'];
const definitions={
 ring:{name:'Bearing ring',short:'RING',art:'<circle cx="45" cy="41" r="23" fill="#e4af6d" stroke="#674d32" stroke-width="3"/><circle cx="45" cy="41" r="11" fill="#40665a" stroke="#59432c" stroke-width="3"/><path d="M45 19v6m22 16h-6M45 63v-6M23 41h6" stroke="#fbe0a1" stroke-width="3"/>',cavity:'<circle cx="45" cy="41" r="24"/>'},
 hex:{name:'Hex insert',short:'HEX',art:'<path d="M45 17l22 12v24L45 65 23 53V29z" fill="#abbdab" stroke="#345a4a" stroke-width="3"/><path d="M45 28l12 7v12l-12 7-12-7V35z" fill="#435f4e" stroke="#6f8a67" stroke-width="2"/><path d="M45 20l18 11" stroke="#e7eccb" stroke-width="3"/>',cavity:'<path d="M45 16l23 13v25L45 67 22 54V29z"/>'},
 pin:{name:'Index pin',short:'PIN',art:'<path d="M34 16h22l8 8v10l-9 8v19l-6 8h-8l-6-8V42l-9-8V24z" fill="#80aaa0" stroke="#314f4a" stroke-width="3"/><path d="M36 24h18M45 43v18" stroke="#d2e6cc" stroke-width="3"/><path d="M33 35h24" stroke="#547a67" stroke-width="4"/>',cavity:'<path d="M33 15h24l9 9v11l-10 8v19l-7 8h-8l-7-8V43l-10-8V24z"/>'}
};
const normalize=v=>{const set=new Set(Array.isArray(v)?v:[]);return models.filter(k=>set.has(k))};
const graphic=(k,destination)=>{const p=definitions[k];return '<svg viewBox="0 0 90 92" aria-hidden="true"><path d="M6 6h78v78H6z" fill="#88aa96" stroke="#355d4b" stroke-width="2"/><path d="M12 13h66v57H12z" fill="#4b7764" stroke="#284f3f" stroke-width="2"/><path d="M18 18h54v49H18z" fill="#345a49" stroke="#9dbb9e" stroke-width="1"/>'+(destination?'<g class="socket" fill="#1d4035" stroke="#a1ba9f" stroke-width="3" stroke-dasharray="4 2">'+p.cavity+'</g>':'')+'<g class="sample">'+p.art+'</g><g class="lock" fill="#829c74" stroke="#2c5340" stroke-width="1.5"><path class="left" d="M5 34h17v14H5z"/><path class="right" d="M68 34h17v14H68z"/></g><path d="M15 74h60v11H15z" fill="#2f5643" stroke="#698c73"/><circle class="lamp" cx="22" cy="79" r="3.5" fill="#c38f4c"/><path d="M32 79h34" stroke="#aac2a5" stroke-width="2"/></svg>'};
const css=':host{display:block;color:#193c34;font:700 13px/1.25 ui-monospace,monospace}*{box-sizing:border-box}.bench{container-type:inline-size;padding:10px;border:1px solid #91ad9a;background:repeating-linear-gradient(0deg,transparent 0 18px,#517b6722 18px 19px),linear-gradient(135deg,#e1ebd9,#b6cdb9)}.label{font-size:10px;letter-spacing:.08em;margin:0 0 5px}.bank{list-style:none;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:5px;margin:0;padding:7px;border:2px solid #7a9f8a;border-radius:5px;background:repeating-linear-gradient(90deg,#315e4b 0 4px,#527e66 4px 8px,#315e4b 8px 23px)}.bank li{min-width:0}.part,.cradle{width:100%;min-width:0;background:#d6e4ce;border:1px solid #759980;border-radius:4px;padding:3px;color:#204b3a;font:inherit;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:2px;transition:transform .22s,box-shadow .22s}.part{touch-action:none}.part svg,.cradle svg{width:100%;height:auto;display:block;pointer-events:none}.part:focus-visible,.cradle:focus-visible,.actions button:focus-visible{outline:3px solid #a95020;outline-offset:-2px}.part:disabled,.cradle:disabled,.actions button:disabled{opacity:.55;cursor:not-allowed}.part[aria-pressed=true]{transform:translateY(-5px);box-shadow:0 5px 0 #bd874a;border-color:#ad632b}.part.active-drag{outline:2px solid #c97e40}.sample{transition:transform .32s,opacity .23s;transform-origin:45px 41px}.part.empty .sample{opacity:.12;transform:scale(.65)}.cradle .sample{opacity:0;transform:translateY(-17px)}.cradle.occupied .sample{opacity:1;transform:translateY(0)}.cradle .left,.cradle .right{transition:transform .35s}.cradle.occupied .left{transform:translateX(7px)}.cradle.occupied .right{transform:translateX(-7px)}.cradle.occupied .lamp{fill:#86e2a8}.cradle.valid{border:2px solid #307a60}.cradle.drop-hover{box-shadow:inset 0 0 0 2px #de954e;transform:translateY(-2px)}.cradle.invalid:not(.occupied){opacity:.72}.name{font-size:clamp(10px,3cqi,13px);line-height:1.2;white-space:normal;overflow-wrap:anywhere}.part small,.cradle small{font-weight:500;font-size:9px;line-height:1.2;overflow-wrap:anywhere}.bridge{text-align:center;font-size:10px;letter-spacing:.08em;color:#2e624a;padding:6px 0}.actions{display:flex;gap:6px;flex-wrap:wrap;margin-top:10px}.actions button{padding:6px 10px;min-height:44px;border:1px solid #648e76;border-radius:4px;background:#e4ebd9;font:inherit;color:#204b3b;cursor:pointer}.caption{font-size:10px;line-height:1.4;color:#486b50;margin:6px 0 0}output{display:block;padding:9px;background:#edf1e4;border-top:1px solid #9bae98;overflow-wrap:anywhere}@media(prefers-reduced-motion:reduce){*,*::before,*::after{transition:none!important;animation:none!important}}';
class PrecisionCradle extends HTMLElement{
 static observedAttributes=['value','disabled'];#initial=null;#picked=null;#pointer=null;#dragSource=null;#lastTarget=null;#message='Choose a part, then its matching cradle.';
 constructor(){super();this.attachShadow({mode:'open'}).innerHTML='<style>'+css+'</style><div class="bench"><p class="label">SAMPLE DRAWER / PICK ONE</p><ul class="bank" aria-label="Available sample parts">'+models.map(k=>'<li><button type="button" class="part" data-id="'+k+'" aria-pressed="false">'+graphic(k,false)+'<span class="name">'+definitions[k].name+'</span><small>Available</small></button></li>').join('')+'</ul><div class="bridge" aria-hidden="true">▼ TRANSFER TO MATCHING CRADLE ▼</div><p class="label">INSPECTION / MATCH PROFILE</p><ul class="bank" aria-label="Matching inspection cradles">'+models.map(k=>'<li><button type="button" class="cradle" data-id="'+k+'">'+graphic(k,true)+'<span class="name">'+definitions[k].short+'</span><small>Empty</small></button></li>').join('')+'</ul><div class="actions"><button type="button" class="cancel" disabled>Cancel selection</button><button type="button" class="reset">Reset</button></div><p class="caption">Choose source then destination, or drag the sample. Select an occupied cradle again to return its part. All transfers are fictional local values.</p></div><output role="status" aria-live="polite" aria-atomic="true"></output>';
 const q=s=>this.shadowRoot.querySelector(s);
 for(const b of this.shadowRoot.querySelectorAll('.part')){
  const k=b.dataset.id;
  b.addEventListener('click',e=>{if(e.detail===0)this.#choose(k)});
  b.addEventListener('pointerdown',e=>{if(e.button!==0||!e.isPrimary||this.disabled||b.disabled||this.#pointer!==null)return;e.preventDefault();b.focus();this.#pick(k);this.#pointer=e.pointerId;this.#dragSource=b;b.setPointerCapture(e.pointerId);b.classList.add('active-drag')});
  b.addEventListener('pointermove',e=>{if(e.pointerId!==this.#pointer)return;this.#lastTarget=this.#target(e.clientX,e.clientY);for(const c of this.shadowRoot.querySelectorAll('.cradle'))c.classList.toggle('drop-hover',c===this.#lastTarget)});
  b.addEventListener('pointerup',e=>{if(e.pointerId!==this.#pointer)return;const target=this.#target(e.clientX,e.clientY),sourceRect=b.getBoundingClientRect();const stillSource=e.clientX>=sourceRect.left&&e.clientX<=sourceRect.right&&e.clientY>=sourceRect.top&&e.clientY<=sourceRect.bottom;this.#release();if(target)this.#activate(target.dataset.id);else if(!stillSource)this.#cancel(true)});
  b.addEventListener('pointercancel',e=>{if(e.pointerId===this.#pointer)this.#cancel(true)});
  b.addEventListener('lostpointercapture',e=>{if(e.pointerId===this.#pointer)this.#cancel(true)});
 }
 for(const b of this.shadowRoot.querySelectorAll('.cradle'))b.addEventListener('click',()=>this.#activate(b.dataset.id));
 this.shadowRoot.addEventListener('keydown',e=>{if(e.key==='Escape'&&this.#picked!==null){e.preventDefault();this.#cancel(true)}});
 q('.cancel').addEventListener('click',()=>this.#cancel(true));q('.reset').addEventListener('click',()=>this.reset());
 }
 connectedCallback(){if(this.#initial===null)this.#initial=this.value;this.#sync()}
 disconnectedCallback(){this.#cancel(false)}
 attributeChangedCallback(){if(this.#picked!==null)this.#cancel(false);this.#sync()}
 get value(){return normalize((this.getAttribute('value')||'').split(','))}set value(v){this.setAttribute('value',normalize(v).join(','))}
 get disabled(){return this.hasAttribute('disabled')}set disabled(v){this.toggleAttribute('disabled',Boolean(v))}
 get selected(){return this.#picked}
 reset(){this.#cancel(false);this.value=this.#initial||[];this.#message='Initial sample placement restored.';this.#sync()}
 #target(x,y){return [...this.shadowRoot.querySelectorAll('.cradle')].find(b=>{const r=b.getBoundingClientRect();return x>=r.left&&x<=r.right&&y>=r.top&&y<=r.bottom})||null}
 #release(){const b=this.#dragSource,id=this.#pointer;this.#pointer=null;this.#dragSource=null;this.#lastTarget=null;b?.classList.remove('active-drag');for(const c of this.shadowRoot.querySelectorAll('.cradle'))c.classList.remove('drop-hover');if(id!==null&&b?.hasPointerCapture(id))b.releasePointerCapture(id)}
 #choose(k){if(this.disabled||this.value.includes(k))return;if(this.#picked===k){this.#cancel(true);return}this.#pick(k)}
 #pick(k){if(this.disabled||this.value.includes(k))return;this.#picked=k;this.#message=definitions[k].name+' selected. Choose the '+definitions[k].short+' cradle.';this.#sync()}
 #cancel(focus){const old=this.#picked;this.#release();this.#picked=null;this.#message='Selection cancelled. No transfer.';this.#sync();if(focus&&old&&!this.disabled)this.shadowRoot.querySelector('.part[data-id="'+old+'"]').focus()}
 #activate(k){
  if(this.disabled)return;
  const v=this.value;
  if(this.#picked!==null){
   if(this.#picked!==k){this.#message='Profile mismatch. '+definitions[this.#picked].name+' remains selected.';this.#sync();return}
   if(v.includes(k))return;this.#release();this.#picked=null;this.value=[...v,k];this.#message=definitions[k].name+' seated in matching cradle.';this.#sync();this.shadowRoot.querySelector('.cradle[data-id="'+k+'"]').focus();this.#emit(k,'seat')
  }else if(v.includes(k)){this.value=v.filter(x=>x!==k);this.#message=definitions[k].name+' returned to sample drawer.';this.#sync();this.shadowRoot.querySelector('.part[data-id="'+k+'"]').focus();this.#emit(k,'return')}
  else{this.#message='Choose a sample part first.';this.#sync()}
 }
 #emit(id,action){for(const type of ['input','change'])this.dispatchEvent(new CustomEvent(type,{bubbles:true,composed:true,detail:{value:this.value,id,action}}))}
 #sync(){
  const r=this.shadowRoot;if(!r?.querySelector('.bank'))return;const v=this.value;
  for(const b of r.querySelectorAll('.part')){const k=b.dataset.id,seated=v.includes(k);b.classList.toggle('empty',seated);b.disabled=this.disabled||seated;b.setAttribute('aria-pressed',String(k===this.#picked));b.setAttribute('aria-label',definitions[k].name+(seated?', seated in cradle':', available'));b.querySelector('small').textContent=seated?'Transferred':'Available'}
  for(const b of r.querySelectorAll('.cradle')){const k=b.dataset.id,filled=v.includes(k),matching=this.#picked===k;b.classList.toggle('occupied',filled);b.classList.toggle('valid',matching);b.classList.toggle('invalid',this.#picked!==null&&!matching);b.disabled=this.disabled;b.setAttribute('aria-label',definitions[k].short+' cradle, '+(filled?'occupied, return part':'empty')+(matching?', matching selected part':''));b.querySelector('small').textContent=filled?'Return part':matching?'Matching profile':'Empty'}
  r.querySelector('.cancel').disabled=this.disabled||this.#picked===null;r.querySelector('.reset').disabled=this.disabled;r.querySelector('output').textContent=v.length+' / 3 seated · '+this.#message
 }
}
customElements.define('rf-precision-cradle',PrecisionCradle);
})();
