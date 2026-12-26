'use strict';
const local=document.querySelector('rf-punch-tape[name=local]'),form=document.querySelector('#local-form'),out=document.querySelector('#observed');
local.addEventListener('change',e=>{out.textContent='Committed '+JSON.stringify(e.detail.value)+' at '+e.detail.cursor+'; form: '+new FormData(form).get('local')});
