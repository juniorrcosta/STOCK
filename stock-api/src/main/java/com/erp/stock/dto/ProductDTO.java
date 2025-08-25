
package com.erp.stock.dto;
import lombok.*;
@Data @NoArgsConstructor @AllArgsConstructor @Builder
public class ProductDTO{ private Long id; private String sku; private String description; private String uomBase; private boolean controlaLote; private boolean controlaSerie; private boolean ativo; }
