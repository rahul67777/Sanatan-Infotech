import { LocalizedList, LocalizedText } from './product.model';

export interface ServiceItem {
    id: string;
    title: LocalizedText;
    icon: string;
    category: string;
    shortDesc: LocalizedText;
    fullDesc: LocalizedText;
    turnaroundTime: LocalizedText;
    features: LocalizedList;
    badge?: LocalizedText;
    popular?: boolean;
}
