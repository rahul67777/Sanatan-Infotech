import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonTabs, IonTabBar, IonTabButton, IonIcon, IonLabel, IonRouterOutlet } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { home, homeOutline, bagHandle, bagHandleOutline, construct, constructOutline, heart, heartOutline } from 'ionicons/icons';
import { LanguageService } from '../../core/services/language.service';
import { SavedService } from '../../core/services/saved.service';
import { EnquiryService } from '../../core/services/enquiry.service';
import { EnquiryModalComponent } from '../../shared/components/enquiry-modal/enquiry-modal.component';

@Component({
    selector: 'app-tabs',
    standalone: true,
    imports: [
        CommonModule,
        IonTabs,
        IonTabBar,
        IonTabButton,
        IonIcon,
        IonLabel,
        IonRouterOutlet,
        EnquiryModalComponent
    ],
    templateUrl: './tabs.page.html',
    styleUrls: ['./tabs.page.scss']
})
export class TabsPage {
    langService = inject(LanguageService);
    savedService = inject(SavedService);
    enquiryService = inject(EnquiryService);

    constructor() {
        addIcons({
            home,
            homeOutline,
            bagHandle,
            bagHandleOutline,
            construct,
            constructOutline,
            heart,
            heartOutline
        });
    }

    openGeneralEnquiry() {
        this.enquiryService.openGeneral();
    }
}
