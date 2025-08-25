
const ReservationsApi = {
  list(page=0,size=20){ return Http.request(CONFIG.API_BASE, `/reservations?page=${page}&size=${size}`); },
  create(dto){ return Http.request(CONFIG.API_BASE, '/reservations', {method:'POST', body:dto, idempotent:true}); },
  consume(dto){ return Http.request(CONFIG.API_BASE, '/reservations/consume', {method:'POST', body:dto, idempotent:true}); },
  cancel(id){ return Http.request(CONFIG.API_BASE, `/reservations/${id}/cancel`, {method:'POST', idempotent:true}); }
};
