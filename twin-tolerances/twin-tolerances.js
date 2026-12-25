/* Servo Foundry UI · original native dual interval control · MIT software */
(()=>{'use strict';if(customElements.get('rf-twin-tolerances'))return;
const int=(v,min,max,fallback)=>v!==null&&v!==''&&Number.isFinite(Number(v))?Math.min(max,Math.max(min,Math.round(Number(v)))):fallback;
const screw=(x,y)=>'<g transform="translate('+x+' '+y+')"><circle r="4" fill="#b9cbbb" stroke="#274640"/><path d="M-2.4 0h4.8" stroke="#3a5d51"/></g>';
const ticks=Array.from({length:21},(_,i)=>'<path d="M'+(72.5+i*17.75)+' 123v'+(i%5===0?13:6)+'" stroke="#c7dbbf" stroke-width="1.1"/>').join('');
const css=':host{display:block;font:700 12px/1.3 ui-monospace,monospace;color:#24413e}*{box-sizing:border-box}.bed{background:#dce3d5;border:1px solid #799087;border-radius:6px 6px 0 0;padding:6px}.caption{display:flex;justify-content:space-between;gap:6px;color:#3b6257;font-size:10px;letter-spacing:.04em;margin:0 4px 5px}.rig{position:relative;container-type:inline-size}.rig svg{display:block;width:100%;height:auto;pointer-events:none}.caliper-range{position:absolute;z-index:2;left:12%;width:76%;height:21%;margin:0;appearance:none;background:transparent;cursor:ew-resize;touch-action:pan-y;outline:none}.caliper-range.lower{top:17.5%}.caliper-range.upper{top:61.5%}.caliper-range::-webkit-slider-runnable-track{height:44px;background:transparent}.caliper-range::-webkit-slider-thumb{appearance:none;width:5cqw;height:44px;background:transparent;border:0;cursor:grab}.caliper-range::-moz-range-track{height:44px;background:transparent}.caliper-range::-moz-range-thumb{width:5cqw;height:44px;background:transparent;border:0;cursor:grab}.caliper-range:focus-visible{outline:3px dashed #a64f21;outline-offset:1px;border-radius:3px}.caliper-range:disabled,.caliper-range:disabled::-webkit-slider-thumb{cursor:not-allowed}.jaw{transition:transform .16s ease-out}.rig:has(input:active) .jaw{transition:none}.rig:has(input:disabled){opacity:.6}output{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;min-height:43px;padding:9px 12px;background:#edf0e3;border:1px solid #799087;border-top:0}output b{font-size:14px;color:#07685e}text{font-family:ui-monospace,monospace}@media(prefers-reduced-motion:reduce){*,*::before,*::after{transition:none!important;animation:none!important}}';
const art='<svg viewBox="0 0 500 250" aria-hidden="true"><defs><linearGradient id="tm" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#eef0d9"/><stop offset=".46" stop-color="#9fb5a8"/><stop offset="1" stop-color="#59736a"/></linearGradient><linearGradient id="td" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#506a61"/><stop offset="1" stop-color="#1f3c3d"/></linearGradient><linearGradient id="tc" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#ffd08d"/><stop offset="1" stop-color="#a85c32"/></linearGradient></defs><rect x="8" y="12" width="484" height="225" rx="8" fill="url(#tm)" stroke="#294744" stroke-width="2"/><rect x="25" y="32" width="450" height="180" rx="4" fill="url(#td)" stroke="#193739" stroke-width="2"/><path d="M55 70h390M55 180h390" stroke="#93a99a" stroke-width="11"/><path d="M55 70h390M55 180h390" stroke="#d7e0cb" stroke-width="2"/>'+[screw(31,36),screw(469,36),screw(31,208),screw(469,208)].join('')+'<rect x="57" y="105" width="386" height="40" rx="4" fill="#1a3739" stroke="#7c9a8b" stroke-width="1.4"/><rect data-span x="72.5" y="110" width="0" height="30" rx="2" fill="#3d9d87" opacity=".8"/><path d="M72.5 123H427.5" stroke="#d8e6ce" stroke-width="1.1"/>'+ticks+'<text x="40" y="61" text-anchor="middle" font-size="8" fill="#e5efdb">LO</text><text x="460" y="171" text-anchor="middle" font-size="8" fill="#e5efdb">HI</text><g data-low class="jaw"><path d="M-17 51h34v28H8v40H-5V79h-12Z" fill="url(#tc)" stroke="#1d3d3c" stroke-width="2"/><path d="M-10 59h20M-10 65h20" stroke="#68492e" stroke-width="1.6"/><path d="M-5 120H8L3 125l-8-4Z" fill="#d6e2ce" stroke="#263e39"/><text x="0" y="44" fill="#f4d19e" text-anchor="middle" font-size="9" font-weight="bold">LO</text></g><g data-high class="jaw"><path d="M-17 199h34v-28H-8v-40H5v40h12Z" fill="url(#tc)" stroke="#1d3d3c" stroke-width="2"/><path d="M-10 185h20M-10 191h20" stroke="#68492e" stroke-width="1.6"/><path d="M-8 130H5L0 125l-8 4Z" fill="#d6e2ce" stroke="#263e39"/><text x="0" y="210" fill="#f4d19e" text-anchor="middle" font-size="9" font-weight="bold">HI</text></g><g fill="#45635b" font-size="9" font-weight="bold"><text x="30" y="229" data-min>0</text><text x="470" y="229" text-anchor="end" data-max>100</text><text x="250" y="229" text-anchor="middle">MEASURED INTERVAL</text></g></svg>';
class TwinTolerances extends HTMLElement{
 static formAssociated=true;static observedAttributes=['min','max','step','lower','upper','disabled'];
 #internals;#initial;#formDisabled=false;#mutating=false;#dirty=new Set();
 constructor(){super();this.#internals=this.attachInternals?.();this.attachShadow({mode:'open'}).innerHTML='<style>'+css+'</style><div class="bed"><div class="caption"><span>CALIPER / INTERVAL</span><span>LO ≤ HI</span></div><div class="rig">'+art+'<input class="caliper-range lower" type="range" data-axis="lower" aria-label="Lower tolerance"><input class="caliper-range upper" type="range" data-axis="upper" aria-label="Upper tolerance"></div></div><output><span>ACCEPTED INTERVAL</span><b data-output></b></output>';
 for(const el of this.shadowRoot.querySelectorAll('input')){
  el.addEventListener('input',e=>{e.stopPropagation();if(this.disabled)return;const before=this.value;this[el.dataset.axis]=Number(el.value);const now=this.value;if(before.lower!==now.lower||before.upper!==now.upper){this.#dirty.add(el);this.#emit('input')}});
  el.addEventListener('change',e=>{e.stopPropagation();if(this.#dirty.delete(el)&&!this.disabled)this.#emit('change')});
 }
 }
 connectedCallback(){if(this.#initial===undefined)this.#initial=this.value;this.#sync()}
 attributeChangedCallback(){if(!this.#mutating)this.#sync()}
 get min(){return int(this.getAttribute('min'),-10000,9999,0)}set min(v){this.setAttribute('min',String(int(v,-10000,9999,0)))}
 get step(){return int(this.getAttribute('step'),1,10000,1)}set step(v){this.setAttribute('step',String(int(v,1,10000,1)))}
 get max(){return this.min+Math.floor((Math.max(this.min,int(this.getAttribute('max'),-10000,10000,100))-this.min)/this.step)*this.step}
 set max(v){this.setAttribute('max',String(int(v,-10000,10000,100)))}
 #snap(v,fallback){const n=int(v,this.min,this.max,fallback);return this.min+Math.max(0,Math.min(Math.floor((this.max-this.min)/this.step),Math.round((n-this.min)/this.step)))*this.step}
 get value(){const upper=this.#snap(this.getAttribute('upper'),this.max),lower=Math.min(upper,this.#snap(this.getAttribute('lower'),this.min));return{lower,upper}}
 set value(v){if(!v||typeof v!=='object')return;const old=this.value;let lower=this.#snap(v.lower??old.lower,old.lower),upper=this.#snap(v.upper??old.upper,old.upper);
  if(v.lower!==undefined&&v.upper!==undefined&&lower>upper)[lower,upper]=[upper,lower];else if(v.lower!==undefined)lower=Math.min(lower,upper);else upper=Math.max(lower,upper);
  this.#mutating=true;try{this.setAttribute('lower',String(lower));this.setAttribute('upper',String(upper))}finally{this.#mutating=false}this.#sync()
 }
 get lower(){return this.value.lower}set lower(v){this.value={lower:v}}
 get upper(){return this.value.upper}set upper(v){this.value={upper:v}}
 get disabled(){return this.hasAttribute('disabled')||this.#formDisabled}set disabled(v){this.toggleAttribute('disabled',!!v)}
 formDisabledCallback(v){this.#formDisabled=v;this.#sync()}
 formResetCallback(){this.reset()}formStateRestoreCallback(state){if(typeof state==='string')try{this.value=JSON.parse(state)}catch{}}
 reset(){this.value=this.#initial??{lower:this.min,upper:this.max}}
 #emit(type){this.dispatchEvent(new CustomEvent(type,{detail:{value:this.value},bubbles:true,composed:true}))}
 #sync(){
  if(!this.shadowRoot)return;
  const {lower,upper}=this.value,range=this.max-this.min,position=v=>72.5+(range?(v-this.min)/range:0)*355,l=position(lower),u=position(upper);
  if(this.disabled)this.#dirty.clear();
  this.shadowRoot.querySelector('[data-low]').setAttribute('transform','translate('+l+' 0)');
  this.shadowRoot.querySelector('[data-high]').setAttribute('transform','translate('+u+' 0)');
  const span=this.shadowRoot.querySelector('[data-span]');span.setAttribute('x',String(l));span.setAttribute('width',String(Math.max(0,u-l)));
  this.shadowRoot.querySelector('[data-min]').textContent=this.min;this.shadowRoot.querySelector('[data-max]').textContent=this.max;
  for(const el of this.shadowRoot.querySelectorAll('input')){el.min=String(this.min);el.max=String(this.max);el.step=String(this.step);el.value=String(el.dataset.axis==='lower'?lower:upper);el.disabled=this.disabled;el.setAttribute('aria-valuetext',el.dataset.axis==='lower'?lower+', upper limit '+upper:upper+', lower limit '+lower)}
  this.shadowRoot.querySelector('[data-output]').textContent=lower+' – '+upper+' (Δ'+(upper-lower)+')';const serialized=JSON.stringify({lower,upper});this.#internals?.setFormValue(serialized,serialized);
 }
}
customElements.define('rf-twin-tolerances',TwinTolerances);
})();
