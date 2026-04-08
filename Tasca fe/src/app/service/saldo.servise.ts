import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject } from 'rxjs';
import { AuthService } from './auth.servise';

export interface Saldo {
    id: number;
    idUser: number;
    saldoAttuale: number;
    saldoInEntrata: number;
    saldoInUscita: number;
    mese: number;
    anno: number;
}

@Injectable({
    providedIn: 'root'
})
export class SaldoService {
    private apiUrl = 'http://localhost:8080/api'; // Aggiunto /api/saldo qui per comodità
    private saldoSubject = new BehaviorSubject<Saldo | null>(null);
    saldo$ = this.saldoSubject.asObservable();

    constructor(private http: HttpClient) { }

    getMySaldo(userId: number): void {
        // Ora passiamo solo userId come richiesto dal nuovo Controller Java
        const params = { userId: userId.toString() };

        this.http.get<Saldo>(`${this.apiUrl}/saldo/`, {
            params: params,
            withCredentials: true
        }).subscribe({
            next: (saldo) => {
                console.log("Saldo ricevuto:", saldo);
                this.saldoSubject.next(saldo);
            },
            error: (err) => console.error("Errore saldo:", err)
        });
    }

    getMySaldoOnMonthAndYear(userId: number, month: number, year: number): void {
        const params = { userId: userId.toString(), month: month.toString(), year: year.toString() };

        this.http.get<Saldo>(`${this.apiUrl}/saldo/history`, {
            params: params,
            withCredentials: true
        }).subscribe({
            next: (saldo) => {
                console.log("Saldo ricevuto:", saldo);
                this.saldoSubject.next(saldo);
            },
            error: (err) => console.error("Errore saldo:", err)
        });
    }

    updateMySaldo(userId: number, entrate: number, uscite: number): void {
        const body = {
            userId: userId,
            saldoInEntrata: entrate,
            saldoInUscita: uscite
        };

        this.http.post<Saldo>(`${this.apiUrl}/saldo/update`, body, {
            withCredentials: true
        }).subscribe({
            next: (saldo) => {
                console.log("Saldo aggiornato con successo:", saldo);
                this.saldoSubject.next(saldo);
            },
            error: (err) => console.error("Errore durante l'aggiornamento:", err)
        });
    }

}