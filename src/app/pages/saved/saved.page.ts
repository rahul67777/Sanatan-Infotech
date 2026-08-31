import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { IonContent, IonHeader, IonIcon, ModalController } from '@ionic/angular';
import { addIcons } from 'ionicons';
import {
    heartOutline,
    bagHandleOutline,
    constructOutline,
    trashOutline,
    chatbubbleEllipsesOutline,
    sparklesOutline,
    arrowForwardOutline,
    star
} from 'ionicons/icons';
import { HeaderComponent } from '../../shared/components/header/header.component';
import { ProductCardComponent } from '../../shared/components/product-card/product-card.component';
import { ServiceCardComponent } from '../../shared/components/service-card/service-card.component';
import { ProductDetailModalComponent } from '../../shared/components/product-detail-modal/product-detail-modal.component';
import { SavedService } from '../../core/services/saved.service';
import { LanguageService } from '../../core/services/language.service';
import { EnquiryService } from '../../core/services/enquiry.service';
import { Product } from '../../core/models/product.model';

@Component({
    selector: 'app-saved',
    standalone: true,
    imports: [
        CommonModule,
        IonHeader,
        IonContent,
        IonIcon,
        HeaderComponent,
        ProductCardComponent,
        ServiceCardComponent
    ],
    templateUrl: './saved.page.html',
    styleUrls: ['./saved.page.scss']
})
export class SavedPage {
    savedService = inject(SavedService);
    langService = inject(LanguageService);
    enquiryService = inject(EnquiryService);
    private router = inject(Router);
    private modalCtrl = inject(ModalController);

    activeSegment = signal<'products' | 'services'>('products');

    constructor() {
        addIcons({
            heartOutline,
            bagHandleOutline,
            constructOutline,
            trashOutline,
            chatbubbleEllipsesOutline,
            sparklesOutline,
            arrowForwardOutline,
            star
        });
    }

    switchSegment(segment: 'products' | 'services') {
        this.activeSegment.set(segment);
    }

    navigateToStore() {
        this.router.navigate(['/store']);
    }

    navigateToServices() {
        this.router.navigate(['/services']);
    }

    async openProductModal(product: Product) {
        const modal = await this.modalCtrl.create({
            component: ProductDetailModalComponent,
            componentProps: { product }
        });
        await modal.present();
    }
}
