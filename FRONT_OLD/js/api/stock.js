
const StockApi = {
  summaryByProducts(ids){ return Http.request(CONFIG.API_BASE, '/stock/summary', {method:'POST', body:{productIds: ids}}); }
};
