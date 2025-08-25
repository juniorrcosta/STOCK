
package com.erp.stock.service;
import com.erp.stock.domain.Uom; import com.erp.stock.repo.UomRepo; import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.*; import org.springframework.stereotype.Service;
@Service @RequiredArgsConstructor
public class UomService { private final UomRepo repo; public Page<Uom> list(Pageable pageable){ return repo.findAll(pageable); } }
