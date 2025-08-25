
Pages.productDetail = async function(hash){
  $('#pageTitle').text('Detalhe do Produto');
  const id = (hash.match(/#\/product\/(\d+)/)||[])[1] || (hash.match(/#\/products\/(\d+)/)||[])[1];
  const root=$('#view');
  const header = $(`<div class="d-flex align-items-center justify-content-between mb-2 position-relative">
    <div class="input-group" style="max-width:400px">
      <span class="input-group-text"><i class="fa fa-search"></i></span>
      <input id="q" class="form-control" placeholder="Pesquisar produto... (tempo real)"/>
    </div>
    <div>
      <a class="btn btn-outline-secondary btn-sm" href="#/products"><i class="fa fa-arrow-left me-1"></i>Voltar</a>
    </div>
  </div>`);
  root.append(header);
  const wrap = $('<div class="row g-3"></div>'); root.append(wrap);
  const cardInfo = $(`<div class="col-md-5"><div class="card shadow-sm"><div class="card-body">
    <h5>Produto</h5><div id="info">...</div>
    <div class="mt-3"><a id="btnMove" class="btn btn-outline-primary btn-sm"><i class="fa fa-right-left me-1"></i>Movimentar</a></div>
  </div></div></div>`);
  const cardStock = $(`<div class="col-md-7"><div class="card shadow-sm"><div class="card-body">
    <div class="d-flex justify-content-between align-items-center">
      <h5>Estoque</h5>
      <div class="form-check form-switch">
        <input class="form-check-input" id="live" type="checkbox" checked>
        <label class="form-check-label" for="live">Tempo real</label>
      </div>
    </div>
    <div id="stock">...</div>
  </div></div></div>`);
  wrap.append(cardInfo, cardStock);

  async function loadProduct(pid){
    const p = await ProductsApi.get(pid);
    $('#info').html(`<div><div><strong>${p.sku}</strong></div><div>${p.description}</div><div>UoM: <span class="uom">${p.uomBase}</span></div></div>`);
    $('#btnMove').attr('href', `#/products-move/${p.id}`);
    await refreshStock(pid, p.uomBase);
  }
  async function refreshStock(pid, uom){
    if ($('#live').is(':checked')){
      const m = await StockApi.summaryByProducts([pid]);
      const k = pid+'|'+uom; const s = m[k]||{physical:0,reserved:0,available:0};
      $('#stock').html(`<div class="d-flex gap-3"><div><span class="badge bg-primary">Físico</span> ${s.physical}</div><div><span class="badge bg-warning">Reservado</span> ${s.reserved}</div><div><span class="badge bg-success">Disponível</span> ${s.available}</div></div>`);
    }else{
      $('#stock').html('<span class="text-secondary">Estoque desligado</span>');
    }
  }
  $('#live').on('change', ()=>{ if(id) refreshStock(id, $('.uom').text()); });
  // autocomplete realtime
  let timer=null;
  $('#q').on('input', function(){
    clearTimeout(timer);
    const v=this.value.trim(); if(!v){ $('.auto').remove(); return; }
    timer=setTimeout(async ()=>{
      const r=await ProductsApi.search(v);
      $('.auto').remove();
      const list=$('<div class="list-group position-absolute auto" style="z-index:1000; width:400px"></div>');
      r.forEach(p=> list.append(`<a class="list-group-item list-group-item-action" href="#/products/${p.id}">${p.sku} · ${p.description}</a>`));
      $(this).closest('.input-group').append(list);
    }, 200);
  });
  if (id) loadProduct(id);
};
