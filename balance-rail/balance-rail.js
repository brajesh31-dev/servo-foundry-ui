/* Original Servo Foundry Balance Rail; local virtual moments, not equipment control. */
(() => {
 'use strict';
 const TAG='rf-balance-rail';if(customElements.get(TAG))return;
 const clamp=(n,lo,hi)=>Math.min(hi,Math.max(lo,n));
 const asInt=(v,fallback,lo,hi)=>v==null||v===''||!Number.isFinite(Number(v))?fallback:clamp(Math.round(Number(v)),lo,hi);
 const defaults={left:45,right:60,leftMass:4,rightMass:3};
 const normalize=(v,base=defaults)=>({left:asInt(v?.left,base.left,10,100),right:asInt(v?.right,base.right,10,100),leftMass:asInt(v?.leftMass,base.leftMass,1,8),rightMass:asInt(v?.rightMass,base.rightMass,1,8)});
 const same=(a,b)=>Object.keys(defaults).every(k=>a[k]===b[k]);
 class BalanceRail extends HTMLElement{
  static formAssociated=true;
  static observedAttributes=['left','right','left-mass','right-mass','disabled'];
  #internals;#state={...defaults};#fieldsetDisabled=false;#drag=null;
  constructor(){
   super();this.#internals=this.attachInternals();
   this.attachShadow({mode:'open'}).innerHTML=`
   <style>
   :host{display:block;width:100%;max-width:100%;min-width:0;container-type:inline-size;font:13px/1.45 system-ui;color:#254438}
   *{box-sizing:border-box}
   .housing{padding:11px;background:linear-gradient(145deg,#dce2cf,#afc1ae 82%);border:1px solid #8fa693;border-radius:7px;box-shadow:0 4px 5px #294a3440,inset 0 1px #f6f2de}
   .plate{display:flex;justify-content:space-between;gap:8px;align-items:center;color:#3a6553;font:650 9px/1.4 ui-monospace,monospace;letter-spacing:.1em;margin:0 0 8px}.plate b{font-size:12px}
   .stage{position:relative;isolation:isolate;overflow:hidden;aspect-ratio:1.64;background:radial-gradient(ellipse at 50% 43%,#e4e8d4,#bec6b0);border:1px solid #9caf9a;border-radius:4px;box-shadow:inset 0 2px 3px #809d7f30}
   .stage::before{content:'';position:absolute;left:8%;right:8%;bottom:14%;height:10%;border-radius:50%;background:radial-gradient(ellipse,#334b3450,transparent 70%);filter:blur(3px)}
   .stage::after{content:'';position:absolute;left:50%;top:10%;bottom:17%;border-left:1px dashed #87a58e;pointer-events:none;z-index:-1}
   .base{position:absolute;width:44%;height:12%;left:28%;bottom:13%;background:linear-gradient(#b1b8a4,#6b8874 43%,#365e47);border:1px solid #58785f;border-radius:12px 12px 4px 4px;box-shadow:0 4px 4px #254a3460,inset 0 1px #f0ecd2}
   .stand{position:absolute;width:15%;height:44%;left:42.5%;bottom:23%;border:1px solid #8d9e83;background:linear-gradient(90deg,#6e8b73,#dce2c7 35%,#f2ead7 47%,#a1b39b 63%,#72947a);clip-path:polygon(35% 0,65% 0,100% 100%,0 100%);filter:drop-shadow(0 3px 3px #233f2d55)}
   .rail-area{position:absolute;width:86%;height:15%;left:7%;top:42%;transform:rotate(var(--tilt,0deg));transform-origin:50% 50%;transition:transform .24s cubic-bezier(.2,.75,.2,1);z-index:2}
   .beam{position:absolute;inset:32% 0 26%;border:1px solid #3b5b46;border-radius:5px;background:linear-gradient(#e0e5cb,#aec1a9 25%,#4c745b 50%,#9bb69c 73%,#52715b);box-shadow:inset 0 1px #f2f1de,0 3px 4px #2e4b3965}
   .ticks{position:absolute;inset:36% 5% 34%;border-radius:2px;background:repeating-linear-gradient(90deg,#344f3b 0 1px,transparent 1px 10%)}
   .axle{position:absolute;width:15%;aspect-ratio:1;left:42.5%;top:49.5%;transform:translateY(-50%);background:radial-gradient(circle,#6d8a70 0 12%,#d3b77a 13% 26%,#b6bf9b 27% 35%,#657f63 36% 62%,#bcc8ac 63% 69%,#477258 70%);border-radius:50%;box-shadow:0 2px 4px #203f2d90;z-index:4;pointer-events:none}
   .weight{position:absolute;top:50%;transform:translate(-50%,-82%);z-index:3;border:1px solid #564521;border-radius:6px 6px 4px 4px;background:linear-gradient(90deg,#7c5b2d,#d4b171 24%,#e9d19c 41%,#9d7e4b 77%,#5e4727);box-shadow:inset 0 1px #f4e6bd,0 3px 3px #273d2c75;min-width:32px;min-height:36px;width:calc(9% + var(--mass,4)*1.1%);height:calc(67% + var(--mass,4)*5%);display:grid;place-items:center;color:#46331b;font:800 12px ui-monospace,monospace;cursor:ew-resize;touch-action:none;transition:left .24s cubic-bezier(.2,.75,.2,1),height .18s,width .18s}
   .weight::after{content:'';position:absolute;inset:3px;border:1px solid #f4e0b570;border-radius:4px;pointer-events:none}
   .weight[data-side=left]{left:calc((50 - var(--left,45)*.43)*1%)}.weight[data-side=right]{left:calc((50 + var(--right,60)*.43)*1%)}
   .stage.dragging .rail-area,.stage.dragging .weight{transition:none}
   .mark{position:absolute;top:11%;font:700 9px ui-monospace,monospace;color:#4d795f;letter-spacing:.12em}.mark.left{left:7%}.mark.right{right:7%}
   .indicator{position:absolute;bottom:6%;left:50%;transform:translateX(-50%);font:600 9px ui-monospace,monospace;color:#42694f}
   .console{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin-top:10px}
   .bank{min-width:0;padding:6px 7px;background:#e8ecdd;border:1px solid #a9bca9;border-radius:3px;display:grid;gap:4px}
   .bank label{font-size:10px;font-weight:650;color:#365947}.bank input{width:100%;min-width:0;accent-color:#36775c;height:24px;margin:0}.bank select{width:100%;min-width:0;font:650 11px system-ui;color:#32533e;background:#f4f4e5;border:1px solid #a2b69e;padding:5px 3px}
   .moments{display:grid;grid-template-columns:1fr 1fr auto;gap:8px;align-items:center;margin-top:9px;background:linear-gradient(#173f31,#285441);border:1px solid #1a3a2b;border-radius:4px;padding:8px;color:#d6e6cf;min-width:0;box-shadow:inset 0 2px 3px #183126}
   .moments div{display:grid;gap:3px;min-width:0}.moments span{font:650 9px/1.3 ui-monospace,monospace;color:#d8e1c9}.moments strong{font:600 clamp(15px,5.3cqi,25px)/1.05 ui-monospace,monospace;color:#e9c47f;letter-spacing:-.08em}.moments output{font:650 10px/1.4 ui-monospace,monospace;color:#d8e4d0;text-align:right;max-width:13ch}
   .reset{margin-top:8px;background:linear-gradient(#efe3c9,#cdb47d);border:1px solid #9d875c;border-radius:3px;min-height:32px;padding:5px 10px;color:#483c24;font:700 11px system-ui;cursor:pointer}
   button:disabled,select:disabled,input:disabled{opacity:.48;cursor:default}button:focus-visible,input:focus-visible,select:focus-visible{outline:3px solid #a16d37;outline-offset:2px}
   @container(max-width:270px){.housing{padding:7px}.stage{aspect-ratio:1.48}.console{gap:4px}.bank{padding:5px}.moments{gap:5px;padding:6px}.moments output{font-size:9px}.weight{min-width:23px;min-height:30px;font-size:10px}}
   @media(prefers-reduced-motion:reduce){*,*::before,*::after{transition:none!important;animation:none!important}}
   </style>
   <div class="housing"><div class="plate"><b>BALANCE / 053</b><span>VIRTUAL MOMENT COMPARATOR</span></div>
    <div class="stage">
      <span class="mark left">L / 01</span><span class="mark right">R / 02</span><span class="indicator" aria-hidden="true">FULCRUM</span><div class="base"></div><div class="stand"></div>
      <div class="rail-area"><div class="beam"></div><div class="ticks"></div><button type="button" class="weight" data-side="left" aria-label="Move left virtual mass">4</button><button type="button" class="weight" data-side="right" aria-label="Move right virtual mass">3</button><div class="axle"></div></div>
    </div>
    <div class="console">${['left','right'].map(side=>`<div class="bank"><label for="${side}-distance">${side==='left'?'Left':'Right'} distance</label><input id="${side}-distance" data-distance="${side}" type="range" min="10" max="100" step="1"><label for="${side}-mass">${side==='left'?'Left':'Right'} virtual mass</label><select id="${side}-mass" data-mass="${side}">${Array.from({length:8},(_,i)=>`<option value="${i+1}">${i+1}</option>`).join('')}</select></div>`).join('')}</div>
    <div class="moments"><div><span>LEFT MOMENT</span><strong class="lvalue">180</strong></div><div><span>RIGHT MOMENT</span><strong class="rvalue">180</strong></div><output class="status" aria-live="polite">Balanced</output></div>
    <button type="button" class="reset">Restore sample</button>
   </div>`;
   const s=this.shadowRoot;
   s.querySelectorAll('[data-distance]').forEach(r=>{r.addEventListener('input',e=>{e.stopPropagation();this.#set({...this.#state,[r.dataset.distance]:Number(r.value)},true,false)});r.addEventListener('change',e=>{e.stopPropagation();this.#emit('change')})});
   s.querySelectorAll('[data-mass]').forEach(r=>r.addEventListener('change',e=>{e.stopPropagation();this.#set({...this.#state,[r.dataset.mass+'Mass']:Number(r.value)},true,true)}));
   s.querySelectorAll('.weight').forEach(button=>{
    const side=button.dataset.side;
    button.addEventListener('pointerdown',e=>{if(this.#inactive()||e.button!==0||this.#drag)return;button.focus({preventScroll:true});button.setPointerCapture(e.pointerId);const rail=s.querySelector('.rail-area');this.#drag={id:e.pointerId,x:e.clientX,side,start:this.value,width:rail.offsetWidth};s.querySelector('.stage').classList.add('dragging')});
    button.addEventListener('pointermove',e=>{const d=this.#drag;if(d?.id!==e.pointerId)return;const sign=side==='left'?-1:1;this.#set({...this.#state,[side]:d.start[side]+(e.clientX-d.x)*sign*100/(d.width*.43)},true,false)});
    button.addEventListener('pointerup',e=>{const d=this.#drag;if(d?.id!==e.pointerId)return;this.#drag=null;s.querySelector('.stage').classList.remove('dragging');if(!same(d.start,this.#state))this.#emit('change')});
    for(const t of ['pointercancel','lostpointercapture'])button.addEventListener(t,e=>{if(this.#drag?.id===e.pointerId)this.#cancel()});
    button.addEventListener('keydown',e=>{const m={ArrowLeft:-1,ArrowRight:1,ArrowUp:1,ArrowDown:-1,PageUp:10,PageDown:-10};if(e.key in m){e.preventDefault();let delta=m[e.key];if(side==='left'&&['ArrowLeft','ArrowRight'].includes(e.key))delta=-delta;this.#set({...this.#state,[side]:this.#state[side]+delta},true,true)}else if(e.key==='Home'||e.key==='End'){e.preventDefault();this.#set({...this.#state,[side]:e.key==='Home'?10:100},true,true)}});
   });
   s.querySelector('.reset').addEventListener('click',()=>this.#set({...defaults},true,true));
  }
  connectedCallback(){this.#draw()}
  disconnectedCallback(){this.#cancel()}
  attributeChangedCallback(name,old,value){if(old===value)return;if(name==='disabled'){if(this.#inactive())this.#cancel();this.#draw();return}this.#cancel();this.#set(this.#declared(),false,false)}
  get value(){return {...this.#state}}
  set value(v){if(v&&typeof v==='object'){this.#cancel();this.#set(normalize(v,this.#state),false,false)}}
  get disabled(){return this.hasAttribute('disabled')}
  set disabled(v){this.toggleAttribute('disabled',Boolean(v))}
  get moments(){return {left:this.#state.left*this.#state.leftMass,right:this.#state.right*this.#state.rightMass}}
  get balanced(){const m=this.moments;return m.left===m.right}
  formDisabledCallback(v){this.#fieldsetDisabled=v;if(v)this.#cancel();this.#draw()}
  formResetCallback(){this.reset()}
  formStateRestoreCallback(v){try{this.value=JSON.parse(v)}catch{}}
  reset(){this.#cancel();this.#set(this.#declared(),false,false)}
  #declared(){return normalize({left:this.getAttribute('left'),right:this.getAttribute('right'),leftMass:this.getAttribute('left-mass'),rightMass:this.getAttribute('right-mass')})}
  #inactive(){return this.disabled||this.#fieldsetDisabled}
  #cancel(){if(!this.#drag)return;const d=this.#drag;this.#drag=null;this.shadowRoot.querySelector('.stage').classList.remove('dragging');this.#state=d.start;this.#draw()}
  #set(v,user,commit){if(user&&this.#inactive())return;const next=normalize(v,this.#state),changed=!same(next,this.#state);this.#state=next;this.#draw();if(user&&changed){this.#emit('input');if(commit)this.#emit('change')}}
  #emit(type){this.dispatchEvent(new CustomEvent(type,{bubbles:true,composed:true,detail:{value:this.value,moments:this.moments,balanced:this.balanced}}))}
  #draw(){const s=this.shadowRoot;if(!s)return;const v=this.#state,m=this.moments,diff=m.right-m.left,angle=clamp(diff/Math.max(1,m.left+m.right)*21,-14,14),off=this.#inactive(),stage=s.querySelector('.stage');
    for(const side of ['left','right']){stage.style.setProperty('--'+side,v[side]);const weight=s.querySelector('[data-side='+side+']');weight.style.setProperty('--mass',v[side+'Mass']);weight.textContent=v[side+'Mass'];weight.disabled=off;weight.setAttribute('aria-label','Move '+side+' virtual mass at distance '+v[side]);const range=s.querySelector('[data-distance='+side+']');range.value=v[side];range.disabled=off;const mass=s.querySelector('[data-mass='+side+']');mass.value=v[side+'Mass'];mass.disabled=off}
    stage.style.setProperty('--tilt',angle.toFixed(3)+'deg');s.querySelector('.lvalue').textContent=m.left;s.querySelector('.rvalue').textContent=m.right;s.querySelector('.status').textContent=diff===0?'Balanced':(diff>0?'Right heavy +':'Left heavy +')+Math.abs(diff);s.querySelector('.reset').disabled=off||same(v,defaults);this.#internals.setFormValue(JSON.stringify(this.value));
  }
 }
 customElements.define(TAG,BalanceRail);
})();
