import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonCard,
    IonCardContent,
    IonCardHeader,
    IonCardTitle,
    IonList,
    IonListHeader,
    IonItem,
    IonLabel,
    IonToggle,
    IonButton,
    IonIcon,
    IonChip,
    IonAvatar,
    IonGrid,
    IonRow,
    IonCol,
    IonBadge,
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import {
    add,
    moonOutline,
    notificationsOutline,
    personOutline,
    wallet,
    pricetag,
} from 'ionicons/icons';

@Component({
    selector: 'app-settings',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        IonHeader,
        IonToolbar,
        IonTitle,
        IonContent,
        IonCard,
        IonCardContent,
        IonCardHeader,
        IonCardTitle,
        IonList,
        IonListHeader,
        IonItem,
        IonLabel,
        IonToggle,
        IonButton,
        IonIcon,
        IonChip,
        IonAvatar,
        IonGrid,
        IonRow,
        IonCol,
        IonBadge,
    ],
    template: `
    <ion-header>
      <ion-toolbar color="primary">
        <ion-title>Impostazioni</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content [fullscreen]="true" [scrollY]="true" class="settings-content">
      <!-- Profile Section -->
      <ion-card class="profile-card">
        <ion-card-content>
          <div class="profile-header">
            <ion-avatar class="profile-avatar">
              <img alt="Avatar" src="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 200'><rect fill='%236C63FF' width='200' height='200'/><text x='50%' y='60%' font-size='80' fill='white' text-anchor='middle' dominant-baseline='central'>M</text></svg>" />
            </ion-avatar>
            <div class="profile-info">
              <h3>Marco Rossi</h3>
              <p>marco.rossi&#64;email.com</p>
            </div>
          </div>
        </ion-card-content>
      </ion-card>

      <!-- Accounts Section -->
      <div class="section">
        <h3 class="section-title">Conti</h3>
        
        <ion-card class="account-card">
          <ion-card-content>
            <div
              *ngFor="let account of accounts"
              class="account-item"
            >
              <div class="account-icon" [style.background-color]="getAccountColor(account.type)">
                <ion-icon [icon]="wallet"></ion-icon>
              </div>
              <div class="account-info">
                <p class="account-name">{{ account.name }}</p>
                <ion-chip size="small" class="account-type">
                  {{ account.type }}
                </ion-chip>
              </div>
              <p class="account-balance">€{{ formatAmount(account.balance) }}</p>
            </div>

            <ion-button expand="block" fill="outline" class="add-button">
              <ion-icon slot="start" [icon]="addIcon"></ion-icon>
              Aggiungi Conto
            </ion-button>
          </ion-card-content>
        </ion-card>
      </div>

      <!-- Categories Section -->
      <div class="section">
        <h3 class="section-title">Categorie</h3>

        <ion-card class="categories-card">
          <ion-card-content>
            <div class="categories-grid">
              <div
                *ngFor="let category of categories"
                class="category-chip"
              >
                <span class="category-emoji">{{ getCategoryEmoji(category) }}</span>
                <span class="category-name">{{ category }}</span>
              </div>
              <ion-button
                fill="outline"
                color="primary"
                class="add-category-button"
              >
                <ion-icon [icon]="addIcon"></ion-icon>
              </ion-button>
            </div>
          </ion-card-content>
        </ion-card>
      </div>

      <!-- Budget Section -->
      <div class="section">
        <h3 class="section-title">Budget Mensile</h3>

        <ion-card class="budget-card">
          <ion-card-content>
            <div *ngFor="let budget of budgets" class="budget-item">
              <div class="budget-header">
                <p class="budget-name">{{ budget.category }}</p>
                <p class="budget-amount">€{{ formatAmount(budget.limit) }}</p>
              </div>
              <div class="budget-progress">
                <div
                  class="budget-bar"
                  [style.width]="(budget.spent / budget.limit) * 100 + '%'"
                ></div>
              </div>
              <p class="budget-status">
                {{ budget.spent }} / {{ budget.limit }} ({{ Math.round((budget.spent / budget.limit) * 100) }}%)
              </p>
            </div>
          </ion-card-content>
        </ion-card>
      </div>

      <!-- Preferences Section -->
      <div class="section">
        <h3 class="section-title">Preferenze</h3>

        <ion-card class="preferences-card">
          <ion-card-content>
            <ion-item lines="none" class="preference-item">
              <ion-icon slot="start" [icon]="moonIcon" color="primary"></ion-icon>
              <ion-label>Dark Mode</ion-label>
              <ion-toggle slot="end"></ion-toggle>
            </ion-item>

            <ion-item lines="none" class="preference-item">
              <ion-icon slot="start" [icon]="notificationsIcon" color="primary"></ion-icon>
              <ion-label>Notifiche</ion-label>
              <ion-toggle slot="end" [checked]="true"></ion-toggle>
            </ion-item>
          </ion-card-content>
        </ion-card>
      </div>

      <!-- App Info -->
      <div class="app-info">
        <p>Tasca 👛 v1.0.0</p>
        <p class="info-secondary">© 2026 - Gestione Finanze Personali</p>
      </div>
    </ion-content>
  `,
    styleUrls: ['./settings.page.scss'],
})
export class SettingsPage {
    addIcon = add;
    moonIcon = moonOutline;
    notificationsIcon = notificationsOutline;
    walletIcon = wallet;
    Math = Math;

    accounts = [
        { name: 'Banca Principale', type: 'Conto Corrente', balance: 2340.50 },
        { name: 'Contanti', type: 'Contanti', balance: 450.00 },
        { name: 'Carta Credito', type: 'Carta Credito', balance: 1200.00 },
    ];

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

    budgets = [
        { category: 'Cibo', spent: 245.50, limit: 400 },
        { category: 'Trasporti', spent: 157.00, limit: 300 },
        { category: 'Svago', spent: 135.00, limit: 200 },
        { category: 'Shopping', spent: 154.99, limit: 400 },
    ];

    constructor() {
        addIcons({
            add,
            moonOutline,
            notificationsOutline,
            personOutline,
            wallet,
            pricetag,
        });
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

    getAccountColor(type: string): string {
        const colors: { [key: string]: string } = {
            'Conto Corrente': '#6C63FF',
            'Contanti': '#FFB800',
            'Carta Credito': '#FF6B6B',
        };
        return colors[type] || '#989aa2';
    }

    formatAmount(amount: number): string {
        return amount.toFixed(2).replace('.', ',');
    }
}
