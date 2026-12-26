/* Original Servo Foundry Logic Bridge; fictional local Boolean expression control. */
(() => {
 'use strict';
 const TAG='rf-logic-bridge';if(customElements.get(TAG))return;
 const MODES=['and','or','xor'],DEFAULT={a:false,b:false,mode:'and'};
 const modeOf=value=>MODES.includes(value)?value:'and';
 const result=v=>v.mode==='and'?v.a&&v.b:v.mode==='or'?v.a||v.b:v.a!==v.b;
 const normalize=(v,base=DEFAULT)=>({a:typeof v?.a==='boolean'?v.a:base.a,b:typeof v?.b==='boolean'?v.b:base.b,mode:v?.mode==null?base.mode:modeOf(v.mode)});
 const equal=(x,y)=>x.a===y.a&&x.b===y.b&&x.mode===y.mode;
 class LogicBridge extends HTMLElement{
  static formAssociated=true;
  static observedAttributes=['a','b','mode','disabled'];
  #internals;#state={...DEFAULT};#fieldsetDisabled=false;
  constructor(){
   super();this.#internals=this.attachInternals();
   this.attachShadow({mode:'open'}).innerHTML=`
   <style>
   :host{display:block;width:100%;min-width:0;max-width:100%;font:13px/1.4 system-ui,sans-serif;color:#253e31;container-type:inline-size}
   *{box-sizing:border-box}
   .shell{background:linear-gradient(155deg,#d9dfc8,#a9bda6 85%);border:1px solid #8b9f88;border-radius:7px;padding:11px;box-shadow:inset 0 1px #f4eed6,0 4px 6px #34574433}
   .label{display:flex;justify-content:space-between;gap:8px;align-items:center;font:650 9px/1.4 ui-monospace,monospace;letter-spacing:.1em;color:#416f54;margin:0 0 7px}.label b{font-size:12px}
   .stage{position:relative;isolation:isolate;display:grid;grid-template-columns:1fr 1fr;gap:8px;background:radial-gradient(ellipse at 50% 23%,#b7cbb0,#6d9177 75%,#587760);border:1px solid #6b8e73;border-radius:5px;padding:10px;box-shadow:inset 0 3px 3px #31503a55;min-width:0}
   .network{grid-column:1/-1;position:relative;height:94px;background:#385e45;border:1px solid #274b35;border-radius:4px;box-shadow:inset 0 3px 5px #203d2b;overflow:hidden}
   .network svg{width:100%;height:100%;display:block}
   .wire{fill:none;stroke:#78947a;stroke-width:5;stroke-linecap:round;stroke-linejoin:round;transition:stroke .18s,filter .18s}
   .wire.live{stroke:#f3bb6a;filter:drop-shadow(0 0 5px #ffc46c);stroke-dasharray:9 4;animation:flow 1.1s linear infinite}
   @keyframes flow{to{stroke-dashoffset:-26}}
   .relays{display:grid;grid-template-columns:1fr 1fr;gap:7px;grid-column:1/-1}
   .relay{position:relative;min-width:0;display:grid;grid-template-columns:32px minmax(0,1fr);align-items:center;gap:6px;padding:6px;background:linear-gradient(#d3d9c3,#9eb49d);border:1px solid #688f73;border-radius:4px;box-shadow:inset 0 1px #edede0}
   .lever{position:relative;display:grid;place-items:center;width:31px;height:38px;border:1px solid #2d4d35;border-radius:5px;background:linear-gradient(#688b6c,#3a6247);box-shadow:inset 0 2px 3px #253f2c;cursor:pointer;padding:0}
   .lever i{position:absolute;top:7px;left:5px;width:20px;height:24px;border:1px solid #8a6336;border-radius:4px;background:linear-gradient(90deg,#8f673b,#dac08a 30%,#b0834d 62%,#724d2c);box-shadow:0 2px 3px #29453490,inset 0 1px #eecea1;transform-origin:50% 85%;transform:rotate(-17deg) translateY(0);transition:transform .22s}
   .lever[aria-checked=true] i{transform:rotate(13deg) translateY(-3px)}
   .relay-copy{display:grid;gap:3px;min-width:0}.relay-copy b{font:650 12px system-ui;color:#274a34}.relay-copy span{font:600 9px ui-monospace,monospace;color:#3a6249}
   .output-unit{grid-column:1/-1;display:flex;align-items:center;gap:10px;min-width:0;padding:9px;background:linear-gradient(#c8d4bd,#a8bba4);border:1px solid #688f73;border-radius:4px;box-shadow:inset 0 1px #e8edda}
   .lamp{position:relative;flex:0 0 40px;height:40px;border-radius:50%;border:1px solid #415a44;background:radial-gradient(circle at 38% 32%,#abb8a0 0 8%,#82947c 9% 28%,#536e54 29% 53%,#b1bfab 54% 60%,#365c3d 61%);box-shadow:0 2px 3px #344b3a77,inset 0 1px 2px #d6decb;transition:background .2s,box-shadow .2s}
   .lamp.on{background:radial-gradient(circle at 38% 32%,#fff4ce 0 8%,#fbd38c 9% 28%,#d59245 29% 53%,#b1bfab 54% 60%,#365c3d 61%);box-shadow:0 0 13px #f0b86290,0 2px 3px #344b3a77,inset 0 1px 2px #fff2c2}
   .output-copy{min-width:0;display:grid;gap:2px}.output-copy b{color:#2b4b38;font:700 16px system-ui}.output-copy span{font:650 10px ui-monospace,monospace;color:#3d6950}.value{margin-left:auto;font:650 13px ui-monospace,monospace;color:#31533e;letter-spacing:.08em}
   fieldset{margin:9px 0 0;padding:7px;border:1px solid #8fa990;min-width:0;border-radius:3px}.selector{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:5px}.selector label{display:grid;justify-items:center;position:relative;gap:4px;cursor:pointer;min-width:0}.selector input{appearance:none;margin:0;width:100%;height:35px;border:1px solid #748c71;background:linear-gradient(#e4e7d0,#aabc9c);border-radius:3px;box-shadow:inset 0 1px #f9f3e3,0 2px 2px #41634155;cursor:pointer}.selector input:checked{background:linear-gradient(#e0bc81,#b48c53);box-shadow:inset 0 2px 3px #8d6a3e;color:#473519;border-color:#a2804e}.selector span{font:700 11px ui-monospace,monospace;position:absolute;top:11px;left:50%;transform:translateX(-50%);pointer-events:none;color:#304e35}.selector input:checked+span{color:#4d3618}
   legend{font:650 10px system-ui;color:#42684a;padding:0 4px}
   .readout{display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-top:8px;background:#294c36;border:1px solid #25492e;border-radius:3px;padding:7px 8px;color:#e0e8d2;font:650 10px/1.5 ui-monospace,monospace;box-shadow:inset 0 2px 2px #173c25}
   .readout output{color:#f4d598;font-weight:750}
   .reset{min-height:30px;padding:4px 8px;border:1px solid #9b8c60;border-radius:3px;background:linear-gradient(#efdfb7,#c8b47c);color:#483c23;font:700 10px system-ui;cursor:pointer}
   button:disabled,input:disabled{opacity:.52;cursor:default}button:focus-visible,input:focus-visible{outline:3px solid #c48c45;outline-offset:2px}
   @container(max-width:270px){.shell{padding:7px}.stage{padding:7px;gap:5px}.relays{gap:4px}.relay{padding:4px;gap:4px}.network{height:76px}.output-unit{gap:6px;padding:6px}.lamp{flex-basis:32px;height:32px}.output-copy b{font-size:14px}.readout{font-size:9px}}
   @media(prefers-reduced-motion:reduce){*,*::before,*::after{transition:none!important;animation:none!important}}
   </style>
   <div class="shell"><div class="label"><b>LOGIC / 054</b><span>BOOLEAN EXPRESSION</span></div>
    <div class="stage">
     <div class="network" aria-hidden="true">
      <svg viewBox="0 0 320 96" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="relay-body"><stop stop-color="#d6deca"/><stop offset=".45" stop-color="#94b099"/><stop offset="1" stop-color="#577e63"/></linearGradient></defs>
       <path class="wire wire-a" d="M14 21H92L114 37H132"/><path class="wire wire-b" d="M14 75H92L114 59H132"/><path class="wire wire-out" d="M190 48H263L279 32H306"/>
       <g fill="#d0dcbf" stroke="#2d4b35" stroke-width="2"><circle cx="14" cy="21" r="7"/><circle cx="14" cy="75" r="7"/><circle cx="306" cy="32" r="7"/><rect x="132" y="20" width="58" height="56" rx="8" fill="url(#relay-body)"/></g>
       <g fill="#2c4f37" font-family="monospace" font-size="10" font-weight="700"><text x="147" y="51" id="mode-mark">AND</text></g>
       <path stroke="#b6ccaf" stroke-width="1" stroke-dasharray="3 4" d="M124 11H198V85H124Z" fill="none"/>
      </svg>
     </div>
     <div class="relays">${['a','b'].map(k=>`<div class="relay"><button type="button" role="switch" aria-checked="false" class="lever" data-key="${k}" aria-label="Input ${k.toUpperCase()}"><i aria-hidden="true"></i></button><div class="relay-copy"><b>Input ${k.toUpperCase()}</b><span data-label="${k}">OPEN / 0</span></div></div>`).join('')}</div>
     <div class="output-unit"><span class="lamp" aria-hidden="true"></span><div class="output-copy"><b>Logic output</b><span>ACTUAL EXPRESSION</span></div><span class="value">FALSE</span></div>
    </div>
    <fieldset><legend>Logic rule</legend><div class="selector">${MODES.map(m=>`<label><input type="radio" name="rule" value="${m}" aria-label="${m.toUpperCase()}"><span aria-hidden="true">${m.toUpperCase()}</span></label>`).join('')}</div></fieldset>
    <div class="readout"><output aria-live="polite" class="expression">0 AND 0 = 0</output><button type="button" class="reset">Clear sample</button></div>
   </div>`;
   const s=this.shadowRoot;s.querySelectorAll('[data-key]').forEach(b=>b.addEventListener('click',()=>{const key=b.dataset.key;this.#set({...this.#state,[key]:!this.#state[key]},true)}));
   s.querySelectorAll('input[type=radio]').forEach(r=>{r.addEventListener('input',e=>e.stopPropagation());r.addEventListener('change',e=>{e.stopPropagation();this.#set({...this.#state,mode:e.target.value},true)})});s.querySelector('.reset').addEventListener('click',()=>this.#set({...DEFAULT},true));
  }
  connectedCallback(){this.#draw()}
  attributeChangedCallback(name,old,value){if(old===value)return;if(name==='disabled'){this.#draw();return}this.#set(this.#declared(),false)}
  get value(){return {...this.#state}}
  set value(v){if(v&&typeof v==='object')this.#set(normalize(v,this.#state),false)}
  get output(){return result(this.#state)}
  get disabled(){return this.hasAttribute('disabled')}
  set disabled(v){this.toggleAttribute('disabled',Boolean(v))}
  formDisabledCallback(v){this.#fieldsetDisabled=v;this.#draw()}
  formResetCallback(){this.reset()}
  formStateRestoreCallback(v){try{this.value=JSON.parse(v)}catch{}}
  reset(){this.#set(this.#declared(),false)}
  #declared(){return {a:this.hasAttribute('a'),b:this.hasAttribute('b'),mode:modeOf(this.getAttribute('mode'))}}
  #inactive(){return this.disabled||this.#fieldsetDisabled}
  #set(v,user){if(user&&this.#inactive())return;const changed=!equal(v,this.#state);this.#state=v;this.#draw();if(user&&changed){for(const type of ['input','change'])this.dispatchEvent(new CustomEvent(type,{bubbles:true,composed:true,detail:{value:this.value,output:this.output}}))}}
  #draw(){const s=this.shadowRoot;if(!s)return;const v=this.#state,out=this.output,off=this.#inactive();for(const k of ['a','b']){const relay=s.querySelector('[data-key='+k+']');relay.disabled=off;relay.setAttribute('aria-checked',String(v[k]));s.querySelector('[data-label='+k+']').textContent=v[k]?'CLOSED / 1':'OPEN / 0';s.querySelector('.wire-'+k).classList.toggle('live',v[k])}
   s.querySelectorAll('input').forEach(r=>{r.disabled=off;r.checked=r.value===v.mode});s.querySelector('#mode-mark').textContent=v.mode.toUpperCase();s.querySelector('.wire-out').classList.toggle('live',out);s.querySelector('.lamp').classList.toggle('on',out);s.querySelector('.value').textContent=out?'TRUE':'FALSE';s.querySelector('.expression').textContent=Number(v.a)+' '+v.mode.toUpperCase()+' '+Number(v.b)+' = '+Number(out);s.querySelector('.reset').disabled=off||equal(v,DEFAULT);this.#internals.setFormValue(JSON.stringify(this.value))}
 }
 customElements.define(TAG,LogicBridge);
})();
