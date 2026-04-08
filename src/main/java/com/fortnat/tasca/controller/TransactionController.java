package com.fortnat.tasca.controller;

import com.fortnat.tasca.model.Transaction;
import com.fortnat.tasca.repository.TransactionRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/transactions")
@CrossOrigin(origins = "http://localhost:8100", allowCredentials = "true")
public class TransactionController {

    private final TransactionRepository transactionRepository;
    private final com.fortnat.tasca.service.SaldoService saldoService; // <--- Aggiungi il service

    // Aggiorna il costruttore per iniettare entrambi
    public TransactionController(TransactionRepository transactionRepository,
                                 com.fortnat.tasca.service.SaldoService saldoService) {
        this.transactionRepository = transactionRepository;
        this.saldoService = saldoService;
    }

    @PostMapping("/add")
    public ResponseEntity<Transaction> addTransaction(@RequestBody Transaction transaction) {
        // Usa il metodo del service che salva sia la transazione che il saldo!
        saldoService.addTransaction(transaction);
        return ResponseEntity.ok(transaction);
    }

    @GetMapping("/user/{userId}")
    public ResponseEntity<List<Transaction>> getLatest(@PathVariable Long userId) {
        List<Transaction> list = transactionRepository.findTop10ByUserIdOrderByDateDesc(userId);
        return ResponseEntity.ok(list);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteTransaction(@PathVariable Long id) {
        transactionRepository.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}
