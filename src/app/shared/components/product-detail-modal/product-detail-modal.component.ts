import { Component, Input, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
    IonHeader,
    IonToolbar,
    IonTitle,
    IonButtons,
    IonButton,
    IonContent,
    IonFooter,
    IonIcon,
    ModalController
} from '@ionic/angular';
import { addIcons } from 'ionicons';
import { closeOutline, heart, heartOutline, star, shieldCheckmarkOutline, logoWhatsapp, callOutline, checkmarkCircleOutline, trophyOutline } from 'ionicons/icons';
import { Product } from '../../../core/models/product.model';
import { LanguageService } from '../../../core/services/language.service';
import { SavedService } from '../../../core/services/saved.service';
import { EnquiryService } from '../../../core/services/enquiry.service';

@Component({
    selector: 'app-product-detail-modal',
    standalone: true,
    imports: [
        CommonModule,
        IonHeader,
        IonToolbar,
        IonTitle,
        IonButtons,
        IonButton,
        IonContent,
        IonFooter,
        IonIcon
    ],
    templateUrl: './product-detail-modal.component.html',
    styleUrls: ['./product-detail-modal.component.scss']
})
export class ProductDetailModalComponent {
    @Input({ required: true }) product!: Product;

    langService = inject(LanguageService);
    savedService = inject(SavedService);
    enquiryService = inject(EnquiryService);
    private modalCtrl = inject(ModalController);

    constructor() {
        addIcons({
            closeOutline,
            heart,
            heartOutline,
            star,
            shieldCheckmarkOutline,
            logoWhatsapp,
            callOutline,
            checkmarkCircleOutline,
            trophyOutline
        });
    }

    get localizedName(): string {
        return this.langService.getLocalized(this.product.name);
    }

    get localizedDesc(): string {
        return this.langService.getLocalized(this.product.description);
    }

    get localizedSpecs(): string[] {
        return this.langService.getLocalizedArray(this.product.specs);
    }

    get localizedWarranty(): string {
        return this.langService.getLocalized(this.product.warranty);
    }

    close() {
        this.modalCtrl.dismiss();
    }

    closeModal() {
        this.close();
    }

    isSaved(): boolean {
        return this.savedService.isProductSaved(this.product.id);
    }

    toggleSave() {
        this.savedService.toggleSaveProduct(this.product.id);
    }

    openEnquiry() {
        this.enquiryService.openForProduct(this.product);
        this.close();
    }

    enquireWhatsApp() {
        this.openEnquiry();
    }

    callStore() {
        this.enquiryService.callStore();
    }
}
