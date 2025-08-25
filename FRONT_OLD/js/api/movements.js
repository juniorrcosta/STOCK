
const MovementsApi = {
  list(page=0,size=20){ return Http.request(CONFIG.API_BASE, `/movements?page=${page}&size=${size}`); },
  post(dto){ return Http.request(CONFIG.API_BASE, '/movements', {method:'POST', body:dto, idempotent:true}); },
  transfer(dto){ return Http.request(CONFIG.API_BASE, '/movements/transfer', {method:'POST', body:dto, idempotent:true}); }
};
