
Pages.moveProductPrefix = async function(hash){
  const id = (hash.match(/#\/products-move\/(\d+)/)||[])[1];
  $('#pageTitle').text('Movimentar Produto #'+id);
  const root=$('#view');
  const [p, whs, locs, lots] = await Promise.all([ProductsApi.get(id), CatalogApi.warehouses(), CatalogApi.locations(), CatalogApi.lots()]);
  const form = $(`<div class="card shadow-sm"><div class="card-body">
    <div class="row g-2">
      <div class="col-md-3"><label class="form-label">Produto</label><input class="form-control" value="${p.sku}" disabled></div>
      <div class="col-md-3"><label class="form-label">Depósito</label><select id="wh" class="form-select"></select></div>
      <div class="col-md-3"><label class="form-label">Local</label><select id="loc" class="form-select"></select></div>
      <div class="col-md-3"><label class="form-label">Lote (opcional)</label><select id="lot" class="form-select"><option value="">—</option></select></div>
    </div>
    <div class="row g-2 mt-2">
      <div class="col-md-3"><label class="form-label">Tipo</label><select id="type" class="form-select">
        <option>IN</option><option>OUT</option><option>TRANSFER_OUT</option><option>TRANSFER_IN</option>
        <option>ADJUSTMENT</option><option>PRODUCTION_CONSUMPTION</option><option>PRODUCTION_OUTPUT</option><option>INVENTORY_DIFF</option>
      </select></div>
      <div class="col-md-3"><label class="form-label">UoM</label><input class="form-control" id="uom" value="${p.uomBase}" disabled></div>
      <div class="col-md-3"><label class="form-label">Quantidade</label><input id="qty" type="number" class="form-control"/></div>
      <div class="col-md-3 d-flex align-items-end justify-content-end gap-2">
        <a class="btn btn-secondary" href="#/products">Cancelar</a>
        <button id="btnGo" class="btn btn-primary"><i class="fa fa-check me-1"></i>Confirmar</button>
      </div>
    </div>
  </div></div>`);
  root.append(form);
  whs.content.forEach(w=>$('#wh').append(`<option value="${w.id}">${w.code}</option>`));
  locs.content.forEach(l=>$('#loc').append(`<option value="${l.id}">${l.code}</option>`));
  lots.content.filter(l=>l.productId===p.id).forEach(l=>$('#lot').append(`<option value="${l.id}">${l.code}</option>`));
  $('#btnGo').on('click', async ()=>{
    try{
      const payload = { productId:p.id, warehouseId:Number($('#wh').val()), locationId:Number($('#loc').val()), lotId: $('#lot').val()? Number($('#lot').val()): null, uom: p.uomBase, qty: Number($('#qty').val()||0), type: $('#type').val(), usuarioId:'ui-user' };
      await MovementsApi.post(payload); showToast('Movimentado','success'); location.hash = '#/movements';
    }catch(e){ showToast(e.message,'danger','Erro'); }
  });
};
