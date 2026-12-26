'use strict';
const mask=document.querySelector('rf-pin-matrix'),form=document.querySelector('#mask-form'),out=document.querySelector('#observed');
mask.addEventListener('change',e=>{out.textContent='Raised '+e.detail.selectedCount+'; form '+new FormData(form).get('mask')});
