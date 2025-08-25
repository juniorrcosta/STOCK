
package com.erp.stock.api;
import com.erp.stock.dto.*; import com.erp.stock.service.*;
import lombok.RequiredArgsConstructor; import org.springframework.data.domain.*; import org.springframework.web.bind.annotation.*;
@RestController @RequestMapping("/api/products") @RequiredArgsConstructor
@CrossOrigin(origins="*", allowedHeaders="*", methods={RequestMethod.GET,RequestMethod.POST,RequestMethod.PUT,RequestMethod.DELETE,RequestMethod.OPTIONS})
public class ProductController {
  private final ProductService service;
  @GetMapping public Page<ProductDTO> list(@RequestParam(defaultValue="0") int page, @RequestParam(defaultValue="20") int size){ return service.list(PageRequest.of(page, size)); }
  @GetMapping("/{id}") public ProductDTO get(@PathVariable Long id){ return service.get(id); }
  @GetMapping("/search") public java.util.List<ProductDTO> search(@RequestParam String q){ return service.search(q); }
  @PostMapping public ProductDTO create(@RequestBody ProductDTO dto){ return service.create(dto); }
  @PutMapping("/{id}") public ProductDTO update(@PathVariable Long id, @RequestBody ProductDTO dto){ return service.update(id,dto); }
}
