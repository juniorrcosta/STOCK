
package com.erp.stock.domain;
import jakarta.persistence.*; import lombok.*;
@Entity @Data @NoArgsConstructor @AllArgsConstructor @Builder
public class Uom{ @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id; @Column(unique=true, nullable=false, length=10) private String code; private String description; }
