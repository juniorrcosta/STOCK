
Pages.productFormNew = async function(){
  $('#pageTitle').text('Novo Produto');
  const root=$('#view');
  const uoms = await CatalogApi.uoms();
  const form = $(`<div class="card shadow-sm"><div class="card-body">
    <div class="row g-2">
      <div class="col-md-4"><label class="form-label">SKU</label><input id="sku" class="form-control"/></div>
      <div class="col-md-6"><label class="form-label">Descrição</label><input id="description" class="form-control"/></div>
      <div class="col-md-2"><label class="form-label">UoM</label><select id="uom" class="form-select"></select></div>
    </div>
    <div class="row g-3 mt-2">
      <div class="col-md-3 form-check form-switch"><input class="form-check-input" id="lot" type="checkbox"><label class="form-check-label" for="lot">Controla Lote</label></div>
      <div class="col-md-3 form-check form-switch"><input class="form-check-input" id="ser" type="checkbox"><label class="form-check-label" for="ser">Controla Série</label></div>
      <div class="col-md-3 form-check form-switch"><input class="form-check-input" id="act" type="checkbox" checked><label class="form-check-label" for="act">Ativo</label></div>
    </div>
    <div class="mt-3 d-flex justify-content-end gap-2">
      <a class="btn btn-secondary" href="#/products">Cancelar</a>
      <button id="btnSave" class="btn btn-primary"><i class="fa fa-save me-1"></i>Salvar</button>
    </div>
  </div></div>`);
  root.append(form);
  uoms.content.forEach(u=>$('#uom').append(`<option>${u.code}</option>`));
  $('#btnSave').on('click', async ()=>{
    try{
      await ProductsApi.create({sku:$('#sku').val().trim(), description:$('#description').val().trim(), uomBase:$('#uom').val(), controlaLote:$('#lot').is(':checked'), controlaSerie:$('#ser').is(':checked'), ativo:$('#act').is(':checked')});
      showToast('Criado','success'); location.hash = '#/products';
    }catch(e){ showToast(e.message,'danger','Erro'); }
  });
};

Pages.productFormEditPrefix = async function(hash){
  const id = (hash.match(/#\/products\/(\d+)/)||[])[1];
  if(!id) { location.hash = '#/products'; return; }
  $('#pageTitle').text('Editar Produto #'+id);
  const root=$('#view');
  const [p, uoms] = await Promise.all([ProductsApi.get(id), CatalogApi.uoms()]);
  const form = $(`<div class="card shadow-sm"><div class="card-body">
    <div class="row g-2">
      <div class="col-md-4"><label class="form-label">SKU</label><input id="sku" class="form-control" value="${p.sku}"/></div>
      <div class="col-md-6"><label class="form-label">Descrição</label><input id="description" class="form-control" value="${p.description}"/></div>
      <div class="col-md-2"><label class="form-label">UoM</label><select id="uom" class="form-select"></select></div>
    </div>
    <div class="row g-3 mt-2">
      <div class="col-md-3 form-check form-switch"><input class="form-check-input" id="lot" type="checkbox" ${p.controlaLote?'checked':''}><label class="form-check-label" for="lot">Controla Lote</label></div>
      <div class="col-md-3 form-check form-switch"><input class="form-check-input" id="ser" type="checkbox" ${p.controlaSerie?'checked':''}><label class="form-check-label" for="ser">Controla Série</label></div>
      <div class="col-md-3 form-check form-switch"><input class="form-check-input" id="act" type="checkbox" ${p.ativo?'checked':''}><label class="form-check-label" for="act">Ativo</label></div>
    </div>
    <div class="mt-3 d-flex justify-content-end gap-2">
      <a class="btn btn-secondary" href="#/products">Cancelar</a>
      <button id="btnSave" class="btn btn-primary"><i class="fa fa-save me-1"></i>Salvar</button>
    </div>
  </div></div>`);
  root.append(form);
  uoms.content.forEach(u=>$('#uom').append(`<option ${u.code===p.uomBase?'selected':''}>${u.code}</option>`));
  $('#btnSave').on('click', async ()=>{
    try{
      await ProductsApi.update(id,{sku:$('#sku').val().trim(), description:$('#description').val().trim(), uomBase:$('#uom').val(), controlaLote:$('#lot').is(':checked'), controlaSerie:$('#ser').is(':checked'), ativo:$('#act').is(':checked')});
      showToast('Atualizado','success'); location.hash = '#/products';
    }catch(e){ showToast(e.message,'danger','Erro'); }
  });
};
