import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive, Router } from '@angular/router';
import {
    IonFab,
    IonFabButton,
    IonIcon,
    IonRouterOutlet,
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import {
    home,
    list,
    add,
    barChart,
    settings,
    arrowUp,
} from 'ionicons/icons';

@Component({
    selector: 'app-tabs',
    standalone: true,
    imports: [
        CommonModule,
        RouterLink,
        RouterLinkActive,
        IonFab,
        IonFabButton,
        IonIcon,
        IonRouterOutlet,
    ],
    template: `
    <div class="tabs-container">
      <ion-fab class="fab-button">
        <ion-fab-button (click)="openAddTransaction()" color="primary">
          <ion-icon [icon]="addIcon"></ion-icon>
        </ion-fab-button>
      </ion-fab>

      <ion-router-outlet></ion-router-outlet>

      <div class="custom-tab-bar">
        <button 
          (click)="navigateTo('home')" 
          [class.active]="isActive('home')"
          class="tab-nav-button">
          <ion-icon [icon]="homeIcon"></ion-icon>
          <span>Home</span>
        </button>

        <button 
          (click)="navigateTo('transactions')" 
          [class.active]="isActive('transactions')"
          class="tab-nav-button">
          <ion-icon [icon]="listIcon"></ion-icon>
          <span>Transazioni</span>
        </button>

        <button 
          (click)="navigateTo('charts')" 
          [class.active]="isActive('charts')"
          class="tab-nav-button">
          <ion-icon [icon]="barChartIcon"></ion-icon>
          <span>Grafici</span>
        </button>

        <button 
          (click)="navigateTo('settings')" 
          [class.active]="isActive('settings')"
          class="tab-nav-button">
          <ion-icon [icon]="settingsIcon"></ion-icon>
          <span>Impostazioni</span>
        </button>
      </div>
    </div>
  `,
    styleUrls: ['./tabs.page.scss'],
})
export class TabsPage {
    homeIcon = home;
    listIcon = list;
    addIcon = add;
    barChartIcon = barChart;
    settingsIcon = settings;
    currentRoute = 'home';

    constructor(private router: Router) {
        addIcons({
            home,
            list,
            add,
            barChart,
            settings,
            arrowUp,
        });

        this.router.events.subscribe(() => {
            const url = this.router.url.split('/').pop();
            this.currentRoute = url || 'home';
        });
    }

    navigateTo(route: string) {
        this.router.navigate([route]);
        this.currentRoute = route;
    }

    isActive(route: string): boolean {
        return this.currentRoute === route;
    }

    openAddTransaction() {
        this.router.navigate(['add-transaction']);
    }
}
