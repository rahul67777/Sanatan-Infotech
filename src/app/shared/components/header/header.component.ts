import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonHeader, IonToolbar, IonIcon } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { globeOutline, callOutline, logoWhatsapp, locationOutline, shieldCheckmarkOutline } from 'ionicons/icons';
import { LanguageService } from '../../../core/services/language.service';
import { EnquiryService } from '../../../core/services/enquiry.service';

@Component({
    selector: 'app-header',
    standalone: true,
    imports: [CommonModule, IonHeader, IonToolbar, IonIcon],
    templateUrl: './header.component.html',
    styleUrls: ['./header.component.scss']
})
export class HeaderComponent {
    langService = inject(LanguageService);
    enquiryService = inject(EnquiryService);

    constructor() {
        addIcons({
            globeOutline,
            callOutline,
            logoWhatsapp,
            locationOutline,
            shieldCheckmarkOutline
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
}
