package com.fortnat.tasca.controller;

import com.fortnat.tasca.model.Saldo;
import com.fortnat.tasca.repository.SaldoRepository;
import com.fortnat.tasca.service.SaldoService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/saldo")
public class SaldoController {

    private final SaldoRepository saldoRepository;
    private  final SaldoService saldoService;

    public SaldoController(SaldoRepository saldoRepository,
                           SaldoService saldoService) {
        this.saldoRepository = saldoRepository;
        this.saldoService = saldoService;
    }

    @GetMapping("/")
    public ResponseEntity<?> getMySaldo(@RequestParam Long userId) {
        Saldo saldo = saldoService.takeMySaldo(userId);

        return ResponseEntity.ok(Map.of(
                "id", saldo.getId(),
                "idUser", saldo.getUserId(),
                "saldoAttuale", saldo.getSaldoAttuale(),
                "saldoInEntrata", saldo.getSaldoInEntrata(),
                "saldoInUscita", saldo.getSaldoInUscita(),
                "mese", saldo.getMese(),
                "anno", saldo.getAnno()
        ));
    }

    @GetMapping("/history")
    public ResponseEntity<?> getMySaldoOnMonthAndYear(@RequestParam Long userId, @RequestParam Integer month, @RequestParam Integer year) {
        Saldo saldo = saldoService.takeMySaldoOnMonthAndYear(userId, month, year);

        return ResponseEntity.ok(Map.of(
                "id", saldo.getId(),
                "idUser", saldo.getUserId(),
                "saldoAttuale", saldo.getSaldoAttuale(),
                "saldoInEntrata", saldo.getSaldoInEntrata(),
                "saldoInUscita", saldo.getSaldoInUscita(),
                "mese", saldo.getMese(),
                "anno", saldo.getAnno()
        ));
    }

    @PostMapping("/update")
    public ResponseEntity<Saldo> updateSaldo(@RequestBody Map<String, Object> payload) {
        Long userId = Long.valueOf(payload.get("userId").toString());
        Double entrate = Double.valueOf(payload.get("saldoInEntrata").toString());
        Double uscite = Double.valueOf(payload.get("saldoInUscita").toString());

        Saldo saldoAggiornato = saldoService.updateAndSave(userId, entrate, uscite);

        return ResponseEntity.ok(saldoAggiornato);
    }

}
