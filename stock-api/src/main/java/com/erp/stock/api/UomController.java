
package com.erp.stock.api;
import com.erp.stock.domain.Uom; import com.erp.stock.service.UomService; import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.*; import org.springframework.web.bind.annotation.*;
@RestController @RequestMapping("/api/uoms") @RequiredArgsConstructor
@CrossOrigin(origins="*", allowedHeaders="*", methods={RequestMethod.GET})
public class UomController {
  private final UomService service;
  @GetMapping public Page<Uom> list(@RequestParam(defaultValue="0") int page, @RequestParam(defaultValue="200") int size){ return service.list(PageRequest.of(page, size)); }
}
