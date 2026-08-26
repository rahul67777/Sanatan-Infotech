import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonIcon } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { closeOutline, logoWhatsapp, callOutline, personOutline, phonePortraitOutline, locationOutline, documentTextOutline, sendOutline } from 'ionicons/icons';
import { EnquiryService } from '../../../core/services/enquiry.service';
import { LanguageService } from '../../../core/services/language.service';

@Component({
    selector: 'app-enquiry-modal',
    standalone: true,
    imports: [CommonModule, FormsModule, IonIcon],
    templateUrl: './enquiry-modal.component.html',
    styleUrls: ['./enquiry-modal.component.scss']
})
export class EnquiryModalComponent {
    enquiryService = inject(EnquiryService);
    langService = inject(LanguageService);

    customerName = '';
    phone = '';
    location = 'Khargone';
    notes = '';

    constructor() {
        addIcons({
            closeOutline,
            logoWhatsapp,
            callOutline,
            personOutline,
            phonePortraitOutline,
            locationOutline,
            documentTextOutline,
            sendOutline
        });
    }

    closeModal() {
        this.enquiryService.closeModal();
    }

    submitWhatsapp() {
        if (!this.customerName.trim() || !this.phone.trim()) {
            alert(this.langService.currentLang() === 'hi' ? 'कृपया अपना नाम और मोबाइल नंबर भरें।' : 'Please enter your name and phone number.');
            return;
        }

        const prod = this.enquiryService.activeProduct();
        const srv = this.enquiryService.activeService();

        let itemType: 'product' | 'service' | 'general' = 'general';
        if (prod) itemType = 'product';
        else if (srv) itemType = 'service';

        this.enquiryService.sendWhatsAppEnquiry({
            itemType,
            product: prod || undefined,
            service: srv || undefined,
            customerName: this.customerName,
            phone: this.phone,
            location: this.location,
            notes: this.notes
        });
    }

    callStore() {
        this.enquiryService.callStore();
    }
}
