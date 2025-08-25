
function renderLayout(){
  const layout = $(`
  <div id="layout" class="d-flex">
    <aside id="sidebar" class="sidebar bg-primary-subtle border-end">
      <div class="sidebar-header d-flex align-items-center justify-content-between p-3">
        <button id="btnToggleSidebar" class="btn btn-primary btn-sm"><i class="fa-solid fa-bars"></i></button>
        <a class="navbar-brand ms-2 fw-bold text-primary-emphasis" href="#/dashboard">
          <i class="fa-solid fa-cubes-stacked me-2"></i><span class="brand-text">ERP Suite</span>
        </a>
      </div>
      <nav class="sidebar-nav px-2">
        <div class="text-uppercase text-secondary-emphasis small px-2 mb-1" data-i18n="menu.dashboard">Dashboard</div>
        <ul class="nav flex-column mb-2">
          <li class="nav-item"><a class="nav-link" href="#/dashboard"><i class="fa fa-chart-line me-2"></i><span class="label">Dashboard</span></a></li>
        </ul>
        <div class="text-uppercase text-secondary-emphasis small px-2 mb-1" data-i18n="menu.registers">Cadastros</div>
        <ul class="nav flex-column mb-2">
          <li class="nav-item"><a class="nav-link" href="#/uoms"><i class="fa fa-ruler me-2"></i><span class="label" data-i18n="menu.uoms">Unidades</span></a></li>
          <li class="nav-item"><a class="nav-link" href="#/products"><i class="fa fa-barcode me-2"></i><span class="label" data-i18n="menu.products">Produtos</span></a></li>
          <li class="nav-item"><a class="nav-link" href="#/warehouses"><i class="fa fa-warehouse me-2"></i><span class="label" data-i18n="menu.warehouses">Depósitos</span></a></li>
          <li class="nav-item"><a class="nav-link" href="#/locations"><i class="fa fa-location-dot me-2"></i><span class="label" data-i18n="menu.locations">Localizações</span></a></li>
          <li class="nav-item"><a class="nav-link" href="#/lots"><i class="fa fa-layer-group me-2"></i><span class="label" data-i18n="menu.lots">Lotes</span></a></li>
          <li class="nav-item"><a class="nav-link" href="#/serials"><i class="fa fa-hashtag me-2"></i><span class="label" data-i18n="menu.serials">Séries</span></a></li>
          <li class="nav-item"><a class="nav-link" href="#/reasons"><i class="fa fa-clipboard-list me-2"></i><span class="label" data-i18n="menu.reasons">Motivos</span></a></li>
        </ul>
        <div class="text-uppercase text-secondary-emphasis small px-2 mb-1" data-i18n="menu.operations">Operações</div>
        <ul class="nav flex-column mb-2">
          <li class="nav-item"><a class="nav-link" href="#/movements"><i class="fa fa-right-left me-2"></i><span class="label" data-i18n="menu.movements">Movimentos</span></a></li>
          <li class="nav-item"><a class="nav-link" href="#/reservations"><i class="fa fa-bookmark me-2"></i><span class="label" data-i18n="menu.reservations">Reservas</span></a></li>
          <li class="nav-item"><a class="nav-link" href="#/inventory"><i class="fa fa-list-check me-2"></i><span class="label" data-i18n="menu.inventory">Inventário</span></a></li>
        </ul>
        <div class="text-uppercase text-secondary-emphasis small px-2 mb-1" data-i18n="menu.reports">Relatórios</div>
        <ul class="nav flex-column mb-2">
          <li class="nav-item"><a class="nav-link" href="#/reports/movements"><i class="fa fa-file-lines me-2"></i><span class="label">Movimentações</span></a></li>
        </ul>
      </nav>
      <div class="sidebar-footer p-3 small text-secondary">
        <div><span class="badge-dot ${localStorage.getItem('api_online')==='true'?'badge-online':'badge-offline'}"></span><span id="apiStatusTxt">...</span></div>
      </div>
    </aside>
    <div class="flex-grow-1">
      <main class="container-fluid p-3" id="view"></main>
    </div>
  </div>`);
  $('#app').html(layout);
  $('#btnToggleSidebar').on('click', ()=>$('#sidebar').toggleClass('collapsed'));
  updateSidebarStatus();
}
function updateSidebarStatus(){
  const online=localStorage.getItem('api_online')==='true';
  const latency=localStorage.getItem('api_latency')||'--';
  $('#apiStatusTxt').html(`${online?'Online':'Offline'} · ${latency}ms`);
}
