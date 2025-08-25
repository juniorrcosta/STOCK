
package com.erp.stock.service;

import com.erp.stock.repo.*;
import com.erp.stock.dto.*;
import com.erp.stock.asm.*;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.*;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
@Transactional
public class ProductService {
	private final ProductRepo repo;
	private final ProductAssembler asm;

	public Page<ProductDTO> list(Pageable pageable) {
		return repo.findAll(pageable).map(asm::toDTO);
	}

	public ProductDTO get(Long id) {
		return asm.toDTO(repo.findById(id).orElseThrow());
	}

	public java.util.List<ProductDTO> search(String q) {
		return repo.search(q).stream().map(asm::toDTO).collect(java.util.stream.Collectors.toList());
	}

	public ProductDTO create(ProductDTO dto) {
		var e = repo.save(asm.fromDTO(dto));
		return asm.toDTO(e);
	}

	public ProductDTO update(Long id, ProductDTO dto) {
		var curr = repo.findById(id).orElseThrow();
		dto.setId(curr.getId());
		var e = repo.save(asm.fromDTO(dto));
		return asm.toDTO(e);
	}
}
