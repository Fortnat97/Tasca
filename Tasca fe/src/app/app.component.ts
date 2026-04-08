import { Component } from '@angular/core';
import { IonApp, IonRouterOutlet } from '@ionic/angular/standalone';
import { CommonModule, AsyncPipe } from '@angular/common';
import { AuthService } from './service/auth.servise';
import { RouterOutlet } from '@angular/router';
import { LoginPage } from './login/login.page';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, AsyncPipe, IonApp, IonRouterOutlet, RouterOutlet, LoginPage],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
})
export class AppComponent {
  title = 'Tasca 👛';
  user$ = this.authService.user$;

  constructor(private authService: AuthService) { }
}