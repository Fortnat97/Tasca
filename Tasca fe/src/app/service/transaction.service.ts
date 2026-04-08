import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { BehaviorSubject, Observable, throwError } from "rxjs";
import { tap, catchError } from "rxjs/operators";
import { SaldoService } from "./saldo.servise";

@Injectable({ providedIn: 'root' })
export class TransactionService {
    private apiUrl = 'http://localhost:8080/api/transactions';
    private transactionsSubject = new BehaviorSubject<any[]>([]);
    transactions$ = this.transactionsSubject.asObservable();

    private httpOptions = {
        withCredentials: true // Fondamentale per inviare il JSESSIONID (sessione)
    };

    constructor(private http: HttpClient, private saldoService: SaldoService) { }

    loadLastTransactions(userId: number) {
        this.http.get<any[]>(`${this.apiUrl}/user/${userId}`, this.httpOptions)
            .pipe(
                catchError(err => {
                    console.error("Errore nel caricamento transazioni:", err);
                    return throwError(() => err);
                })
            )
            .subscribe(data => this.transactionsSubject.next(data));
    }

    save(transactionData: any): Observable<any> {
        return this.http.post(`${this.apiUrl}/add`, transactionData, this.httpOptions).pipe(
            tap(() => {
                // Una volta salvato, aggiorniamo i dati in background
                this.loadLastTransactions(transactionData.userId);
                this.saldoService.getMySaldo(transactionData.userId);
            }),
            catchError(err => {
                console.error("Errore nel salvataggio transazione:", err);
                return throwError(() => err);
            })
        );
    }

    // Aggiungi questi metodi al tuo TransactionService
    delete(id: number, userId: number): Observable<any> {
        return this.http.delete(`${this.apiUrl}/${id}`, this.httpOptions).pipe(
            tap(() => {
                // Dopo l'eliminazione, ricarichiamo tutto per aggiornare lista e saldo
                this.loadLastTransactions(userId);
                this.saldoService.getMySaldo(userId);
            })
        );
    }
}