import { Injectable, signal, computed } from '@angular/core';
import { Product, ProductCategory } from '../models/product.model';

@Injectable({
    providedIn: 'root'
})
export class ProductService {
    private readonly productsSignal = signal<Product[]>([
        {
            id: 'prod-lap-1',
            name: {
                en: 'HP Pavilion 15 (Intel Core i5 13th Gen, 16GB RAM, 512GB SSD, Win 11)',
                hi: 'एचपी पैवेलियन 15 (इंटेल कोर i5 13th जेन, 16GB रैम, 512GB एसएसडी)'
            },
            category: 'laptops',
            brand: 'HP',
            price: 58990,
            originalPrice: 67990,
            discountBadge: '13% OFF',
            rating: 4.8,
            reviewsCount: 42,
            image: 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&w=800&q=80',
            badge: { en: 'Best Seller in Khargone', hi: 'खरगोन में बेस्ट सेलर' },
            inStock: true,
            featured: true,
            isOffer: true,
            description: {
                en: 'High performance laptop designed for power users, students, and office professionals in Khargone. Features anti-glare FHD IPS display and fast charging.',
                hi: 'खरगोन में पावर यूजर्स, छात्रों और ऑफिस प्रोफेशनल्स के लिए उच्च प्रदर्शन वाला लैपटॉप। एंटी-ग्लेयर एफएचडी आईपीएस डिस्प्ले।'
            },
            specs: {
                en: ['13th Gen Intel Core i5-1335U', '16GB DDR4 RAM', '512GB NVMe M.2 SSD', '15.6" Full HD Anti-Glare', 'Backlit Keyboard & B&O Audio'],
                hi: ['13वां जेन इंटेल कोर i5-1335U', '16GB DDR4 रैम', '512GB NVMe M.2 एसएसडी', '15.6" फुल एचडी एंटी-ग्लेयर', 'बैकलिट कीबोर्ड और B&O ऑडियो']
            },
            warranty: {
                en: '1 Year HP Onsite Warranty + Free Sanatan Service Support',
                hi: '1 वर्ष एचपी ऑनसाइट वारंटी + मुफ्त सनातन सर्विस सपोर्ट'
            }
        },
        {
            id: 'prod-lap-2',
            name: {
                en: 'Dell Vostro 3520 Laptop (Intel Core i3 12th Gen, 8GB RAM, 512GB SSD)',
                hi: 'डेल वोस्ट्रो 3520 लैपटॉप (इंटेल कोर i3 12th जेन, 8GB रैम, 512GB एसएसडी)'
            },
            category: 'laptops',
            brand: 'Dell',
            price: 36990,
            originalPrice: 42990,
            discountBadge: '14% OFF',
            rating: 4.6,
            reviewsCount: 38,
            image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=800&q=80',
            badge: { en: 'Popular Choice', hi: 'लोकप्रिय पसंद' },
            inStock: true,
            featured: true,
            isOffer: false,
            description: {
                en: 'Reliable business laptop with sturdy build quality, spill-resistant keyboard, and fast SSD boot times for everyday work.',
                hi: 'मजबूत बिल्ड क्वालिटी, स्पिल-रेसिस्टेंट कीबोर्ड और रोज़मर्रा के काम के लिए फास्ट एसएसडी के साथ विश्वसनीय बिजनेस लैपटॉप।'
            },
            specs: {
                en: ['12th Gen Intel Core i3-1215U', '8GB DDR4 RAM (Expandable)', '512GB NVMe SSD', '15.6" FHD 120Hz Display', 'Ubuntu / Windows 11 Ready'],
                hi: ['12वां जेन इंटेल कोर i3-1215U', '8GB DDR4 रैम', '512GB NVMe एसएसडी', '15.6" एफएचडी 120Hz डिस्प्ले', 'विंडोज 11 रेडी']
            },
            warranty: {
                en: '1 Year Dell Domestic Warranty',
                hi: '1 वर्ष डेल डोमेस्टिक वारंटी'
            }
        },
        {
            id: 'prod-cctv-1',
            name: {
                en: 'CP PLUS 4 Cam HD CCTV Security System Kit with 1TB HDD & Installation',
                hi: 'सीपी प्लस 4 कैमरा एचडी सीसीटीवी सुरक्षा सिस्टम किट (1TB एचडीडी + इंस्टालेशन)'
            },
            category: 'cctv',
            brand: 'CP PLUS',
            price: 14490,
            originalPrice: 18990,
            discountBadge: '23% OFF',
            rating: 4.9,
            reviewsCount: 65,
            image: 'https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&w=800&q=80',
            badge: { en: 'Complete Package', hi: 'संपूर्ण पैकेज' },
            inStock: true,
            featured: true,
            isOffer: true,
            description: {
                en: 'Complete home & shop surveillance setup for Khargone. Includes 2 Dome + 2 Bullet 2MP Full HD Night Vision cameras, 4 Channel DVR, 1TB Seagate Hard Drive & Sanatan installation.',
                hi: 'खरगोन के लिए संपूर्ण होम और शॉप निगरानी सेटअप। इसमें 2 डोम + 2 बुलेट 2MP नाइट विजन कैमरे, 4 चैनल डीवीआर, 1TB हार्ड ड्राइव और सनातन इंस्टालेशन शामिल हैं।'
            },
            specs: {
                en: ['4x 2MP Full HD Night Vision Cameras', '4 Channel HD DVR with Mobile View app', '1TB Surveillance Hard Disk (15 Days Record)', 'Power Supply & BNC Connectors', 'Free On-Site Setup in Khargone'],
                hi: ['4x 2MP फुल एचडी नाइट विजन कैमरा', 'मोबाइल व्यू ऐप के साथ 4 चैनल डीवीआर', '1TB सर्विलांस हार्ड डिस्क', 'पावर सप्लाई और बीएनसी कनेक्टर्स', 'खरगोन में मुफ्त ऑन-साइट सेटअप']
            },
            warranty: {
                en: '2 Years CP PLUS Warranty + 1 Year Free Onsite Sanatan Maintenance',
                hi: '2 वर्ष सीपी प्लस वारंटी + 1 वर्ष मुफ्त ऑनसाइट सनातन मेंटेनेंस'
            }
        },
        {
            id: 'prod-cctv-2',
            name: {
                en: 'Hikvision 8 Channel 3MP Smart Audio CCTV Outdoor Camera Package',
                hi: 'हिकविज़न 8 चैनल 3MP स्मार्ट ऑडियो सीसीटीवी आउटडोर कैमरा पैकेज'
            },
            category: 'cctv',
            brand: 'Hikvision',
            price: 24990,
            originalPrice: 29990,
            discountBadge: '16% OFF',
            rating: 4.9,
            reviewsCount: 29,
            image: 'https://images.unsplash.com/photo-1580894732444-8ecded7900cd?auto=format&fit=crop&w=800&q=80',
            badge: { en: 'Commercial Grade', hi: 'कमर्शियल ग्रेड' },
            inStock: true,
            featured: false,
            isOffer: true,
            description: {
                en: 'Heavy duty surveillance system ideal for offices, schools, godowns, and commercial properties in Khargone with clear night vision and audio recording.',
                hi: 'खरगोन में कार्यालयों, स्कूलों, गोदामों और वाणिज्यिक संपत्तियों के लिए नाइट विजन और ऑडियो रिकॉर्डिंग वाला हेवी ड्यूटी सर्विलांस सिस्टम।'
            },
            specs: {
                en: ['8x 3MP High Definition Cameras with Built-in Mic', '8 Channel Smart DVR with H.265+ Compression', '2TB Surveillance Hard Drive', 'Remote Smartphone Monitoring', 'Weatherproof IP67 Rating'],
                hi: ['इन-बिल्ट माइक के साथ 8x 3MP कैमरे', '8 चैनल स्मार्ट डीवीआर', '2TB सर्विलांस हार्ड ड्राइव', 'स्मार्टफोन रिमोट मॉनिटरिंग', 'वेदरप्रूफ IP67 रेटिंग']
            },
            warranty: {
                en: '2 Years Hikvision Brand Warranty',
                hi: '2 वर्ष हिकविज़न ब्रांड वारंटी'
            }
        },
        {
            id: 'prod-prn-1',
            name: {
                en: 'Epson EcoTank L3250 Wi-Fi All-in-One InkTank Printer',
                hi: 'एप्सन इकोटैंक L3250 वाई-फाई ऑल-इन-वन इंकटैंक प्रिंटर'
            },
            category: 'printers',
            brand: 'Epson',
            price: 13990,
            originalPrice: 16199,
            discountBadge: '13% OFF',
            rating: 4.7,
            reviewsCount: 51,
            image: 'https://images.unsplash.com/photo-1612815150548-99483ceb3b56?auto=format&fit=crop&w=800&q=80',
            badge: { en: 'Ultra Low Cost Print', hi: 'अल्ट्रा लो कॉस्ट प्रिंट' },
            inStock: true,
            featured: true,
            isOffer: false,
            description: {
                en: 'Wireless color printer, scanner, and copier. Yields up to 4,500 black and 7,500 color pages per ink refill. Ideal for homes, schools, and offices.',
                hi: 'वायरलेस कलर प्रिंटर, स्कैनर और कॉपीयर। प्रति इंक रीफिल 4,500 ब्लैक और 7,500 कलर पेज प्रिंट करें। घरों और ऑफिस के लिए आदर्श।'
            },
            specs: {
                en: ['Print, Scan, Copy with Wi-Fi & App Print', 'Ultra low cost per page (7 paise black)', 'High print speed up to 33 ppm', 'Borderless photo printing up to 4R', 'Original Epson Ink Bottles included'],
                hi: ['प्रिंट, स्कैन, कॉपी (वाई-फाई के साथ)', 'प्रति पेज बेहद कम लागत', '33 पेज प्रति मिनट प्रिंट स्पीड', 'बॉर्डरलेस फोटो प्रिंटिंग', 'ओरिजिनल एप्सन इंक बोतलें शामिल']
            },
            warranty: {
                en: '1 Year or 30,000 prints Epson Warranty',
                hi: '1 वर्ष या 30,000 प्रिंट एप्सन वारंटी'
            }
        },
        {
            id: 'prod-prn-2',
            name: {
                en: 'Canon Laser Shot LBP2900B Single Function Laser Printer',
                hi: 'कैनन लेजर शॉट LBP2900B सिंगल फंक्शन लेजर प्रिंटर'
            },
            category: 'printers',
            brand: 'Canon',
            price: 16890,
            originalPrice: 18990,
            discountBadge: '11% OFF',
            rating: 4.9,
            reviewsCount: 88,
            image: 'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=800&q=80',
            badge: { en: 'Office Workhorse', hi: 'कार्यालय की पहली पसंद' },
            inStock: true,
            featured: false,
            isOffer: false,
            description: {
                en: 'The gold standard monochrome laser printer for MP Online centers, advocate offices, and heavy daily document printing in Khargone.',
                hi: 'खरगोन में एमपी ऑनलाइन सेंटरों, वकील कार्यालयों और दैनिक भारी दस्तावेज़ प्रिंटिंग के लिए गोल्ड स्टैंडर्ड मोनोक्रोम लेजर प्रिंटर।'
            },
            specs: {
                en: ['Fast Monochrome Laser Printing (12 ppm)', 'CAPT 2.1 Technology for fast first print', 'High durability 12A compatible cartridge system', 'Compact desktop design', 'USB 2.0 High Speed Interface'],
                hi: ['फास्ट मोनोक्रोम लेजर प्रिंटिंग', 'CAPT 2.1 तकनीक', 'उच्च टिकाऊ 12A कार्ट्रिज सपोर्ट', 'कॉम्पैक्ट डेस्कटॉप डिज़ाइन', 'यूएसबी 2.0 हाई स्पीड']
            },
            warranty: {
                en: '1 Year Canon India Warranty',
                hi: '1 वर्ष कैनन इंडिया वारंटी'
            }
        },
        {
            id: 'prod-pm-1',
            name: {
                en: 'Konica Minolta Bizhub Heavy Duty Commercial Copier & Printer',
                hi: 'कोनिका मिनोल्टा बिजहब हेवी ड्यूटी कमर्शियल कॉपियर और प्रिंटर'
            },
            category: 'printing-machines',
            brand: 'Konica Minolta',
            price: 185000,
            originalPrice: 210000,
            discountBadge: '12% OFF',
            rating: 5.0,
            reviewsCount: 14,
            image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=800&q=80',
            badge: { en: 'Commercial Heavy Duty', hi: 'कमर्शियल हेवी ड्यूटी' },
            inStock: true,
            featured: true,
            isOffer: true,
            description: {
                en: 'Commercial multi-function printing press machine for photocopier shops, schools, and large enterprises. Supports A3/A4 duplex scanning & high-speed copying.',
                hi: 'फोटोकॉपी दुकानों, स्कूलों और बड़े उद्यमों के लिए कमर्शियल मल्टी-फंक्शन प्रिंटिंग मशीन। A3/A4 ड्युप्लेक्स स्कैनिंग का समर्थन करती है।'
            },
            specs: {
                en: ['A3/A4 Color & Monochrome High Speed Copying', 'Duplex Automatic Document Feeder (ADAF)', 'Network Printing & Cloud Scan', 'Heavy duty duty-cycle up to 50,000 pages/mo', 'Includes Onsite Engineering setup by Sanatan'],
                hi: ['A3/A4 कलर और मोनोक्रोम हाई स्पीड कॉपी', 'ड्युप्लेक्स ऑटोमैटिक डॉक्यूमेंट फीडर', 'नेटवर्क प्रिंटिंग और क्लाउड स्कैन', 'सनातन द्वारा ऑनसाइट इंजीनियरिंग सेटअप शामिल']
            },
            warranty: {
                en: '1 Year Comprehensive Onsite Warranty + AMC Options available',
                hi: '1 वर्ष व्यापक ऑनसाइट वारंटी + एएमसी विकल्प उपलब्ध'
            }
        },
        {
            id: 'prod-pc-1',
            name: {
                en: 'Sanatan Pro Desk i7 Custom PC (16GB RAM, 1TB SSD, 4GB Graphics)',
                hi: 'सनातन प्रो डेस्क i7 कस्टम पीसी (16GB रैम, 1TB एसएसडी, 4GB ग्राफिक्स)'
            },
            category: 'computers',
            brand: 'Sanatan Custom Build',
            price: 48500,
            originalPrice: 55000,
            discountBadge: '11% OFF',
            rating: 4.9,
            reviewsCount: 31,
            image: 'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&w=800&q=80',
            badge: { en: 'Assembled Power PC', hi: 'असमब्ल्ड पावर पीसी' },
            inStock: true,
            featured: true,
            isOffer: false,
            description: {
                en: 'Custom assembled desktop workstation for AutoCAD, video editing, billing, and high-performance multi-tasking. Assembled with original branded components.',
                hi: 'ऑटोकैड, वीडियो एडिटिंग, बिलिंग और हाई-परफॉर्मेंस मल्टी-टास्किंग के लिए कस्टम असेंबल डेस्कटॉप वर्कस्टेशन।'
            },
            specs: {
                en: ['Intel Core i7 High Performance Processor', '16GB DDR4 High-Speed RAM', '1TB M.2 NVMe Superfast SSD', 'NVIDIA GeForce GT 1030 4GB Dedicated VRAM', 'RGB Gaming Cabinet & 500W Bronze PSU'],
                hi: ['इंटेल कोर i7 हाई परफॉर्मेंस प्रोसेसर', '16GB DDR4 रैम', '1TB M.2 NVMe सुपरफास्ट एसएसडी', '4GB समर्पित ग्राफिक्स कार्ड', 'आरजीबी कैबिनेट और 500W पावर सप्लाई']
            },
            warranty: {
                en: '3 Years Component Warranty + 1 Year Free Labor Service',
                hi: '3 वर्ष कॉम्पोनेंट वारंटी + 1 वर्ष मुफ्त लेबर सेवा'
            }
        },
        {
            id: 'prod-gad-1',
            name: {
                en: 'TP-Link Archer AX12 Wi-Fi 6 Dual-Band Gigabit Router',
                hi: 'टीपी-लिंक आर्चर AX12 वाई-फाई 6 डुअल-बैंड गीगाबिट राउटर'
            },
            category: 'gadgets',
            brand: 'TP-Link',
            price: 2990,
            originalPrice: 3999,
            discountBadge: '25% OFF',
            rating: 4.8,
            reviewsCount: 45,
            image: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=800&q=80',
            badge: { en: 'Ultra Fast Wi-Fi 6', hi: 'अल्ट्रा फास्ट वाई-फाई 6' },
            inStock: true,
            featured: false,
            isOffer: true,
            description: {
                en: 'Next-generation Wi-Fi 6 router providing up to 1.5 Gbps speed, wider coverage with 4 external antennas, and seamless multiple device streaming.',
                hi: 'नेक्स्ट-जनरेशन वाई-फाई 6 राउटर 1.5 Gbps तक की गति, 4 एक्सटर्नल एंटेना के साथ व्यापक कवरेज और कई डिवाइसों को सुचारू कनेक्टिविटी प्रदान करता है।'
            },
            specs: {
                en: ['Wi-Fi 6 Speed up to 1500 Mbps', '4 High Gain Antennas with Beamforming', 'Gigabit WAN/LAN Ports for Fiber Internet', 'Target Wake Time reduces device power consumption', 'Easy setup via Tether App'],
                hi: ['1500 Mbps तक वाई-फाई 6 स्पीड', 'बीमफॉर्मिंग के साथ 4 हाई गेन एंटेना', 'फाइबर इंटरनेट के लिए गीगाबिट पोर्ट', 'टैथर ऐप के माध्यम से आसान सेटअप']
            },
            warranty: {
                en: '3 Years TP-Link Replacement Warranty',
                hi: '3 वर्ष टीपी-लिंक रिप्लेसमेंट वारंटी'
            }
        },
        {
            id: 'prod-acc-1',
            name: {
                en: 'Logitech MK270 Wireless Keyboard & Mouse Combo',
                hi: 'लॉजिटेक MK270 वायरलेस कीबोर्ड और माउस कॉम्बो'
            },
            category: 'accessories',
            brand: 'Logitech',
            price: 1599,
            originalPrice: 1995,
            discountBadge: '20% OFF',
            rating: 4.7,
            reviewsCount: 94,
            image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=800&q=80',
            badge: { en: 'Long Battery Life', hi: 'लंबी बैटरी लाइफ' },
            inStock: true,
            featured: true,
            isOffer: false,
            description: {
                en: 'Durable 2.4GHz wireless combo with plug-and-forget nano USB receiver. Spill-resistant design with up to 36 months keyboard battery life.',
                hi: 'प्लग-एंड-फॉरगेट नैनो यूएसबी रिसीवर के साथ टिकाऊ 2.4GHz वायरलेस कॉम्बो। स्पिल-रेसिस्टेंट डिजाइन।'
            },
            specs: {
                en: ['Reliable 2.4 GHz Long-Range Wireless', '8 Shortcut Hotkeys for media & internet', 'Spill-Resistant full size keyboard', '1000 DPI Optical Precision Mouse', 'Long lasting battery life'],
                hi: ['विश्वसनीय 2.4 GHz वायरलेस', 'मीडिया के लिए 8 शॉर्टकट कुंजियां', 'स्पिल-रेसिस्टेंट फुल साइज कीबोर्ड', '1000 DPI ऑप्टिकल माउस']
            },
            warranty: {
                en: '3 Years Limited Hardware Warranty',
                hi: '3 वर्ष की सीमित हार्डवेयर वारंटी'
            }
        },
        {
            id: 'prod-acc-2',
            name: {
                en: 'Seagate Expansion 1TB Portable External Hard Drive USB 3.0',
                hi: 'सीगेट एक्सपेंशन 1TB पोर्टेबल एक्सटर्नल हार्ड ड्राइव यूएसबी 3.0'
            },
            category: 'accessories',
            brand: 'Seagate',
            price: 4490,
            originalPrice: 5999,
            discountBadge: '25% OFF',
            rating: 4.8,
            reviewsCount: 72,
            image: 'https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?auto=format&fit=crop&w=800&q=80',
            badge: { en: 'Data Rescue Included', hi: 'डेटा रिकवरी शामिल' },
            inStock: true,
            featured: false,
            isOffer: true,
            description: {
                en: 'High-capacity external storage for backing up family photos, office documents, and heavy videos. Drag-and-drop file saving right out of the box.',
                hi: 'पारिवारिक फोटो, ऑफिस डॉक्यूमेंट और वीडियो का बैकअप लेने के लिए उच्च क्षमता वाला एक्सटर्नल स्टोरेज।'
            },
            specs: {
                en: ['1TB Storage Capacity', 'SuperSpeed USB 3.0 Interface', 'Automatic drag-and-drop file saving', 'Includes Rescue Data Recovery Services', 'Plug and play for Windows & Mac'],
                hi: ['1TB स्टोरेज क्षमता', 'सुपरस्पीड यूएसबी 3.0', 'स्वचालित ड्रैग-एंड-ड्रॉप फ़ाइल सेविंग', 'रेस्क्यू डेटा रिकवरी सर्विसेज शामिल']
            },
            warranty: {
                en: '3 Years Seagate Warranty',
                hi: '3 वर्ष सीगेट वारंटी'
            }
        }
    ]);

    // Readonly signal accessor
    readonly products = this.productsSignal.asReadonly();

    // Featured products signal
    readonly featuredProducts = computed(() =>
        this.productsSignal().filter(p => p.featured)
    );

    // Offer products signal
    readonly offerProducts = computed(() =>
        this.productsSignal().filter(p => p.isOffer)
    );

    getProductById(id: string): Product | undefined {
        return this.productsSignal().find(p => p.id === id);
    }
}
