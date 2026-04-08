import { Component } from '@angular/core';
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
    IonButton,
    IonIcon,
    IonList,
    IonItem,
    IonLabel,
    IonBadge,
    IonGrid,
    IonRow,
    IonCol,
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { chevronForward, chevronBack } from 'ionicons/icons';

interface CategoryData {
    category: string;
    amount: number;
    percentage: number;
    color: string;
}

interface MonthlyData {
    month: string;
    income: number;
    expense: number;
}

@Component({
    selector: 'app-charts',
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
        IonButton,
        IonIcon,
        IonList,
        IonItem,
        IonLabel,
        IonBadge,
        IonGrid,
        IonRow,
        IonCol,
    ],
    template: `
    <ion-header>
      <ion-toolbar color="primary">
        <ion-title>Grafici e Statistiche</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content [fullscreen]="true" [scrollY]="true" class="charts-content">
      <!-- Month Selector -->
      <div class="month-selector">
        <ion-button fill="clear" color="primary" (click)="previousMonth()">
          <ion-icon slot="icon-only" [icon]="chevronBackIcon"></ion-icon>
        </ion-button>
        <h2>{{ currentMonth }}</h2>
        <ion-button fill="clear" color="primary" (click)="nextMonth()">
          <ion-icon slot="icon-only" [icon]="chevronForwardIcon"></ion-icon>
        </ion-button>
      </div>

      <!-- Category Breakdown Card -->
      <ion-card class="category-chart-card">
        <ion-card-header>
          <ion-card-title>Uscite per Categoria</ion-card-title>
        </ion-card-header>
        <ion-card-content>
          <!-- Donut Chart SVG -->
          <svg
            class="donut-chart"
            viewBox="0 0 200 200"
            xmlns="http://www.w3.org/2000/svg"
          >
            <circle
              *ngFor="let item of getCategoryChartItems(); let i = index"
              cx="100"
              cy="100"
              r="80"
              :stroke="item.color"
              stroke-width="30"
              fill="none"
              [attr.stroke-dasharray]="item.dashArray"
              [attr.stroke-dashoffset]="item.dashOffset"
              [attr.transform]="'rotate(' + item.rotation + ' 100 100)'"
            />
            <circle cx="100" cy="100" r="50" fill="white" />
            <text
              x="100"
              y="105"
              text-anchor="middle"
              font-size="24"
              font-weight="bold"
              fill="#6c63ff"
            >
              {{ getTotalExpenses() }}
            </text>
          </svg>

          <!-- Legend -->
          <div class="chart-legend">
            <div
              *ngFor="let category of categoryData"
              class="legend-item"
            >
              <div
                class="legend-color"
                [style.background-color]="category.color"
              ></div>
              <div class="legend-info">
                <p class="legend-category">{{ category.category }}</p>
                <p class="legend-details">
                  €{{ formatAmount(category.amount) }} ({{ category.percentage }}%)
                </p>
              </div>
            </div>
          </div>
        </ion-card-content>
      </ion-card>

      <!-- Monthly Trend Card -->
      <ion-card class="monthly-trend-card">
        <ion-card-header>
          <ion-card-title>Andamento Ultimi 6 Mesi</ion-card-title>
        </ion-card-header>
        <ion-card-content>
          <div class="bars-chart">
            <div
              *ngFor="let data of monthlyData"
              class="bar-group"
            >
              <div class="bars-container">
                <div
                  class="bar income"
                  [style.height]="(data.income / getMaxMonthlyValue()) * 100 + '%'"
                  [title]="'€' + formatAmount(data.income)"
                ></div>
                <div
                  class="bar expense"
                  [style.height]="(data.expense / getMaxMonthlyValue()) * 100 + '%'"
                  [title]="'€' + formatAmount(data.expense)"
                ></div>
              </div>
              <p class="bar-label">{{ data.month }}</p>
            </div>
          </div>

          <!-- Legend -->
          <div class="bars-legend">
            <div class="legend-item">
              <div class="legend-color income"></div>
              <p>Entrate</p>
            </div>
            <div class="legend-item">
              <div class="legend-color expense"></div>
              <p>Uscite</p>
            </div>
          </div>
        </ion-card-content>
      </ion-card>

      <!-- Summary Stats -->
      <ion-grid class="stats-grid">
        <ion-row>
          <ion-col size="12" size-md="6">
            <ion-card class="stat-card">
              <ion-card-content>
                <p class="stat-label">Media Entrate Giornaliera</p>
                <h3 class="stat-value income">€103,23</h3>
              </ion-card-content>
            </ion-card>
          </ion-col>
          <ion-col size="12" size-md="6">
            <ion-card class="stat-card">
              <ion-card-content>
                <p class="stat-label">Media Uscite Giornaliera</p>
                <h3 class="stat-value expense">€27,73</h3>
              </ion-card-content>
            </ion-card>
          </ion-col>
        </ion-row>
      </ion-grid>
    </ion-content>
  `,
    styleUrls: ['./charts.page.scss'],
})
export class ChartsPage {
    chevronForwardIcon = chevronForward;
    chevronBackIcon = chevronBack;

    currentMonth = 'Aprile 2026';

    categoryData: CategoryData[] = [
        { category: 'Cibo', amount: 245.50, percentage: 28, color: '#FF9F43' },
        { category: 'Trasporti', amount: 157.00, percentage: 18, color: '#5DADE2' },
        { category: 'Svago', amount: 135.00, percentage: 15, color: '#F8B195' },
        { category: 'Shopping', amount: 154.99, percentage: 18, color: '#E91E63' },
        { category: 'Utilità', amount: 127.50, percentage: 15, color: '#9C27B0' },
        { category: 'Salute', amount: 23.45, percentage: 3, color: '#00BCD4' },
        { category: 'Altro', amount: 50.00, percentage: 5, color: '#795548' },
    ];

    monthlyData: MonthlyData[] = [
        { month: 'Ott', income: 2500, expense: 850 },
        { month: 'Nov', income: 2500, expense: 920 },
        { month: 'Dic', income: 3000, expense: 1100 },
        { month: 'Gen', income: 2500, expense: 780 },
        { month: 'Feb', income: 2500, expense: 900 },
        { month: 'Mar', income: 2500, expense: 859.50 },
    ];

    constructor() {
        addIcons({
            chevronForward,
            chevronBack,
        });
    }

    previousMonth() {
        console.log('Previous month');
    }

    nextMonth() {
        console.log('Next month');
    }

    getCategoryChartItems() {
        let rotation = 0;
        const items: any[] = [];

        this.categoryData.forEach((category) => {
            const circumference = 2 * Math.PI * 80;
            const dashArray = (category.percentage / 100) * circumference;

            items.push({
                color: category.color,
                dashArray: dashArray,
                dashOffset: -rotation,
                rotation: rotation,
            });

            rotation += (category.percentage / 100) * 360;
        });

        return items;
    }

    getTotalExpenses(): string {
        const total = this.categoryData.reduce((sum, cat) => sum + cat.amount, 0);
        return '€' + this.formatAmount(total);
    }

    getMaxMonthlyValue(): number {
        return Math.max(
            ...this.monthlyData.map((d) => Math.max(d.income, d.expense))
        );
    }

    formatAmount(amount: number): string {
        return amount.toFixed(2).replace('.', ',');
    }
}
