
Pages.productsList = async function(){
  $('#pageTitle').text('Produtos');
  const root=$('#view');
  const toolbar = $(`<div class="d-flex justify-content-between align-items-center mb-2">
    <div class="btn-group">
      <a class="btn btn-primary btn-sm" href="#/products/new"><i class="fa fa-plus me-1"></i>Novo</a>
    </div>
    <div class="d-flex align-items-center gap-2">
      <div class="form-check form-switch">
        <input class="form-check-input" type="checkbox" id="toggleLiveStock" checked>
        <label class="form-check-label" for="toggleLiveStock">Estoque em tempo real</label>
      </div>
      <button class="btn btn-outline-secondary btn-sm" id="btnReload"><i class="fa fa-rotate"></i></button>
    </div>
  </div>`);
  root.append(toolbar);
  const table = $(`<div class="table-responsive"><table class="table table-striped table-sm" id="tbl"><thead><tr>
    <th>ID</th><th>SKU</th><th>Descrição</th><th>UoM</th><th>Estoque</th><th>Reserv.</th><th>Disp.</th><th class="text-end"></th>
  </tr></thead><tbody></tbody></table></div>`);
  root.append(table);
  try{
    const page = await ProductsApi.list(0,20);
    const tbody = table.find('tbody');
    const ids=[];
    page.content.forEach(p=>{
      ids.push(p.id);
      tbody.append(`<tr data-id="${p.id}">
        <td>${p.id}</td><td>${p.sku}</td>
        <td><a href="#/products/${p.id}">${p.description}</a></td>
        <td>${p.uomBase}</td><td class="stk">...</td><td class="res">...</td><td class="av">...</td>
        <td class="text-end">
          <a class="btn btn-outline-secondary btn-sm" href="#/products-move/${p.id}"><i class="fa fa-right-left"></i></a>
          <a class="btn btn-outline-primary btn-sm" href="#/products/${p.id}"><i class="fa fa-pen"></i></a>
        </td></tr>`);
    });
    new DataTable('#tbl', {responsive:true, paging:true, searching:true, info:true, order:[]});

    async function fillStockLive(){
      try{
        const map = await StockApi.summaryByProducts(ids);
        $('#tbl tbody tr').each(function(){
          const id = $(this).data('id');
          const k = id+'|'+$(this).find('td').eq(3).text();
          const s = map[k] || {physical:0,reserved:0,available:0};
          $(this).find('.stk').text(s.physical);
          $(this).find('.res').text(s.reserved);
          $(this).find('.av').text(s.available);
        });
      }catch(e){ showToast('Falha ao consultar estoque','danger'); }
    }
    $('#toggleLiveStock').on('change', function(){
      if (this.checked) fillStockLive();
      else $('#tbl tbody tr').find('.stk,.res,.av').text('—');
    });
    fillStockLive();
  }catch(e){ showToast(e.message,'danger','Erro'); }
  $('#btnReload').on('click', ()=>location.hash='#/products');
};
