
package com.erp.stock.repo;
import com.erp.stock.domain.Uom;
import org.springframework.data.jpa.repository.JpaRepository; import org.springframework.stereotype.Repository;
@Repository
public interface UomRepo extends JpaRepository<Uom, Long>{ java.util.Optional<Uom> findByCode(String code); }
