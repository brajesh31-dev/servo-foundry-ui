'use strict';
const crop=document.querySelector('rf-stencil-aperture'),form=document.querySelector('#crop-form'),out=document.querySelector('#observed');
crop.addEventListener('change',e=>{out.textContent='Committed crop '+JSON.stringify(e.detail.value)+': form '+new FormData(form).get('crop')});
