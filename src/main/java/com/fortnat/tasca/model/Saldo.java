package com.fortnat.tasca.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@Entity
@Table(name = "saldo")
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class Saldo {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Long userId;
    private Double saldoAttuale;
    private Double saldoInEntrata;
    private Double saldoInUscita;
    private LocalDateTime createdAt;
    private Integer mese;
    private Integer anno;

    @PrePersist
    public void prePersist() {
        createdAt = LocalDateTime.now();
    }
}
