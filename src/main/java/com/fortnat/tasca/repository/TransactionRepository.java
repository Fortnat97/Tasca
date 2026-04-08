package com.fortnat.tasca.repository;

import com.fortnat.tasca.model.Transaction;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface TransactionRepository extends JpaRepository<Transaction, Long> {
    List<Transaction> findTop10ByUserIdOrderByDateDesc(Long userId);
}
