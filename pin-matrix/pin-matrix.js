/* Original Servo Foundry Pin Matrix: tactile local binary mask editor. */
(() => {
 'use strict';
 const TAG='rf-pin-matrix';if(customElements.get(TAG))return;
 const dimension=(v,fallback)=>v==null||v===''||!Number.isFinite(Number(v))?fallback:Math.min(8,Math.max(2,Math.round(Number(v))));
 const initialRows=5,initialCols=6;
 const empty=(rows,cols)=>Array.from({length:rows},()=>Array.from({length:cols},()=>false));
 const normalize=(v,rows,cols)=>Array.from({length:rows},(_,y)=>Array.from({length:cols},(_,x)=>v?.[y]?.[x]===true));
 const equal=(a,b)=>a.length===b.length&&a.every((row,y)=>row.length===b[y]?.length&&row.every((v,x)=>v===b[y][x]));
 const copy=v=>v.map(r=>r.slice());
 class PinMatrix extends HTMLElement{
  static formAssociated=true;
  static observedAttributes=['rows','cols','value','disabled'];
  #internals;#rows=initialRows;#cols=initialCols;#state=empty(initialRows,initialCols);#fieldDisabled=false;#focus=0;#drag=null;
  constructor(){
   super();this.#internals=this.attachInternals();
   this.attachShadow({mode:'open'}).innerHTML=`
   <style>
   :host{display:block;min-width:0;max-width:100%;font:13px/1.45 system-ui;color:#244537;container-type:inline-size}
   *{box-sizing:border-box}
   .housing{padding:11px;border:1px solid #77907a;border-radius:7px;background:linear-gradient(155deg,#dfe2ce,#b4c4ae 84%);box-shadow:0 4px 6px #36554050,inset 0 1px #f9f2d9}
   .plate{display:flex;justify-content:space-between;align-items:center;gap:6px;color:#446e55;font:650 9px/1.4 ui-monospace,monospace;letter-spacing:.09em;margin:0 0 8px}.plate b{font-size:12px}
   .board{display:grid;grid-template-columns:repeat(var(--cols,6),minmax(0,1fr));gap:5px;padding:8px;border:1px solid #466c50;border-radius:5px;background:linear-gradient(135deg,#6b9070,#395e47 83%);box-shadow:inset 0 4px 5px #25412e85;min-width:0;touch-action:none;user-select:none}
   .cell{position:relative;aspect-ratio:1.2;min-width:0;min-height:26px;border:1px solid #274a35;border-radius:4px;padding:0;display:grid;place-items:center;background:radial-gradient(ellipse at 45% 38%,#4e7759,#294d37 70%);box-shadow:inset 0 1px 5px #20382d99,inset 0 -1px #b2c1a33b;cursor:pointer;touch-action:none}
   .pin{width:58%;aspect-ratio:1.08;border:1px solid #3c6243;border-radius:45%;background:radial-gradient(ellipse at 39% 26%,#9fb29b 0 7%,#829e82 8% 31%,#58775b 32% 64%,#a9b79b 66% 72%,#345f42 73%);box-shadow:inset 0 1px 2px #c1d0b870,0 1px 2px #1d3925b0;transform:scale(.77);transition:transform .17s cubic-bezier(.2,.65,.2,1),background .17s,box-shadow .17s;pointer-events:none}
   .cell[aria-selected=true] .pin{transform:translateY(-2px) scale(1.01);border-color:#977442;background:radial-gradient(ellipse at 36% 27%,#f5e1b8 0 8%,#deb77a 9% 32%,#bb9557 33% 62%,#eed3a5 64% 69%,#96703b 70%);box-shadow:inset 0 1px 2px #f8e2b6,0 3px 3px #203a28bb,0 0 4px #dfa97070}
   .cell:focus-visible{outline:3px solid #f4c27d;outline-offset:1px;z-index:2}.cell:disabled{opacity:.52;cursor:default}
   .digits{display:grid;grid-template-columns:1fr auto;gap:8px;align-items:center;background:#274c37;border:1px solid #203e2c;border-radius:4px;padding:9px;margin-top:9px;box-shadow:inset 0 2px 2px #173f29;min-width:0}
   .digits div{display:flex;gap:8px;align-items:center;flex-wrap:wrap;min-width:0}.digits span{font:650 9px/1.35 ui-monospace,monospace;letter-spacing:.08em;color:#d6e1c7}.digits strong{font:500 23px/1 ui-monospace,monospace;color:#f2cc8b;letter-spacing:-.06em}.digits output{font:650 10px/1.4 ui-monospace,monospace;color:#dce6ce;text-align:right}
   .tools{display:flex;gap:6px;flex-wrap:wrap;margin-top:8px;align-items:center;justify-content:space-between}.tools div{display:flex;gap:5px;flex-wrap:wrap}.tools button{min-height:34px;border:1px solid #829c80;border-radius:3px;background:linear-gradient(#e7ead3,#afc2a7);color:#365a3e;font:750 11px system-ui;cursor:pointer;padding:5px 8px;box-shadow:inset 0 1px #f9f5df,0 2px 1px #55795a50}.tools button.invert{background:linear-gradient(#ead3a5,#c29b62);border-color:#a38551;color:#574124}.tools button:disabled{opacity:.47;cursor:default}.tools button:focus-visible{outline:3px solid #a56b38;outline-offset:2px}.caption{margin:7px 0 0;color:#526f54;font-size:10px;line-height:1.4}
   @container(max-width:280px){.housing{padding:7px}.board{gap:3px;padding:5px}.cell{min-height:24px}.tools button{padding:4px 5px;font-size:10px}.digits{padding:6px}.digits strong{font-size:19px}.plate b{font-size:10px}}
   @media(prefers-reduced-motion:reduce){*,*::before,*::after{transition:none!important;animation:none!important}}
   </style>
   <div class="housing"><div class="plate"><b>PIN / 055</b><span>LOCAL BINARY MASK</span></div>
    <div class="board" role="grid" aria-label="Pin mask grid"></div>
    <div class="digits"><div><strong class="count">0 / 30</strong><span>RAISED PINS</span></div><output class="focus-status" aria-live="polite">Row 1 · column 1</output></div>
    <div class="tools"><div><button type="button" class="invert">Invert mask</button><button type="button" class="clear">Clear all</button><button type="button" class="fill">Raise all</button></div><button type="button" class="reset">Reset</button></div>
    <p class="caption">Drag across the pin field to apply one state; arrow keys move focus and Space or Enter toggles the focused pin.</p>
   </div>`;
   const s=this.shadowRoot,board=s.querySelector('.board');
   board.addEventListener('pointerdown',e=>{
    const cell=e.target.closest('[data-cell]');if(!cell||this.#inactive()||e.button!==0||this.#drag)return;e.preventDefault();const index=Number(cell.dataset.cell),y=Math.floor(index/this.#cols),x=index%this.#cols;
    this.#moveFocus(index,true);board.setPointerCapture(e.pointerId);this.#drag={id:e.pointerId,before:this.value,paint:!this.#state[y][x],visited:new Set()};this.#paintIndex(index);
   });
   board.addEventListener('pointermove',e=>{const d=this.#drag;if(d?.id!==e.pointerId)return;const index=this.#atPoint(e.clientX,e.clientY);if(index!==null)this.#paintIndex(index)});
   board.addEventListener('pointerup',e=>{const d=this.#drag;if(d?.id!==e.pointerId)return;this.#drag=null;if(!equal(d.before,this.#state))this.#emit('change')});
   for(const type of ['pointercancel','lostpointercapture'])board.addEventListener(type,e=>{if(this.#drag?.id===e.pointerId)this.#cancel()});
   board.addEventListener('click',e=>{const cell=e.target.closest('[data-cell]');if(!cell||this.#inactive()||e.detail!==0)return;const index=Number(cell.dataset.cell);this.#toggle(index)});
   board.addEventListener('keydown',e=>{const cell=e.target.closest('[data-cell]');if(!cell||this.#inactive())return;const i=Number(cell.dataset.cell),y=Math.floor(i/this.#cols),x=i%this.#cols;let target=i;
    if(e.key==='ArrowLeft')target=y*this.#cols+Math.max(0,x-1);else if(e.key==='ArrowRight')target=y*this.#cols+Math.min(this.#cols-1,x+1);else if(e.key==='ArrowUp')target=Math.max(0,y-1)*this.#cols+x;else if(e.key==='ArrowDown')target=Math.min(this.#rows-1,y+1)*this.#cols+x;else if(e.key==='Home')target=e.ctrlKey?0:y*this.#cols;else if(e.key==='End')target=e.ctrlKey?this.#rows*this.#cols-1:y*this.#cols+this.#cols-1;else return;e.preventDefault();this.#moveFocus(target,true)
   });
   s.querySelector('.invert').addEventListener('click',()=>this.#set(this.#state.map(row=>row.map(v=>!v)),true,true));
   s.querySelector('.clear').addEventListener('click',()=>this.#set(empty(this.#rows,this.#cols),true,true));
   s.querySelector('.fill').addEventListener('click',()=>this.#set(empty(this.#rows,this.#cols).map(row=>row.map(()=>true)),true,true));
   s.querySelector('.reset').addEventListener('click',()=>this.#set(this.#declared(),true,true));
  }
  connectedCallback(){this.#rebuild()}
  disconnectedCallback(){this.#cancel()}
  attributeChangedCallback(name,old,value){if(old===value)return;if(name==='disabled'){if(this.#inactive())this.#cancel();this.#draw();return}this.#cancel();
   if(name==='rows'||name==='cols'){this.#rows=dimension(this.getAttribute('rows'),initialRows);this.#cols=dimension(this.getAttribute('cols'),initialCols);this.#state=normalize(this.#state,this.#rows,this.#cols);this.#focus=Math.min(this.#focus,this.#rows*this.#cols-1);this.#rebuild()}
   if(name==='value'){const rows=dimension(this.getAttribute('rows'),initialRows),cols=dimension(this.getAttribute('cols'),initialCols);if(rows!==this.#rows||cols!==this.#cols){this.#rows=rows;this.#cols=cols;this.#state=normalize(this.#state,rows,cols);this.#focus=Math.min(this.#focus,rows*cols-1);this.#rebuild()}this.#set(this.#declared(),false,false)}
  }
  get value(){return copy(this.#state)}
  set value(v){this.#cancel();this.#set(normalize(v,this.#rows,this.#cols),false,false)}
  get rows(){return this.#rows}set rows(v){this.setAttribute('rows',String(v))}
  get cols(){return this.#cols}set cols(v){this.setAttribute('cols',String(v))}
  get selectedCount(){return this.#state.flat().filter(Boolean).length}
  get disabled(){return this.hasAttribute('disabled')}set disabled(v){this.toggleAttribute('disabled',Boolean(v))}
  formDisabledCallback(v){this.#fieldDisabled=v;if(v)this.#cancel();this.#draw()}
  formResetCallback(){this.reset()}
  formStateRestoreCallback(v){try{this.value=JSON.parse(v)}catch{}}
  reset(){this.#cancel();this.#focus=0;this.#set(this.#declared(),false,false)}
  #declared(){try{return normalize(JSON.parse(this.getAttribute('value')||'[]'),this.#rows,this.#cols)}catch{return empty(this.#rows,this.#cols)}}
  #inactive(){return this.disabled||this.#fieldDisabled}
  #toggle(index){const next=this.value,y=Math.floor(index/this.#cols),x=index%this.#cols;next[y][x]=!next[y][x];this.#set(next,true,true)}
  #atPoint(x,y){const items=this.shadowRoot.querySelectorAll('[data-cell]');for(const item of items){const b=item.getBoundingClientRect();if(x>=b.left&&x<=b.right&&y>=b.top&&y<=b.bottom)return Number(item.dataset.cell)}return null}
  #paintIndex(index){const d=this.#drag;if(!d||d.visited.has(index))return;d.visited.add(index);const next=this.value,y=Math.floor(index/this.#cols),x=index%this.#cols;next[y][x]=d.paint;this.#set(next,true,false)}
  #cancel(){if(!this.#drag)return;const d=this.#drag;this.#drag=null;this.#set(d.before,false,false)}
  #moveFocus(index,focus){this.#focus=index;this.#draw();if(focus)this.shadowRoot.querySelector('[data-cell="'+index+'"]')?.focus({preventScroll:true})}
  #set(v,user,commit){if(user&&this.#inactive())return;const changed=!equal(v,this.#state);this.#state=v;this.#draw();if(user&&changed){this.#emit('input');if(commit)this.#emit('change')}}
  #emit(type){this.dispatchEvent(new CustomEvent(type,{bubbles:true,composed:true,detail:{value:this.value,selectedCount:this.selectedCount,rows:this.#rows,cols:this.#cols}}))}
  #rebuild(){const board=this.shadowRoot.querySelector('.board');board.style.setProperty('--cols',this.#cols);board.setAttribute('aria-rowcount',this.#rows);board.setAttribute('aria-colcount',this.#cols);
   const rows=[];for(let y=0;y<this.#rows;y++){const row=document.createElement('div');row.setAttribute('role','row');row.style.display='contents';for(let x=0;x<this.#cols;x++){const button=document.createElement('button');button.type='button';button.className='cell';button.dataset.cell=String(y*this.#cols+x);button.setAttribute('role','gridcell');button.setAttribute('aria-rowindex',y+1);button.setAttribute('aria-colindex',x+1);button.setAttribute('aria-label','Row '+(y+1)+', column '+(x+1));const pin=document.createElement('i');pin.className='pin';pin.setAttribute('aria-hidden','true');button.append(pin);row.append(button)}rows.push(row)}board.replaceChildren(...rows);this.#draw()
  }
  #draw(){const s=this.shadowRoot;if(!s)return;const off=this.#inactive();for(const cell of s.querySelectorAll('[data-cell]')){const index=Number(cell.dataset.cell),y=Math.floor(index/this.#cols),x=index%this.#cols;cell.setAttribute('aria-selected',String(this.#state[y][x]));cell.tabIndex=!off&&index===this.#focus?0:-1;cell.disabled=off}
   s.querySelector('.count').textContent=this.selectedCount+' / '+this.#rows*this.#cols;s.querySelector('.focus-status').textContent='Row '+(Math.floor(this.#focus/this.#cols)+1)+' · column '+(this.#focus%this.#cols+1);s.querySelector('.invert').disabled=off;s.querySelector('.clear').disabled=off||this.selectedCount===0;s.querySelector('.fill').disabled=off||this.selectedCount===this.#rows*this.#cols;s.querySelector('.reset').disabled=off||equal(this.#state,this.#declared());this.#internals.setFormValue(JSON.stringify(this.value));
  }
 }
 customElements.define(TAG,PinMatrix);
})();
