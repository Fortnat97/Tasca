import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonButton,
  IonIcon,
  IonSegment,
  IonSegmentButton,
  IonLabel,
  IonCard,
  IonCardContent,
  IonInput,
  IonSelect,
  IonSelectOption,
  IonItem,
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { close, arrowUp, arrowDown } from 'ionicons/icons';
import { Router } from '@angular/router';

// Service
import { AuthService } from '@app/service/auth.servise';
import { SaldoService } from '@app/service/saldo.servise';
import { TransactionService } from '@app/service/transaction.service';

@Component({
  selector: 'app-add-transaction',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonButton,
    IonIcon,
    IonSegment,
    IonSegmentButton,
    IonLabel,
    IonCard,
    IonCardContent,
    IonInput,
    IonSelect,
    IonSelectOption,
    IonItem,
  ],
  templateUrl: './add-transaction.page.html',
  styleUrls: ['./add-transaction.page.scss'],
})
export class AddTransactionPage {
  // Definizione Icone
  closeIcon = close;
  arrowUpIcon = arrowUp;
  arrowDownIcon = arrowDown;

  // Modelli per il form (Quelli che mancavano nell'errore)
  transactionType: 'expense' | 'income' = 'expense';
  amount: string = '';
  description: string = '';
  selectedCategory: string = '';
  selectedAccount: string = 'Banca Principale';
  selectedDate: string = new Date().toISOString().split('T')[0];

  categories = [
    'Cibo',
    'Trasporti',
    'Svago',
    'Stipendio',
    'Shopping',
    'Utilità',
    'Salute',
    'Altro',
  ];

  accounts = ['Banca Principale', 'Contanti', 'Carta Credito'];

  constructor(
    private router: Router,
    private authService: AuthService,
    private saldoService: SaldoService,
    private transactionService: TransactionService
  ) {
    addIcons({
      close,
      arrowUp,
      arrowDown,
    });
  }

  // Metodo per gestire il cambio di segmento
  onTypeChange() {
    if (this.transactionType === 'income') {
      this.selectedCategory = 'Stipendio';
    } else {
      this.selectedCategory = '';
    }
  }

  getCategoryEmoji(category: string): string {
    const emojis: { [key: string]: string } = {
      'Cibo': '🍔',
      'Trasporti': '🚗',
      'Svago': '🎮',
      'Stipendio': '💼',
      'Shopping': '👕',
      'Utilità': '💡',
      'Salute': '🏥',
      'Altro': '📌',
    };
    return emojis[category] || '📌';
  }

  saveTransaction() {
    const userId = this.authService.getId();
    const importoNum = parseFloat(this.amount);

    if (!importoNum || !userId || !this.selectedCategory) {
      console.error('Dati mancanti o utente non loggato');
      return;
    }

    // Costruiamo l'oggetto per il backend
    const transactionData = {
      userId: userId,
      amount: this.transactionType === 'expense' ? -Math.abs(importoNum) : Math.abs(importoNum),
      description: this.description || this.selectedCategory,
      category: this.selectedCategory,
      date: this.selectedDate,
      type: this.transactionType.toUpperCase() // "EXPENSE" o "INCOME"
    };

    // Chiamata al servizio
    this.transactionService.save(transactionData).subscribe({
      next: (res) => {
        console.log('Salvataggio completato!', res);
        this.closeModal();
      },
      error: (err) => {
        console.error('Errore durante il salvataggio:', err);
      }
    });
  }

  closeModal() {
    this.router.navigate(['/home']);
  }
}