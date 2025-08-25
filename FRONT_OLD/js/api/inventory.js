
const InventoryApi = {
  list(page=0,size=10){ return Http.request(CONFIG.API_BASE, `/inventory?page=${page}&size=${size}`); },
  start(dto){ return Http.request(CONFIG.API_BASE, '/inventory/start', {method:'POST', body:dto, idempotent:true}); },
  count(dto){ return Http.request(CONFIG.API_BASE, '/inventory/count', {method:'POST', body:dto, idempotent:true}); },
  close(id){ return Http.request(CONFIG.API_BASE, `/inventory/${id}/close`, {method:'POST', idempotent:true}); }
};
