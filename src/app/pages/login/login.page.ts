import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import {
    IonHeader,
    IonToolbar,
    IonButtons,
    IonBackButton,
    IonTitle,
    IonContent,
    IonIcon
} from '@ionic/angular';
import { addIcons } from 'ionicons';
import {
    mailOutline,
    lockClosedOutline,
    eyeOutline,
    eyeOffOutline,
    logInOutline,
    phonePortraitOutline,
    arrowBackOutline,
    personCircleOutline,
    codeSlashOutline,
    alertCircleOutline
} from 'ionicons/icons';
import { LanguageService } from '../../core/services/language.service';
import { AuthService } from '../../core/services/auth.service';

@Component({
    selector: 'app-login',
    templateUrl: './login.page.html',
    styleUrls: ['./login.page.scss'],
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        IonHeader,
        IonToolbar,
        IonButtons,
        IonBackButton,
        IonTitle,
        IonContent,
        IonIcon
    ]
})
export class LoginPage {
    langService = inject(LanguageService);
    authService = inject(AuthService);
    private router = inject(Router);

    identifier = 'rahul@sanatan.com';
    password = '';
    showPassword = false;
    rememberMe = true;
    errorMessage = '';

    constructor() {
        addIcons({
            mailOutline,
            lockClosedOutline,
            eyeOutline,
            eyeOffOutline,
            logInOutline,
            phonePortraitOutline,
            arrowBackOutline,
            personCircleOutline,
            codeSlashOutline,
            alertCircleOutline
        });
    }

    onLogin() {
        this.errorMessage = '';
        if (!this.identifier.trim() || !this.password.trim()) {
            this.errorMessage = 'Please enter email and password.';
            return;
        }

        const res = this.authService.login(this.identifier, this.password);
        if (res.success) {
            this.router.navigate(['/home']);
        } else {
            this.errorMessage = res.message;
        }
    }

    onOtpLogin() {
        alert('Connecting to WhatsApp OTP verification for Sanatan Infotech...');
    }

    forgotPassword() {
        alert('Reset password link sent to registered email / phone.');
    }
}
