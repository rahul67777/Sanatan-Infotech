import { Injectable, signal, computed } from '@angular/core';

export type Language = 'en' | 'hi';

@Injectable({
    providedIn: 'root'
})
export class LanguageService {
    private readonly LANG_KEY = 'sanatan_infotech_lang';

    // Signal for current language
    currentLang = signal<Language>(this.getInitialLanguage());

    // Dictionary of translations
    private translations: Record<Language, Record<string, string>> = {
        en: {
            // Navigation
            'nav.home': 'Home',
            'nav.store': 'Store',
            'nav.services': 'Services',
            'nav.saved': 'Saved',

            // Header & Brand
            'brand.name': 'Sanatan Infotech',
            'brand.tagline': 'Your Trusted Digital Powerhouse',
            'brand.location': 'Khargone, Madhya Pradesh',
            'brand.addressShort': 'Bus Stand Road, Khargone',
            'brand.fullAddress': 'Sanatan Infotech, Near Bus Stand, Main Market, Khargone, M.P. - 451001',
            'header.callUs': 'Call Store',
            'header.whatsapp': 'WhatsApp',
            'header.langBtn': 'हिन्दी',

            // Hero / Home
            'home.heroTitle': 'Your Trusted Digital & Tech Partner in Khargone',
            'home.heroSubtitle': 'High-Performance Laptops, CCTV Security Systems, Commercial Printers & Expert Repair Services under one roof.',
            'home.exploreStore': 'Browse Store',
            'home.bookSupport': 'Book Service',
            'home.quickServices': 'Quick Actions',
            'home.featuredProducts': 'Featured Hardware & Gadgets',
            'home.popularCategories': 'Shop By Category',
            'home.latestOffers': 'Exclusive Store Deals',
            'home.trustTitle': 'Why Khargone Trusts Sanatan Infotech',
            'home.trustSubtitle': 'Serving local businesses, schools, offices, and home users with 100% genuine tech products & fast on-site support.',
            'home.trustPoint1': 'Genuine Warranty Products',
            'home.trustPoint1Sub': 'Authorized sales and certified warranty assistance',
            'home.trustPoint2': 'On-Site Technical Support',
            'home.trustPoint2Sub': 'Quick home & office technician service in Khargone',
            'home.trustPoint3': 'Best Price Guarantee',
            'home.trustPoint3Sub': 'Transparent, competitive pricing on all electronics',
            'home.trustPoint4': 'After-Sales Care',
            'home.trustPoint4Sub': 'Dedicated support and genuine spare replacements',
            'home.viewAll': 'View All',
            'home.contactBannerTitle': 'Need Urgent Repair or CCTV Consultation?',
            'home.contactBannerSub': 'Speak directly to our expert technical team in Khargone.',
            'home.callNow': 'Call +91 98930 00000',

            // Categories
            'cat.all': 'All Products',
            'cat.computers': 'Computers & PCs',
            'cat.laptops': 'Laptops',
            'cat.printers': 'Printers',
            'cat.printing-machines': 'Printing Machines',
            'cat.cctv': 'CCTV Security',
            'cat.gadgets': 'Smart Gadgets',
            'cat.accessories': 'Accessories',

            // Store
            'store.title': 'Sanatan Tech Store',
            'store.subtitle': 'Explore premium hardware, CCTV systems, and office electronics',
            'store.searchPlaceholder': 'Search laptops, CCTV, printers, gadgets...',
            'store.filterAll': 'All',
            'store.inStock': 'In Stock',
            'store.preOrder': 'Order on Request',
            'store.off': 'OFF',
            'store.quickEnquire': 'Quick Enquiry',
            'store.save': 'Save',
            'store.saved': 'Saved',
            'store.specifications': 'Key Specifications',
            'store.warrantyInfo': 'Warranty & Service',
            'store.noResults': 'No matching products found',
            'store.noResultsSub': 'Try altering your search keywords or category filters.',
            'store.resetFilters': 'Reset Search',
            'store.itemDetails': 'Product Overview',
            'store.brand': 'Brand',
            'store.category': 'Category',
            'store.reviews': 'ratings',

            // Services
            'services.title': 'Technical & Engineering Services',
            'services.subtitle': 'Professional installation, chip-level repair, network & CCTV setup in Khargone',
            'services.bookService': 'Schedule Service',
            'services.estimatedTime': 'Turnaround',
            'services.highlights': 'Included Features',
            'services.whyPartner': 'Your Trusted Technology Partner',
            'services.whyPartnerDesc': 'We deliver professional, trustworthy, and efficient technical services with certified engineers.',
            'services.onsiteVisit': 'Doorstep Support in Khargone',

            // Saved
            'saved.title': 'Saved Favourites',
            'saved.subtitle': 'Your bookmarked products and technical services',
            'saved.productsTab': 'Saved Products',
            'saved.servicesTab': 'Saved Services',
            'saved.emptyTitle': 'Your wishlist is empty',
            'saved.emptySub': 'Tap the heart icon on any product or service card to save it for quick access later.',
            'saved.exploreProductsBtn': 'Browse Tech Store',
            'saved.exploreServicesBtn': 'Explore Services',
            'saved.remove': 'Remove',

            // Enquiry Modal
            'enquiry.title': 'Quick Product / Service Enquiry',
            'enquiry.subtitle': 'Get instant pricing details and availability from Sanatan Infotech Khargone.',
            'enquiry.nameLabel': 'Full Name',
            'enquiry.namePlaceholder': 'Enter your full name',
            'enquiry.phoneLabel': 'Phone / WhatsApp Number',
            'enquiry.phonePlaceholder': 'e.g. 98260XXXXX',
            'enquiry.locationLabel': 'Locality / Address in Khargone',
            'enquiry.locationPlaceholder': 'e.g. Anand Nagar, Khargone',
            'enquiry.notesLabel': 'Requirement Details',
            'enquiry.notesPlaceholder': 'Describe model, quantity or issue details...',
            'enquiry.submitWhatsapp': 'Enquire via WhatsApp',
            'enquiry.submitCall': 'Call Store Directly',
            'enquiry.successToast': 'Enquiry logged! Connecting you via WhatsApp...'
        },
        hi: {
            // Navigation
            'nav.home': 'होम',
            'nav.store': 'स्टोर',
            'nav.services': 'सेवाएं',
            'nav.saved': 'सेव्ड',

            // Header & Brand
            'brand.name': 'सनातन इन्फोटेक',
            'brand.tagline': 'आपका विश्वसनीय डिजिटल पावरहाउस',
            'brand.location': 'खरगोन, मध्य प्रदेश',
            'brand.addressShort': 'बस स्टैंड रोड, खरगोन',
            'brand.fullAddress': 'सनातन इन्फोटेक, बस स्टैंड के पास, मुख्य बाजार, खरगोन, म.प्र. - 451001',
            'header.callUs': 'कॉल करें',
            'header.whatsapp': 'व्हाट्सएप',
            'header.langBtn': 'English',

            // Hero / Home
            'home.heroTitle': 'खरगोन में आपका विश्वसनीय डिजिटल और टेक पार्टनर',
            'home.heroSubtitle': 'प्रीमियम लैपटॉप, सीसीटीवी सुरक्षा सिस्टम, कमर्शियल प्रिंटर और विशेषज्ञ मरम्मत सेवाएं एक ही छत के नीचे।',
            'home.exploreStore': 'स्टोर देखें',
            'home.bookSupport': 'सेवा बुक करें',
            'home.quickServices': 'त्वरित सेवाएं',
            'home.featuredProducts': 'प्रमुख हार्डवेयर और गैजेट्स',
            'home.popularCategories': 'श्रेणी अनुसार खरीदें',
            'home.latestOffers': 'विशेष स्टोर ऑफर',
            'home.trustTitle': 'खरगोन सनातन इन्फोटेक पर भरोसा क्यों करता है',
            'home.trustSubtitle': '100% असली टेक उत्पादों और तेज़ ऑन-साइट सहायता के साथ स्थानीय व्यवसायों, स्कूलों, कार्यालयों और होम उपयोगकर्ताओं की सेवा करना।',
            'home.trustPoint1': 'असली वारंटी उत्पाद',
            'home.trustPoint1Sub': 'अधिकृत बिक्री और प्रमाणित वारंटी सहायता',
            'home.trustPoint2': 'ऑन-साइट तकनीकी सहायता',
            'home.trustPoint2Sub': 'खरगोन में त्वरित होम और ऑफिस तकनीशियन सेवा',
            'home.trustPoint3': 'सर्वोत्तम मूल्य गारंटी',
            'home.trustPoint3Sub': 'सभी इलेक्ट्रॉनिक्स पर पारदर्शी, प्रतिस्पर्धी मूल्य निर्धारण',
            'home.trustPoint4': 'बिक्री के बाद की देखभाल',
            'home.trustPoint4Sub': 'समर्पित सहायता और असली स्पेयर पार्ट्स',
            'home.viewAll': 'सभी देखें',
            'home.contactBannerTitle': 'तत्काल मरम्मत या सीसीटीवी परामर्श की आवश्यकता है?',
            'home.contactBannerSub': 'खरगोन में हमारी विशेषज्ञ तकनीकी टीम से सीधे बात करें।',
            'home.callNow': 'कॉल करें +91 98930 00000',

            // Categories
            'cat.all': 'सभी उत्पाद',
            'cat.computers': 'कंप्यूटर और पीसी',
            'cat.laptops': 'लैपटॉप',
            'cat.printers': 'प्रिंटर',
            'cat.printing-machines': 'प्रिंटिंग मशीनें',
            'cat.cctv': 'सीसीटीवी सुरक्षा',
            'cat.gadgets': 'स्मार्ट गैजेट्स',
            'cat.accessories': 'एक्सेसरीज',

            // Store
            'store.title': 'सनातन टेक स्टोर',
            'store.subtitle': 'प्रीमियम हार्डवेयर, सीसीटीवी सिस्टम और ऑफिस इलेक्ट्रॉनिक्स खोजें',
            'store.searchPlaceholder': 'लैपटॉप, सीसीटीवी, प्रिंटर, गैजेट्स खोजें...',
            'store.filterAll': 'सभी',
            'store.inStock': 'स्टॉक में उपलब्ध',
            'store.preOrder': 'अनुरोध पर ऑर्डर करें',
            'store.off': 'छूट',
            'store.quickEnquire': 'त्वरित पूछताछ',
            'store.save': 'सेव करें',
            'store.saved': 'सेव किया',
            'store.specifications': 'मुख्य विशेषताएं',
            'store.warrantyInfo': 'वारंटी और सेवा',
            'store.noResults': 'कोई मेल खाते उत्पाद नहीं मिले',
            'store.noResultsSub': 'कृपया अपने खोज शब्दों या श्रेणी फ़िल्टर को बदलने का प्रयास करें।',
            'store.resetFilters': 'फ़िल्टर रीसेट करें',
            'store.itemDetails': 'उत्पाद विवरण',
            'store.brand': 'ब्रांड',
            'store.category': 'श्रेणी',
            'store.reviews': 'रेटिंग्स',

            // Services
            'services.title': 'तकनीकी और इंजीनियरिंग सेवाएं',
            'services.subtitle': 'खरगोन में पेशेवर इंस्टालेशन, चिप-लेवल रिपेयर, नेटवर्क और सीसीटीवी सेटअप',
            'services.bookService': 'सेवा बुक करें',
            'services.estimatedTime': 'अनुमानित समय',
            'services.highlights': 'शामिल विशेषताएं',
            'services.whyPartner': 'आपका विश्वसनीय तकनीक पार्टनर',
            'services.whyPartnerDesc': 'हम प्रमाणित इंजीनियरों के साथ पेशेवर, भरोसेमंद और कुशल तकनीकी सेवाएं प्रदान करते हैं।',
            'services.onsiteVisit': 'खरगोन में डोरस्टेप सहायता',

            // Saved
            'saved.title': 'सेव किए गए पसंदीदा',
            'saved.subtitle': 'आपके बुकमार्क किए गए उत्पाद और तकनीकी सेवाएं',
            'saved.productsTab': 'सेव उत्पाद',
            'saved.servicesTab': 'सेव सेवाएं',
            'saved.emptyTitle': 'आपकी विशलिस्ट खाली है',
            'saved.emptySub': 'बाद में त्वरित पहुंच के लिए किसी भी उत्पाद या सेवा कार्ड पर दिल के आइकन पर टैप करें।',
            'saved.exploreProductsBtn': 'टेक स्टोर देखें',
            'saved.exploreServicesBtn': 'सेवाएं देखें',
            'saved.remove': 'हटाएं',

            // Enquiry Modal
            'enquiry.title': 'त्वरित उत्पाद / सेवा पूछताछ',
            'enquiry.subtitle': 'सनातन इन्फोटेक खरगोन से तुरंत मूल्य निर्धारण विवरण और उपलब्धता प्राप्त करें।',
            'enquiry.nameLabel': 'पूरा नाम',
            'enquiry.namePlaceholder': 'अपना पूरा नाम दर्ज करें',
            'enquiry.phoneLabel': 'फोन / व्हाट्सएप नंबर',
            'enquiry.phonePlaceholder': 'उदा. 98260XXXXX',
            'enquiry.locationLabel': 'खरगोन में पता / क्षेत्र',
            'enquiry.locationPlaceholder': 'उदा. आनंद नगर, खरगोन',
            'enquiry.notesLabel': 'आवश्यकता विवरण',
            'enquiry.notesPlaceholder': 'मॉडल, मात्रा या समस्या का विवरण लिखें...',
            'enquiry.submitWhatsapp': 'व्हाट्सएप पर पूछताछ करें',
            'enquiry.submitCall': 'स्टोर पर सीधे कॉल करें',
            'enquiry.successToast': 'पूछताछ दर्ज की गई! आपको व्हाट्सएप के माध्यम से जोड़ा जा रहा है...'
        }
    };

    private getInitialLanguage(): Language {
        const saved = localStorage.getItem(this.LANG_KEY) as Language;
        if (saved === 'en' || saved === 'hi') {
            return saved;
        }
        return 'en';
    }

    // Toggle language
    toggleLanguage() {
        const nextLang: Language = this.currentLang() === 'en' ? 'hi' : 'en';
        this.setLanguage(nextLang);
    }

    setLanguage(lang: Language) {
        this.currentLang.set(lang);
        localStorage.setItem(this.LANG_KEY, lang);
    }

    // Helper method to get translated text by key
    t(key: string): string {
        const lang = this.currentLang();
        return this.translations[lang]?.[key] || this.translations['en']?.[key] || key;
    }

    getLocalized<T>(obj: Record<Language, T> | { en: T; hi: T }): T {
        if (!obj) return '' as unknown as T;
        const lang = this.currentLang();
        return obj[lang] ?? obj['en'];
    }

    getLocalizedArray<T>(obj: Record<Language, T[]> | { en: T[]; hi: T[] }): T[] {
        if (!obj) return [];
        const lang = this.currentLang();
        return obj[lang] ?? obj['en'] ?? [];
    }
}

