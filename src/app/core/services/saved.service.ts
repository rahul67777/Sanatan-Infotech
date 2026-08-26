import { Injectable, signal, computed, inject } from '@angular/core';
import { ProductService } from './product.service';
import { ServicesService } from './services.service';
import { Product } from '../models/product.model';
import { ServiceItem } from '../models/service.model';

@Injectable({
    providedIn: 'root'
})
export class SavedService {
    private readonly PROD_SAVED_KEY = 'sanatan_saved_products';
    private readonly SRV_SAVED_KEY = 'sanatan_saved_services';

    private productService = inject(ProductService);
    private servicesService = inject(ServicesService);

    // Signals
    savedProductIds = signal<string[]>(this.loadSavedIds(this.PROD_SAVED_KEY, ['prod-lap-1', 'prod-cctv-1']));
    savedServiceIds = signal<string[]>(this.loadSavedIds(this.SRV_SAVED_KEY, ['srv-comp-support']));

    // Computed saved products
    savedProducts = computed<Product[]>(() => {
        const ids = this.savedProductIds();
        const all = this.productService.products();
        return all.filter(p => ids.includes(p.id));
    });

    // Computed saved services
    savedServices = computed<ServiceItem[]>(() => {
        const ids = this.savedServiceIds();
        const all = this.servicesService.services();
        return all.filter(s => ids.includes(s.id));
    });

    // Total saved items count
    totalSavedCount = computed<number>(() => {
        return this.savedProductIds().length + this.savedServiceIds().length;
    });

    private loadSavedIds(key: string, defaultIds: string[]): string[] {
        try {
            const stored = localStorage.getItem(key);
            if (stored) {
                return JSON.parse(stored);
            }
        } catch (e) {
            console.warn('Failed loading saved items from localStorage', e);
        }
        return defaultIds;
    }

    private saveToStorage(key: string, ids: string[]) {
        try {
            localStorage.setItem(key, JSON.stringify(ids));
        } catch (e) {
            console.warn('Failed saving items to localStorage', e);
        }
    }

    // Product toggle
    toggleSaveProduct(productId: string): boolean {
        const current = this.savedProductIds();
        const isSaved = current.includes(productId);
        let updated: string[];

        if (isSaved) {
            updated = current.filter(id => id !== productId);
        } else {
            updated = [...current, productId];
        }

        this.savedProductIds.set(updated);
        this.saveToStorage(this.PROD_SAVED_KEY, updated);
        return !isSaved;
    }

    isProductSaved(productId: string): boolean {
        return this.savedProductIds().includes(productId);
    }

    // Service toggle
    toggleSaveService(serviceId: string): boolean {
        const current = this.savedServiceIds();
        const isSaved = current.includes(serviceId);
        let updated: string[];

        if (isSaved) {
            updated = current.filter(id => id !== serviceId);
        } else {
            updated = [...current, serviceId];
        }

        this.savedServiceIds.set(updated);
        this.saveToStorage(this.SRV_SAVED_KEY, updated);
        return !isSaved;
    }

    isServiceSaved(serviceId: string): boolean {
        return this.savedServiceIds().includes(serviceId);
    }
}
