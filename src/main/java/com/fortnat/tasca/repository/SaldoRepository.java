package com.fortnat.tasca.repository;

import com.fortnat.tasca.model.Saldo;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface SaldoRepository extends JpaRepository<Saldo, Long> {

    Optional<Saldo> findByUserIdAndMeseAndAnno(Long userId, Integer mese, Integer anno);
}