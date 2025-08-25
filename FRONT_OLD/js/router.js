
const Pages = window.Pages || (window.Pages={});
const Router = {
  routes: {
    '#/login': Pages.login,
    '#/dashboard': Pages.dashboard,
    '#/products': Pages.productsList,
    '#/products/new': Pages.productFormNew,
    '#/products/': Pages.productFormEditPrefix,
    '#/product': Pages.productDetail,
    '#/products-move/': Pages.moveProductPrefix,
    '#/settings': Pages.settings,
  },
  navigate(){
    const hash = location.hash||'#/dashboard';
    $('#app').html('');
    renderLayout();
    let key = Object.keys(this.routes).find(k => hash===k || (k.endsWith('/') && hash.startsWith(k)));
    const handler = this.routes[key] || Pages.dashboard;
    renderHeader({title: ''});
    handler(hash);
  }
};
window.addEventListener('hashchange', ()=>Router.navigate());
$(document).ready(()=>Router.navigate());
