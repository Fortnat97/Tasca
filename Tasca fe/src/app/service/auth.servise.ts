import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject } from 'rxjs';

export interface User {
    id: number;
    email: string;
    name: string;
    pictureUrl: string;
}

@Injectable({
    providedIn: 'root'
})
export class AuthService {
    private apiUrl = 'http://localhost:8080';
    private userSubject = new BehaviorSubject<User | null>(null);
    user$ = this.userSubject.asObservable();

    constructor(private http: HttpClient) {
        this.checkCurrentUser();
    }

    private checkCurrentUser(): void {
        this.http.get<User>(`${this.apiUrl}/api/auth/me`, { withCredentials: true })
            .subscribe({
                next: (user) => this.userSubject.next(user),
                error: () => this.userSubject.next(null)
            });
    }

    logout(): void {
        this.http.post(`${this.apiUrl}/logout`, {}, { withCredentials: true })
            .subscribe(() => {
                this.userSubject.next(null);
                window.location.href = '/';
            });
    }

    loginWithGoogle(): void {
        window.location.href = `${this.apiUrl}/oauth2/authorization/google`;
    }

    getCurrentUser(): User | null {
        return this.userSubject.value;
    }

    isLoggedIn(): boolean {
        return this.userSubject.value !== null;
    }

    // auth.service.ts
    getId(): number | null {
        return this.userSubject.value?.id || null;
    }
}