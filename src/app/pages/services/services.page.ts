import { Component, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonContent, IonHeader, IonIcon } from '@ionic/angular';
import { addIcons } from 'ionicons';
import {
    constructOutline,
    laptopOutline,
    videocamOutline,
    printOutline,
    bulbOutline,
    shieldCheckmarkOutline,
    callOutline,
    logoWhatsapp,
    checkmarkCircle
} from 'ionicons/icons';
import { HeaderComponent } from '../../shared/components/header/header.component';
import { ServiceCardComponent } from '../../shared/components/service-card/service-card.component';
import { ServicesService } from '../../core/services/services.service';
import { LanguageService } from '../../core/services/language.service';
import { EnquiryService } from '../../core/services/enquiry.service';

@Component({
    selector: 'app-services',
    standalone: true,
    imports: [CommonModule, IonHeader, IonContent, IonIcon, HeaderComponent, ServiceCardComponent],
    templateUrl: './services.page.html',
    styleUrls: ['./services.page.scss']
})
export class ServicesPage {
    servicesService = inject(ServicesService);
    langService = inject(LanguageService);
    enquiryService = inject(EnquiryService);

    activeFilter = signal<string>('all');

    categories = [
        { id: 'all', label: 'All Services', icon: 'construct-outline' },
        { id: 'computer', label: 'Computer Care', icon: 'laptop-outline' },
        { id: 'cctv', label: 'CCTV Setup', icon: 'videocam-outline' },
        { id: 'printer', label: 'Printer Care', icon: 'print-outline' },
        { id: 'consulting', label: 'Consultation', icon: 'bulb-outline' }
    ];

    constructor() {
        addIcons({
            constructOutline,
            laptopOutline,
            videocamOutline,
            printOutline,
            bulbOutline,
            shieldCheckmarkOutline,
            callOutline,
            logoWhatsapp,
            checkmarkCircle
        });
    }

    filteredServices = computed(() => {
        const filter = this.activeFilter();
        const all = this.servicesService.services();
        if (filter === 'all') return all;
        return all.filter(s => s.category === filter);
    });

    setFilter(id: string) {
        this.activeFilter.set(id);
    }

    callStore() {
        this.enquiryService.callStore();
    }

    openGeneralEnquiry() {
        this.enquiryService.openGeneral();
    }
}
