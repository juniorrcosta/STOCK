
const Modal = { show({title, body, onConfirm,labelConfirm='Confirmar'}){
  $('#mainModalTitle').text(title); $('#mainModalBody').html('').append(body);
  $('#mainModalConfirm').text(labelConfirm).off('click').on('click', async ()=>{ try{ await onConfirm?.(); bootstrap.Modal.getOrCreateInstance(document.getElementById('mainModal')).hide(); }catch(e){ showToast(e.message||e,'danger','Erro'); } });
  bootstrap.Modal.getOrCreateInstance(document.getElementById('mainModal')).show();
}};
