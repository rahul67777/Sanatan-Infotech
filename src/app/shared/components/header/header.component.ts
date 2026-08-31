import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { IonHeader, IonToolbar, IonIcon, IonModal } from '@ionic/angular';
import { addIcons } from 'ionicons';
import {
    globeOutline,
    callOutline,
    logoWhatsapp,
    locationOutline,
    shieldCheckmarkOutline,
    shieldCheckmark,
    location,
    call,
    personOutline,
    logOutOutline,
    personCircleOutline
} from 'ionicons/icons';
import { LanguageService } from '../../../core/services/language.service';
import { EnquiryService } from '../../../core/services/enquiry.service';
import { AuthService } from '../../../core/services/auth.service';

@Component({
    selector: 'app-header',
    standalone: true,
    imports: [CommonModule, IonToolbar, IonIcon, IonModal],
    templateUrl: './header.component.html',
    styleUrls: ['./header.component.scss']
})
export class HeaderComponent {
    langService = inject(LanguageService);
    enquiryService = inject(EnquiryService);
    authService = inject(AuthService);
    private router = inject(Router);

    isLogoutModalOpen = false;

    constructor() {
        addIcons({
            globeOutline,
            callOutline,
            logoWhatsapp,
            locationOutline,
            shieldCheckmarkOutline,
            shieldCheckmark,
            location,
            call,
            personOutline,
            logOutOutline,
            personCircleOutline
        });
    }

    toggleLanguage() {
        this.langService.toggleLanguage();
    }

    toggleLang() {
        this.toggleLanguage();
    }

    callStore() {
        this.enquiryService.callStore();
    }

    openWhatsApp() {
        this.enquiryService.openGeneral();
    }

    openWhatsapp() {
        this.openWhatsApp();
    }

    openProfileOrLogin() {
        if (this.authService.isLoggedIn()) {
            this.router.navigate(['/profile']);
        } else {
            this.router.navigate(['/login']);
        }
    }

    openLogoutModal() {
        this.isLogoutModalOpen = true;
    }

    closeLogoutModal() {
        this.isLogoutModalOpen = false;
    }

    confirmLogout() {
        this.isLogoutModalOpen = false;
        this.authService.logout();
    }
}
