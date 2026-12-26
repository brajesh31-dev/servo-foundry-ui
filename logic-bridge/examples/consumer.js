'use strict';
const bridge=document.querySelector('rf-logic-bridge'),form=document.querySelector('#local-expression'),out=document.querySelector('#observed');
bridge.addEventListener('change',e=>{out.textContent='Output '+e.detail.output+'; expression '+new FormData(form).get('logic')});
