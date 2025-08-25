
function renderHeader({title}){
  const lang = localStorage.getItem('lang') || 'pt-BR';
  const theme = localStorage.getItem('theme') || 'light';
  document.documentElement.setAttribute('data-bs-theme', theme);
  const user = JSON.parse(localStorage.getItem('auth_user')||'null');
  const latency=localStorage.getItem('api_latency')||'--';
  const online=localStorage.getItem('api_online')==='true';
  const hdr = $(`
  <header class="topbar border-bottom bg-body p-2 px-3 d-flex justify-content-between align-items-center">
    <div>
      <span class="text-secondary small text-uppercase" data-i18n="ui.currentPage">Página</span>
      <h5 class="mb-0 fw-bold" id="pageTitle">${title||'Dashboard'}</h5>
    </div>
    <div class="d-flex align-items-center gap-3">
      <div class="small">
        <span class="badge-dot ${online?'badge-online':'badge-offline'}"></span>
        <span data-i18n="${online?'ui.online':'ui.offline'}">${online?'Online':'Offline'}</span>
        <span class="text-secondary ms-2" title="latency"><i class="fa fa-wave-square me-1"></i><span data-i18n="ui.latency">latência</span>: ${latency}ms</span>
      </div>
      <div>
        <input id="darkModeSwitch" class="form-check-input me-1" type="checkbox" ${theme==='dark'?'checked':''}/> <label for="darkModeSwitch" class="small" data-i18n="ui.darkmode">Modo escuro</label>
      </div>
      <select id="langSelect" class="form-select form-select-sm" style="width:auto">
        <option value="pt-BR" ${lang==='pt-BR'?'selected':''}>PT-BR</option>
        <option value="en-US" ${lang==='en-US'?'selected':''}>EN-US</option>
      </select>
      <div class="dropdown">
        <a class="d-flex align-items-center text-decoration-none dropdown-toggle" href="#" data-bs-toggle="dropdown">
          <img class="avatar me-2" src="https://images.unsplash.com/photo-1544723795-3fb6469f5b39?q=80&w=200&auto=format&fit=crop" alt="user"/>
          <span>${user? user.username : 'guest'}</span>
        </a>
        <ul class="dropdown-menu dropdown-menu-end">
          <li><a class="dropdown-item" href="#/config"><i class="fa fa-gear me-2"></i>Configurações</a></li>
          <li><hr class="dropdown-divider"/></li>
          ${user?'<li><a class="dropdown-item" href="#/logout"><i class="fa fa-right-from-bracket me-2"></i><span data-i18n="ui.logout">Sair</span></a></li>':'<li><a class="dropdown-item" href="#/login"><i class="fa fa-right-to-bracket me-2"></i><span data-i18n="ui.login">Entrar</span></a></li>'}
        </ul>
      </div>
    </div>
  </header>`);
  $('#app').prepend(hdr);
  $('#darkModeSwitch').on('change', function(){ const mode=this.checked?'dark':'light'; localStorage.setItem('theme',mode); document.documentElement.setAttribute('data-bs-theme',mode); });
  $('#langSelect').on('change', function(){ localStorage.setItem('lang', this.value); setLang(this.value); });
  setLang(lang);
}
