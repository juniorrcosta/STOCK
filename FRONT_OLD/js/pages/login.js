
Pages.login = function(){
  $('#view').html(`
  <div class="row justify-content-center"><div class="col-md-4">
    <div class="card shadow-sm">
      <div class="card-body p-4">
        <h5 class="mb-3"><i class="fa fa-right-to-bracket me-2"></i>Login</h5>
        <div class="mb-2"><label class="form-label">Usuário</label><input id="user" class="form-control"/></div>
        <div class="mb-2"><label class="form-label">Senha</label><input id="pass" type="password" class="form-control"/></div>
        <button id="btnLogin" class="btn btn-primary w-100"><i class="fa fa-sign-in-alt me-1"></i>Entrar</button>
      </div>
    </div>
  </div></div>`);
  $('#btnLogin').on('click', async ()=>{
    try{ await AuthApi.login($('#user').val().trim(), $('#pass').val()); showToast('Bem-vindo!','success'); location.hash = '#/dashboard'; }catch(e){ showToast(e.message,'danger','Erro'); }
  });
};
