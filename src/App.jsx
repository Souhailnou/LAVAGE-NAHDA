import React, { useState } from 'react';
// IMPORT YOUR LOGO & IMAGES HERE
import logo from './assets/logo.png';
import piccar1 from './assets/piccar1.jpeg';
import piccar2 from './assets/piccar2.jpeg';
import piccar3 from './assets/piccar3.jpeg';
import piccar4 from './assets/piccar4.jpeg'; 
// NEW BANNER & SIDE LOGOS (Updated extensions based on your code)
import logox1 from './assets/logox1.jpg';
import logox2 from './assets/logox2.png';
import picbanner from './assets/picbanner.png'; 

import { 
  Menu, X, MapPin, Phone, Check, Globe, 
  Car, Droplets, Wrench, Sparkles, 
  Facebook, Instagram, Clock, ArrowRight 
} from 'lucide-react';

// Custom TikTok Icon
const TiktokIcon = ({ size = 20, className = "" }) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="currentColor" 
    className={className}
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M19.589 6.686a4.793 4.793 0 0 1-3.77-4.245V2h-3.445v13.672a2.896 2.896 0 0 1-5.201 1.743l-.002-.001.002.001a2.895 2.895 0 0 1 3.183-4.51v-3.5a6.394 6.394 0 0 0-5.394 10.637 6.393 6.393 0 0 0 8.457-3.666V8.31a9.294 9.294 0 0 0 6.171 2.936V7.632a5.27 5.27 0 0 1-3.77-4.245V2.99z" />
  </svg>
);

// --- TRANSLATIONS DATA ---
const translations = {
  en: {
    nav: { home: "Home", services: "Services", gallery: "Gallery", pricing: "Pricing", location: "Location", book: "Book Now", call: "Call for Appointment" },
    hero: {
      badge: "Open Now in Agadir",
      title1: "Expert Car Care",
      title2: "Passionate Detail.",
      subtitle: "From quick washes to full detailing and paint correction. Give your vehicle the professional treatment it deserves.",
      btn_dir: "Get Directions",
      btn_call: "+212 7 00 71 22 99"
    },
    services: {
      section_title: "Our Services",
      main_title: "Complete Auto Care",
      items: [
        { title: "Exterior Wash", desc: "High-pressure rinse, snow foam, and scratch-free hand wash." },
        { title: "Interior Detail", desc: "Deep vacuum, upholstery shampoo, and dashboard protection." },
        { title: "Engine Bay", desc: "Safe degreasing and dressing for a showroom engine look." },
        { title: "Polishing", desc: "Paint correction to remove swirls and restore deep gloss." }
      ]
    },
    promo: {
      tag: "Special Event",
      title: "Ready for CAF Morocco 2025?",
      desc: "Get your car tournament-ready! Show your ticket for a match in Agadir and get 10% OFF any Premium package.",
      btn: "Claim Offer"
    },
    gallery: {
      section_title: "Our Work",
      main_title: "See the Difference"
    },
    pricing: {
      section_title: "Transparent Pricing",
      main_title: "Best Value in Agadir",
      standard: { name: "Standard", features: ['Exterior Hand Wash', 'Wheel Cleaning', 'Tire Shine', 'Basic Interior Vacuum'] },
      premium: { name: "Premium", tag: "Most Popular", features: ['Everything in Standard', 'Deep Interior Clean', 'Dashboard Polish', 'Spray Wax', 'Air Freshener'] },
      full: { name: "Full Detail", features: ['Everything in Premium', 'Engine Bay Wash', 'Seat Shampoo', 'Clay Bar Treatment', 'Hard Wax'] },
      btn: "Select Plan"
    },
    footer: {
      desc: "The premier car wash destination in Agadir. We combine modern technology with traditional care.",
      loc: "Location",
      loc_val: "CCG7+WR6, Ave Moulay Youssef, Agadir 80000",
      phone: "Phone",
      hours: "Hours",
      hours_val: "Open Daily: 09:00 - 20:00",
      rights: "© 2025 Lavage Nahda. All rights reserved."
    }
  },
  fr: {
    nav: { home: "Accueil", services: "Services", gallery: "Galerie", pricing: "Tarifs", location: "Localisation", book: "Réserver", call: "Appeler pour RDV" },
    hero: {
      badge: "Ouvert maintenant à Agadir",
      title1: "Soin Expert Auto",
      title2: "Le Détail Passionné.",
      subtitle: "Du lavage rapide au nettoyage intégral et polissage. Offrez à votre véhicule le traitement professionnel qu'il mérite.",
      btn_dir: "Itinéraire",
      btn_call: "+212 7 00 71 22 99"
    },
    services: {
      section_title: "Nos Services",
      main_title: "Entretien Complet",
      items: [
        { title: "Lavage Extérieur", desc: "Rinçage haute pression, mousse active et lavage main." },
        { title: "Nettoyage Intérieur", desc: "Aspiration profonde, shampoing sièges et soins tableau de bord." },
        { title: "Lavage Moteur", desc: "Dégraissage sécurisé pour un moteur comme neuf." },
        { title: "Polissage", desc: "Correction de peinture pour restaurer la brillance." }
      ]
    },
    promo: {
      tag: "Événement Spécial",
      title: "Prêt pour la CAF Maroc 2025 ?",
      desc: "Préparez votre voiture ! Présentez votre billet de match à Agadir et obtenez -10% sur tout pack Premium.",
      btn: "Profiter de l'offre"
    },
    gallery: {
      section_title: "Nos Réalisations",
      main_title: "Avant / Après"
    },
    pricing: {
      section_title: "Tarifs Transparents",
      main_title: "Meilleur Rapport Qualité/Prix",
      standard: { name: "Standard", features: ['Lavage Main Extérieur', 'Nettoyage Jantes', 'Brillant Pneus', 'Aspiration Simple'] },
      premium: { name: "Premium", tag: "Plus Populaire", features: ['Tout du pack Standard', 'Nettoyage Intérieur Profond', 'Lustrage Tableau de Bord', 'Cire Liquide', 'Parfum'] },
      full: { name: "Intégral", features: ['Tout du pack Premium', 'Lavage Moteur', 'Shampoing Sièges', 'Décontamination', 'Cire Dure'] },
      btn: "Choisir ce pack"
    },
    footer: {
      desc: "La référence du lavage auto à Agadir. Technologie moderne et soin traditionnel.",
      loc: "Adresse",
      loc_val: "CCG7+WR6, Ave Moulay Youssef, Agadir 80000",
      phone: "Téléphone",
      hours: "Horaires",
      hours_val: "Ouvert TLJ : 09h00 - 20h00",
      rights: "© 2025 Lavage Nahda. Tous droits réservés."
    }
  },
  ar: {
    nav: { home: "الرئيسية", services: "خدماتنا", gallery: "معرض الصور", pricing: "الأسعار", location: "الموقع", book: "احجز موعدك", call: "اتصل للحجز" },
    hero: {
      badge: "مفتوح الآن في أكادير",
      title1: "عناية فائقة",
      title2: "بأدق التفاصيل.",
      subtitle: "من الغسيل السريع إلى التنظيف الشامل والتلميع. امنح سيارتك العناية الاحترافية التي تستحقها.",
      btn_dir: "اتجاهات القيادة",
      btn_call: "07 00 71 22 99"
    },
    services: {
      section_title: "خدماتنا",
      main_title: "عناية متكاملة بالسيارة",
      items: [
        { title: "غسيل خارجي", desc: "شطف بالضغط العالي، رغوة كثيفة وغسيل يدوي." },
        { title: "تنظيف داخلي", desc: "كنس عميق، غسيل المقاعد وحماية الطبلون." },
        { title: "غسيل المحرك", desc: "إزالة الشحوم بأمان لمظهر محرك جديد." },
        { title: "تلميع (Polissage)", desc: "تصحيح الطلاء لإزالة الخدوش واستعادة اللمعان." }
      ]
    },
    promo: {
      tag: "حدث خاص",
      title: "مستعد لكأس إفريقيا 2025؟",
      desc: "جهز سيارتك للبطولة! أظهر تذكرة مباراتك في أكادير واحصل على خصم 10% على أي باقة بريميوم.",
      btn: "احصل على العرض"
    },
    gallery: {
      section_title: "معرض أعمالنا",
      main_title: "شاهد الفرق"
    },
    pricing: {
      section_title: "أسعار شفافة",
      main_title: "أفضل قيمة في أكادير",
      standard: { name: "قياسي", features: ['غسيل يدوي خارجي', 'تنظيف الجنوط', 'تلميع الإطارات', 'كنس داخلي أساسي'] },
      premium: { name: "بريميوم", tag: "الأكثر طلباً", features: ['كل شيء في القياسي', 'تنظيف داخلي عميق', 'تلميع الطبلون', 'شمع سائل', 'معطر جو'] },
      full: { name: "شامل (Full)", features: ['كل شيء في بريميوم', 'غسيل المحرك', 'شامبو المقاعد', 'تنظيف الطين (Clay Bar)', 'شمع صلب'] },
      btn: "اختر الباقة"
    },
    footer: {
      desc: "وجهة غسيل السيارات الأولى في أكادير. نجمع بين التكنولوجيا الحديثة والعناية التقليدية.",
      loc: "العنوان",
      loc_val: "CCG7+WR6، شارع مولاي يوسف، أكادير 80000",
      phone: "الهاتف",
      hours: "ساعات العمل",
      hours_val: "يوميا: 09:00 - 20:00",
      rights: "© 2025 لافاج النهضة. جميع الحقوق محفوظة."
    }
  }
};

function App() {
  const [lang, setLang] = useState('fr'); // Default language: French
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const t = translations[lang];
  const isRTL = lang === 'ar'; // Check if Arabic is selected

  const scrollToSection = (id) => {
    setIsMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    // Add dir={isRTL ? 'rtl' : 'ltr'} to handle Arabic layout automatically
    <div dir={isRTL ? 'rtl' : 'ltr'} className={`min-h-screen bg-white font-sans text-slate-800 selection:bg-blue-100 selection:text-blue-900 ${isRTL ? 'font-arabic' : ''}`}>
      
      {/* --- NAVIGATION --- */}
      <nav className="fixed w-full top-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-100 shadow-sm transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo Section (Image + COLORFUL Text) */}
            <div className="flex items-center gap-3 cursor-pointer" onClick={() => scrollToSection('home')}>
              <img 
                src={logo} 
                alt="Lavage Nahda Logo" 
                className="h-12 w-auto object-contain" 
              />
              <span className="font-bold text-2xl text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500 tracking-tight">Lavage Nahda</span>
            </div>

            {/* Desktop Links & Lang Switcher */}
            <div className="hidden md:flex items-center space-x-6 rtl:space-x-reverse">
              {[
                { label: t.nav.services, id: 'services' },
                { label: t.nav.gallery, id: 'gallery' }, 
                { label: t.nav.pricing, id: 'pricing' }, 
                { label: t.nav.location, id: 'contact' }
              ].map((item) => (
                <button 
                  key={item.id} 
                  onClick={() => scrollToSection(item.id)}
                  className="text-slate-600 hover:text-blue-600 font-medium transition-colors text-sm uppercase tracking-wide"
                >
                  {item.label}
                </button>
              ))}

              {/* Language Switcher */}
              <div className="flex items-center bg-slate-100 rounded-lg p-1 mx-2">
                <button onClick={() => setLang('en')} className={`px-2 py-1 rounded text-sm ${lang === 'en' ? 'bg-white shadow text-blue-700 font-bold' : 'text-slate-500'}`}>EN</button>
                <button onClick={() => setLang('fr')} className={`px-2 py-1 rounded text-sm ${lang === 'fr' ? 'bg-white shadow text-blue-700 font-bold' : 'text-slate-500'}`}>FR</button>
                <button onClick={() => setLang('ar')} className={`px-2 py-1 rounded text-sm ${lang === 'ar' ? 'bg-white shadow text-blue-700 font-bold' : 'text-slate-500'}`}>AR</button>
              </div>

              <button 
                onClick={() => scrollToSection('contact')}
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-full font-semibold transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0"
              >
                {t.nav.book}
              </button>
            </div>

            {/* Mobile Toggle */}
            <div className="md:hidden flex items-center gap-4">
               {/* Mobile Lang Switcher (Simplified) */}
               <button onClick={() => setLang(lang === 'fr' ? 'ar' : lang === 'ar' ? 'en' : 'fr')} className="flex items-center gap-1 text-slate-600 font-bold bg-slate-100 px-3 py-1 rounded-md">
                  <Globe size={16} /> {lang.toUpperCase()}
               </button>

              <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-slate-600 p-2 hover:bg-slate-50 rounded-lg">
                {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-slate-100 absolute w-full left-0 shadow-xl">
            <div className="px-4 pt-2 pb-6 space-y-2">
              {[
                { label: t.nav.home, id: 'home' },
                { label: t.nav.services, id: 'services' },
                { label: t.nav.gallery, id: 'gallery' }, 
                { label: t.nav.pricing, id: 'pricing' }, 
                { label: t.nav.location, id: 'contact' }
              ].map((item) => (
                <button 
                  key={item.id} 
                  onClick={() => scrollToSection(item.id)}
                  className={`block w-full px-4 py-4 text-base font-semibold text-slate-700 hover:bg-slate-50 hover:text-blue-600 rounded-lg ${isRTL ? 'text-right' : 'text-left'}`}
                >
                  {item.label}
                </button>
              ))}
              <button onClick={() => scrollToSection('contact')} className="w-full mt-4 bg-blue-600 text-white px-6 py-4 rounded-xl font-bold">
                {t.nav.call}
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* --- HERO SECTION --- */}
      <section id="home" className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        
        {/* --- LEFT SIDE IMAGE (Large, Framed, Rounder, Same Size) --- */}
        <div className="hidden lg:block absolute left-8 top-1/2 -translate-y-1/2 h-72 w-72 z-20 rounded-3xl border-4 border-blue-200 overflow-hidden shadow-xl bg-white">
           <img src={logox1} alt="Decoration Left" className="w-full h-full object-cover opacity-95" />
        </div>

        {/* --- RIGHT SIDE IMAGE (Large, Framed, Rounder, Same Size) --- */}
        <div className="hidden lg:block absolute right-8 top-1/2 -translate-y-1/2 h-72 w-72 z-20 rounded-3xl border-4 border-blue-200 overflow-hidden shadow-xl bg-white">
           <img src={logox2} alt="Decoration Right" className="w-full h-full object-cover opacity-95" />
        </div>

        {/* Background Blobs */}
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 w-[800px] h-[800px] bg-blue-50/50 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 translate-y-1/4 -translate-x-1/4 w-[600px] h-[600px] bg-cyan-50/50 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          
          {/* LOGO IMAGE (CENTER) */}
          <div className="flex justify-center mb-10">
            <img 
              src={logo} 
              alt="Lavage Nahda Logo" 
              className="h-48 md:h-64 w-auto object-contain drop-shadow-2xl hover:scale-105 transition-transform duration-500" 
            />
          </div>

          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-slate-200 text-slate-600 text-sm font-semibold mb-8 shadow-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
            </span>
            {t.hero.badge}
          </div>
          
          <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 tracking-tight leading-tight mb-6">
            {t.hero.title1} <br className="hidden md:block"/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500">
              {t.hero.title2}
            </span>
          </h1>
          
          <p className="mt-6 max-w-2xl mx-auto text-lg md:text-xl text-slate-600 mb-10 leading-relaxed">
            {t.hero.subtitle}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button className="w-full sm:w-auto px-8 py-4 bg-slate-900 text-white rounded-full font-bold text-lg hover:bg-slate-800 transition-all shadow-xl hover:shadow-2xl flex items-center justify-center gap-2 group">
              {t.hero.btn_dir} <ArrowRight size={20} className={`transition-transform ${isRTL ? 'rotate-180 group-hover:-translate-x-1' : 'group-hover:translate-x-1'}`}/>
            </button>
            <button className="w-full sm:w-auto px-8 py-4 bg-white text-slate-700 border border-slate-200 rounded-full font-bold text-lg hover:bg-slate-50 transition-all flex items-center justify-center gap-2">
              <Phone size={20} className="text-blue-600" /> {t.hero.btn_call}
            </button>
          </div>

          {/* BRANDS LIST */}
          <div className="mt-12 flex items-center justify-center gap-8 text-slate-400 grayscale opacity-70" dir="ltr">
            <div className="font-bold text-xl flex items-center gap-2"><Check size={16}/> FORD</div>
            <div className="font-bold text-xl flex items-center gap-2"><Check size={16}/> DACIA</div>
            <div className="font-bold text-xl flex items-center gap-2"><Check size={16}/> RENAULT</div>
            <div className="font-bold text-xl flex items-center gap-2"><Check size={16}/> PEUGEOT</div>
          </div>
        </div>
      </section>

      {/* --- SERVICES --- */}
      <section id="services" className="py-24 bg-slate-50 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-blue-600 font-bold uppercase tracking-wider text-sm mb-3">{t.services.section_title}</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-slate-900">{t.services.main_title}</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {t.services.items.map((s, i) => {
               // Map icons based on index
               const icons = [<Droplets />, <Sparkles />, <Wrench />, <Car />];
               return (
                <div key={i} className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all group">
                  <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                    {React.cloneElement(icons[i], { size: 28 })}
                  </div>
                  <h4 className="text-xl font-bold text-slate-900 mb-3">{s.title}</h4>
                  <p className="text-slate-500 leading-relaxed">{s.desc}</p>
                </div>
               )
            })}
          </div>
        </div>
      </section>

      {/* --- PROMO CAF --- */}
      <section className="bg-blue-600 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)', backgroundSize: '40px 40px'}}></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div className={`text-center ${isRTL ? 'md:text-right' : 'md:text-left'} text-white`}>
              <div className="inline-block px-3 py-1 bg-blue-500 rounded-full text-xs font-bold uppercase tracking-wider mb-3 border border-blue-400">
                {t.promo.tag}
              </div>
              <h3 className="text-3xl font-bold mb-2">{t.promo.title}</h3>
              <p className="text-blue-100 max-w-lg">
                {t.promo.desc}
              </p>
            </div>
            <button className="bg-white text-blue-700 px-8 py-3 rounded-full font-bold shadow-lg hover:bg-cyan-50 transition-colors whitespace-nowrap">
              {t.promo.btn}
            </button>
          </div>
        </div>
      </section>

      {/* --- NEW GALLERY SECTION (Fixed) --- */}
      <section id="gallery" className="py-24 bg-slate-50 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-blue-600 font-bold uppercase tracking-wider text-sm mb-3">{t.gallery.section_title}</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-slate-900">{t.gallery.main_title}</h3>
          </div>

          {/* Image Grid using imported variables */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="relative h-64 rounded-2xl overflow-hidden group shadow-lg">
              <img src={piccar1} alt="Gallery 1" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
            </div>
            <div className="relative h-64 rounded-2xl overflow-hidden group shadow-lg">
              <img src={piccar2} alt="Gallery 2" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
            </div>
            <div className="relative h-64 rounded-2xl overflow-hidden group shadow-lg">
              <img src={piccar3} alt="Gallery 3" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
            </div>
            <div className="relative h-64 rounded-2xl overflow-hidden group shadow-lg"> 
              <img src={piccar4} alt="Gallery 4" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
            </div>
          </div>
        </div>
      </section>

      {/* --- PRICING --- */}
      <section id="pricing" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-blue-600 font-bold uppercase tracking-wider text-sm mb-3">{t.pricing.section_title}</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-slate-900">{t.pricing.main_title}</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {/* Standard */}
            <div className="p-8 rounded-3xl border border-slate-200 bg-white">
              <h4 className="text-lg font-semibold text-slate-500 mb-4">{t.pricing.standard.name}</h4>
              <div className="text-4xl font-bold text-slate-900 mb-6">50 <span className="text-xl text-slate-400 font-normal">DH</span></div>
              <ul className="space-y-4 mb-8">
                {t.pricing.standard.features.map((f) => (
                  <li key={f} className="flex items-center text-slate-600 text-sm">
                    <Check size={16} className={`text-green-500 flex-shrink-0 ${isRTL ? 'ml-3' : 'mr-3'}`} /> {f}
                  </li>
                ))}
              </ul>
              <button className="w-full py-3 rounded-xl font-bold text-slate-700 border border-slate-200 hover:bg-slate-50 transition-colors">{t.pricing.btn}</button>
            </div>

            {/* Premium */}
            <div className="p-8 rounded-3xl border-2 border-blue-600 bg-slate-900 text-white relative shadow-2xl transform md:-translate-y-4">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gradient-to-r from-blue-600 to-cyan-500 text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wide whitespace-nowrap">
                {t.pricing.premium.tag}
              </div>
              <h4 className="text-lg font-semibold text-blue-200 mb-4">{t.pricing.premium.name}</h4>
              <div className="text-4xl font-bold text-white mb-6">150 <span className="text-xl text-slate-400 font-normal">DH</span></div>
              <ul className="space-y-4 mb-8">
                {t.pricing.premium.features.map((f) => (
                  <li key={f} className="flex items-center text-slate-300 text-sm">
                    <Check size={16} className={`text-cyan-400 flex-shrink-0 ${isRTL ? 'ml-3' : 'mr-3'}`} /> {f}
                  </li>
                ))}
              </ul>
              <button className="w-full py-3 rounded-xl font-bold bg-blue-600 hover:bg-blue-500 transition-colors text-white">{t.pricing.btn}</button>
            </div>

            {/* Full Detail */}
            <div className="p-8 rounded-3xl border border-slate-200 bg-white">
              <h4 className="text-lg font-semibold text-slate-500 mb-4">{t.pricing.full.name}</h4>
              <div className="text-4xl font-bold text-slate-900 mb-6">400 <span className="text-xl text-slate-400 font-normal">DH</span></div>
              <ul className="space-y-4 mb-8">
                {t.pricing.full.features.map((f) => (
                  <li key={f} className="flex items-center text-slate-600 text-sm">
                    <Check size={16} className={`text-green-500 flex-shrink-0 ${isRTL ? 'ml-3' : 'mr-3'}`} /> {f}
                  </li>
                ))}
              </ul>
              <button className="w-full py-3 rounded-xl font-bold text-slate-700 border border-slate-200 hover:bg-slate-50 transition-colors">{t.pricing.btn}</button>
            </div>
          </div>
        </div>
      </section>

      {/* --- BANNER BEFORE FOOTER (Full Width, Auto Height) --- */}
      <div className="w-full">
        {/* Changed h-48 md:h-64 object-cover TO h-auto to make it fully visible */}
        <img src={picbanner} alt="Lavage Nahda Banner" className="w-full h-auto" />
      </div>

      {/* --- FOOTER / LOCATION --- */}
      <footer id="contact" className="bg-slate-50 pt-20 pb-10 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 mb-16">
            
            {/* Contact Info */}
            <div>
              <div className="flex items-center gap-3 mb-6">
                 {/* Footer Logo using Image */}
                 <img src={logo} alt="Lavage Nahda" className="h-12 w-auto object-contain" />
                 {/* RESTORED: Colorful Footer Title */}
                 <span className="font-bold text-2xl text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500 tracking-tight">Lavage Nahda</span>
              </div>
              <p className="text-slate-500 mb-8 max-w-md leading-relaxed">
                {t.footer.desc}
              </p>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-white border border-slate-200 rounded-full flex items-center justify-center text-blue-600 shrink-0">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">{t.footer.loc}</p>
                    <p className="font-medium text-slate-800">{t.footer.loc_val}</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-white border border-slate-200 rounded-full flex items-center justify-center text-blue-600 shrink-0">
                    <Phone size={20} />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">{t.footer.phone}</p>
                    <p className="font-medium text-slate-800">+212 7 00 71 22 99</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-white border border-slate-200 rounded-full flex items-center justify-center text-blue-600 shrink-0">
                    <Clock size={20} />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">{t.footer.hours}</p>
                    <p className="font-medium text-slate-800">{t.footer.hours_val}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Map Area - FIXED LOCATION */}
            <div className="h-[400px] w-full bg-slate-200 rounded-3xl overflow-hidden relative border border-slate-300 shadow-inner">
               <iframe 
                 src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3314.8807702917247!2d-9.58798358902522!3d30.427349974627695!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xdb3b7a3380b3f8b%3A0x4a6f55170c0ced74!2zTEFWQUdFIEFVVE8gTkFIREEgbGF2YWdlIHZvaXR1cmUgYWdhZGlyICwgbGF2YWdlIGF1dG8gYWdhZGlyICwgbGF2YWdlIGFnYWRpciAsIGNhciB3YXNoIGFnYWRpciAsINi62LPZhCDYp9mE2LPZitin2LHYp9iqINin2YPYp9iv2YrYsQ!5e1!3m2!1sfr!2sus!4v1766168061671!5m2!1sfr!2sus"
                 width="100%" 
                 height="100%" 
                 style={{border:0}} 
                 allowFullScreen="" 
                 loading="lazy"
                 referrerPolicy="no-referrer-when-downgrade"
                 className="grayscale hover:grayscale-0 transition-all duration-500"
               ></iframe>
               <div className={`absolute bottom-4 ${isRTL ? 'right-4' : 'left-4'} bg-white px-4 py-2 rounded-lg shadow-lg text-xs font-bold text-slate-800`}>
                  📍 Agadir, Morocco
               </div>
            </div>
          </div>

          {/* Social Media Footer Section */}
          <div className="border-t border-slate-200 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-slate-400 text-sm">{t.footer.rights}</p>
            <div className="flex gap-6">
              <a href="https://www.facebook.com/share/1DWjLBe4ca/" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-blue-600 transition-colors">
                <Facebook size={20} />
              </a>
              <a href="https://www.instagram.com/lavage.auto.nahda?igsh=ZWVucnZzdWZraDNs" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-blue-600 transition-colors">
                <Instagram size={20} />
              </a>
              <a href="https://tiktok.com/@lavage.auto.agadir" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-blue-600 transition-colors">
                <TiktokIcon size={20} />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;