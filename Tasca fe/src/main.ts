import { bootstrapApplication } from '@angular/platform-browser';
import { defineCustomElements } from '@ionic/core/loader';
import { provideIonicAngular } from '@ionic/angular/standalone';
import { AppComponent } from './app/app.component';
import { APP_ROUTES } from './app/app.routes';
import { provideRouter } from '@angular/router';
import { provideHttpClient, withFetch } from '@angular/common/http';

defineCustomElements(window);

bootstrapApplication(AppComponent, {
    providers: [
        provideIonicAngular(),
        provideRouter(APP_ROUTES),
        provideHttpClient(withFetch()),
    ],
}).catch((err) => console.error(err));