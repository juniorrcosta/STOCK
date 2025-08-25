
const CatalogApi = {
  uoms(page=0,size=50){ return Http.request(CONFIG.API_BASE, `/uoms?page=${page}&size=${size}`); },
  warehouses(page=0,size=50){ return Http.request(CONFIG.API_BASE, `/warehouses?page=${page}&size=${size}`); },
  locations(page=0,size=200){ return Http.request(CONFIG.API_BASE, `/locations?page=${page}&size=${size}`); },
  lots(page=0,size=200){ return Http.request(CONFIG.API_BASE, `/lots?page=${page}&size=${size}`); },
  reasons(page=0,size=50){ return Http.request(CONFIG.API_BASE, `/reasons?page=${page}&size=${size}`); }
};
