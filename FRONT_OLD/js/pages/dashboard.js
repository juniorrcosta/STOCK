
Pages.dashboard = async function(){
  $('#pageTitle').text('Dashboard');
  const root = $('#view');
  const row = $('<div class="row g-3"></div>');
  const sk = h=>$(`<div class="col-md-3"><div class="skeleton" style="height:${h}px"></div></div>`);
  row.append(sk(90),sk(90),sk(90),sk(90)); root.append(row);
  const chartSk = $('<div class="skeleton my-3" style="height:280px"></div>'); root.append(chartSk);
  try{
    const [prods, movs, resv] = await Promise.all([ProductsApi.list(0,1), MovementsApi.list(0,500), ReservationsApi.list(0,500)]);
    const totalProducts = prods.totalElements;
    let phys=0,res=0;
    movs.content.forEach(m=>{ const t=m.type; const q=m.qty||0; if(['OUT','TRANSFER_OUT','PRODUCTION_CONSUMPTION'].includes(t)) phys-=q; else phys+=q; });
    resv.content.forEach(r=>{ if(r.status==='ACTIVE') res += (r.qtyReservada||0); });
    const av = phys-res;
    row.html('');
    const card = (label, val, icon, tone)=>$(`<div class="col-md-3"><div class="card shadow-sm border-0"><div class="card-body d-flex justify-content-between"><div><div class="text-secondary small" data-i18n="${label}">${label}</div><div class="h4 mb-0">${val}</div></div><div class="display-6 text-${tone}"><i class="fa ${icon}"></i></div></div></div></div>`);
    row.append(card('dash.cards.stock', phys, 'fa-boxes-stacked','primary'));
    row.append(card('dash.cards.reserved', res, 'fa-bookmark','warning'));
    row.append(card('dash.cards.available', av, 'fa-check','success'));
    row.append(card('dash.cards.products', totalProducts, 'fa-barcode','info'));

    const labels=[...Array(30)].map((_,i)=>{ const d=new Date(); d.setDate(d.getDate()-(29-i)); return (d.getMonth()+1)+'/'+d.getDate(); });
    const perDay = labels.map(()=>0);
    movs.content.forEach(m=>{ const d=new Date(m.tsLancamento||Date.now()); const key=(d.getMonth()+1)+'/'+d.getDate(); const idx=labels.indexOf(key); if(idx>=0) perDay[idx]++; });
    const canvas=$('<canvas></canvas>'); chartSk.replaceWith($('<div class="card shadow-sm"><div class="card-body"><h6 data-i18n="dash.chart.movements">Movimentos por dia (30d)</h6></div></div>').find('.card-body').append(canvas).end());
    new Chart(canvas, { type:'line', data:{labels, datasets:[{label:'Movs', data: perDay}]}, options:{ plugins:{legend:{display:false}}}});
    setLang(localStorage.getItem('lang')||'pt-BR');
  }catch(e){ showToast(e.message,'danger','Erro'); }
};
