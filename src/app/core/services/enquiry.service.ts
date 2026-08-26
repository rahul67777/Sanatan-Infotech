import { Injectable, signal } from '@angular/core';
import { Product } from '../models/product.model';
import { ServiceItem } from '../models/service.model';

export interface EnquiryPayload {
    itemType: 'product' | 'service' | 'general';
    product?: Product;
    service?: ServiceItem;
    customerName: string;
    phone: string;
    location: string;
    notes: string;
}

@Injectable({
    providedIn: 'root'
})
export class EnquiryService {
    readonly PHONE_NUMBER = '+919893000000';
    readonly WHATSAPP_NUMBER = '919893000000';

    // Modal visibility & active item payload
    isOpen = signal<boolean>(false);
    activeProduct = signal<Product | null>(null);
    activeService = signal<ServiceItem | null>(null);

    openForProduct(product: Product) {
        this.activeProduct.set(product);
        this.activeService.set(null);
        this.isOpen.set(true);
    }

    openForService(service: ServiceItem) {
        this.activeService.set(service);
        this.activeProduct.set(null);
        this.isOpen.set(true);
    }

    openGeneral() {
        this.activeProduct.set(null);
        this.activeService.set(null);
        this.isOpen.set(true);
    }

    closeModal() {
        this.isOpen.set(false);
    }

    // Generate WhatsApp message and redirect
    sendWhatsAppEnquiry(payload: EnquiryPayload) {
        let msg = `*New Enquiry from Sanatan Infotech Mobile App*\n\n`;

        if (payload.itemType === 'product' && payload.product) {
            msg += `*Item:* ${payload.product.name.en}\n`;
            msg += `*Price:* ₹${payload.product.price.toLocaleString('en-IN')}\n`;
        } else if (payload.itemType === 'service' && payload.service) {
            msg += `*Service:* ${payload.service.title.en}\n`;
        } else {
            msg += `*General Technical Inquiry*\n`;
        }

        if (payload.customerName) msg += `*Name:* ${payload.customerName}\n`;
        if (payload.phone) msg += `*Contact:* ${payload.phone}\n`;
        if (payload.location) msg += `*Location:* ${payload.location}\n`;
        if (payload.notes) msg += `*Details:* ${payload.notes}\n`;

        msg += `\nPlease reply with availability and quote. Thank you!`;

        const encodedMsg = encodeURIComponent(msg);
        const url = `https://wa.me/${this.WHATSAPP_NUMBER}?text=${encodedMsg}`;
        window.open(url, '_blank');
        this.closeModal();
    }

    // Direct Call Action
    callStore() {
        window.open(`tel:${this.PHONE_NUMBER}`, '_system');
    }
}
