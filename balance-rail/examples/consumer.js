'use strict';
const scale=document.querySelector('rf-balance-rail'),form=document.querySelector('#comparison'),out=document.querySelector('#observed');
scale.addEventListener('change',e=>{out.textContent='Virtual moments '+JSON.stringify(e.detail.moments)+'; form '+new FormData(form).get('balance')});
