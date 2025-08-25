package com.erp.stock.domain;

public class SummaryRequest {
	private java.util.List<Long> productIds;

	public SummaryRequest() {
	} // ctor vazio para Jackson

	public java.util.List<Long> getProductIds() {
		return productIds;
	}

	public void setProductIds(java.util.List<Long> productIds) {
		this.productIds = productIds;
	}
}
