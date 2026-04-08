import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardTitle,
  IonIcon,
  IonText,
  IonGrid,
  IonRow,
  IonCol,
  IonList,
  IonItem,
  IonLabel,
  IonBadge,
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import {
  arrowUp,
  arrowDown,
  leaf,
  car,
  happy,
  briefcase,
  shirt,
  heartCircle,
  help,
  ellipsisVertical,
  trendingUp,
  trendingDown,
} from 'ionicons/icons';
import { AuthService } from '@app/service/auth.servise';
import { SaldoService } from '@app/service/saldo.servise';
import { TransactionService } from '@app/service/transaction.service';

interface Transaction {
  id: number;
  category: string;
  icon: string;
  name: string;
  date: string;
  amount: number;
  isExpense: boolean;
}

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonCard,
    IonCardContent,
    IonCardHeader,
    IonCardTitle,
    IonIcon,
    IonText,
    IonGrid,
    IonRow,
    IonCol,
    IonList,
    IonItem,
    IonLabel,
    IonBadge,
  ],
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
})
export class HomePage implements OnInit {
  currentDate: string = '';

  // home.page.ts
  ngOnInit() {
    this.authService.user$.subscribe(user => {
      if (user) {
        this.saldoService.getMySaldo(user.id);
        this.transactionService.loadLastTransactions(user.id); // Dati REALI
      }
    });
  }

  arrowUpIcon = arrowUp;
  arrowDownIcon = arrowDown;
  trendingUpIcon = trendingUp;
  trendingDownIcon = trendingDown;

  getIconByCategory(cat: string): string {
    const map: any = {
      'Cibo': 'leaf',
      'Trasporti': 'car',
      'Svago': 'happy',
      'Stipendio': 'briefcase',
      'Shopping': 'shirt'
    };
    return map[cat] || 'help';
  }

  formatAmount(n: any): string {
    const val = typeof n === 'number' ? n : parseFloat(n || '0');
    return val.toFixed(2).replace('.', ',');
  }
  constructor(public authService: AuthService, public saldoService: SaldoService, public transactionService: TransactionService) {
    addIcons({
      arrowUp,
      arrowDown,
      leaf,
      car,
      happy,
      briefcase,
      shirt,
      heartCircle,
      help,
      trendingUp,
      trendingDown,
    });
    this.setCurrentDate();
  }

  setCurrentDate() {
    const today = new Date();
    const options: Intl.DateTimeFormatOptions = {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    };
    this.currentDate = today.toLocaleDateString('it-IT', options);
  }

  getCategoryColor(category: string): string {
    const colors: { [key: string]: string } = {
      'Cibo': '#FF9F43',
      'Trasporti': '#5DADE2',
      'Svago': '#F8B195',
      'Stipendio': '#00C896',
      'Shopping': '#E91E63',
      'Utilità': '#9C27B0',
      'Salute': '#00BCD4',
      'Altro': '#795548',
    };
    return colors[category] || '#6C63FF';
  }

  getUsername(): string {
    return this.authService.getCurrentUser()?.name || 'Utente';
  }

}
