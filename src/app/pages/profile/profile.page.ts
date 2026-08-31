import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import {
    IonHeader,
    IonToolbar,
    IonButtons,
    IonBackButton,
    IonTitle,
    IonContent,
    IonIcon,
    IonModal
} from '@ionic/angular';
import { addIcons } from 'ionicons';
import {
    arrowBackOutline,
    logOutOutline,
    codeSlashOutline,
    personCircleOutline,
    businessOutline,
    heartOutline,
    storefrontOutline,
    headsetOutline,
    chevronForwardOutline,
    alertCircleOutline
} from 'ionicons/icons';
import { AuthService, UserSession } from '../../core/services/auth.service';
import { EnquiryService } from '../../core/services/enquiry.service';

@Component({
    selector: 'app-profile',
    templateUrl: './profile.page.html',
    styleUrls: ['./profile.page.scss'],
    standalone: true,
    imports: [
        CommonModule,
        IonHeader,
        IonToolbar,
        IonButtons,
        IonBackButton,
        IonTitle,
        IonContent,
        IonIcon,
        IonModal
    ]
})
export class ProfilePage {
    authService = inject(AuthService);
    enquiryService = inject(EnquiryService);
    private router = inject(Router);

    isLogoutModalOpen = false;

    get user(): UserSession | null {
        return this.authService.currentUser();
    }

    constructor() {
        addIcons({
            arrowBackOutline,
            logOutOutline,
            codeSlashOutline,
            personCircleOutline,
            businessOutline,
            heartOutline,
            storefrontOutline,
            headsetOutline,
            chevronForwardOutline,
            alertCircleOutline
        });
    }

    navigate(path: string) {
        this.router.navigate([path]);
    }

    openSupport() {
        this.enquiryService.openGeneral();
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
