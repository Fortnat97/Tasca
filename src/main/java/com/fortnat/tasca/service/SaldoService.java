package com.fortnat.tasca.service;

import com.fortnat.tasca.model.Saldo;
import com.fortnat.tasca.model.Transaction;
import com.fortnat.tasca.repository.SaldoRepository;
import com.fortnat.tasca.repository.TransactionRepository;
import com.fortnat.tasca.repository.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;

@Service
public class SaldoService {

    private final SaldoRepository saldoRepository;
    private final TransactionRepository transactionRepository;

    public SaldoService(SaldoRepository saldoRepository,
                        TransactionRepository transactionRepository) {
        this.saldoRepository = saldoRepository;
        this.transactionRepository = transactionRepository;
    }

    public Saldo takeMySaldo(Long userId) {
        LocalDate now = LocalDate.now();
        return saldoRepository.findByUserIdAndMeseAndAnno(userId, now.getMonthValue(), now.getYear())
                .orElseGet(() -> {
                    Saldo nuovo = Saldo.builder()
                            .userId(userId)
                            .saldoAttuale(0.0)
                            .saldoInEntrata(0.0)
                            .saldoInUscita(0.0)
                            .mese(now.getMonthValue())
                            .anno(now.getYear())
                            .build();
                    return saldoRepository.save(nuovo);
                });
    }

    public Saldo takeMySaldoOnMonthAndYear(Long userId, Integer month, Integer year) {
        return saldoRepository.findByUserIdAndMeseAndAnno(userId, month, year)
                .orElseThrow();
    }

    @Transactional
    public Saldo updateAndSave(Long userId, Double nuoveEntrate, Double nuoveUscite) {

        LocalDate now = LocalDate.now();
        Saldo saldo = saldoRepository.findByUserIdAndMeseAndAnno(userId, now.getMonthValue(), now.getYear())
                .orElseGet(() -> createNewMonthSaldo(userId, now));

        saldo.setSaldoInEntrata(saldo.getSaldoInEntrata() + nuoveEntrate);
        saldo.setSaldoInUscita(saldo.getSaldoInUscita() + nuoveUscite);

        saldo.setSaldoAttuale(saldo.getSaldoAttuale() + nuoveEntrate - nuoveUscite);

        return saldoRepository.save(saldo);
    }

    private Saldo createNewMonthSaldo(Long userId, LocalDate date) {
        return Saldo.builder()
                .userId(userId)
                .mese(date.getMonthValue())
                .anno(date.getYear())
                .saldoAttuale(0.0)
                .saldoInEntrata(0.0)
                .saldoInUscita(0.0)
                .build();
    }

    @Transactional
    public void addTransaction(Transaction t) {
        // 1. Salva la transazione
        transactionRepository.save(t);

        // 2. Recupera il saldo o crealo se non esiste (così non va in errore)
        int mese = t.getDate().getMonthValue();
        int anno = t.getDate().getYear();

        Saldo s = saldoRepository.findByUserIdAndMeseAndAnno(t.getUserId(), mese, anno)
                .orElseGet(() -> {
                    Saldo nuovo = Saldo.builder()
                            .userId(t.getUserId())
                            .mese(mese)
                            .anno(anno)
                            .saldoAttuale(0.0)
                            .saldoInEntrata(0.0)
                            .saldoInUscita(0.0)
                            .build();
                    return saldoRepository.save(nuovo);
                });

        // 3. Logica di aggiornamento
        // Attenzione: usa Math.abs() per l'importo se vuoi sommare valori puliti
        double amount = Math.abs(t.getAmount());

        if ("INCOME".equalsIgnoreCase(t.getType())) {
            s.setSaldoInEntrata(s.getSaldoInEntrata() + amount);
            s.setSaldoAttuale(s.getSaldoAttuale() + amount);
        } else {
            s.setSaldoInUscita(s.getSaldoInUscita() + amount);
            s.setSaldoAttuale(s.getSaldoAttuale() - amount);
        }

        saldoRepository.save(s);
    }
}
