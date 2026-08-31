import { Injectable, signal } from '@angular/core';
import { Router } from '@angular/router';

export interface UserSession {
    email: string;
    name: string;
    role: string;
}

@Injectable({
    providedIn: 'root'
})
export class AuthService {
    private readonly AUTH_KEY = 'sanatan_auth_session';

    currentUser = signal<UserSession | null>(this.getInitialSession());

    constructor(private router: Router) { }

    private getInitialSession(): UserSession | null {
        try {
            const saved = localStorage.getItem(this.AUTH_KEY);
            return saved ? JSON.parse(saved) : null;
        } catch {
            return null;
        }
    }

    isLoggedIn(): boolean {
        return this.currentUser() !== null;
    }

    login(email: string, pass: string): { success: boolean; message: string } {
        const trimmedEmail = email.trim().toLowerCase();
        const trimmedPass = pass.trim();

        if (trimmedEmail === 'rahul@sanatan.com' && trimmedPass === 'Rahul@123') {
            const session: UserSession = {
                email: 'rahul@sanatan.com',
                name: 'Rahul',
                role: 'Project Developer'
            };
            this.currentUser.set(session);
            localStorage.setItem(this.AUTH_KEY, JSON.stringify(session));
            return { success: true, message: 'Login successful' };
        } else {
            return {
                success: false,
                message: 'Invalid credentials! Use email: rahul@sanatan.com and password: Rahul@123'
            };
        }
    }

    logout() {
        this.currentUser.set(null);
        localStorage.removeItem(this.AUTH_KEY);
        this.router.navigate(['/login']);
    }
}
