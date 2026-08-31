import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { IonContent, IonHeader, IonIcon, ModalController } from '@ionic/angular';
import { addIcons } from 'ionicons';
import {
    arrowForwardOutline,
    laptopOutline,
    videocamOutline,
    printOutline,
    desktopOutline,
    callOutline,
    shieldCheckmarkOutline,
    star,
    sparklesOutline,
    flameOutline,
    ribbonOutline,
    headsetOutline,
    pricetagOutline,
    checkmarkDoneCircleOutline,
    personCircleOutline,
    codeSlashOutline
} from 'ionicons/icons';
import { HeaderComponent } from '../../shared/components/header/header.component';
import { ProductCardComponent } from '../../shared/components/product-card/product-card.component';
import { ServiceCardComponent } from '../../shared/components/service-card/service-card.component';
import { ProductDetailModalComponent } from '../../shared/components/product-detail-modal/product-detail-modal.component';
import { ProductService } from '../../core/services/product.service';
import { ServicesService } from '../../core/services/services.service';
import { LanguageService } from '../../core/services/language.service';
import { EnquiryService } from '../../core/services/enquiry.service';
import { Product, ProductCategory } from '../../core/models/product.model';

@Component({
    selector: 'app-home',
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
    templateUrl: './home.page.html',
    styleUrls: ['./home.page.scss']
})
export class HomePage {
    productService = inject(ProductService);
    servicesService = inject(ServicesService);
    langService = inject(LanguageService);
    enquiryService = inject(EnquiryService);
    private router = inject(Router);
    private modalCtrl = inject(ModalController);

    categories: { id: ProductCategory; icon: string; nameKey: string }[] = [
        { id: 'laptops', icon: 'laptop-outline', nameKey: 'cat.laptops' },
        { id: 'cctv', icon: 'videocam-outline', nameKey: 'cat.cctv' },
        { id: 'printers', icon: 'print-outline', nameKey: 'cat.printers' },
        { id: 'computers', icon: 'desktop-outline', nameKey: 'cat.computers' },
        { id: 'printing-machines', icon: 'print-outline', nameKey: 'cat.printing-machines' },
        { id: 'gadgets', icon: 'sparkles-outline', nameKey: 'cat.gadgets' },
        { id: 'accessories', icon: 'pricetag-outline', nameKey: 'cat.accessories' }
    ];

    constructor() {
        addIcons({
            arrowForwardOutline,
            laptopOutline,
            videocamOutline,
            printOutline,
            desktopOutline,
            callOutline,
            shieldCheckmarkOutline,
            star,
            sparklesOutline,
            flameOutline,
            ribbonOutline,
            headsetOutline,
            pricetagOutline,
            checkmarkDoneCircleOutline,
            personCircleOutline,
            codeSlashOutline
        });
    }

    navigateToStore(category: string = 'all') {
        this.router.navigate(['/store'], { queryParams: { category } });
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

    callStore() {
        this.enquiryService.callStore();
    }

    openGeneralEnquiry() {
        this.enquiryService.openGeneral();
    }
}
