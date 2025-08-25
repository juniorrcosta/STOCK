
function showToast(message, type='info', title=''){
  const id='t'+Date.now()+Math.floor(Math.random()*1000);
  const icon = type==='success'?'fa-check-circle': type==='danger'?'fa-triangle-exclamation': type==='warning'?'fa-circle-exclamation':'fa-circle-info';
  const bg = type==='success'?'bg-success text-white': type==='danger'?'bg-danger text-white': type==='warning'?'bg-warning':'bg-info text-white';
  const html=`<div id="${id}" class="toast ${bg} border-0 mb-2" role="alert" aria-live="assertive"><div class="d-flex"><div class="toast-body"><i class="fa ${icon} me-2"></i>${title?'<strong class="me-1">'+title+':</strong>':''}${message}</div><button type="button" class="btn-close ${type==='warning'?'':'btn-close-white'} me-2 m-auto" data-bs-dismiss="toast"></button></div></div>`;
  $('#toastArea').append(html); const el=document.getElementById(id); const t=new bootstrap.Toast(el,{delay:3500}); t.show(); el.addEventListener('hidden.bs.toast',()=>el.remove());
}
