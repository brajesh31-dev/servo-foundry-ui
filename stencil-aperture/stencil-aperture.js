/* Original Servo Foundry Stencil Aperture. Single-file browser runtime. */
(() => {
 'use strict';
 const TAG='rf-stencil-aperture',EDGES=['left','top','right','bottom'],DEFAULT=Object.freeze({left:15,top:15,right:85,bottom:85}),MIN=10;
 if(customElements.get(TAG))return;
 const number=(v,fallback)=>v==null||v===''||!Number.isFinite(Number(v))?fallback:Math.round(Number(v));
 const clamp=(v,lo,hi)=>Math.min(hi,Math.max(lo,v));
 const normalized=(v,base=DEFAULT)=>{
   const left=clamp(number(v?.left,base.left),0,100-MIN),top=clamp(number(v?.top,base.top),0,100-MIN);
   return {left,top,right:clamp(number(v?.right,base.right),left+MIN,100),bottom:clamp(number(v?.bottom,base.bottom),top+MIN,100)}
 };
 const same=(a,b)=>EDGES.every(k=>a[k]===b[k]);
 class StencilAperture extends HTMLElement{
   static formAssociated=true;
   static observedAttributes=['left','top','right','bottom','disabled'];
   #internals;#state={...DEFAULT};#fieldDisabled=false;#drag=null;
   constructor(){
     super();this.#internals=this.attachInternals();
     this.attachShadow({mode:'open'}).innerHTML=`
     <style>
     :host{display:block;width:100%;max-width:100%;min-width:0;container-type:inline-size;color:#243d33;font:13px/1.45 system-ui,sans-serif}
     *{box-sizing:border-box}
     .shell{background:linear-gradient(152deg,#dfddc9,#bbc8b6 72%,#96ab99);border:1px solid #788e7d;border-radius:8px;padding:10px;box-shadow:0 4px 5px #2945363d,inset 0 1px #f7f1e0}
     .engraving{display:flex;justify-content:space-between;align-items:center;gap:8px;margin:0 0 7px;color:#294b40;font:650 10px/1.4 ui-monospace,monospace;letter-spacing:.08em}.engraving b{font-size:12px}
     .stage{position:relative;isolation:isolate;overflow:hidden;border:1px solid #2b4b3e;border-radius:5px;aspect-ratio:1.62;background:#293e35;box-shadow:inset 0 3px 4px #182e25}
     .specimen{position:absolute;inset:10px;display:grid;place-items:center;overflow:hidden;background:#42665c;border:1px solid #183d31;clip-path:inset(calc(var(--top,15)*1%) calc((100 - var(--right,85))*1%) calc((100 - var(--bottom,85))*1%) calc(var(--left,15)*1%));transition:clip-path .16s}
     .specimen svg{width:100%;height:100%;display:block}
     ::slotted([slot=specimen]){display:block;max-width:100%;max-height:100%;width:100%;height:100%;object-fit:cover}
     .mask{position:absolute;inset:10px;overflow:hidden;pointer-events:none}
     .blade{position:absolute;background:linear-gradient(90deg,#657d70,#354d40 25%,#9cac91 38%,#415c4b 48%,#243b2e 100%);box-shadow:inset 0 1px 2px #d2d6bf88;transition:width .16s,height .16s;opacity:.96}
     .blade.left{left:0;top:0;bottom:0;width:calc(var(--left,15)*1%);border-right:2px solid #c7c5a1}
     .blade.right{right:0;top:0;bottom:0;width:calc((100 - var(--right,85))*1%);border-left:2px solid #c7c5a1;background:linear-gradient(-90deg,#657d70,#354d40 25%,#9cac91 38%,#415c4b 48%,#243b2e 100%)}
     .blade.top{top:0;left:calc(var(--left,15)*1%);width:calc((var(--right,85) - var(--left,15))*1%);height:calc(var(--top,15)*1%);background:linear-gradient(#526a5d,#304a3a 43%,#a7b69b 85%,#354d3f);border-bottom:2px solid #c7c5a1;transition:left .16s,width .16s,height .16s}
     .blade.bottom{bottom:0;left:calc(var(--left,15)*1%);width:calc((var(--right,85) - var(--left,15))*1%);height:calc((100 - var(--bottom,85))*1%);background:linear-gradient(#b0bda6,#435e4f 28%,#233e31 100%);border-top:2px solid #c7c5a1;transition:left .16s,width .16s,height .16s}
     .frame{position:absolute;inset:10px;pointer-events:none;border:1px solid #b3c6ad;box-shadow:0 0 0 4px #334f3e,0 0 0 6px #97a88e40}
     .aperture{position:absolute;left:calc(var(--left,15)*1%);top:calc(var(--top,15)*1%);width:calc((var(--right,85) - var(--left,15))*1%);height:calc((var(--bottom,85) - var(--top,15))*1%);border:1px solid #efce86;box-shadow:0 0 7px #f4d29b70,inset 0 0 3px #f4d29b30;transition:left .16s,top .16s,width .16s,height .16s}
     .transport{position:absolute;inset:10px;pointer-events:none}
     .handle{position:absolute;pointer-events:auto;min-width:29px;min-height:30px;border-radius:4px;padding:0;border:1px solid #524022;background:repeating-linear-gradient(90deg,#caa56b 0 3px,#e4c995 3px 5px,#ad8e55 5px 6px);box-shadow:0 2px 3px #142e2488,inset 0 1px #f5ebc8;transform:translate(-50%,-50%);touch-action:none;cursor:ew-resize;transition:left .16s,top .16s}
     .handle.left{left:calc(var(--left,15)*1%);top:calc((var(--top,15) + var(--bottom,85))*.5%)}
     .handle.right{left:calc(var(--right,85)*1%);top:calc((var(--top,15) + var(--bottom,85))*.5%)}
     .handle.top{left:calc((var(--left,15) + var(--right,85))*.5%);top:calc(var(--top,15)*1%);cursor:ns-resize;background:repeating-linear-gradient(0deg,#caa56b 0 3px,#e4c995 3px 5px,#ad8e55 5px 6px)}
     .handle.bottom{left:calc((var(--left,15) + var(--right,85))*.5%);top:calc(var(--bottom,85)*1%);cursor:ns-resize;background:repeating-linear-gradient(0deg,#caa56b 0 3px,#e4c995 3px 5px,#ad8e55 5px 6px)}
     .stage.dragging .blade,.stage.dragging .aperture,.stage.dragging .handle,.stage.dragging .specimen{transition:none}
     .handle:focus-visible,input:focus-visible,button:focus-visible{outline:3px solid #efbf68;outline-offset:2px}
     .handle:disabled{opacity:.5;cursor:default}
     .console{display:grid;grid-template-columns:minmax(0,.65fr) minmax(0,1fr);gap:9px;margin-top:10px;align-items:stretch}
     .reading{padding:9px;border-radius:4px;background:linear-gradient(145deg,#173f36,#244b3f);color:#e3e6d0;display:grid;align-content:center;gap:4px;border:1px solid #203e31;box-shadow:inset 0 2px 3px #14271f88;min-width:0}
     .reading span{font:650 9px/1.4 ui-monospace,monospace;letter-spacing:.07em;color:#d2dbc2}.reading strong{font:500 clamp(18px,7cqi,31px)/1.05 ui-monospace,monospace;letter-spacing:-.08em;color:#e9c88b}.reading small{font:500 9px/1.45 ui-monospace,monospace;color:#d8e3d3;overflow-wrap:anywhere}
     .ranges{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:5px 9px;align-content:start}.ranges label{display:grid;gap:2px;font-size:10px;font-weight:650;min-width:0}.ranges input{accent-color:#397564;width:100%;min-width:0;margin:0;height:24px}
     .tools{display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-top:8px}.tools button{background:linear-gradient(#f0e3c5,#cab17b);border:1px solid #9d895c;border-radius:3px;min-height:32px;padding:5px 10px;color:#493c22;font-weight:700;cursor:pointer}.tools button:disabled{opacity:.5;cursor:default}.tools output{font:650 10px/1.4 ui-monospace,monospace;color:#315e4d}
     @container(max-width:280px){.console{grid-template-columns:minmax(0,1fr)}.reading{grid-template-columns:1fr auto}.reading small{grid-column:1/-1}.stage{aspect-ratio:1.45}.handle{min-width:24px;min-height:25px}}
     @media(prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important}}
     </style>
     <div class="shell" part="housing">
       <div class="engraving"><b>STENCIL / 052</b><span>DIMENSIONLESS CROP</span></div>
       <div class="stage">
         <div class="specimen" part="specimen"><slot name="specimen">
           <svg viewBox="0 0 360 210" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Original fictional precision motor blueprint">
             <defs><pattern id="grid" width="18" height="18" patternUnits="userSpaceOnUse"><path d="M18 0H0V18" fill="none" stroke="#8da797" stroke-width=".5" opacity=".7"/></pattern><radialGradient id="steel"><stop offset="0" stop-color="#e6e9d0"/><stop offset=".48" stop-color="#b3c2ad"/><stop offset=".8" stop-color="#647f70"/><stop offset="1" stop-color="#263e35"/></radialGradient><linearGradient id="shell"><stop stop-color="#c3d0ba"/><stop offset=".4" stop-color="#e1e4c9"/><stop offset=".7" stop-color="#779287"/><stop offset="1" stop-color="#45675c"/></linearGradient></defs>
             <rect width="360" height="210" fill="#40685c"/><rect x="8" y="8" width="344" height="194" fill="url(#grid)" stroke="#90a89a" stroke-width=".6"/>
             <g fill="none" stroke="#c4d8bb" stroke-width=".8" stroke-dasharray="3 3"><path d="M0 105H360M180 8V202"/><circle cx="180" cy="105" r="82"/></g>
             <g transform="translate(180 105)"><rect x="-92" y="-37" width="184" height="74" rx="16" fill="url(#shell)" stroke="#203f34" stroke-width="3"/><path d="M-72 -23H72M-72 -11H72M-72 1H72M-72 13H72M-72 25H72" stroke="#446b5b" stroke-width="2"/><circle r="62" fill="url(#steel)" stroke="#203f34" stroke-width="3"/><circle r="48" fill="#264d40" stroke="#a6b59c" stroke-width="3"/><circle r="36" fill="url(#steel)" stroke="#283c31" stroke-width="2"/><circle r="17" fill="#c8a265" stroke="#634723" stroke-width="3"/><circle r="6" fill="#223a30"/><g fill="#ddce9d" stroke="#384c37" stroke-width="1.2">${[0,45,90,135,180,225,270,315].map(a=>`<circle cx="${Math.cos(a*Math.PI/180)*54}" cy="${Math.sin(a*Math.PI/180)*54}" r="3.5"/>`).join('')}</g></g>
             <g fill="#dfddba" font-size="8" font-family="monospace"><text x="17" y="21">MOTOR STUDY / SF</text><text x="17" y="191">SPECIMEN 02 / LOCAL</text><text x="255" y="21">DIAGRAM / 1:1</text></g>
             <g stroke="#e1d4a8" stroke-width="1" fill="none"><path d="M78 166H282M78 161V171M282 161V171M78 44V33M282 44V33M78 37H282"/></g>
           </svg>
         </slot></div>
         <div class="mask" aria-hidden="true"><i class="blade left"></i><i class="blade right"></i><i class="blade top"></i><i class="blade bottom"></i><i class="aperture"></i></div><div class="frame" aria-hidden="true"></div>
         <div class="transport">${EDGES.map(edge=>`<button class="handle ${edge}" data-edge="${edge}" type="button" aria-label="Move ${edge} blade with pointer or arrows"></button>`).join('')}</div>
       </div>
       <div class="console"><div class="reading"><span>VISIBLE FIELD</span><strong class="area-dim">70 × 70</strong><small class="coords">L15 T15 R85 B85</small></div><div class="ranges">${EDGES.map(edge=>`<label for="edge-${edge}">${edge.charAt(0).toUpperCase()+edge.slice(1)} blade<input id="edge-${edge}" data-range="${edge}" type="range" min="0" max="100" step="1"></label>`).join('')}</div></div>
       <div class="tools"><button type="button" class="center">Center aperture</button><output class="state" aria-live="polite">49% area visible</output></div>
     </div>`;
     const s=this.shadowRoot;
     s.querySelectorAll('input[data-range]').forEach(el=>{
       el.addEventListener('input',e=>{e.stopPropagation();this.#edge(el.dataset.range,Number(el.value),true,false)});
       el.addEventListener('change',e=>{e.stopPropagation();this.#emit('change')});
     });
     s.querySelectorAll('.handle').forEach(handle=>{
       const edge=handle.dataset.edge;
       handle.addEventListener('pointerdown',e=>{if(this.#inactive()||e.button!==0||this.#drag)return;handle.focus({preventScroll:true});handle.setPointerCapture(e.pointerId);const box=s.querySelector('.transport').getBoundingClientRect();this.#drag={id:e.pointerId,x:e.clientX,y:e.clientY,box,edge,initial:this.value};s.querySelector('.stage').classList.add('dragging')});
       handle.addEventListener('pointermove',e=>{const d=this.#drag;if(d?.id!==e.pointerId)return;const horiz=edge==='left'||edge==='right';this.#edge(edge,d.initial[edge]+(horiz?(e.clientX-d.x)/d.box.width:(e.clientY-d.y)/d.box.height)*100,true,false)});
       handle.addEventListener('pointerup',e=>{const d=this.#drag;if(d?.id!==e.pointerId)return;this.#drag=null;s.querySelector('.stage').classList.remove('dragging');if(!same(d.initial,this.#state))this.#emit('change')});
       for(const type of ['pointercancel','lostpointercapture'])handle.addEventListener(type,e=>{if(this.#drag?.id===e.pointerId)this.#cancel()});
       handle.addEventListener('keydown',e=>{const n={ArrowLeft:-1,ArrowUp:-1,ArrowRight:1,ArrowDown:1,PageUp:5,PageDown:-5};if(e.key in n){e.preventDefault();this.#edge(edge,this.#state[edge]+n[e.key],true,true)}else if(e.key==='Home'||e.key==='End'){e.preventDefault();this.#edge(edge,e.key==='Home'?0:100,true,true)}});
     });
     s.querySelector('.center').addEventListener('click',()=>this.#set({...DEFAULT},true,true));
   }
   connectedCallback(){this.#draw()}
   disconnectedCallback(){this.#cancel()}
   attributeChangedCallback(name,old,value){if(old===value)return;if(EDGES.includes(name)){this.#cancel();this.#set(normalized(Object.fromEntries(EDGES.map(k=>[k,this.getAttribute(k)]))),false,false)}else{if(this.#inactive())this.#cancel();this.#draw()}}
   get value(){return {...this.#state}}
   set value(v){if(v&&typeof v==='object'){this.#cancel();this.#set(normalized(v,this.#state),false,false)}}
   get disabled(){return this.hasAttribute('disabled')}
   set disabled(v){this.toggleAttribute('disabled',Boolean(v))}
   formDisabledCallback(v){this.#fieldDisabled=v;if(v)this.#cancel();this.#draw()}
   formResetCallback(){this.reset()}
   formStateRestoreCallback(v){try{this.value=JSON.parse(v)}catch{}}
   reset(){this.#cancel();this.#set(normalized(Object.fromEntries(EDGES.map(k=>[k,this.getAttribute(k)]))),false,false)}
   #inactive(){return this.disabled||this.#fieldDisabled}
   #cancel(){if(!this.#drag)return;const d=this.#drag;this.#drag=null;this.shadowRoot.querySelector('.stage').classList.remove('dragging');this.#set(d.initial,false,false)}
   #edge(edge,value,user,commit){const state=this.value,v=number(value,state[edge]);state[edge]=edge==='left'?clamp(v,0,state.right-MIN):edge==='top'?clamp(v,0,state.bottom-MIN):edge==='right'?clamp(v,state.left+MIN,100):clamp(v,state.top+MIN,100);this.#set(state,user,commit)}
   #set(v,user,commit){if(user&&this.#inactive())return;const changed=!same(v,this.#state);this.#state=v;this.#draw();if(user&&changed){this.#emit('input');if(commit)this.#emit('change')}}
   #emit(type){this.dispatchEvent(new CustomEvent(type,{bubbles:true,composed:true,detail:{value:this.value}}))}
   #draw(){const s=this.shadowRoot;if(!s)return;const stage=s.querySelector('.stage'),v=this.#state,off=this.#inactive();
     for(const k of EDGES){stage.style.setProperty('--'+k,v[k]);const r=s.querySelector('[data-range='+k+']');r.min=String(k==='right'?v.left+MIN:k==='bottom'?v.top+MIN:0);r.max=String(k==='left'?v.right-MIN:k==='top'?v.bottom-MIN:100);r.value=String(v[k]);r.disabled=off;r.setAttribute('aria-valuetext',v[k]+' percent');const h=s.querySelector('[data-edge='+k+']');h.disabled=off;h.setAttribute('aria-label','Move '+k+' blade, '+v[k]+' percent. Drag or use arrows.')}
     const w=v.right-v.left,h=v.bottom-v.top;s.querySelector('.area-dim').textContent=w+' × '+h;s.querySelector('.coords').textContent='L'+v.left+' T'+v.top+' R'+v.right+' B'+v.bottom;s.querySelector('.state').textContent=(w*h/100).toFixed(1)+'% area visible';s.querySelector('.center').disabled=off||same(v,DEFAULT);this.#internals.setFormValue(JSON.stringify(this.value));
   }
 }
 customElements.define(TAG,StencilAperture);
})();
