import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { AuthService } from '@app/service/auth.servise';
import { IonContent, IonButton, IonIcon } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { logoGoogle } from 'ionicons/icons';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [IonContent, IonButton, IonIcon],
  template: `
    <ion-content class="ion-padding ion-text-center">
      <div style="margin-top: 40%">
        <h1>Tasca 👛</h1>
        <p>Gestisci le tue finanze</p>
        <ion-button expand="block" (click)="login()">
          <ion-icon name="logo-google" slot="start"></ion-icon>
          Accedi con Google
        </ion-button>
      </div>
    </ion-content>
  `
})
export class LoginPage {
  constructor(private authService: AuthService) {
    addIcons({ logoGoogle });
  }

  login(): void {
    this.authService.loginWithGoogle();
  }
}