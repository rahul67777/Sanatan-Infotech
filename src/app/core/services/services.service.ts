import { Injectable, signal, computed } from '@angular/core';
import { ServiceItem } from '../models/service.model';

@Injectable({
    providedIn: 'root'
})
export class ServicesService {
    private readonly servicesListSignal = signal<ServiceItem[]>([
        {
            id: 'srv-comp-support',
            title: {
                en: 'Computer & Laptop Support',
                hi: 'कंप्यूटर और लैपटॉप सपोर्ट'
            },
            icon: 'laptop-outline',
            category: 'computer',
            popular: true,
            badge: { en: 'Most Requested', hi: 'सर्वाधिक लोकप्रिय' },
            shortDesc: {
                en: 'Comprehensive diagnostics, Windows OS installation, virus removal, thermal repasting & motherboard chip-level repair in Khargone.',
                hi: 'खरगोन में व्यापक डायग्नोस्टिक्स, विंडोज ओएस इंस्टालेशन, वायरस रिमूवल, थर्मल रीपेस्टिंग और मदरबोर्ड चिप-लेवल मरम्मत।'
            },
            fullDesc: {
                en: 'Our certified computer engineers diagnose slow boot times, blue screen errors, display flickers, charging port issues, and liquid damage. We provide genuine replacement parts (SSDs, RAM, Displays, Keyboards, Batteries) with official warranty.',
                hi: 'हमारे प्रमाणित कंप्यूटर इंजीनियर धीमे बूट समय, ब्लू स्क्रीन त्रुटियों, डिस्प्ले समस्याओं और लिक्विड क्षति का निदान करते हैं। हम आधिकारिक वारंटी के साथ असली स्पेयर पार्ट्स (एसएसडी, रैम, डिस्प्ले, बैटरी) प्रदान करते हैं।'
            },
            turnaroundTime: {
                en: 'Same Day / 24 Hours',
                hi: 'समान दिन / 24 घंटे'
            },
            features: {
                en: ['SSD Speed Upgrade & OS Clone', 'Motherboard Chip-Level Repair', 'Laptop Screen & Hinge Replacement', 'Thermal Cleaning & Fan Servicing'],
                hi: ['एसएसडी स्पीड अपग्रेड और ओएस क्लोन', 'मदरबोर्ड चिप-लेवल रिपेयर', 'लैपटॉप स्क्रीन और हिंज रिप्लेसमेंट', 'थर्मल क्लीनिंग और फैन सर्विसिंग']
            }
        },
        {
            id: 'srv-cctv-install',
            title: {
                en: 'CCTV Installation & Support',
                hi: 'सीसीटीवी इंस्टालेशन और सपोर्ट'
            },
            icon: 'videocam-outline',
            category: 'cctv',
            popular: true,
            badge: { en: 'On-Site Khargone', hi: 'ऑन-साइट खरगोन' },
            shortDesc: {
                en: 'End-to-end security camera installation, DVR/NVR configuration, wiring, line testing & remote mobile view setup.',
                hi: 'एंड-टू-एंड सुरक्षा कैमरा इंस्टालेशन, डीवीआर/एनवीआर कॉन्फ़िगरेशन, वायरिंग और रिमोट मोबाइल व्यू सेटअप।'
            },
            fullDesc: {
                en: 'Secure your residence, shop, showroom, or farm house with high-definition CCTV systems. We offer complete wiring, conduit fitting, mobile remote viewing on Android & iPhone, hard drive recovery, and annual camera maintenance.',
                hi: 'अपने निवास, दुकान, शोरूम या फार्म हाउस को हाई-डेफिनिशन सीसीटीवी सिस्टम से सुरक्षित करें। हम संपूर्ण वायरिंग, एंड्रॉइड और आईफोन पर मोबाइल व्यू और रखरखाव की पेशकश करते हैं।'
            },
            turnaroundTime: {
                en: '1 - 2 Days',
                hi: '1 - 2 दिन'
            },
            features: {
                en: ['4/8/16 Channel DVR & NVR Setup', 'IP Camera & Wi-Fi PTZ Setup', 'Smartphone Live View Configuration', 'Hidden Wiring & Pipe Fitting'],
                hi: ['4/8/16 चैनल डीवीआर और एनवीआर सेटअप', 'आईपी कैमरा और वाई-फाई पीटीजेड सेटअप', 'स्मार्टफोन लाइव व्यू कॉन्फ़िगरेशन', 'हिडन वायरिंग और पाइप फिटिंग']
            }
        },
        {
            id: 'srv-printer-care',
            title: {
                en: 'Printer Services & Refilling',
                hi: 'प्रिंटर सेवाएं और रीफिलिंग'
            },
            icon: 'print-outline',
            category: 'printer',
            popular: true,
            badge: { en: 'Quick Refill', hi: 'त्वरित रीफिल' },
            shortDesc: {
                en: 'Ink Tank & Laser Printer repair, head cleaning, paper jam fixes, toner refill & roller cartridge servicing.',
                hi: 'इंक टैंक और लेजर प्रिंटर मरम्मत, हेड क्लीनिंग, पेपर जैम फिक्स, टोनर रीफिल और कार्ट्रिज सर्विसिंग।'
            },
            fullDesc: {
                en: 'Fast repair and servicing for Epson, Canon, HP, Brother, and Konica Minolta printers. We handle light-fading prints, error codes, reset waste ink pads, and supply original high-grade toner powders.',
                hi: 'एप्सन, कैनन, एचपी, ब्रदर और कोनिका मिनोल्टा प्रिंटर की तेज़ मरम्मत और सर्विसिंग। हम फीके प्रिंट, एरर कोड और वेस्ट इंक पैड रीसेट का काम संभालते हैं।'
            },
            turnaroundTime: {
                en: '2 - 4 Hours',
                hi: '2 - 4 घंटे'
            },
            features: {
                en: ['InkTank Printhead Cleaning & Flushing', '12A / 88A Laser Toner Powder Refill', 'Paper Pickup Roller & Teflon Belt Change', 'Mainboard & Power Board Repair'],
                hi: ['इंकटैंक प्रिंटहेड क्लीनिंग', '12A / 88A लेजर टोनर पाउडर रीफिल', 'पेपर पिकअप रोलर और टेफ्लॉन बेल्ट चेंज', 'मेनबोर्ड रिपेयर']
            }
        },
        {
            id: 'srv-tech-consult',
            title: {
                en: 'Technical Consultation',
                hi: 'तकनीकी परामर्श'
            },
            icon: 'bulb-outline',
            category: 'consulting',
            popular: false,
            badge: { en: 'Expert Advice', hi: 'विशेषज्ञ सलाह' },
            shortDesc: {
                en: 'Custom PC build guidance, office IT networking setup, biometric attendance machine integration & tech budget planning.',
                hi: 'कस्टम पीसी बिल्ड मार्गदर्शन, ऑफिस आईटी नेटवर्किंग सेटअप, बायोमेट्रिक अटेंडेंस मशीन इंटीग्रेशन और टेक बजट प्लानिंग।'
            },
            fullDesc: {
                en: 'Planning to set up a new coaching institute, school computer lab, advocate chamber, or digital studio in Khargone? Consult with Sanatan Infotech experts to choose the most cost-effective hardware, backup UPS, and software stack.',
                hi: 'खरगोन में नया कोचिंग संस्थान, स्कूल कंप्यूटर लैब या डिजिटल स्टूडियो स्थापित करने की योजना बना रहे हैं? सबसे किफायती हार्डवेयर और बैकअप चुनने के लिए हमारे विशेषज्ञों से परामर्श लें।'
            },
            turnaroundTime: {
                en: 'Instant Consultation',
                hi: 'तत्काल परामर्श'
            },
            features: {
                en: ['School / Office Lab Setup Planning', 'UPS & Solar Power Load Calculation', 'Custom Gaming / Workstation PC Quotes', 'POS Billing Hardware Consultation'],
                hi: ['स्कूल / ऑफिस लैब सेटअप प्लानिंग', 'यूपीएस लोड गणना', 'कस्टम गेमिंग / वर्कस्टेशन पीसी कोट्स', 'पीओएस बिलिंग हार्डवेयर कंसल्टेशन']
            }
        },
        {
            id: 'srv-device-install',
            title: {
                en: 'Device Installation & Networking',
                hi: 'डिवाइस इंस्टालेशन और नेटवर्किंग'
            },
            icon: 'construct-outline',
            category: 'installation',
            popular: false,
            badge: { en: 'Doorstep Delivery', hi: 'डोरस्टेप डिलीवरी' },
            shortDesc: {
                en: 'Wi-Fi Fiber router setup, LAN cabling, smart TV wall mounting, barcode scanner & POS machine setup.',
                hi: 'वाई-फाई फाइबर राउटर सेटअप, लैन केबलिंग, स्मार्ट टीवी वॉल माउंटिंग, बारकोड स्कैनर और पीओएस मशीन सेटअप।'
            },
            fullDesc: {
                en: 'Professional device setup at your home or office. We crimp CAT6 LAN cables, setup switch boards, extend Wi-Fi range across multi-story buildings, and connect wireless printers across your local network.',
                hi: 'आपके घर या कार्यालय में पेशेवर डिवाइस सेटअप। हम CAT6 लैन केबलिंग करते हैं, वाई-फाई रेंज बढ़ाते हैं और वायरलेस प्रिंटर कनेक्ट करते हैं।'
            },
            turnaroundTime: {
                en: 'Same Day Service',
                hi: 'समान दिन सेवा'
            },
            features: {
                en: ['CAT6 LAN Crimping & Cable Trunking', 'Wi-Fi Extender & Mesh Network Setup', 'Network Printer & File Sharing Setup', 'Biometric & Smart Lock Installation'],
                hi: ['CAT6 लैन केबलिंग', 'वाई-फाई एक्सटेंडर और मेश नेटवर्क', 'नेटवर्क प्रिंटर और फ़ाइल शेयरिंग', 'बायोमेट्रिक और स्मार्ट लॉक इंस्टालेशन']
            }
        },
        {
            id: 'srv-repair-maint',
            title: {
                en: 'Repair & Maintenance (AMC)',
                hi: 'मरम्मत और रखरखाव (एएमसी)'
            },
            icon: 'hardware-chip-outline',
            category: 'repair',
            popular: true,
            badge: { en: 'Annual Maintenance', hi: 'वार्षिक रखरखाव' },
            shortDesc: {
                en: 'Annual Maintenance Contracts (AMC) for offices, commercial computer servicing, component-level soldering & dust cleanups.',
                hi: 'कार्यालयों के लिए वार्षिक रखरखाव अनुबंध (एएमसी), कमर्शियल कंप्यूटर सर्विसिंग और कंपोनेंट-लेवल मरम्मत।'
            },
            fullDesc: {
                en: 'Ensure zero downtime for your business. Sanatan Infotech AMC plans cover regular preventative maintenance visits, virus protection updates, dust removal, and priority repair callouts for all your office PCs and printers.',
                hi: 'अपने व्यवसाय के लिए शून्य डाउनटाइम सुनिश्चित करें। सनातन इन्फोटेक एएमसी प्लान नियमित रखरखाव और प्राथमिकता मरम्मत की गारंटी देते हैं।'
            },
            turnaroundTime: {
                en: 'Scheduled AMC Visits',
                hi: 'अनुसूचित एएमसी विजिट'
            },
            features: {
                en: ['Quarterly Hardware Maintenance Visits', 'Antivirus & Firewall Security Updates', 'Zero Downtime Backup Equipment', 'Discounted Spare Parts Replacement'],
                hi: ['त्रैमासिक हार्डवेयर रखरखाव विजिट', 'एंटीवायरस और फ़ायरवॉल सुरक्षा अपडेट', 'शून्य डाउनटाइम बैकअप उपकरण', 'रियायती स्पेयर पार्ट्स']
            }
        },
        {
            id: 'srv-after-sales',
            title: {
                en: 'After-Sales & Warranty Support',
                hi: 'बिक्री के बाद सहायता और वारंटी'
            },
            icon: 'shield-checkmark-outline',
            category: 'support',
            popular: false,
            badge: { en: 'Hassle Free Claims', hi: 'परेशानी मुक्त क्लेम' },
            shortDesc: {
                en: 'Complete RMA support, official manufacturer warranty claim assistance, standby device loaning & spare part replacement.',
                hi: 'संपूर्ण RMA सहायता, आधिकारिक निर्माता वारंटी क्लेम सहायता, स्टैंडबाय डिवाइस और स्पेयर पार्ट रिप्लेसमेंट।'
            },
            fullDesc: {
                en: 'Never worry about complicated manufacturer warranty claims. We collect your defective HP, Dell, Canon, Epson, or Hikvision products under warranty, handle company RMA dispatches, and provide temporary standby hardware.',
                hi: 'जटिल निर्माता वारंटी क्लेम के बारे में चिंता न करें। हम वारंटी के तहत आपके दोषपूर्ण उत्पादों को संभालते हैं और कंपनी आरएमए डिस्पैच को प्रोसेस करते हैं।'
            },
            turnaroundTime: {
                en: 'Prompt Warranty Claim',
                hi: 'त्वरित वारंटी क्लेम'
            },
            features: {
                en: ['Official Brand Warranty Processing', 'Standby Printer / Laptop Facility', 'Genuine Spare Part Sourcing', 'Transparent Claim Status Updates'],
                hi: ['आधिकारिक ब्रांड वारंटी प्रोसेसिंग', 'स्टैंडबाय प्रिंटर / लैपटॉप सुविधा', 'असली स्पेयर पार्ट्स सोर्सिंग', 'पारदर्शी क्लेम स्टेटस']
            }
        }
    ]);

    readonly services = this.servicesListSignal.asReadonly();

    readonly popularServices = computed(() =>
        this.servicesListSignal().filter(s => s.popular)
    );

    getServiceById(id: string): ServiceItem | undefined {
        return this.servicesListSignal().find(s => s.id === id);
    }
}
