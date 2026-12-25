/* Servo Foundry UI · original searchable inspection plate selector · MIT software */
(()=>{'use strict';if(customElements.get('rf-diagnostic-rack'))return;
const defaultOptions=[{id:'alignment',label:'Axis alignment',detail:'ALIGN / A-01'},{id:'coupler',label:'Coupler engagement',detail:'COUPLE / C-02'},{id:'encoder',label:'Encoder index',detail:'INDEX / E-03'},{id:'grip',label:'Gripper position',detail:'GRIP / G-04'},{id:'optic',label:'Optic calibration',detail:'OPTIC / O-05'},{id:'trim',label:'Servo trim',detail:'TRIM / S-06'}];
function cleanOptions(value){if(!Array.isArray(value))return[];const seen=new Set(),out=[];for(const item of value.slice(0,100)){if(!item||typeof item.id!=='string'||typeof item.label!=='string')continue;const id=item.id.trim().slice(0,100),label=item.label.trim().slice(0,160),detail=typeof item.detail==='string'?item.detail.trim().slice(0,160):'';if(!id||!label||seen.has(id))continue;seen.add(id);out.push({id,label,detail})}return out}
function optionsFromAttr(raw){if(raw===null)return cleanOptions(defaultOptions);try{return cleanOptions(JSON.parse(raw))}catch{return[]}}
const norm=v=>String(v??'').normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLocaleLowerCase().trim();
const css=':host{display:block;font:700 12px/1.35 ui-monospace,monospace;color:#26433f}*{box-sizing:border-box}.rack{position:relative;border:1px solid #799087;border-radius:6px 6px 0 0;padding:8px;background:repeating-linear-gradient(0deg,#dbe3d4 0,#dbe3d4 17px,#c9d6c7 18px)}.head{display:flex;align-items:center;justify-content:space-between;gap:8px;color:#41655b;letter-spacing:.06em;font-size:10px;margin:0 3px 6px}.housing{border:2px solid #294742;background:linear-gradient(135deg,#aebfaf,#6f8b7b);border-radius:5px;padding:7px;position:relative}.screw{width:9px;height:9px;position:absolute;border:1px solid #314b43;background:#b5c7b2;border-radius:50%;z-index:1;pointer-events:none}.screw::after{content:"";position:absolute;left:1px;right:1px;top:3px;height:1px;background:#385b50;transform:rotate(20deg)}.tl{top:2px;left:2px}.tr{top:2px;right:2px}.bl{bottom:2px;left:2px}.br{bottom:2px;right:2px}.port{display:grid;grid-template-columns:38px minmax(0,1fr);gap:6px;align-items:stretch;padding:7px;border-radius:4px;background:#1b3839;border:1px solid #172d31}.lens{position:relative;border:1px solid #183d3b;border-radius:4px;background:linear-gradient(135deg,#536e62,#223d3d);box-shadow:inset 0 0 0 2px #788e7e;min-height:42px}.lens::before{content:"";position:absolute;inset:9px;border-radius:50%;background:#428e7a;border:2px solid #a9bdab;box-shadow:inset 0 0 0 4px #205d58}.lens::after{content:"";position:absolute;width:5px;height:5px;border-radius:50%;background:#c6f4cf;left:15px;top:14px}.port label{font-size:9px;color:#d0e2c8;display:block;letter-spacing:.05em}.port input{width:100%;min-width:0;min-height:34px;border:1px solid #809f90;border-radius:2px;padding:5px 7px;background:#dce8d4;color:#24403c;font:700 12px/1.2 ui-monospace,monospace}.port input:focus-visible{outline:3px solid #f7b565;outline-offset:2px}.port input:disabled{opacity:.55;cursor:not-allowed}.slot{position:relative;min-height:48px;margin-top:7px;padding:5px 15px;background:#203b3b;border:2px inset #7d9586;border-radius:4px;color:#dce8cf}.slot::before,.slot::after{content:"";position:absolute;top:3px;bottom:3px;width:5px;background:repeating-linear-gradient(180deg,#a9bfab 0,#a9bfab 5px,#506e60 6px,#506e60 8px)}.slot::before{left:3px}.slot::after{right:3px}.selected{display:flex;justify-content:space-between;align-items:center;gap:8px;min-height:35px;border:1px solid #718e7f;border-radius:2px;background:linear-gradient(100deg,#cbd7bf,#a1b5a3);color:#223a38;padding:6px 8px;overflow-wrap:anywhere}.selected>*{min-width:0}.selected span{font-size:9px;letter-spacing:.025em}.selected b{font-size:11px}.plates{padding:6px 8px;margin:7px 0 0;background:#274442;border:1px solid #183535;border-radius:3px;max-height:220px;overflow-y:auto;list-style:none;touch-action:pan-y}.plates[hidden]{display:none}.plates li{min-height:44px;margin:3px 0;padding:6px 10px 6px 26px;position:relative;display:flex;flex-direction:column;justify-content:center;border:1px solid #233e3a;border-radius:2px;background:linear-gradient(110deg,#cad7c4,#9eb4a3);color:#203b38;cursor:pointer;overflow-wrap:anywhere;transition:transform .17s ease,background .17s}.plates li::before{content:"";position:absolute;left:6px;top:calc(50% - 5px);width:10px;height:10px;border:1px solid #38594f;border-radius:50%;background:linear-gradient(45deg,#657d6f,#bacab5)}.plates li[aria-selected="true"]{border:2px solid #06675e;padding:5px 9px 5px 25px}.plates li[data-active="true"]{background:#f6c287;transform:translateX(3px);outline:2px solid #f8b976;outline-offset:1px}.plates li small{font-size:9px;color:#32524c}.empty{color:#d1e0c9;font-size:10px;padding:7px 3px}.empty[hidden]{display:none}output{display:flex;justify-content:space-between;align-items:center;gap:6px;min-height:43px;padding:9px 12px;background:#edf0e2;border:1px solid #799087;border-top:0}output b{font-size:13px;color:#07685e;min-width:0;overflow-wrap:anywhere;text-align:right}.rack[data-disabled="true"] .housing{opacity:.6}@media(prefers-reduced-motion:reduce){*,*::before,*::after{transition:none!important;animation:none!important}}';
class DiagnosticRack extends HTMLElement{
 static formAssociated=true;static observedAttributes=['options','value','disabled'];
 #internals;#initial;#formDisabled=false;#open=false;#query='';#active=-1;#filtered=[];
 constructor(){super();this.#internals=this.attachInternals?.();this.attachShadow({mode:'open'}).innerHTML='<style>'+css+'</style><div class="rack"><div class="head"><span>DIAGNOSTIC / INSPECTION RACK</span><span>PLATE SELECT</span></div><div class="housing"><i class="screw tl" aria-hidden="true"></i><i class="screw tr" aria-hidden="true"></i><i class="screw bl" aria-hidden="true"></i><i class="screw br" aria-hidden="true"></i><div class="port"><div class="lens" aria-hidden="true"></div><div><label for="query">FIND INSPECTION PLATE</label><input id="query" role="combobox" type="text" aria-autocomplete="list" aria-haspopup="listbox" aria-expanded="false" aria-controls="plates" autocomplete="off" spellcheck="false" placeholder="Search plates…"></div></div><div class="slot"><div class="selected"><b data-label>NO PLATE INSERTED</b><span data-detail></span></div></div><ul class="plates" id="plates" role="listbox" aria-label="Inspection plates" hidden></ul><div class="empty" role="status" hidden>NO MATCHING PLATES</div></div></div><output><span>COMMITTED SELECTION</span><b data-out>NONE</b></output>';
 const field=this.shadowRoot.querySelector('input');
 field.addEventListener('focus',()=>{if(!this.disabled&&!this.#open){this.#begin();field.select()}});
 field.addEventListener('click',()=>{if(!this.disabled&&!this.#open){this.#begin();field.select()}});
 field.addEventListener('input',e=>{e.stopPropagation();if(this.disabled)return;this.#open=true;this.#query=field.value;this.#active=-1;this.#renderList()});
 field.addEventListener('change',e=>e.stopPropagation());field.addEventListener('blur',()=>this.#close());
 field.addEventListener('keydown',e=>{
  if(this.disabled)return;
  switch(e.key){
   case'ArrowDown':case'ArrowUp':e.preventDefault();if(!this.#open){this.#begin();if(e.key==='ArrowUp'&&this.#filtered.length)this.#active=this.#filtered.length-1;this.#renderList(true);return}if(this.#filtered.length){this.#active=(this.#active+(e.key==='ArrowDown'?1:-1)+this.#filtered.length)%this.#filtered.length;this.#renderList(true)}return;
   case'Enter':if(this.#open){e.preventDefault();const item=this.#filtered[this.#active];if(item)this.#commit(item.id)}return;
   case'Escape':if(this.#open){e.preventDefault();this.#close()}return;
   case'Tab':this.#close();return;
  }
 });
 const list=this.shadowRoot.querySelector('[role=listbox]');
 list.addEventListener('pointerdown',e=>{if(e.target.closest('[role=option]'))e.preventDefault()});
 list.addEventListener('click',e=>{const option=e.target.closest('[role=option]');if(option&&!this.disabled)this.#commit(option.dataset.value)});
 }
 connectedCallback(){if(this.#initial===undefined)this.#initial=this.value;this.#sync()}
 disconnectedCallback(){this.#close()}
 attributeChangedCallback(){this.#close();this.#sync()}
 get options(){return optionsFromAttr(this.getAttribute('options'))}
 set options(v){this.setAttribute('options',JSON.stringify(cleanOptions(v)))}
 get value(){const v=this.getAttribute('value')??'';return this.options.some(x=>x.id===v)?v:''}
 set value(v){const id=typeof v==='string'&&this.options.some(x=>x.id===v)?v:'';this.setAttribute('value',id)}
 get disabled(){return this.hasAttribute('disabled')||this.#formDisabled}set disabled(v){this.toggleAttribute('disabled',!!v)}
 formDisabledCallback(v){this.#formDisabled=v;this.#close();this.#sync()}
 formResetCallback(){this.reset()}formStateRestoreCallback(v){if(typeof v==='string')this.value=v}
 reset(){this.value=this.#initial??''}
 #selected(){return this.options.find(x=>x.id===this.value)}
 #begin(){this.#open=true;this.#query='';this.#active=this.value?this.options.findIndex(x=>x.id===this.value):0;this.#renderList()}
 #close(){if(!this.shadowRoot)return;this.#open=false;this.#query='';this.#active=-1;this.shadowRoot.querySelector('input').value=this.#selected()?.label??'';this.#renderList()}
 #commit(id){if(this.disabled||!this.options.some(x=>x.id===id))return;const old=this.value;this.value=id;this.#close();if(old!==id){for(const type of ['input','change'])this.dispatchEvent(new CustomEvent(type,{detail:{value:id},bubbles:true,composed:true}))}}
 #renderList(scroll=false){
  if(!this.shadowRoot)return;
  const field=this.shadowRoot.querySelector('input'),list=this.shadowRoot.querySelector('[role=listbox]'),empty=this.shadowRoot.querySelector('.empty');
  this.#filtered=this.options.filter(o=>norm([o.id,o.label,o.detail].join(' ')).includes(norm(this.#query)));
  if(!this.#open||this.disabled){list.hidden=true;empty.hidden=true;field.setAttribute('aria-expanded','false');field.removeAttribute('aria-activedescendant');return}
  list.hidden=false;empty.hidden=this.#filtered.length!==0;field.setAttribute('aria-expanded','true');
  if(this.#active<0||this.#active>=this.#filtered.length)this.#active=this.#filtered.length?0:-1;
  list.replaceChildren();
  for(const [i,o] of this.#filtered.entries()){
   const plate=document.createElement('li');plate.id='rack-option-'+i;plate.setAttribute('role','option');plate.setAttribute('aria-selected',String(o.id===this.value));plate.dataset.value=o.id;plate.dataset.active=String(i===this.#active);
   const label=document.createElement('strong'),detail=document.createElement('small');label.textContent=o.label;detail.textContent=o.detail||o.id;plate.append(label,detail);list.append(plate);
  }
  if(this.#active>=0){const active=list.children[this.#active];field.setAttribute('aria-activedescendant',active.id);if(scroll)active.scrollIntoView({block:'nearest'})}else field.removeAttribute('aria-activedescendant');
 }
 #sync(){
  if(!this.shadowRoot)return;
  const selected=this.#selected(),field=this.shadowRoot.querySelector('input');field.disabled=this.disabled;
  this.shadowRoot.querySelector('.rack').dataset.disabled=String(this.disabled);this.shadowRoot.querySelector('[data-label]').textContent=selected?.label??'NO PLATE INSERTED';
  this.shadowRoot.querySelector('[data-detail]').textContent=selected?.detail??'';this.shadowRoot.querySelector('[data-out]').textContent=selected?.id??'NONE';if(!this.#open)field.value=selected?.label??'';
  this.#renderList();this.#internals?.setFormValue(selected?.id??null,selected?.id??'');
 }
}
customElements.define('rf-diagnostic-rack',DiagnosticRack);
})();
