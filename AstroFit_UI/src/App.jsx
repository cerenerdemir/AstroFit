import React, { useState, useEffect, useRef } from 'react';
import { Origin, Horoscope } from 'circular-natal-horoscope-js/dist/index.js';
import { Globe, Compass, Lock, Unlock, Play, LogOut, MapPin, User, Loader2, X, ChevronRight, Activity, Calendar } from 'lucide-react';

// ASTROLOGY & ELEMENT DATA
const ELEMENTS = {
  earth: {
    name: { tr: 'Toprak (Earth)', en: 'Earth (Toprak)' },
    color: '#a8e6cf', // Mint Green
    deficiencyImpact: {
      tr: '%85 ihtimalle eklem sertliği, topraklanamama ve kısıtlanmış hareket hissi.',
      en: '85% probability of joint stiffness, lack of grounding, and feeling rigid.'
    },
    aiAction: {
      tr: 'AstroFit AI, eklem yükünü azaltmak için yerçekimi direncini %30 oranında düşürür, derin esneme ve topraklama duruşları önerir.',
      en: 'AstroFit AI reduces gravity resistance by 30% to ease joint load, suggesting deep stretching and grounding poses.'
    },
    poses: [
      { name: 'Bird of Paradise', image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=400', video: 'https://www.youtube.com/embed/v7AYKMP6rOE' },
      { name: 'Goddess Pose', image: 'https://images.unsplash.com/photo-1599901860904-17e08c690b25?auto=format&fit=crop&q=80&w=400', video: 'https://www.youtube.com/embed/4pKly2JojMw' },
      { name: 'Plank Pose', image: 'https://images.unsplash.com/photo-1566241440091-ec10de8f611a?auto=format&fit=crop&q=80&w=400', video: 'https://www.youtube.com/embed/v7AYKMP6rOE' },
      { name: 'Mountain Pose', image: 'https://images.unsplash.com/photo-1552196563-55259265101a?auto=format&fit=crop&q=80&w=400', video: 'https://www.youtube.com/embed/4pKly2JojMw' },
      { name: 'Low Lunge', image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&q=80&w=400', video: 'https://www.youtube.com/embed/v7AYKMP6rOE' }
    ],
    videos: [
      { name: 'Earth Flow - Grounding Yoga (15 Min)', embedId: 'https://www.youtube.com/embed/v7AYKMP6rOE' },
      { name: 'Morning Yoga Flow (10 Min)', embedId: 'https://www.youtube.com/embed/4pKly2JojMw' }
    ]
  },
  fire: {
    name: { tr: 'Ateş (Fire)', en: 'Fire (Ateş)' },
    color: '#ffb3ba', // Soft Peach/Pink
    deficiencyImpact: {
      tr: '%70 ihtimalle kas yorgunluğu, düşük enerji seviyesi ve motivasyon eksikliği.',
      en: '70% probability of muscle fatigue, low energy, and lack of motivation.'
    },
    aiAction: {
      tr: 'AstroFit AI, içsel ısınızı güvenli bir şekilde artırmak için dinamik, düşük yerçekimi yardımlı ısınma görselleri simüle eder.',
      en: 'AstroFit AI simulates a dynamic, low-gravity environment with warming visuals to ignite your core heat safely.'
    },
    poses: [
      { name: 'Headstand', image: 'https://images.unsplash.com/photo-1552286450-327c5ce59af4?auto=format&fit=crop&q=80&w=400', video: 'https://www.youtube.com/embed/4pKly2JojMw' },
      { name: 'Half-moon', image: 'https://images.unsplash.com/photo-1588286840104-a4bba8f3e5b3?auto=format&fit=crop&q=80&w=400', video: 'https://www.youtube.com/embed/v7AYKMP6rOE' },
      { name: 'Happy Baby', image: 'https://images.unsplash.com/photo-1603988363607-e1e4a66962c6?auto=format&fit=crop&q=80&w=400', video: 'https://www.youtube.com/embed/4pKly2JojMw' },
      { name: 'Warrior II', image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&q=80&w=400', video: 'https://www.youtube.com/embed/v7AYKMP6rOE' },
      { name: 'Chair Pose', image: 'https://images.unsplash.com/photo-1575052814086-f385e2e2ad1b?auto=format&fit=crop&q=80&w=400', video: 'https://www.youtube.com/embed/4pKly2JojMw' }
    ],
    videos: [
      { name: 'Fire Flow - Core Pilates (20 Min)', embedId: 'https://www.youtube.com/embed/v7AYKMP6rOE' },
      { name: 'Pilates HIIT Workout (20 Min)', embedId: 'https://www.youtube.com/embed/4pKly2JojMw' }
    ]
  },
  air: {
    name: { tr: 'Hava (Air)', en: 'Air (Hava)' },
    color: '#e8dbfc', // Pale Lilac
    deficiencyImpact: {
      tr: '%65 ihtimalle denge kaybı, zihinsel bulanıklık ve zayıf koordinasyon.',
      en: '65% probability of losing balance, mental fog, and poor coordination.'
    },
    aiAction: {
      tr: 'AstroFit AI, ağırlık merkezinizi analiz eder ve denge hizalama çizgileriyle havada kalma (hovering) hissi simüle eder.',
      en: 'AstroFit AI analyzes center of gravity and applies a hovering effect with balance alignment lines.'
    },
    poses: [
      { name: 'Tree Pose', image: 'https://images.unsplash.com/photo-1588286840104-a4bba8f3e5b3?auto=format&fit=crop&q=80&w=400', video: 'https://www.youtube.com/embed/v7AYKMP6rOE' },
      { name: 'Crow Pose', image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=400', video: 'https://www.youtube.com/embed/4pKly2JojMw' },
      { name: 'Camel Pose', image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&q=80&w=400', video: 'https://www.youtube.com/embed/v7AYKMP6rOE' },
      { name: 'Eagle Pose', image: 'https://images.unsplash.com/photo-1552286450-327c5ce59af4?auto=format&fit=crop&q=80&w=400', video: 'https://www.youtube.com/embed/4pKly2JojMw' },
      { name: 'Dancer Pose', image: 'https://images.unsplash.com/photo-1603988363607-e1e4a66962c6?auto=format&fit=crop&q=80&w=400', video: 'https://www.youtube.com/embed/v7AYKMP6rOE' }
    ],
    videos: [
      { name: 'Air Flow - Balance Yoga (20 Min)', embedId: 'https://www.youtube.com/embed/v7AYKMP6rOE' },
      { name: 'Calming Morning Yoga (15 Min)', embedId: 'https://www.youtube.com/embed/4pKly2JojMw' }
    ]
  },
  water: {
    name: { tr: 'Su (Water)', en: 'Water (Su)' },
    color: '#bae1ff', // Baby Blue
    deficiencyImpact: {
      tr: '%50 ihtimalle düşük kas tonusu, sertlik veya duygusal blokaj.',
      en: '50% probability of low muscle tone, stiffness, or emotional blockage.'
    },
    aiAction: {
      tr: 'AstroFit AI, su içinde hareket etmeye benzer şekilde akışkan ve kaldırma kuvveti sağlayan bir direnç ortamı simüle eder.',
      en: 'AstroFit AI creates a fluid, buoyant resistance environment similar to moving through water.'
    },
    poses: [
      { name: 'Lotus Pose', image: 'https://images.unsplash.com/photo-1552196563-55259265101a?auto=format&fit=crop&q=80&w=400', video: 'https://www.youtube.com/embed/v7AYKMP6rOE' },
      { name: 'Warrior I', image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&q=80&w=400', video: 'https://www.youtube.com/embed/4pKly2JojMw' },
      { name: "Child's Pose", image: 'https://images.unsplash.com/photo-1599901860904-17e08c690b25?auto=format&fit=crop&q=80&w=400', video: 'https://www.youtube.com/embed/v7AYKMP6rOE' },
      { name: 'Pigeon Pose', image: 'https://images.unsplash.com/photo-1588286840104-a4bba8f3e5b3?auto=format&fit=crop&q=80&w=400', video: 'https://www.youtube.com/embed/4pKly2JojMw' },
      { name: 'Cobra Pose', image: 'https://images.unsplash.com/photo-1566241440091-ec10de8f611a?auto=format&fit=crop&q=80&w=400', video: 'https://www.youtube.com/embed/v7AYKMP6rOE' }
    ],
    videos: [
      { name: 'Water Flow - Mat Pilates (20 Min)', embedId: 'https://www.youtube.com/embed/v7AYKMP6rOE' },
      { name: 'Fluid Joint Mobility (10 Min)', embedId: 'https://www.youtube.com/embed/4pKly2JojMw' }
    ]
  }
};

const SIGN_TRANSLATIONS = {
  Aries: { tr: 'Koç', en: 'Aries' },
  Taurus: { tr: 'Boğa', en: 'Taurus' },
  Gemini: { tr: 'İkizler', en: 'Gemini' },
  Cancer: { tr: 'Yengeç', en: 'Cancer' },
  Leo: { tr: 'Aslan', en: 'Leo' },
  Virgo: { tr: 'Başak', en: 'Virgo' },
  Libra: { tr: 'Terazi', en: 'Libra' },
  Scorpio: { tr: 'Akrep', en: 'Scorpio' },
  Sagittarius: { tr: 'Yay', en: 'Sagittarius' },
  Capricorn: { tr: 'Oğlak', en: 'Capricorn' },
  Aquarius: { tr: 'Kova', en: 'Aquarius' },
  Pisces: { tr: 'Balık', en: 'Pisces' }
};

const SIGN_DETAILS = {
  Aries: {
    zone: { tr: 'Baş, beyin ve yüz kasları', en: 'Head, brain, and facial muscles' },
    risk: {
      tr: 'Aşırı stres durumunda boyun ve kafa arkasındaki kaslarda (trapezius) gerginlik yaşama olasılığı yüksektir.',
      en: 'High probability of tension in the neck and trapezius muscles under stress.'
    },
    recs: {
      tr: 'Kafa arkasını rahatlatacak boyun esnetmeleri ve nefes egzersizleri.',
      en: 'Neck stretches and breathing exercises to relieve tension at the base of the skull.'
    }
  },
  Taurus: {
    zone: { tr: 'Boğaz, boyun omurları ve ses telleri bölgesi', en: 'Throat, cervical spine, and vocal cords' },
    risk: {
      tr: 'Boyun ve üst sırt kaslarında (levator scapulae) katılık riski %85\'tir.',
      en: '85% risk of stiffness in the neck and levator scapulae muscles.'
    },
    recs: {
      tr: 'Yerçekimi direncini azaltarak boyun bölgesini zorlamayacak esneme hareketleri.',
      en: 'Assisted stretching that minimizes load on the neck area.'
    }
  },
  Gemini: {
    zone: { tr: 'Omuzlar, kollar, eller ve akciğerler', en: 'Shoulders, arms, hands, and lungs' },
    risk: {
      tr: 'Kürek kemiği çevresi ve rotator kılıf (omuz) kaslarında denge kaybı riski yüksektir.',
      en: 'High risk of imbalance in the rotator cuff and scapular muscles.'
    },
    recs: {
      tr: 'Dengeyi sağlamak için kol ve omuz destekli yoga pozları.',
      en: 'Yoga poses with arm and shoulder support to build stability.'
    }
  },
  Cancer: {
    zone: { tr: 'Göğüs kafesi, mide ve diyafram kasları', en: 'Chest, stomach, and diaphragmatic muscles' },
    risk: {
      tr: 'Yanlış duruşlarda nefes sıkışması ve karın kaslarında (diyafram/core) zayıflık olasılığı yüksektir.',
      en: 'High probability of shallow breathing and core weakness in poor postures.'
    },
    recs: {
      tr: 'Pilates yaparken diyafram nefesine ve göğüs kafesini açan hareketlere odaklanılmalıdır.',
      en: 'Focus on diaphragmatic breathing and chest-opening movements.'
    }
  },
  Leo: {
    zone: { tr: 'Kalp, omurga ve sırtın üst kısmı', en: 'Heart, spine, and upper back' },
    risk: {
      tr: 'Omurga boyunca uzanan dik duruş kaslarında (erector spinae) aşırı gerginlik riski vardır.',
      en: 'Risk of excessive tension in the erector spinae muscles along the spine.'
    },
    recs: {
      tr: 'Omurgaya binen yükü hafifletmek için yerçekimini sanal olarak azaltan seriler.',
      en: 'Zero-gravity sequences designed to decompress the spine.'
    }
  },
  Virgo: {
    zone: { tr: 'Karın bölgesi ve sindirim organları', en: 'Abdomen and digestive system' },
    risk: {
      tr: 'Stres altında karın kaslarında kasılma ve hazımsızlığa bağlı diyafram sertliği riski vardır.',
      en: 'Risk of abdominal muscle tension and diaphragmatic rigidity under stress.'
    },
    recs: {
      tr: 'Karın içi basıncı azaltan hafif rotasyonlar ve sakinleştirici yoga serileri.',
      en: 'Gentle spinal twists and calming flows to reduce intra-abdominal tension.'
    }
  },
  Libra: {
    zone: { tr: 'Böbrekler, bel bölgesi ve kalçalar', en: 'Kidneys, lower back, and buttocks' },
    risk: {
      tr: 'Bel bölgesinde (quadratus lumborum) aşırı yüklenme ve stabilizasyon kaybı olasılığı %75\'tir.',
      en: '75% probability of overload and stabilization loss in the lower back.'
    },
    recs: {
      tr: 'Bel omurlarını esneten ve core stabilitesini artıran yavaş tempodaki egzersizler.',
      en: 'Gentle exercises to stretch lumbar vertebrae and enhance core stability.'
    }
  },
  Scorpio: {
    zone: { tr: 'Üreme sistemi, leğen kemiği (pelvis) kasları', en: 'Reproductive system and pelvic floor muscles' },
    risk: {
      tr: 'Pelvik taban kaslarında aşırı gerginlik ve kalça eklemlerinde hareket kısıtlılığı riski yüksektir.',
      en: 'High risk of tight pelvic floor muscles and restricted hip mobility.'
    },
    recs: {
      tr: 'Kalça açıcı (hip-opener) pozlar ve pelvik gevşeme odaklı egzersiz serileri.',
      en: 'Hip-opening poses and pelvic relaxation routines.'
    }
  },
  Sagittarius: {
    zone: { tr: 'Kalçalar, uyluklar ve siyatik siniri', en: 'Hips, thighs, and sciatic nerve' },
    risk: {
      tr: 'Uyluk kaslarında (hamstring/quadriceps) sertlik ve siyatik hassasiyeti riski vardır.',
      en: 'Risk of hamstring tightness and sciatic nerve sensitivity.'
    },
    recs: {
      tr: 'Uyluk arkasını uzatan, bacak esnekliğini artıran yerçekimi destekli hareketler.',
      en: 'Gravity-assisted hamstring stretches and leg-lengthening movements.'
    }
  },
  Capricorn: {
    zone: { tr: 'İskelet sistemi, kemikler ve diz kapakları', en: 'Skeletal system, bones, and knees' },
    risk: {
      tr: 'Diz eklemlerine binen yükün artması nedeniyle patellofemoral aşınma riski %90\'dır.',
      en: '90% risk of patellofemoral wear due to increased load on the knee joints.'
    },
    recs: {
      tr: 'Diz kapaklarını koruyan modifiye pozlar ve yerçekimi yükünün %30 azaltıldığı özel seriler.',
      en: 'Modified knee-friendly poses and custom gravity reduction of 30%.'
    }
  },
  Aquarius: {
    zone: { tr: 'Baldırlar, kaval kemiği ve dolaşım sistemi', en: 'Calves, shins, and circulatory system' },
    risk: {
      tr: 'Alt bacak kaslarında (gastroknemius) kramp ve dolaşım yavaşlaması riski yüksektir.',
      en: 'High risk of cramps in the calf muscles and slow venous return.'
    },
    recs: {
      tr: 'Baldır esnetmeleri, aktif kan dolaşımını tetikleyecek akıcı sekanslar.',
      en: 'Calf stretches and dynamic flows to stimulate circulation.'
    }
  },
  Pisces: {
    zone: { tr: 'Ayaklar, ayak bilekleri ve lenfatik sistem', en: 'Feet, ankles, and lymphatic system' },
    risk: {
      tr: 'Ayak tabanı kaslarında zayıflık ve ayak bileği instabilitesine bağlı denge kaybı riski yüksektir.',
      en: 'High risk of balance issues due to weak arches and ankle instability.'
    },
    recs: {
      tr: 'Ayak bileği güçlendirme, denge tahtası simülasyonları ve taban esnetmeleri.',
      en: 'Ankle stabilization, balance training, and foot arch stretches.'
    }
  }
};

const TRANSLATIONS = {
  tr: {
    brandName: "AstroFit AI",
    navVision: "Vizyonumuz",
    navChart: "Doğum Haritası",
    navContact: "İletişim",
    navLogin: "🔑 Giriş Yap / Üye Ol",
    navWelcome: "Hoş geldin, {name} 🌸",
    navLogout: "Çıkış Yap",
    heroTitle: "Egzersiz & Doğum Haritası",
    heroSubtitle: "Yıldızların bilgeliğini ve yapay zeka destekli yerçekimsiz egzersiz sistemini keşfedin. Doğum haritanıza özel 21 günlük yenilenme programıyla bedeninizi dengeleyin.",
    heroBtn: "Doğum Haritanı Keşfet ✨",
    aboutTitle: "AstroFit AI Vizyonu",
    aboutText: "AstroFit AI, kadim astroloji bilgeliği ile modern biyomekanik teknolojisini bir araya getiren hibrit bir egzersiz platformudur. Doğum haritanızdaki göksel konumlar, vücudunuzun elementer dengelerini ve potansiyel zayıflık alanlarını belirler. Gelişmiş yapay zeka motorumuz (Pose Estimation), web kameranızı kullanarak hareketlerinizin doğruluğunu anlık olarak kontrol eder ve eksik elementinizi dengeleyecek en uygun yerçekimi destek seviyesini simüle eder. Böylece eklemlerinize binen yükü azaltarak sakatlanma riskini minimuma indirir.",
    formTitle: "Doğum Haritanı Hesapla",
    formSubtitle: "Doğum bilgilerinizi eksiksiz girerek element analizinizi yapın.",
    labelName: "Ad Soyad",
    labelDate: "Doğum Tarihi",
    labelTime: "Doğum Saati (Zorunlu)",
    labelLocation: "Doğum Yeri (İl, İlçe, Ülke)",
    placeholderName: "Örn: Jane Doe",
    placeholderLocation: "Doğum yerinizi yazmaya başlayın...",
    btnAnalyze: "Element Analizini Başlat",
    searchingLocation: "Haritalarda Aranıyor...",
    loadingTitle: "Astral Geometri Hesaplanıyor...",
    loadingSubtitle: "{name} için gezegen konumları ve element dağılımları işleniyor...",
    chartSummaryTitle: "{name}'in Doğum Haritası",
    chartSummarySubtitle: "Doğum Tarihi: {date}",
    sunSign: "Güneş",
    moonSign: "Ay",
    ascendantSign: "Yükselen",
    elementalBreakdown: "Element Dağılımı",
    criticalDeficiency: "Kritik Element Yetersizliği!",
    lackingElement: "{element} Elementi Eksik",
    restorationTitle: "21 Günlük Dengeleme Programı",
    aiAssistLevel: "AI Desteği",
    btnWatchVideo: "▶ Videoyu İzle",
    btnStartSession: "Seansı Başlat",
    unlockTitle: "Seansı Başlatmak ve İzlemek için Giriş Yapın",
    unlockText: "Kişiselleştirilmiş 21 günlük planınızı görüntülemek, video seanslarını izlemek ve kamera ile yapay zeka hareket takibini başlatmak için giriş yapmanız veya üye olmanız gerekmektedir.",
    unlockBtn: "Giriş Yap / Üye Ol",
    contactTitle: "AstroFit AI İletişim",
    contactSubtitle: "Sorularınız veya iş birliği talepleriniz için bize ulaşın.",
    contactLocation: "📍 Konum: Burdur, Türkiye",
    contactEmail: "✉ E-posta: hello@astrofit.ai",
    contactRights: "© 2026 AstroFit AI. Tüm hakları saklıdır.",
    
    // Auth Modal
    loginTitle: "Giriş Yap",
    registerTitle: "Kayıt Ol",
    loginSubtitle: "AstroFit AI dünyasına adım atın",
    registerSubtitle: "Yeni hesap oluşturarak platformu kilitsiz kullanın",
    fullNameLabel: "Ad Soyad",
    emailLabel: "E-posta Adresi",
    passwordLabel: "Şifre",
    btnLogin: "Giriş Yap",
    btnRegister: "Kayıt Ol",
    noAccount: "Hesabınız yok mu? Kayıt Olun",
    haveAccount: "Zaten üye misiniz? Giriş Yapın",
    sessionStarted: "Seans Başlatıldı: {routine}",
    sessionClosed: "Seansı Kapat",
    cameraOn: "Kamera Açık",
    cameraOff: "Kamera Kapalı",
    stabilizing: "Denge Kuruluyor...",
    websocketConnected: "Pose Motoru Bağlantısı: Aktif",
    websocketDisconnected: "Pose Motoru Bağlantısı: Çevrimdışı",
    risingCapricornWarning: "🌸 YÜKSELEN OĞLAK KORUMA PROTOKOLÜ AKTİF: Dizlere binen dikey yerçekimi yükü %30 oranında düşürüldü. Eklemleri zorlamayan korumalı poz varyasyonları seçildi.",
    sessionWelcome: "Kamera bağlantınızı açarak yapay zekanın duruşunuzu takip etmesini sağlayın."
  },
  en: {
    brandName: "AstroFit AI",
    navVision: "Our Vision",
    navChart: "Birth Chart",
    navContact: "Contact Us",
    navLogin: "🔑 Sign In / Sign Up",
    navWelcome: "Welcome, {name} 🌸",
    navLogout: "Sign Out",
    heroTitle: "Exercise & Birth Chart",
    heroSubtitle: "Discover the wisdom of the stars combined with AI-powered zero-gravity exercise alignment. Balance your body with a personalized 21-day restoration program.",
    heroBtn: "Discover Your Birth Chart ✨",
    aboutTitle: "AstroFit AI Vision",
    aboutText: "AstroFit AI is a hybrid wellness platform that merges ancient astrological insights with state-of-the-art biomechanical technology. The celestial positions at your birth determine your elemental composition and focus points of physical vulnerability. Our advanced pose estimation engine tracks your movements in real-time via webcam, calculating the optimal virtual gravity assistance level to balance your deficient element, thereby easing joint loading and preventing injuries.",
    formTitle: "Calculate Birth Chart",
    formSubtitle: "Enter your exact birth details to perform element analysis.",
    labelName: "Full Name",
    labelDate: "Date of Birth",
    labelTime: "Time of Birth (Required)",
    labelLocation: "Place of Birth (City, District, Country)",
    placeholderName: "e.g. Jane Doe",
    placeholderLocation: "Start typing your birth city...",
    btnAnalyze: "Start Element Analysis",
    searchingLocation: "Searching Maps...",
    loadingTitle: "Calculating Astral Geometry...",
    loadingSubtitle: "Processing planetary positions and elemental distributions for {name}...",
    chartSummaryTitle: "{name}'s Birth Chart",
    chartSummarySubtitle: "Born on {date}",
    sunSign: "Sun",
    moonSign: "Moon",
    ascendantSign: "Ascendant",
    elementalBreakdown: "Elemental Breakdown",
    criticalDeficiency: "Critical Deficiency Detected!",
    lackingElement: "Lacking {element} Element",
    restorationTitle: "21-Day Restoration Plan",
    aiAssistLevel: "AI Assist",
    btnWatchVideo: "▶ Watch Video",
    btnStartSession: "Start Session",
    unlockTitle: "Sign In to Watch & Start Sessions",
    unlockText: "You must be signed in to view your personalized 21-day plan, watch video sessions, and activate webcam pose tracking.",
    unlockBtn: "Sign In / Sign Up",
    contactTitle: "AstroFit AI Contact",
    contactSubtitle: "Get in touch with us for inquiries and collaborations.",
    contactLocation: "📍 Location: Burdur, Turkey",
    contactEmail: "✉ Email: hello@astrofit.ai",
    contactRights: "© 2026 AstroFit AI. All rights reserved.",
    
    // Auth Modal
    loginTitle: "Sign In",
    registerTitle: "Sign Up",
    loginSubtitle: "Step into the world of AstroFit AI",
    registerSubtitle: "Create a new account to unlock full access",
    fullNameLabel: "Full Name",
    emailLabel: "Email Address",
    passwordLabel: "Password",
    btnLogin: "Sign In",
    btnRegister: "Sign Up",
    noAccount: "Don't have an account? Sign Up",
    haveAccount: "Already have an account? Sign In",
    sessionStarted: "Session Started: {routine}",
    sessionClosed: "Close Session",
    cameraOn: "Camera On",
    cameraOff: "Camera Off",
    stabilizing: "Balancing...",
    websocketConnected: "Pose Engine Connection: Active",
    websocketDisconnected: "Pose Engine Connection: Offline",
    risingCapricornWarning: "🌸 RISING CAPRICORN PROTECTION PROTOCOL ACTIVE: Vertical gravity loading reduced by 30%. Knee-friendly and modified protective poses selected.",
    sessionWelcome: "Activate your camera to allow real-time AI posture feedback."
  }
};

// Helper to generate a 21-day plan based on the deficient element
const generate21DayPlan = (element) => {
  const plan = [];
  const elData = ELEMENTS[element];
  const poses = elData ? elData.poses : [];
  
  for (let i = 1; i <= 21; i++) {
    const pose = poses[(i - 1) % poses.length];
    
    let phase = {};
    let focus = {};
    let duration = {};
    let gravitySetting = {};
    
    if (i <= 7) {
      phase = { tr: 'Aşama 1: Temel Hizalanma (Gün 1-7)', en: 'Phase 1: Alignment & Introduction (Days 1-7)' };
      focus = { tr: 'Temel oluşturma ve esneklik', en: 'Building a foundation and flexibility' };
      duration = { tr: '45 Dakika', en: '45 Mins' };
      gravitySetting = { 
        tr: element === 'earth' ? 'Yerçekimi Desteği %30' : 'Normal Yerçekimi Desteği', 
        en: element === 'earth' ? 'Gravity Assistance 30%' : 'Normal Gravity Assistance' 
      };
    } else if (i <= 14) {
      phase = { tr: 'Aşama 2: Core Güçlenme (Gün 8-14)', en: 'Phase 2: Core Strengthening & Balance (Days 8-14)' };
      focus = { tr: 'Yapay zeka hizalama entegrasyonu', en: 'Integrating Antigravity AI correction' };
      duration = { tr: '45 Dakika', en: '45 Mins' };
      gravitySetting = { 
        tr: element === 'earth' ? 'Yerçekimi Desteği %30' : 'Orta Düzey Yerçekimi Desteği', 
        en: element === 'earth' ? 'Gravity Assistance 30%' : 'Moderate Gravity Assistance' 
      };
    } else {
      phase = { tr: 'Aşama 3: İleri Entegrasyon (Gün 15-21)', en: 'Phase 3: Deep Integration (Days 15-21)' };
      focus = { tr: 'Element dengesini sabitleme', en: 'Mastering element balance' };
      duration = { tr: '45 Dakika', en: '45 Mins' };
      gravitySetting = { 
        tr: element === 'earth' ? 'Yerçekimi Desteği %30' : 'Düşük Yerçekimi Desteği', 
        en: element === 'earth' ? 'Gravity Assistance 30%' : 'Low Gravity Assistance' 
      };
    }
    
    plan.push({
      day: i,
      phase,
      focus,
      routine: {
        tr: `${pose.name} ve Destekleyici Seriler`,
        en: `${pose.name} & Supporting Sequences`
      },
      image: pose.image,
      videoBtnUrl: pose.video,
      duration,
      gravitySetting
    });
  }
  return plan;
};

// Improved astrology calculator using circular-natal-horoscope-js for ephemeris accuracy
const calculateBirthChart = (name, date, time, lat, lng) => {
  const [yearStr, monthStr, dayStr] = date.split('-');
  const year = parseInt(yearStr);
  const month = parseInt(monthStr) - 1; // 0-11 for ephemeris
  const day = parseInt(dayStr);
  
  let timeStr = time || "12:00";
  let [hours, mins] = timeStr.split(':').map(Number);
  
  const latitude = lat || 37.7250; // default Burdur lat
  const longitude = lng || 30.2908; // default Burdur lng

  const origin = new Origin({
    year: year,
    month: month,
    date: day,
    hour: hours,
    minute: mins,
    latitude: latitude,
    longitude: longitude,
  });

  const horoscope = new Horoscope({
    origin: origin,
    houseSystem: "placidus",
    zodiac: "tropical",
    aspectPoints: [],
    aspectWithPoints: [],
    aspectTypes: [],
    customOrbs: {},
    language: 'en'
  });

  const getElementFromSignName = (signName) => {
    const fire = ['Aries', 'Leo', 'Sagittarius'];
    const earth = ['Taurus', 'Virgo', 'Capricorn'];
    const air = ['Gemini', 'Libra', 'Aquarius'];
    const water = ['Cancer', 'Scorpio', 'Pisces'];
    if (fire.includes(signName)) return 'fire';
    if (earth.includes(signName)) return 'earth';
    if (air.includes(signName)) return 'air';
    return 'water';
  };

  const sunSign = horoscope.CelestialBodies.sun.Sign.label;
  const moonSign = horoscope.CelestialBodies.moon.Sign.label;
  const ascendantSign = horoscope.Ascendant.Sign.label;

  // Weighted element calculation
  let dist = { earth: 0, fire: 0, air: 0, water: 0 }; 
  
  const addWeight = (planetKey, weight) => {
    let sign;
    if (planetKey === 'ascendant') {
       sign = horoscope.Ascendant.Sign.label;
    } else {
       sign = horoscope.CelestialBodies[planetKey].Sign.label;
    }
    dist[getElementFromSignName(sign)] += weight;
  };

  addWeight('ascendant', 20);
  addWeight('sun', 20);
  addWeight('moon', 20);
  addWeight('mercury', 8);
  addWeight('venus', 8);
  addWeight('mars', 8);
  addWeight('jupiter', 4);
  addWeight('saturn', 4);
  addWeight('uranus', 3);
  addWeight('neptune', 3);
  addWeight('pluto', 2);

  // Normalize weights to percentages
  const totalWeight = Object.values(dist).reduce((a, b) => a + b, 0);
  const distribution = [
    { element: 'earth', value: Math.round((dist.earth / totalWeight) * 100) },
    { element: 'fire', value: Math.round((dist.fire / totalWeight) * 100) },
    { element: 'air', value: Math.round((dist.air / totalWeight) * 100) },
    { element: 'water', value: Math.round((dist.water / totalWeight) * 100) },
  ];
  
  // Sort weakest to strongest
  const sortedDist = [...distribution].sort((a, b) => a.value - b.value);
  const deficient = sortedDist[0];
  const dominant = sortedDist[3];

  return {
    distribution: distribution, // original array for breakdown display
    deficientElement: deficient.element,
    dominantElement: dominant.element,
    sunSign: sunSign,
    moonSign: moonSign,
    ascendantSign: ascendantSign,
    plan: generate21DayPlan(deficient.element)
  };
};

function App() {
  const [lang, setLang] = useState('tr');
  const [currentUser, setCurrentUser] = useState(null);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState('login');
  const [authForm, setAuthForm] = useState({ email: '', password: '', name: '' });
  const [authError, setAuthError] = useState('');
  const [toastMessage, setToastMessage] = useState('');
  
  // Video preview states
  const [previewVideoId, setPreviewVideoId] = useState(null);
  const [previewVideoTitle, setPreviewVideoTitle] = useState('');
  
  // Main UI states
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({ name: '', date: '', time: '', location: '', lat: null, lng: null });
  const [chartResult, setChartResult] = useState(null);

  // Autocomplete states
  const [locationSuggestions, setLocationSuggestions] = useState([]);
  const [isSearchingLocation, setIsSearchingLocation] = useState(false);

  // Active session and WebSockets
  const [activeSession, setActiveSession] = useState(null); // { day, routine, element }
  const [activeVideoId, setActiveVideoId] = useState('');
  const [cameraOn, setCameraOn] = useState(false);
  const [completedDays, setCompletedDays] = useState([]);
  const [telemetry, setTelemetry] = useState(null);
  const [wsStatus, setWsStatus] = useState('disconnected');
  
  const wsRef = useRef(null);
  const videoRef = useRef(null);
  const streamRef = useRef(null);

  // Load auth state, progress, and birth chart form data on mount
  useEffect(() => {
    const storedUser = localStorage.getItem('astrofit_user');
    if (storedUser) {
      try {
        const u = JSON.parse(storedUser);
        setCurrentUser(u);
      } catch (e) {
        console.error(e);
      }
    }

    // Load progress
    const progress = localStorage.getItem('astroProgress');
    if (progress) {
      try {
        setCompletedDays(JSON.parse(progress));
      } catch (e) {
        console.error("Error loading astroProgress:", e);
      }
    } else {
      // Fallback to legacy user-specific progress if available
      if (storedUser) {
        try {
          const u = JSON.parse(storedUser);
          const legacyProgress = localStorage.getItem(`astrofit_progress_${u.email}`);
          if (legacyProgress) {
            setCompletedDays(JSON.parse(legacyProgress));
          }
        } catch (e) {
          console.error(e);
        }
      }
    }

    // Load birth chart form data and auto-calculate to skip form
    const storedAstroData = localStorage.getItem('userAstroData');
    if (storedAstroData) {
      try {
        const parsed = JSON.parse(storedAstroData);
        if (parsed && parsed.formData && parsed.chartResult) {
          setFormData(parsed.formData);
          setChartResult(parsed.chartResult);
          setStep(3);
        }
      } catch (e) {
        console.error("Error loading userAstroData:", e);
      }
    } else {
      const storedAstroForm = localStorage.getItem('astroFormData');
      if (storedAstroForm) {
        try {
          const parsedForm = JSON.parse(storedAstroForm);
          setFormData(parsedForm);
          const result = calculateBirthChart(parsedForm.name, parsedForm.date, parsedForm.time, parsedForm.lat, parsedForm.lng);
          setChartResult(result);
          setStep(3);
        } catch (e) {
          console.error("Error loading astroFormData:", e);
        }
      }
    }
  }, []);

  // Manage WebSockets telemetry connection
  useEffect(() => {
    if (activeSession && cameraOn) {
      const ws = new WebSocket('ws://localhost:8765');
      wsRef.current = ws;
      
      ws.onopen = () => {
        setWsStatus('connected');
      };
      
      ws.onmessage = (event) => {
        try {
          const data = JSON.parse(event.data);
          setTelemetry(data);
        } catch (err) {
          console.error("WS message error:", err);
        }
      };
      
      ws.onclose = () => {
        setWsStatus('disconnected');
        setTelemetry(null);
      };
      
      return () => {
        if (wsRef.current) {
          wsRef.current.close();
        }
      };
    } else {
      if (wsRef.current) {
        wsRef.current.close();
        wsRef.current = null;
      }
      setTelemetry(null);
      setWsStatus('disconnected');
    }
  }, [activeSession, cameraOn]);

  // Manage camera media stream
  useEffect(() => {
    if (cameraOn && activeSession) {
      navigator.mediaDevices.getUserMedia({ video: { width: 300, height: 300 } })
        .then(stream => {
          streamRef.current = stream;
          if (videoRef.current) {
            videoRef.current.srcObject = stream;
          }
        })
        .catch(err => {
          console.error("Camera access error:", err);
          triggerToast(lang === 'tr' ? "Kamera erişimi reddedildi veya bulunamadı!" : "Camera access denied or not found!");
          setCameraOn(false);
        });
    } else {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop());
        streamRef.current = null;
      }
      if (videoRef.current) {
        videoRef.current.srcObject = null;
      }
    }
    
    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop());
      }
    };
  }, [cameraOn, activeSession]);

  // Translation helper
  const t = (key, vars = {}) => {
    let text = TRANSLATIONS[lang]?.[key] || TRANSLATIONS['en']?.[key] || key;
    Object.keys(vars).forEach(vKey => {
      text = text.replace(`{${vKey}}`, vars[vKey]);
    });
    return text;
  };

  const triggerToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage('');
    }, 4000);
  };

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Autocomplete using Nominatim OSM API
  const handleLocationChange = async (e) => {
    const val = e.target.value;
    setFormData({ ...formData, location: val });
    
    if (val.length > 2) {
      setIsSearchingLocation(true);
      try {
        const res = await fetch(`https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(val)}&format=json&addressdetails=1&limit=5`, {
          headers: {
            'Accept-Language': lang
          }
        });
        const data = await res.json();
        
        const suggestions = data.map(item => {
          const addr = item.address || {};
          const city = addr.city || addr.town || addr.village || addr.suburb || addr.county || '';
          const state = addr.state || '';
          const country = addr.country || '';
          
          let label = '';
          if (city) label += city;
          if (state && state !== city) label += (label ? ', ' : '') + state;
          if (country) label += (label ? ', ' : '') + country;
          if (!label) label = item.display_name;
          
          return {
            label: label,
            lat: parseFloat(item.lat),
            lng: parseFloat(item.lon)
          };
        })
        .filter((v, i, a) => a.findIndex(t => t.label === v.label) === i);
        
        setLocationSuggestions(suggestions);
      } catch (err) {
        console.error("Geocoding API error (Nominatim):", err);
      }
      setIsSearchingLocation(false);
    } else {
      setLocationSuggestions([]);
    }
  };

  const handleSelectLocation = (locObj) => {
    setFormData({ ...formData, location: locObj.label, lat: locObj.lat, lng: locObj.lng });
    setLocationSuggestions([]);
  };

  const handleAnalyze = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.date || !formData.time || !formData.location) return;
    
    setStep(2); // Loader step
    setTimeout(() => {
      const result = calculateBirthChart(formData.name, formData.date, formData.time, formData.lat, formData.lng);
      setChartResult(result);
      setStep(3);
      // Save birth chart form data and computed result to local storage
      const data = { formData, chartResult: result };
      localStorage.setItem('userAstroData', JSON.stringify(data));
      localStorage.setItem('astroFormData', JSON.stringify(formData));
    }, 2000);
  };

  const handleStartSession = (dayPlan) => {
    if (!currentUser) {
      setIsAuthModalOpen(true);
      return;
    }
    const element = chartResult.deficientElement;
    setActiveSession({
      day: dayPlan.day,
      routine: dayPlan.routine[lang],
      element: element
    });
    
    // Set video based on current day's routine video ID
    if (dayPlan.videoBtnUrl) {
      setActiveVideoId(dayPlan.videoBtnUrl);
    } else if (ELEMENTS[element] && ELEMENTS[element].videos.length > 0) {
      setActiveVideoId(ELEMENTS[element].videos[0].embedId);
    }
    setCameraOn(true);
  };

  const toggleDayCompletion = (day) => {
    if (!currentUser) {
      setIsAuthModalOpen(true);
      return;
    }
    const isCompleted = completedDays.includes(day);
    let updated;
    if (isCompleted) {
      updated = completedDays.filter(d => d !== day);
    } else {
      updated = [...completedDays, day];
      triggerToast(lang === 'tr' ? `${day}. Gün Egzersizi Tamamlandı! 🎉` : `Day ${day} Workout Completed! 🎉`);
    }
    setCompletedDays(updated);
    localStorage.setItem('astroProgress', JSON.stringify(updated));
    localStorage.setItem(`astrofit_progress_${currentUser.email}`, JSON.stringify(updated));
  };

  const handleResetAstroData = () => {
    localStorage.removeItem('astroFormData');
    localStorage.removeItem('astroProgress');
    localStorage.removeItem('userAstroData');
    setChartResult(null);
    setFormData({ name: '', date: '', time: '', location: '', lat: null, lng: null });
    setCompletedDays([]);
    setActiveSession(null);
    setCameraOn(false);
    setStep(1);
    triggerToast(lang === 'tr' ? "Harita verileri ve ilerleme sıfırlandı." : "Chart data and progress reset.");
  };

  const handleLogout = () => {
    localStorage.removeItem('astrofit_user');
    localStorage.removeItem('astroFormData');
    localStorage.removeItem('astroProgress');
    localStorage.removeItem('userAstroData');
    setCurrentUser(null);
    setCompletedDays([]);
    setChartResult(null);
    setFormData({ name: '', date: '', time: '', location: '', lat: null, lng: null });
    setActiveSession(null);
    setCameraOn(false);
    setStep(1);
    triggerToast(lang === 'tr' ? "Çıkış yapıldı ve tüm veriler temizlendi." : "Logged out and all data cleared.");
  };

  const handleAuthSubmit = (e) => {
    e.preventDefault();
    setAuthError('');
    
    if (authMode === 'register') {
      if (!authForm.name || !authForm.email || !authForm.password) {
        setAuthError(lang === 'tr' ? 'Lütfen tüm alanları doldurun.' : 'Please fill in all fields.');
        return;
      }
      
      const users = JSON.parse(localStorage.getItem('astrofit_users') || '[]');
      if (users.find(u => u.email === authForm.email)) {
        setAuthError(lang === 'tr' ? 'Bu e-posta adresi zaten kayıtlı.' : 'This email is already registered.');
        return;
      }
      
      const newUser = { name: authForm.name, email: authForm.email, password: authForm.password };
      users.push(newUser);
      localStorage.setItem('astrofit_users', JSON.stringify(users));
      localStorage.setItem('astrofit_user', JSON.stringify(newUser));
      
      setCurrentUser(newUser);
      setCompletedDays([]);
      setIsAuthModalOpen(false);
      triggerToast(lang === 'tr' ? 'Hesap başarıyla oluşturuldu! 🌸' : 'Account created successfully! 🌸');
    } else {
      const users = JSON.parse(localStorage.getItem('astrofit_users') || '[]');
      const user = users.find(u => u.email === authForm.email && u.password === authForm.password);
      if (!user) {
        setAuthError(lang === 'tr' ? 'E-posta adresi veya şifre hatalı.' : 'Invalid email or password.');
        return;
      }
      
      localStorage.setItem('astrofit_user', JSON.stringify(user));
      setCurrentUser(user);
      
      const progress = localStorage.getItem(`astrofit_progress_${user.email}`);
      setCompletedDays(progress ? JSON.parse(progress) : []);
      setIsAuthModalOpen(false);
      triggerToast(lang === 'tr' ? `Hoş geldin, ${user.name}! ✨` : `Welcome, ${user.name}! ✨`);
    }
  };

  const getSkelCoord = (coordArray, defaultVal) => {
    if (!telemetry || !coordArray) return defaultVal;
    return [(1 - coordArray[0]) * 280 + 10, coordArray[1] * 280 + 10];
  };

  const renderSVGTracker = (transparent = false) => {
    const defaultCoords = {
      lShoulder: [80, 80], rShoulder: [200, 80],
      lHip: [100, 160], rHip: [180, 160],
      lKnee: [100, 220], rKnee: [180, 220],
      lAnkle: [100, 270], rAnkle: [180, 270],
      cog: [140, 160]
    };

    const lShoulder = getSkelCoord(telemetry?.left_shoulder, defaultCoords.lShoulder);
    const rShoulder = getSkelCoord(telemetry?.right_shoulder, defaultCoords.rShoulder);
    const lHip = getSkelCoord(telemetry?.left_hip, defaultCoords.lHip);
    const rHip = getSkelCoord(telemetry?.right_hip, defaultCoords.rHip);
    const lKnee = getSkelCoord(telemetry?.left_knee, defaultCoords.lKnee);
    const rKnee = getSkelCoord(telemetry?.right_knee, defaultCoords.rKnee);
    const lAnkle = getSkelCoord(telemetry?.left_ankle, defaultCoords.lAnkle);
    const rAnkle = getSkelCoord(telemetry?.right_ankle, defaultCoords.rAnkle);

    const cogX = (lHip[0] + rHip[0]) / 2;
    const cogY = (lHip[1] + rHip[1]) / 2;
    const neck = [(lShoulder[0] + rShoulder[0]) / 2, (lShoulder[1] + rShoulder[1]) / 2];
    const head = [neck[0], neck[1] - 25];

    let supportX = cogX;
    let isSingleLeg = telemetry?.is_balancing || false;
    
    if (isSingleLeg) {
      supportX = lAnkle[1] > rAnkle[1] ? lAnkle[0] : rAnkle[0];
    }

    const jointLineColor = 'rgba(61, 49, 53, 0.4)';
    const headOutlineColor = '#3d3135';
    
    let liveColor = '#ffccd5'; 
    if (telemetry) {
      if (telemetry.gravity_load === 'High') {
        liveColor = '#ff4d6d'; 
      } else if (telemetry.gravity_load === 'Moderate') {
        liveColor = '#f59e0b'; 
      } else {
        liveColor = '#10b981'; 
      }
    }

    return (
      <div style={{ position: 'relative', width: '300px', height: '300px', background: transparent ? 'transparent' : 'rgba(255,255,255,0.4)', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <svg width="300" height="300" viewBox="0 0 300 300" style={{ pointerEvents: 'none' }}>
          {/* Head */}
          <circle cx={head[0]} cy={head[1]} r="18" fill="none" stroke={jointLineColor} strokeWidth="4" />
          
          {/* Torso/Shoulders/Hips */}
          <line x1={lShoulder[0]} y1={lShoulder[1]} x2={rShoulder[0]} y2={rShoulder[1]} stroke={jointLineColor} strokeWidth="4" strokeLinecap="round" />
          <line x1={neck[0]} y1={neck[1]} x2={cogX} y2={cogY} stroke={jointLineColor} strokeWidth="4" strokeLinecap="round" />
          <line x1={lHip[0]} y1={lHip[1]} x2={rHip[0]} y2={rHip[1]} stroke={jointLineColor} strokeWidth="4" strokeLinecap="round" />
          
          {/* Connections Shoulder to Hip */}
          <line x1={lShoulder[0]} y1={lShoulder[1]} x2={lHip[0]} y2={lHip[1]} stroke={jointLineColor} strokeWidth="4" strokeLinecap="round" />
          <line x1={rShoulder[0]} y1={rShoulder[1]} x2={rHip[0]} y2={rHip[1]} stroke={jointLineColor} strokeWidth="4" strokeLinecap="round" />

          {/* Legs */}
          <line x1={lHip[0]} y1={lHip[1]} x2={lKnee[0]} y2={lKnee[1]} stroke={jointLineColor} strokeWidth="4" strokeLinecap="round" />
          <line x1={lKnee[0]} y1={lKnee[1]} x2={lAnkle[0]} y2={lAnkle[1]} stroke={jointLineColor} strokeWidth="4" strokeLinecap="round" />

          <line x1={rHip[0]} y1={rHip[1]} x2={rKnee[0]} y2={rKnee[1]} stroke={jointLineColor} strokeWidth="4" strokeLinecap="round" />
          <line x1={rKnee[0]} y1={rKnee[1]} x2={rAnkle[0]} y2={rAnkle[1]} stroke={jointLineColor} strokeWidth="4" strokeLinecap="round" />

          {isSingleLeg && (
            <circle cx={supportX} cy={lAnkle[1] > rAnkle[1] ? lAnkle[1] : rAnkle[1]} r="8" fill="none" stroke={liveColor} strokeWidth="2" className="ping-effect" />
          )}

          {/* Center of Gravity */}
          <circle cx={cogX} cy={cogY} r="8" fill={liveColor} stroke={headOutlineColor} strokeWidth="2" style={{ transition: 'all 0.1s ease' }} />
          
          {isSingleLeg && (
            <line x1={cogX} y1={cogY} x2={supportX} y2={cogY} stroke={liveColor} strokeWidth="2" />
          )}
        </svg>

        {/* Floating Calibration Indicators */}
        {chartResult?.deficientElement === 'air' && telemetry?.is_balancing && telemetry.stability_score < 75 && (
          <div style={{ position: 'absolute', top: '10px', left: '10px', right: '10px', background: 'rgba(255,77,109,0.9)', padding: '0.4rem', borderRadius: '6px', fontSize: '0.75rem', fontWeight: 'bold', color: 'white', textAlign: 'center', animation: 'blink 1s infinite' }}>
            {lang === 'tr' ? '✨ UYARI: HİZALANIN!' : '✨ WARNING: ALIGN BODY!'}
          </div>
        )}
      </div>
    );
  };

  const renderActiveSession = () => {
    const element = activeSession.element;
    const routine = activeSession.routine;
    const day = activeSession.day;
    
    const getDropdownVideos = () => {
      const list = [];
      if (!element || !ELEMENTS[element]) return list;
      
      // Add poses videos
      ELEMENTS[element].poses.forEach(pose => {
        list.push({
          name: `${lang === 'tr' ? 'Egzersiz: ' : 'Exercise: '} ${pose.name}`,
          embedId: pose.video
        });
      });
      
      // Add general videos
      ELEMENTS[element].videos.forEach(vid => {
        if (!list.some(v => v.embedId === vid.embedId)) {
          list.push({
            name: vid.name,
            embedId: vid.embedId
          });
        }
      });
      
      return list;
    };
    
    const embedUrl = activeVideoId ? (activeVideoId.includes('youtube.com') ? activeVideoId : `https://www.youtube.com/embed/${activeVideoId}`) : '';
    
    return (
      <div style={{ animation: 'fadeIn 0.5s ease-in' }}>
        {/* UPPER NAVIGATION BAR */}
        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center', 
          marginBottom: '2rem', 
          background: 'rgba(255,255,255,0.4)', 
          padding: '1rem 1.5rem', 
          borderRadius: '16px', 
          border: '1px solid rgba(255,182,193,0.3)',
          boxShadow: '0 4px 20px rgba(255, 182, 193, 0.05)',
          backdropFilter: 'blur(8px)'
        }}>
          <button 
            onClick={() => { setActiveSession(null); setCameraOn(false); }}
            style={{ 
              background: 'rgba(255, 255, 255, 0.7)', border: '1px solid rgba(255,182,193,0.4)', 
              padding: '0.6rem 1.2rem', borderRadius: '50px', fontWeight: 'bold', color: '#3d3135', cursor: 'pointer',
              display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.9rem',
              transition: 'all 0.3s'
            }}
            onMouseOver={(e) => e.currentTarget.style.transform = 'translateX(-2px)'}
            onMouseOut={(e) => e.currentTarget.style.transform = 'translateX(0)'}
          >
            ← {t('sessionClosed')}
          </button>
          
          <h2 style={{ 
            fontSize: '1.4rem', 
            color: '#3d3135', 
            fontWeight: '700', 
            margin: 0,
            background: 'linear-gradient(45deg, #3d3135, #8c767e)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent'
          }}>
            {lang === 'tr' ? `${day}. Gün: ${routine}` : `Day ${day}: ${routine}`}
          </h2>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
            <span style={{ 
              fontSize: '0.9rem', 
              fontWeight: 'bold',
              background: 'linear-gradient(45deg, #ffccd5, #cba6f7)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              animation: 'sparkleGlow 2s ease-in-out infinite alternate',
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem'
            }}>
              ● {cameraOn 
                ? (lang === 'tr' ? `AI Stabilite: %${telemetry ? telemetry.stability_score : 0}` : `AI Stability: ${telemetry ? telemetry.stability_score : 0}%`)
                : (lang === 'tr' ? 'Kamera Kapalı' : 'Camera Offline')}
            </span>
          </div>
        </div>
        
        {isRisingCapricorn && (
          <div style={{ 
            background: 'rgba(168,230,207,0.3)', border: '1px solid #a8e6cf', 
            borderRadius: '12px', padding: '1rem', color: '#2d5a27', 
            marginBottom: '1.5rem', fontWeight: '500', fontSize: '0.95rem'
          }}>
            {t('risingCapricornWarning')}
          </div>
        )}
        
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
          {/* Left panel: Embedded Video (16:9 widescreen layout) */}
          <div className="glass" style={{ 
            borderRadius: '24px', 
            padding: '1.2rem',
            border: '1px solid rgba(255,182,193,0.35)',
            boxShadow: '0 8px 32px rgba(255, 182, 193, 0.08)',
            display: 'flex', 
            flexDirection: 'column', 
            gap: '1rem' 
          }}>
            <div style={{ 
              width: '100%', 
              aspectRatio: '16/9', 
              borderRadius: '16px', 
              overflow: 'hidden', 
              background: '#000',
              border: '1px solid rgba(255,182,193,0.1)'
            }}>
              {embedUrl ? (
                <iframe 
                  width="100%" 
                  height="100%" 
                  src={embedUrl} 
                  title="Exercise Video" 
                  frameBorder="0" 
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                  allowFullScreen
                ></iframe>
              ) : (
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', color: '#fff' }}>
                  No video selected
                </div>
              )}
            </div>
            
            {/* Horizontal pose transition selector */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
              <span style={{ fontSize: '0.8rem', fontWeight: 'bold', color: '#8c767e', paddingLeft: '0.2rem' }}>
                🧘‍♀️ {lang === 'tr' ? 'Diğer Pozlara Geçiş Yap:' : 'Transition to Other Poses:'}
              </span>
              <div className="pose-selector-row" style={{ 
                display: 'flex', 
                gap: '0.6rem', 
                overflowX: 'auto', 
                padding: '0.2rem 0.2rem 0.6rem 0.2rem', 
                whiteSpace: 'nowrap'
              }}>
                {getDropdownVideos().map((vid, vIdx) => {
                  const isActive = activeVideoId === vid.embedId;
                  return (
                    <button
                      key={vIdx}
                      onClick={() => setActiveVideoId(vid.embedId)}
                      style={{
                        background: isActive ? 'linear-gradient(45deg, #ffccd5, #bae1ff)' : 'rgba(255, 255, 255, 0.6)',
                        border: isActive ? '1px solid rgba(255,182,193,0.6)' : '1px solid rgba(255,182,193,0.25)',
                        padding: '0.5rem 1.1rem',
                        borderRadius: '50px',
                        fontSize: '0.85rem',
                        fontWeight: '700',
                        color: '#3d3135',
                        cursor: 'pointer',
                        transition: 'all 0.3s',
                        boxShadow: isActive ? '0 4px 12px rgba(255,182,193,0.2)' : 'none',
                        flexShrink: 0
                      }}
                      onMouseOver={(e) => {
                        if (!isActive) e.currentTarget.style.background = 'rgba(255,255,255,0.9)';
                      }}
                      onMouseOut={(e) => {
                        if (!isActive) e.currentTarget.style.background = 'rgba(255, 255, 255, 0.6)';
                      }}
                    >
                      {vid.name}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
          
          {/* Right panel: Camera + SVG overlay (16:9 widescreen layout) */}
          <div className="glass" style={{ 
            borderRadius: '24px', 
            padding: '1.2rem',
            border: '1px solid rgba(255,182,193,0.35)',
            boxShadow: '0 8px 32px rgba(255, 182, 193, 0.08)',
            display: 'flex', 
            flexDirection: 'column', 
            gap: '1rem',
            justifyContent: 'space-between'
          }}>
            <div style={{ 
              position: 'relative', 
              width: '100%', 
              aspectRatio: '16/9', 
              borderRadius: '16px', 
              overflow: 'hidden',
              background: 'rgba(255,182,193,0.05)',
              border: '1px solid rgba(255,182,193,0.1)'
            }}>
              {cameraOn ? (
                <>
                  <video 
                    ref={videoRef} 
                    autoPlay 
                    playsInline 
                    muted 
                    style={{ 
                      width: '100%', 
                      height: '100%', 
                      objectFit: 'cover', 
                      transform: 'scaleX(-1)'
                    }}
                  />
                  <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 10, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <div style={{ transform: 'scale(0.85)' }}>
                      {renderSVGTracker(true)}
                    </div>
                  </div>
                </>
              ) : (
                <div style={{ 
                  display: 'flex', 
                  flexDirection: 'column', 
                  alignItems: 'center', 
                  justifyContent: 'center', 
                  height: '100%', 
                  color: '#8c767e', 
                  textAlign: 'center',
                  padding: '1.5rem', 
                  gap: '0.8rem'
                }}>
                  <div style={{ fontSize: '2.5rem' }}>📷</div>
                  <p style={{ fontSize: '0.9rem', margin: 0, fontWeight: '500' }}>{t('sessionWelcome')}</p>
                  <button 
                    onClick={() => setCameraOn(true)}
                    style={{ 
                      background: 'linear-gradient(45deg, #ffccd5, #bae1ff)', 
                      border: 'none', 
                      padding: '0.6rem 1.6rem', 
                      borderRadius: '50px', 
                      fontWeight: 'bold', 
                      color: '#3d3135', 
                      cursor: 'pointer', 
                      fontSize: '0.95rem',
                      boxShadow: '0 4px 15px rgba(255,182,193,0.2)',
                      transition: 'all 0.3s'
                    }}
                    onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
                    onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}
                  >
                    {lang === 'tr' ? 'Kamerayı Aç' : 'Enable Camera'}
                  </button>
                </div>
              )}
            </div>
            
            {cameraOn && (
              <div style={{ 
                background: 'rgba(255,255,255,0.6)', 
                borderRadius: '16px', 
                padding: '0.8rem 1rem',
                border: '1px solid rgba(255,182,193,0.3)', 
                display: 'flex', 
                flexDirection: 'column', 
                gap: '0.4rem'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem' }}>
                  <span style={{ color: '#8c767e', fontWeight: '500' }}>{lang === 'tr' ? 'Stabilite Skoru' : 'Stability Score'}:</span>
                  <strong style={{ color: '#3d3135' }}>
                    {telemetry ? `${telemetry.stability_score}%` : t('stabilizing')}
                  </strong>
                </div>
                
                <div style={{ background: 'rgba(0,0,0,0.05)', height: '8px', borderRadius: '4px', overflow: 'hidden' }}>
                  <div 
                    style={{ 
                      width: telemetry ? `${telemetry.stability_score}%` : '0%', 
                      height: '100%', 
                      backgroundColor: telemetry?.stability_score >= 95 ? '#10b981' : telemetry?.stability_score < 75 ? '#ff4d6d' : '#f59e0b',
                      transition: 'width 0.2s ease'
                    }}
                  ></div>
                </div>
                
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', marginTop: '0.1rem' }}>
                  <span style={{ color: '#8c767e', fontWeight: '500' }}>{lang === 'tr' ? 'Yerçekimi Yükü' : 'Gravity Load'}:</span>
                  <span style={{ 
                    fontWeight: 'bold', 
                    color: telemetry?.gravity_load === 'High' ? '#ff4d6d' : telemetry?.gravity_load === 'Moderate' ? '#f59e0b' : '#10b981' 
                  }}>
                    {telemetry ? (lang === 'tr' ? (telemetry.gravity_load === 'Neutralized' ? 'Nötrlendi' : telemetry.gravity_load === 'Moderate' ? 'Orta' : 'Yüksek') : telemetry.gravity_load) : '-'}
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  const isRisingCapricorn = chartResult?.ascendantSign === 'Capricorn';
  const completedDaysCount = completedDays.length;
  const exactPercent = ((completedDaysCount / 21) * 100).toFixed(2);
  const approxPercent = Math.round((completedDaysCount / 21) * 20) * 5;
  const selectedPose = previewVideoId ? { video: previewVideoId, title: previewVideoTitle } : null;

  return (
    <>
      {/* Ambient Moving Video Background */}
      <div className="cosmic-bg" style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', zIndex: -2, overflow: 'hidden' }}>
        <video 
          autoPlay 
          loop 
          muted 
          playsInline 
          style={{
            position: 'absolute', top: 0, left: 0, width: '100%', height: '100%',
            objectFit: 'cover', opacity: 0.18, pointerEvents: 'none'
          }}
        >
          <source src="https://assets.mixkit.co/videos/preview/mixkit-fluid-pastel-colors-ink-underwater-42998-large.mp4" type="video/mp4" />
        </video>
      </div>

      {/* Toast Notification */}
      {toastMessage && (
        <div style={{
          position: 'fixed', bottom: '20px', right: '20px', zIndex: 1100,
          background: 'rgba(255, 255, 255, 0.95)', border: '1px solid #ffccd5', borderRadius: '12px',
          padding: '1rem 1.5rem', color: '#3d3135', fontWeight: '500',
          boxShadow: '0 8px 32px rgba(255, 182, 193, 0.25)',
          animation: 'fadeIn 0.3s ease-in-out',
          display: 'flex', gap: '0.8rem', alignItems: 'center'
        }}>
          <div>{toastMessage}</div>
        </div>
      )}

      {/* Fire Element Ambient Glow */}
      {chartResult?.deficientElement === 'fire' && step === 3 && (
        <div className="fire-ambient-overlay"></div>
      )}
      {chartResult?.deficientElement === 'water' && step === 3 && (
        <div className="water-wave-overlay"></div>
      )}

      {/* STICKY NAVBAR */}
      <nav style={{
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        padding: '1.2rem 2rem', maxWidth: '1200px', margin: '0 auto',
        borderBottom: '1px solid rgba(255,182,193,0.15)',
        position: 'relative', zIndex: 100
      }}>
        <div 
          style={{ fontSize: '1.6rem', fontWeight: '700', color: '#3d3135', display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}
          onClick={() => { setStep(1); setChartResult(null); setActiveSession(null); }}
        >
          ✨ <span style={{ background: 'linear-gradient(45deg, #ffccd5, #bae1ff)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', fontWeight: '800' }}>{t('brandName')}</span>
        </div>
        
        <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
          {step !== 3 && (
            <>
              <a href="#about" style={{ color: '#8c767e', textDecoration: 'none', fontWeight: '500', fontSize: '1rem' }}>{t('navVision')}</a>
              <a href="#calculator" style={{ color: '#8c767e', textDecoration: 'none', fontWeight: '500', fontSize: '1rem' }}>{t('navChart')}</a>
              <a href="#contact" style={{ color: '#8c767e', textDecoration: 'none', fontWeight: '500', fontSize: '1rem' }}>{t('navContact')}</a>
            </>
          )}
        </div>

        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          {/* Recalculate Button (only shown if birth chart computed) */}
          {chartResult && (
            <button 
              onClick={handleResetAstroData}
              style={{
                background: 'rgba(255,255,255,0.7)', border: '1px solid rgba(255,182,193,0.4)',
                padding: '0.5rem 1.2rem', borderRadius: '50px', fontWeight: 'bold', color: '#3d3135', cursor: 'pointer',
                fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '0.3rem',
                boxShadow: '0 2px 8px rgba(255,182,193,0.1)'
              }}
            >
              🔄 {lang === 'tr' ? 'Yeniden Hesapla' : 'Recalculate'}
            </button>
          )}

          {/* Language Selector */}
          <button 
            onClick={() => setLang(lang === 'tr' ? 'en' : 'tr')}
            style={{
              background: 'rgba(255,255,255,0.7)', border: '1px solid rgba(255,182,193,0.4)',
              padding: '0.5rem 1rem', borderRadius: '50px', fontWeight: 'bold', color: '#3d3135', cursor: 'pointer',
              fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '0.3rem'
            }}
          >
            <Globe size={16} /> {lang === 'tr' ? 'EN' : 'TR'}
          </button>

          {/* Auth Status button */}
          {currentUser ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <span style={{ fontSize: '0.95rem', fontWeight: '600', color: '#3d3135' }}>
                {t('navWelcome', { name: currentUser.name })}
              </span>
              <button 
                onClick={handleLogout}
                style={{
                  background: 'rgba(255,77,109,0.1)', border: '1px solid rgba(255,77,109,0.3)',
                  padding: '0.5rem 1rem', borderRadius: '50px', fontWeight: 'bold', color: '#ff4d6d', cursor: 'pointer',
                  fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '0.3rem'
                }}
              >
                <LogOut size={14} /> {t('navLogout')}
              </button>
            </div>
          ) : (
            <button 
              onClick={() => { setAuthMode('login'); setIsAuthModalOpen(true); }}
              style={{
                background: 'linear-gradient(45deg, #ffccd5, #bae1ff)', border: 'none',
                padding: '0.5rem 1.2rem', borderRadius: '50px', fontWeight: 'bold', color: '#3d3135', cursor: 'pointer',
                fontSize: '0.85rem', boxShadow: '0 4px 15px rgba(255,182,193,0.15)'
              }}
            >
              {t('navLogin')}
            </button>
          )}
        </div>
      </nav>

      {/* MAIN CONTAINER */}
      <div className="app-container" style={{ padding: '2rem', maxWidth: '1200px', margin: '0 auto', minHeight: '80vh' }}>
        
        {/* HERO SECTION */}
        {step !== 3 && (
          <header style={{ textAlign: 'center', padding: '5rem 0 3rem 0', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.5rem', animation: 'fadeIn 0.8s ease-out' }}>
            <h1 className="sparkling" style={{ 
              fontSize: '4rem', 
              fontWeight: '800', 
              margin: 0,
              color: '#3d3135',
              lineHeight: '1.1'
            }}>
              {t('heroTitle')}
            </h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: '1.25rem', maxWidth: '700px', margin: '0 auto', lineHeight: '1.6', fontWeight: '400' }}>
              {t('heroSubtitle')}
            </p>
            <button 
              onClick={() => document.getElementById('calculator')?.scrollIntoView({ behavior: 'smooth' })}
              style={{
                marginTop: '1rem', padding: '1rem 2.5rem', borderRadius: '50px', border: 'none',
                background: 'linear-gradient(45deg, #ffccd5, #cba6f7)', color: '#3d3135', fontSize: '1.15rem', fontWeight: 'bold',
                cursor: 'pointer', boxShadow: '0 6px 20px rgba(255,182,193,0.3)', transition: 'all 0.3s'
              }}
              onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
              onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}
            >
              {t('heroBtn')}
            </button>
          </header>
        )}

        {/* MAIN INTERACTIVE CARD */}
        <main className={`glass theme-${chartResult ? chartResult.deficientElement : 'default'}`} style={{ 
          padding: '2.5rem', 
          borderRadius: '24px', 
          maxWidth: step === 3 ? '1100px' : '650px', 
          margin: '0 auto',
          transition: 'all 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
          boxShadow: chartResult ? `0 8px 40px ${ELEMENTS[chartResult.deficientElement].color}25` : '0 8px 32px 0 rgba(255, 182, 193, 0.15)'
        }}>
          
          {/* STEP 1: CALCULATOR INPUT FORM */}
          {step === 1 && (
            <div id="calculator" style={{ animation: 'fadeIn 0.5s ease-in' }}>
              <h2 style={{ fontSize: '1.8rem', marginBottom: '0.5rem', textAlign: 'center', color: '#3d3135', fontWeight: '600' }}>{t('formTitle')}</h2>
              <p style={{ color: 'var(--text-secondary)', textAlign: 'center', fontSize: '0.95rem', marginBottom: '2rem' }}>{t('formSubtitle')}</p>
              
              <form onSubmit={handleAnalyze} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                  <label style={{ fontSize: '0.95rem', fontWeight: '600', color: '#3d3135' }}>{t('labelName')}</label>
                  <input 
                    type="text" 
                    name="name" 
                    required 
                    value={formData.name} 
                    onChange={handleInputChange} 
                    style={{ padding: '0.9rem', borderRadius: '12px', border: '1px solid rgba(255,182,193,0.4)', background: 'rgba(255,255,255,0.7)', color: '#3d3135', fontSize: '1rem' }} 
                    placeholder={t('placeholderName')} 
                  />
                </div>
                
                <div style={{ display: 'flex', gap: '1rem' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', flex: 1 }}>
                    <label style={{ fontSize: '0.95rem', fontWeight: '600', color: '#3d3135' }}>{t('labelDate')}</label>
                    <input 
                      type="date" 
                      name="date" 
                      required 
                      value={formData.date} 
                      onChange={handleInputChange} 
                      style={{ padding: '0.9rem', borderRadius: '12px', border: '1px solid rgba(255,182,193,0.4)', background: 'rgba(255,255,255,0.7)', color: '#3d3135', fontSize: '1rem' }} 
                    />
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', flex: 1 }}>
                    <label style={{ fontSize: '0.95rem', fontWeight: '600', color: '#3d3135' }}>{t('labelTime')}</label>
                    <input 
                      type="time" 
                      name="time" 
                      required
                      value={formData.time} 
                      onChange={handleInputChange} 
                      style={{ padding: '0.9rem', borderRadius: '12px', border: '1px solid rgba(255,182,193,0.4)', background: 'rgba(255,255,255,0.7)', color: '#3d3135', fontSize: '1rem' }} 
                    />
                  </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', position: 'relative' }}>
                  <label style={{ fontSize: '0.95rem', fontWeight: '600', color: '#3d3135' }}>{t('labelLocation')}</label>
                  <input 
                    type="text" 
                    name="location" 
                    value={formData.location} 
                    onChange={handleLocationChange} 
                    required 
                    autoComplete="off"
                    style={{ padding: '0.9rem', borderRadius: '12px', border: '1px solid rgba(255,182,193,0.4)', background: 'rgba(255,255,255,0.7)', color: '#3d3135', fontSize: '1rem' }} 
                    placeholder={t('placeholderLocation')} 
                  />
                    
                  {/* Nominatim Autocomplete Menu */}
                  {locationSuggestions.length > 0 && (
                    <div style={{ 
                      position: 'absolute', top: '100%', left: 0, right: 0, zIndex: 120, marginTop: '0.5rem',
                      background: 'rgba(255, 255, 255, 0.98)', border: '1px solid rgba(255,182,193,0.3)', borderRadius: '12px', overflow: 'hidden',
                      boxShadow: '0 8px 30px rgba(255,182,193,0.15)'
                    }}>
                      {locationSuggestions.map((loc, idx) => (
                        <div key={idx} 
                          onClick={() => handleSelectLocation(loc)}
                          style={{ padding: '0.8rem 1.2rem', cursor: 'pointer', color: '#3d3135', fontSize: '0.95rem', borderBottom: idx < locationSuggestions.length - 1 ? '1px solid rgba(255,182,193,0.1)' : 'none' }}
                          onMouseOver={(e) => e.currentTarget.style.background = 'rgba(255,182,193,0.1)'}
                          onMouseOut={(e) => e.currentTarget.style.background = 'transparent'}
                        >
                          📍 {loc.label}
                        </div>
                      ))}
                    </div>
                  )}
                  {isSearchingLocation && (
                    <div style={{ position: 'absolute', right: '1rem', top: '2.4rem', color: 'var(--text-secondary)', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                      <Loader2 className="spinning" size={14} /> {t('searchingLocation')}
                    </div>
                  )}
                </div>

                <button 
                  type="submit" 
                  style={{
                    marginTop: '1rem', padding: '1rem', borderRadius: '50px', border: 'none',
                    background: 'linear-gradient(45deg, #ffccd5, #cba6f7)', color: '#3d3135', fontSize: '1.1rem', fontWeight: 'bold',
                    cursor: 'pointer', boxShadow: '0 4px 15px rgba(255,182,193,0.2)'
                  }}
                >
                  {t('btnAnalyze')}
                </button>
              </form>
            </div>
          )}

          {/* STEP 2: CALCULATING LOADER */}
          {step === 2 && (
            <div style={{ animation: 'fadeIn 0.5s ease-in', textAlign: 'center', padding: '4rem 0' }}>
              <div style={{ fontSize: '4.5rem', marginBottom: '2rem', animation: 'spin 3s linear infinite', color: '#cba6f7', display: 'inline-block' }}>✺</div>
              <h2 style={{ fontSize: '1.8rem', marginBottom: '0.8rem', color: '#3d3135' }}>{t('loadingTitle')}</h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem' }}>{t('loadingSubtitle', { name: formData.name })}</p>
            </div>
          )}

          {/* STEP 3: ASTRAL ANALYSIS RESULTS */}
          {step === 3 && chartResult && (
            <div style={{ animation: 'fadeIn 0.5s ease-in' }}>
              <button 
                onClick={handleResetAstroData} 
                style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', marginBottom: '2rem', fontSize: '0.95rem', cursor: 'pointer', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '0.3rem' }}
              >
                ← {lang === 'tr' ? 'Yeni Hesaplama' : 'New Calculation'}
              </button>
              
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.35fr', gap: '2.5rem', alignItems: 'start' }}>
                
                {/* Left Column: Localized Chart Summary */}
                <div style={{ 
                  background: 'rgba(255,255,255,0.4)', padding: '1.8rem', borderRadius: '20px', 
                  border: '1px solid rgba(255,182,193,0.3)',
                  borderTop: `4px solid ${ELEMENTS[chartResult.deficientElement].color}` 
                }}>
                  <h3 style={{ fontSize: '1.5rem', marginBottom: '0.3rem', color: '#3d3135' }}>{t('chartSummaryTitle', { name: formData.name })}</h3>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '1.5rem' }}>{t('chartSummarySubtitle', { date: formData.date })}</p>
                  
                  {/* Big 3 Indicators */}
                  <div style={{ display: 'flex', gap: '0.8rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
                    <div style={{ background: 'rgba(255,255,255,0.6)', padding: '0.5rem 0.8rem', borderRadius: '10px', border: '1px solid rgba(255,182,193,0.2)', flex: 1, minWidth: '80px', textAlign: 'center' }}>
                      <span style={{ color: 'var(--text-secondary)', fontSize: '0.75rem', display: 'block', marginBottom: '0.2rem', fontWeight: '600' }}>{t('sunSign')}</span>
                      <strong style={{ color: '#3d3135', fontSize: '0.95rem' }}>{SIGN_TRANSLATIONS[chartResult.sunSign]?.[lang] || chartResult.sunSign}</strong>
                    </div>
                    <div style={{ background: 'rgba(255,255,255,0.6)', padding: '0.5rem 0.8rem', borderRadius: '10px', border: '1px solid rgba(255,182,193,0.2)', flex: 1, minWidth: '80px', textAlign: 'center' }}>
                      <span style={{ color: 'var(--text-secondary)', fontSize: '0.75rem', display: 'block', marginBottom: '0.2rem', fontWeight: '600' }}>{t('moonSign')}</span>
                      <strong style={{ color: '#3d3135', fontSize: '0.95rem' }}>{SIGN_TRANSLATIONS[chartResult.moonSign]?.[lang] || chartResult.moonSign}</strong>
                    </div>
                    <div style={{ background: 'rgba(255,255,255,0.6)', padding: '0.5rem 0.8rem', borderRadius: '10px', border: '1px solid rgba(255,182,193,0.2)', flex: 1, minWidth: '80px', textAlign: 'center' }}>
                      <span style={{ color: 'var(--text-secondary)', fontSize: '0.75rem', display: 'block', marginBottom: '0.2rem', fontWeight: '600' }}>{t('ascendantSign')}</span>
                      <strong style={{ color: '#3d3135', fontSize: '0.95rem' }}>{SIGN_TRANSLATIONS[chartResult.ascendantSign]?.[lang] || chartResult.ascendantSign}</strong>
                    </div>
                  </div>

                  {/* Medical Zone Warning based on Rising Sign */}
                  {SIGN_DETAILS[chartResult.ascendantSign] && (
                    <div style={{ 
                      padding: '1.2rem', background: 'rgba(255,255,255,0.7)', borderRadius: '12px', 
                      border: '1px solid rgba(255,182,193,0.3)', marginBottom: '2rem', display: 'flex', flexDirection: 'column', gap: '0.5rem'
                    }}>
                      <h4 style={{ color: '#3d3135', margin: 0, fontSize: '0.95rem', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                        <Activity size={16} color="#ff4d6d" /> {lang === 'tr' ? 'Yükselen Burç Medikal Analizi' : 'Rising Sign Medical Analysis'}
                      </h4>
                      <div style={{ fontSize: '0.85rem', color: '#8c767e' }}>
                        <strong>{lang === 'tr' ? 'Hassas Bölge:' : 'Vulnerable Zone:'}</strong> {SIGN_DETAILS[chartResult.ascendantSign].zone[lang]}
                      </div>
                      <div style={{ fontSize: '0.85rem', color: '#8c767e' }}>
                        <strong>{lang === 'tr' ? 'Risk Faktörü:' : 'Risk Factor:'}</strong> {SIGN_DETAILS[chartResult.ascendantSign].risk[lang]}
                      </div>
                      <div style={{ fontSize: '0.85rem', color: '#3d3135', background: 'rgba(255,182,193,0.1)', padding: '0.5rem', borderRadius: '6px', marginTop: '0.2rem', fontWeight: '500' }}>
                        <strong>{lang === 'tr' ? 'Öneri:' : 'Advice:'}</strong> {SIGN_DETAILS[chartResult.ascendantSign].recs[lang]}
                      </div>
                    </div>
                  )}

                  {/* Elemental Distribution list */}
                  <h4 style={{ fontSize: '1.1rem', marginBottom: '1rem', color: '#3d3135', borderBottom: '1px solid rgba(255,182,193,0.15)', paddingBottom: '0.4rem', fontWeight: '600' }}>{t('elementalBreakdown')}</h4>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem', marginBottom: '2rem' }}>
                    {chartResult.distribution.map((item, idx) => (
                      <div key={idx} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.9rem' }}>
                        <span style={{ color: ELEMENTS[item.element].color, filter: 'brightness(0.7)', fontWeight: 'bold' }}>
                          {ELEMENTS[item.element].name[lang]}
                        </span>
                        <div style={{ flex: 1, backgroundColor: 'rgba(255,182,193,0.15)', height: '8px', margin: '0 1rem', borderRadius: '4px', overflow: 'hidden' }}>
                          <div style={{ width: `${item.value}%`, height: '100%', backgroundColor: ELEMENTS[item.element].color }}></div>
                        </div>
                        <span style={{ fontWeight: '600', color: '#3d3135' }}>{item.value}%</span>
                      </div>
                    ))}
                  </div>

                  {/* Critical Deficiency Alert */}
                  <div style={{ padding: '1.2rem', background: 'rgba(255,77,109,0.05)', borderRadius: '12px', borderLeft: `4px solid ${ELEMENTS[chartResult.deficientElement].color}`}}>
                    <h4 style={{ color: '#ff4d6d', margin: '0 0 0.4rem 0', fontSize: '1rem', fontWeight: '700' }}>{t('criticalDeficiency')}</h4>
                    <p style={{ fontSize: '0.95rem', fontWeight: 'bold', margin: '0 0 0.4rem 0', color: '#3d3135' }}>{t('lackingElement', { element: ELEMENTS[chartResult.deficientElement].name[lang] })}</p>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', margin: 0 }}>{ELEMENTS[chartResult.deficientElement].deficiencyImpact[lang]}</p>
                  </div>
                </div>

                {/* Right Column: Either Active session or the 21-day calendar */}
                <div style={{ position: 'relative' }}>
                  {activeSession ? (
                    renderActiveSession()
                  ) : (
                    <>
                      {/* Personal Plan Content */}
                      <div>
                        <h2 style={{ fontSize: '1.8rem', marginBottom: '0.6rem', color: '#3d3135', fontWeight: '700' }}>
                          {t('restorationTitle')}
                        </h2>
                        <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', marginBottom: '1.8rem', lineHeight: '1.5' }}>
                          {ELEMENTS[chartResult.deficientElement].aiAction[lang]}
                        </p>

                        {/* Dynamic Challenge Progress Bar Card */}
                        <div style={{
                          background: 'rgba(255,255,255,0.5)',
                          border: '1px solid rgba(255,182,193,0.3)',
                          borderRadius: '16px',
                          padding: '1.2rem',
                          marginBottom: '1.5rem',
                          boxShadow: '0 8px 32px rgba(255, 182, 193, 0.08)',
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '0.6rem',
                          position: 'relative'
                        }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.9rem' }}>
                            <span style={{ 
                              fontWeight: 'bold', 
                              color: '#3d3135',
                              background: 'linear-gradient(45deg, #ffccd5, #cba6f7)',
                              WebkitBackgroundClip: 'text',
                              WebkitTextFillColor: 'transparent',
                              animation: 'sparkleGlow 2s ease-in-out infinite alternate'
                            }}>
                              ✨ {lang === 'tr' 
                                ? `Challenge'ın %${exactPercent}'i (yaklaşık %${approxPercent}) tamamlandı!` 
                                : `Challenge is ${exactPercent}% (approx. ${approxPercent}%) completed!`}
                            </span>
                            <span style={{ fontWeight: 'bold', color: '#8c767e' }}>
                              {completedDaysCount} / 21 {lang === 'tr' ? 'Gün' : 'Days'}
                            </span>
                          </div>
                          
                          <div style={{ 
                            background: 'rgba(0,0,0,0.05)', 
                            height: '12px', 
                            borderRadius: '6px', 
                            overflow: 'hidden', 
                            border: '1px solid rgba(255,182,193,0.1)' 
                          }}>
                            <div 
                              style={{ 
                                width: `${(completedDaysCount / 21) * 100}%`, 
                                height: '100%', 
                                background: 'linear-gradient(90deg, #ffccd5, #bae1ff, #a8e6cf)',
                                transition: 'width 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
                                boxShadow: '0 0 8px rgba(255, 182, 193, 0.5)'
                              }}
                            ></div>
                          </div>
                        </div>

                        {/* List of 21 Days - BLURRED if not logged in */}
                        <div style={{ 
                          height: '460px', 
                          overflowY: 'auto', 
                          paddingRight: '0.5rem', 
                          display: 'flex', 
                          flexDirection: 'column', 
                          gap: '0.8rem',
                          filter: !currentUser ? 'blur(6px)' : 'none',
                          pointerEvents: !currentUser ? 'none' : 'auto',
                          transition: 'all 0.3s'
                        }}>
                          {chartResult.plan.map((dayPlan, index) => {
                            const isNewPhase = index === 0 || dayPlan.phase[lang] !== chartResult.plan[index-1].phase[lang];
                            const isCompleted = completedDays.includes(dayPlan.day);
                            
                            return (
                              <div key={dayPlan.day}>
                                {isNewPhase && (
                                  <div style={{ margin: '1.5rem 0 0.8rem 0', display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                                    <h3 style={{ fontSize: '1.05rem', color: '#3d3135', margin: 0, fontWeight: '700' }}>{dayPlan.phase[lang]}</h3>
                                    <div style={{ height: '1px', flex: 1, background: 'rgba(255,182,193,0.2)' }}></div>
                                  </div>
                                )}
                                <div style={{ 
                                  background: isCompleted ? 'rgba(168,230,207,0.15)' : 'rgba(255,255,255,0.4)', 
                                  border: isCompleted ? '1px solid #a8e6cf' : '1px solid rgba(255,182,193,0.3)', 
                                  padding: '1rem', 
                                  borderRadius: '16px',
                                  display: 'flex',
                                  gap: '1.2rem',
                                  alignItems: 'center',
                                  boxShadow: '0 2px 8px rgba(0,0,0,0.02)'
                                }}>
                                  {/* Day completion checkmark box */}
                                  <div 
                                    onClick={() => toggleDayCompletion(dayPlan.day)}
                                    style={{ 
                                      width: '22px', height: '22px', borderRadius: '6px', 
                                      border: '2px solid rgba(255,182,193,0.6)', cursor: 'pointer',
                                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                                      background: isCompleted ? 'linear-gradient(45deg, #a8e6cf, #10b981)' : 'transparent',
                                      borderColor: isCompleted ? '#10b981' : 'rgba(255,182,193,0.6)',
                                      color: 'white', fontWeight: 'bold', fontSize: '0.85rem'
                                    }}
                                  >
                                    {isCompleted && '✓'}
                                  </div>

                                  {/* Pose thumbnail */}
                                  <div style={{ 
                                      width: '60px', 
                                      height: '60px', 
                                      borderRadius: '10px', 
                                      overflow: 'hidden',
                                      flexShrink: 0,
                                      border: `1.5px solid ${ELEMENTS[chartResult.deficientElement].color}`
                                  }}>
                                      <img 
                                        src={dayPlan.image} 
                                        alt={dayPlan.routine[lang]} 
                                        style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
                                        onError={(e) => {
                                            e.currentTarget.style.display = 'none';
                                            const parent = e.currentTarget.parentElement;
                                            parent.style.background = `linear-gradient(135deg, ${ELEMENTS[chartResult.deficientElement].color}20, ${ELEMENTS[chartResult.deficientElement].color}60)`;
                                            parent.style.display = 'flex';
                                            parent.style.alignItems = 'center';
                                            parent.style.justifyContent = 'center';
                                            parent.style.fontSize = '1.8rem';
                                            const emoji = document.createTextNode('🧘‍♀️');
                                            parent.appendChild(emoji);
                                        }}
                                      />
                                  </div>

                                  <div style={{ flex: 1 }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.2rem' }}>
                                      <div style={{ background: ELEMENTS[chartResult.deficientElement].color, color: '#3d3135', padding: '0.1rem 0.5rem', borderRadius: '4px', fontWeight: 'bold', fontSize: '0.75rem' }}>
                                        {lang === 'tr' ? `${dayPlan.day}. Gün` : `Day ${dayPlan.day}`}
                                      </div>
                                      <h4 style={{ fontSize: '0.95rem', margin: 0, color: '#3d3135', fontWeight: '600' }}>{dayPlan.routine[lang]}</h4>
                                    </div>
                                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.8rem', margin: 0 }}>
                                      {t('aiAssistLevel')}: {dayPlan.gravitySetting[lang]} • {dayPlan.duration[lang]}
                                    </p>
                                  </div>
                                  
                                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                                    <button 
                                      onClick={() => {
                                        if (!currentUser) {
                                          setIsAuthModalOpen(true);
                                          return;
                                        }
                                        setPreviewVideoId(dayPlan.videoBtnUrl);
                                        setPreviewVideoTitle(dayPlan.routine[lang]);
                                      }}
                                      style={{
                                        background: 'linear-gradient(45deg, #ffccd5, #bae1ff)', border: 'none', color: '#3d3135', 
                                        padding: '0.4rem 0.8rem', borderRadius: '8px', cursor: 'pointer', fontSize: '0.8rem', fontWeight: 'bold',
                                        width: '110px'
                                      }}
                                    >
                                      ▶ {t('btnWatchVideo')}
                                    </button>
                                    <button 
                                      onClick={() => handleStartSession(dayPlan)}
                                      style={{
                                        background: 'rgba(255,255,255,0.7)', border: '1px solid rgba(255,182,193,0.4)', color: '#3d3135', 
                                        padding: '0.4rem 0.8rem', borderRadius: '8px', cursor: 'pointer', fontSize: '0.8rem', fontWeight: 'bold',
                                        width: '110px'
                                      }}
                                    >
                                      {t('btnStartSession')}
                                    </button>
                                  </div>
                                </div>
                              </div>
                            );
                          })}
                        </div>

                        {/* Lock Overlay */}
                        {!currentUser && (
                          <div style={{ 
                            position: 'absolute', top: '-10px', left: '-10px', right: '-10px', bottom: '-10px',
                            background: 'rgba(255, 255, 255, 0.45)', backdropFilter: 'blur(3px)',
                            display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
                            borderRadius: '24px', zIndex: 10, padding: '2rem', textAlign: 'center',
                            boxShadow: '0 8px 32px rgba(255, 182, 193, 0.08)', border: '1px solid rgba(255,255,255,0.6)'
                          }}>
                            <div style={{ background: 'rgba(255, 255, 255, 0.9)', padding: '2rem', borderRadius: '20px', border: '1px solid #ffccd5', maxWidth: '400px', display: 'flex', flexDirection: 'column', gap: '1rem', alignItems: 'center', boxShadow: '0 10px 30px rgba(255, 182, 193, 0.15)' }}>
                              <div style={{ fontSize: '2rem' }}>🔒</div>
                              <h3 style={{ fontSize: '1.25rem', margin: 0, color: '#3d3135', fontWeight: '700' }}>{t('unlockTitle')}</h3>
                              <p style={{ fontSize: '0.85rem', color: '#8c767e', margin: 0, lineHeight: '1.5' }}>{t('unlockText')}</p>
                              <button 
                                onClick={() => { setAuthMode('login'); setIsAuthModalOpen(true); }}
                                style={{
                                  background: 'linear-gradient(45deg, #ffccd5, #cba6f7)', border: 'none',
                                  padding: '0.7rem 1.8rem', borderRadius: '50px', fontWeight: 'bold', color: '#3d3135',
                                  fontSize: '0.95rem', cursor: 'pointer', boxShadow: '0 4px 15px rgba(255,182,193,0.2)'
                                }}
                              >
                                {t('unlockBtn')}
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                    </>
                  )}
                </div>

              </div>
            </div>
          )}
        </main>

        {/* MOCK ABOUT & VISION SECTION */}
        {step !== 3 && (
          <section id="about" style={{ padding: '6rem 0 3rem 0', animation: 'fadeIn 1s ease-out' }}>
            <div className="glass" style={{ borderRadius: '24px', padding: '3rem', maxWidth: '850px', margin: '0 auto', border: '1px solid rgba(255,182,193,0.3)', boxShadow: '0 8px 32px 0 rgba(255, 182, 193, 0.1)' }}>
              <h2 style={{ fontSize: '2rem', fontWeight: '700', color: '#3d3135', marginBottom: '1.5rem', textAlign: 'center' }}>
                {t('aboutTitle')}
              </h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem', lineHeight: '1.7', margin: 0, textAlign: 'justify', fontWeight: '400' }}>
                {t('aboutText')}
              </p>
            </div>
          </section>
        )}

      </div>

      {/* FOOTER SECTION */}
      <footer id="contact" style={{ 
        background: 'rgba(255, 255, 255, 0.4)', 
        borderTop: '1px solid rgba(255,182,193,0.15)',
        padding: '3rem 2rem',
        marginTop: '5rem',
        textAlign: 'center',
        position: 'relative',
        zIndex: 50
      }}>
        <div style={{ maxWidth: '600px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '1rem', alignItems: 'center' }}>
          <h3 style={{ color: '#3d3135', fontSize: '1.4rem', fontWeight: '700', margin: 0 }}>{t('contactTitle')}</h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', margin: 0 }}>{t('contactSubtitle')}</p>
          <div style={{ display: 'flex', gap: '2rem', marginTop: '0.5rem', flexWrap: 'wrap', justifyContent: 'center' }}>
            <span style={{ color: '#3d3135', fontSize: '0.9rem', fontWeight: '600' }}>{t('contactLocation')}</span>
            <span style={{ color: '#3d3135', fontSize: '0.9rem', fontWeight: '600' }}>{t('contactEmail')}</span>
          </div>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.8rem', marginTop: '1.5rem', margin: 0 }}>{t('contactRights')}</p>
        </div>
      </footer>

      {/* AUTHENTICATION MODAL */}
      {isAuthModalOpen && (
        <div className="modal-overlay" onClick={() => setIsAuthModalOpen(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            {/* Close Button */}
            <button 
              onClick={() => setIsAuthModalOpen(false)}
              style={{
                position: 'absolute', top: '1rem', right: '1.2rem',
                background: 'none', border: 'none', fontSize: '1.5rem', color: '#8c767e', cursor: 'pointer', fontWeight: 'bold'
              }}
            >
              &times;
            </button>
            <h2 style={{ fontSize: '1.8rem', marginBottom: '0.5rem', textAlign: 'center', color: '#3d3135', fontWeight: '600' }}>
              {authMode === 'login' ? t('loginTitle') : t('registerTitle')}
            </h2>
            <p style={{ color: 'var(--text-secondary)', textAlign: 'center', fontSize: '0.95rem', marginBottom: '2rem' }}>
              {authMode === 'login' ? t('loginSubtitle') : t('registerSubtitle')}
            </p>

            <form onSubmit={handleAuthSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
              {authMode === 'register' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                  <label style={{ fontSize: '0.95rem', fontWeight: '600', color: '#3d3135' }}>{t('fullNameLabel')}</label>
                  <input 
                    type="text" 
                    required 
                    value={authForm.name} 
                    onChange={(e) => setAuthForm({ ...authForm, name: e.target.value })}
                    style={{ padding: '0.8rem', borderRadius: '10px', border: '1px solid rgba(255,182,193,0.4)', background: 'rgba(255,255,255,0.8)', color: '#3d3135' }}
                    placeholder="Jane Doe"
                  />
                </div>
              )}

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                <label style={{ fontSize: '0.95rem', fontWeight: '600', color: '#3d3135' }}>{t('emailLabel')}</label>
                <input 
                  type="email" 
                  required 
                  value={authForm.email} 
                  onChange={(e) => setAuthForm({ ...authForm, email: e.target.value })}
                  style={{ padding: '0.8rem', borderRadius: '10px', border: '1px solid rgba(255,182,193,0.4)', background: 'rgba(255,255,255,0.8)', color: '#3d3135' }}
                  placeholder="jane@example.com"
                />
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                <label style={{ fontSize: '0.95rem', fontWeight: '600', color: '#3d3135' }}>{t('passwordLabel')}</label>
                <input 
                  type="password" 
                  required 
                  value={authForm.password} 
                  onChange={(e) => setAuthForm({ ...authForm, password: e.target.value })}
                  style={{ padding: '0.8rem', borderRadius: '10px', border: '1px solid rgba(255,182,193,0.4)', background: 'rgba(255,255,255,0.8)', color: '#3d3135' }}
                  placeholder="••••••••"
                />
              </div>

              {authError && (
                <div style={{ color: '#ff4d6d', fontSize: '0.9rem', fontWeight: 'bold', textAlign: 'center' }}>
                  {authError}
                </div>
              )}

              <button 
                type="submit"
                style={{
                  padding: '1rem', borderRadius: '50px', border: 'none', marginTop: '0.5rem',
                  background: 'linear-gradient(45deg, #ffccd5, #cba6f7)', color: '#3d3135',
                  fontWeight: 'bold', fontSize: '1.1rem', boxShadow: '0 4px 15px rgba(255,182,193,0.2)'
                }}
              >
                {authMode === 'login' ? t('btnLogin') : t('btnRegister')}
              </button>
            </form>

            <div style={{ marginTop: '1.5rem', textAlign: 'center' }}>
              <button 
                onClick={() => {
                  setAuthMode(authMode === 'login' ? 'register' : 'login');
                  setAuthError('');
                }}
                style={{ background: 'none', border: 'none', color: '#8c767e', fontWeight: 'bold', fontSize: '0.9rem', cursor: 'pointer' }}
              >
                {authMode === 'login' ? t('noAccount') : t('haveAccount')}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* VIDEO PREVIEW MODAL */}
      {previewVideoId && (
        <div className="modal-overlay" onClick={() => setPreviewVideoId(null)}>
          <div className="modal-content" style={{ maxWidth: '650px', padding: '1.5rem' }} onClick={(e) => e.stopPropagation()}>
            <button 
              onClick={() => setPreviewVideoId(null)}
              style={{
                position: 'absolute', top: '1rem', right: '1.2rem',
                background: 'none', border: 'none', fontSize: '1.5rem', color: '#8c767e', cursor: 'pointer', fontWeight: 'bold', zIndex: 10
              }}
            >
              &times;
            </button>
            <h3 style={{ fontSize: '1.3rem', marginBottom: '1.2rem', color: '#3d3135', fontWeight: '700', paddingRight: '2rem' }}>
              {previewVideoTitle}
            </h3>
            <div style={{ position: 'relative', paddingBottom: '56.25%', height: 0, overflow: 'hidden', borderRadius: '12px', background: '#000' }}>
              <iframe
                style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}
                src={selectedPose?.video || 'https://www.youtube.com/embed/v7AYKMP6rOE'}
                title="Preview Video"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              ></iframe>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes fadeIn { from { opacity: 0; transform: translateY(15px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes spin { 100% { transform: rotate(360deg); } }
        @keyframes blink { 0%, 100% { opacity: 1; } 50% { opacity: 0.4; } }
        @keyframes sparkleGlow { 0% { filter: drop-shadow(0 0 1px rgba(255,182,193,0.4)); } 100% { filter: drop-shadow(0 0 4px rgba(203,166,247,0.8)); } }
        
        /* Custom scrollbar for program list */
        ::-webkit-scrollbar { width: 8px; }
        ::-webkit-scrollbar-track { background: rgba(255, 182, 193, 0.05); border-radius: 10px; }
        ::-webkit-scrollbar-thumb { background: rgba(255, 182, 193, 0.25); border-radius: 10px; }
        ::-webkit-scrollbar-thumb:hover { background: rgba(255, 182, 193, 0.4); }

        /* Custom scrollbar for horizontal pose selector */
        .pose-selector-row::-webkit-scrollbar { height: 6px; }
        .pose-selector-row::-webkit-scrollbar-track { background: rgba(255, 182, 193, 0.02); border-radius: 10px; }
        .pose-selector-row::-webkit-scrollbar-thumb { background: rgba(255, 182, 193, 0.2); border-radius: 10px; }
        .pose-selector-row::-webkit-scrollbar-thumb:hover { background: rgba(255, 182, 193, 0.35); }

        /* Ping effect for supporting foot */
        .ping-effect {
          animation: pulse 1.5s infinite;
          transform-origin: center;
        }
        @keyframes pulse {
          0% { r: 4; opacity: 1; }
          100% { r: 16; opacity: 0; }
        }

        /* Water element waves simulation overlay */
        .water-wave-overlay {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          height: 100%;
          background: linear-gradient(180deg, rgba(186, 225, 255, 0) 65%, rgba(186, 225, 255, 0.3) 100%);
          z-index: 1;
          pointer-events: none;
          animation: waves 8s ease-in-out infinite alternate;
        }
        @keyframes waves {
          0% { transform: translateY(10px) skewX(-2deg); }
          100% { transform: translateY(-10px) skewX(2deg); }
        }

        /* Fire element slow restorative peach/glow overlay */
        .fire-ambient-overlay {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: radial-gradient(circle, rgba(255, 179, 186, 0.25) 0%, rgba(255,255,255,0) 80%);
          z-index: 1;
          pointer-events: none;
          animation: fireGlow 6s ease-in-out infinite alternate;
        }
        
        .global-meditation-ambient {
          position: fixed;
          top: 0;
          left: 0;
          width: 100vw;
          height: 100vh;
          z-index: -1;
          background: radial-gradient(circle, rgba(255, 179, 186, 0.15) 0%, rgba(255,255,255,0) 70%);
          pointer-events: none;
          animation: fireGlow 8s ease-in-out infinite alternate;
        }
        
        @keyframes fireGlow {
          0% { opacity: 0.4; }
          100% { opacity: 1; }
        }
      `}</style>
    </>
  );
}

export default App;
