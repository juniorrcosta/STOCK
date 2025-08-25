
package com.erp.stock.repo;
import com.erp.stock.domain.Product;
import org.springframework.data.domain.*; import org.springframework.data.jpa.repository.*; import org.springframework.stereotype.Repository;
@Repository
public interface ProductRepo extends JpaRepository<Product, Long>{
  @Query("select p from Product p where lower(p.sku) like lower(concat('%',?1,'%')) or lower(p.description) like lower(concat('%',?1,'%'))")
  java.util.List<Product> search(String q);
  Page<Product> findAll(Pageable pageable);
}
