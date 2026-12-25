/* Servo Foundry UI · original browser-native capacity meter · MIT software */
(()=>{'use strict';
if(customElements.get('rf-battery-stack'))return;
const num=(v,min,max,fallback)=>v!==null&&v!==''&&Number.isFinite(Number(v))?Math.max(min,Math.min(max,Number(v))):fallback;
const screw=(x,y)=>'<g transform="translate('+x+' '+y+')"><circle r="4.8" fill="#b8c9b8" stroke="#24423e"/><path d="M-2.6 0h5.2" stroke="#48645b" stroke-width="1.4"/></g>';
const cell=i=>'<g transform="translate('+(30+i*39)+' 72)"><rect width="35" height="122" rx="4" fill="#1c3637" stroke="#112c30" stroke-width="1.7"/><rect x="3" y="4" width="29" height="113" rx="2" fill="#3e5750" stroke="#819689" stroke-width="1.3"/><rect data-cell="'+i+'" x="7" y="110" width="21" height="0" rx="2" fill="#54cbb1"/><path d="M7 37h21M7 63h21M7 89h21" stroke="#1a403d" stroke-width=".9" opacity=".58"/><rect x="9" y="-8" width="17" height="8" rx="2" fill="#bfcbb6" stroke="#24453e"/><text x="17.5" y="136" fill="#c8d8c4" text-anchor="middle" font-size="8">'+String(i+1).padStart(2,'0')+'</text></g>';
const art='<svg viewBox="0 0 450 242" aria-hidden="true"><defs><linearGradient id="body" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#e7eadc"/><stop offset=".48" stop-color="#a8b9aa"/><stop offset="1" stop-color="#58766c"/></linearGradient><linearGradient id="cap" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#d7e3cc"/><stop offset=".7" stop-color="#7e9b8b"/><stop offset="1" stop-color="#48645b"/></linearGradient></defs><path d="M18 41h414l13 17v147l-13 17H18L5 205V58z" fill="url(#body)" stroke="#243f3f" stroke-width="2"/><rect x="16" y="60" width="418" height="151" rx="5" fill="#294745" stroke="#173335" stroke-width="2"/><path d="M34 49h381v8H34z" fill="#8da798" stroke="#284742"/><path d="M30 69h390M30 198h390" stroke="#8fa99b" stroke-width="1.5"/>'+Array.from({length:10},(_,i)=>cell(i)).join('')+[screw(23,51),screw(427,51),screw(23,215),screw(427,215)].join('')+'<path d="M138 14h174l15 15v12H123V29z" fill="url(#cap)" stroke="#274844" stroke-width="2"/><rect x="155" y="24" width="140" height="16" rx="2" fill="#263f40"/><text x="225" y="35" fill="#e6f1db" font-size="10" text-anchor="middle" font-weight="bold">CAPACITY BANK</text><circle cx="20" cy="26" r="4.5" fill="#d88a51"/><text x="34" y="29" fill="#375b53" font-size="9">APP READING</text><text x="431" y="29" fill="#375b53" text-anchor="end" font-size="9">10 VISUAL CELLS</text></svg>';
const css=':host{display:block;font:700 12px/1.3 ui-monospace,monospace;color:#233b3b}*{box-sizing:border-box}.meter{background:#dce3d5;border:1px solid #799087;border-radius:6px 6px 0 0;padding:6px}.meter svg{display:block;width:100%;height:auto}text{font-family:ui-monospace,monospace}output{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;min-height:43px;padding:9px 12px;border:1px solid #799087;border-top:0;background:#edf0e3}output b{color:#07685e;font-size:14px;overflow-wrap:anywhere}[data-cell]{transition:height .25s ease,y .25s ease,fill .2s}.muted{opacity:.62}.meter[data-band="low"] [data-cell]{fill:#e59b58}.meter[data-band="full"] [data-cell]{fill:#7de1c0}@media(prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important}}';
class BatteryStack extends HTMLElement{
 static observedAttributes=['value','max','low','label','disabled'];
 #initial;
 constructor(){super();this.attachShadow({mode:'open'}).innerHTML='<style>'+css+'</style><div class="meter" role="meter" aria-valuemin="0" aria-label="Capacity">'+art+'</div><output><span data-text></span><b data-val></b></output>'}
 connectedCallback(){if(this.#initial===undefined)this.#initial=this.value;this.#sync()}
 attributeChangedCallback(){this.#sync()}
 get max(){return num(this.getAttribute('max'),1,1000000,100)}
 set max(v){this.setAttribute('max',String(num(v,1,1000000,100)))}
 get value(){return num(this.getAttribute('value'),0,this.max,0)}
 set value(v){this.setAttribute('value',String(num(v,0,this.max,0)))}
 get low(){return num(this.getAttribute('low'),0,1,.2)}
 set low(v){this.setAttribute('low',String(num(v,0,1,.2)))}
 get disabled(){return this.hasAttribute('disabled')}
 set disabled(v){this.toggleAttribute('disabled',!!v)}
 reset(){this.value=this.#initial??0}
 #sync(){
  if(!this.shadowRoot)return;
  const ratio=this.value/this.max,pct=Math.round(ratio*1000)/10,band=ratio===1?'full':ratio<=this.low?'low':'available';
  const meter=this.shadowRoot.querySelector('.meter');
  meter.dataset.band=band;meter.classList.toggle('muted',this.disabled);
  meter.setAttribute('aria-label',this.getAttribute('label')||'Capacity');
  meter.setAttribute('aria-valuemax',String(this.max));meter.setAttribute('aria-valuenow',String(this.value));
  meter.setAttribute('aria-valuetext',this.value+' of '+this.max+', '+pct+'%');
  meter.setAttribute('aria-disabled',String(this.disabled));
  this.shadowRoot.querySelectorAll('[data-cell]').forEach((cell,i)=>{
   const fraction=Math.max(0,Math.min(1,ratio*10-i)),height=fraction*100;
   cell.setAttribute('y',String(110-height));cell.setAttribute('height',String(height));
  });
  this.shadowRoot.querySelector('[data-text]').textContent=this.disabled?'READING MUTED':band==='full'?'CAPACITY FULL':band==='low'?'LOW READING':'CAPACITY READING';
  this.shadowRoot.querySelector('[data-val]').textContent=pct+'% · '+this.value+'/'+this.max;
 }
}
customElements.define('rf-battery-stack',BatteryStack);
})();
