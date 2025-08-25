
package com.erp.stock.domain;
import jakarta.persistence.*; import lombok.*;
@Entity @Data @NoArgsConstructor @AllArgsConstructor @Builder
public class Product{
  @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
  @Column(unique=true, nullable=false) private String sku;
  @Column(nullable=false) private String description;
  @ManyToOne(optional=false) private Uom uomBase;
  private boolean controlaLote; private boolean controlaSerie; private boolean ativo=true;
}
