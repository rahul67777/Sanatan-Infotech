import { Component, Input, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonIcon } from '@ionic/angular';
import { addIcons } from 'ionicons';
import {
    laptopOutline,
    videocamOutline,
    printOutline,
    desktopOutline,
    bulbOutline,
    heart,
    heartOutline,
    chatbubbleEllipsesOutline,
    timeOutline,
    shieldCheckmarkOutline
} from 'ionicons/icons';
import { ServiceItem } from '../../../core/models/service.model';
import { LanguageService } from '../../../core/services/language.service';
import { SavedService } from '../../../core/services/saved.service';
import { EnquiryService } from '../../../core/services/enquiry.service';

@Component({
    selector: 'app-service-card',
    standalone: true,
    imports: [CommonModule, IonIcon],
    templateUrl: './service-card.component.html',
    styleUrls: ['./service-card.component.scss']
})
export class ServiceCardComponent {
    @Input({ required: true }) serviceItem!: ServiceItem;

    langService = inject(LanguageService);
    savedService = inject(SavedService);
    enquiryService = inject(EnquiryService);

    constructor() {
        addIcons({
            laptopOutline,
            videocamOutline,
            printOutline,
            desktopOutline,
            bulbOutline,
            heart,
            heartOutline,
            chatbubbleEllipsesOutline,
            timeOutline,
            shieldCheckmarkOutline
        });
    }

    get localizedTitle(): string {
        return this.langService.getLocalized(this.serviceItem.title);
    }

    get localizedDesc(): string {
        return this.langService.getLocalized(this.serviceItem.shortDesc);
    }

    get localizedTime(): string {
        return this.langService.getLocalized(this.serviceItem.turnaroundTime);
    }

    get localizedFeatures(): string[] {
        return this.langService.getLocalizedArray(this.serviceItem.features);
    }

    isSaved(): boolean {
        return this.savedService.isServiceSaved(this.serviceItem.id);
    }

    toggleSave(event: Event) {
        event.stopPropagation();
        this.savedService.toggleSaveService(this.serviceItem.id);
    }

    onEnquire(event?: Event) {
        if (event) event.stopPropagation();
        this.enquiryService.openForService(this.serviceItem);
    }

    openEnquiry(event?: Event) {
        this.onEnquire(event);
    }
}
