
package com.erp.stock.asm;
import com.erp.stock.domain.*; import com.erp.stock.dto.*; import com.erp.stock.repo.*;
import lombok.RequiredArgsConstructor; import org.springframework.stereotype.Component;
@Component @RequiredArgsConstructor
public class ProductAssembler {
  private final UomRepo uomRepo;
  public ProductDTO toDTO(Product p){
    return ProductDTO.builder().id(p.getId()).sku(p.getSku()).description(p.getDescription())
      .uomBase(p.getUomBase()!=null? p.getUomBase().getCode(): null)
      .controlaLote(p.isControlaLote()).controlaSerie(p.isControlaSerie()).ativo(p.isAtivo()).build();
  }
  public Product fromDTO(ProductDTO d){
    var u = uomRepo.findByCode(d.getUomBase()).orElseThrow();
    return Product.builder().id(d.getId()).sku(d.getSku()).description(d.getDescription())
      .uomBase(u).controlaLote(d.isControlaLote()).controlaSerie(d.isControlaSerie()).ativo(d.isAtivo()).build();
  }
}
