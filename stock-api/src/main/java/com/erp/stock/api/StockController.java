
package com.erp.stock.api;

import org.springframework.web.bind.annotation.*;

import com.erp.stock.domain.SummaryRequest;

import java.util.*;

@RestController
@RequestMapping("/api/stock")
@CrossOrigin(origins = "*", allowedHeaders = "*")
public class StockController {

	@PostMapping("/summary")
	public Map<String, Map<String, Number>> summary(@RequestBody SummaryRequest req) {
		Map<String, Map<String, Number>> out = new HashMap<>();
		if (req.getProductIds() != null)
			for (Long id : req.getProductIds()) {
				out.put(id + "|UN", Map.of("physical", 0, "reserved", 0, "available", 0));
			}
		return out;
	}
}
