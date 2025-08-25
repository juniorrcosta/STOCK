
const ProductsApi = {
  list(page=0,size=10){ return Http.request(CONFIG.API_BASE, `/products?page=${page}&size=${size}`); },
  get(id){ return Http.request(CONFIG.API_BASE, `/products/${id}`); },
  search(q){ return Http.request(CONFIG.API_BASE, `/products/search?q=${encodeURIComponent(q)}`); },
  create(dto){ return Http.request(CONFIG.API_BASE, '/products', {method:'POST', body:dto, idempotent:true}); },
  update(id,dto){ return Http.request(CONFIG.API_BASE, `/products/${id}`, {method:'PUT', body:dto, idempotent:true}); },
};
