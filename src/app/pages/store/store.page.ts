import { Component, OnInit, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonIcon, ModalController } from '@ionic/angular';
import { addIcons } from 'ionicons';
import {
    searchOutline,
    filterOutline,
    optionsOutline,
    refreshOutline,
    laptopOutline,
    videocamOutline,
    printOutline,
    desktopOutline,
    sparklesOutline,
    pricetagOutline,
    closeCircleOutline
} from 'ionicons/icons';
import { HeaderComponent } from '../../shared/components/header/header.component';
import { ProductCardComponent } from '../../shared/components/product-card/product-card.component';
import { ProductDetailModalComponent } from '../../shared/components/product-detail-modal/product-detail-modal.component';
import { ProductService } from '../../core/services/product.service';
import { LanguageService } from '../../core/services/language.service';
import { Product, ProductCategory } from '../../core/models/product.model';

export type SortOption = 'default' | 'price-low' | 'price-high' | 'rating';

@Component({
    selector: 'app-store',
    standalone: true,
    imports: [CommonModule, FormsModule, IonHeader, IonContent, IonIcon, HeaderComponent, ProductCardComponent],
    templateUrl: './store.page.html',
    styleUrls: ['./store.page.scss']
})
export class StorePage implements OnInit {
    productService = inject(ProductService);
    langService = inject(LanguageService);
    private route = inject(ActivatedRoute);
    private modalCtrl = inject(ModalController);

    searchQuery = signal<string>('');
    selectedCategory = signal<ProductCategory>('all');
    selectedSort = signal<SortOption>('default');

    categories: { id: ProductCategory; nameKey: string; icon: string }[] = [
        { id: 'all', nameKey: 'cat.all', icon: 'options-outline' },
        { id: 'computers', nameKey: 'cat.computers', icon: 'desktop-outline' },
        { id: 'laptops', nameKey: 'cat.laptops', icon: 'laptop-outline' },
        { id: 'cctv', nameKey: 'cat.cctv', icon: 'videocam-outline' },
        { id: 'printers', nameKey: 'cat.printers', icon: 'print-outline' },
        { id: 'printing-machines', nameKey: 'cat.printing-machines', icon: 'print-outline' },
        { id: 'gadgets', nameKey: 'cat.gadgets', icon: 'sparkles-outline' },
        { id: 'accessories', nameKey: 'cat.accessories', icon: 'pricetag-outline' }
    ];

    constructor() {
        addIcons({
            searchOutline,
            filterOutline,
            optionsOutline,
            refreshOutline,
            laptopOutline,
            videocamOutline,
            printOutline,
            desktopOutline,
            sparklesOutline,
            pricetagOutline,
            closeCircleOutline
        });
    }

    ngOnInit() {
        this.route.queryParams.subscribe(params => {
            if (params['category']) {
                this.selectedCategory.set(params['category'] as ProductCategory);
            }
        });
    }

    filteredProducts = computed(() => {
        let list = [...this.productService.products()];
        const query = this.searchQuery().toLowerCase().trim();
        const cat = this.selectedCategory();
        const sort = this.selectedSort();

        if (cat !== 'all') {
            list = list.filter(p => p.category === cat);
        }

        if (query) {
            const lang = this.langService.currentLang();
            list = list.filter(p => {
                const nameMatch = p.name[lang]?.toLowerCase().includes(query) || p.name.en.toLowerCase().includes(query);
                const brandMatch = p.brand?.toLowerCase().includes(query);
                const descMatch = p.description[lang]?.toLowerCase().includes(query) || p.description.en.toLowerCase().includes(query);
                return nameMatch || brandMatch || descMatch;
            });
        }

        if (sort === 'price-low') {
            list.sort((a, b) => a.price - b.price);
        } else if (sort === 'price-high') {
            list.sort((a, b) => b.price - a.price);
        } else if (sort === 'rating') {
            list.sort((a, b) => b.rating - a.rating);
        }

        return list;
    });

    selectCategory(cat: ProductCategory) {
        this.selectedCategory.set(cat);
    }

    clearSearch() {
        this.searchQuery.set('');
    }

    resetFilters() {
        this.searchQuery.set('');
        this.selectedCategory.set('all');
        this.selectedSort.set('default');
    }

    async openProductModal(product: Product) {
        const modal = await this.modalCtrl.create({
            component: ProductDetailModalComponent,
            componentProps: { product }
        });
        await modal.present();
    }
}
