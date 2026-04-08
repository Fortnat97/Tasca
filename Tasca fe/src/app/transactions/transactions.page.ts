import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Subscription } from 'rxjs';
import { addIcons } from 'ionicons';
import { leaf, car, happy, briefcase, shirt, heartCircle, help, create, trash } from 'ionicons/icons';
import {
    IonHeader, IonToolbar, IonTitle, IonContent, IonSearchbar, IonChip,
    IonIcon, IonList, IonItem, IonLabel, IonItemSliding, IonItemOptions,
    IonItemOption, IonText
} from '@ionic/angular/standalone';
import { TransactionService } from '@app/service/transaction.service';

@Component({
    selector: 'app-transactions',
    standalone: true,
    imports: [
        CommonModule, FormsModule, IonHeader, IonToolbar, IonTitle, IonContent,
        IonSearchbar, IonChip, IonIcon, IonList, IonItem, IonLabel,
        IonItemSliding, IonItemOptions, IonItemOption, IonText,
    ],
    templateUrl: './transactions.page.html',
    styleUrls: ['./transactions.page.scss'],
})
export class TransactionsPage implements OnInit, OnDestroy {
    searchText = '';
    selectedCategory = 'Tutti';
    editIcon = create;
    deleteIcon = trash;

    categories = ['Tutti', 'Cibo', 'Trasporti', 'Svago', 'Stipendio', 'Shopping', 'Utilità', 'Salute', 'Altro'];

    groupedTransactionsList: any[] = [];
    private transactionSub: Subscription = new Subscription();

    constructor(public transactionService: TransactionService) {
        addIcons({ leaf, car, happy, briefcase, shirt, heartCircle, help, create, trash });
    }

    ngOnInit() {
        // Carichiamo i dati reali per l'utente 1
        this.transactionService.loadLastTransactions(1);

        this.transactionSub = this.transactionService.transactions$.subscribe(transactions => {
            this.groupTransactions(transactions);
        });
    }

    ngOnDestroy() {
        this.transactionSub.unsubscribe();
    }

    groupTransactions(transactions: any[]) {
        const grouped: { [key: string]: any[] } = {};

        transactions.forEach((t) => {
            // Gestione data dal DB (LocalDate arriva come stringa YYYY-MM-DD o array)
            const dateObj = new Date(t.date);
            const dateKey = dateObj.toLocaleDateString('it-IT');

            if (!grouped[dateKey]) {
                grouped[dateKey] = [];
            }
            grouped[dateKey].push(t);
        });

        this.groupedTransactionsList = Object.keys(grouped)
            .sort((a, b) => {
                const dateA = new Date(a.split('/').reverse().join('-')).getTime();
                const dateB = new Date(b.split('/').reverse().join('-')).getTime();
                return dateB - dateA;
            })
            .map((date) => ({
                date,
                transactions: grouped[date],
            }));
    }

    // Helper per le icone basato sulla categoria del DB
    getCategoryIcon(category: string): string {
        const map: { [key: string]: string } = {
            'Cibo': 'leaf', 'Trasporti': 'car', 'Svago': 'happy',
            'Stipendio': 'briefcase', 'Shopping': 'shirt', 'Utilità': 'help',
            'Salute': 'heartCircle', 'Altro': 'help'
        };
        return map[category] || 'help';
    }

    getCategoryColor(category: string): string {
        const colors: { [key: string]: string } = {
            'Cibo': '#FF9F43', 'Trasporti': '#5DADE2', 'Svago': '#F8B195',
            'Stipendio': '#00C896', 'Shopping': '#E91E63', 'Utilità': '#9C27B0',
            'Salute': '#00BCD4', 'Altro': '#795548',
        };
        return colors[category] || '#6C63FF';
    }

    formatAmount(amount: number): string {
        // Usiamo Math.abs perché il segno lo gestiamo noi nell'HTML
        return Math.abs(amount || 0).toLocaleString('it-IT', { minimumFractionDigits: 2 });
    }

    formatDateHeader(dateStr: string): string {
        const [day, month, year] = dateStr.split('/');
        const date = new Date(`${year}-${month}-${day}`);
        const today = new Date();
        const yesterday = new Date();
        yesterday.setDate(today.getDate() - 1);

        if (date.toDateString() === today.toDateString()) return 'Oggi';
        if (date.toDateString() === yesterday.toDateString()) return 'Ieri';

        return date.toLocaleDateString('it-IT', { weekday: 'short', month: 'short', day: 'numeric' });
    }

    selectCategory(cat: string) { this.selectedCategory = cat; }


    async deleteTransaction(transaction: any) {
        // È sempre meglio chiedere conferma prima di eliminare
        const confirmed = confirm(`Vuoi davvero eliminare "${transaction.description}"?`);

        if (confirmed) {
            this.transactionService.delete(transaction.id, transaction.userId).subscribe({
                next: () => console.log('Eliminata con successo'),
                error: (err) => console.error('Errore durante l\'eliminazione', err)
            });
        }
    }

    editTransaction(transaction: any) {
        // Qui l'ideale sarebbe aprire la Modal "AddTransactionPage" 
        // passando l'oggetto 'transaction' per pre-compilare i campi.
        console.log('Apri editor per:', transaction);
        // Esempio: this.modalController.create({ component: AddTransactionPage, componentProps: { editData: transaction } });
    }
}