import { Component, Input, Output, EventEmitter, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonIcon } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { heart, heartOutline, star, chatbubbleEllipsesOutline, shieldCheckmarkOutline } from 'ionicons/icons';
import { Product } from '../../../core/models/product.model';
import { LanguageService } from '../../../core/services/language.service';
import { SavedService } from '../../../core/services/saved.service';
import { EnquiryService } from '../../../core/services/enquiry.service';

@Component({
    selector: 'app-product-card',
    standalone: true,
    imports: [CommonModule, IonIcon],
    templateUrl: './product-card.component.html',
    styleUrls: ['./product-card.component.scss']
})
export class ProductCardComponent {
    @Input({ required: true }) product!: Product;
    @Output() viewDetails = new EventEmitter<Product>();

    langService = inject(LanguageService);
    savedService = inject(SavedService);
    enquiryService = inject(EnquiryService);

    constructor() {
        addIcons({
            heart,
            heartOutline,
            star,
            chatbubbleEllipsesOutline,
            shieldCheckmarkOutline
        });
    }

    get localizedName(): string {
        return this.langService.getLocalized(this.product.name);
    }

    get localizedDesc(): string {
        return this.langService.getLocalized(this.product.description);
    }

    get localizedBadge(): string | null {
        return this.product.badge ? this.langService.getLocalized(this.product.badge) : null;
    }

    isSaved(): boolean {
        return this.savedService.isProductSaved(this.product.id);
    }

    toggleSave(event: Event) {
        event.stopPropagation();
        this.savedService.toggleSaveProduct(this.product.id);
    }

    onEnquire(event?: Event) {
        if (event) event.stopPropagation();
        this.enquiryService.openForProduct(this.product);
    }

    openEnquiry(event?: Event) {
        this.onEnquire(event);
    }

    onCardClick() {
        this.viewDetails.emit(this.product);
    }
}
