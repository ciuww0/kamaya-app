/**
 * KAMAYA - Modern Kebaya & Beauty Harmony
 * Application Logic & Dynamic Interactions
 */

// ==========================================
// 1. DATA MASTER: WARNA & MAKEUP GUIDE
// ==========================================
const KEBAYA_COLORS = {
  softpink: {
    key: "softpink",
    name: "Soft Pink & Dusty Pink (Signature Kamaya)",
    accentColor: "#D8A4A9",
    headerBg: "linear-gradient(135deg, #A86576 0%, #D49B9F 50%, #E8C2C0 100%)",
    tagline: "Match and Match — Selaras dalam Anggun",
    lookTitle: "Romantic Soft Glam & Pinkish Glow",
    lookDesc: "Koleksi khas Kamaya dengan perpaduan Dusty Pink, Blush Pink, dan Mauve. Menghadirkan kesan anggun, feminin, dan bersahaja dengan riasan fresh makeup, kulit sehat berkilau (flawless skin), serta sentuhan natural glow yang serasi untuk kebaya modern maupun adat.",
    moodboardImg: "assets/soft-pink-board.jpg",
    palette8: [
      { name: "Dusty Pink", hex: "#D8A4A9" },
      { name: "Blush Pink", hex: "#E8C2C0" },
      { name: "Mauve", hex: "#9B6B78" },
      { name: "Rose Pink", hex: "#B76E79" },
      { name: "Soft Purple", hex: "#A58D9A" },
      { name: "Champagne", hex: "#E7CCA8" },
      { name: "Beige", hex: "#C9AA8B" },
      { name: "Cream", hex: "#F6EEDB" }
    ],
    kebayaTypes: ["Kebaya Encim", "Kebaya Modern", "Kebaya Kutu Baru", "Kebaya Brokat", "Kebaya Payet", "Kebaya Couple"],
    makeupStyles: ["Fresh Makeup", "Soft Glam", "Flawless Skin", "Pinkish Look", "Natural Glow"],
    eyeshadow: [
      { name: "Blush Pink Silk", hex: "#E8C2C0", finish: "Matte" },
      { name: "Dusty Rose Shimmer", hex: "#D8A4A9", finish: "Shimmer" },
      { name: "Mauve Velvet", hex: "#9B6B78", finish: "Matte" },
      { name: "Champagne Pearl", hex: "#E7CCA8", finish: "Glitter" }
    ],
    lipsticks: [
      { name: "Glossy Rosy Pink", hex: "#D97D8A", finish: "Glass Plump", desc: "Rona bibir segar berkilau alami ala lookbook Kamaya." },
      { name: "Muted Mauve Velvet", hex: "#A86576", finish: "Velvet Matte", desc: "Kesan aristokrat lembut dan tahan seharian." },
      { name: "Blush Coral Ombre", hex: "#E59B9E", finish: "Gradient Tint", desc: "Perpaduan manis nude peach dengan inner pinkish." }
    ],
    beautyTips: [
      "Gunakan teknik Flawless Skin dengan alas bedak ringan dan dewy setting mist untuk efek glass skin.",
      "Sapukan draped blush pink lembut di tulang pipi atas mengarah ke pelipis untuk rona wajah segar alami.",
      "Padukan kebaya brokat berpayet bunga 3D dengan rok batik sogan cokelat-hitam atau kain songket berbenang rose gold."
    ]
  },

  maroon: {
    key: "maroon",
    name: "Maroon (Merah Marun)",
    accentColor: "#800020",
    headerBg: "linear-gradient(135deg, #6B081E 0%, #9C1B37 100%)",
    tagline: "Mewah, Aristokrat, & Penuh Percaya Diri",
    lookTitle: "Royal Velvet Glam",
    lookDesc: "Kebaya maroon memancarkan aura kemewahan yang kuat. Padukan dengan riasan mata berdimensi hangat (warm bronze & gold) dan lipstik red-velvet untuk tampilan spektakuler di acara malam atau resepsi.",
    eyeshadow: [
      { name: "Champagne Shimmer", hex: "#E8CBA5", finish: "Shimmer" },
      { name: "Antique Bronze", hex: "#8A5A36", finish: "Metallic" },
      { name: "Deep Burgundy", hex: "#5C1324", finish: "Matte" },
      { name: "Warm Gold Leaf", hex: "#C59B27", finish: "Glitter" }
    ],
    lipsticks: [
      { name: "Deep Wine Velvet", hex: "#7B112B", finish: "Velvet Matte", desc: "Statement lip untuk kesan aristokrat yang megah." },
      { name: "Spiced Terracotta", hex: "#A85340", finish: "Semi-Matte", desc: "Opsi lebih ramah untuk resepsi siang hari." },
      { name: "Soft Mauve Ombre", hex: "#BD7982", finish: "Gradient Gloss", desc: "Kombinasi nude pink dengan inner merah marun." }
    ],
    beautyTips: [
      "Aplikasikan blush on bernuansa warm peach atau rosewood tipis agar tidak bertabrakan dengan warna bibir.",
      "Gunakan gold highlighter di tulang pipi dan cuping hidung untuk memberi sentuhan hangat nan glowing.",
      "Pilihan hijab/hairdo: Hijab satin warna nude gold, moka muda, atau maroon senada dengan sanggul modern berhias cunduk mentul emas."
    ]
  },

  nude: {
    key: "nude",
    name: "Nude / Champagne",
    accentColor: "#C9A88F",
    headerBg: "linear-gradient(135deg, #B58F72 0%, #D4B097 100%)",
    tagline: "Elegan, Natural, & Hangat Mempesona",
    lookTitle: "Sun-Kissed Peach Glass Skin",
    lookDesc: "Warna nude dan champagne menonjolkan keanggunan yang bersahaja. Fokuskan riasan pada kulit dewy yang sehat dengan sentuhan peach lembut dan sapuan eyeshadow coral-gold.",
    eyeshadow: [
      { name: "Soft Vanilla Base", hex: "#F3E7D5", finish: "Matte" },
      { name: "Peachy Coral", hex: "#E0987A", finish: "Satin" },
      { name: "Golden Sand", hex: "#D9B48F", finish: "Shimmer" },
      { name: "Espresso Liner", hex: "#4A332D", finish: "Matte" }
    ],
    lipsticks: [
      { name: "Peachy Nude Gloss", hex: "#DE8F77", finish: "Plumping Tint", desc: "Bibir segar merekah ala look Korea modern." },
      { name: "Warm Brownish Pink", hex: "#B87569", finish: "Comfort Matte", desc: "Elegan dan serasi untuk acara wisuda atau lamaran." },
      { name: "Nude Coral Satin", hex: "#E39B87", finish: "Satin Sheen", desc: "Memberikan rona bibir sehat tanpa pucat." }
    ],
    beautyTips: [
      "Hindari lipstik yang terlalu pucat (concealer lips) agar wajah tetap terlihat segar berenergi di foto kamera.",
      "Gunakan teknik tightlining pada bulu mata agar mata tetap berbinar alami.",
      "Padukan dengan perhiasan mutiara air tawar atau rose gold untuk menyempurnakan aksen kelembutan."
    ]
  },

  hitam: {
    key: "hitam",
    name: "Hitam (Bold Elegance)",
    accentColor: "#222222",
    headerBg: "linear-gradient(135deg, #1C1917 0%, #3F393B 100%)",
    tagline: "Klasik, Misterius, & Karismatik",
    lookTitle: "Sultry Classic Sophistication",
    lookDesc: "Kebaya hitam adalah kanvas terbaik untuk riasan wajah. Anda bisa memilih antara mata smokey elegan dengan bibir nude, atau classic red lips ala putri keraton modern.",
    eyeshadow: [
      { name: "Opal Pearl", hex: "#EFE6DE", finish: "Highlight" },
      { name: "Smoky Taupe", hex: "#7E726D", finish: "Matte" },
      { name: "Burnished Bronze", hex: "#9E6B4A", finish: "Metallic" },
      { name: "Midnight Charcoal", hex: "#262425", finish: "Velvet" }
    ],
    lipsticks: [
      { name: "Crimson Red Velvet", hex: "#990011", finish: "Matte", desc: "Kontras dramatis nan anggun khas kebaya Kartini klasik." },
      { name: "Rosewood Nude", hex: "#A36B69", finish: "Velvet Stain", desc: "Pilihan modern seimbang bila mata dibuat smokey." },
      { name: "Berry Plum", hex: "#6D213C", finish: "Satin", desc: "Look misterius dan mewah untuk malam gala." }
    ],
    beautyTips: [
      "Pastikan complexion sangat flawless dan bebas kilap minyak berlebih dengan translucent setting powder.",
      "Kontur tulang pipi dengan tegas untuk memperkuat karakter wajah yang elegan.",
      "Sempurna dipadukan dengan bros dada (kutubaru) bernuansa emas bakar atau permata klasik perak."
    ]
  },

  sage: {
    key: "sage",
    name: "Sage Green",
    accentColor: "#7A9487",
    headerBg: "linear-gradient(135deg, #5B7567 0%, #85A394 100%)",
    tagline: "Sejuk, Earthy, & Romantis Kekinian",
    lookTitle: "Earthy Rose Garden Glow",
    lookDesc: "Warna paling favorit di era kebaya modern! Nuansa sage green sangat pas dipasangkan dengan palet bernuansa rose-gold, dusty peach, dan sapuan blush merah muda lembut di tulang pipi atas.",
    eyeshadow: [
      { name: "Rose Quartz", hex: "#ECC5C8", finish: "Shimmer" },
      { name: "Desert Rose", hex: "#B87F86", finish: "Matte" },
      { name: "Earthy Moss Hint", hex: "#637466", finish: "Satin" },
      { name: "Frosted Champagne", hex: "#EFE0CD", finish: "Topper" }
    ],
    lipsticks: [
      { name: "Dusty Rose Pink", hex: "#C77583", finish: "Airy Tint", desc: "Harmonisasi warna sejuk hijau dan lembutnya mawar." },
      { name: "Caramel Apricot", hex: "#C47758", finish: "Velvet Matte", desc: "Menghadirkan kehangatan tropis yang menawan." },
      { name: "Glazed Cherry Blossom", hex: "#D68A96", finish: "Glass Lip", desc: "Segar dan berjiwa muda, sangat cocok untuk wisuda." }
    ],
    beautyTips: [
      "Letakkan blush on sedikit lebih tinggi (draped blush) ke arah pelipis untuk efek wajah segar berseri.",
      "Pilih highlighter berpartikel halus berwarna champagne (bukan silver/putih) agar menyatu dengan kulit Indonesia.",
      "Gunakan kain batik motif Parang Kencana bernuansa cokelat sogan muda atau rok songket krem."
    ]
  },

  navy: {
    key: "navy",
    name: "Navy Blue",
    accentColor: "#1B2A4A",
    headerBg: "linear-gradient(135deg, #101B30 0%, #20355B 100%)",
    tagline: "Royal, Berwibawa, & Menyejukkan Mata",
    lookTitle: "Majestic Golden Empress",
    lookDesc: "Navy blue memberikan ketegasan yang seimbang tanpa terlalu pekat. Sentuhan eyeshadow emas murni atau tembaga akan memancarkan kontras yang memikat.",
    eyeshadow: [
      { name: "Sunlit Pearl", hex: "#F7E7CE", finish: "Highlight" },
      { name: "Pure Antique Gold", hex: "#D4AF37", finish: "Metallic" },
      { name: "Warm Amber", hex: "#A86D3B", finish: "Matte" },
      { name: "Deep Indigo Smoke", hex: "#1D2338", finish: "Velvet" }
    ],
    lipsticks: [
      { name: "Warm Brick Coral", hex: "#B75544", finish: "Velvet Matte", desc: "Menyeimbangkan dinginnya navy dengan hangatnya bata coral." },
      { name: "Nude Peony", hex: "#C2898B", finish: "Creamy Matte", desc: "Tampilan kalem untuk acara pertunangan atau siraman." },
      { name: "Bold Scarlet", hex: "#A6192E", finish: "Satin", desc: "Tampil sebagai pusat perhatian yang anggun." }
    ],
    beautyTips: [
      "Beri sentuhan eyeliner winged tipis presisi untuk mempertegas bentuk mata almond.",
      "Gunakan bronzer hangat di lingkar dahi dan rahang agar wajah tampak berdimensi alami.",
      "Sangat serasi dengan kain batik prada beraksen guratan emas atau songket biru perak."
    ]
  },

  rosegold: {
    key: "rosegold",
    name: "Rose Gold / Dusty Pink",
    accentColor: "#C9828B",
    headerBg: "linear-gradient(135deg, #B56772 0%, #D89AA2 100%)",
    tagline: "Manis, Feminin, & Anggun Memikat",
    lookTitle: "Romantic Blossom Radiance",
    lookDesc: "Pilihan utama bagi yang menginginkan aura pengantin atau wisudawati yang manis dan anggun. Riasan fokus pada mata shimmer berkilau dan lipstik pink lembut bernuansa coral.",
    eyeshadow: [
      { name: "Pink Silk", hex: "#F3D6D8", finish: "Matte" },
      { name: "Glimmering Rose", hex: "#C9858D", finish: "Glitter" },
      { name: "Warm Cocoa", hex: "#7E5852", finish: "Matte" },
      { name: "Soft Pearl Highlight", hex: "#FFF0EB", finish: "Shimmer" }
    ],
    lipsticks: [
      { name: "Rosy Mauve Glow", hex: "#C46D7C", finish: "Hydra Shine", desc: "Membuat bibir tampak sehat, kenyal, dan mempesona." },
      { name: "Soft Coral Peach", hex: "#E28B7A", finish: "Velvet", desc: "Memberi rona hangat ceria." },
      { name: "Muted Pink Ombre", hex: "#B06873", finish: "Gradient Matte", desc: "Gradasi alami bibir ala putri Korea." }
    ],
    beautyTips: [
      "Gunakan bulu mata palsu model wispy yang lentik dan halus agar mata tidak terlihat 'berat'.",
      "Pilih blush on cair (liquid blush) sebelum bedak tabur agar rona pipi awet seharian penuh.",
      "Kombinasikan dengan kain batik sutra lilit motif sekar jagad berdasar putih krem."
    ]
  },

  lilac: {
    key: "lilac",
    name: "Lilac / Lavender",
    accentColor: "#8D7BB0",
    headerBg: "linear-gradient(135deg, #6C5494 0%, #9C8AC4 100%)",
    tagline: "Sweet, Unik, & Penuh Pesona Modern",
    lookTitle: "Pastel Fairy Glow",
    lookDesc: "Kebaya lilac memberi kesegaran yang berbeda dan unik. Cocok dipadukan dengan eyeshadow bernuansa champagne-mauve dan lipstik berry pink segar.",
    eyeshadow: [
      { name: "Frosty Iris", hex: "#E5DEF0", finish: "Shimmer" },
      { name: "Soft Mauve Haze", hex: "#A58FA8", finish: "Matte" },
      { name: "Plum Satin", hex: "#694966", finish: "Satin" },
      { name: "Golden Glitz", hex: "#E0BF7B", finish: "Topper" }
    ],
    lipsticks: [
      { name: "Berry Bloom Tint", hex: "#A24867", finish: "Juicy Gloss", desc: "Segar dan mekar seperti buah beri musim semi." },
      { name: "Petal Pink Nude", hex: "#C58B99", finish: "Cloud Matte", desc: "Pilihan lembut anti gagal untuk siang hari." }
    ],
    beautyTips: [
      "Hindari eyeshadow ungu terlalu pekat di bawah mata agar tidak berkesan seperti mata lelah.",
      "Gunakan softlens bernuansa hazel atau grey lembut untuk mempercantik pandangan mata."
    ]
  },

  emerald: {
    key: "emerald",
    name: "Emerald Green",
    accentColor: "#1B5E40",
    headerBg: "linear-gradient(135deg, #0D3E27 0%, #25704E 100%)",
    tagline: "Mewah Tradisional, Berani, & Berkelas",
    lookTitle: "Emerald Empress Glam",
    lookDesc: "Warna hijau jamrud nan eksotis. Sangat menonjol bila dipadukan dengan riasan mata warm gold & copper, serta lipstik nude terracotta atau deep maroon.",
    eyeshadow: [
      { name: "Gilded Sand", hex: "#EAD7B0", finish: "Satin" },
      { name: "Rich Copper Foil", hex: "#B86638", finish: "Metallic" },
      { name: "Forest Velvet", hex: "#1C3E2F", finish: "Matte" },
      { name: "Antique 24K Gold", hex: "#DFB143", finish: "Glitter" }
    ],
    lipsticks: [
      { name: "Burnt Sienna Nude", hex: "#9E4A3B", finish: "Velvet Matte", desc: "Netral berkelas yang memberi ruang gaun bersinar." },
      { name: "Vivid Ruby", hex: "#8A1224", finish: "Satin", desc: "Tampil berani memukau untuk gaun malam." }
    ],
    beautyTips: [
      "Tambahkan sentuhan bronzer hangat pada area dekolletase dan bahu bila kebaya memiliki potongan leher terbuka.",
      "Padukan dengan kain songket benang emas asli atau kain lurik sutra tenun."
    ]
  },

  terracotta: {
    key: "terracotta",
    name: "Terracotta / Bata",
    accentColor: "#B85D3B",
    headerBg: "linear-gradient(135deg, #943F20 0%, #C46D4B 100%)",
    tagline: "Hangat, Eksotis, & Memikat Alami",
    lookTitle: "Warm Sunset Romance",
    lookDesc: "Sangat bersahabat dengan warna kulit khas sawo matang Indonesia. Membuat wajah terlihat hangat bercahaya seperti sinar matahari senja.",
    eyeshadow: [
      { name: "Warm Biscuit", hex: "#E5C2A3", finish: "Matte" },
      { name: "Amber Glow", hex: "#CC7A43", finish: "Metallic" },
      { name: "Smoked Cinnamon", hex: "#7F3C28", finish: "Matte" },
      { name: "Champagne Kiss", hex: "#F3E3D1", finish: "Shimmer" }
    ],
    lipsticks: [
      { name: "Cinnamon Velvet", hex: "#A84B32", finish: "Matte", desc: "Harmoni monokromatis yang super aesthetic." },
      { name: "Nude Apricot", hex: "#D48B70", finish: "Satin Cream", desc: "Natural dan ringan dipakai berjam-jam." }
    ],
    beautyTips: [
      "Pilih blush warna coral oranye atau peach tua untuk menyatu sempurna dengan undertone kulit.",
      "Gunakan perhiasan kuningan atau gold dengan motif etnik nusantara."
    ]
  },

  putih: {
    key: "putih",
    name: "Putih Mutiara (White Pearl)",
    accentColor: "#E0D7D0",
    headerBg: "linear-gradient(135deg, #8E8580 0%, #B8ACA4 100%)",
    tagline: "Suci, Bersih, Sakral, & Abadi",
    lookTitle: "Angelic Flawless Bride",
    lookDesc: "Simbol kesucian acara akad nikah atau wisuda terhormat. Riasan bisa dibuat sangat lembut bernuansa peach-rose, atau glamor dengan bibir merah segar nan bersih.",
    eyeshadow: [
      { name: "Pearl Luster", hex: "#FAF5ED", finish: "Highlight" },
      { name: "Soft Cashmere", hex: "#D8C7B8", finish: "Matte" },
      { name: "Rose Quartz Shimmer", hex: "#D9A8A8", finish: "Shimmer" },
      { name: "Mocha Depth", hex: "#5E463F", finish: "Matte" }
    ],
    lipsticks: [
      { name: "Fresh Rose Tint", hex: "#D26B7D", finish: "Semi-Matte", desc: "Memberi kontras rona sehat pada gaun serba putih." },
      { name: "Pure Coral Nude", hex: "#CE897B", finish: "Moisture Sheen", desc: "Kesan sakral, teduh, dan berwibawa." }
    ],
    beautyTips: [
      "Gunakan primer pengontrol minyak berkualitas tinggi agar foundation tidak luntur di acara sakral.",
      "Beri sentuhan body shimmer lembut pada bahu dan lengan."
    ]
  }
};

// ==========================================
// 2. DATA MIX & MATCH (ATASAN & BAWAHAN)
// ==========================================
let TOP_KEBAYAS = [
  // --- 1. DUSTY PINK / SOFT PINK (Signature Kamaya) ---
  {
    id: "top-sp1",
    title: "Kebaya Cape Brokat Dusty Pink (Signature)",
    colorFamily: "softpink",
    colorLabel: "Dusty Pink",
    colorHex: "#D8A4A9",
    cut: "Cape Modern Brokat",
    cutKey: "cape",
    concepts: ["soft", "elegan"],
    desc: "Aksen cape menjuntai lembut dengan taburan payet mutiara 3D floral mewah. Model ikonik Signature Kamaya.",
    img: "assets/softpink-model-1.jpg"
  },
  {
    id: "top-sp2",
    title: "Kebaya Selendang Asimetris Blush Pink",
    colorFamily: "softpink",
    colorLabel: "Blush Pink",
    colorHex: "#E8C2C0",
    cut: "Selendang Asimetris",
    cutKey: "selendang",
    concepts: ["soft", "modern"],
    desc: "Selendang brokat halus di satu pundak dengan siluet ramping dan payet berkilau lembut.",
    img: "assets/softpink-model-2.jpg"
  },
  {
    id: "top-sp3",
    title: "Kebaya Gaun Pesta Mutiara Soft Pink",
    colorFamily: "softpink",
    colorLabel: "Soft Pink",
    colorHex: "#F0D2D0",
    cut: "Gaun Pesta Payet",
    cutKey: "gaun",
    concepts: ["elegan", "modern"],
    desc: "Desain anggun dengan ornamen bordir kristal swarovski dan mutiara air tawar mewah.",
    img: "assets/softpink-model-3.jpg"
  },
  {
    id: "top-sp4",
    title: "Kebaya Kutubaru Belt Modern Mauve",
    colorFamily: "softpink",
    colorLabel: "Mauve Pink",
    colorHex: "#9B6B78",
    cut: "Kutubaru Modern",
    cutKey: "kutubaru",
    concepts: ["soft", "klasik"],
    desc: "Aksen belt pita pinggang berhias bros permata, menciptakan proporsi tubuh semampai.",
    img: "assets/softpink-model-4.jpg"
  },
  {
    id: "top-sp5",
    title: "Kebaya Klasik Brokat Pita Rose Pink",
    colorFamily: "softpink",
    colorLabel: "Rose Pink",
    colorHex: "#B76E79",
    cut: "Kartini Klasik",
    cutKey: "kartini",
    concepts: ["klasik", "soft"],
    desc: "Bordir brokat timbul premium dengan selendang pita satin melingkar anggun.",
    img: "assets/softpink-model-5.jpg"
  },

  // --- 2. SAGE GREEN ---
  {
    id: "top-sage1",
    title: "Kebaya Kutubaru Brokat Sage Green Modern",
    colorFamily: "sage",
    colorLabel: "Sage Green",
    colorHex: "#8FA89B",
    cut: "Kutubaru Modern",
    cutKey: "kutubaru",
    concepts: ["soft", "elegan"],
    desc: "Aksen payet kristal halus di garis dada dengan lengan puff transparan yang sejuk dan menawan.",
    img: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=500&q=80"
  },
  {
    id: "top-sage2",
    title: "Kebaya Modern Peplum Sage Tile Bordir",
    colorFamily: "sage",
    colorLabel: "Sage Green",
    colorHex: "#7C9885",
    cut: "Modern Peplum",
    cutKey: "peplum",
    concepts: ["modern", "soft"],
    desc: "Potongan peplum bertumpuk dengan tile bordir daun pakis organik bernuansa earthy sejuk.",
    img: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=500&q=80"
  },

  // --- 3. NAVY BLUE ---
  {
    id: "top-navy1",
    title: "Kebaya Asimetris Navy Tile Bordir Payet",
    colorFamily: "navy",
    colorLabel: "Navy Blue",
    colorHex: "#1B2A4A",
    cut: "Selendang Asimetris",
    cutKey: "selendang",
    concepts: ["elegan", "modern"],
    desc: "Ekor samping menjuntai indah dengan taburan mutiara laut modern yang berwibawa tinggi.",
    img: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&w=500&q=80"
  },
  {
    id: "top-navy2",
    title: "Kebaya Janggan Navy Silk Karismatik",
    colorFamily: "navy",
    colorLabel: "Navy Blue",
    colorHex: "#152238",
    cut: "Janggan Modern",
    cutKey: "janggan",
    concepts: ["elegan", "klasik"],
    desc: "Kerah tinggi berkharisma bangsawan dengan kancing serong perak kristal dan kain sutra matte.",
    img: "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=500&q=80"
  },

  // --- 4. MAROON RED ---
  {
    id: "top-maroon1",
    title: "Kebaya Peplum Maroon Velvet Beludru",
    colorFamily: "maroon",
    colorLabel: "Maroon Merah",
    colorHex: "#800020",
    cut: "Modern Peplum",
    cutKey: "peplum",
    concepts: ["elegan", "klasik"],
    desc: "Potongan peplum memberi ilusi pinggang ramping dengan beludru merah marun mewah ningrat.",
    img: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=500&q=80"
  },
  {
    id: "top-maroon2",
    title: "Kebaya Kutubaru Maroon Bordir Emas",
    colorFamily: "maroon",
    colorLabel: "Maroon Merah",
    colorHex: "#730018",
    cut: "Kutubaru Modern",
    cutKey: "kutubaru",
    concepts: ["klasik", "elegan"],
    desc: "Kemewahan klasik dengan garis dada kutubaru bertatahkan benang emas dan mutiara delima.",
    img: "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=500&q=80"
  },

  // --- 5. NUDE / CHAMPAGNE ---
  {
    id: "top-nude1",
    title: "Kebaya Kartini Nude Silk Bordir Flora",
    colorFamily: "nude",
    colorLabel: "Nude Champagne",
    colorHex: "#D8BAA3",
    cut: "Kartini Klasik",
    cutKey: "kartini",
    concepts: ["soft", "klasik"],
    desc: "Bahan organza sutra premium dengan bordir flora senada yang anggun dan bersahaja.",
    img: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=500&q=80"
  },

  // --- 6. HITAM PEKAT ---
  {
    id: "top-hitam1",
    title: "Kebaya Encim Hitam Bordir Bunga Emas",
    colorFamily: "hitam",
    colorLabel: "Hitam Pekat",
    colorHex: "#222222",
    cut: "Encim Bordir",
    cutKey: "encim",
    concepts: ["klasik", "modern"],
    desc: "Bordir benang emas di kerah v-neck dan ujung lengan berkesan karismatik dan tegas.",
    img: "assets/softpink-model-4.jpg"
  },

  // --- 7. ROSE GOLD ---
  {
    id: "top-rosegold1",
    title: "Kebaya Janggan Rose Gold Sequin Mewah",
    colorFamily: "rosegold",
    colorLabel: "Rose Gold",
    colorHex: "#C9828B",
    cut: "Janggan Modern",
    cutKey: "janggan",
    concepts: ["elegan", "soft"],
    desc: "Kerah tinggi berwibawa dengan kancing miring dan detail sequin rose gold berkilau lembut.",
    img: "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=500&q=80"
  },

  // --- 8. LILAC / LAVENDER ---
  {
    id: "top-lilac1",
    title: "Kebaya Bali Lilac Selendang Fuschia",
    colorFamily: "lilac",
    colorLabel: "Soft Lilac",
    colorHex: "#8D7BB0",
    cut: "Selendang Asimetris",
    cutKey: "selendang",
    concepts: ["soft", "modern"],
    desc: "Brokat perancis ungu muda dipadu obi selendang satin yang manis dan fotogenik.",
    img: "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=500&q=80"
  },

  // --- 9. PUTIH MUTIARA ---
  {
    id: "top-putih1",
    title: "Kebaya Akad Putih Mutiara Swarovski",
    colorFamily: "putih",
    colorLabel: "Putih Mutiara",
    colorHex: "#F5F2EB",
    cut: "Kutubaru Modern",
    cutKey: "kutubaru",
    concepts: ["elegan", "klasik"],
    desc: "Kemurnian abadi dengan payet swarovski transparan berkilau syahdu untuk wisuda dan akad.",
    img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=500&q=80"
  },

  // --- 10. TERRACOTTA ---
  {
    id: "top-terracotta1",
    title: "Kebaya Kartini Modern Terracotta",
    colorFamily: "terracotta",
    colorLabel: "Terracotta",
    colorHex: "#C26D53",
    cut: "Kartini Klasik",
    cutKey: "kartini",
    concepts: ["modern", "klasik"],
    desc: "Rona bata hangat kontemporer dengan bordir timbul yang memberi kesan eksotis elegan.",
    img: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=500&q=80"
  }
];

let BOTTOM_BATIKS = [
  // --- ROK CHAMPAGNE & CREAM (Pasangan Sempurna Dusty Pink, Maroon, Nude) ---
  {
    id: "bot-champagne1",
    title: "Rok Lilit Satin Silk Champagne Mewah",
    motif: "Satin Silk Champagne",
    colorGroup: "champagne",
    colorLabel: "Champagne Gold",
    colorHex: "#E8D8C8",
    concepts: ["soft", "elegan", "modern"],
    desc: "Kilau satin sutra champagne mewah yang jatuh lembut, pasangan sempurna kebaya dusty pink dan maroon.",
    img: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=500&q=80"
  },
  {
    id: "bot-cream1",
    title: "Rok Plisket Batik Broken White Cream",
    motif: "Plisket Batik Cream",
    colorGroup: "cream",
    colorLabel: "Cream / Broken White",
    colorHex: "#F6EEDB",
    concepts: ["soft", "modern"],
    desc: "Rona broken white krem lembut yang bersih, memberi kesan manis feminin dan clean girl look.",
    img: "https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?auto=format&fit=crop&w=500&q=80"
  },

  // --- ROK GOLD & BEIGE (Pasangan Sempurna Sage Green, Maroon, Navy) ---
  {
    id: "bot-gold1",
    title: "Rok Lilit Songket Palembang Emas (Gold)",
    motif: "Songket Benang Emas",
    colorGroup: "gold",
    colorLabel: "Gold / Emas",
    colorHex: "#D4AF37",
    concepts: ["elegan", "klasik"],
    desc: "Tenun timbul penuh kemewahan, memberikan pantulan kilau keemasan megah berkelas ningrat.",
    img: "https://images.unsplash.com/photo-1590736704728-f4730bb30770?auto=format&fit=crop&w=500&q=80"
  },
  {
    id: "bot-beige1",
    title: "Rok Plisket Tenun Beige Natural Khaki",
    motif: "Tenun Plisket Beige",
    colorGroup: "beige",
    colorLabel: "Beige Natural",
    colorHex: "#D6C7B2",
    concepts: ["soft", "modern"],
    desc: "Sentuhan rona beige alam yang sejuk dan menenangkan, padanan serasi kebaya sage green dan nude.",
    img: "https://images.unsplash.com/photo-1528459801416-a9e53bbf4e17?auto=format&fit=crop&w=500&q=80"
  },

  // --- ROK SILVER & ABU-ABU (Pasangan Sempurna Navy Blue, Lilac, Hitam) ---
  {
    id: "bot-silver1",
    title: "Rok Songket Minang Perak Silver Metalik",
    motif: "Songket Perak Silver",
    colorGroup: "silver",
    colorLabel: "Silver / Perak",
    colorHex: "#D3D7DB",
    concepts: ["elegan", "modern"],
    desc: "Kemilau perak elegan yang pas dipasangkan dengan warna dingin seperti navy blue, lilac, dan hitam.",
    img: "https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=500&q=80"
  },
  {
    id: "bot-abu1",
    title: "Rok Plisket Batik Truntum Abu-Abu Modern",
    motif: "Plisket Truntum Abu-Abu",
    colorGroup: "abu",
    colorLabel: "Abu-Abu Modern",
    colorHex: "#9E9E9E",
    concepts: ["modern", "elegan"],
    desc: "Motif truntum klasik dibalut warna abu-abu modern, memberikan kontras dingin yang berwibawa.",
    img: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=500&q=80"
  },

  // --- ROK HITAM & SOGAN (Pasangan Sempurna Maroon, Dusty Pink, Hitam) ---
  {
    id: "bot-hitam1",
    title: "Kain Batik Tulis Sogan Hitam Pekat Klasik",
    motif: "Batik Sogan Hitam",
    colorGroup: "hitam",
    colorLabel: "Hitam Sogan",
    colorHex: "#1E1E1E",
    concepts: ["klasik", "elegan"],
    desc: "Motif klasik parang sogan berdasar hitam pekat, kontras memukau dengan kebaya maroon dan dusty pink.",
    img: "assets/softpink-model-5.jpg"
  },
  {
    id: "bot-hitam2",
    title: "Kain Lilit Prada Hitam Kencana Emas",
    motif: "Prada Emas Hitam",
    colorGroup: "hitam",
    colorLabel: "Hitam Gold Prada",
    colorHex: "#242220",
    concepts: ["klasik", "elegan"],
    desc: "Garis prada emas di atas kain hitam pekat, sangat kontras, tegas, dan mewah untuk acara malam.",
    img: "assets/softpink-model-5.jpg"
  },

  // --- ROK COKELAT SOGAN & PARANG ---
  {
    id: "bot-cokelat1",
    title: "Kain Batik Parang Rusak Cokelat Sogan",
    motif: "Parang Klasik",
    colorGroup: "cokelat",
    colorLabel: "Cokelat Sogan",
    colorHex: "#5E3E2B",
    concepts: ["klasik"],
    desc: "Motif sakral bangsawan Jawa, melambangkan keteguhan dan keanggunan sejati abadi.",
    img: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=500&q=80"
  },

  // --- ROK ROSE GOLD ---
  {
    id: "bot-rosegold1",
    title: "Rok Lilit Tenun Songket Mauve Rose Gold",
    motif: "Songket Rose Gold",
    colorGroup: "rosegold",
    colorLabel: "Rose Gold",
    colorHex: "#B76E79",
    concepts: ["soft", "elegan"],
    desc: "Kilau benang songket rose gold lembut yang berpadu senada dengan kebaya dusty pink dan soft glam look.",
    img: "assets/softpink-model-4.jpg"
  },

  // --- ROK NAVY MEGA MENDUNG ---
  {
    id: "bot-navy1",
    title: "Rok Plisket Batik Mega Mendung Navy",
    motif: "Mega Mendung Cirebon",
    colorGroup: "navy",
    colorLabel: "Navy Blue",
    colorHex: "#1C3144",
    concepts: ["modern", "klasik"],
    desc: "Gradasi awan megah dengan rempel plisket fleksibel dan modern.",
    img: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=500&q=80"
  },

  // --- ROK KAWUNG NUDE ---
  {
    id: "bot-nude1",
    title: "Batik Kawung Modern Krem Nude",
    motif: "Kawung Geometris",
    colorGroup: "nude",
    colorLabel: "Krem Nude",
    colorHex: "#D1BCA8",
    concepts: ["soft", "klasik"],
    desc: "Motif minimalis bunga kawung warna pastel untuk look bersih dan anggun.",
    img: "https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?auto=format&fit=crop&w=500&q=80"
  },

  // --- ROK MAROON LERENG ---
  {
    id: "bot-maroon1",
    title: "Batik Lereng Merah Marun Garutan",
    motif: "Lereng Garutan",
    colorGroup: "maroon",
    colorLabel: "Maroon Merah",
    colorHex: "#6B1D2A",
    concepts: ["klasik", "elegan"],
    desc: "Garis diagonal yang memberi ilusi postur tubuh lebih semampai dan tinggi.",
    img: "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=500&q=80"
  }
];

// ==========================================
// CONFIG: KEBAYA COLORS & MODELS SELECTOR
// ==========================================
const MM_KEBAYA_COLORS = [
  { key: "softpink", label: "Dusty Pink", hex: "#D8A4A9", badge: "Signature" },
  { key: "sage", label: "Sage Green", hex: "#8FA89B", badge: "Favorit" },
  { key: "navy", label: "Navy Blue", hex: "#1B2A4A", badge: "Royal" },
  { key: "maroon", label: "Maroon Merah", hex: "#800020", badge: "Mewah" },
  { key: "nude", label: "Nude Champagne", hex: "#D8BAA3", badge: "Soft" },
  { key: "hitam", label: "Hitam Pekat", hex: "#222222", badge: "Klasik" },
  { key: "rosegold", label: "Rose Gold", hex: "#C9828B", badge: "Glam" },
  { key: "lilac", label: "Soft Lilac", hex: "#8D7BB0", badge: "Pastel" },
  { key: "putih", label: "Putih Mutiara", hex: "#F5F2EB", badge: "Akad" },
  { key: "terracotta", label: "Terracotta", hex: "#C26D53", badge: "Earthy" }
];

const KEBAYA_MODELS = [
  { key: "all", label: "Semua Model", icon: "✨" },
  { key: "kutubaru", label: "Kutubaru Modern", icon: "👘" },
  { key: "cape", label: "Cape Brokat", icon: "👗" },
  { key: "peplum", label: "Modern Peplum", icon: "🦋" },
  { key: "kartini", label: "Kartini Klasik", icon: "👑" },
  { key: "selendang", label: "Selendang Asimetris", icon: "🧣" },
  { key: "janggan", label: "Janggan Modern", icon: "🎖️" },
  { key: "encim", label: "Encim Bordir", icon: "🌸" },
  { key: "gaun", label: "Gaun Pesta Payet", icon: "💃" }
];

// ==========================================
// CONFIG: COLOR MATCHING RULES & REASONING
// ==========================================
const COLOR_MATCHING_RULES = {
  softpink: {
    recommendedSkirts: [
      { name: "Champagne", colorGroup: "champagne", colorHex: "#E8D8C8", concept: "soft", tag: "Sangat Cocok", reason: "Kilau hangat mewah, favorit wisuda & lamaran" },
      { name: "Cream", colorGroup: "cream", colorHex: "#F6EEDB", concept: "soft", tag: "Serasi", reason: "Nuansa manis lembut & clean girl aesthetic" },
      { name: "Rose Gold", colorGroup: "rosegold", colorHex: "#B76E79", concept: "elegan", tag: "Glamor", reason: "Harmoni tone-on-tone berkilau memikat" },
      { name: "Hitam Sogan", colorGroup: "hitam", colorHex: "#1E1E1E", concept: "klasik", tag: "Kontras Mewah", reason: "Kontras memukau bernuansa ningrat Jawa" }
    ]
  },
  sage: {
    recommendedSkirts: [
      { name: "Gold / Emas", colorGroup: "gold", colorHex: "#D4AF37", concept: "elegan", tag: "Sangat Cocok", reason: "Mewah ningrat memadukan rona bumi & kilau emas" },
      { name: "Beige / Khaki", colorGroup: "beige", colorHex: "#D6C7B2", concept: "soft", tag: "Harmonis", reason: "Harmoni alam yang sejuk, adem, dan menenangkan" },
      { name: "Cream", colorGroup: "cream", colorHex: "#F6EEDB", concept: "modern", tag: "Fresh", reason: "Tampilan bersih cerah kekinian" },
      { name: "Cokelat Sogan", colorGroup: "cokelat", colorHex: "#5E3E2B", concept: "klasik", tag: "Tradisional", reason: "Batik tradisional klasik yang otentik dan bersahaja" }
    ]
  },
  navy: {
    recommendedSkirts: [
      { name: "Silver / Perak", colorGroup: "silver", colorHex: "#D3D7DB", concept: "elegan", tag: "Sangat Cocok", reason: "Cool tone contrast yang sleek, modern, & berwibawa" },
      { name: "Abu-Abu", colorGroup: "abu", colorHex: "#9E9E9E", concept: "modern", tag: "Modern Chic", reason: "Gradasi monokromatis dingin berkelas ningrat" },
      { name: "Gold / Emas", colorGroup: "gold", colorHex: "#D4AF37", concept: "elegan", tag: "Royal", reason: "Sentuhan aristokrat kerajaan yang megah" },
      { name: "Hitam Pekat", colorGroup: "hitam", colorHex: "#1E1E1E", concept: "klasik", tag: "Formal", reason: "Elegansi misterius formal malam hari" }
    ]
  },
  maroon: {
    recommendedSkirts: [
      { name: "Hitam Pekat", colorGroup: "hitam", colorHex: "#1E1E1E", concept: "klasik", tag: "Sangat Cocok", reason: "Pakem klasik agung berwibawa tinggi dan kharismatik" },
      { name: "Champagne", colorGroup: "champagne", colorHex: "#E8D8C8", concept: "elegan", tag: "Kontras Glamor", reason: "Kontras terang-gelap yang memikat dan mewah" },
      { name: "Gold / Emas", colorGroup: "gold", colorHex: "#D4AF37", concept: "elegan", tag: "Bangsawan", reason: "Kilau bangsawan darah biru nan megah" },
      { name: "Cokelat Sogan", colorGroup: "cokelat", colorHex: "#5E3E2B", concept: "klasik", tag: "Timeless", reason: "Parang sogan tradisional yang sakral dan anggun" }
    ]
  },
  nude: {
    recommendedSkirts: [
      { name: "Champagne", colorGroup: "champagne", colorHex: "#E8D8C8", concept: "soft", tag: "Harmonis", reason: "Monokromatik mewah bercahaya lembut" },
      { name: "Cokelat Sogan", colorGroup: "cokelat", colorHex: "#5E3E2B", concept: "klasik", tag: "Klasik", reason: "Earthy tone Jawa klasik berwibawa" },
      { name: "Rose Gold", colorGroup: "rosegold", colorHex: "#B76E79", concept: "elegan", tag: "Feminin", reason: "Kilau hangat feminin yang anggun" },
      { name: "Cream", colorGroup: "cream", colorHex: "#F6EEDB", concept: "modern", tag: "Minimalis", reason: "Clean girl look yang sangat estetik" }
    ]
  },
  hitam: {
    recommendedSkirts: [
      { name: "Gold Prada", colorGroup: "gold", colorHex: "#D4AF37", concept: "elegan", tag: "Sangat Cocok", reason: "Mewah dramatis dengan aksen emas prada" },
      { name: "Parang Cokelat Sogan", colorGroup: "cokelat", colorHex: "#5E3E2B", concept: "klasik", tag: "Timeless", reason: "Pakem bangsawan timeless dan karismatik" },
      { name: "Silver Abu", colorGroup: "silver", colorHex: "#D3D7DB", concept: "modern", tag: "Kontemporer", reason: "Kontras kontemporer monokrom modern" },
      { name: "Hitam Sogan", colorGroup: "hitam", colorHex: "#1E1E1E", concept: "klasik", tag: "Total Black", reason: "Misterius berwibawa tinggi" }
    ]
  },
  rosegold: {
    recommendedSkirts: [
      { name: "Champagne", colorGroup: "champagne", colorHex: "#E8D8C8", concept: "soft", tag: "Sangat Cocok", reason: "Harmoni feminin lembut berkilau" },
      { name: "Rose Gold Songket", colorGroup: "rosegold", colorHex: "#B76E79", concept: "elegan", tag: "Senada", reason: "Tone on tone serasi berkelas tinggi" },
      { name: "Hitam Sogan", colorGroup: "hitam", colorHex: "#1E1E1E", concept: "klasik", tag: "Kontras", reason: "Kontras dramatis nan anggun" },
      { name: "Cream", colorGroup: "cream", colorHex: "#F6EEDB", concept: "modern", tag: "Estetik", reason: "Nuansa cerah manis" }
    ]
  },
  lilac: {
    recommendedSkirts: [
      { name: "Silver / Perak", colorGroup: "silver", colorHex: "#D3D7DB", concept: "modern", tag: "Sangat Cocok", reason: "Cool tone futuristik manis & bercahaya" },
      { name: "Cream", colorGroup: "cream", colorHex: "#F6EEDB", concept: "soft", tag: "Pastel", reason: "Pastel lembut memikat pandangan" },
      { name: "Abu-Abu", colorGroup: "abu", colorHex: "#9E9E9E", concept: "modern", tag: "Chic", reason: "Gradasi modern yang elegan" },
      { name: "Hitam Sogan", colorGroup: "hitam", colorHex: "#1E1E1E", concept: "klasik", tag: "Etnik", reason: "Sentuhan etnik berpadu modern" }
    ]
  },
  putih: {
    recommendedSkirts: [
      { name: "Cokelat Sogan Parang", colorGroup: "cokelat", colorHex: "#5E3E2B", concept: "klasik", tag: "Sangat Cocok", reason: "Pakem sakral akad nikah dan wisuda luhur" },
      { name: "Gold Songket", colorGroup: "gold", colorHex: "#D4AF37", concept: "elegan", tag: "Megah", reason: "Kemegahan abadi putri keraton" },
      { name: "Silver Pandai Sikek", colorGroup: "silver", colorHex: "#D3D7DB", concept: "modern", tag: "Murni", reason: "Kilau perak murni yang suci" },
      { name: "Champagne", colorGroup: "champagne", colorHex: "#E8D8C8", concept: "soft", tag: "Anggun", reason: "Nuansa hangat tanpa merusak kemurnian putih" }
    ]
  },
  terracotta: {
    recommendedSkirts: [
      { name: "Beige / Khaki", colorGroup: "beige", colorHex: "#D6C7B2", concept: "modern", tag: "Sangat Cocok", reason: "Earthy tone hangat kontemporer" },
      { name: "Cokelat Sogan", colorGroup: "cokelat", colorHex: "#5E3E2B", concept: "klasik", tag: "Harmonis", reason: "Nuansa tanah liat berpadu batik klasik" },
      { name: "Gold / Emas", colorGroup: "gold", colorHex: "#D4AF37", concept: "elegan", tag: "Mewah", reason: "Aksen emas mengangkat kehangatan terracotta" },
      { name: "Hitam", colorGroup: "hitam", colorHex: "#1E1E1E", concept: "modern", tag: "Bold", reason: "Kontras tegas yang modis" }
    ]
  }
};

// ==========================================
// PENGATURAN DATA PEMILIK APLIKASI (STORAGE ENGINE)
// ==========================================
const OWNER_STORAGE_KEYS = {
  MODEL_PHOTO: "KAMAYA_OWNER_MODEL_PHOTO_V2",
  MODEL_LABEL: "KAMAYA_OWNER_MODEL_LABEL_V2",
  MUAS: "KAMAYA_OWNER_MUAS_DATA_V2",
  PRODUCTS: "KAMAYA_OWNER_PRODUCTS_DATA_V2"
};

function loadOwnerModelPhoto() {
  try {
    const saved = localStorage.getItem(OWNER_STORAGE_KEYS.MODEL_PHOTO);
    if (saved && saved.trim()) return saved;
  } catch (e) { console.warn("Owner storage read error:", e); }
  return (typeof DEFAULT_MODEL_PHOTO !== 'undefined') ? DEFAULT_MODEL_PHOTO : "assets/softpink-model-1.jpg";
}

function loadOwnerModelLabel() {
  try {
    const saved = localStorage.getItem(OWNER_STORAGE_KEYS.MODEL_LABEL);
    if (saved && saved.trim()) return saved;
  } catch (e) { console.warn("Owner storage read error:", e); }
  return "Model Signature Kamaya";
}

function loadOwnerMuas() {
  try {
    const saved = localStorage.getItem(OWNER_STORAGE_KEYS.MUAS);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length >= 40) return parsed;
      if (Array.isArray(parsed) && parsed.length > 0) {
        // Gabungkan MUA default yang baru (mua-31 s/d mua-40) agar katalog lengkap 40 MUA
        const existingIds = new Set(parsed.map(m => m.id));
        const merged = [...parsed];
        if (typeof DEFAULT_MUA_PROFILES !== 'undefined') {
          for (const def of DEFAULT_MUA_PROFILES) {
            if (!existingIds.has(def.id)) {
              merged.push(def);
            }
          }
        }
        try { localStorage.setItem(OWNER_STORAGE_KEYS.MUAS, JSON.stringify(merged)); } catch(e){}
        return merged;
      }
    }
  } catch (e) { console.warn("Owner storage read error:", e); }
  return (typeof DEFAULT_MUA_PROFILES !== 'undefined') ? DEFAULT_MUA_PROFILES : [];
}

function loadOwnerProducts() {
  try {
    const saved = localStorage.getItem(OWNER_STORAGE_KEYS.PRODUCTS);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length > 0) {
        // If saved storage lacks makeup products, merge default makeup
        const hasMakeup = parsed.some(p => p.category === 'makeup' || p.category === 'aksesoris');
        if (!hasMakeup && typeof DEFAULT_MIXMATCH_ONLINE_PRODUCTS !== 'undefined') {
          const makeupDefaults = DEFAULT_MIXMATCH_ONLINE_PRODUCTS.filter(p => p.category === 'makeup');
          return [...parsed, ...makeupDefaults];
        }
        return parsed;
      }
    }
  } catch (e) { console.warn("Owner storage read error:", e); }
  return DEFAULT_MIXMATCH_ONLINE_PRODUCTS;
}

// ==========================================
// REKOMENDASI PRODUK ROK & KEBAYA ONLINE
// (Dilengkapi Foto, Nama, Warna, Harga, Marketplace, Tombol Shopee & TikTok Shop)
// ==========================================
const DEFAULT_MIXMATCH_ONLINE_PRODUCTS = [
  {
    id: "mprod-1",
    name: "Kebaya Cape Brokat Modern Soft Pink",
    category: "kebaya",
    categoryLabel: "Kebaya Modern",
    color: "Dusty Pink",
    colorFamily: "softpink",
    price: 285000,
    originalPrice: 385000,
    store: "Kamaya Official Store",
    marketplace: "Shopee Mall & TikTok Shop",
    rating: 4.9,
    soldCount: "420+ Terjual",
    img: "assets/softpink-model-1.jpg",
    shopeeUrl: "https://shopee.co.id/search?keyword=kebaya%20cape%20brokat%20dusty%20pink",
    tiktokUrl: "https://www.tiktok.com/search?q=kebaya%20cape%20brokat%20dusty%20pink",
    desc: "Aksen cape menjuntai lembut bertabur payet mutiara 3D dan brokat prancis premium. Sangat serasi untuk wisuda dan lamaran.",
    materials: "Brokat Prancis Halus & Furing Roberto Cavalli"
  },
  {
    id: "mprod-2",
    name: "Rok Lilit Satin Silk Champagne Mewah",
    category: "rok",
    categoryLabel: "Kain & Rok Pesta",
    color: "Champagne Gold",
    colorFamily: "champagne",
    price: 145000,
    originalPrice: 195000,
    store: "Silk & Satin Studio ID",
    marketplace: "Shopee Mall & TikTok Shop",
    rating: 4.9,
    soldCount: "680+ Terjual",
    img: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=500&q=80",
    shopeeUrl: "https://shopee.co.id/search?keyword=rok%20lilit%20satin%20silk%20champagne",
    tiktokUrl: "https://www.tiktok.com/search?q=rok%20lilit%20satin%20silk%20champagne",
    desc: "Bahan premium satin velvet dengan kilau champagne yang lembut, tidak terawang, dan jatuhnya anggun mengikuti langkah kaki.",
    materials: "Satin Silk Velvet Premium Tebal Halus"
  },
  {
    id: "mprod-3",
    name: "Rok Plisket Batik Broken White Cream",
    category: "rok",
    categoryLabel: "Kain & Rok Batik",
    color: "Cream / Broken White",
    colorFamily: "cream",
    price: 135000,
    originalPrice: 175000,
    store: "Batik Solo Kencana Official",
    marketplace: "Shopee Mall & TikTok Shop",
    rating: 4.8,
    soldCount: "540+ Terjual",
    img: "https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?auto=format&fit=crop&w=500&q=80",
    shopeeUrl: "https://shopee.co.id/search?keyword=rok%20plisket%20batik%20cream%20broken%20white",
    tiktokUrl: "https://www.tiktok.com/search?q=rok%20plisket%20batik%20cream%20broken%20white",
    desc: "Motif batik modern dengan dasar krem broken white yang bersih, plisket rapi awet dan pinggang karet lentur nyaman.",
    materials: "Silky Foil Halus & Elastis"
  },
  {
    id: "mprod-4",
    name: "Kebaya Kutubaru Brokat Sage Green Modern",
    category: "kebaya",
    categoryLabel: "Kebaya Modern",
    color: "Sage Green",
    colorFamily: "sage",
    price: 265000,
    originalPrice: 350000,
    store: "Batik & Kebaya Heritage",
    marketplace: "Shopee Mall & TikTok Shop",
    rating: 4.8,
    soldCount: "510+ Terjual",
    img: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=500&q=80",
    shopeeUrl: "https://shopee.co.id/search?keyword=kebaya%20kutubaru%20sage%20green%20modern",
    tiktokUrl: "https://www.tiktok.com/search?q=kebaya%20kutubaru%20sage%20green%20modern",
    desc: "Kebaya kutubaru modern dengan warna sage green sejuk, aksen payet kristal halus di garis dada dengan siluet ramping.",
    materials: "Brokat Tile Halus & Furing Hyget Premium"
  },
  {
    id: "mprod-5",
    name: "Rok Lilit Songket Palembang Emas (Gold)",
    category: "rok",
    categoryLabel: "Tenun & Songket",
    color: "Gold / Emas",
    colorFamily: "gold",
    price: 195000,
    originalPrice: 260000,
    store: "Tenun Songket Nusantara",
    marketplace: "Shopee Mall & TikTok Shop",
    rating: 4.9,
    soldCount: "390+ Terjual",
    img: "https://images.unsplash.com/photo-1590736704728-f4730bb30770?auto=format&fit=crop&w=500&q=80",
    shopeeUrl: "https://shopee.co.id/search?keyword=rok%20lilit%20songket%20palembang%20emas%20gold",
    tiktokUrl: "https://www.tiktok.com/search?q=rok%20lilit%20songket%20palembang%20emas%20gold",
    desc: "Kilau benang songket emas timbul yang megah berkelas ningrat. Dilengkapi ring gesper pengikat praktis untuk berbagai ukuran pinggang.",
    materials: "Tenun ATBM Benang Emas Kilau Mewah"
  },
  {
    id: "mprod-6",
    name: "Rok Plisket Tenun Beige Natural Khaki",
    category: "rok",
    categoryLabel: "Kain & Rok Pesta",
    color: "Beige / Khaki",
    colorFamily: "beige",
    price: 140000,
    originalPrice: 185000,
    store: "Batik Aruna Official",
    marketplace: "Shopee Mall & TikTok Shop",
    rating: 4.9,
    soldCount: "480+ Terjual",
    img: "https://images.unsplash.com/photo-1528459801416-a9e53bbf4e17?auto=format&fit=crop&w=500&q=80",
    shopeeUrl: "https://shopee.co.id/search?keyword=rok%20plisket%20tenun%20beige%20natural",
    tiktokUrl: "https://www.tiktok.com/search?q=rok%20plisket%20tenun%20beige%20natural",
    desc: "Rona beige oat natural yang sangat estetik dipadukan dengan kebaya sage green atau earth tone, memberi kesan adem dan anggun.",
    materials: "Semi Sutra Silky Import Halus"
  },
  {
    id: "mprod-7",
    name: "Kebaya Asimetris Navy Tile Bordir Payet",
    category: "kebaya",
    categoryLabel: "Kebaya Modern",
    color: "Navy Blue",
    colorFamily: "navy",
    price: 295000,
    originalPrice: 390000,
    store: "Royal Kebaya Boutique",
    marketplace: "Shopee Mall & TikTok Shop",
    rating: 4.9,
    soldCount: "370+ Terjual",
    img: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&w=500&q=80",
    shopeeUrl: "https://shopee.co.id/search?keyword=kebaya%20asimetris%20navy%20blue%20tile%20payet",
    tiktokUrl: "https://www.tiktok.com/search?q=kebaya%20asimetris%20navy%20blue%20tile%20payet",
    desc: "Potongan asimetris modern yang elegan berwibawa dengan selendang tile samping menjuntai indah bertabur payet kristal mutiara.",
    materials: "Tile Bordir Payet & Satin Roberto Cavalli"
  },
  {
    id: "mprod-8",
    name: "Rok Songket Minang Perak Silver Metalik",
    category: "rok",
    categoryLabel: "Tenun & Songket",
    color: "Silver / Perak",
    colorFamily: "silver",
    price: 185000,
    originalPrice: 245000,
    store: "Songket Pandai Sikek Official",
    marketplace: "Shopee Mall & TikTok Shop",
    rating: 4.9,
    soldCount: "430+ Terjual",
    img: "https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=500&q=80",
    shopeeUrl: "https://shopee.co.id/search?keyword=rok%20songket%20minang%20perak%20silver",
    tiktokUrl: "https://www.tiktok.com/search?q=rok%20songket%20minang%20perak%20silver",
    desc: "Kemilau benang perak metalik yang dingin dan mewah. Menghadirkan cool-tone contrast berwibawa tinggi saat dipadukan dengan kebaya navy.",
    materials: "Tenun Halus Benang Perak Metalik"
  },
  {
    id: "mprod-9",
    name: "Rok Plisket Batik Truntum Abu-Abu Modern",
    category: "rok",
    categoryLabel: "Kain & Rok Batik",
    color: "Abu-Abu / Silver Grey",
    colorFamily: "abu",
    price: 130000,
    originalPrice: 170000,
    store: "Batik Danar Hadi Official",
    marketplace: "Shopee Mall & TikTok Shop",
    rating: 4.8,
    soldCount: "620+ Terjual",
    img: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=500&q=80",
    shopeeUrl: "https://shopee.co.id/search?keyword=rok%20plisket%20batik%20truntum%20abu%20abu",
    tiktokUrl: "https://www.tiktok.com/search?q=rok%20plisket%20batik%20truntum%20abu%20abu",
    desc: "Motif truntum klasik yang dibalut gradasi abu-abu modern, plisket fleksibel tidak mudah kusut dan nyaman melangkah.",
    materials: "Polyester Silky Sanforized"
  },
  {
    id: "mprod-10",
    name: "Kebaya Peplum Maroon Velvet Beludru Mewah",
    category: "kebaya",
    categoryLabel: "Kebaya Modern",
    color: "Maroon Merah",
    colorFamily: "maroon",
    price: 320000,
    originalPrice: 430000,
    store: "Adina Kebaya Atelier",
    marketplace: "Shopee Mall & TikTok Shop",
    rating: 4.9,
    soldCount: "580+ Terjual",
    img: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=500&q=80",
    shopeeUrl: "https://shopee.co.id/search?keyword=kebaya%20peplum%20maroon%20velvet%20beludru",
    tiktokUrl: "https://www.tiktok.com/search?q=kebaya%20peplum%20maroon%20velvet%20beludru",
    desc: "Kemewahan beludru velvet merah marun bangsawan dengan potongan peplum yang memberi ilusi pinggang ramping dan berkelas.",
    materials: "Beludru Stretch Premium & Payet Mutiara"
  },
  {
    id: "mprod-11",
    name: "Kain Batik Tulis Sogan Hitam Pekat Klasik",
    category: "rok",
    categoryLabel: "Kain & Rok Batik",
    color: "Hitam Sogan",
    colorFamily: "hitam",
    price: 165000,
    originalPrice: 220000,
    store: "Batik Keris Solo Official",
    marketplace: "Shopee Mall & TikTok Shop",
    rating: 4.9,
    soldCount: "710+ Terjual",
    img: "assets/softpink-model-5.jpg",
    shopeeUrl: "https://shopee.co.id/search?keyword=kain%20batik%20tulis%20sogan%20hitam%20pekat",
    tiktokUrl: "https://www.tiktok.com/search?q=kain%20batik%20tulis%20sogan%20hitam%20pekat",
    desc: "Motif parang sogan klasik berdasar hitam pekat, kontras memukau dengan kebaya maroon maupun dusty pink.",
    materials: "Katun Primisima Sanforized Halus"
  },
  {
    id: "mprod-12",
    name: "Kebaya Selendang Asimetris Blush Pink Mutiara",
    category: "kebaya",
    categoryLabel: "Kebaya Modern",
    color: "Blush Pink",
    colorFamily: "softpink",
    price: 310000,
    originalPrice: 420000,
    store: "Kamaya Official Store",
    marketplace: "Shopee Mall & TikTok Shop",
    rating: 4.9,
    soldCount: "340+ Terjual",
    img: "assets/softpink-model-2.jpg",
    shopeeUrl: "https://shopee.co.id/search?keyword=kebaya%20selendang%20blush%20pink%20asimetris",
    tiktokUrl: "https://www.tiktok.com/search?q=kebaya%20selendang%20blush%20pink%20asimetris",
    desc: "Selendang brokat anggun di pundak dengan detail payet berkilau lembut dan potongan body-fit yang mempesona.",
    materials: "Chiffon Silk & Mutiara Air Tawar"
  },
  {
    id: "mprod-13",
    name: "Kebaya Kartini Nude Silk Bordir Flora",
    category: "kebaya",
    categoryLabel: "Kebaya Klasik Modern",
    color: "Nude / Champagne",
    colorFamily: "nude",
    price: 275000,
    originalPrice: 365000,
    store: "Kartini Heritage Store",
    marketplace: "Shopee Mall & TikTok Shop",
    rating: 4.8,
    soldCount: "460+ Terjual",
    img: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=500&q=80",
    shopeeUrl: "https://shopee.co.id/search?keyword=kebaya%20kartini%20nude%20silk%20bordir",
    tiktokUrl: "https://www.tiktok.com/search?q=kebaya%20kartini%20nude%20silk%20bordir",
    desc: "Siluet kartini klasik berkerah tegak dalam rona nude champagne lembut dengan sulaman bordir flora senada.",
    materials: "Sutra Organza Premium & Furing Katun"
  },
  {
    id: "mprod-14",
    name: "Kain Lilit Prada Hitam Kencana Emas",
    category: "rok",
    categoryLabel: "Kain & Rok Batik",
    color: "Hitam & Gold Prada",
    colorFamily: "hitam",
    price: 175000,
    originalPrice: 230000,
    store: "Batik Kencana Murni",
    marketplace: "Shopee Mall & TikTok Shop",
    rating: 4.9,
    soldCount: "520+ Terjual",
    img: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=500&q=80",
    shopeeUrl: "https://shopee.co.id/search?keyword=kain%20lilit%20prada%20hitam%20kencana",
    tiktokUrl: "https://www.tiktok.com/search?q=kain%20lilit%20prada%20hitam%20kencana",
    desc: "Garis prada emas berkilau di atas kain hitam pekat. Sangat kontras dan mewah untuk dipadukan dengan kebaya maroon atau hitam.",
    materials: "Batik Katun Prada Tinta Emas Timbul"
  },
  {
    id: "mprod-15",
    name: "Kebaya Encim Modern Hitam Bordir Bunga",
    category: "kebaya",
    categoryLabel: "Kebaya Encim",
    color: "Hitam Pekat",
    colorFamily: "hitam",
    price: 260000,
    originalPrice: 340000,
    store: "Encim Heritage ID",
    marketplace: "Shopee Mall & TikTok Shop",
    rating: 4.8,
    soldCount: "410+ Terjual",
    img: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=500&q=80",
    shopeeUrl: "https://shopee.co.id/search?keyword=kebaya%20encim%20modern%20hitam%20bordir",
    tiktokUrl: "https://www.tiktok.com/search?q=kebaya%20encim%20modern%20hitam%20bordir",
    desc: "Bordir flora benang emas di kerah v-neck dan ujung lengan berkesan karismatik, klasik, dan modern.",
    materials: "Katun Jepang Halus & Bordir Komputer Rapi"
  },
  {
    id: "mprod-16",
    name: "Rok Plisket Batik Parang Cokelat Sogan",
    category: "rok",
    categoryLabel: "Kain & Rok Batik",
    color: "Cokelat Sogan",
    colorFamily: "cokelat",
    price: 135000,
    originalPrice: 175000,
    store: "Batik Danar Hadi Official",
    marketplace: "Shopee Mall & TikTok Shop",
    rating: 4.9,
    soldCount: "890+ Terjual",
    img: "https://images.unsplash.com/photo-1607083206869-4c7672e72a8a?auto=format&fit=crop&w=500&q=80",
    shopeeUrl: "https://shopee.co.id/search?keyword=rok%20plisket%20batik%20parang%20cokelat",
    tiktokUrl: "https://www.tiktok.com/search?q=rok%20plisket%20batik%20parang%20cokelat",
    desc: "Motif parang klasik sakral bangsawan Jawa, rempel plisket lentur dan elastis nyaman seharian.",
    materials: "Sutra Silky Halus Lembut"
  },
  {
    id: "mprod-17",
    name: "Kebaya Tunik Brokat Lilac Pastel Lavender",
    category: "kebaya",
    categoryLabel: "Kebaya Modern",
    color: "Lilac / Lavender",
    colorFamily: "lilac",
    price: 280000,
    originalPrice: 375000,
    store: "Kamaya Official Store",
    marketplace: "Shopee Mall & TikTok Shop",
    rating: 4.9,
    soldCount: "410+ Terjual",
    img: "assets/softpink-model-4.jpg",
    shopeeUrl: "https://shopee.co.id/search?keyword=kebaya%20tunik%20brokat%20lilac%20pastel",
    tiktokUrl: "https://www.tiktok.com/search?q=kebaya%20tunik%20brokat%20lilac%20pastel",
    desc: "Kombinasi brokat bunga kecil warna lilac muda dengan kancing bungkus di depan, manis dan feminin.",
    materials: "Brokat Prancis & Furing Roberto Cavalli"
  },
  {
    id: "mprod-18",
    name: "Rok Plisket Satin Silk Lilac Soft Pastel",
    category: "rok",
    categoryLabel: "Kain & Rok Pesta",
    color: "Lilac Soft",
    colorFamily: "lilac",
    price: 138000,
    originalPrice: 180000,
    store: "Silk & Satin Studio ID",
    marketplace: "Shopee Mall & TikTok Shop",
    rating: 4.8,
    soldCount: "350+ Terjual",
    img: "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=500&q=80",
    shopeeUrl: "https://shopee.co.id/search?keyword=rok%20plisket%20satin%20silk%20lilac%20soft",
    tiktokUrl: "https://www.tiktok.com/search?q=rok%20plisket%20satin%20silk%20lilac%20soft",
    desc: "Rok plisket berkilau lembut warna pastel ungu lilac, sangat serasi untuk paduan kebaya modern.",
    materials: "Satin Silk Foil Lembut"
  },
  {
    id: "mprod-19",
    name: "Kebaya Janggan Modern Emerald Green Mewah",
    category: "kebaya",
    categoryLabel: "Kebaya Modern",
    color: "Emerald Green",
    colorFamily: "hijau",
    price: 335000,
    originalPrice: 460000,
    store: "Royal Kebaya Gallery",
    marketplace: "Shopee Mall & TikTok Shop",
    rating: 4.9,
    soldCount: "290+ Terjual",
    img: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=500&q=80",
    shopeeUrl: "https://shopee.co.id/search?keyword=kebaya%20janggan%20emerald%20green%20mewah",
    tiktokUrl: "https://www.tiktok.com/search?q=kebaya%20janggan%20emerald%20green%20mewah",
    desc: "Model kerah janggan tinggi khas bangsawan keraton berpadu beludru hijau zamrud dengan kancing perak antik.",
    materials: "Premium Velvet Stretch & Kancing Logam Antik"
  },
  {
    id: "mprod-20",
    name: "Rok Songket Tenun Baron Hijau Gold",
    category: "rok",
    categoryLabel: "Tenun & Songket",
    color: "Hijau Gold / Emas",
    colorFamily: "gold",
    price: 225000,
    originalPrice: 300000,
    store: "Tenun Songket Nusantara",
    marketplace: "Shopee Mall & TikTok Shop",
    rating: 4.9,
    soldCount: "340+ Terjual",
    img: "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=500&q=80",
    shopeeUrl: "https://shopee.co.id/search?keyword=rok%20songket%20tenun%20baron%20hijau%20gold",
    tiktokUrl: "https://www.tiktok.com/search?q=rok%20songket%20tenun%20baron%20hijau%20gold",
    desc: "Tenun baron sutra motif tumpal geometris keemasan, menghadirkan wibawa dan karisma tinggi di acara resmi.",
    materials: "Sutra ATBM Sintetis Benang Emas"
  },
  {
    id: "mprod-21",
    name: "Kebaya Selendang Bahu Rose Gold Luxury",
    category: "kebaya",
    categoryLabel: "Kebaya Modern",
    color: "Rose Gold",
    colorFamily: "rosegold",
    price: 310000,
    originalPrice: 420000,
    store: "Kamaya Official Store",
    marketplace: "Shopee Mall & TikTok Shop",
    rating: 4.9,
    soldCount: "470+ Terjual",
    img: "assets/softpink-model-2.jpg",
    shopeeUrl: "https://shopee.co.id/search?keyword=kebaya%20selendang%20bahu%20rose%20gold",
    tiktokUrl: "https://www.tiktok.com/search?q=kebaya%20selendang%20bahu%20rose%20gold",
    desc: "Aksen selendang sifon terpasang anggun di pundak kiri bertabur kristal rose gold, siluet bodycon menawan.",
    materials: "Chiffon Silk & Payet Mutiara Rose Gold"
  },
  {
    id: "mprod-22",
    name: "Rok Lilit Songket Palembang Rose Gold",
    category: "rok",
    categoryLabel: "Tenun & Songket",
    color: "Rose Gold Tembaga",
    colorFamily: "rosegold",
    price: 195000,
    originalPrice: 260000,
    store: "Tenun Songket Nusantara",
    marketplace: "Shopee Mall & TikTok Shop",
    rating: 4.8,
    soldCount: "430+ Terjual",
    img: "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=500&q=80",
    shopeeUrl: "https://shopee.co.id/search?keyword=rok%20lilit%20songket%20palembang%20rose%20gold",
    tiktokUrl: "https://www.tiktok.com/search?q=rok%20lilit%20songket%20palembang%20rose%20gold",
    desc: "Kilau tembaga kemerahan rose gold mewah, tekstur tebal kokoh namun lembut dan mudah dibentuk lilit.",
    materials: "Songket Benang Tembaga Halus"
  },
  {
    id: "mprod-23",
    name: "Kebaya Kutubaru Beludru Hitam Keraton",
    category: "kebaya",
    categoryLabel: "Kebaya Modern",
    color: "Hitam Elegan",
    colorFamily: "hitam",
    price: 290000,
    originalPrice: 395000,
    store: "Batik Keris Solo",
    marketplace: "Shopee Mall & TikTok Shop",
    rating: 4.9,
    soldCount: "520+ Terjual",
    img: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=500&q=80",
    shopeeUrl: "https://shopee.co.id/search?keyword=kebaya%20kutubaru%20beludru%20hitam%20keraton",
    tiktokUrl: "https://www.tiktok.com/search?q=kebaya%20kutubaru%20beludru%20hitam%20keraton",
    desc: "Model kutubaru klasik khas putri keraton Yogyakarta, beludru hitam pekat dengan lis pita emas bordir.",
    materials: "Beludru Velvet Halus & Renda Gold"
  },
  {
    id: "mprod-24",
    name: "Rok Batik Tulis Parang Barong Gold Emas",
    category: "rok",
    categoryLabel: "Kain & Rok Batik",
    color: "Gold / Cokelat Emas",
    colorFamily: "gold",
    price: 175000,
    originalPrice: 230000,
    store: "Batik Solo Kencana Official",
    marketplace: "Shopee Mall & TikTok Shop",
    rating: 4.9,
    soldCount: "660+ Terjual",
    img: "https://images.unsplash.com/photo-1607083206869-4c7672e72a8a?auto=format&fit=crop&w=500&q=80",
    shopeeUrl: "https://shopee.co.id/search?keyword=rok%20batik%20parang%20barong%20gold%20emas",
    tiktokUrl: "https://www.tiktok.com/search?q=rok%20batik%20parang%20barong%20gold%20emas",
    desc: "Sentuhan prada emas berkilau di atas motif parang barong, serasi luar biasa dipadukan dengan kebaya hitam.",
    materials: "Katun Primis Prada Emas Tahan Cuci"
  },
  {
    id: "mprod-25",
    name: "Kebaya Modern Peplum Mustard Yellow Warm",
    category: "kebaya",
    categoryLabel: "Kebaya Modern",
    color: "Mustard / Kuning Kunyit",
    colorFamily: "gold",
    price: 270000,
    originalPrice: 350000,
    store: "Kamaya Official Store",
    marketplace: "Shopee Mall & TikTok Shop",
    rating: 4.8,
    soldCount: "310+ Terjual",
    img: "https://images.unsplash.com/photo-1518049362265-d5b2a6467637?auto=format&fit=crop&w=500&q=80",
    shopeeUrl: "https://shopee.co.id/search?keyword=kebaya%20modern%20peplum%20mustard%20yellow",
    tiktokUrl: "https://www.tiktok.com/search?q=kebaya%20modern%20peplum%20mustard%20yellow",
    desc: "Warna kuning hangat mustard membuat penampilan ceria dan fotogenik di kamera, berpadu cantik dengan rok gelap.",
    materials: "Brokat Tile Halus & Furing Adem"
  },
  {
    id: "mprod-26",
    name: "Rok Lilit Batik Kawung Hitam Putih Monokrom",
    category: "rok",
    categoryLabel: "Kain & Rok Batik",
    color: "Hitam & Putih",
    colorFamily: "hitam",
    price: 135000,
    originalPrice: 175000,
    store: "Batik Trusmi Cirebon Official",
    marketplace: "Shopee Mall & TikTok Shop",
    rating: 4.8,
    soldCount: "520+ Terjual",
    img: "https://images.unsplash.com/photo-1502716119720-b23a93e5fe1b?auto=format&fit=crop&w=500&q=80",
    shopeeUrl: "https://shopee.co.id/search?keyword=rok%20lilit%20batik%20kawung%20hitam%20putih",
    tiktokUrl: "https://www.tiktok.com/search?q=rok%20lilit%20batik%20kawung%20hitam%20putih",
    desc: "Motif kawung geometris suci dalam palet monokrom modern, praktis dililitkan dengan buckle cincin.",
    materials: "Katun Sanforized Halus"
  },
  {
    id: "mprod-27",
    name: "Kebaya Organza Glass Sky Blue Pastel",
    category: "kebaya",
    categoryLabel: "Kebaya Modern",
    color: "Sky Blue / Biru Langit",
    colorFamily: "navy",
    price: 260000,
    originalPrice: 340000,
    store: "Kamaya Official Store",
    marketplace: "Shopee Mall & TikTok Shop",
    rating: 4.8,
    soldCount: "340+ Terjual",
    img: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=500&q=80",
    shopeeUrl: "https://shopee.co.id/search?keyword=kebaya%20organza%20glass%20sky%20blue",
    tiktokUrl: "https://www.tiktok.com/search?q=kebaya%20organza%20glass%20sky%20blue",
    desc: "Material organza semi transparan dengan bordir bunga biru es berkilau, ringan dan memberikan efek melayang lembut.",
    materials: "Organza Premium & Inner Silk"
  },
  {
    id: "mprod-28",
    name: "Rok Plisket Tenun Sutra Silver Abu Mutiara",
    category: "rok",
    categoryLabel: "Kain & Rok Pesta",
    color: "Silver Abu Mutiara",
    colorFamily: "silver",
    price: 145000,
    originalPrice: 190000,
    store: "Silk & Satin Studio ID",
    marketplace: "Shopee Mall & TikTok Shop",
    rating: 4.9,
    soldCount: "480+ Terjual",
    img: "https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&w=500&q=80",
    shopeeUrl: "https://shopee.co.id/search?keyword=rok%20plisket%20sutra%20silver%20abu%20mutiara",
    tiktokUrl: "https://www.tiktok.com/search?q=rok%20plisket%20sutra%20silver%20abu%20mutiara",
    desc: "Kilau sejuk silver metalik berpadu abu-abu lembut, sangat cocok untuk wisuda pagi maupun resepsi malam.",
    materials: "Sutra Silky Halus & Plisket Rapi"
  },
  {
    id: "mprod-29",
    name: "Kebaya Bali Modern Brokat Semanggi Dusty Pink",
    category: "kebaya",
    categoryLabel: "Kebaya Modern",
    color: "Dusty Pink Muda",
    colorFamily: "softpink",
    price: 235000,
    originalPrice: 310000,
    store: "Batik & Kebaya Heritage",
    marketplace: "Shopee Mall & TikTok Shop",
    rating: 4.9,
    soldCount: "590+ Terjual",
    img: "assets/softpink-model-3.jpg",
    shopeeUrl: "https://shopee.co.id/search?keyword=kebaya%20bali%20modern%20brokat%20dusty%20pink",
    tiktokUrl: "https://www.tiktok.com/search?q=kebaya%20bali%20modern%20brokat%20dusty%20pink",
    desc: "Gaya khas Bali dengan obi pita pinggang yang membentuk lekuk pinggang semampai, brokat semanggi fleksibel stretch.",
    materials: "Brokat Sofiat Sofia Stretch & Obi Satin"
  },
  {
    id: "mprod-30",
    name: "Rok Lilit Batik Solo Prada Emas Cream",
    category: "rok",
    categoryLabel: "Kain & Rok Batik",
    color: "Cream Gold Prada",
    colorFamily: "cream",
    price: 155000,
    originalPrice: 205000,
    store: "Batik Solo Kencana Official",
    marketplace: "Shopee Mall & TikTok Shop",
    rating: 4.9,
    soldCount: "740+ Terjual",
    img: "https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?auto=format&fit=crop&w=500&q=80",
    shopeeUrl: "https://shopee.co.id/search?keyword=rok%20lilit%20batik%20solo%20prada%20cream",
    tiktokUrl: "https://www.tiktok.com/search?q=rok%20lilit%20batik%20solo%20prada%20cream",
    desc: "Motif semen rante khas Solo dengan taburan serbuk prada emas di atas latar krem bersih, sakral dan mewah.",
    materials: "Katun Primisima Prada Emas Halus"
  },
  {
    id: "mprod-31",
    name: "Kebaya Kurung Melayu Modern Maroon Satin Payet",
    category: "kebaya",
    categoryLabel: "Kebaya Modern",
    color: "Maroon Gelap",
    colorFamily: "maroon",
    price: 340000,
    originalPrice: 470000,
    store: "Royal Kebaya Gallery",
    marketplace: "Shopee Mall & TikTok Shop",
    rating: 4.9,
    soldCount: "360+ Terjual",
    img: "https://images.unsplash.com/photo-1518049362265-d5b2a6467637?auto=format&fit=crop&w=500&q=80",
    shopeeUrl: "https://shopee.co.id/search?keyword=kebaya%20kurung%20melayu%20modern%20maroon",
    tiktokUrl: "https://www.tiktok.com/search?q=kebaya%20kurung%20melayu%20modern%20maroon",
    desc: "Siluet kurung Melayu longgar yang sopan syar'i namun mewah berkat taburan bordir bunga dan payet di ujung lengan.",
    materials: "Satin Silk Duchess Tebal Berkilau"
  },
  {
    id: "mprod-32",
    name: "Rok Plisket Songket Champagne Ivory",
    category: "rok",
    categoryLabel: "Tenun & Songket",
    color: "Champagne Ivory",
    colorFamily: "champagne",
    price: 160000,
    originalPrice: 215000,
    store: "Tenun Songket Nusantara",
    marketplace: "Shopee Mall & TikTok Shop",
    rating: 4.8,
    soldCount: "420+ Terjual",
    img: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=500&q=80",
    shopeeUrl: "https://shopee.co.id/search?keyword=rok%20plisket%20songket%20champagne%20ivory",
    tiktokUrl: "https://www.tiktok.com/search?q=rok%20plisket%20songket%20champagne%20ivory",
    desc: "Motif songket tenun mini dalam rempel plisket rapi warna gading champagne, serbaguna dipadankan dengan aneka warna kebaya.",
    materials: "Tenun Silky Songket Mesin"
  },
  {
    id: "mprod-m1",
    name: "Wardah Colorfit Velvet Matte Lip Mousse - Rosy Bloom",
    category: "makeup",
    categoryLabel: "Makeup & Beauty",
    color: "Soft Pink",
    colorFamily: "softpink",
    price: 74000,
    originalPrice: 89000,
    store: "Wardah Beauty Official Store",
    marketplace: "Shopee Mall & TikTok Shop",
    rating: 4.9,
    soldCount: "1.8k+ Terjual",
    img: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=500&q=80",
    shopeeUrl: "https://shopee.co.id/search?keyword=wardah%20velvet%20lip%20rosy%20bloom",
    tiktokUrl: "https://www.tiktok.com/search?q=wardah%20velvet%20lip%20rosy%20bloom",
    desc: "Lip mousse bertekstur velvet lembut dengan rona powdery pink yang serasi dengan kebaya soft pink dan riasan natural soft glam.",
    materials: "Comfort Matte Texture & Vitamin E Halus"
  },
  {
    id: "mprod-m2",
    name: "Make Over Powerstay Transferproof Matte Lip Cream - B12 Vamp Maroon",
    category: "makeup",
    categoryLabel: "Makeup & Beauty",
    color: "Maroon Merah",
    colorFamily: "maroon",
    price: 129000,
    originalPrice: 145000,
    store: "Make Over Official Store",
    marketplace: "Shopee Mall & TikTok Shop",
    rating: 5.0,
    soldCount: "2.4k+ Terjual",
    img: "https://images.unsplash.com/photo-1599733589046-10c005739ef9?auto=format&fit=crop&w=500&q=80",
    shopeeUrl: "https://shopee.co.id/search?keyword=make%20over%20powerstay%20matte%20maroon",
    tiktokUrl: "https://www.tiktok.com/search?q=make%20over%20powerstay%20matte%20maroon",
    desc: "Formula tahan hingga 14 jam dengan rona deep maroon berani yang sempurna untuk kebaya merah marun atau malam hari.",
    materials: "Flexi Film-former & High Pigment Concentrate"
  },
  {
    id: "mprod-m3",
    name: "Somethinc Hooman Breathable Cushion SPF 35 PA++++ - Nude Sand",
    category: "makeup",
    categoryLabel: "Makeup & Beauty",
    color: "Nude / Champagne",
    colorFamily: "champagne",
    price: 165000,
    originalPrice: 189000,
    store: "Somethinc Official Store",
    marketplace: "Shopee Mall & TikTok Shop",
    rating: 4.9,
    soldCount: "5.2k+ Terjual",
    img: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=500&q=80",
    shopeeUrl: "https://shopee.co.id/search?keyword=somethinc%20hooman%20cushion",
    tiktokUrl: "https://www.tiktok.com/search?q=somethinc%20hooman%20cushion",
    desc: "Cushion berdaya tutup tinggi anti-geser dengan hasil matte alami menyatu di kulit, ideal untuk pemakaian kebaya wisuda seharian.",
    materials: "Antibacterial Sponge, SPF 35, Non-Comedogenic"
  },
  {
    id: "mprod-m4",
    name: "ESQA Goddess Eyeshadow Palette - Bronze & Warm Earth",
    category: "makeup",
    categoryLabel: "Makeup & Beauty",
    color: "Gold / Champagne",
    colorFamily: "gold",
    price: 185000,
    originalPrice: 245000,
    store: "ESQA Cosmetics Official",
    marketplace: "Shopee Mall & TikTok Shop",
    rating: 4.9,
    soldCount: "3.1k+ Terjual",
    img: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=500&q=80",
    shopeeUrl: "https://shopee.co.id/search?keyword=esqa%20goddess%20eyeshadow%20palette",
    tiktokUrl: "https://www.tiktok.com/search?q=esqa%20goddess%20eyeshadow%20palette",
    desc: "9 warna eyeshadow shimmer dan matte bertema bronze gold netral yang mewah dipadukan dengan kebaya warna apa pun.",
    materials: "Ultra-blendable Mineral Formula"
  },
  {
    id: "mprod-m5",
    name: "Luxcrime Warm Blush On Silk Velvet - Peach Sunset",
    category: "makeup",
    categoryLabel: "Makeup & Beauty",
    color: "Rose Gold / Peach",
    colorFamily: "rosegold",
    price: 95000,
    originalPrice: 120000,
    store: "Luxcrime Beauty ID",
    marketplace: "Shopee Mall & TikTok Shop",
    rating: 4.8,
    soldCount: "1.5k+ Terjual",
    img: "https://images.unsplash.com/photo-1596704017254-9b121068fb31?auto=format&fit=crop&w=500&q=80",
    shopeeUrl: "https://shopee.co.id/search?keyword=luxcrime%20blush%20peach",
    tiktokUrl: "https://www.tiktok.com/search?q=luxcrime%20blush%20peach",
    desc: "Perona pipi bertekstur lembut halus memberikan kilau segar merona alami pada kulit wajah wanita Indonesia.",
    materials: "Silky Micro-powder & Jojoba Oil"
  },
  {
    id: "mprod-m6",
    name: "Maybelline Lash Sensational Sky High Waterproof Mascara - Very Black",
    category: "makeup",
    categoryLabel: "Makeup & Beauty",
    color: "Hitam Pekat",
    colorFamily: "hitam",
    price: 139000,
    originalPrice: 169000,
    store: "Maybelline New York Official",
    marketplace: "Shopee Mall & TikTok Shop",
    rating: 4.9,
    soldCount: "8.9k+ Terjual",
    img: "https://images.unsplash.com/photo-1503236823255-94609f598e71?auto=format&fit=crop&w=500&q=80",
    shopeeUrl: "https://shopee.co.id/search?keyword=maybelline%20sky%20high%20mascara",
    tiktokUrl: "https://www.tiktok.com/search?q=maybelline%20sky%20high%20mascara",
    desc: "Maskara tahan air dan keringat hingga 24 jam dengan sikat lentur yang memanjangkan dan melentikkan bulu mata tanpa menggumpal.",
    materials: "Bamboo Extract & Fiber Waterproof"
  },
  {
    id: "mprod-m7",
    name: "Mother of Pearl Microblur Translucent Loose Powder",
    category: "makeup",
    categoryLabel: "Makeup & Beauty",
    color: "Putih / Translucent",
    colorFamily: "cream",
    price: 149000,
    originalPrice: 179000,
    store: "Mother of Pearl by Tasya Farasya",
    marketplace: "Shopee Mall & TikTok Shop",
    rating: 4.9,
    soldCount: "4.7k+ Terjual",
    img: "https://images.unsplash.com/photo-1590156221122-c748e78f2a23?auto=format&fit=crop&w=500&q=80",
    shopeeUrl: "https://shopee.co.id/search?keyword=mother%20of%20pearl%20microblur%20powder",
    tiktokUrl: "https://www.tiktok.com/search?q=mother%20of%20pearl%20microblur%20powder",
    desc: "Bedak tabur partikel mikro super halus yang menyamarkan pori-pori dan mengontrol minyak berlebih tanpa membuat makeup tebal.",
    materials: "Niacinamide, Vitamin E & Oil Control Polymer"
  },
  {
    id: "mprod-m8",
    name: "Dear Me Beauty Serum Lip Tint - Dear Alyssa Terracotta",
    category: "makeup",
    categoryLabel: "Makeup & Beauty",
    color: "Terracotta / Bata",
    colorFamily: "terracotta",
    price: 69000,
    originalPrice: 89000,
    store: "Dear Me Beauty Official",
    marketplace: "Shopee Mall & TikTok Shop",
    rating: 4.8,
    soldCount: "3.8k+ Terjual",
    img: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=500&q=80",
    shopeeUrl: "https://shopee.co.id/search?keyword=dear%20me%20beauty%20lip%20tint%20terracotta",
    tiktokUrl: "https://www.tiktok.com/search?q=dear%20me%20beauty%20lip%20tint%20terracotta",
    desc: "Lip tint bernutrisi serum dengan rona terracotta hangat yang natural dan tahan lama di bibir.",
    materials: "Rosehip Oil & Argan Oil"
  }
];

let MIXMATCH_ONLINE_PRODUCTS = loadOwnerProducts();

// ==========================================
// 3. DATA MAKEUP ARTIST (MUA) - 30 PROFIL LENGKAP INDONESIA
// ==========================================
const DEFAULT_MUA_PROFILES = [
  {
    id: "mua-1",
    name: "Alya Beauty Touch",
    category: "Freelance MUA",
    isBudgetFriendly: true,
    rating: 4.9,
    reviews: 142,
    location: "Jakarta Selatan & Sekitarnya",
    priceRange: "Rp 180.000 - Rp 350.000",
    minPrice: 180000,
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=500&q=80",
    specialityTags: ["#WisudaHits", "#NaturalGlow", "#RamahMahasiswa", "#JakartaSelatan"],
    bio: "MUA freelance spesialis soft glam dan wisuda natural fresh. Siap home service dengan protokol kebersihan lengkap dan produk original terpercaya.",
    phone: "6281234567890",
    portfolios: {
      bold: "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=600&q=80",
      soft: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=600&q=80",
      tradisional: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=600&q=80"
    },
    packages: [
      { name: "Paket Wisuda/Kondangan Standard", price: "Rp 180.000", detail: "Makeup flawless tahan 8 jam + Soft lashes + Lip touch-up pod" },
      { name: "Paket Wisuda + Hijab/Hairdo Do", price: "Rp 250.000", detail: "Makeup full glow + Styling hijab modern/sanggul simpel" },
      { name: "Paket Prewedding / Lamaran", price: "Rp 350.000", detail: "HD Complexion + Retouch standby 2 jam + Free softlens normal" }
    ]
  },
  {
    id: "mua-2",
    name: "Nabila Makeup Art",
    category: "Mahasiswi & Content Creator MUA",
    isBudgetFriendly: true,
    rating: 4.8,
    reviews: 98,
    location: "Depok & Jakarta Timur",
    priceRange: "Rp 150.000 - Rp 275.000",
    minPrice: 150000,
    avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=500&q=80",
    specialityTags: ["#KoreanLook", "#GlassSkin", "#HargaKantongPelajar", "#Depok"],
    bio: "Pecinta tren makeup Korea yang disesuaikan dengan fitur wajah Asia. Hasil riasan ringan, tidak dempul, dan sangat tahan minyak.",
    phone: "6282234567891",
    portfolios: {
      bold: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=600&q=80",
      soft: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=600&q=80",
      tradisional: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80"
    },
    packages: [
      { name: "Pelajar / Mahasiswa Glam", price: "Rp 150.000", detail: "Cukup tunjukkan kartu mahasiswa, makeup fresh dewy + bulu mata natural" },
      { name: "Wisuda Duo (2 Orang)", price: "Rp 280.000", detail: "Hemat bareng bestie! Termasuk gratis sewa aksesoris hijab" }
    ]
  },
  {
    id: "mua-3",
    name: "Clara Viona Studio",
    category: "Certified Semi-Pro MUA",
    isBudgetFriendly: false,
    rating: 5.0,
    reviews: 210,
    location: "Bandung Kota & Cimahi",
    priceRange: "Rp 350.000 - Rp 650.000",
    minPrice: 350000,
    avatar: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=500&q=80",
    specialityTags: ["#BoldLipQueen", "#EditorialKebaya", "#HighEndProducts", "#Bandung"],
    bio: "Lulusan sekolah tata rias profesional. Ahli dalam meracik foundation tahan 16 jam untuk kebaya malam, pesta pernikahan, dan photo-session indoor/outdoor.",
    phone: "6283345678922",
    portfolios: {
      bold: "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=600&q=80",
      soft: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=600&q=80",
      tradisional: "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=600&q=80"
    },
    packages: [
      { name: "Graduation Masterpiece", price: "Rp 350.000", detail: "Full high-end makeup (MAC, Shu Uemura, Huda) + Luxury lashes" },
      { name: "Engagement / Lamaran Royal", price: "Rp 600.000", detail: "Includes hair styling, body shimmer, retouch 1x, free travel fee radius 10km" }
    ]
  },
  {
    id: "mua-4",
    name: "Dinda Salsabila Glam",
    category: "Freelance Hijab Stylist & MUA",
    isBudgetFriendly: true,
    rating: 4.9,
    reviews: 86,
    location: "Yogyakarta (Sleman & Kota)",
    priceRange: "Rp 175.000 - Rp 300.000",
    minPrice: 175000,
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=500&q=80",
    specialityTags: ["#HijabDoModern", "#SundaSigerLook", "#JogjaMUA", "#Yogyakarta"],
    bio: "Pilihan favorit mahasiswi UGM, UNY, dan UII untuk wisuda. Piawai menyelaraskan warna hijab lilit dengan lekuk kebaya modern.",
    phone: "6285234567893",
    portfolios: {
      bold: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80",
      soft: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=600&q=80",
      tradisional: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=600&q=80"
    },
    packages: [
      { name: "Paket Cantik Mahasiswi", price: "Rp 175.000", detail: "Makeup tahan badai + Free softlens brown/grey natural" },
      { name: "Paket Komplit Hijab Do", price: "Rp 240.000", detail: "Makeup wisuda + Kreasi hijab pesta kekinian (termasuk jarum & aksesoris)" }
    ]
  },
  {
    id: "mua-5",
    name: "Rania Maharani Wedding Art",
    category: "Senior Makeup Artist",
    isBudgetFriendly: false,
    rating: 4.9,
    reviews: 310,
    location: "Surabaya & Sidoarjo",
    priceRange: "Rp 450.000 - Rp 900.000",
    minPrice: 450000,
    avatar: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=500&q=80",
    specialityTags: ["#ModernBride", "#FlawlessFilter", "#PaesModern", "#Surabaya"],
    bio: "Berpengalaman lebih dari 7 tahun mendandani pengantin dan wisudawati terkemuka. Hasil riasan sehalus filter kamera tanpa terlihat berat.",
    phone: "6287734567894",
    portfolios: {
      bold: "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=600&q=80",
      soft: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=600&q=80",
      tradisional: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=600&q=80"
    },
    packages: [
      { name: "Premium Graduation", price: "Rp 450.000", detail: "Airbrush complexion + Luxury lashes + Hair/hijab styling" },
      { name: "Lamaran & Bridesmaid VIP", price: "Rp 750.000", detail: "Private makeup session dengan asisten + standby retouch" }
    ]
  },
  {
    id: "mua-6",
    name: "Siti Rahma Beauty",
    category: "Mahasiswi IPB & Freelance MUA",
    isBudgetFriendly: true,
    rating: 4.8,
    reviews: 74,
    location: "Bogor (Dramaga & Kota)",
    priceRange: "Rp 160.000 - Rp 290.000",
    minPrice: 160000,
    avatar: "https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?auto=format&fit=crop&w=500&q=80",
    specialityTags: ["#WisudaIPB", "#NaturalFresh", "#RamahKantong", "#Bogor"],
    bio: "Spesialis riasan wajah segar dan tahan seharian untuk wisudawati dan acara keluarga. Produk ringan ramah kulit sensitif.",
    phone: "6281311223344",
    portfolios: {
      bold: "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=600&q=80",
      soft: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=600&q=80",
      tradisional: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=600&q=80"
    },
    packages: [
      { name: "Paket Wisuda Sahabat", price: "Rp 160.000", detail: "Makeup glowing natural + bulu mata ringan + touch up kit" },
      { name: "Paket Wisuda + Hijab Do", price: "Rp 230.000", detail: "Full makeup + kustom kreasi hijab pesta modern" }
    ]
  },
  {
    id: "mua-7",
    name: "Putri Ayu Glamour",
    category: "Freelance MUA",
    isBudgetFriendly: true,
    rating: 4.9,
    reviews: 112,
    location: "Tangerang Selatan (BSD & Bintaro)",
    priceRange: "Rp 200.000 - Rp 380.000",
    minPrice: 200000,
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=500&q=80",
    specialityTags: ["#SoftGlamBSD", "#PinkishLook", "#HomeService", "#Tangsel"],
    bio: "Penyedia jasa tata rias home service di area BSD, Serpong, dan Bintaro. Ahli dalam merias look pinkish romantic yang serasi dengan kebaya pastel.",
    phone: "6281322334455",
    portfolios: {
      bold: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=600&q=80",
      soft: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=600&q=80",
      tradisional: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80"
    },
    packages: [
      { name: "Soft Glam Graduation", price: "Rp 200.000", detail: "Dewy look, bulu mata 3D natural, lip tint ombre" },
      { name: "Engagement / Lamaran Look", price: "Rp 350.000", detail: "HD complexion, hairdo/hijab do modern, standby retouch" }
    ]
  },
  {
    id: "mua-8",
    name: "Tiara Adinda Look",
    category: "Semi-Pro Makeup Artist",
    isBudgetFriendly: true,
    rating: 4.9,
    reviews: 160,
    location: "Jakarta Pusat (Menteng & Salemba)",
    priceRange: "Rp 250.000 - Rp 450.000",
    minPrice: 250000,
    avatar: "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=500&q=80",
    specialityTags: ["#EditorialLook", "#WisudaUI", "#FlawlessSkin", "#JakartaPusat"],
    bio: "Spesialis riasan editorial dan wisuda perguruan tinggi ternama. Tampilan mata berdimensi tajam dengan complexion sehalus sutra.",
    phone: "6281333445566",
    portfolios: {
      bold: "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=600&q=80",
      soft: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=600&q=80",
      tradisional: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=600&q=80"
    },
    packages: [
      { name: "Paket Wisuda Flawless HD", price: "Rp 250.000", detail: "Foundation tahan keringat + bulu mata artisan + lip velvet" },
      { name: "Paket Photoshoot & Event", price: "Rp 400.000", detail: "Studio lighting complexion + hairdo modern" }
    ]
  },
  {
    id: "mua-9",
    name: "Mega Maharani Art",
    category: "Mahasiswi UNS & Freelance",
    isBudgetFriendly: true,
    rating: 4.8,
    reviews: 65,
    location: "Solo / Surakarta (Kentingan & Manahan)",
    priceRange: "Rp 140.000 - Rp 260.000",
    minPrice: 140000,
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=500&q=80",
    specialityTags: ["#WisudaUNS", "#SoloMUA", "#HematMahasiswa", "#Surakarta"],
    bio: "Tarif super ramah di kantong mahasiswa! Piawai merias wisudawati UNS, UMS, dan ISI dengan look natural dewy tanpa 'dempul'.",
    phone: "6281344556677",
    portfolios: {
      bold: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=600&q=80",
      soft: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=600&q=80",
      tradisional: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80"
    },
    packages: [
      { name: "Paket Mahasiswi Solo", price: "Rp 140.000", detail: "Makeup wisuda fresh + bulu mata natural lentik" },
      { name: "Paket Wisuda + Hijab Kreasi", price: "Rp 195.000", detail: "Makeup tahan 10 jam + styling hijab wisuda" }
    ]
  },
  {
    id: "mua-10",
    name: "Anisa Zahra Studio",
    category: "Freelance MUA",
    isBudgetFriendly: true,
    rating: 4.9,
    reviews: 89,
    location: "Semarang (Tembalang & Peleburan)",
    priceRange: "Rp 150.000 - Rp 280.000",
    minPrice: 150000,
    avatar: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=500&q=80",
    specialityTags: ["#WisudaUndip", "#SemarangMUA", "#SoftGlam", "#Semarang"],
    bio: "Favorit mahasiswi Undip, Unnes, dan Dian Nuswantoro. Tampilan riasan peach glow yang cerah di bawah terik cuaca Semarang.",
    phone: "6281355667788",
    portfolios: {
      bold: "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=600&q=80",
      soft: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=600&q=80",
      tradisional: "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=600&q=80"
    },
    packages: [
      { name: "Paket Wisuda Segar", price: "Rp 150.000", detail: "Makeup tahan minyak + softlens normal + lip tint" },
      { name: "Paket Wisuda Duo Hemat", price: "Rp 270.000", detail: "Harga 2 orang lebih hemat! Gratis sewa aksesoris" }
    ]
  },
  {
    id: "mua-11",
    name: "Kadek Dewantari Beauty",
    category: "Professional Bali MUA",
    isBudgetFriendly: true,
    rating: 5.0,
    reviews: 135,
    location: "Denpasar & Badung (Bali)",
    priceRange: "Rp 220.000 - Rp 420.000",
    minPrice: 220000,
    avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=500&q=80",
    specialityTags: ["#BaliModern", "#KebayaBali", "#WisudaUdayana", "#Bali"],
    bio: "Spesialis riasan adat Bali modern, wisuda Udayana, dan kondangan. Piawai memadukan riasan mata tajam dengan semanggi emas.",
    phone: "6281366778899",
    portfolios: {
      bold: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=600&q=80",
      soft: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=600&q=80",
      tradisional: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80"
    },
    packages: [
      { name: "Paket Wisuda & Pesta Bali", price: "Rp 220.000", detail: "Makeup full glow tahan iklim pantai + hairdo cepol modern" },
      { name: "Paket Rias Adat Sanggul", price: "Rp 380.000", detail: "Lengkap pasang bunga kamboja/emas + tata rambut adat" }
    ]
  },
  {
    id: "mua-12",
    name: "Fitri Anggraini Makeup",
    category: "Mahasiswi UB & MUA",
    isBudgetFriendly: true,
    rating: 4.8,
    reviews: 79,
    location: "Malang Kota & Batu",
    priceRange: "Rp 135.000 - Rp 250.000",
    minPrice: 135000,
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=500&q=80",
    specialityTags: ["#WisudaUB", "#WisudaUM", "#PelajarHemat", "#Malang"],
    bio: "Pilihan paling hemat di kota apel Malang! Tampilan riasan rosy peach yang lembut, sangat serasi untuk kebaya modern wisuda.",
    phone: "6281377889900",
    portfolios: {
      bold: "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=600&q=80",
      soft: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=600&q=80",
      tradisional: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=600&q=80"
    },
    packages: [
      { name: "Paket Mahasiswi Malang", price: "Rp 135.000", detail: "Makeup wisuda flawless natural + bulu mata halus" },
      { name: "Paket Wisuda + Hijab Styling", price: "Rp 190.000", detail: "Makeup tahan seharian + kreasi hijab wisuda modern" }
    ]
  },
  {
    id: "mua-13",
    name: "Zahra Syar'i Hijab & Makeup",
    category: "Hijab Stylist & MUA",
    isBudgetFriendly: true,
    rating: 4.9,
    reviews: 94,
    location: "Jakarta Timur (Rawamangun & Duren Sawit)",
    priceRange: "Rp 170.000 - Rp 320.000",
    minPrice: 170000,
    avatar: "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=500&q=80",
    specialityTags: ["#Syar'iLook", "#TanpaCukurAlis", "#JakartaTimur", "#NaturalGlow"],
    bio: "Spesialis tata rias syar'i tanpa cukur alis dengan teknik blocking alis modern. Menjaga aurat tetap rapi dan bersahaja namun tetap memikat.",
    phone: "6281388990011",
    portfolios: {
      bold: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=600&q=80",
      soft: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=600&q=80",
      tradisional: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=600&q=80"
    },
    packages: [
      { name: "Paket Syar'i Fresh Natural", price: "Rp 170.000", detail: "Alis tanpa dicukur + foundation dewy + soft lashes syar'i" },
      { name: "Paket Syar'i + Styling Khimar", price: "Rp 240.000", detail: "Makeup full glow + styling pashmina/khimar pesta" }
    ]
  },
  {
    id: "mua-14",
    name: "Gita Arisanti Studio",
    category: "Freelance MUA",
    isBudgetFriendly: true,
    rating: 4.9,
    reviews: 104,
    location: "Bekasi (Barat & Summarecon)",
    priceRange: "Rp 190.000 - Rp 360.000",
    minPrice: 190000,
    avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=500&q=80",
    specialityTags: ["#BekasiMUA", "#GlassSkin", "#WisudaHits", "#Bekasi"],
    bio: "Jasa rias panggilan terpercaya di area Bekasi dan sekitarnya. Spesialis tampilan glass skin yang awet dan anti luntur di cuaca panas.",
    phone: "6281399001122",
    portfolios: {
      bold: "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=600&q=80",
      soft: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=600&q=80",
      tradisional: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80"
    },
    packages: [
      { name: "Paket Wisuda Bekasi Fresh", price: "Rp 190.000", detail: "Kompleksi tahan 12 jam, bulu mata 3D, ombre lip" },
      { name: "Paket Lamaran / Tunangan", price: "Rp 320.000", detail: "Riasan wajah HD + hairdo/hijab do + free sewa headpiece" }
    ]
  },
  {
    id: "mua-15",
    name: "Fadillah Wedding & Glam",
    category: "Senior Makeup Artist",
    isBudgetFriendly: false,
    rating: 5.0,
    reviews: 185,
    location: "Makassar Kota & Gowa",
    priceRange: "Rp 250.000 - Rp 500.000",
    minPrice: 250000,
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=500&q=80",
    specialityTags: ["#MakassarMUA", "#BajuBodoModern", "#WisudaUnhas", "#Makassar"],
    bio: "Ahli tata rias busana adat Bugis-Makassar modern dan kebaya wisuda. Hasil riasan tegas berkarakter dengan warna bibir bold elegan.",
    phone: "6281400112233",
    portfolios: {
      bold: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=600&q=80",
      soft: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=600&q=80",
      tradisional: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=600&q=80"
    },
    packages: [
      { name: "Paket Wisuda Makassar", price: "Rp 250.000", detail: "Makeup HD tahan keringat + bulu mata luxury + hijab styling" },
      { name: "Paket Baju Bodo / Adat", price: "Rp 450.000", detail: "Rias adat Bugis modern + pemasangan bando/perhiasan" }
    ]
  },
  {
    id: "mua-16",
    name: "Grace Natalia Beauty",
    category: "Certified Freelance MUA",
    isBudgetFriendly: true,
    rating: 4.9,
    reviews: 118,
    location: "Medan Kota & Deli Serdang",
    priceRange: "Rp 200.000 - Rp 400.000",
    minPrice: 200000,
    avatar: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=500&q=80",
    specialityTags: ["#MedanMUA", "#SoftGlam", "#WisudaUSU", "#Medan"],
    bio: "Pilihan wisudawati USU dan Unimed. Terampil memadukan warna lipstik rosewood dengan kebaya songket khas Sumatera Utara.",
    phone: "6281411223344",
    portfolios: {
      bold: "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=600&q=80",
      soft: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=600&q=80",
      tradisional: "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=600&q=80"
    },
    packages: [
      { name: "Paket Wisuda Medan Glam", price: "Rp 200.000", detail: "Makeup flawless HD + bulu mata lentik 3D + lip gloss" },
      { name: "Paket Pesta & Kondangan", price: "Rp 320.000", detail: "Makeup tahan 12 jam + hairdo sasak modern / sanggul simpel" }
    ]
  },
  {
    id: "mua-17",
    name: "Maya Kartika Paes",
    category: "Traditional & Modern Specialist",
    isBudgetFriendly: false,
    rating: 5.0,
    reviews: 240,
    location: "Yogyakarta (Bantul & Kota)",
    priceRange: "Rp 280.000 - Rp 550.000",
    minPrice: 280000,
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=500&q=80",
    specialityTags: ["#PaesJawa", "#SundaSiger", "#AdatModern", "#Yogyakarta"],
    bio: "Pakar tata rias adat tradisional Jawa dan Sunda modern. Menghadirkan kesakralan sanggul dan cunduk mentul dengan polesan wajah kekinian.",
    phone: "6281422334455",
    portfolios: {
      bold: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=600&q=80",
      soft: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=600&q=80",
      tradisional: "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=600&q=80"
    },
    packages: [
      { name: "Paket Wisuda Klasik Keraton", price: "Rp 280.000", detail: "Makeup anggun tahan seharian + sanggul modern Jawa" },
      { name: "Paket Lamaran Tradisional", price: "Rp 480.000", detail: "Lengkap pasang ronce melati segar + paes/siger modern" }
    ]
  },
  {
    id: "mua-18",
    name: "Bella Safitri Makeup",
    category: "Korean Dewy Specialist",
    isBudgetFriendly: true,
    rating: 4.8,
    reviews: 92,
    location: "Bandung Utara (Dago & Setiabudi)",
    priceRange: "Rp 165.000 - Rp 310.000",
    minPrice: 165000,
    avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=500&q=80",
    specialityTags: ["#DewyGlassSkin", "#WisudaUPI", "#WisudaITB", "#Bandung"],
    bio: "Favorit mahasiswi ITB, UPI, dan Unpad. Riasan dewy natural khas Korea yang membuat wajah tampak 5 tahun lebih muda dan glowing.",
    phone: "6281433445566",
    portfolios: {
      bold: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=600&q=80",
      soft: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=600&q=80",
      tradisional: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=600&q=80"
    },
    packages: [
      { name: "Paket Korean Glass Skin", price: "Rp 165.000", detail: "Kulit glowing sehat + bulu mata mata kucing halus + lip gloss" },
      { name: "Paket Wisuda + Hair Styling", price: "Rp 250.000", detail: "Makeup full dewy + styling curly/wavy lembut" }
    ]
  },
  {
    id: "mua-19",
    name: "Dwi Lestari Art",
    category: "Mahasiswi UNAIR & MUA",
    isBudgetFriendly: true,
    rating: 4.9,
    reviews: 84,
    location: "Surabaya Timur (Gubeng & Rungkut)",
    priceRange: "Rp 150.000 - Rp 270.000",
    minPrice: 150000,
    avatar: "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=500&q=80",
    specialityTags: ["#WisudaUNAIR", "#WisudaITS", "#SurabayaMUA", "#Surabaya"],
    bio: "Penyedia jasa makeup wisuda ramah kantong mahasiswa Surabaya. Tampilan riasan matte-velvet yang tahan badai dan terik matahari.",
    phone: "6281444556677",
    portfolios: {
      bold: "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=600&q=80",
      soft: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=600&q=80",
      tradisional: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=600&q=80"
    },
    packages: [
      { name: "Paket Mahasiswi Surabaya", price: "Rp 150.000", detail: "Matte flawless makeup + bulu mata + free lip retouch pod" },
      { name: "Paket Wisuda Duo", price: "Rp 270.000", detail: "Pesan berdua bareng teman jauh lebih hemat!" }
    ]
  },
  {
    id: "mua-20",
    name: "Shavira Aurelia Glam",
    category: "Professional Freelance",
    isBudgetFriendly: true,
    rating: 5.0,
    reviews: 146,
    location: "Jakarta Barat (Puri Indah & Kebon Jeruk)",
    priceRange: "Rp 220.000 - Rp 420.000",
    minPrice: 220000,
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=500&q=80",
    specialityTags: ["#JakartaBarat", "#SmokeyGlam", "#SoftPinkExpert", "#WisudaBinus"],
    bio: "Ahli riasan Soft Pink dan Smokey Glam untuk wisudawati Binus, Trisakti, dan Untar. Menggunakan produk premium higienis.",
    phone: "6281455667788",
    portfolios: {
      bold: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=600&q=80",
      soft: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=600&q=80",
      tradisional: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80"
    },
    packages: [
      { name: "Paket Wisuda Glamour", price: "Rp 220.000", detail: "HD complexion + soft contour + lip matte tahan 12 jam" },
      { name: "Paket Wisuda + Hair Styling", price: "Rp 320.000", detail: "Makeup artistik + styling sanggul modern/half-updo" }
    ]
  },
  {
    id: "mua-21",
    name: "Larasati Traditional Art",
    category: "Sanggul & Kebaya Expert",
    isBudgetFriendly: true,
    rating: 4.9,
    reviews: 98,
    location: "Solo (Laweyan & Pasarkliwon)",
    priceRange: "Rp 180.000 - Rp 350.000",
    minPrice: 180000,
    avatar: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=500&q=80",
    specialityTags: ["#SanggulKlasik", "#KebayaSolo", "#BatikSogan", "#Surakarta"],
    bio: "Memadukan pakem sanggul putri keraton Surakarta dengan riasan modern. Sangat pas dipadukan dengan kebaya kutubaru dan kain batik sogan.",
    phone: "6281466778899",
    portfolios: {
      bold: "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=600&q=80",
      soft: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=600&q=80",
      tradisional: "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=600&q=80"
    },
    packages: [
      { name: "Paket Rias Sanggul Solo", price: "Rp 180.000", detail: "Makeup natural ayu + sanggul trap Solo modern" },
      { name: "Paket Lengkap Aksesoris", price: "Rp 270.000", detail: "Termasuk cunduk mentul, bros dada kutubaru, dan sewa jarik" }
    ]
  },
  {
    id: "mua-22",
    name: "Nurfadila Hijab MUA",
    category: "Mahasiswi UI & MUA",
    isBudgetFriendly: true,
    rating: 4.8,
    reviews: 82,
    location: "Depok (Kukusan & Margonda)",
    priceRange: "Rp 140.000 - Rp 250.000",
    minPrice: 140000,
    avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=500&q=80",
    specialityTags: ["#WisudaUI", "#WisudaGunadarma", "#MahasiswiHemat", "#Depok"],
    bio: "Pilihan utama anak kostan Depok untuk wisuda UI dan Gunadarma. Harga super bersahabat dengan hasil riasan flawless tahan keringat.",
    phone: "6281477889900",
    portfolios: {
      bold: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=600&q=80",
      soft: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=600&q=80",
      tradisional: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80"
    },
    packages: [
      { name: "Paket Mahasiswi Depok", price: "Rp 140.000", detail: "Makeup fresh graduation + bulu mata + free retouch sponge" },
      { name: "Paket Komplit Hijab Do", price: "Rp 190.000", detail: "Makeup full glow + styling pashmina lilit pesta" }
    ]
  },
  {
    id: "mua-23",
    name: "Vanya Aurel Studio",
    category: "Freelance MUA",
    isBudgetFriendly: true,
    rating: 4.9,
    reviews: 105,
    location: "Tangerang (Karawaci & Cikokol)",
    priceRange: "Rp 180.000 - Rp 340.000",
    minPrice: 180000,
    avatar: "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=500&q=80",
    specialityTags: ["#WisudaUPH", "#GlassSkin", "#TangerangMUA", "#Tangerang"],
    bio: "Spesialis tampilan Glass Skin dan Pinkish Glow yang memantulkan cahaya indah di foto studio indoor maupun outdoor.",
    phone: "6281488990011",
    portfolios: {
      bold: "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=600&q=80",
      soft: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=600&q=80",
      tradisional: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=600&q=80"
    },
    packages: [
      { name: "Paket Wisuda Fresh Glow", price: "Rp 180.000", detail: "Airy foundation + bulu mata lentik Korea + lip tint glossy" },
      { name: "Paket Wisuda + Hair/Hijab", price: "Rp 260.000", detail: "Riasan lengkap + styling rambut bergelombang modern" }
    ]
  },
  {
    id: "mua-24",
    name: "Devi Anggraeni Glam",
    category: "Freelance MUA Pelajar",
    isBudgetFriendly: true,
    rating: 4.8,
    reviews: 70,
    location: "Semarang Barat & Ngaliyan",
    priceRange: "Rp 145.000 - Rp 260.000",
    minPrice: 145000,
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=500&q=80",
    specialityTags: ["#SemarangHemat", "#WisudaUINWalasongo", "#FreshLook", "#Semarang"],
    bio: "Jasa makeup terjangkau untuk wisudawati dan pelajar di Semarang Barat. Hasil riasan halus dan anti-crack.",
    phone: "6281499001122",
    portfolios: {
      bold: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=600&q=80",
      soft: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=600&q=80",
      tradisional: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=600&q=80"
    },
    packages: [
      { name: "Paket Wisuda Santai", price: "Rp 145.000", detail: "Makeup natural + bulu mata ringan + soft blush" },
      { name: "Paket Wisuda Duo Sahabat", price: "Rp 260.000", detail: "Lebih hemat untuk booking 2 orang sekaligus" }
    ]
  },
  {
    id: "mua-25",
    name: "Nirmala Beauty Bar",
    category: "Senior Event MUA",
    isBudgetFriendly: false,
    rating: 5.0,
    reviews: 178,
    location: "Denpasar Selatan & Kuta (Bali)",
    priceRange: "Rp 300.000 - Rp 600.000",
    minPrice: 300000,
    avatar: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=500&q=80",
    specialityTags: ["#SunsetGlam", "#BridesmaidBali", "#HighEndBali", "#Bali"],
    bio: "Melayani riasan bridesmaid, wisuda internasional, dan resepsi pesta di Bali. Kompleksi riasan tahan air laut dan cuaca tropis.",
    phone: "6281500112233",
    portfolios: {
      bold: "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=600&q=80",
      soft: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=600&q=80",
      tradisional: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=600&q=80"
    },
    packages: [
      { name: "Bridesmaid & Graduation VIP", price: "Rp 300.000", detail: "Airbrush complexion + luxury lashes + body glow" },
      { name: "Prewedding Beach Session", price: "Rp 550.000", detail: "Waterproof makeup + 2x retouch di lokasi pantai" }
    ]
  },
  {
    id: "mua-26",
    name: "Rizka Amelia Makeup",
    category: "Freelance MUA",
    isBudgetFriendly: true,
    rating: 4.9,
    reviews: 95,
    location: "Bogor (Pajajaran & Baranangsiang)",
    priceRange: "Rp 175.000 - Rp 320.000",
    minPrice: 175000,
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=500&q=80",
    specialityTags: ["#BogorMUA", "#PeachyLook", "#HijabDoPesta", "#Bogor"],
    bio: "Ahli dalam memadukan rona peach dan warm terracotta yang manis untuk kebaya brokat modern. Home service area Bogor Kota.",
    phone: "6281511223344",
    portfolios: {
      bold: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=600&q=80",
      soft: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=600&q=80",
      tradisional: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=600&q=80"
    },
    packages: [
      { name: "Paket Peachy Graduation", price: "Rp 175.000", detail: "Makeup peach glow + bulu mata premium + lip balm tint" },
      { name: "Paket Wisuda + Hijab Satin", price: "Rp 245.000", detail: "Makeup HD + styling hijab satin/silk pesta modern" }
    ]
  },
  {
    id: "mua-27",
    name: "Indah Permata Studio",
    category: "Mahasiswi Unjani & MUA",
    isBudgetFriendly: true,
    rating: 4.8,
    reviews: 62,
    location: "Cimahi & Padalarang",
    priceRange: "Rp 150.000 - Rp 280.000",
    minPrice: 150000,
    avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=500&q=80",
    specialityTags: ["#CimahiMUA", "#SoftContour", "#RamahMahasiswa", "#Cimahi"],
    bio: "Riasan wajah lembut dengan shadding hidung dan tulang pipi presisi alami. Sangat cocok untuk acara wisuda dan pemotretan ijazah.",
    phone: "6281522334455",
    portfolios: {
      bold: "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=600&q=80",
      soft: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=600&q=80",
      tradisional: "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=600&q=80"
    },
    packages: [
      { name: "Paket Mahasiswi Cimahi", price: "Rp 150.000", detail: "Makeup flawless natural + bulu mata wispy" },
      { name: "Paket Wisuda Lengkap Hijab", price: "Rp 210.000", detail: "Makeup awet 10 jam + styling hijab modern" }
    ]
  },
  {
    id: "mua-28",
    name: "Amanda Pratiwi Look",
    category: "Semi-Pro MUA",
    isBudgetFriendly: false,
    rating: 5.0,
    reviews: 194,
    location: "Jakarta Selatan (Tebet & Kuningan)",
    priceRange: "Rp 260.000 - Rp 480.000",
    minPrice: 260000,
    avatar: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=500&q=80",
    specialityTags: ["#JakartaSelatan", "#GlamourLook", "#HighEndProducts", "#WisudaUI"],
    bio: "Makeup artist berpengalaman dengan portofolio model kebaya editorial. Menggunakan foundation Estee Lauder dan NARS untuk daya tahan sempurna.",
    phone: "6281533445566",
    portfolios: {
      bold: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=600&q=80",
      soft: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=600&q=80",
      tradisional: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80"
    },
    packages: [
      { name: "Executive Graduation Look", price: "Rp 260.000", detail: "High-end products + eyelash 3D + free softlens" },
      { name: "Engagement & Prewedding", price: "Rp 450.000", detail: "Complexion HD + hairdo/hijab styling + retouch standby" }
    ]
  },
  {
    id: "mua-29",
    name: "Salsabila Hair & Face",
    category: "Mahasiswi Brawijaya & MUA",
    isBudgetFriendly: true,
    rating: 4.9,
    reviews: 88,
    location: "Malang (Suhat & Dinoyo)",
    priceRange: "Rp 130.000 - Rp 240.000",
    minPrice: 130000,
    avatar: "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=500&q=80",
    specialityTags: ["#WisudaBrawijaya", "#MalangMUA", "#SuperHemat", "#Malang"],
    bio: "Pilihan nomor 1 mahasiswi Universitas Brawijaya & UIN Malang. Tampilan riasan dewy segar yang tahan berjam-jam di ruang wisuda.",
    phone: "6281544556677",
    portfolios: {
      bold: "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=600&q=80",
      soft: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=600&q=80",
      tradisional: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=600&q=80"
    },
    packages: [
      { name: "Paket Mahasiswi Suhat", price: "Rp 130.000", detail: "Makeup wisuda fresh + bulu mata + lip tint glossy" },
      { name: "Paket Wisuda + Hijab/Hairdo", price: "Rp 185.000", detail: "Makeup awet seharian + styling hijab pashmina wisuda" }
    ]
  },
  {
    id: "mua-30",
    name: "Aura Maharani Beauty",
    category: "Freelance Hijab Stylist & MUA",
    isBudgetFriendly: true,
    rating: 4.9,
    reviews: 110,
    location: "Bekasi Selatan (Galaxy & Pekayon)",
    priceRange: "Rp 185.000 - Rp 350.000",
    minPrice: 185000,
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=500&q=80",
    specialityTags: ["#BekasiSelatan", "#SoftPinkLook", "#HijabDoKekinian", "#Bekasi"],
    bio: "Spesialis kreasi hijab pesta kekinian dipadu dengan riasan Soft Pink romantis. Sangat cocok disandingkan dengan kebaya brokat Kamaya.",
    phone: "6281555667788",
    portfolios: {
      bold: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=600&q=80",
      soft: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=600&q=80",
      tradisional: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=600&q=80"
    },
    packages: [
      { name: "Paket Wisuda Soft Pink Look", price: "Rp 185.000", detail: "Makeup romantic glow + soft lashes + lipstick pinkish" },
      { name: "Paket Wisuda + Hijab Pesta", price: "Rp 250.000", detail: "Makeup full glow + styling hijab modern bertabur mutiara" }
    ]
  }  ,
  {
    id: "mua-31",
    name: "Zaskia Glamour Studio",
    category: "Modern Glam & Bold Specialist",
    isBudgetFriendly: false,
    rating: 4.95,
    reviews: 142,
    location: "Jakarta Pusat (Menteng & Thamrin)",
    priceRange: "Rp 350.000 - Rp 750.000",
    minPrice: 350000,
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=500&q=80",
    specialityTags: ["#MentengGlam", "#BoldSmokey", "#HighEndMakeup", "#JakartaPusat"],
    bio: "Studio rias spesialis Modern Glamour dan Bold Smokey eye look dengan complexion HD tahan hingga 16 jam. Sangat mewah bersanding dengan kebaya wisuda & gala dinner Kamaya.",
    phone: "6281122334455",
    portfolios: {
      bold: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=600&q=80",
      soft: "https://images.unsplash.com/photo-1516914943479-89db7d9ae7f2?auto=format&fit=crop&w=600&q=80",
      tradisional: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=600&q=80"
    },
    packages: [
      { name: "Paket Glamour Red Carpet", price: "Rp 350.000", detail: "Complexion HD full coverage, cut crease eyeshadow, kontur tegas & soft lipstick" },
      { name: "Paket Gala Dinner + Hairdo", price: "Rp 550.000", detail: "Makeup bold glam tahan 16 jam, bulu mata 3D luxury & tatanan rambut modern glam" },
      { name: "Paket VIP Wisuda & Kebaya", price: "Rp 750.000", detail: "Makeup HD eksklusif, touch-up kit, hairdo/hijab do couture & pasang kain kebaya" }
    ]
  },
  {
    id: "mua-32",
    name: "Nirmala Tradisi & Paes",
    category: "Traditional Paes & Kebaya Adat",
    isBudgetFriendly: false,
    rating: 4.98,
    reviews: 168,
    location: "Yogyakarta & Solo (Kraton & Sleman)",
    priceRange: "Rp 400.000 - Rp 950.000",
    minPrice: 400000,
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=500&q=80",
    specialityTags: ["#PaesAgeng", "#JogjaSoloTradisi", "#KutubaruKlasik", "#Yogyakarta"],
    bio: "Pelestari rias pengantin dan wisuda adat Jawa gaya Yogya dan Solo. Keahlian melukis paes pakem dan paes modifikasi selaras dengan kebaya kutubaru klasik Kamaya.",
    phone: "6281234998877",
    portfolios: {
      bold: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=600&q=80",
      soft: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=600&q=80",
      tradisional: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=600&q=80"
    },
    packages: [
      { name: "Paket Wisuda Tradisional Modifikasi", price: "Rp 400.000", detail: "Riasan ayu jawa modifikasi halus + sanggul modern anggun + pasang jarik kebaya" },
      { name: "Paket Paes Ageng & Cengkorongan", price: "Rp 650.000", detail: "Lukis paes pakem Yogya/Solo, cunduk mentul, ronce melati asli & sanggul klasik" },
      { name: "Paket Adat Lengkap Mantu / Tunangan", price: "Rp 950.000", detail: "Tata rias paes komplit, busana pendamping, melati wangi segar & touch up kit" }
    ]
  },
  {
    id: "mua-33",
    name: "Ranti Fresh Look",
    category: "Natural Glowing & Korean Look",
    isBudgetFriendly: true,
    rating: 4.88,
    reviews: 94,
    location: "Malang & Batu (Ijen & Dinoyo)",
    priceRange: "Rp 175.000 - Rp 320.000",
    minPrice: 175000,
    avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=500&q=80",
    specialityTags: ["#KoreanGlowMalang", "#NaturalLook", "#WisudaUBUM", "#Malang"],
    bio: "Makeup artist favorit mahasiswi Malang untuk wisuda UB, UM, dan UMM. Fokus pada dewy skin, glass complexion, dan warna peach-coral yang membuat wajah tampak 5 tahun lebih muda.",
    phone: "6281398765432",
    portfolios: {
      bold: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=600&q=80",
      soft: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=600&q=80",
      tradisional: "https://images.unsplash.com/photo-1509967419530-da38b4704bc6?auto=format&fit=crop&w=600&q=80"
    },
    packages: [
      { name: "Paket Glass Skin Korean Glow", price: "Rp 175.000", detail: "Complexion dewy ringan anti cakey + ombre lip peach + bulu mata helai demi helai" },
      { name: "Paket Wisuda Fresh + Hijab Simpel", price: "Rp 230.000", detail: "Dewy makeup fresh tahan seharian + styling hijab paris/pashmina clean look" },
      { name: "Paket Wisuda Duo Sahabat (Hemat)", price: "Rp 320.000", detail: "Riasan untuk 2 orang sekaligus, bonus softlens & spons kecantikan eksklusif" }
    ]
  },
  {
    id: "mua-34",
    name: "Dewi Siger Parahyangan",
    category: "Sunda Siger & Modern Hijab",
    isBudgetFriendly: false,
    rating: 4.97,
    reviews: 153,
    location: "Bandung & Sumedang (Dago & Setiabudi)",
    priceRange: "Rp 380.000 - Rp 850.000",
    minPrice: 380000,
    avatar: "https://images.unsplash.com/photo-1509967419530-da38b4704bc6?auto=format&fit=crop&w=500&q=80",
    specialityTags: ["#SundaSigerBandung", "#DagoBeauty", "#KebayaParahyangan", "#Bandung"],
    bio: "Ratu tata rias Sunda Siger Bandung. Mengharmonisasikan kemegahan mahkota siger perak/emas dengan riasan mata berbinar dan polesan bibir dusty pink yang selaras kebaya brokat Kamaya.",
    phone: "6282114567890",
    portfolios: {
      bold: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=600&q=80",
      soft: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=600&q=80",
      tradisional: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=600&q=80"
    },
    packages: [
      { name: "Paket Sunda Modern Cantik", price: "Rp 380.000", detail: "Makeup wajah manglingi khas Parahyangan + styling hijab pashmina silk mutiara" },
      { name: "Paket Siger Parahyangan Anggun", price: "Rp 580.000", detail: "Pemasangan mahkota Sunda Siger, kembang goyang 7 tangkai, ronce melati & riasan HD" },
      { name: "Paket Akad & Resepsi Sunda Signature", price: "Rp 850.000", detail: "Full siger sunda premium, 2x ganti lipstik/touch-up, pasang sinjang & kebaya pengantin" }
    ]
  },
  {
    id: "mua-35",
    name: "Bella Beauty Bar",
    category: "Soft Pink Glow & Flawless Matte",
    isBudgetFriendly: true,
    rating: 4.91,
    reviews: 122,
    location: "Surabaya (Pakuwon & Gubeng)",
    priceRange: "Rp 195.000 - Rp 390.000",
    minPrice: 195000,
    avatar: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=500&q=80",
    specialityTags: ["#SurabayaBarat", "#SoftPinkLook", "#FlawlessMatte", "#Surabaya"],
    bio: "Beauty bar dengan teknik complexion tahan panas Surabaya, anti luntur dan anti minyak. Menonjolkan rona pipi soft pink dan bibir glossy nude yang sangat serasi dengan warna kebaya Kamaya.",
    phone: "6281765432109",
    portfolios: {
      bold: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=600&q=80",
      soft: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=600&q=80",
      tradisional: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=600&q=80"
    },
    packages: [
      { name: "Paket Flawless Matte Wisuda", price: "Rp 195.000", detail: "Pori-pori blur sempurna, makeup matte lembut anti kilap + soft eyelashes natural" },
      { name: "Paket Soft Pink Glamour", price: "Rp 275.000", detail: "Makeup nuansa dusty pink & rose gold, eyeshadow shimmer + tatanan rambut modern wave" },
      { name: "Paket Engagement & Prewedding Glow", price: "Rp 390.000", detail: "Complexion HD waterproof, contouring tirus, hair extension styling & setting spray 24h" }
    ]
  },
  {
    id: "mua-36",
    name: "Tiara Ayu Wedding",
    category: "Bridal Specialist & Prewedding",
    isBudgetFriendly: false,
    rating: 4.96,
    reviews: 175,
    location: "Tangerang Selatan (Bintaro & BSD)",
    priceRange: "Rp 450.000 - Rp 1.200.000",
    minPrice: 450000,
    avatar: "https://images.unsplash.com/photo-1502685104226-ee32379fefbe?auto=format&fit=crop&w=500&q=80",
    specialityTags: ["#BintaroBridal", "#BSDCityMUA", "#LuxuryKebaya", "#Tangerang"],
    bio: "Spesialis bridal dan lamaran berkelas di wilayah Bintaro dan BSD. Berpengalaman menangani kebaya desainer ternama dengan riasan elegan, anggun, dan sentuhan kemewahan nan bersahaja.",
    phone: "6281288990011",
    portfolios: {
      bold: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=600&q=80",
      soft: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=600&q=80",
      tradisional: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=600&q=80"
    },
    packages: [
      { name: "Paket Wisuda / Sangjit VIP", price: "Rp 450.000", detail: "High-end foundation import, bulu mata luxury artisan, hairdo sanggul modern klasik" },
      { name: "Paket Lamaran & Tunangan Signature", price: "Rp 750.000", detail: "Makeup manglingi tahan seharian, retouch kit, tatanan hijab organza couture" },
      { name: "Paket Royal Wedding Day", price: "Rp 1.200.000", detail: "Rias pengantin utama, 2x retouch tema resepsi, pasang veil & perhiasan mahkota" }
    ]
  },
  {
    id: "mua-37",
    name: "Syafira Hijab Makeup",
    category: "Hijab Stylist & Syar'i Modern",
    isBudgetFriendly: true,
    rating: 4.89,
    reviews: 104,
    location: "Bogor (Baranangsiang & Cibinong)",
    priceRange: "Rp 165.000 - Rp 295.000",
    minPrice: 165000,
    avatar: "https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?auto=format&fit=crop&w=500&q=80",
    specialityTags: ["#HijabSyariBogor", "#RiasWisudaIPB", "#AnggunSantun", "#Bogor"],
    bio: "Menyediakan layanan rias syar'i dan hijab do modern tanpa cukur alis, menggunakan kosmetik halal certified. Solusi sempurna bagi muslimah yang ingin tampil cantik mempesona dan tetap syar'i.",
    phone: "6285712345678",
    portfolios: {
      bold: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=600&q=80",
      soft: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=600&q=80",
      tradisional: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=600&q=80"
    },
    packages: [
      { name: "Paket Wisuda IPB Syar'i Fresh", price: "Rp 165.000", detail: "Makeup halal non-cukur alis, soft natural glow, styling hijab menutup dada rapi" },
      { name: "Paket Wisuda + Hijab Draping Mutiara", price: "Rp 220.000", detail: "Makeup tahan air mata, hijab draping gaya pashmina silk dengan taburan mutiara" },
      { name: "Paket Tunangan Muslimah Anggun", price: "Rp 295.000", detail: "Riasan fresh romantic peach, aksesoris bando kristal mutiara & pasang selempang" }
    ]
  },
  {
    id: "mua-38",
    name: "Kenes Rias Pengantin",
    category: "Klasik Solo Putri & Wisuda Anggun",
    isBudgetFriendly: true,
    rating: 4.92,
    reviews: 116,
    location: "Semarang & Ungaran (Simpang Lima & Tembalang)",
    priceRange: "Rp 180.000 - Rp 360.000",
    minPrice: 180000,
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=500&q=80",
    specialityTags: ["#SoloPutriSemarang", "#WisudaUndip", "#KenesBeauty", "#Semarang"],
    bio: "Studio rias legendaris di Simpang Lima Semarang. Ahli dalam riasan Solo Putri, sanggul tekuk, dan kreasi kebaya wisuda Undip/Unnes dengan hasil akhir halus dan manglingi.",
    phone: "6282298761234",
    portfolios: {
      bold: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=600&q=80",
      soft: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=600&q=80",
      tradisional: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=600&q=80"
    },
    packages: [
      { name: "Paket Wisuda Undip / Tembalang", price: "Rp 180.000", detail: "Makeup tahan seharian + tatanan sanggul cepol modern / jilbab wisuda rapi" },
      { name: "Paket Solo Putri Modifikasi", price: "Rp 275.000", detail: "Riasan khas putri kraton, tata rambut sunggar/sanggul klasik + pasang jarik wiru" },
      { name: "Paket Lamaran & Kebaya Kenes", price: "Rp 360.000", detail: "Makeup dewy glowing, softlens gratis, hairdo aksesoris bunga kamboja & melati" }
    ]
  },
  {
    id: "mua-39",
    name: "Putri Dewata Glam",
    category: "Bali Modern & Payas Agung Modifikasi",
    isBudgetFriendly: false,
    rating: 4.94,
    reviews: 138,
    location: "Denpasar & Badung (Sanur & Kuta Bali)",
    priceRange: "Rp 320.000 - Rp 700.000",
    minPrice: 320000,
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=500&q=80",
    specialityTags: ["#PayasAgungBali", "#SanurBeauty", "#KebayaBaliModern", "#Bali"],
    bio: "Menyatukan pesona magis riasan adat Bali dengan modern glamour. Sangat pas untuk upacara potong gigi, wisuda Udayana, hingga pemotretan kebaya Bali Kamaya di pesisir pantai.",
    phone: "6281933221100",
    portfolios: {
      bold: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=600&q=80",
      soft: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=600&q=80",
      tradisional: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=600&q=80"
    },
    packages: [
      { name: "Paket Wisuda / Kartinian Bali Modern", price: "Rp 320.000", detail: "Makeup segar tahan iklim tropis Bali + sanggul pusung tagel modifikasi & bunga kamboja" },
      { name: "Paket Payas Modifikasi Elegan", price: "Rp 500.000", detail: "Riasan mata eksotis bold, hiasan kepala mahkota emas Bali modifikasi & pasang kamen" },
      { name: "Paket Prewedding Exotic Dewata", price: "Rp 700.000", detail: "2 look riasan (Beach Glam & Traditional Dewata), retouch di lokasi & pasang obi selendang" }
    ]
  },
  {
    id: "mua-40",
    name: "Kamaya Signature Beauty Art",
    category: "Master Artist & Haute Couture Kebaya",
    isBudgetFriendly: false,
    rating: 5.0,
    reviews: 210,
    location: "Jabodetabek & Bandung (Home Service & Studio)",
    priceRange: "Rp 500.000 - Rp 1.500.000",
    minPrice: 500000,
    avatar: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=500&q=80",
    specialityTags: ["#KamayaMasterArtist", "#HauteCoutureBeauty", "#HomeServiceVIP", "#SignatureLook"],
    bio: "Tim master MUA in-house Kamaya. Dirancang khusus untuk memadukan setiap helai benang, payet brokat, dan warna kebaya Kamaya menjadi mahakarya visual paripurna bagi momen istimewa Anda.",
    phone: "6281198882026",
    portfolios: {
      bold: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=600&q=80",
      soft: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=600&q=80",
      tradisional: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=600&q=80"
    },
    packages: [
      { name: "Paket Kamaya Signature Wisuda Haute", price: "Rp 500.000", detail: "Custom consultation warna kebaya Kamaya, airbrush complexion tahan 24 jam & luxury hair/hijab styling" },
      { name: "Paket Kamaya Grand Engagement VIP", price: "Rp 850.000", detail: "Full haute beauty look, lipstik custom ombre, pasang aksesoris kristal & home service tanpa biaya transport" },
      { name: "Paket The Royal Kamaya Bride Experience", price: "Rp 1.500.000", detail: "Master MUA dedicated full day, 3x retouch berganti busana kebaya, luxury beauty kit box & pendampingan tata busana" }
    ]
  }
];

let MUA_PROFILES = loadOwnerMuas();

// ==========================================
// 4. DATA MODEL FOTO & APP STATE
// ==========================================
const DEFAULT_MODEL_PHOTO = "assets/softpink-model-1.jpg";

const PRESET_MODELS = [
  {
    id: "preset-logo",
    name: "Logo Resmi Kamaya",
    tagline: "Match and Match • Selaras dalam Anggun",
    img: "assets/logo.jpg"
  },
  {
    id: "preset-sp1",
    name: "Signature Soft Pink Cape",
    tagline: "Brokat Payet 3D Mutiara",
    img: "assets/softpink-model-1.jpg"
  },
  {
    id: "preset-sp2",
    name: "Blush Pink Selendang",
    tagline: "Asimetris & Anggun Memikat",
    img: "assets/softpink-model-2.jpg"
  },
  {
    id: "preset-sp3",
    name: "Soft Pink Gaun Mutiara",
    tagline: "Taburan Kristal Swarovski",
    img: "assets/softpink-model-3.jpg"
  },
  {
    id: "preset-sp4",
    name: "Mauve Kutubaru Belt",
    tagline: "Modern Belt Bros Permata",
    img: "assets/softpink-model-4.jpg"
  },
  {
    id: "preset-sp5",
    name: "Rose Pink Brokat Pita",
    tagline: "Klasik Selaras dalam Anggun",
    img: "assets/softpink-model-5.jpg"
  },
  {
    id: "preset-1",
    name: "Kebaya Modern Pastel",
    tagline: "Elegansi Soft & Anggun",
    img: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: "preset-2",
    name: "Kebaya Hijab Syar'i Cantik",
    tagline: "Sopan, Modis, & Bersahaja",
    img: "https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: "preset-3",
    name: "Wisuda Fresh Natural Glow",
    tagline: "Segar & Mempesona",
    img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: "preset-4",
    name: "Adat Tradisional Sanggul",
    tagline: "Klasik Budaya Nusantara",
    img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: "preset-5",
    name: "Bold Royal Glamour",
    tagline: "Karisma Mewah & Memikat",
    img: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: "preset-6",
    name: "Chic Minimalist Studio",
    tagline: "Simpel, Rapi, & Modern",
    img: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=700&q=80"
  }
];

let currentSelectedTop = TOP_KEBAYAS[0];
let currentSelectedBottom = BOTTOM_BATIKS[0];
let activeColorGuideKey = "softpink";
let activeModalMUA = null;
let activeModalPortfolioTab = "soft";

let currentModelPhoto = loadOwnerModelPhoto();
let currentModelLabel = loadOwnerModelLabel();
let tempModelPhoto = currentModelPhoto;
let tempModelLabel = currentModelLabel;
let cameraMediaStream = null;
let mixMatchViewMode = "pieces"; // 'pieces' or 'model'

// ==========================================
// 5. NAVIGATION CONTROLLER
// ==========================================
function navigateTo(pageId) {
  // Update desktop links
  document.querySelectorAll('.nav-link').forEach(link => {
    link.classList.toggle('active', link.dataset.page === pageId);
  });

  // Update mobile bottom nav
  document.querySelectorAll('.bottom-nav-item').forEach(item => {
    item.classList.toggle('active', item.dataset.page === pageId);
  });

  // Toggle pages
  document.querySelectorAll('.page-section').forEach(section => {
    section.classList.remove('active');
  });

  const targetSection = document.getElementById(`page-${pageId}`);
  if (targetSection) {
    targetSection.classList.add('active');
    if (pageId === 'color-guide') {
      renderHarmonyGallery();
      renderHarmonyMUA();
    }
    if (pageId === 'booking') {
      renderMyBookingsList();
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

// ==========================================
// 6. KEBAYA & MAKEUP YANG SERASI ENGINE
// ==========================================
let harmonyActiveColor = 'softpink';
let harmonyActiveType = 'all';
let harmonyActiveStyle = 'all';

const MAKEUP_STYLES_INFO = [
  {
    id: "natural",
    name: "Natural Glow",
    tagline: "Fresh, Ringan, & Segar Alami",
    icon: "🌿",
    desc: "Fokus pada kecantikan alami dengan complexion tipis tanpa kesan dempul, rona pipi segar berseri, dan sapuan lip tint glossy atau peachy nude yang lembap.",
    suitableFor: "Wisuda pagi hari, kebaya encim, kebaya kartini kasual, photoshoot outdoor.",
    characteristics: [
      "Skin tint / BB dewy finish ringan",
      "Eyeshadow peach & champagne tipis",
      "Lip tint glossy warna nude peach / coral",
      "Bulu mata wispy lentik alami"
    ]
  },
  {
    id: "softglam",
    name: "Soft Glam (Signature)",
    tagline: "Romantic Pinkish & Anggun Mempesona",
    icon: "🌸",
    desc: "Signature Look khas KAMAYA! Perpaduan mata berdimensi halus dengan shimmer rose gold, draped blush pinkish ke pelipis, dan bibir velvety mauve atau dusty pink.",
    suitableFor: "Wisuda, lamaran, pertunangan, kondangan, kebaya brokat modern & kutubaru.",
    characteristics: [
      "Flawless satin finish complexion",
      "Eyeshadow rose gold, shimmer pearl & mauve",
      "Lipstik rosy pink / muted mauve ombre",
      "Draped blush segar merona alami"
    ]
  },
  {
    id: "bold",
    name: "Bold Glamour",
    tagline: "Karismatik, Tegas, & Memikat",
    icon: "🔴",
    desc: "Tampilan berani nan elegan dengan riasan mata smokey warm bronze, winged eyeliner tajam berbingkai tegas, serta statement lips warna deep maroon, wine, atau red velvet.",
    suitableFor: "Resepsi pernikahan malam, kebaya beludru hitam, kebaya maroon mewah, gala dinner.",
    characteristics: [
      "Complexion full coverage matte velvet",
      "Warm smokey eyes & winged eyeliner presisi",
      "Lipstik deep maroon, crimson, atau berry plum",
      "Kontur tegas dengan warm gold highlighter"
    ]
  },
  {
    id: "flawless",
    name: "Flawless Skin",
    tagline: "Glass Skin Porselen Sempurna",
    icon: "✨",
    desc: "Menonjolkan tekstur kulit sehat sempurna layaknya porselen halus. Pori tersamarkan sempurna dengan hasil glowing tahan kilap minyak hingga 12 jam.",
    suitableFor: "Akad nikah, lamaran siang hari, kebaya pastel, kebaya akad putih mutiara.",
    characteristics: [
      "HD Airbrush / Liquid foundation tahan lama",
      "Pore blurring powder transparan",
      "Highlighter micro-pearl champagne",
      "Dewy plump lips & soft brow stroke"
    ]
  },
  {
    id: "tradisional",
    name: "Tradisional Adat",
    tagline: "Klasik, Sakral, & Luhur Nusantara",
    icon: "👑",
    desc: "Riasan berakar pada pakem adiluhung budaya nusantara (Jawa, Sunda, Bali, Minang). Alis berbentuk bulan sabit rapi, paes/sanggul klasik, dan bibir merah berwibawa.",
    suitableFor: "Prosesi adat pengantin, siraman, kebaya kartini klasik, kebaya kutubaru beludru.",
    characteristics: [
      "Alis mangot klasik berkarakter anggun",
      "Riasan mata hangat berbingkai kohl halus",
      "Lipstik merah klasik, rosewood, atau terracotta",
      "Serasi dengan paes ageng, siger, & cunduk mentul"
    ]
  }
];

let KEBAYA_MAKEUP_COMBINATIONS = [
  {
    id: "comb-1",
    title: "Kebaya Cape Modern Brokat & Soft Glam Pinkish",
    kebayaType: "modern",
    kebayaTypeLabel: "Kebaya Modern",
    colorKey: "softpink",
    colorLabel: "Soft Pink & Dusty Pink",
    colorHex: "#D8A4A9",
    makeupStyle: "softglam",
    makeupStyleLabel: "Soft Glam",
    modelImg: "assets/softpink-model-1.jpg",
    harmonyScore: "98% (Sangat Serasi)",
    desc: "Aksen cape menjuntai lembut dengan payet mutiara 3D floral, berpadu sempurna dengan riasan soft glam bernuansa rose gold dan bibir rosy pinkish berkilau.",
    makeupRecommendation: {
      lookTitle: "Romantic Pinkish Dewy Glow",
      lipstick: { name: "Glossy Rosy Pink", hex: "#D97D8A", finish: "Glass Plump" },
      eyeshadow: [
        { name: "Dusty Rose Shimmer", hex: "#D8A4A9" },
        { name: "Blush Pink Silk", hex: "#E8C2C0" },
        { name: "Mauve Velvet", hex: "#9B6B78" }
      ],
      complexion: "Draped blush pink lembut dari tulang pipi ke pelipis, satin skin finish.",
      stylistTip: "Padukan dengan hijab rose gold atau sanggul modern rendah berhias mutiara air tawar."
    },
    topId: "top-sp1"
  },
  {
    id: "comb-2",
    title: "Kebaya Kutubaru Sage Brokat & Soft Glam Peach Glow",
    kebayaType: "kutubaru",
    kebayaTypeLabel: "Kebaya Kutubaru",
    colorKey: "sage",
    colorLabel: "Sage Green",
    colorHex: "#8FA89B",
    makeupStyle: "softglam",
    makeupStyleLabel: "Soft Glam",
    modelImg: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=600&q=80",
    harmonyScore: "96% (Sangat Serasi)",
    desc: "Kutubaru sage green berpayet kristal halus di garis dada. Perpaduan kontras sejuk kebaya dengan kehangatan riasan mata rose gold dan lipstik coral peach.",
    makeupRecommendation: {
      lookTitle: "Earthy Rose Garden Glow",
      lipstick: { name: "Caramel Apricot Pink", hex: "#C47758", finish: "Airy Tint" },
      eyeshadow: [
        { name: "Rose Quartz", hex: "#ECC5C8" },
        { name: "Desert Rose", hex: "#B87F86" },
        { name: "Golden Sand", hex: "#D9B48F" }
      ],
      complexion: "Draped warm peach blush, champagne highlighter di puncak tulang pipi.",
      stylistTip: "Serasi dengan rok batik motif Parang Kencana cokelat sogan muda."
    },
    topId: "top-1"
  },
  {
    id: "comb-3",
    title: "Kebaya Kutubaru Beludru Maroon & Bold Glamour Velvet",
    kebayaType: "kutubaru",
    kebayaTypeLabel: "Kebaya Kutubaru",
    colorKey: "maroon",
    colorLabel: "Maroon Merah Mewah",
    colorHex: "#800020",
    makeupStyle: "bold",
    makeupStyleLabel: "Bold Glamour",
    modelImg: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=600&q=80",
    harmonyScore: "97% (Harmoni Mewah)",
    desc: "Aura aristokrat kebaya beludru maroon semakin memukau dengan smokey eyes hangat bertabur kilau emas dan statement lips merah marun beludru.",
    makeupRecommendation: {
      lookTitle: "Royal Velvet Empress",
      lipstick: { name: "Deep Wine Velvet", hex: "#7B112B", finish: "Velvet Matte" },
      eyeshadow: [
        { name: "Warm Gold Leaf", hex: "#C59B27" },
        { name: "Antique Bronze", hex: "#8A5A36" },
        { name: "Deep Burgundy", hex: "#5C1324" }
      ],
      complexion: "Complexion velvet matte tanpa minyak, gold highlighter tipis berkelas.",
      stylistTip: "Lengkapi dengan bros kutubaru emas bakar susun tiga dan kain batik sogan prada."
    },
    topId: "top-3"
  },
  {
    id: "comb-4",
    title: "Kebaya Encim Bordir Putih & Natural Glow Fresh",
    kebayaType: "encim",
    kebayaTypeLabel: "Kebaya Encim",
    colorKey: "putih",
    colorLabel: "Putih Mutiara",
    colorHex: "#F5F2EB",
    makeupStyle: "natural",
    makeupStyleLabel: "Natural Glow",
    modelImg: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=600&q=80",
    harmonyScore: "95% (Bersahaja & Segar)",
    desc: "Kebaya encim dengan bordir flora kerancang berkesan manis dan bersahaja. Riasan fokus pada kulit cerah alami, maskara lentik, dan lip tint peachy segar.",
    makeupRecommendation: {
      lookTitle: "Pure Blossom Fresh",
      lipstick: { name: "Peachy Nude Glaze", hex: "#DE8F77", finish: "Hydra Tint" },
      eyeshadow: [
        { name: "Soft Vanilla Base", hex: "#F3E7D5" },
        { name: "Peach Blossom", hex: "#E0987A" }
      ],
      complexion: "Dewy skin mist, cream blush coral segar di apel pipi.",
      stylistTip: "Gunakan kain batik pesisir warna cerah (Pekalongan/Cirebon) untuk kesan ceria."
    },
    topId: "top-8"
  },
  {
    id: "comb-5",
    title: "Kebaya Klasik Kartini Sutra Nude & Flawless Glass Skin",
    kebayaType: "klasik",
    kebayaTypeLabel: "Kebaya Klasik",
    colorKey: "nude",
    colorLabel: "Nude / Champagne",
    colorHex: "#C9A88F",
    makeupStyle: "flawless",
    makeupStyleLabel: "Flawless Skin",
    modelImg: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=600&q=80",
    harmonyScore: "99% (Sempurna)",
    desc: "Siluet kartini klasik berkerah lipat rapi. Riasan flawless glass skin menghadirkan pori tersamarkan halus dengan rona bibir brownish pink yang menenangkan.",
    makeupRecommendation: {
      lookTitle: "Sun-Kissed Porcelain Nude",
      lipstick: { name: "Warm Brownish Pink", hex: "#B87569", finish: "Comfort Matte" },
      eyeshadow: [
        { name: "Golden Sand", hex: "#D9B48F" },
        { name: "Opal Pearl", hex: "#EFE6DE" },
        { name: "Espresso Liner", hex: "#4A332D" }
      ],
      complexion: "Airbrush complexion tahan 12 jam, satin sheen tanpa bedak berlebih.",
      stylistTip: "Sempurnakan dengan giwang mutiara air tawar dan sanggul klasik modern."
    },
    topId: "top-2"
  },
  {
    id: "comb-6",
    title: "Kebaya Klasik Beludru Hitam & Tradisional Paes Jawa",
    kebayaType: "klasik",
    kebayaTypeLabel: "Kebaya Klasik",
    colorKey: "hitam",
    colorLabel: "Hitam Bold",
    colorHex: "#222222",
    makeupStyle: "tradisional",
    makeupStyleLabel: "Tradisional Adat",
    modelImg: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=600&q=80",
    harmonyScore: "98% (Sakral & Megah)",
    desc: "Kemegahan kebaya klasik Jawa berhias benang emas bordir timbul. Riasan adat bersanding serasi dengan paes rapi dan lipstik merah klasik keraton.",
    makeupRecommendation: {
      lookTitle: "Keraton Royal Majesty",
      lipstick: { name: "Crimson Red Velvet", hex: "#990011", finish: "Velvet Matte" },
      eyeshadow: [
        { name: "Antique Bronze", hex: "#8A5A36" },
        { name: "Pure Antique Gold", hex: "#D4AF37" },
        { name: "Smoky Taupe", hex: "#7E726D" }
      ],
      complexion: "Complexion kuning langsat mulus, alis mangot tegas dan cunduk mentul kembar.",
      stylistTip: "Padukan dengan kain batik Sidomukti atau batik motif Sawat prada emas."
    },
    topId: "top-4"
  },
  {
    id: "comb-7",
    title: "Kebaya Selendang Asimetris Blush Pink & Soft Glam",
    kebayaType: "brokat",
    kebayaTypeLabel: "Kebaya Brokat",
    colorKey: "softpink",
    colorLabel: "Soft Pink & Dusty Pink",
    colorHex: "#E8C2C0",
    makeupStyle: "softglam",
    makeupStyleLabel: "Soft Glam",
    modelImg: "assets/softpink-model-2.jpg",
    harmonyScore: "97% (Sangat Serasi)",
    desc: "Aksen selendang brokat halus di satu bahu dengan siluet ramping dan payet mutiara. Riasan mata berbinar shimmer pearl dan bibir muted mauve yang menawan.",
    makeupRecommendation: {
      lookTitle: "Blush Pink Romance",
      lipstick: { name: "Muted Mauve Velvet", hex: "#A86576", finish: "Velvet Matte" },
      eyeshadow: [
        { name: "Blush Pink Silk", hex: "#E8C2C0" },
        { name: "Champagne Pearl", hex: "#E7CCA8" },
        { name: "Rose Pink", hex: "#B76E79" }
      ],
      complexion: "Blush on pinkish draped halus, complexion flawless glow.",
      stylistTip: "Gunakan rok lilit songket benang rose gold untuk kilau senada."
    },
    topId: "top-sp2"
  },
  {
    id: "comb-8",
    title: "Kebaya Janggan Rose Gold & Flawless Skin Glow",
    kebayaType: "modern",
    kebayaTypeLabel: "Kebaya Modern",
    colorKey: "rosegold",
    colorLabel: "Rose Gold",
    colorHex: "#C9828B",
    makeupStyle: "flawless",
    makeupStyleLabel: "Flawless Skin",
    modelImg: "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=600&q=80",
    harmonyScore: "96% (Anggun Modern)",
    desc: "Kerah tinggi berwibawa khas kebaya janggan modern berpadu manis dengan riasan kulit porselen bening berkilau sehat.",
    makeupRecommendation: {
      lookTitle: "Rose Gold Radiant Purity",
      lipstick: { name: "Rosy Mauve Glow", hex: "#C46D7C", finish: "Hydra Shine" },
      eyeshadow: [
        { name: "Pink Silk", hex: "#F3D6D8" },
        { name: "Glimmering Rose", hex: "#C9858D" },
        { name: "Soft Pearl", hex: "#FFF0EB" }
      ],
      complexion: "Liquid blush meresap sempurna, translucent baking pada T-zone.",
      stylistTip: "Gunakan kancing kancing ornamen mutiara dan tatanan rambut updo sleek."
    },
    topId: "top-6"
  },
  {
    id: "comb-9",
    title: "Kebaya Encim Modern Hitam Gold & Bold Glamour",
    kebayaType: "encim",
    kebayaTypeLabel: "Kebaya Encim",
    colorKey: "hitam",
    colorLabel: "Hitam Bold",
    colorHex: "#222222",
    makeupStyle: "bold",
    makeupStyleLabel: "Bold Glamour",
    modelImg: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=600&q=80",
    harmonyScore: "95% (Karisma Tegas)",
    desc: "Bordir benang emas di kerah V-neck kebaya encim hitam menghasilkan kontras mewah nan dramatis bersanding dengan riasan bold.",
    makeupRecommendation: {
      lookTitle: "Golden Empress Bold",
      lipstick: { name: "Berry Plum Velvet", hex: "#6D213C", finish: "Velvet Satin" },
      eyeshadow: [
        { name: "Midnight Charcoal", hex: "#262425" },
        { name: "Burnished Bronze", hex: "#9E6B4A" },
        { name: "Gilded Sand", hex: "#EAD7B0" }
      ],
      complexion: "Kontur tegas tulang pipi, gold highlighter di pelipis.",
      stylistTip: "Kenakan anting gantung chandelier emas dan tas clutch satin hitam."
    },
    topId: "top-4"
  },
  {
    id: "comb-10",
    title: "Kebaya Bali Lilac Selendang & Natural Glow Pastel",
    kebayaType: "brokat",
    kebayaTypeLabel: "Kebaya Brokat",
    colorKey: "lilac",
    colorLabel: "Lilac / Lavender",
    colorHex: "#8D7BB0",
    makeupStyle: "natural",
    makeupStyleLabel: "Natural Glow",
    modelImg: "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=600&q=80",
    harmonyScore: "94% (Manis & Unik)",
    desc: "Brokat perancis ungu muda lembut dipadu obi satin manis. Riasan natural berfokus pada kelopak mata champagne-mauve dan lip tint berry segar.",
    makeupRecommendation: {
      lookTitle: "Pastel Fairy Fresh",
      lipstick: { name: "Berry Bloom Tint", hex: "#A24867", finish: "Juicy Gloss" },
      eyeshadow: [
        { name: "Frosty Iris", hex: "#E5DEF0" },
        { name: "Soft Mauve Haze", hex: "#A58FA8" },
        { name: "Golden Glitz", hex: "#E0BF7B" }
      ],
      complexion: "Liquid highlighter champagne tipis, blush lavender-pink segar.",
      stylistTip: "Sematkan bunga kamboja emas atau bros obi mungil pada pita pinggang."
    },
    topId: "top-7"
  },
  {
    id: "comb-11",
    title: "Kebaya Kutubaru Belt Mauve & Flawless Skin",
    kebayaType: "kutubaru",
    kebayaTypeLabel: "Kebaya Kutubaru",
    colorKey: "softpink",
    colorLabel: "Soft Pink & Dusty Pink",
    colorHex: "#9B6B78",
    makeupStyle: "flawless",
    makeupStyleLabel: "Flawless Skin",
    modelImg: "assets/softpink-model-4.jpg",
    harmonyScore: "98% (Sangat Serasi)",
    desc: "Aksen belt pita pinggang berhias bros permata memberi proporsi tubuh semampai, berpadu apik dengan riasan porselen flawless look.",
    makeupRecommendation: {
      lookTitle: "Flawless Mauve Elegance",
      lipstick: { name: "Blush Coral Ombre", hex: "#E59B9E", finish: "Gradient Tint" },
      eyeshadow: [
        { name: "Mauve Velvet", hex: "#9B6B78" },
        { name: "Champagne Pearl", hex: "#E7CCA8" },
        { name: "Dusty Rose", hex: "#D8A4A9" }
      ],
      complexion: "Complexion dewy glass skin dengan pori tersamarkan sempurna.",
      stylistTip: "Sangat pas dengan kain songket benang rose gold."
    },
    topId: "top-sp4"
  },
  {
    id: "comb-12",
    title: "Kebaya Gaun Pesta Mutiara Soft Pink & Soft Glam",
    kebayaType: "modern",
    kebayaTypeLabel: "Kebaya Modern",
    colorKey: "softpink",
    colorLabel: "Soft Pink & Dusty Pink",
    colorHex: "#F0D2D0",
    makeupStyle: "softglam",
    makeupStyleLabel: "Soft Glam",
    modelImg: "assets/softpink-model-3.jpg",
    harmonyScore: "99% (Sempurna)",
    desc: "Gaun kebaya pesta bertabur kristal swarovski dan mutiara air tawar dengan ekor lembut, diiringi riasan soft glam bernuansa mawar lembut.",
    makeupRecommendation: {
      lookTitle: "Princess Glamour Soft Rose",
      lipstick: { name: "Glossy Rosy Pink", hex: "#D97D8A", finish: "Glass Plump" },
      eyeshadow: [
        { name: "Blush Pink Silk", hex: "#E8C2C0" },
        { name: "Glimmering Rose", hex: "#C9858D" },
        { name: "Soft Pearl Highlight", hex: "#FFF0EB" }
      ],
      complexion: "Satin dewy mist dengan draped blush pink berseri.",
      stylistTip: "Pilihan utama untuk pengantin modern atau wisudawati terbaik."
    },
    topId: "top-sp3"
  }
];

// Color chips metadata
const COLOR_CHIPS_LIST = [
  { key: "semua", label: "Semua Warna", hex: "linear-gradient(135deg, #FF9A9E 0%, #FECFEF 100%)" },
  { key: "softpink", label: "🌸 Soft Pink", hex: "#D8A4A9" },
  { key: "sage", label: "🌿 Sage Green", hex: "#8FA89B" },
  { key: "maroon", label: "🔴 Maroon", hex: "#800020" },
  { key: "nude", label: "🌾 Nude", hex: "#C9A88F" },
  { key: "hitam", label: "🖤 Hitam", hex: "#222222" },
  { key: "navy", label: "🔵 Navy", hex: "#1B2A4A" },
  { key: "rosegold", label: "🌸 Rose Gold", hex: "#C9828B" },
  { key: "lilac", label: "💜 Lilac", hex: "#8D7BB0" },
  { key: "emerald", label: "💚 Emerald", hex: "#1B5E40" },
  { key: "terracotta", label: "🍂 Terracotta", hex: "#B85D43" },
  { key: "putih", label: "🕊️ Putih", hex: "#F5F2EB" }
];

function initHarmonyPage() {
  loadSavedHarmonyCustomizations();
  renderHarmonyColorChips();
  renderMakeupStylesShowcase();
  renderHarmonyGallery();
  renderHarmonyMUA();
  renderMainColorGuide(harmonyActiveColor);
}

function renderHarmonyColorChips() {
  const container = document.getElementById('harmonyColorChips');
  if (!container) return;

  container.innerHTML = COLOR_CHIPS_LIST.map(c => `
    <button type="button" class="color-chip-btn ${c.key === harmonyActiveColor ? 'active' : ''}" 
      onclick="handleHarmonyColorChange('${c.key}')" data-color="${c.key}">
      <span class="color-dot" style="background: ${c.hex};"></span>
      <span>${c.label}</span>
    </button>
  `).join('');
}

function handleHarmonyColorChange(colorKey, shouldScroll = true) {
  harmonyActiveColor = colorKey;
  activeColorGuideKey = colorKey;

  // Jika memilih warna tertentu, reset filter jenis & gaya ke 'all' agar seluruh variasi warna tersebut langsung tampil
  if (colorKey !== 'semua') {
    harmonyActiveType = 'all';
    harmonyActiveStyle = 'all';
    document.querySelectorAll('#kebayaTypeFilters .filter-pill').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('onclick')?.includes("'all'"));
    });
    document.querySelectorAll('#makeupStyleFilters .filter-pill').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('onclick')?.includes("'all'"));
    });
  }

  // Sync chips
  document.querySelectorAll('#harmonyColorChips .color-chip-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.color === colorKey);
  });

  // Sync select dropdowns
  const mainSelect = document.getElementById('mainColorSelect');
  const quickSelect = document.getElementById('quickColorSelect');
  if (mainSelect) mainSelect.value = colorKey;
  if (quickSelect) quickSelect.value = colorKey;

  renderQuickRecommendation(colorKey);
  renderHarmonyGallery();
  renderHarmonyMUA();
  renderMainColorGuide(colorKey);

  // Otomatis gulir langsung ke bagian galeri perpaduan warna yang dituju
  if (shouldScroll) {
    setTimeout(() => {
      const target = document.querySelector('.harmony-gallery-section') || document.getElementById('harmonyCardsGrid');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 120);
  }

  const cObj = KEBAYA_COLORS[colorKey];
  const cName = cObj ? cObj.name.split('(')[0].trim() : 'Semua Warna';
  showToast(`Menampilkan inspirasi paduan warna kebaya: ${cName} ✨`);
}

function filterHarmonyByType(type, btnElement) {
  harmonyActiveType = type;
  document.querySelectorAll('#kebayaTypeFilters .filter-pill').forEach(btn => btn.classList.remove('active'));
  if (btnElement) btnElement.classList.add('active');

  renderHarmonyGallery();
  renderHarmonyMUA();
}

function filterHarmonyByStyle(style, btnElement) {
  harmonyActiveStyle = style;
  document.querySelectorAll('#makeupStyleFilters .filter-pill').forEach(btn => btn.classList.remove('active'));
  if (btnElement) btnElement.classList.add('active');

  // Sync active state on showcase cards too
  document.querySelectorAll('.makeup-style-card').forEach(card => {
    card.classList.toggle('active', card.dataset.style === style);
  });

  renderHarmonyGallery();
  renderHarmonyMUA();
}

function selectStyleFromShowcase(styleId) {
  harmonyActiveStyle = styleId;

  // Sync filter pills
  const targetPill = Array.from(document.querySelectorAll('#makeupStyleFilters .filter-pill'))
    .find(p => p.getAttribute('onclick')?.includes(`'${styleId}'`));

  document.querySelectorAll('#makeupStyleFilters .filter-pill').forEach(btn => btn.classList.remove('active'));
  if (targetPill) targetPill.classList.add('active');

  // Sync cards
  document.querySelectorAll('.makeup-style-card').forEach(card => {
    card.classList.toggle('active', card.dataset.style === styleId);
  });

  renderHarmonyGallery();
  renderHarmonyMUA();

  // Scroll smoothly to gallery
  const galleryEl = document.querySelector('.harmony-gallery-section');
  if (galleryEl) {
    galleryEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  showToast(`Menampilkan perpaduan kebaya untuk gaya: ${styleId.toUpperCase()} ✨`);
}

function renderMakeupStylesShowcase() {
  const container = document.getElementById('makeupStylesShowcase');
  if (!container) return;

  container.innerHTML = MAKEUP_STYLES_INFO.map(style => `
    <div class="makeup-style-card ${harmonyActiveStyle === style.id ? 'active' : ''}" 
      data-style="${style.id}" onclick="selectStyleFromShowcase('${style.id}')">
      <div class="style-card-icon-wrap">
        <span>${style.icon}</span>
      </div>
      <h4 class="style-card-title">${style.name}</h4>
      <div class="style-card-tagline">${style.tagline}</div>
      <p class="style-card-desc">${style.desc}</p>
      <div class="style-card-features">
        ${style.characteristics.map(c => `<div>✦ ${c}</div>`).join('')}
      </div>
      <button type="button" class="style-card-btn">
        Pilih Gaya Ini ➔
      </button>
    </div>
  `).join('');
}

function renderHarmonyGallery() {
  const container = document.getElementById('harmonyCardsGrid');
  const countLabel = document.getElementById('galleryCountLabel');
  if (!container) return;

  let filtered = [...KEBAYA_MAKEUP_COMBINATIONS];

  // Filter by Color
  if (harmonyActiveColor !== 'semua') {
    filtered = filtered.filter(item => item.colorKey === harmonyActiveColor);
  }

  // Filter by Type
  if (harmonyActiveType !== 'all') {
    filtered = filtered.filter(item => item.kebayaType === harmonyActiveType);
  }

  // Filter by Style
  if (harmonyActiveStyle !== 'all') {
    filtered = filtered.filter(item => item.makeupStyle === harmonyActiveStyle);
  }

  if (countLabel) {
    countLabel.textContent = `Menampilkan ${filtered.length} inspirasi kombinasi serasi`;
  }

  if (filtered.length === 0) {
    let emptyMsg = "Saat ini produk atau inspirasi perpaduan kebaya & riasan makeup untuk pilihan ini belum tersedia.";
    if (harmonyActiveColor !== 'semua') {
      const chipObj = COLOR_CHIPS_LIST.find(c => c.key === harmonyActiveColor);
      const colorLabel = chipObj ? chipObj.label : harmonyActiveColor;
      emptyMsg = `Mohon maaf, saat ini inspirasi atau produk kebaya & makeup untuk warna <b>${colorLabel}</b> belum tersedia di katalog.`;
    }

    container.innerHTML = `
      <div style="grid-column: 1 / -1; text-align: center; padding: 3.5rem 1.5rem; background: var(--bg-card-soft, #FFF9F8); border-radius: 16px; border: 1.5px dashed var(--border-focus, #E8C2C0); margin: 1rem 0;">
        <span style="font-size: 3rem; display: block; margin-bottom: 0.75rem;">🌸</span>
        <h4 style="font-family: var(--font-serif); font-size: 1.35rem; color: var(--text-primary); margin-bottom: 0.5rem;">
          Produk Belum Tersedia
        </h4>
        <p style="font-size: 0.92rem; color: var(--text-secondary); max-width: 480px; margin: 0 auto 1.25rem; line-height: 1.6;">
          ${emptyMsg} Silakan pilih kombinasi warna atau model lainnya.
        </p>
        <button class="btn btn-primary btn-sm" onclick="filterHarmonyByType('all', null); filterHarmonyByStyle('all', null); handleHarmonyColorChange('semua');" style="padding: 0.55rem 1.35rem; cursor:pointer;">
          🔄 Tampilkan Semua Kombinasi
        </button>
      </div>
    `;
    return;
  }

  container.innerHTML = filtered.map(item => {
    const lip = item.makeupRecommendation.lipstick;
    const eyeshadowDots = item.makeupRecommendation.eyeshadow.map(e => `
      <span class="eye-dot" style="background: ${e.hex};" title="${e.name}"></span>
    `).join('');

    return `
      <div class="harmony-card">
        <!-- Visual Foto Model -->
        <div class="harmony-card-img-wrap" style="position:relative; cursor:pointer;" onclick="openQuickHarmonyModelImgModal('${item.id}')" title="Klik untuk Ubah Foto Model Kebaya Ini">
          <img src="${item.modelImg}" alt="${item.title}" class="harmony-card-img" onerror="this.src='https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=600&q=80'">
          <button type="button" class="btn-change-prod-img" onclick="openQuickHarmonyModelImgModal('${item.id}'); event.stopPropagation();" title="Ubah Foto Model Kebaya Ini">
            📷 Ubah Foto
          </button>
          <div class="harmony-card-badges">
            <span class="badge-tag-type">${item.kebayaTypeLabel}</span>
            <span class="badge-tag-style">${item.makeupStyleLabel}</span>
          </div>
        </div>

        <!-- Detail Konten -->
        <div class="harmony-card-body">
          <h4 class="harmony-card-title">${item.title}</h4>
          
          <div class="harmony-makeup-box">
            <div class="makeup-rec-title">
              <span>💄 Rekomendasi Makeup:</span>
              <span style="margin-left:auto; font-size:0.72rem; color:var(--text-muted); font-weight:normal;">${item.harmonyScore}</span>
            </div>

            <!-- Lipstick -->
            <div class="makeup-rec-item">
              <span class="item-lbl">Lipstik:</span>
              <div class="lip-swatch-badge">
                <span class="lip-swatch-circle" style="background: ${lip.hex};"></span>
                <span style="font-weight:600;">${lip.name}</span>
                <span style="color:var(--text-muted); font-size:0.72rem;">(${lip.finish})</span>
              </div>
            </div>

            <!-- Eyeshadow -->
            <div class="makeup-rec-item">
              <span class="item-lbl">Eyeshadow:</span>
              <div class="eyeshadow-chips-row">
                ${eyeshadowDots}
              </div>
            </div>

            <!-- Complexion -->
            <div class="complexion-text">
              <b>Kulit & Blush:</b> ${item.makeupRecommendation.complexion}
            </div>
          </div>

          <!-- Stylist Tip -->
          <div class="stylist-tip-box">
            <b>Stylist Tip:</b> ${item.makeupRecommendation.stylistTip}
          </div>

          <!-- Dual Actions -->
          <div class="harmony-card-actions">
            <button class="btn btn-secondary btn-sm" onclick="tryCombinationInMixMatch('${item.topId}')">
              👗 Coba Mix & Match
            </button>
            <button class="btn btn-primary btn-sm" onclick="scrollToHarmonyMUA('${item.makeupStyle}')">
              ✨ Cari MUA Look Ini
            </button>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

function tryCombinationInMixMatch(topId) {
  let top = TOP_KEBAYAS.find(t => t.id === topId);
  if (!top) {
    const aliasMap = {
      'top-1': 'top-sage1',
      'top-2': 'top-nude1',
      'top-3': 'top-maroon1',
      'top-4': 'top-hitam1',
      'top-5': 'top-navy1',
      'top-6': 'top-rosegold1',
      'top-7': 'top-lilac1',
      'top-8': 'top-putih1'
    };
    if (aliasMap[topId]) {
      top = TOP_KEBAYAS.find(t => t.id === aliasMap[topId]);
    }
  }
  if (top) {
    selectTop(top.id);
  }
  navigateTo('mix-match');
  showToast("Membawa model kebaya ke Studio Mix & Match! 👗✨");
}

function scrollToHarmonyMUA(styleId) {
  if (styleId) {
    harmonyActiveStyle = styleId;
    document.querySelectorAll('#makeupStyleFilters .filter-pill').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('onclick')?.includes(`'${styleId}'`));
    });
    renderHarmonyMUA();
  }

  const section = document.getElementById('harmonyMuaSection');
  if (section) {
    section.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  showToast(`Menampilkan rekomendasi MUA spesialis ${styleId.toUpperCase()}! 💄`);
}

function renderHarmonyMUA() {
  const container = document.getElementById('harmonyMUAGrid');
  const heading = document.getElementById('recomMUAHeading');
  const subheading = document.getElementById('recomMUASubheading');
  const tagsContainer = document.getElementById('recomMUAFilterTags');
  if (!container) return;

  const styleObj = MAKEUP_STYLES_INFO.find(s => s.id === harmonyActiveStyle);
  const colorObj = KEBAYA_COLORS[harmonyActiveColor];

  const styleLabel = styleObj ? styleObj.name : 'Semua Gaya';
  const colorLabel = colorObj ? colorObj.name.split('(')[0].trim() : 'Semua Warna';

  if (heading) {
    heading.textContent = harmonyActiveStyle === 'all'
      ? `Rekomendasi MUA Terbaik untuk Kebaya ${colorLabel}`
      : `Rekomendasi MUA Spesialis ${styleLabel}`;
  }

  if (subheading) {
    subheading.textContent = `Sistem KAMAYA mencocokkan MUA profesional terverifikasi yang memiliki portofolio ${styleLabel} dan serasi dengan warna busana ${colorLabel}.`;
  }

  if (tagsContainer) {
    tagsContainer.innerHTML = `
      <span class="active-style-tag">💄 Gaya: ${styleLabel}</span>
      <span class="active-color-tag">🎨 Warna: ${colorLabel}</span>
      <span class="active-color-tag">👗 Model: ${harmonyActiveType === 'all' ? 'Semua Model' : 'Kebaya ' + harmonyActiveType.toUpperCase()}</span>
    `;
  }

  // Filter MUAs by style specialization
  let matchingMUAs = [...MUA_PROFILES];

  if (harmonyActiveStyle === 'softglam') {
    matchingMUAs = matchingMUAs.filter(m => 
      m.specialityTags.some(t => /softglam|wisuda|pink|korean|flawless/i.test(t)) ||
      /soft glam|wisuda|pinkish/i.test(m.bio)
    );
  } else if (harmonyActiveStyle === 'natural') {
    matchingMUAs = matchingMUAs.filter(m => 
      m.specialityTags.some(t => /natural|glassskin|korean|pelajar|fresh/i.test(t)) ||
      /natural|fresh|ringan|glass skin/i.test(m.bio)
    );
  } else if (harmonyActiveStyle === 'bold') {
    matchingMUAs = matchingMUAs.filter(m => 
      m.specialityTags.some(t => /bold|smokey|editorial|glamour/i.test(t)) ||
      /bold|smokey|mewah|glam/i.test(m.bio)
    );
  } else if (harmonyActiveStyle === 'flawless') {
    matchingMUAs = matchingMUAs.filter(m => 
      m.specialityTags.some(t => /flawless|glassskin|hd|airbrush/i.test(t)) ||
      /flawless|glass skin|tahan lama|complexion/i.test(m.bio)
    );
  } else if (harmonyActiveStyle === 'tradisional') {
    matchingMUAs = matchingMUAs.filter(m => 
      m.specialityTags.some(t => /tradisional|paes|sunda|jawa|adat/i.test(t)) ||
      /tradisional|paes|adat|sanggul/i.test(m.bio)
    );
  }

  // Fallback to top-rated profiles if too narrow
  if (matchingMUAs.length < 3) {
    matchingMUAs = MUA_PROFILES.slice(0, 6);
  } else {
    matchingMUAs.sort((a, b) => b.rating - a.rating);
    matchingMUAs = matchingMUAs.slice(0, 6);
  }

  container.innerHTML = matchingMUAs.map(mua => {
    const waText = encodeURIComponent(
      `Halo Kak ${mua.name}, saya menemukan profil Kakak lewat rekomendasi aplikasi KAMAYA untuk gaya makeup ${styleLabel} dan kebaya ${colorLabel}. Apakah slot tanggal acara saya masih tersedia?`
    );

    return `
      <div class="harmony-mua-card">
        <!-- Header Info MUA -->
        <div class="h-mua-header">
          <div style="position:relative; width:52px; height:52px; flex-shrink:0;">
            <img src="${mua.avatar}" alt="${mua.name}" class="h-mua-avatar" onerror="this.src='https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=500&q=80'">
            <button type="button" class="btn-avatar-modal-edit" onclick="openQuickMuaAvatarModal('${mua.id}')" title="Ubah Foto Wajah MUA" style="width:20px; height:20px; font-size:0.62rem; bottom:-2px; right:-2px;">
              📷
            </button>
          </div>
          <div class="h-mua-title-wrap">
            <h4 class="h-mua-name">${mua.name}</h4>
            <span class="h-mua-cat">${mua.category}</span>
            <div class="h-mua-rating">
              <span class="star">★ ${mua.rating.toFixed(1)}</span>
              <span class="reviews">(${mua.reviews} ulasan)</span>
              <span class="loc">📍 ${mua.location.split('&')[0].trim()}</span>
            </div>
          </div>
        </div>

        <!-- Spesialisasi Makeup -->
        <div class="h-mua-speciality">
          <div class="h-mua-label">💄 Spesialisasi Makeup:</div>
          <div class="h-mua-tags">
            ${mua.specialityTags.slice(0, 3).map(t => `<span class="h-spec-pill">${t}</span>`).join('')}
          </div>
        </div>

        <!-- Kisaran Harga Jasa -->
        <div class="h-mua-price-box">
          <span class="h-price-label">Kisaran Harga Jasa:</span>
          <span class="h-price-val">${mua.priceRange}</span>
        </div>

        <!-- Portofolio Makeup (3 Thumbnails) -->
        <div class="h-mua-portfolio-box">
          <span class="h-port-label">📸 Portofolio Makeup:</span>
          <div class="h-port-strip">
            <div class="h-port-thumb" style="position:relative; cursor:pointer;" onclick="openQuickMuaPortfolioModal('${mua.id}', 'soft', 1); event.stopPropagation();" title="Ganti / Lihat Portofolio Soft Glam">
              <img src="${mua.portfolios.soft}" alt="Soft Glam Look" onerror="this.src='${mua.avatar}'">
              <span class="thumb-lbl">Soft Glam ✏️</span>
            </div>
            <div class="h-port-thumb" style="position:relative; cursor:pointer;" onclick="openQuickMuaPortfolioModal('${mua.id}', 'bold', 1); event.stopPropagation();" title="Ganti / Lihat Portofolio Bold Look">
              <img src="${mua.portfolios.bold}" alt="Bold Glam Look" onerror="this.src='${mua.avatar}'">
              <span class="thumb-lbl">Bold Look ✏️</span>
            </div>
            <div class="h-port-thumb" style="position:relative; cursor:pointer;" onclick="openQuickMuaPortfolioModal('${mua.id}', 'tradisional', 1); event.stopPropagation();" title="Ganti / Lihat Portofolio Tradisional">
              <img src="${mua.portfolios.tradisional}" alt="Tradisional Look" onerror="this.src='${mua.avatar}'">
              <span class="thumb-lbl">Tradisional ✏️</span>
            </div>
          </div>
        </div>

        <!-- Tombol Lihat Detail & Tombol Pemesanan -->
        <div class="h-mua-actions">
          <button class="btn btn-secondary btn-sm" onclick="openMUAModal('${mua.id}')">
            🔍 Lihat Detail
          </button>
          <a href="https://wa.me/${mua.phone}?text=${waText}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm btn-order">
            <span>📲 Pemesanan</span>
          </a>
        </div>
      </div>
    `;
  }).join('');
}

function handleColorSelect(colorKey, isQuick = false) {
  handleHarmonyColorChange(colorKey, !isQuick);
}

function selectColorFromFooter(colorKey) {
  navigateTo('color-guide');
  handleHarmonyColorChange(colorKey, true);
}

// Render quick preview widget on Home Page
function renderQuickRecommendation(colorKey) {
  const container = document.getElementById('quickRecommendationBox');
  if (!container) return;

  if (colorKey === 'semua') {
    container.innerHTML = `
      <div style="text-align:center; padding: 1.5rem; background: var(--bg-card-soft); border-radius: 16px;">
        <p style="font-size: 0.95rem; color: var(--text-secondary); margin-bottom: 0.75rem;">
          Ingin melihat perbandingan palet semua warna kebaya sekaligus?
        </p>
        <button class="btn btn-primary btn-sm" onclick="navigateTo('color-guide')">Buka Katalog Lengkap Warna 🌈</button>
      </div>
    `;
    return;
  }

  const data = KEBAYA_COLORS[colorKey] || KEBAYA_COLORS['sage'];

  const eyeshadowHtml = data.eyeshadow.map(e => `
    <div style="display:flex; align-items:center; gap:0.4rem; background:white; padding:0.35rem 0.65rem; border-radius:999px; border:1px solid var(--border-light); font-size:0.75rem;">
      <span style="width:12px; height:12px; border-radius:50%; background:${e.hex}; border:1px solid rgba(0,0,0,0.1);"></span>
      <span style="font-weight:600;">${e.name}</span>
    </div>
  `).join('');

  const lipstickHtml = data.lipsticks.slice(0, 2).map(l => `
    <div style="display:flex; align-items:center; gap:0.5rem; background:white; padding:0.4rem 0.75rem; border-radius:10px; border:1px solid var(--border-light);">
      <span style="width:20px; height:20px; border-radius:50%; background:${l.hex}; box-shadow:0 1px 3px rgba(0,0,0,0.2);"></span>
      <div>
        <div style="font-size:0.8rem; font-weight:700;">${l.name}</div>
        <div style="font-size:0.7rem; color:var(--text-muted);">${l.finish}</div>
      </div>
    </div>
  `).join('');

  container.innerHTML = `
    <div style="display:grid; grid-template-columns: 1fr 1fr; gap:1.5rem; align-items:center; padding-top: 0.5rem;">
      <div>
        <div style="display:inline-block; font-size:0.72rem; font-weight:700; background:${data.accentColor}18; color:${data.accentColor}; padding:0.2rem 0.7rem; border-radius:999px; margin-bottom:0.4rem;">
          ✨ Look Rekomendasi: ${data.lookTitle}
        </div>
        <h4 style="font-family:var(--font-serif); font-size:1.35rem; margin-bottom:0.4rem;">${data.tagline}</h4>
        <p style="font-size:0.85rem; color:var(--text-secondary); line-height:1.5; margin-bottom:0.75rem;">${data.lookDesc}</p>
        <button class="btn-sm btn-accent" onclick="navigateTo('color-guide')">Baca Detail Lengkap & Tips ➔</button>
      </div>

      <div style="background:var(--bg-card-soft); padding:1rem; border-radius:14px; border:1px solid var(--border-light);">
        <div style="font-size:0.75rem; font-weight:700; color:var(--text-muted); text-transform:uppercase; margin-bottom:0.5rem;">Eyeshadow & Lipstik Match:</div>
        <div style="display:flex; flex-wrap:wrap; gap:0.4rem; margin-bottom:0.75rem;">
          ${eyeshadowHtml}
        </div>
        <div style="display:flex; gap:0.6rem; flex-wrap:wrap;">
          ${lipstickHtml}
        </div>
      </div>
    </div>
  `;
}

// Render full guide page
function renderMainColorGuide(colorKey) {
  const container = document.getElementById('colorGuideDisplay');
  if (!container) return;

  if (colorKey === 'semua') {
    // Render all colors sequentially
    container.innerHTML = Object.keys(KEBAYA_COLORS).map(key => buildGuideCardHtml(KEBAYA_COLORS[key])).join('');
  } else {
    const data = KEBAYA_COLORS[colorKey] || KEBAYA_COLORS['sage'];
    container.innerHTML = buildGuideCardHtml(data);
  }
}

function buildGuideCardHtml(data) {
  const eyeshadowCards = data.eyeshadow.map(item => `
    <div class="swatch-item">
      <div class="swatch-color-box" style="background-color: ${item.hex};"></div>
      <span class="swatch-name">${item.name}</span>
      <span class="swatch-code">${item.hex}</span>
      <div class="swatch-finish">${item.finish}</div>
    </div>
  `).join('');

  const lipstickCards = data.lipsticks.map(item => `
    <div class="lipstick-item">
      <div class="lipstick-color-circle" style="background-color: ${item.hex};"></div>
      <div class="lipstick-info">
        <h5>${item.name} <span style="font-size:0.72rem; font-weight:normal; color:var(--rose-primary);">(${item.finish})</span></h5>
        <p>${item.desc}</p>
      </div>
    </div>
  `).join('');

  const tipsList = data.beautyTips.map(tip => `<li>${tip}</li>`).join('');

  let moodboardBannerHtml = "";
  if (data.moodboardImg) {
    const palette8Html = data.palette8 ? data.palette8.map(p => `
      <div class="palette-chip" style="font-size:0.75rem;">
        <span class="chip-color" style="background:${p.hex};"></span>
        <span>${p.name}</span>
      </div>
    `).join('') : '';

    const typesHtml = data.kebayaTypes ? data.kebayaTypes.map(t => `
      <span class="kebaya-type-tag" style="font-size:0.75rem;">${t}</span>
    `).join('') : '';

    const stylesHtml = data.makeupStyles ? data.makeupStyles.map(s => `
      <span class="makeup-pill" style="font-size:0.75rem;">✦ ${s}</span>
    `).join('') : '';

    moodboardBannerHtml = `
      <div style="grid-column: 1 / -1; margin-bottom: 2rem; background: linear-gradient(135deg, #FFF6F5 0%, #FAEDEC 100%); border: 1.5px solid var(--border-focus); border-radius: 16px; padding: 1.5rem; box-shadow: var(--shadow-sm);">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:1rem; margin-bottom:1.25rem;">
          <div style="display:flex; align-items:center; gap:0.6rem;">
            <img src="assets/logo.jpg" alt="Kamaya Logo" style="width:34px; height:34px; border-radius:50%; object-fit:cover;">
            <div>
              <h4 style="font-family:var(--font-serif); font-size:1.35rem; margin:0; color:var(--text-primary);">Lookbook Eksklusif Soft Pink: Selaras dalam Anggun</h4>
              <span style="font-size:0.78rem; color:var(--text-muted);">Panduan Resmi Kamaya Match & Match — Klik gambar untuk memperbesar</span>
            </div>
          </div>
          <button class="btn btn-primary btn-sm" onclick="openLookbookModal()">🔍 Perbesar Moodboard</button>
        </div>

        <div style="display:grid; grid-template-columns: 320px 1fr; gap:1.5rem; align-items:center;">
          <div onclick="openLookbookModal()" style="cursor:pointer; border-radius:12px; overflow:hidden; border:2px solid white; box-shadow:var(--shadow-md);" title="Klik untuk memperbesar">
            <img src="${data.moodboardImg}" alt="Lookbook Soft Pink" style="width:100%; height:260px; object-fit:cover; object-position:top center; display:block;">
          </div>
          <div style="display:flex; flex-direction:column; gap:0.85rem;">
            <div>
              <div style="font-size:0.8rem; font-weight:700; color:var(--rose-primary); margin-bottom:0.35rem;">PALET 8 WARNA HARMONISASI:</div>
              <div style="display:flex; flex-wrap:wrap; gap:0.4rem;">${palette8Html}</div>
            </div>
            <div>
              <div style="font-size:0.8rem; font-weight:700; color:var(--rose-primary); margin-bottom:0.35rem;">PILIHAN JENIS KEBAYA:</div>
              <div style="display:flex; flex-wrap:wrap; gap:0.35rem;">${typesHtml}</div>
            </div>
            <div>
              <div style="font-size:0.8rem; font-weight:700; color:var(--rose-primary); margin-bottom:0.35rem;">TEMA MAKE UP LOOK:</div>
              <div style="display:flex; flex-wrap:wrap; gap:0.35rem;">${stylesHtml}</div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  return `
    <div class="color-guide-card" id="guide-${data.key}">
      <div class="guide-card-header" style="background: ${data.headerBg};">
        <div>
          <span style="font-size:0.78rem; text-transform:uppercase; letter-spacing:1px; background:rgba(255,255,255,0.2); padding:0.2rem 0.7rem; border-radius:999px;">
            Palet Harmoni Kebaya
          </span>
          <h3 style="margin-top:0.4rem;">${data.name}</h3>
          <p>${data.lookTitle} — ${data.tagline}</p>
        </div>
        <div>
          <button class="btn btn-secondary btn-sm" onclick="navigateTo('mix-match')" style="border-radius:999px;">
            👗 Coba di Mix & Match
          </button>
        </div>
      </div>

      <div class="guide-card-body">
        ${moodboardBannerHtml}

        <!-- Kolom Kiri: Palet Makeup -->
        <div>
          <h4 class="guide-subhead">
            <span>🎨 Rekomendasi Warna Eyeshadow</span>
          </h4>
          <div class="palette-swatches-grid">
            ${eyeshadowCards}
          </div>

          <h4 class="guide-subhead" style="margin-top:1.5rem;">
            <span>💄 Rekomendasi Shade Lipstik</span>
          </h4>
          <div class="lipstick-list">
            ${lipstickCards}
          </div>
        </div>

        <!-- Kolom Kanan: Karakter Look & Tips Kecantikan -->
        <div>
          <h4 class="guide-subhead">
            <span>✨ Karakter & Kesan Tampilan</span>
          </h4>
          <p style="font-size:0.92rem; color:var(--text-secondary); line-height:1.7; margin-bottom:1.5rem;">
            ${data.lookDesc}
          </p>

          <div class="beauty-tips-box">
            <h4>💡 Tips Kecantikan & Tata Rias:</h4>
            <ul class="tips-list">
              ${tipsList}
            </ul>
          </div>

          <div style="margin-top: 1.75rem; padding: 1.25rem; background: var(--bg-card-soft); border-radius: 14px; border: 1px dashed var(--border-focus); display:flex; justify-content:space-between; align-items:center;">
            <div>
              <div style="font-size:0.85rem; font-weight:700;">Butuh makeup look seperti ini?</div>
              <div style="font-size:0.78rem; color:var(--text-muted);">MUA kami siap merias untuk wisuda & pesta.</div>
            </div>
            <button class="btn btn-primary btn-sm" onclick="navigateTo('mua')">Cari MUA Look Ini</button>
          </div>
        </div>
      </div>
    </div>
  `;
}

// ==========================================
// 7. MIX & MATCH KEBAYA & ROK ENGINE (HALAMAN 3)
// ==========================================
let activeMixMatchConcept = 'all'; // 'all' | 'soft' | 'elegan' | 'klasik' | 'modern'
let activeMixMatchKebayaColor = 'softpink';
let activeMixMatchKebayaModel = 'all';
let activeMixMatchShopFilter = 'all'; // 'all' | 'matching' | 'kebaya' | 'rok'

function initMixMatchWardrobe() {
  loadSavedWardrobeItems();
  renderKebayaColorSwatches();
  renderKebayaModelChips();
  renderRecommendedSkirtColors();
  renderWardrobeTopList();
  renderWardrobeBottomList();
  renderMixMatchShopProducts('all');
  updateMixMatchPreview();
}

// 1. Render Pilihan Warna Kebaya
function renderKebayaColorSwatches() {
  const container = document.getElementById('kebayaColorSwatchesGrid');
  if (!container) return;

  container.innerHTML = MM_KEBAYA_COLORS.map(c => `
    <button class="color-swatch-chip ${c.key === activeMixMatchKebayaColor ? 'active' : ''}" 
            onclick="selectKebayaColor('${c.key}')" 
            title="${c.label}">
      <span class="swatch-color-circle" style="background:${c.hex};"></span>
      <span class="swatch-name">${c.label}</span>
      ${c.badge ? `<span class="swatch-tag">${c.badge}</span>` : ''}
    </button>
  `).join('');
}

// 2. Render Pilihan Model Kebaya
function renderKebayaModelChips() {
  const container = document.getElementById('kebayaModelChipsScroll');
  if (!container) return;

  container.innerHTML = KEBAYA_MODELS.map(m => `
    <button class="model-chip-btn ${m.key === activeMixMatchKebayaModel ? 'active' : ''}" 
            onclick="selectKebayaModel('${m.key}', this)">
      <span class="model-icon">${m.icon}</span>
      <span>${m.label}</span>
    </button>
  `).join('');
}

// 3. Render Rekomendasi Warna Rok yang Serasi (Berdasarkan Warna Kebaya & Konsep)
function renderRecommendedSkirtColors() {
  const container = document.getElementById('recommendedSkirtColorsList');
  const descEl = document.getElementById('rokRecommendationDesc');
  if (!container) return;

  const rules = COLOR_MATCHING_RULES[activeMixMatchKebayaColor] || COLOR_MATCHING_RULES['softpink'];
  let list = rules.recommendedSkirts;

  // Filter by concept if not 'all'
  if (activeMixMatchConcept !== 'all') {
    const conceptFiltered = list.filter(item => item.concept === activeMixMatchConcept);
    if (conceptFiltered.length > 0) {
      list = conceptFiltered;
    }
  }

  const activeKebayaObj = MM_KEBAYA_COLORS.find(c => c.key === activeMixMatchKebayaColor);
  const kebayaName = activeKebayaObj ? activeKebayaObj.label : "Kebaya Terpilih";

  if (descEl) {
    descEl.innerHTML = `Berdasarkan kebaya <b>${kebayaName}</b> ${activeMixMatchConcept !== 'all' ? `(Konsep: <b>${activeMixMatchConcept.toUpperCase()}</b>)` : ''}, berikut warna rok paling serasi. <b>Klik warna di bawah untuk langsung mencoba rok:</b>`;
  }

  container.innerHTML = list.map(item => `
    <button class="rec-skirt-color-chip ${currentSelectedBottom && currentSelectedBottom.colorGroup === item.colorGroup ? 'active' : ''}" 
            onclick="selectRecommendedSkirtColor('${item.colorGroup}')">
      <span class="rec-color-dot" style="background:${item.colorHex};"></span>
      <div class="rec-color-info">
        <div class="rec-color-title-row">
          <span class="rec-color-name">Rok ${item.name}</span>
          <span class="rec-badge-tag">${item.tag}</span>
        </div>
        <p class="rec-color-reason">${item.reason}</p>
      </div>
    </button>
  `).join('');
}

// Handlers for Selectors
function selectKebayaColor(colorKey) {
  activeMixMatchKebayaColor = colorKey;
  renderKebayaColorSwatches();
  renderRecommendedSkirtColors();

  // Find top matching this color and model
  let match = TOP_KEBAYAS.find(t => t.colorFamily === colorKey && (activeMixMatchKebayaModel === 'all' || t.cutKey === activeMixMatchKebayaModel));
  if (!match) {
    match = TOP_KEBAYAS.find(t => t.colorFamily === colorKey);
  }
  if (match) {
    selectTop(match.id);
  }

  // Also auto-select best matching skirt for this kebaya color
  const rules = COLOR_MATCHING_RULES[colorKey];
  if (rules && rules.recommendedSkirts && rules.recommendedSkirts.length > 0) {
    const bestSkirtColorGroup = rules.recommendedSkirts[0].colorGroup;
    const matchingBottom = BOTTOM_BATIKS.find(b => b.colorGroup === bestSkirtColorGroup);
    if (matchingBottom) {
      selectBottom(matchingBottom.id);
    }
  }

  renderWardrobeTopList();
  renderWardrobeBottomList();
  if (activeMixMatchShopFilter === 'matching') {
    renderMixMatchShopProducts('matching');
  }
}

function selectKebayaModel(modelKey, btnEl) {
  activeMixMatchKebayaModel = modelKey;
  document.querySelectorAll('#kebayaModelChipsScroll .model-chip-btn').forEach(b => b.classList.remove('active'));
  if (btnEl) btnEl.classList.add('active');

  // Try to find top matching this model
  if (modelKey !== 'all') {
    const match = TOP_KEBAYAS.find(t => t.cutKey === modelKey && t.colorFamily === activeMixMatchKebayaColor) 
               || TOP_KEBAYAS.find(t => t.cutKey === modelKey);
    if (match) {
      selectTop(match.id);
    }
  }

  renderWardrobeTopList();
}

function filterByConcept(conceptKey, btnEl) {
  activeMixMatchConcept = conceptKey;
  document.querySelectorAll('#conceptFilterTabs .concept-tab-btn').forEach(b => b.classList.remove('active'));
  if (btnEl) btnEl.classList.add('active');

  // If concept is not 'all', try finding a top that matches this concept
  if (conceptKey !== 'all') {
    const matchingTop = TOP_KEBAYAS.find(t => t.concepts && t.concepts.includes(conceptKey) && t.colorFamily === activeMixMatchKebayaColor)
                     || TOP_KEBAYAS.find(t => t.concepts && t.concepts.includes(conceptKey));
    if (matchingTop) {
      currentSelectedTop = matchingTop;
      activeMixMatchKebayaColor = matchingTop.colorFamily;
      renderKebayaColorSwatches();
    }

    const matchingBottom = BOTTOM_BATIKS.find(b => b.concepts && b.concepts.includes(conceptKey));
    if (matchingBottom) {
      currentSelectedBottom = matchingBottom;
    }
  }

  renderRecommendedSkirtColors();
  renderWardrobeTopList();
  renderWardrobeBottomList();
  updateMixMatchPreview();
  showToast(`Menampilkan rekomendasi konsep: ${conceptKey.toUpperCase()} ✨`);
}

function applyMixMatchPreset(topColorFamily, bottomColorGroup) {
  document.querySelectorAll('.preset-pill-btn').forEach(b => b.classList.remove('active-preset'));

  // Find top matching topColorFamily
  const foundTop = TOP_KEBAYAS.find(t => t.colorFamily === topColorFamily) || TOP_KEBAYAS[0];
  // Find bottom matching bottomColorGroup
  const foundBottom = BOTTOM_BATIKS.find(b => b.colorGroup === bottomColorGroup) || BOTTOM_BATIKS[0];

  activeMixMatchKebayaColor = topColorFamily;
  currentSelectedTop = foundTop;
  currentSelectedBottom = foundBottom;

  // Highlight active preset button if matches
  if (topColorFamily === 'softpink') {
    document.getElementById('preset-dustypink')?.classList.add('active-preset');
  } else if (topColorFamily === 'sage') {
    document.getElementById('preset-sage')?.classList.add('active-preset');
  } else if (topColorFamily === 'navy') {
    document.getElementById('preset-navy')?.classList.add('active-preset');
  } else if (topColorFamily === 'maroon') {
    document.getElementById('preset-maroon')?.classList.add('active-preset');
  }

  renderKebayaColorSwatches();
  renderRecommendedSkirtColors();
  renderWardrobeTopList();
  renderWardrobeBottomList();
  updateMixMatchPreview();

  if (activeMixMatchShopFilter === 'matching') {
    renderMixMatchShopProducts('matching');
  }

  showToast(`Paduan Aktif: ${foundTop.title} + ${foundBottom.title} ✨`);
}

function selectRecommendedSkirtColor(colorGroup) {
  const match = BOTTOM_BATIKS.find(b => b.colorGroup === colorGroup);
  if (match) {
    selectBottom(match.id);
    renderRecommendedSkirtColors();
    showToast(`Memilih ${match.title} (${match.colorLabel}) ✨`);
  }
}

// 4. Render Wardrobe Lists
function renderWardrobeTopList() {
  const topList = document.getElementById('topItemsList');
  const countPill = document.getElementById('topCountPill');
  if (!topList) return;

  let filtered = TOP_KEBAYAS;
  if (activeMixMatchConcept !== 'all') {
    filtered = filtered.filter(t => t.concepts && t.concepts.includes(activeMixMatchConcept));
  }
  if (activeMixMatchKebayaModel !== 'all') {
    filtered = filtered.filter(t => t.cutKey === activeMixMatchKebayaModel);
  }

  if (countPill) countPill.textContent = `${filtered.length} Pilihan`;

  if (filtered.length === 0) {
    topList.innerHTML = `
      <div style="text-align:center; padding:2rem; color:var(--text-muted);">
        <p>Tidak ada atasan kebaya pada filter ini.</p>
        <button class="btn btn-secondary btn-sm" onclick="selectKebayaModel('all'); filterByConcept('all');">Reset Filter</button>
      </div>
    `;
    return;
  }

  topList.innerHTML = filtered.map(item => `
    <div class="wardrobe-item-card ${item.id === currentSelectedTop.id ? 'selected' : ''}" 
         id="card-${item.id}" 
         onclick="selectTop('${item.id}')">
      <div class="item-check-badge">✓</div>
      <div class="wardrobe-thumb-box" style="position:relative;">
        <img src="${item.img}" alt="${item.title}" onerror="this.src='https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=500&q=80'">
        <button type="button" class="btn-change-prod-img" onclick="openQuickWardrobeImgModal('top', '${item.id}'); event.stopPropagation();" title="Ubah Foto Atasan Kebaya Ini">
          📷 Ubah Foto
        </button>
      </div>
      <div class="item-title">${item.title}</div>
      <div class="item-meta">
        <span class="color-swatch-pill">
          <span class="swatch-circle" style="background:${item.colorHex};"></span>
          ${item.colorLabel}
        </span>
        <span class="item-cut-badge">${item.cut}</span>
      </div>
    </div>
  `).join('');
}

function renderWardrobeBottomList() {
  const bottomList = document.getElementById('bottomItemsList');
  const countPill = document.getElementById('bottomCountPill');
  if (!bottomList) return;

  let filtered = BOTTOM_BATIKS;
  if (activeMixMatchConcept !== 'all') {
    const conceptFiltered = filtered.filter(b => b.concepts && b.concepts.includes(activeMixMatchConcept));
    if (conceptFiltered.length > 0) {
      filtered = conceptFiltered;
    }
  }

  if (countPill) countPill.textContent = `${filtered.length} Pilihan`;

  bottomList.innerHTML = filtered.map(item => `
    <div class="wardrobe-item-card ${item.id === currentSelectedBottom.id ? 'selected' : ''}" 
         id="card-${item.id}" 
         onclick="selectBottom('${item.id}')">
      <div class="item-check-badge">✓</div>
      <div class="wardrobe-thumb-box" style="position:relative;">
        <img src="${item.img}" alt="${item.title}" onerror="this.src='https://images.unsplash.com/photo-1607083206869-4c7672e72a8a?auto=format&fit=crop&w=500&q=80'">
        <button type="button" class="btn-change-prod-img" onclick="openQuickWardrobeImgModal('bottom', '${item.id}'); event.stopPropagation();" title="Ubah Foto Kain / Rok Ini">
          📷 Ubah Foto
        </button>
      </div>
      <div class="item-title">${item.title}</div>
      <div class="item-meta">
        <span class="color-swatch-pill">
          <span class="swatch-circle" style="background:${item.colorHex};"></span>
          ${item.colorLabel || item.motif}
        </span>
        <span class="item-cut-badge">${item.motif}</span>
      </div>
    </div>
  `).join('');
}

function selectTop(id) {
  const found = TOP_KEBAYAS.find(t => t.id === id);
  if (!found) return;

  currentSelectedTop = found;
  activeMixMatchKebayaColor = found.colorFamily;

  renderKebayaColorSwatches();
  renderRecommendedSkirtColors();

  document.querySelectorAll('#topItemsList .wardrobe-item-card').forEach(el => {
    el.classList.remove('selected');
  });
  const card = document.getElementById(`card-${id}`);
  if (card) card.classList.add('selected');

  updateMixMatchPreview();
  if (activeMixMatchShopFilter === 'matching') {
    renderMixMatchShopProducts('matching');
  }
}

function selectBottom(id) {
  const found = BOTTOM_BATIKS.find(b => b.id === id);
  if (!found) return;

  currentSelectedBottom = found;

  document.querySelectorAll('#bottomItemsList .wardrobe-item-card').forEach(el => {
    el.classList.remove('selected');
  });
  const card = document.getElementById(`card-${id}`);
  if (card) card.classList.add('selected');

  renderRecommendedSkirtColors();
  updateMixMatchPreview();
  if (activeMixMatchShopFilter === 'matching') {
    renderMixMatchShopProducts('matching');
  }
}

function updateMixMatchPreview() {
  // Update Top preview card
  const topImg = document.getElementById('topPreviewImg');
  const topTitle = document.getElementById('topPreviewTitle');
  const topColor = document.getElementById('topPreviewColor');
  const topCutTag = document.getElementById('topPreviewCutTag');
  const topDot = document.getElementById('topColorDotIndicator');
  const duoTopDot = document.getElementById('duoTopDot');

  if (currentSelectedTop) {
    if (topImg) topImg.src = currentSelectedTop.img;
    if (topTitle) topTitle.textContent = currentSelectedTop.title;
    if (topColor) topColor.textContent = `${currentSelectedTop.cut} • ${currentSelectedTop.colorLabel}`;
    if (topCutTag) topCutTag.textContent = currentSelectedTop.cut;
    if (topDot) topDot.style.background = currentSelectedTop.colorHex;
    if (duoTopDot) duoTopDot.style.background = currentSelectedTop.colorHex;
  }

  // Update Bottom preview card
  const botImg = document.getElementById('bottomPreviewImg');
  const botTitle = document.getElementById('bottomPreviewTitle');
  const botColor = document.getElementById('bottomPreviewColor');
  const botMotifTag = document.getElementById('bottomPreviewMotifTag');
  const botDot = document.getElementById('bottomColorDotIndicator');
  const duoBottomDot = document.getElementById('duoBottomDot');

  if (currentSelectedBottom) {
    if (botImg) botImg.src = currentSelectedBottom.img;
    if (botTitle) botTitle.textContent = currentSelectedBottom.title;
    if (botColor) botColor.textContent = `${currentSelectedBottom.colorLabel || currentSelectedBottom.colorGroup} • ${currentSelectedBottom.motif}`;
    if (botMotifTag) botMotifTag.textContent = currentSelectedBottom.motif;
    if (botDot) botDot.style.background = currentSelectedBottom.colorHex;
    if (duoBottomDot) duoBottomDot.style.background = currentSelectedBottom.colorHex;
  }

  // Update Virtual Model Fitting
  const modelWearTop = document.getElementById('modelWearTopTitle');
  const modelWearBottom = document.getElementById('modelWearBottomTitle');
  const modelVisualGlow = document.getElementById('modelVisualGlow');

  if (modelWearTop && currentSelectedTop) {
    modelWearTop.textContent = currentSelectedTop.title;
  }
  if (modelWearBottom && currentSelectedBottom) {
    modelWearBottom.textContent = currentSelectedBottom.title;
  }
  if (modelVisualGlow && currentSelectedTop) {
    modelVisualGlow.style.background = `radial-gradient(circle at 50% 30%, ${currentSelectedTop.colorHex}35 0%, transparent 70%)`;
  }

  // Calculate Harmony & Stylist Detailed Rationale
  evaluatePairHarmony(currentSelectedTop, currentSelectedBottom);
}

function evaluatePairHarmony(top, bottom) {
  const badgeScore = document.getElementById('matchScoreBadge');
  const connectorBadge = document.getElementById('connectorHarmonyBadge');
  const rationaleHeading = document.getElementById('rationaleHeading');
  const rationaleLead = document.getElementById('rationaleLead');
  const rationaleTheory = document.getElementById('rationaleTheory');
  const rationaleMood = document.getElementById('rationaleMood');
  const rationaleOccasions = document.getElementById('rationaleOccasions');
  const rationaleAccessories = document.getElementById('rationaleAccessories');
  const stylistTags = document.getElementById('stylistTags');

  let score = 95;
  let level = "Sangat Harmonis";
  let heading = `Mengapa Perpaduan ${top.colorLabel} & ${bottom.title} Sangat Cocok?`;
  let lead = `Perpaduan warna antara kebaya ${top.colorLabel} dan rok ${bottom.title} menciptakan keselarasan visual yang elegan dan berkarakter.`;
  let theory = `Kombinasi antara warna kebaya ${top.colorLabel} dan rona kain bawahan ${bottom.colorLabel || bottom.motif} menghasilkan kontras yang proporsional, menjaga keseimbangan antara bagian atas tubuh yang berornamen dan bagian bawah yang bertekstur.`;
  let mood = `Memancarkan kesan anggun, rapi, dan percaya diri. Siluet tubuh terlihat seimbang dan fotogenik di berbagai sudut pemotretan.`;
  let occasions = `Sangat pas untuk acara wisuda kelulusan, menghadiri pesta pernikahan (kondangan), resepsi keluarga, dan sesi foto studio formal.`;
  let accessories = `Padukan dengan kerudung/pashmina bernuansa netral senada, bros dada bersepuh emas atau perak halus, serta sepatu pointed heels berona nude/champagne.`;
  let tags = ["#MixMatchKamaya", "#KombinasiSerasi", "#InspirasiKebaya", "#WisudaModern"];

  const topFam = top.colorFamily;
  const botGrp = bottom.colorGroup;

  // 1. KEBAYA DUSTY PINK / SOFT PINK + ROK CHAMPAGNE / CREAM
  if ((topFam === 'softpink' || topFam === 'rosegold') && (botGrp === 'champagne' || botGrp === 'cream')) {
    score = 99;
    level = "Selaras dalam Anggun (Signature Kamaya!)";
    heading = `Mengapa Perpaduan Kebaya Dusty Pink & Rok ${bottom.colorLabel || 'Champagne / Cream'} Sangat Cocok?`;
    lead = `Perpaduan warna analog lembut yang memancarkan feminitas tingkat tinggi, kelembutan, dan keanggunan berkelas tanpa kontras yang menusuk.`;
    theory = `Dusty pink memiliki saturasi rose yang lembut dan tenang. Ketika dipadukan dengan kilau champagne atau kelembutan cream, tercipta harmoni analog hangat (warm analogous harmony). Rona champagne bertindak sebagai kanvas netral bercahaya yang mengangkat taburan payet mutiara pada kebaya, sementara warna cream memberikan transisi lembut yang membuat kulit tampak lebih cerah dan segar.`;
    mood = `Menciptakan kesan manis, feminin, anggun, dan <i>effortlessly classy</i>. Sangat fotogenik di bawah pencahayaan alami maupun lampu sorot gedung, serta memancarkan aura youthful elegance.`;
    occasions = `Sangat direkomendasikan untuk prosesi <b>Wisuda Sarjana</b>, acara <b>Lamaran / Pertunangan (Engagement)</b>, foto prewedding estetik, dan resepsi pesta pernikahan siang hari.`;
    accessories = `Gunakan hijab pashmina satin/paris warna cream champagne, bros dada bernuansa rose gold atau mutiara air tawar, sepatu heels pointed-toe nude champagne, dan tas clutch berornamen manik mutiara.`;
    tags = ["#SignatureKamaya", "#DustyPinkLook", "#ChampagneSkirt", "#WisudaAnggun", "#SoftGlam"];
  }
  // 2. KEBAYA SAGE GREEN + ROK GOLD / BEIGE
  else if (topFam === 'sage' && (botGrp === 'gold' || botGrp === 'beige' || botGrp === 'cream')) {
    score = 98;
    level = "Harmoni Alam Organik (Perfect Match!)";
    heading = `Mengapa Perpaduan Kebaya Sage Green & Rok ${bottom.colorLabel || 'Gold / Beige'} Sangat Cocok?`;
    lead = `Harmoni rona alam organik yang sejuk dan menenangkan berpadu sentuhan kehangatan mewah nan ningrat.`;
    theory = `Sage green mewakili rona earthy tone sejuk dengan undertone abu-abu kehijauan yang adem. Dipadukan dengan rok songket berbenang emas (gold) atau tenun plisket beige, tercipta keseimbangan suhu warna (temperature balance) sempurna antara nuansa dingin alamiah dan pantulan hangat kilau keemasan. Warna tidak saling bertabrakan, melainkan saling memperkuat kemewahannya.`;
    mood = `Memberikan kesan segar, menyejukkan pandangan, ningrat, dan berdaya pikat alami (organic luxury). Sangat disukai generasi muda karena memancarkan aura 'clean girl aesthetic' yang bersahaja namun tetap berkelas.`;
    occasions = `Sangat cocok untuk <b>Wisuda Formal</b>, Prosesi <b>Akad Nikah</b> berkonsep rustic/garden, Lamaran adat keluarga, dan perayaan pesta semi-outdoor.`;
    accessories = `Pashmina paris warna beige oat atau nude olive, bros kutubaru model lempeng emas bakar (antique gold), selop tenun senada, serta anting mutiara minimalis.`;
    tags = ["#SageGreenKebaya", "#GoldSongket", "#EarthyVibes", "#WisudaFavorit", "#NaturalLuxury"];
  }
  // 3. KEBAYA NAVY + ROK SILVER / ABU-ABU
  else if (topFam === 'navy' && (botGrp === 'silver' || botGrp === 'abu')) {
    score = 98;
    level = "Cool Tone Aristocrat (Royal Sleek!)";
    heading = `Mengapa Perpaduan Kebaya Navy & Rok ${bottom.colorLabel || 'Silver / Abu-abu'} Sangat Cocok?`;
    lead = `Harmoni kontras monokromatis dingin berkelas bangsawan yang memancarkan ketegasan, kecerdasan, dan wibawa modern.`;
    theory = `Navy blue adalah warna gelap royal yang kaya saturasi, melambangkan kematangan dan integritas. Ketika disandingkan dengan rok songket perak (silver metalik) atau abu-abu mutiara, timbul kontras monokromatik dingin (cool tone high-contrast harmony). Kilau benang perak memecah kepekatan navy tanpa mengurangi kewibawaannya, menghasilkan gradasi tajam yang sangat memukau di lensa kamera.`;
    mood = `Memancarkan aura cerdas, percaya diri, berkharisma tinggi, dan berdaya pikat ningrat kontemporer (modern aristocracy). Memberikan siluet tubuh yang tampak lebih ramping dan semampai.`;
    occasions = `Sangat ideal untuk <b>Wisuda Universitas Formal</b>, Resepsi Pesta Malam (Evening Gala), Pelantikan Pejabat/Organisasi, dan Sesi Foto Studio Berlatar Dramatis.`;
    accessories = `Bros dada bertatahkan kristal zirkonia silver berkilau, sepatu pump heels perak metalik, clutch bag hardcase perak, dan riasan lipstik rona berry plum atau classic red.`;
    tags = ["#NavyBlueModern", "#SilverSongket", "#RoyalAristocrat", "#WisudaFormal", "#BoldElegance"];
  }
  // 4. KEBAYA MAROON + ROK HITAM / CHAMPAGNE
  else if (topFam === 'maroon' && (botGrp === 'hitam' || botGrp === 'champagne' || botGrp === 'gold')) {
    score = 99;
    level = "Regal Grandeur (Bangsawan Abadi!)";
    heading = `Mengapa Perpaduan Kebaya Maroon & Rok ${bottom.colorLabel || 'Hitam / Champagne'} Sangat Cocok?`;
    lead = `Harmoni kontras dramatis abadi yang menyatukan keberanian warna darah bangsawan dengan kemegahan klasik dan glamor.`;
    theory = `Warna maroon (merah marun) melambangkan keagungan, keberanian, dan kehormatan luhur. Bila dipadukan dengan kain batik sogan hitam pekat, tercipta paduan klasik abadi (timeless royal classic) yang sarat pakem budaya Jawa ningrat. Sedangkan bila dipadukan dengan rok champagne, warna champagne menjadi kanvas terang yang menyala kontras, menonjolkan kilau beludru atau brokat maroon pada bagian atas secara dramatis.`;
    mood = `Menciptakan impresi agung, megah, percaya diri tinggi, dan tidak mudah terlupakan. Auranya sangat berwibawa dan anggun mempesona dalam setiap pergerakan.`;
    occasions = `Sempurna untuk <b>Resepsi Pernikahan Malam Hari (Kondangan Formal)</b>, Acara Adat Besar, Malam Penganugerahan / Gala Dinner, dan Foto Keluarga Adat Resmi.`;
    accessories = `Bros susun tiga bertatahkan permata merah delima (ruby) atau emas klasik, kerudung paris marun gelap atau hitam pekat, serta lipstik bold maroon red yang memikat.`;
    tags = ["#MaroonVelvet", "#BatikSoganHitam", "#RegalGrandeur", "#PernikahanAdat", "#BangsawanJawa"];
  }
  // 5. KEBAYA HITAM + ROK EMAS PRADA / SOGAN
  else if (topFam === 'hitam') {
    score = 97;
    level = "Timeless Classic & Bold Charisma";
    heading = `Mengapa Perpaduan Kebaya Hitam & Rok ${bottom.colorLabel} Sangat Cocok?`;
    lead = `Simbol ketegasan dan kharisma sejati yang selalu relevan melintasi zaman.`;
    theory = `Hitam adalah warna netral mutlak dengan kontras tertinggi. Dipadukan dengan aksen emas prada atau batik sogan klasik, warna hitam membingkai motif kain bawahan sehingga guratan ornamen tradisional tampil sangat bercahaya.`;
    mood = `Kharismatik, misterius, berwibawa, dan sangat ramping di badan.`;
    occasions = `Kondangan malam, gala dinner resmi, konser gamelan, dan perhelatan budaya.`;
    accessories = `Bros emas keraton susun tiga, tas tangan beludru hitam berhias sulam emas, dan lipstik red bold.`;
    tags = ["#KebayaHitam", "#BatikPrada", "#TimelessClassic", "#Kharismatik"];
  }
  // 6. KEBAYA NUDE + ROK CHAMPAGNE / COKELAT
  else if (topFam === 'nude') {
    score = 96;
    level = "Soft Feminine & Clean Aesthetic";
    heading = `Mengapa Perpaduan Kebaya Nude & Rok ${bottom.colorLabel} Sangat Cocok?`;
    lead = `Kemurnian warna bumi yang lembut, hangat, dan menenangkan jiwa.`;
    theory = `Warna nude berpadu serasi dengan champagne atau cokelat parang menghasilkan palet monokromatis hangat yang senada tanpa benturan kontras warna.`;
    mood = `Bersih, tenang, feminin, dan elegan tanpa bersuara keras.`;
    occasions = `Prosesi siraman, lamaran kekeluargaan, foto studio prewedding, dan wisuda sarjana.`;
    accessories = `Anting mutiara air tawar, heels nude, dan kerudung warna pasir gandum.`;
    tags = ["#NudeChampagne", "#CleanGirlAesthetic", "#Siraman", "#SoftLook"];
  }

  // Update UI Elements
  if (badgeScore) {
    badgeScore.innerHTML = `
      <span class="score-icon">✨</span>
      <span class="score-text">Kecocokan: ${score}% (${level})</span>
    `;
  }

  if (connectorBadge) {
    connectorBadge.textContent = `${score}% Serasi`;
  }

  if (rationaleHeading) rationaleHeading.textContent = heading;
  if (rationaleLead) rationaleLead.textContent = lead;
  if (rationaleTheory) rationaleTheory.textContent = theory;
  if (rationaleMood) rationaleMood.innerHTML = mood;
  if (rationaleOccasions) rationaleOccasions.innerHTML = occasions;
  if (rationaleAccessories) rationaleAccessories.textContent = accessories;

  if (stylistTags) {
    stylistTags.innerHTML = tags.map(t => `<span class="tag-pill">${t}</span>`).join('');
  }
}

function resetMixMatch() {
  activeMixMatchConcept = 'all';
  activeMixMatchKebayaColor = 'softpink';
  activeMixMatchKebayaModel = 'all';

  document.querySelectorAll('#conceptFilterTabs .concept-tab-btn').forEach(b => {
    b.classList.toggle('active', b.dataset.concept === 'all');
  });

  selectTop(TOP_KEBAYAS[0].id);
  selectBottom(BOTTOM_BATIKS[0].id);
  renderKebayaColorSwatches();
  renderKebayaModelChips();
  renderRecommendedSkirtColors();
  renderWardrobeTopList();
  renderWardrobeBottomList();
  renderMixMatchShopProducts('all');
  showToast("Studio Mix & Match telah di-reset ke rekomendasi awal (Signature Soft Pink).");
}

function quickRandomMatch() {
  const randTop = TOP_KEBAYAS[Math.floor(Math.random() * TOP_KEBAYAS.length)];
  const randBot = BOTTOM_BATIKS[Math.floor(Math.random() * BOTTOM_BATIKS.length)];

  activeMixMatchKebayaColor = randTop.colorFamily;
  selectTop(randTop.id);
  selectBottom(randBot.id);
  renderKebayaColorSwatches();
  renderRecommendedSkirtColors();
  navigateTo('mix-match');
  showToast(`Paduan Acak: ${randTop.title} + ${randBot.title} ✨`);
}

function saveCombination() {
  showToast(`❤️ Look tersimpan: "${currentSelectedTop.title} + ${currentSelectedBottom.title}"`);
}

// ==========================================
// 8. SHOP PRODUCTS CONTROLLER (HALAMAN MIX & MATCH)
// (Dilengkapi Nama Marketplace, Foto, Nama, Warna, Harga, Tombol Shopee & TikTok Shop)
// ==========================================
function renderMixMatchShopProducts(filterCategory = 'all') {
  const container = document.getElementById('mixMatchShopProductsGrid');
  if (!container) return;

  activeMixMatchShopFilter = filterCategory;

  let filtered = MIXMATCH_ONLINE_PRODUCTS;
  if (filterCategory === 'kebaya') {
    filtered = MIXMATCH_ONLINE_PRODUCTS.filter(p => p.category === 'kebaya');
  } else if (filterCategory === 'rok') {
    filtered = MIXMATCH_ONLINE_PRODUCTS.filter(p => p.category === 'rok');
  } else if (filterCategory === 'makeup' || filterCategory === 'aksesoris') {
    filtered = MIXMATCH_ONLINE_PRODUCTS.filter(p => p.category === 'makeup' || p.category === 'aksesoris');
  } else if (filterCategory === 'matching') {
    // Show products matching active top or bottom color
    const activeTopColor = currentSelectedTop.colorFamily;
    const activeBottomColor = currentSelectedBottom.colorGroup;
    filtered = MIXMATCH_ONLINE_PRODUCTS.filter(p => 
      p.colorFamily === activeTopColor || 
      p.colorFamily === activeBottomColor || 
      p.color.toLowerCase().includes(activeTopColor) ||
      p.color.toLowerCase().includes(activeBottomColor)
    );
    if (filtered.length === 0) filtered = MIXMATCH_ONLINE_PRODUCTS;
  }

  if (filtered.length === 0) {
    let catMsg = 'produk';
    if (filterCategory === 'kebaya') catMsg = 'kebaya modern';
    else if (filterCategory === 'rok') catMsg = 'kain & rok';
    else if (filterCategory === 'makeup') catMsg = 'makeup';

    container.innerHTML = `
      <div class="shop-empty-state" style="grid-column: 1 / -1; text-align: center; padding: 3rem 1.5rem; background: var(--bg-card-soft, #FFF9F8); border-radius: 16px; border: 1.5px dashed var(--border-focus, #E8C2C0); margin: 1rem 0;">
        <span style="font-size: 2.5rem; display: block; margin-bottom: 0.5rem;">🛍️</span>
        <h4 style="font-family: var(--font-serif); font-size: 1.25rem; color: var(--text-primary); margin-bottom: 0.4rem;">
          Produk Belum Tersedia
        </h4>
        <p style="font-size: 0.88rem; color: var(--text-secondary); max-width: 440px; margin: 0 auto 1rem;">
          Belum ada produk ${catMsg} pada kategori ini. Silakan pilih kategori lain atau reset filter.
        </p>
        <button type="button" class="btn btn-primary btn-sm" onclick="filterMixMatchShopCategory('all', null)">
          Lihat Semua Koleksi
        </button>
      </div>
    `;
    return;
  }

  container.innerHTML = filtered.map(p => {
    const discountPercent = Math.round(((p.originalPrice - p.price) / p.originalPrice) * 100);
    return `
      <div class="shop-product-card mixmatch-product-card" onclick="window.open('${p.shopeeUrl}', '_blank');" title="Klik untuk belanja langsung di Shopee" style="cursor:pointer;">
        <div class="product-img-wrap" style="position:relative;">
          <img src="${p.img}" alt="${p.name}" class="product-img" onerror="this.src='https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=500&q=80'">
          <span class="product-platform-badge">🛍️ ${p.marketplace}</span>
          <span class="product-discount-tag">-${discountPercent}%</span>
          <button type="button" class="btn-change-prod-img" onclick="openQuickProductImgModal('${p.id}'); event.stopPropagation();" title="Ubah Gambar Produk Ini">
            📷 Ubah Foto
          </button>
        </div>
        <div class="product-info">
          <div class="product-badges-row">
            <span class="product-color-badge">🎨 Warna: <b>${p.color}</b></span>
            <span class="product-cat-mini">${p.categoryLabel}</span>
          </div>
          <span class="product-store">🏢 ${p.store}</span>
          <h4 class="product-title">${p.name}</h4>
          
          <div class="product-rating-row">
            <span>★ ${p.rating}</span>
            <span class="sold">• ${p.soldCount}</span>
          </div>

          <div class="product-price-row">
            <span class="product-price">${formatRupiah(p.price)}</span>
            <span class="product-original-price">${formatRupiah(p.originalPrice)}</span>
          </div>

          <!-- Dual Marketplace Direct Action Buttons (Shopee Langsung & TikTok Shop) -->
          <div class="product-marketplace-buttons">
            <a href="${p.shopeeUrl}" target="_blank" rel="noopener noreferrer" class="btn-market-shopee" onclick="window.open('${p.shopeeUrl}', '_blank'); event.stopPropagation(); return false;" title="Buka produk asli di Shopee">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M19.5 7.5h-2.25V6a5.25 5.25 0 0 0-10.5 0v1.5H4.5A1.5 1.5 0 0 0 3 9v11.25A2.25 2.25 0 0 0 5.25 22.5h13.5A2.25 2.25 0 0 0 21 20.25V9a1.5 1.5 0 0 0-1.5-1.5zM8.25 6a3.75 3.75 0 0 1 7.5 0v1.5h-7.5V6zm11.25 14.25a.75.75 0 0 1-.75.75H5.25a.75.75 0 0 1-.75-.75V9.75h2.25v1.5a.75.75 0 0 0 1.5 0v-1.5h7.5v1.5a.75.75 0 0 0 1.5 0v-1.5h2.25v10.5z"/></svg>
              <span>Beli di Shopee ↗</span>
            </a>

            <a href="${p.tiktokUrl}" target="_blank" rel="noopener noreferrer" class="btn-market-tiktok" onclick="window.open('${p.tiktokUrl}', '_blank'); event.stopPropagation(); return false;" title="Beli di TikTok Shop">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M19.589 6.686a4.793 4.793 0 0 1-3.77-4.245V2h-3.445v13.672a2.896 2.896 0 0 1-5.201 1.743l-.068-.102a2.895 2.895 0 0 1 3.125-4.382V9.378a6.34 6.34 0 0 0-4.043 1.455A6.335 6.335 0 0 0 4 15.673a6.34 6.34 0 0 0 6.338 6.327 6.345 6.345 0 0 0 6.338-6.327V8.653a8.19 8.19 0 0 0 4.913 1.613V6.821a4.78 4.78 0 0 1-2-.135z"/></svg>
              <span>TikTok Shop</span>
            </a>
          </div>

          <div style="margin-top:0.5rem; text-align:center;">
            <button type="button" class="btn-product-detail-mini" onclick="openShopProductModal('${p.id}'); event.stopPropagation();" style="background:none; border:none; color:var(--text-muted); font-size:0.75rem; cursor:pointer; text-decoration:underline;">
              🔍 Lihat Spesifikasi Bahan & Detail
            </button>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

function filterMixMatchShopCategory(category, btnElement) {
  document.querySelectorAll('.mixmatch-shop-section .shop-tab-btn').forEach(btn => btn.classList.remove('active'));
  if (btnElement) btnElement.classList.add('active');
  renderMixMatchShopProducts(category);
}

// ==========================================
// 8. MUA FINDER & FILTER ENGINE (40 MUA)
// ==========================================
let currentMUAFilter = 'all';
let currentMUASearchQuery = '';

function renderMUASection(filter = currentMUAFilter, searchQuery = currentMUASearchQuery) {
  const listContainer = document.getElementById('muaVerticalList');
  if (!listContainer) return;

  currentMUAFilter = filter;
  currentMUASearchQuery = searchQuery;

  let filtered = MUA_PROFILES;
  if (filter === 'under200') {
    filtered = filtered.filter(m => m.minPrice <= 200000);
  } else if (filter === 'under350') {
    filtered = filtered.filter(m => m.minPrice <= 350000);
  } else if (filter === 'under500') {
    filtered = filtered.filter(m => m.minPrice <= 500000);
  } else if (filter === 'friendly') {
    filtered = filtered.filter(m => m.isBudgetFriendly);
  }

  if (searchQuery && searchQuery.trim() !== '') {
    const q = searchQuery.toLowerCase().trim();
    filtered = filtered.filter(m => 
      m.name.toLowerCase().includes(q) || 
      m.location.toLowerCase().includes(q) || 
      m.category.toLowerCase().includes(q) ||
      m.specialityTags.some(tag => tag.toLowerCase().includes(q))
    );
  }

  // Update badge count
  const countBadge = document.getElementById('muaCountBadge');
  if (countBadge) {
    countBadge.textContent = `Menampilkan ${filtered.length} dari ${MUA_PROFILES.length} MUA Terpercaya`;
  }

  if (filtered.length === 0) {
    listContainer.innerHTML = `
      <div style="text-align:center; padding:3.5rem 2rem; background:white; border-radius:16px; border:1px solid var(--border-light);">
        <span style="font-size:2.5rem; display:block; margin-bottom:0.75rem;">🔍</span>
        <h4 style="font-family:var(--font-serif); font-size:1.35rem; color:var(--text-primary); margin-bottom:0.35rem;">Tidak Ditemukan MUA</h4>
        <p style="color:var(--text-muted); font-size:0.9rem; max-width:420px; margin:0 auto 1.25rem;">
          Tidak ada profil MUA yang cocok dengan kata kunci pencarian. Coba kata kunci kota lain seperti Jakarta, Bandung, Jogja, Surabaya, atau reset filter.
        </p>
        <button class="btn btn-secondary btn-sm" onclick="clearMUASearch(); filterMUA('all', null);">Reset Semua Filter</button>
      </div>
    `;
    return;
  }

  listContainer.innerHTML = filtered.map(mua => `
    <div class="mua-profile-card">
      <div class="mua-left-portfolio">
        <img src="${mua.avatar}" alt="${mua.name}" class="mua-portfolio-img">
        ${mua.isBudgetFriendly ? '<span class="pocket-badge">🏷️ Ramah Kantong</span>' : ''}
        <button type="button" class="btn-change-mua-avatar" onclick="openQuickMuaAvatarModal('${mua.id}'); event.stopPropagation();" title="Ganti Foto Wajah MUA">
          📷 Ganti Foto Wajah
        </button>
      </div>

      <div class="mua-center-info">
        <div class="mua-header-title">
          <h3 class="mua-full-name">${mua.name}</h3>
          <span class="mua-type-pill">${mua.category}</span>
        </div>

        <div class="mua-rating-row">
          <span class="rating-stars">★ ${mua.rating.toFixed(1)}</span>
          <span style="color:var(--text-muted); font-size:0.8rem;">(${mua.reviews} ulasan)</span>
          <span class="mua-location">📍 ${mua.location}</span>
        </div>

        <p class="mua-bio-snippet">${mua.bio}</p>

        <div class="mua-speciality-tags">
          ${mua.specialityTags.map(tag => `<span class="spec-tag">${tag}</span>`).join('')}
        </div>
      </div>

      <div class="mua-right-action">
        <div>
          <div class="price-heading">Mulai Dari:</div>
          <div class="price-value">${mua.priceRange.split('-')[0].trim()}</div>
          <div style="font-size:0.75rem; color:var(--text-muted);">${mua.priceRange}</div>
        </div>

        <button class="btn-detail-mua" onclick="openMUAModal('${mua.id}')">
          Lihat Portofolio & Pricelist
        </button>
        <button class="btn btn-primary btn-sm" onclick="startBookingMUA('${mua.id}')" style="margin-top:0.4rem; width:100%; font-size:0.82rem; padding:0.5rem 0.75rem;">
          📅 Pesan Jasa MUA
        </button>
      </div>
    </div>
  `).join('');
}

function filterMUA(filterType, element) {
  document.querySelectorAll('.filter-chips .chip').forEach(c => c.classList.remove('active'));
  if (element) {
    element.classList.add('active');
  } else {
    const firstChip = document.querySelector('.filter-chips .chip');
    if (firstChip) firstChip.classList.add('active');
  }

  renderMUASection(filterType, currentMUASearchQuery);
}

function handleMUASearch(val) {
  currentMUASearchQuery = val;
  renderMUASection(currentMUAFilter, val);
}

function clearMUASearch() {
  const input = document.getElementById('muaSearchInput');
  if (input) input.value = '';
  currentMUASearchQuery = '';
  renderMUASection(currentMUAFilter, '');
}

function copyBookingTemplate() {
  const textEl = document.getElementById('bookingTemplateText');
  if (!textEl) return;

  const textToCopy = textEl.textContent || textEl.innerText;
  navigator.clipboard.writeText(textToCopy).then(() => {
    const btnText = document.getElementById('copyBtnText');
    if (btnText) {
      btnText.textContent = "✓ Berhasil Disalin!";
      setTimeout(() => {
        btnText.textContent = "Salin Format Chat";
      }, 2500);
    }
    showToast("Format chat pemesanan berhasil disalin! Silakan tempel (paste) ke WhatsApp MUA. 📋✨");
  }).catch(() => {
    showToast("Format berhasil disalin! 📋");
  });
}

// Render horizontal MUA preview in Home Page
function renderHorizontalMUAPreview() {
  const track = document.getElementById('muaHorizontalTrack');
  if (!track) return;

  track.innerHTML = MUA_PROFILES.map(mua => `
    <div class="mua-mini-card" onclick="openMUAModal('${mua.id}')">
      <div class="mua-mini-img-wrap" style="position:relative;">
        <img src="${mua.avatar}" alt="${mua.name}" class="mua-mini-img">
        <button type="button" class="btn-change-mini-avatar" onclick="openQuickMuaAvatarModal('${mua.id}'); event.stopPropagation();" title="Ganti Foto Wajah MUA">
          📷
        </button>
        ${mua.isBudgetFriendly ? '<span class="mua-badge-over">Ramah Kantong</span>' : ''}
      </div>
      <h4 class="mua-mini-name">${mua.name}</h4>
      <div class="mua-mini-loc">📍 ${mua.location}</div>
      <div class="mua-mini-bottom">
        <span class="mua-mini-rating">★ ${mua.rating.toFixed(1)}</span>
        <span class="mua-mini-price">${mua.priceRange.split('-')[0].trim()}</span>
      </div>
    </div>
  `).join('');
}

function scrollMUA(direction) {
  const track = document.getElementById('muaHorizontalTrack');
  if (!track) return;
  const scrollAmount = 300;
  if (direction === 'left') {
    track.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
  } else {
    track.scrollBy({ left: scrollAmount, behavior: 'smooth' });
  }
}

// ==========================================
// 9. MUA DETAIL MODAL
// ==========================================
function openMUAModal(muaId) {
  const mua = MUA_PROFILES.find(m => m.id === muaId);
  if (!mua) return;

  activeModalMUA = mua;
  activeModalPortfolioTab = "soft";

  const modalOverlay = document.getElementById('muaModalOverlay');
  const modalContent = document.getElementById('muaModalContent');

  renderModalContent();
  modalOverlay.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeMUAModal(event) {
  const modalOverlay = document.getElementById('muaModalOverlay');
  modalOverlay.classList.remove('active');
  document.body.style.overflow = '';
}

function switchModalTab(tabKey) {
  activeModalPortfolioTab = tabKey;
  renderModalContent();
}

function renderModalContent() {
  const mua = activeModalMUA;
  if (!mua) return;

  const modalContent = document.getElementById('muaModalContent');

  const packagesHtml = mua.packages.map((pkg, idx) => `
    <div style="background:var(--bg-card-soft); padding:1rem; border-radius:12px; border:1px solid var(--border-light); margin-bottom:0.75rem;">
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.25rem;">
        <span style="font-weight:700; font-size:0.95rem; color:var(--text-primary);">${pkg.name}</span>
        <span style="font-weight:700; color:var(--rose-primary); font-family:var(--font-serif); font-size:1.15rem;">${pkg.price}</span>
      </div>
      <p style="font-size:0.82rem; color:var(--text-secondary); margin:0 0 0.5rem 0;">${pkg.detail}</p>
      <div style="text-align:right;">
        <button class="btn btn-secondary btn-sm" onclick="closeMUAModal(); startBookingMUA('${mua.id}', ${idx})" style="padding:0.35rem 0.85rem; font-size:0.78rem;">
          📅 Pesan Layanan Ini ➔
        </button>
      </div>
    </div>
  `).join('');

  modalContent.innerHTML = `
    <div style="display:flex; gap:1.25rem; align-items:center; margin-bottom:1.25rem; flex-wrap:wrap;">
      <div style="position:relative; width:74px; height:74px; flex-shrink:0;">
        <img src="${mua.avatar}" alt="${mua.name}" style="width:74px; height:74px; border-radius:50%; object-fit:cover; border:3px solid var(--border-focus);">
        <button type="button" class="btn-avatar-modal-edit" onclick="openQuickMuaAvatarModal('${mua.id}')" title="Ubah Foto Wajah MUA">
          📷
        </button>
      </div>
      <div style="flex:1;">
        <div style="display:flex; align-items:center; gap:0.5rem; flex-wrap:wrap;">
          <h3 style="font-family:var(--font-serif); font-size:1.75rem; margin:0;">${mua.name}</h3>
          ${mua.isBudgetFriendly ? '<span class="badge-pill" style="margin:0;">Ramah Kantong</span>' : ''}
          <button type="button" class="btn btn-ghost btn-sm" onclick="openQuickMuaAvatarModal('${mua.id}')" style="font-size:0.75rem; padding:0.25rem 0.6rem; border:1px solid var(--border-light); border-radius:14px;">
            ✏️ Ubah Foto Wajah
          </button>
        </div>
        <div style="font-size:0.85rem; color:var(--text-muted); margin-top:0.2rem;">
          📍 ${mua.location} • <span style="color:#F59E0B; font-weight:700;">★ ${mua.rating.toFixed(1)}</span> (${mua.reviews} ulasan puas)
        </div>
      </div>
    </div>

    <p style="font-size:0.9rem; color:var(--text-secondary); line-height:1.6; margin-bottom:1.25rem;">
      ${mua.bio}
    </p>

    <!-- Tab Portofolio Berdasarkan Jenis Kebaya -->
    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.5rem; flex-wrap:wrap; gap:0.5rem;">
      <div style="font-size:0.85rem; font-weight:700; color:var(--text-primary);">
        Lihat Portofolio Makeup Berdasarkan Jenis Kebaya:
      </div>
      <button type="button" class="btn btn-secondary btn-sm" onclick="openQuickMuaPortfolioModal('${mua.id}', '${activeModalPortfolioTab}')" style="font-size:0.78rem; padding:0.35rem 0.75rem;">
        🎨 Ubah Hasil Makeup (${activeModalPortfolioTab.toUpperCase()})
      </button>
    </div>
    <div class="modal-tabs">
      <button class="modal-tab-btn ${activeModalPortfolioTab === 'soft' ? 'active' : ''}" onclick="switchModalTab('soft')">
        Kebaya Pastel / Nude (Soft Look)
      </button>
      <button class="modal-tab-btn ${activeModalPortfolioTab === 'bold' ? 'active' : ''}" onclick="switchModalTab('bold')">
        Kebaya Hitam / Maroon (Bold Look)
      </button>
      <button class="modal-tab-btn ${activeModalPortfolioTab === 'tradisional' ? 'active' : ''}" onclick="switchModalTab('tradisional')">
        Adat Tradisional Modern
      </button>
    </div>

    <!-- Gallery Preview -->
    <div class="modal-gallery-grid">
      <div class="modal-gallery-item" style="position:relative;">
        <img src="${(mua.portfolios && mua.portfolios[activeModalPortfolioTab]) || mua.avatar}" alt="Hasil Riasan Wajah Asli">
        <span class="look-tag">Hasil Riasan Wajah Asli</span>
        <button type="button" class="btn-gallery-change-overlay" onclick="openQuickMuaPortfolioModal('${mua.id}', '${activeModalPortfolioTab}', 1)">
          📷 Ganti Hasil Riasan Ini
        </button>
      </div>
      <div class="modal-gallery-item" style="position:relative;">
        <img src="${(mua.portfolios && mua.portfolios[activeModalPortfolioTab + '_2']) || (activeModalPortfolioTab === 'bold' ? 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=600&q=80' : 'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=600&q=80')}" alt="Detail Shading & Lipstik">
        <span class="look-tag">Detail Shading & Lipstik</span>
        <button type="button" class="btn-gallery-change-overlay" onclick="openQuickMuaPortfolioModal('${mua.id}', '${activeModalPortfolioTab}', 2)">
          📷 Ganti Foto Detail Ini
        </button>
      </div>
    </div>

    <!-- Pricelist & Packages -->
    <div style="margin-top:1.5rem;">
      <h4 style="font-family:var(--font-serif); font-size:1.25rem; margin-bottom:0.75rem;">Paket & Pricelist Layanan:</h4>
      ${packagesHtml}
    </div>

    <!-- Action Button to WhatsApp & Booking -->
    <div style="margin-top:1.75rem; display:flex; gap:0.75rem; flex-wrap:wrap;">
      <button class="btn btn-primary" onclick="closeMUAModal(); startBookingMUA('${mua.id}')" style="flex:1; min-width:200px;">
        <span>📅 Pesan Jasa MUA Sekarang</span>
      </button>
      <a href="https://wa.me/${mua.phone}?text=Halo%20Kak%20${encodeURIComponent(mua.name)},%20saya%20tertarik%20tanya%20jadwal%20makeup%20lewat%20KAMAYA." 
         target="_blank" 
         class="btn btn-secondary" 
         style="display:inline-flex; align-items:center; gap:0.4rem;">
        <span>Tanya via WhatsApp</span>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
      </a>
      <button class="btn btn-ghost" onclick="closeMUAModal()">Tutup</button>
    </div>
  `;
}

// ==========================================
// 10. MODEL PHOTO CUSTOMIZATION ENGINE
// ==========================================
function initModelPhotoSystem() {
  const savedPhoto = localStorage.getItem('kamaya_custom_model_photo');
  const savedLabel = localStorage.getItem('kamaya_custom_model_label');

  if (savedPhoto) {
    currentModelPhoto = savedPhoto;
    currentModelLabel = savedLabel || "Foto Kustom Anda";
    tempModelPhoto = savedPhoto;
    tempModelLabel = currentModelLabel;
  }

  applyModelPhotoToDOM();
  renderPresetModelsGrid();
  setupDropzone();
}

function applyModelPhotoToDOM() {
  // Update Home Hero Image
  const heroImg = document.getElementById('heroModelImg');
  const heroTag = document.getElementById('heroModelStatusTag');
  if (heroImg) heroImg.src = currentModelPhoto;
  if (heroTag) heroTag.innerHTML = `<span>${currentModelLabel}</span>`;

  // Update Studio Mix & Match Virtual Model
  const virtualImg = document.getElementById('virtualModelImg');
  const virtualLabel = document.getElementById('virtualModelLabel');
  if (virtualImg) virtualImg.src = currentModelPhoto;
  if (virtualLabel) virtualLabel.textContent = currentModelLabel;

  // Update Modal Preview Bar
  updateModalPreviewThumb(currentModelPhoto, currentModelLabel);
}

function updateModalPreviewThumb(imgSrc, label) {
  const thumbImg = document.getElementById('modalPreviewImg');
  const statusPill = document.getElementById('modalPreviewStatus');
  if (thumbImg) thumbImg.src = imgSrc;
  if (statusPill) statusPill.textContent = label;
}

function openModelPhotoModal() {
  tempModelPhoto = currentModelPhoto;
  tempModelLabel = currentModelLabel;
  updateModalPreviewThumb(tempModelPhoto, tempModelLabel);

  const modal = document.getElementById('modelPhotoModalOverlay');
  if (modal) {
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  highlightActivePresetCard();
}

function closeModelPhotoModal(event) {
  const modal = document.getElementById('modelPhotoModalOverlay');
  if (modal) modal.classList.remove('active');
  document.body.style.overflow = '';
  stopCameraStream();
}

function switchModelModalTab(tabId) {
  const tabs = ['upload', 'preset', 'url', 'camera'];
  tabs.forEach(t => {
    const btn = document.getElementById(`tab${capitalize(t)}Btn`);
    const pane = document.getElementById(`tabContent${capitalize(t)}`);
    if (btn) btn.classList.toggle('active', t === tabId);
    if (pane) pane.classList.toggle('active', t === tabId);
  });

  if (tabId === 'camera') {
    startCameraStream();
  } else {
    stopCameraStream();
  }
}

function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

// TAB 1: File Upload & Drag-and-Drop
function setupDropzone() {
  const dropzone = document.getElementById('modelDropzone');
  if (!dropzone) return;

  ['dragenter', 'dragover'].forEach(eventName => {
    dropzone.addEventListener(eventName, (e) => {
      e.preventDefault();
      e.stopPropagation();
      dropzone.classList.add('dragover');
    }, false);
  });

  ['dragleave', 'drop'].forEach(eventName => {
    dropzone.addEventListener(eventName, (e) => {
      e.preventDefault();
      e.stopPropagation();
      dropzone.classList.remove('dragover');
    }, false);
  });

  dropzone.addEventListener('drop', (e) => {
    const dt = e.dataTransfer;
    const files = dt.files;
    if (files && files.length > 0) {
      processModelImageFile(files[0]);
    }
  });
}

function handleModelFileSelect(event) {
  const file = event.target.files[0];
  if (file) {
    processModelImageFile(file);
  }
}

// General Image Compressor Utility (Prevents LocalStorage Quota Crashes)
function compressImage(file, maxWidth = 1000, maxHeight = 1200, quality = 0.84) {
  return new Promise((resolve, reject) => {
    if (!file || !file.type || !file.type.startsWith('image/')) {
      return reject(new Error('File bukan format gambar'));
    }
    const reader = new FileReader();
    reader.onload = function(e) {
      const img = new Image();
      img.onload = function() {
        let width = img.width;
        let height = img.height;
        if (width > maxWidth || height > maxHeight) {
          if (width / height > maxWidth / maxHeight) {
            height = Math.round((height * maxWidth) / width);
            width = maxWidth;
          } else {
            width = Math.round((width * maxHeight) / height);
            height = maxHeight;
          }
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);
        const dataUrl = canvas.toDataURL('image/jpeg', quality);
        resolve(dataUrl);
      };
      img.onerror = () => reject(new Error('Gagal render gambar'));
      img.src = e.target.result;
    };
    reader.onerror = () => reject(new Error('Gagal membaca file'));
    reader.readAsDataURL(file);
  });
}

async function processModelImageFile(file) {
  if (!file || !file.type || !file.type.startsWith('image/')) {
    showToast('Harap pilih file gambar yang valid (JPG, PNG, atau WebP)! ⚠️');
    return;
  }

  try {
    showToast('Memproses & mengoptimalkan foto Anda... ⏳');
    const dataUrl = await compressImage(file, 900, 1300, 0.84);
    tempModelPhoto = dataUrl;
    tempModelLabel = `Foto Sendiri (${file.name})`;
    updateModalPreviewThumb(tempModelPhoto, tempModelLabel);
    showToast('Foto berhasil dimuat! Klik "Terapkan Foto Model Ini" untuk menyimpan. ✨');
  } catch (err) {
    console.error('File compress error:', err);
    showToast('Terjadi kendala saat membaca foto. Pastikan format JPG/PNG/WebP. ⚠️');
  }
}

// TAB 2: Presets
function renderPresetModelsGrid() {
  const grid = document.getElementById('presetModelsGrid');
  if (!grid) return;

  grid.innerHTML = PRESET_MODELS.map(preset => `
    <div class="preset-model-card ${preset.img === currentModelPhoto ? 'active' : ''}" 
         id="preset-card-${preset.id}" 
         onclick="selectPresetModel('${preset.id}')">
      <img src="${preset.img}" alt="${preset.name}">
      <span class="preset-check-badge">✓</span>
      <div class="preset-name-overlay">${preset.name}</div>
    </div>
  `).join('');
}

function selectPresetModel(presetId) {
  const preset = PRESET_MODELS.find(p => p.id === presetId);
  if (!preset) return;

  tempModelPhoto = preset.img;
  tempModelLabel = `Model: ${preset.name}`;
  updateModalPreviewThumb(tempModelPhoto, tempModelLabel);

  document.querySelectorAll('.preset-model-card').forEach(c => c.classList.remove('active'));
  const card = document.getElementById(`preset-card-${presetId}`);
  if (card) card.classList.add('active');

  showToast(`Memilih: ${preset.name} 👗`);
}

function highlightActivePresetCard() {
  document.querySelectorAll('.preset-model-card').forEach(c => c.classList.remove('active'));
  const found = PRESET_MODELS.find(p => p.img === tempModelPhoto);
  if (found) {
    const card = document.getElementById(`preset-card-${found.id}`);
    if (card) card.classList.add('active');
  }
}

// TAB 3: URL Input
function applyModelUrlInput() {
  const input = document.getElementById('modelUrlInput');
  if (!input) return;

  const url = input.value.trim();
  if (!url) {
    showToast('Silakan masukkan link/URL gambar terlebih dahulu! ⚠️');
    return;
  }

  const testImg = new Image();
  testImg.onload = function() {
    tempModelPhoto = url;
    tempModelLabel = "Foto dari Web Link";
    updateModalPreviewThumb(tempModelPhoto, tempModelLabel);
    showToast('Link gambar berhasil dimuat! Klik "Terapkan Foto Model Ini". ✨');
  };
  testImg.onerror = function() {
    showToast('Gambar dari link tidak dapat dibuka. Pastikan URL langsung berupa gambar publik! ⚠️');
  };
  testImg.src = url;
}

// TAB 4: Webcam Camera
function startCameraStream() {
  const video = document.getElementById('cameraVideo');
  const statusMsg = document.getElementById('cameraStatusMsg');
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    if (statusMsg) statusMsg.textContent = 'Kamera tidak didukung pada browser ini.';
    return;
  }

  if (statusMsg) statusMsg.textContent = 'Mengaktifkan kamera... Mohon izinkan akses browser.';

  navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user', width: { ideal: 640 }, height: { ideal: 640 } } })
    .then(stream => {
      cameraMediaStream = stream;
      if (video) {
        video.srcObject = stream;
        video.play();
      }
      if (statusMsg) statusMsg.textContent = 'Kamera aktif! Arahkan wajah/posisi Anda lalu klik "Ambil Foto Sekarang".';
    })
    .catch(err => {
      console.warn('Camera access error:', err);
      if (statusMsg) statusMsg.textContent = 'Gagal mengakses kamera. Pastikan izin kamera aktif pada peramban Anda.';
    });
}

function captureCameraSnapshot() {
  const video = document.getElementById('cameraVideo');
  const canvas = document.getElementById('cameraCanvas');
  if (!video || !canvas || !cameraMediaStream) {
    showToast('Kamera belum aktif. Klik "Buka Kamera Ulang"! ⚠️');
    return;
  }

  canvas.width = video.videoWidth || 480;
  canvas.height = video.videoHeight || 480;
  const ctx = canvas.getContext('2d');
  ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

  const snapshotData = canvas.toDataURL('image/jpeg', 0.9);
  tempModelPhoto = snapshotData;
  tempModelLabel = "Foto Selfie Kamera Langsung";
  updateModalPreviewThumb(tempModelPhoto, tempModelLabel);
  showToast('Foto kamera berhasil diambil! Klik "Terapkan Foto Model Ini". 📸');
}

function stopCameraStream() {
  if (cameraMediaStream) {
    cameraMediaStream.getTracks().forEach(track => track.stop());
    cameraMediaStream = null;
  }
  const video = document.getElementById('cameraVideo');
  if (video) video.srcObject = null;
}

// Save & Reset actions
function saveAndApplyModelPhoto() {
  currentModelPhoto = tempModelPhoto;
  currentModelLabel = tempModelLabel;

  try {
    localStorage.setItem('kamaya_custom_model_photo', currentModelPhoto);
    localStorage.setItem('kamaya_custom_model_label', currentModelLabel);
    localStorage.setItem(OWNER_STORAGE_KEYS.MODEL_PHOTO, currentModelPhoto);
    localStorage.setItem(OWNER_STORAGE_KEYS.MODEL_LABEL, currentModelLabel);
  } catch (err) {
    console.warn('Storage quota warning:', err);
  }

  applyModelPhotoToDOM();
  closeModelPhotoModal();

  // Otomatis beralih ke tampilan Fitting Model Virtual agar foto langsung tampak
  setMixMatchViewMode('model');

  // Berikan efek highlight pada kartu model virtual
  const virtualCard = document.querySelector('.model-visual-card');
  if (virtualCard) {
    virtualCard.classList.add('pulse-highlight');
    setTimeout(() => virtualCard.classList.remove('pulse-highlight'), 2000);
  }

  showToast('Foto Anda berhasil diterapkan di Studio Mix & Match dan Beranda! 🌸✨');
}

function resetModelPhotoToDefault() {
  currentModelPhoto = DEFAULT_MODEL_PHOTO;
  currentModelLabel = "Model Pilihan (Default)";
  tempModelPhoto = DEFAULT_MODEL_PHOTO;
  tempModelLabel = "Model Pilihan (Default)";

  localStorage.removeItem('kamaya_custom_model_photo');
  localStorage.removeItem('kamaya_custom_model_label');

  applyModelPhotoToDOM();
  closeModelPhotoModal();
  showToast('Foto model telah dikembalikan ke foto bawaan.');
}

// Studio View Switcher
function setMixMatchViewMode(mode) {
  mixMatchViewMode = mode;
  const figuresView = document.getElementById('previewFiguresView');
  const modelStage = document.getElementById('previewModelStage');
  const btnPieces = document.getElementById('btnModePieces');
  const btnModel = document.getElementById('btnModeModel');

  if (mode === 'pieces') {
    if (figuresView) figuresView.style.display = 'flex';
    if (modelStage) modelStage.style.display = 'none';
    if (btnPieces) btnPieces.classList.add('active');
    if (btnModel) btnModel.classList.remove('active');
  } else {
    if (figuresView) figuresView.style.display = 'none';
    if (modelStage) modelStage.style.display = 'block';
    if (btnPieces) btnPieces.classList.remove('active');
    if (btnModel) btnModel.classList.add('active');
    updateMixMatchPreview();
  }
}

// ==========================================
// 11. SIGNATURE SOFT PINK & LOOKBOOK UTILITIES
// ==========================================
function openLookbookModal() {
  const modal = document.getElementById('lookbookModalOverlay');
  if (modal) {
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
}

function closeLookbookModal(event) {
  const modal = document.getElementById('lookbookModalOverlay');
  if (modal) {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }
}

function trySoftPinkMixMatch() {
  selectTop('top-sp1');
  selectBottom('bot-champagne1');
  navigateTo('mix-match');
  setMixMatchViewMode('model');
  showToast('🌸 Menampilkan Padu Padan Signature Soft Pink Kamaya: "Selaras dalam Anggun"!');
}

function viewSoftPinkGuide() {
  handleColorSelect('softpink', false);
  navigateTo('color-guide');
}

function filterMixMatchByCut(cutKeyword) {
  navigateTo('mix-match');
  const found = TOP_KEBAYAS.find(t => t.cut.toLowerCase().includes(cutKeyword.toLowerCase()) || t.title.toLowerCase().includes(cutKeyword.toLowerCase()));
  if (found) {
    selectTop(found.id);
    showToast(`Memilih kebaya model: ${found.title} ✨`);
  }
}

// ==========================================
// 12. FASHION ONLINE SHOP & REKOMENDASI TOKO
// ==========================================
const FASHION_PRODUCTS = [
  {
    id: "prod-1",
    name: "Kebaya Cape Brokat Modern Soft Pink",
    category: "kebaya",
    categoryLabel: "Kebaya Modern",
    price: 285000,
    originalPrice: 385000,
    rating: 4.9,
    soldCount: "420+ Terjual",
    store: "Kamaya Official Store",
    platform: "Shopee Mall",
    img: "assets/softpink-model-1.jpg",
    desc: "Aksen cape menjuntai lembut bertabur payet mutiara 3D dan brokat prancis premium. Sangat serasi untuk wisuda dan lamaran.",
    shopUrl: "https://shopee.co.id/kamaya.official",
    materials: "Brokat Prancis Halus & Furing Roberto Cavalli"
  },
  {
    id: "prod-2",
    name: "Kebaya Selendang Blush Pink Asimetris",
    category: "kebaya",
    categoryLabel: "Kebaya Modern",
    price: 310000,
    originalPrice: 420000,
    rating: 4.9,
    soldCount: "280+ Terjual",
    store: "Kamaya Official Store",
    platform: "Shopee Mall",
    img: "assets/softpink-model-2.jpg",
    desc: "Selendang brokat anggun di satu pundak dengan siluet ramping mempesona serta payet berkilau.",
    shopUrl: "https://shopee.co.id/kamaya.official",
    materials: "Chiffon Silk & Mutiara Air Tawar"
  },
  {
    id: "prod-3",
    name: "Kebaya Kutubaru Brokat Sage Green Modern",
    category: "kebaya",
    categoryLabel: "Kebaya Modern",
    price: 265000,
    originalPrice: 350000,
    rating: 4.8,
    soldCount: "510+ Terjual",
    store: "Batik & Kebaya Heritage",
    platform: "Tokopedia Official",
    img: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=500&q=80",
    desc: "Kebaya kutubaru modern dengan warna sage green lembut, aksen payet kristal halus di garis dada.",
    shopUrl: "https://tokopedia.com/kebayaheritage",
    materials: "Brokat Tile & Bordir Benang Sutra"
  },
  {
    id: "prod-4",
    name: "Kain Batik Tulis Sogan Hitam & Pita Rose",
    category: "rok",
    categoryLabel: "Kain & Rok Batik",
    price: 165000,
    originalPrice: 220000,
    rating: 4.9,
    soldCount: "630+ Terjual",
    store: "Batik Keris Solo",
    platform: "Shopee Mall",
    img: "assets/softpink-model-5.jpg",
    desc: "Motif parang sogan klasik berdasar hitam pekat, dilengkapi ring gesper lilit praktis dan rapi.",
    shopUrl: "https://shopee.co.id/batiksolo",
    materials: "Katun Primisima Sanforized Halus"
  },
  {
    id: "prod-5",
    name: "Rok Lilit Tenun Songket Mauve Rose Gold",
    category: "rok",
    categoryLabel: "Kain & Rok Batik",
    price: 195000,
    originalPrice: 260000,
    rating: 4.9,
    soldCount: "340+ Terjual",
    store: "Tenun Songket Nusantara",
    platform: "Tokopedia Official",
    img: "assets/softpink-model-4.jpg",
    desc: "Kilau benang songket rose gold lembut yang berpadu senada dengan kebaya soft pink dan soft glam look.",
    shopUrl: "https://tokopedia.com/songketnusantara",
    materials: "Tenun ATBM Benang Rose Gold Mewah"
  },
  {
    id: "prod-6",
    name: "Rok Plisket Batik Parang Kencana Cokelat",
    category: "rok",
    categoryLabel: "Kain & Rok Batik",
    price: 135000,
    originalPrice: 175000,
    rating: 4.8,
    soldCount: "890+ Terjual",
    store: "Batik Danar Hadi Official",
    platform: "Shopee Mall",
    img: "https://images.unsplash.com/photo-1607083206869-4c7672e72a8a?auto=format&fit=crop&w=500&q=80",
    desc: "Plisket rempel rapi dan lentur dengan pinggang karet elastis nyaman seharian.",
    shopUrl: "https://shopee.co.id/danarhadi",
    materials: "Sutra Silky Halus & Lembut"
  },
  {
    id: "prod-7",
    name: "Bros Kutubaru Susun Tiga Emas Rose Gold",
    category: "aksesoris",
    categoryLabel: "Aksesoris & Perhiasan",
    price: 75000,
    originalPrice: 110000,
    rating: 4.9,
    soldCount: "1.2k+ Terjual",
    store: "Aksesoris Pengantin Mutiara",
    platform: "Shopee Mall",
    img: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=500&q=80",
    desc: "Bros dada model susun tiga bertatahkan zirkonia berkilau dan mutiara gantung anggun.",
    shopUrl: "https://shopee.co.id/aksesorismutiara",
    materials: "Alloy Rose Gold Plated & Cubic Zirconia"
  },
  {
    id: "prod-8",
    name: "Lip Velvet Hydra Glass Gloss Shade Rosy Bloom",
    category: "aksesoris",
    categoryLabel: "Makeup & Beauty",
    price: 89000,
    originalPrice: 119000,
    rating: 5.0,
    soldCount: "950+ Terjual",
    store: "Wardah Beauty Official",
    platform: "Shopee Mall",
    img: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=500&q=80",
    desc: "Formula ringan melembapkan dengan rona glassy pinkish look sesuai lookbook KAMAYA.",
    shopUrl: "https://shopee.co.id/wardahofficial",
    materials: "Hyaluronic Acid, Vitamin E, Argan Oil"
  }
];

function formatRupiah(number) {
  return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(number);
}

let currentShopCategory = 'all';
let currentShopColor = 'all';

const SHOP_COLOR_OPTIONS = [
  { key: 'all', label: 'Semua Warna', hex: 'linear-gradient(135deg, #E8C2C0 0%, #C27077 100%)' },
  { key: 'softpink', label: 'Soft Pink', hex: '#D8A4A9' },
  { key: 'sage', label: 'Sage Green', hex: '#8FA89B' },
  { key: 'maroon', label: 'Maroon', hex: '#800020' },
  { key: 'champagne', label: 'Champagne / Nude', hex: '#D8BAA3' },
  { key: 'hitam', label: 'Hitam', hex: '#222222' },
  { key: 'navy', label: 'Navy Blue', hex: '#1B2A4A' },
  { key: 'rosegold', label: 'Rose Gold', hex: '#C9828B' },
  { key: 'lilac', label: 'Lilac', hex: '#8D7BB0' },
  { key: 'emerald', label: 'Emerald Green', hex: '#2D5A46' },
  { key: 'terracotta', label: 'Terracotta', hex: '#C26D53' },
  { key: 'cream', label: 'Putih / Broken White', hex: '#F5F2EB' }
];

function matchProductColor(p, colorKey) {
  if (!colorKey || colorKey === 'all') return true;
  const pColorFamily = (p.colorFamily || '').toLowerCase();
  const pColor = (p.color || '').toLowerCase();
  const pName = (p.name || '').toLowerCase();
  const key = colorKey.toLowerCase();

  if (pColorFamily === key) return true;
  if (pColor.includes(key)) return true;

  // Synonyms & Aliases
  if (key === 'softpink' && (pColorFamily === 'softpink' || pColorFamily === 'rosegold' || pColor.includes('pink') || pColor.includes('rose') || pName.includes('pink'))) return true;
  if (key === 'sage' && (pColorFamily === 'sage' || pColor.includes('sage') || pColor.includes('mint') || pColor.includes('hijau') || pName.includes('sage'))) return true;
  if (key === 'maroon' && (pColorFamily === 'maroon' || pColor.includes('maroon') || pColor.includes('merah') || pColor.includes('wine') || pName.includes('maroon'))) return true;
  if (key === 'champagne' && (pColorFamily === 'champagne' || pColorFamily === 'nude' || pColorFamily === 'gold' || pColor.includes('champagne') || pColor.includes('nude') || pColor.includes('gold') || pColor.includes('emas') || pColor.includes('cokelat'))) return true;
  if (key === 'hitam' && (pColorFamily === 'hitam' || pColor.includes('hitam') || pColor.includes('black') || pColor.includes('sogan'))) return true;
  if (key === 'navy' && (pColorFamily === 'navy' || pColor.includes('navy') || pColor.includes('biru') || pColor.includes('blue'))) return true;
  if (key === 'rosegold' && (pColorFamily === 'rosegold' || pColorFamily === 'softpink' || pColor.includes('rose gold') || pColor.includes('peach'))) return true;
  if (key === 'lilac' && (pColorFamily === 'lilac' || pColor.includes('lilac') || pColor.includes('lavender') || pColor.includes('ungu'))) return true;
  if (key === 'emerald' && (pColorFamily === 'emerald' || pColor.includes('emerald') || pColor.includes('zamrud'))) return true;
  if (key === 'terracotta' && (pColorFamily === 'terracotta' || pColor.includes('terracotta') || pColor.includes('bata') || pName.includes('terracotta'))) return true;
  if (key === 'cream' && (pColorFamily === 'cream' || pColorFamily === 'white' || pColor.includes('cream') || pColor.includes('krem') || pColor.includes('putih') || pColor.includes('white') || pColor.includes('broken white') || pColor.includes('ivory'))) return true;

  return false;
}

function renderShopColorFilterPills() {
  const container = document.getElementById('shopColorFilterPills');
  if (!container) return;

  container.innerHTML = SHOP_COLOR_OPTIONS.map(c => `
    <button type="button" class="shop-color-pill ${c.key === currentShopColor ? 'active' : ''}" 
            onclick="filterShopColor('${c.key}', this)" 
            title="Saring produk warna ${c.label}">
      <span class="pill-color-dot" style="background:${c.hex};"></span>
      <span>${c.label}</span>
    </button>
  `).join('');
}

function filterShopCategory(category, btnElement) {
  currentShopCategory = category;
  document.querySelectorAll('.online-shop-section .shop-filter-tabs .shop-tab-btn').forEach(btn => btn.classList.remove('active'));
  if (btnElement) {
    btnElement.classList.add('active');
  } else {
    const matchingBtn = document.querySelector(`.online-shop-section .shop-filter-tabs .shop-tab-btn[onclick*="'${category}'"]`);
    if (matchingBtn) matchingBtn.classList.add('active');
  }
  renderShopProducts(currentShopCategory, currentShopColor);
}

function filterShopColor(colorKey, btnElement) {
  currentShopColor = colorKey;
  document.querySelectorAll('#shopColorFilterPills .shop-color-pill').forEach(btn => btn.classList.remove('active'));
  if (btnElement) {
    btnElement.classList.add('active');
  } else {
    const matchingBtn = document.querySelector(`#shopColorFilterPills .shop-color-pill[onclick*="'${colorKey}'"]`);
    if (matchingBtn) matchingBtn.classList.add('active');
  }
  renderShopProducts(currentShopCategory, currentShopColor);
}

function resetShopFilters() {
  currentShopCategory = 'all';
  currentShopColor = 'all';
  document.querySelectorAll('.online-shop-section .shop-filter-tabs .shop-tab-btn').forEach(btn => {
    btn.classList.toggle('active', btn.getAttribute('onclick')?.includes("'all'"));
  });
  renderShopColorFilterPills();
  renderShopProducts('all', 'all');
}

function renderShopProducts(filterCategory = currentShopCategory, filterColor = currentShopColor) {
  const container = document.getElementById('shopProductsGrid');
  const countLabel = document.getElementById('shopProductCountLabel');
  if (!container) return;

  currentShopCategory = filterCategory;
  currentShopColor = filterColor;

  const catalog = (typeof MIXMATCH_ONLINE_PRODUCTS !== 'undefined' && MIXMATCH_ONLINE_PRODUCTS.length > 0)
    ? MIXMATCH_ONLINE_PRODUCTS 
    : FASHION_PRODUCTS;

  let filtered = [...catalog];

  // 1. Filter Category
  if (filterCategory && filterCategory !== 'all') {
    if (filterCategory === 'makeup' || filterCategory === 'aksesoris') {
      filtered = filtered.filter(p => p.category === 'makeup' || p.category === 'aksesoris');
    } else {
      filtered = filtered.filter(p => p.category === filterCategory);
    }
  }

  // 2. Filter Color
  if (filterColor && filterColor !== 'all') {
    filtered = filtered.filter(p => matchProductColor(p, filterColor));
  }

  // Update count label
  if (countLabel) {
    const catText = filterCategory === 'kebaya' ? 'kebaya modern' 
                  : (filterCategory === 'rok' ? 'kain & rok batik' 
                  : (filterCategory === 'makeup' || filterCategory === 'aksesoris' ? 'makeup & kecantikan' : 'semua koleksi'));
    const colorOption = SHOP_COLOR_OPTIONS.find(c => c.key === filterColor);
    const colorText = (colorOption && colorOption.key !== 'all') ? ` warna ${colorOption.label}` : '';
    countLabel.textContent = `Menampilkan ${filtered.length} produk ${catText}${colorText}`;
  }

  // If empty, display informative empty state
  if (filtered.length === 0) {
    let emptyCatName = 'produk busana';
    let emptyIcon = '🛍️';
    if (filterCategory === 'kebaya') {
      emptyCatName = 'kebaya modern';
      emptyIcon = '👗';
    } else if (filterCategory === 'rok') {
      emptyCatName = 'kain & rok batik';
      emptyIcon = '👘';
    } else if (filterCategory === 'makeup' || filterCategory === 'aksesoris') {
      emptyCatName = 'katalog makeup & kosmetik';
      emptyIcon = '💄';
    }

    const colorOption = SHOP_COLOR_OPTIONS.find(c => c.key === filterColor);
    const colorName = (colorOption && colorOption.key !== 'all') ? colorOption.label : '';
    const colorPhrase = colorName ? ` untuk pilihan warna <b>${colorName}</b>` : '';

    container.innerHTML = `
      <div class="shop-empty-state" style="grid-column: 1 / -1; text-align: center; padding: 3.5rem 1.5rem; background: var(--bg-card-soft, #FFF9F8); border-radius: 16px; border: 1.5px dashed var(--border-focus, #E8C2C0); margin: 1rem 0;">
        <span style="font-size: 3rem; display: block; margin-bottom: 0.75rem;">${emptyIcon}</span>
        <h4 style="font-family: var(--font-serif); font-size: 1.35rem; color: var(--text-primary); margin-bottom: 0.5rem;">
          Produk Belum Tersedia
        </h4>
        <p style="font-size: 0.92rem; color: var(--text-secondary); max-width: 480px; margin: 0 auto 1.25rem; line-height: 1.6;">
          Mohon maaf, saat ini produk ${emptyCatName}${colorPhrase} belum tersedia di katalog online KAMAYA. Tim kami sedang menyiapkan koleksi terbaik untuk pilihan ini!
        </p>
        <button type="button" class="btn btn-primary btn-sm" onclick="resetShopFilters()" style="padding: 0.55rem 1.35rem; cursor:pointer;">
          🔄 Tampilkan Semua Produk
        </button>
      </div>
    `;
    return;
  }

  container.innerHTML = filtered.map(p => {
    const discountPercent = Math.round(((p.originalPrice - p.price) / p.originalPrice) * 100);
    const shopeeLink = p.shopeeUrl || p.shopUrl || `https://shopee.co.id/search?keyword=${encodeURIComponent(p.name)}`;
    const catLabel = p.categoryLabel || (p.category === 'makeup' ? 'Makeup & Beauty' : (p.category === 'kebaya' ? 'Kebaya Modern' : 'Kain & Rok Pesta'));
    return `
      <div class="shop-product-card" onclick="window.open('${shopeeLink}', '_blank');" title="Klik untuk beli langsung di Shopee" style="cursor:pointer;">
        <div class="product-img-wrap" style="position:relative;">
          <img src="${p.img}" alt="${p.name}" class="product-img" onerror="this.src='https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=500&q=80'">
          <span class="product-platform-badge">🛍️ ${p.marketplace || p.platform || 'Shopee Mall'}</span>
          <span class="product-discount-tag">-${discountPercent}%</span>
          <button type="button" class="btn-change-prod-img" onclick="openQuickProductImgModal('${p.id}'); event.stopPropagation();" title="Ubah Gambar Produk Ini">
            📷 Ubah Foto
          </button>
        </div>
        <div class="product-info">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.35rem; font-size:0.75rem;">
            <span class="product-store">🏢 ${p.store}</span>
            <span style="background:var(--rose-light, #FAEDEC); color:var(--rose-primary, #C27077); padding:0.15rem 0.5rem; border-radius:999px; font-weight:600;">${catLabel}</span>
          </div>
          <h4 class="product-title">${p.name}</h4>
          ${p.color ? `<div style="font-size:0.75rem; color:var(--text-muted); margin-bottom:0.35rem;">🎨 Warna: <b style="color:var(--text-primary);">${p.color}</b></div>` : ''}
          <div class="product-rating-row">
            <span>★ ${p.rating}</span>
            <span class="sold">• ${p.soldCount}</span>
          </div>
          <div class="product-price-row">
            <span class="product-price">${formatRupiah(p.price)}</span>
            <span class="product-original-price">${formatRupiah(p.originalPrice)}</span>
          </div>
          <div style="display:flex; gap:0.5rem; margin-top:0.5rem;">
            <a href="${shopeeLink}" target="_blank" rel="noopener noreferrer" class="btn-market-shopee" onclick="window.open('${shopeeLink}', '_blank'); event.stopPropagation(); return false;" style="flex:1; justify-content:center; padding:0.6rem; text-decoration:none;">
              <span>Beli di Shopee ↗</span>
            </a>
            <button type="button" onclick="openShopProductModal('${p.id}'); event.stopPropagation();" style="padding:0.6rem 0.8rem; border-radius:10px; border:1px solid var(--border-light); background:white; cursor:pointer;" title="Detail Produk">
              🔍
            </button>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

function filterShopCategory(category, btnElement) {
  currentShopCategory = category;
  document.querySelectorAll('.online-shop-section .shop-filter-tabs .shop-tab-btn').forEach(btn => btn.classList.remove('active'));
  if (btnElement) {
    btnElement.classList.add('active');
  } else {
    const matchingBtn = document.querySelector(`.online-shop-section .shop-filter-tabs .shop-tab-btn[onclick*="'${category}'"]`);
    if (matchingBtn) matchingBtn.classList.add('active');
  }
  renderShopProducts(currentShopCategory, currentShopColor);
}

function openShopProductModal(productId) {
  const p = (typeof MIXMATCH_ONLINE_PRODUCTS !== 'undefined' && MIXMATCH_ONLINE_PRODUCTS.find(item => item.id === productId))
         || FASHION_PRODUCTS.find(item => item.id === productId);
  if (!p) return;

  const modal = document.getElementById('shopProductModalOverlay');
  const content = document.getElementById('shopProductModalContent');
  if (!modal || !content) return;

  const discountPercent = Math.round(((p.originalPrice - p.price) / p.originalPrice) * 100);
  const shopeeLink = p.shopeeUrl || p.shopUrl || `https://shopee.co.id/search?keyword=${encodeURIComponent(p.name)}`;
  const tiktokLink = p.tiktokUrl || `https://www.tiktok.com/search?q=${encodeURIComponent(p.name)}`;
  const colorDisplay = p.color || (p.colorFamily ? p.colorFamily : "Sesuai Foto");

  content.innerHTML = `
    <div style="display:flex; flex-direction:column; gap:1.25rem;">
      <div style="position:relative; border-radius:16px; overflow:hidden; height:240px; border:1px solid var(--border-light);">
        <img src="${p.img}" alt="${p.name}" style="width:100%; height:100%; object-fit:cover;" onerror="this.src='https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=500&q=80'">
        <span style="position:absolute; top:12px; left:12px; background:rgba(255,255,255,0.95); font-size:0.75rem; font-weight:700; color:#EE4D2D; padding:0.3rem 0.75rem; border-radius:999px; box-shadow:0 2px 8px rgba(0,0,0,0.12);">
          🛍️ ${p.marketplace || p.platform || 'Official Store'}
        </span>
        <span style="position:absolute; top:12px; right:12px; background:var(--rose-primary); font-size:0.75rem; font-weight:700; color:white; padding:0.3rem 0.65rem; border-radius:999px;">
          Hemat ${discountPercent}%
        </span>
        <button type="button" class="btn-change-prod-img" onclick="openQuickProductImgModal('${p.id}');" style="bottom:12px; right:12px; top:auto;">
          📷 Ganti Foto Produk Ini
        </button>
      </div>

      <div>
        <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:0.35rem; flex-wrap:wrap; gap:0.5rem;">
          <span style="font-size:0.75rem; font-weight:600; color:var(--text-muted); text-transform:uppercase;">${p.store}</span>
          <span style="font-size:0.78rem; font-weight:700; color:var(--rose-primary); background:rgba(212,123,120,0.12); padding:0.2rem 0.6rem; border-radius:999px;">
            🎨 Warna: ${colorDisplay}
          </span>
        </div>
        <h3 style="font-family:var(--font-serif); font-size:1.4rem; color:var(--text-primary); margin-bottom:0.5rem; line-height:1.3;">
          ${p.name}
        </h3>
        <div style="display:flex; align-items:center; gap:0.5rem; margin-bottom:0.75rem;">
          <span style="font-size:0.8rem; color:#E5A93C; font-weight:700;">★ ${p.rating}</span>
          <span style="font-size:0.78rem; color:var(--text-muted);">${p.soldCount}</span>
          <span style="font-size:0.72rem; color:#2E7D32; background:#E8F5E9; padding:0.15rem 0.5rem; border-radius:999px; font-weight:600;">✓ Produk Asli Terverifikasi</span>
        </div>
        <p style="font-size:0.88rem; color:var(--text-secondary); line-height:1.55; margin-bottom:1rem;">
          ${p.desc}
        </p>

        <div style="background:var(--bg-card-soft); padding:0.85rem 1rem; border-radius:12px; border:1px dashed var(--border-focus); margin-bottom:1.25rem;">
          <div style="font-size:0.78rem; font-weight:600; color:var(--rose-primary); margin-bottom:0.25rem;">✦ Spesifikasi Bahan:</div>
          <div style="font-size:0.84rem; color:var(--text-primary);">${p.materials}</div>
        </div>

        <div style="display:flex; align-items:baseline; gap:0.75rem; margin-bottom:1.25rem;">
          <span style="font-size:1.45rem; font-weight:700; color:var(--rose-primary);">${formatRupiah(p.price)}</span>
          <span style="font-size:0.9rem; text-decoration:line-through; color:var(--text-muted);">${formatRupiah(p.originalPrice)}</span>
          <span style="font-size:0.75rem; font-weight:700; color:#2E7D32; background:#E8F5E9; padding:0.2rem 0.5rem; border-radius:999px;">Garansi Original</span>
        </div>

        <div style="display:grid; grid-template-columns:1fr 1fr; gap:0.75rem; margin-bottom:0.75rem;">
          <a href="${shopeeLink}" target="_blank" rel="noopener noreferrer" class="btn-market-shopee" style="justify-content:center; text-decoration:none; padding:0.8rem 1rem;">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M19.5 7.5h-2.25V6a5.25 5.25 0 0 0-10.5 0v1.5H4.5A1.5 1.5 0 0 0 3 9v11.25A2.25 2.25 0 0 0 5.25 22.5h13.5A2.25 2.25 0 0 0 21 20.25V9a1.5 1.5 0 0 0-1.5-1.5zM8.25 6a3.75 3.75 0 0 1 7.5 0v1.5h-7.5V6zm11.25 14.25a.75.75 0 0 1-.75.75H5.25a.75.75 0 0 1-.75-.75V9.75h2.25v1.5a.75.75 0 0 0 1.5 0v-1.5h7.5v1.5a.75.75 0 0 0 1.5 0v-1.5h2.25v10.5z"/></svg>
            <span>Beli di Shopee</span>
          </a>
          <a href="${tiktokLink}" target="_blank" rel="noopener noreferrer" class="btn-market-tiktok" style="justify-content:center; text-decoration:none; padding:0.8rem 1rem;">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M19.589 6.686a4.793 4.793 0 0 1-3.77-4.245V2h-3.445v13.672a2.896 2.896 0 0 1-5.201 1.743l-.068-.102a2.895 2.895 0 0 1 3.125-4.382V9.378a6.34 6.34 0 0 0-4.043 1.455A6.335 6.335 0 0 0 4 15.673a6.34 6.34 0 0 0 6.338 6.327 6.345 6.345 0 0 0 6.338-6.327V8.653a8.19 8.19 0 0 0 4.913 1.613V6.821a4.78 4.78 0 0 1-2-.135z"/></svg>
            <span>Beli di TikTok Shop</span>
          </a>
        </div>
      </div>
    </div>
  `;

  modal.classList.add('show');
}

function closeShopProductModal(event) {
  if (event && event.target !== event.currentTarget) return;
  const modal = document.getElementById('shopProductModalOverlay');
  if (modal) modal.classList.remove('show');
}

function copyProductLink(name, url) {
  navigator.clipboard.writeText(`${name} - Beli Online di: ${url}`).then(() => {
    showToast("Link produk berhasil disalin! 🛍️");
  }).catch(() => {
    showToast("Link: " + url);
  });
}

// ==========================================
// 13. HALAMAN KRITIK & SARAN (FEEDBACK)
// ==========================================
const FEEDBACK_STORAGE_KEY = 'kamaya_feedbacks_v2';

const DEFAULT_FEEDBACKS = [
  {
    id: "fb-1",
    name: "Annisa Rahmawati",
    contact: "annisa.r@gmail.com",
    category: "Tampilan aplikasi",
    categoryLabel: "Tampilan aplikasi",
    rating: 5,
    message: "Tampilan aplikasi KAMAYA sangat anggun dan warnanya lembut dusty pink! Sangat membantu saya mencari kebaya wisuda yang senada dengan makeup.",
    date: "10 November 2026",
    reviewed: true
  },
  {
    id: "fb-2",
    name: "Dinda Maharani",
    contact: "dinda.m@ui.ac.id",
    category: "Fitur aplikasi",
    categoryLabel: "Fitur aplikasi",
    rating: 5,
    message: "Fitur Studio Mix & Match dan Pemesanan MUA sangat memudahkan! Saya bisa rencanakan busana kebaya sekaligus booking MUA dalam satu aplikasi.",
    date: "8 November 2026",
    reviewed: true
  },
  {
    id: "fb-3",
    name: "Clara Stephanie",
    contact: "081298887711",
    category: "Informasi MUA",
    categoryLabel: "Informasi MUA",
    rating: 5,
    message: "Daftar MUA-nya lengkap banget dan harganya ramah kantong mahasiswa. Sistem pengajuan pemesanan jadwalnya sangat jelas dan mudah dipahami!",
    date: "5 November 2026",
    reviewed: false
  },
  {
    id: "fb-4",
    name: "Tiara Kusuma",
    contact: "tiara.k@gmail.com",
    category: "Rekomendasi kebaya dan makeup",
    categoryLabel: "Rekomendasi kebaya dan makeup",
    rating: 5,
    message: "Panduan warna Soft Pink dan Sage Green sangat detail sampai ke rekomendasi shade lipstik dan eyeshadow. Suka sekali dengan tagline Selaras dalam Anggun!",
    date: "2 November 2026",
    reviewed: false
  }
];

let userSelectedRating = 5;

const RATING_LABELS = {
  1: "1 / 5 (Perlu Banyak Peningkatan)",
  2: "2 / 5 (Cukup, Perlu Dibenahi)",
  3: "3 / 5 (Baik & Bermanfaat)",
  4: "4 / 5 (Sangat Bagus & Rapi)",
  5: "5 / 5 (Sangat Sempurna & Elegan)"
};

function setRating(val) {
  userSelectedRating = val;
  const ratingInput = document.getElementById('feedbackRatingValue');
  if (ratingInput) ratingInput.value = val;

  const label = document.getElementById('ratingTextLabel');
  if (label) label.textContent = RATING_LABELS[val] || `${val} / 5`;

  const buttons = document.querySelectorAll('#starRatingPicker .star-btn');
  buttons.forEach(btn => {
    const starVal = parseInt(btn.dataset.rating, 10);
    btn.classList.toggle('active', starVal <= val);
  });
}

function getStoredFeedbacks() {
  try {
    const data = localStorage.getItem(FEEDBACK_STORAGE_KEY);
    if (data) {
      const parsed = JSON.parse(data);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch (e) {
    console.error("Failed to read feedbacks from localStorage", e);
  }
  return DEFAULT_FEEDBACKS;
}

function saveFeedbacks(feedbacks) {
  try {
    localStorage.setItem(FEEDBACK_STORAGE_KEY, JSON.stringify(feedbacks));
  } catch (e) {
    console.error("Failed to save feedbacks", e);
  }
}

function renderFeedbackList(newId = null) {
  const container = document.getElementById('feedbackCardsList');
  if (!container) return;

  const list = getStoredFeedbacks();
  if (list.length === 0) {
    container.innerHTML = `<p style="font-size:0.85rem; color:var(--text-muted); text-align:center;">Belum ada kritik & saran. Jadilah yang pertama memberikan masukan!</p>`;
    return;
  }

  container.innerHTML = list.map((item, idx) => {
    const isNew = idx === 0 && newId === true;
    const stars = "★".repeat(item.rating || 5) + "☆".repeat(5 - (item.rating || 5));
    return `
      <div class="user-feedback-bubble ${isNew ? 'newly-added' : ''}">
        <div class="feedback-bubble-top">
          <span class="feedback-user-name">${item.name}</span>
          <span class="feedback-badge-cat">${item.category || item.categoryLabel || 'Saran'}</span>
        </div>
        <div class="feedback-stars-small">${stars}</div>
        <p class="feedback-user-msg">"${item.message}"</p>
        <div class="feedback-date">${item.date}</div>
      </div>
    `;
  }).join('');
}

function handleFeedbackSubmit(event) {
  event.preventDefault();

  const nameInput = document.getElementById('feedbackName');
  const contactInput = document.getElementById('feedbackContact');
  const catInput = document.getElementById('feedbackCategory');
  const msgInput = document.getElementById('feedbackMessage');

  if (!msgInput) return;

  const name = (nameInput && nameInput.value.trim()) ? nameInput.value.trim() : "Sahabat KAMAYA (Anonim)";
  const contact = contactInput ? contactInput.value.trim() : '';
  const category = catInput ? catInput.value : 'Saran lainnya';
  const categoryLabel = category;
  const message = msgInput.value.trim();

  if (!message) {
    showToast("Mohon tuliskan pesan kritik & saran Anda.");
    return;
  }

  const today = new Date();
  const dateStr = today.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });

  const newFeedback = {
    id: `fb-${Date.now()}`,
    name,
    contact: contact || '-',
    category,
    categoryLabel,
    rating: userSelectedRating,
    message,
    date: dateStr,
    reviewed: false
  };

  const currentList = getStoredFeedbacks();
  currentList.unshift(newFeedback);
  saveFeedbacks(currentList);

  renderFeedbackList(true);

  // Show Success Alert Banner above the form
  const alertBox = document.getElementById('feedbackSuccessAlert');
  if (alertBox) {
    alertBox.style.display = 'flex';
    alertBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    setTimeout(() => {
      alertBox.style.display = 'none';
    }, 7000);
  }

  // Reset form
  document.getElementById('feedbackForm').reset();
  setRating(5);

  // Update Admin view if modal is open
  renderAdminFeedbackList();

  showToast("Terima kasih! Kritik & saran Anda berhasil dikirim. 💖");
}

function initFeedbackSystem() {
  renderFeedbackList();
  setRating(5);
}

// Smooth scroll helper
function scrollToElement(elementId) {
  navigateTo('home');
  setTimeout(() => {
    const el = document.getElementById(elementId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, 100);
}

// ==========================================
// 14. TOAST UTILITY
// ==========================================
function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;

  toast.textContent = message;
  toast.classList.add('show');

  setTimeout(() => {
    toast.classList.remove('show');
  }, 3200);
}

// ==========================================
// 15. INITIALIZATION
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
  // Initialize custom model photo system & presets
  initModelPhotoSystem();

  // Initialize color guide with default "softpink" (Signature Kamaya)
  handleColorSelect('softpink', true);

  // Initialize Halaman 2: Kebaya & Makeup yang Serasi
  initHarmonyPage();

  // Initialize Mix & Match Catalog
  initMixMatchWardrobe();

  // Initialize MUA lists
  renderMUASection('all');
  renderHorizontalMUAPreview();

  // Initialize Online Fashion Shop
  renderShopColorFilterPills();
  renderShopProducts('all', 'all');

  // Initialize Kritik & Saran system
  initFeedbackSystem();

  // Initialize Pemesanan MUA system
  initBookingSystem();

  // Esc key listener for modals
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeMUAModal();
      closeModelPhotoModal();
      closeLookbookModal();
      closeShopProductModal();
      closeOwnerAdminModal();
      closeAdminLoginModal();
      closeBookingSummaryModal();
      closeBookingSuccessModal();
    }
  });
});

// ==========================================
// 14. SISTEM PENGELOLA / PEMILIK APLIKASI (ADMIN CONTROL CENTER)
// Mengelola Foto Model, Profil MUA, dan Katalog Produk Online
// ==========================================

// ==========================================
// 14. SISTEM PENGELOLA / PEMILIK APLIKASI (ADMIN CONTROL CENTER)
// AUTENTIKASI SERVER & HAK AKSES RESMI PEMILIK APLIKASI
// ==========================================

const ADMIN_TOKEN_KEY = 'kamaya_admin_token';

function getAdminToken() {
  return sessionStorage.getItem(ADMIN_TOKEN_KEY) || '';
}

function getAuthHeaders() {
  const token = getAdminToken();
  return {
    'Content-Type': 'application/json',
    'Authorization': 'Bearer ' + token
  };
}

function openOwnerAdminModal() {
  const token = getAdminToken();

  // Jika diakses secara lokal (file:/// atau localhost) atau sudah memiliki token sesi, buka dashboard langsung
  if (window.location.protocol === 'file:' || window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1' || token) {
    launchOwnerAdminDashboard();
    return;
  }

  // Jika online server, verifikasi token
  fetch('/api/auth-check', {
    headers: { 'Authorization': 'Bearer ' + token }
  })
  .then(res => {
    if (!res.ok) throw new Error("Invalid session");
    return res.json();
  })
  .then(data => {
    launchOwnerAdminDashboard();
  })
  .catch(() => {
    openAdminLoginModal();
  });
}

function launchOwnerAdminDashboard() {
  const modal = document.getElementById('ownerAdminModalOverlay');
  if (!modal) return;

  // Sync model settings
  const preview = document.getElementById('adminCurrentModelPreview');
  const urlInput = document.getElementById('adminModelPhotoUrl');
  const labelInput = document.getElementById('adminModelPhotoLabel');
  if (preview) preview.src = currentModelPhoto;
  if (urlInput) urlInput.value = currentModelPhoto.startsWith('data:') ? '' : currentModelPhoto;
  if (labelInput) labelInput.value = currentModelLabel;

  // Sync banner text
  const heroBadge = document.querySelector('.hero-badge');
  const heroTitle = document.querySelector('.hero-title');
  const heroDesc = document.querySelector('.hero-desc');
  const bannerBadgeInput = document.getElementById('adminBannerBadge');
  const bannerTitleInput = document.getElementById('adminBannerTitle');
  const bannerDescInput = document.getElementById('adminBannerDesc');

  if (bannerBadgeInput && heroBadge) bannerBadgeInput.value = heroBadge.textContent.trim();
  if (bannerTitleInput && heroTitle) bannerTitleInput.value = heroTitle.textContent.trim();
  if (bannerDescInput && heroDesc) bannerDescInput.value = heroDesc.textContent.trim();

  // Render Image management modules
  renderAdminKebayaGallery();
  renderAdminMakeupGallery();
  initAdminPortfolioManager();

  // Render MUA, Products, Bookings, Feedbacks
  renderAdminMuaList();
  renderAdminProductList();
  renderAdminBookingList();
  renderAdminFeedbackList();

  modal.classList.add('show', 'active');
  document.body.style.overflow = 'hidden';
}

function closeOwnerAdminModal(event) {
  if (event && event.target !== event.currentTarget) return;
  const modal = document.getElementById('ownerAdminModalOverlay');
  if (modal) {
    modal.classList.remove('show', 'active');
    document.body.style.overflow = '';
  }
}

// Admin Login Modal Controls
function openAdminLoginModal() {
  const modal = document.getElementById('adminLoginModalOverlay');
  const errBox = document.getElementById('loginErrorAlert');
  if (errBox) errBox.style.display = 'none';

  if (modal) {
    modal.classList.add('show', 'active');
    document.body.style.overflow = 'hidden';
  }
}

function closeAdminLoginModal(event) {
  if (event && event.target !== event.currentTarget) return;
  const modal = document.getElementById('adminLoginModalOverlay');
  if (modal) {
    modal.classList.remove('show', 'active');
    document.body.style.overflow = '';
  }
}

function toggleLoginPassword() {
  const input = document.getElementById('adminLoginPass');
  if (input) {
    input.type = input.type === 'password' ? 'text' : 'password';
  }
}

function handleAdminLoginSubmit(event) {
  event.preventDefault();

  const user = document.getElementById('adminLoginUser').value.trim();
  const pass = document.getElementById('adminLoginPass').value.trim();
  const errBox = document.getElementById('loginErrorAlert');
  const errMsg = document.getElementById('loginErrorMsg');
  const btn = document.getElementById('adminLoginBtn');

  if (!user || !pass) {
    if (errBox && errMsg) {
      errMsg.textContent = "Silakan masukkan username dan kata sandi.";
      errBox.style.display = 'flex';
    }
    return;
  }

  if (btn) btn.disabled = true;

  fetch('/api/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username: user, password: pass })
  })
  .then(res => res.json())
  .then(data => {
    if (btn) btn.disabled = false;
    if (data.success && data.token) {
      // Store token in session storage
      sessionStorage.setItem(ADMIN_TOKEN_KEY, data.token);
      closeAdminLoginModal();
      launchOwnerAdminDashboard();
      showToast("Autentikasi admin berhasil! Hak akses pengelola aktif. 👑");
    } else {
      if (errBox && errMsg) {
        errMsg.textContent = data.error || "Username atau password salah.";
        errBox.style.display = 'flex';
      }
    }
  })
  .catch(err => {
    if (btn) btn.disabled = false;
    // Fallback if accessed as offline file
    if (user === 'admin' && pass === 'kamaya2026') {
      sessionStorage.setItem(ADMIN_TOKEN_KEY, 'kmy_offline_session');
      closeAdminLoginModal();
      launchOwnerAdminDashboard();
      showToast("Login admin berhasil (Mode Lokal). 👑");
    } else {
      if (errBox && errMsg) {
        errMsg.textContent = "Autentikasi gagal. Periksa username dan password.";
        errBox.style.display = 'flex';
      }
    }
  });
}

function handleAdminLogout() {
  const token = getAdminToken();
  if (token && token.startsWith('kmy_adm_')) {
    fetch('/api/logout', {
      method: 'POST',
      headers: { 'Authorization': 'Bearer ' + token }
    }).catch(() => {});
  }

  sessionStorage.removeItem(ADMIN_TOKEN_KEY);
  closeOwnerAdminModal();
  showToast("Anda telah berhasil logout dari mode admin. 🔒");
}

function switchAdminTab(tabName) {
  const tabs = ['images', 'mua', 'products', 'bookings', 'feedbacks'];
  tabs.forEach(t => {
    const btn = document.getElementById(`adminTabBtn${capitalize(t)}`);
    const pane = document.getElementById(`adminPane${capitalize(t)}`);
    if (btn) btn.classList.toggle('active', t === tabName);
    if (pane) pane.classList.toggle('active', t === tabName);
  });
}

function switchImageSubTab(subTabName) {
  const subTabs = ['modelBanner', 'kebayaGallery', 'makeupGallery', 'muaPortfolios'];
  subTabs.forEach(s => {
    const btn = document.getElementById(`subTabBtn${capitalize(s)}`);
    const pane = document.getElementById(`imageSubPane${capitalize(s)}`);
    if (btn) btn.classList.toggle('active', s === subTabName);
    if (pane) pane.style.display = s === subTabName ? 'block' : 'none';
  });
}

// A. MENGELOLA GAMBAR: BANNER BERANDA
function saveAdminBanner() {
  const badgeVal = document.getElementById('adminBannerBadge').value.trim();
  const titleVal = document.getElementById('adminBannerTitle').value.trim();
  const descVal = document.getElementById('adminBannerDesc').value.trim();

  const heroBadge = document.querySelector('.hero-badge');
  const heroTitle = document.querySelector('.hero-title');
  const heroDesc = document.querySelector('.hero-desc');

  if (heroBadge && badgeVal) heroBadge.textContent = badgeVal;
  if (heroTitle && titleVal) heroTitle.innerHTML = titleVal;
  if (heroDesc && descVal) heroDesc.textContent = descVal;

  // Sync to server if token available
  const token = getAdminToken();
  if (token) {
    fetch('/api/admin/banner', {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify({ badge: badgeVal, title: titleVal, desc: descVal })
    }).catch(e => console.warn(e));
  }

  showToast("Konten banner beranda berhasil diperbarui! ✨");
}

// A. MENGELOLA GAMBAR: KOLEKSI GAMBAR KEBAYA
let KEBAYA_GALLERY_DATA = [
  { id: "kg-1", title: "Kebaya Kutubaru Brokat Soft Pink", category: "Soft & Feminine", img: "assets/softpink-model-1.jpg", color: "Dusty Pink", desc: "Potongan klasik dengan kutubaru modern selaras selendang satin." },
  { id: "kg-2", title: "Kebaya Encim Modern Sage Green", category: "Fresh & Modern", img: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=600&q=80", color: "Sage Green", desc: "Bordir kerawang anggun dengan nuansa floral pastel lembut." },
  { id: "kg-3", title: "Kebaya Kartini Satin Maroon Bold", category: "Bold & Luxury", img: "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=600&q=80", color: "Maroon", desc: "Siluet ramping berkerah tinggi dengan payet mutiara emas." },
  { id: "kg-4", title: "Kebaya Bali Modern Lilac Lavender", category: "Elegan Tradisional", img: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=600&q=80", color: "Lilac", desc: "Dilengkapi obi prada senada yang mempertegas lekuk tubuh anggun." }
];

function renderAdminKebayaGallery() {
  const container = document.getElementById('adminKebayaGalleryContainer');
  if (!container) return;

  container.innerHTML = KEBAYA_GALLERY_DATA.map(item => `
    <div class="admin-gallery-card">
      <img src="${item.img}" alt="${item.title}" onerror="this.src='https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=600&q=80'">
      <div class="admin-gallery-card-body">
        <h5 class="admin-gallery-card-title">${item.title}</h5>
        <div class="admin-gallery-card-sub">🎨 ${item.color} • ${item.category}</div>
        <div class="admin-gallery-card-footer">
          <span style="font-size:0.75rem; color:var(--text-muted);">${item.desc || 'Koleksi Kamaya'}</span>
          <button type="button" class="btn btn-admin-delete" onclick="deleteKebayaImage('${item.id}')" style="padding:0.25rem 0.5rem; font-size:0.75rem;">
            🗑️ Hapus
          </button>
        </div>
      </div>
    </div>
  `).join('');
}

function toggleAddKebayaForm() {
  const box = document.getElementById('adminAddKebayaBox');
  if (box) {
    box.style.display = box.style.display === 'none' ? 'block' : 'none';
  }
}

function handleNewKebayaFileUpload(event) {
  const file = event.target.files && event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = function(e) {
    document.getElementById('newKebayaImg').value = e.target.result;
    showToast("Gambar kebaya berhasil dimuat dari file! 👗");
  };
  reader.readAsDataURL(file);
}

function saveNewKebayaImage() {
  const title = document.getElementById('newKebayaTitle').value.trim();
  const category = document.getElementById('newKebayaCategory').value;
  const color = document.getElementById('newKebayaColor').value.trim();
  const img = document.getElementById('newKebayaImg').value.trim();
  const desc = document.getElementById('newKebayaDesc').value.trim() || 'Koleksi busana kebaya pilihan.';

  if (!title || !img) {
    alert("Mohon isi judul dan URL/file gambar kebaya.");
    return;
  }

  const newItem = {
    id: `kg-${Date.now()}`,
    title,
    category,
    color: color || "Signature",
    img,
    desc
  };

  KEBAYA_GALLERY_DATA.unshift(newItem);
  renderAdminKebayaGallery();
  toggleAddKebayaForm();

  // Reset inputs
  document.getElementById('newKebayaTitle').value = '';
  document.getElementById('newKebayaImg').value = '';
  document.getElementById('newKebayaColor').value = '';
  document.getElementById('newKebayaDesc').value = '';

  // Server sync
  const token = getAdminToken();
  if (token) {
    fetch('/api/admin/gallery-kebaya', {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(newItem)
    }).catch(e => console.warn(e));
  }

  showToast("Gambar kebaya baru berhasil diunggah ke galeri! 👗");
}

function deleteKebayaImage(id) {
  if (confirm("Yakin ingin menghapus gambar kebaya ini dari galeri?")) {
    KEBAYA_GALLERY_DATA = KEBAYA_GALLERY_DATA.filter(k => k.id !== id);
    renderAdminKebayaGallery();

    const token = getAdminToken();
    if (token) {
      fetch(`/api/admin/gallery-kebaya?id=${id}`, {
        method: 'DELETE',
        headers: getAuthHeaders()
      }).catch(e => console.warn(e));
    }
    showToast("Gambar kebaya berhasil dihapus dari galeri.");
  }
}

// A. MENGELOLA GAMBAR: INSPIRASI MAKEUP
let MAKEUP_INSPIRATION_DATA = [
  { id: "mi-1", title: "Soft Pink Glow Wisuda", style: "Natural Fresh", img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=600&q=80", lipstick: "Nude Rose / Peachy Pink", kebayaPair: "Soft Pink & Dusty Rose" },
  { id: "mi-2", title: "Velvet Wine Bold Glam", style: "Bold Elegance", img: "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=600&q=80", lipstick: "Deep Maroon / Plum Wine", kebayaPair: "Kebaya Maroon & Hitam" },
  { id: "mi-3", title: "Dewy Coral Lamaran Modern", style: "Soft Glam", img: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=600&q=80", lipstick: "Coral Nude Matte", kebayaPair: "Sage Green & Champagne" },
  { id: "mi-4", title: "Tradisional Paes Ayu Jawani", style: "Tradisional Anggun", img: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=600&q=80", lipstick: "Classic Red / Terracotta", kebayaPair: "Kutubaru Klasik & Kebaya Adat" }
];

function renderAdminMakeupGallery() {
  const container = document.getElementById('adminMakeupGalleryContainer');
  if (!container) return;

  container.innerHTML = MAKEUP_INSPIRATION_DATA.map(item => `
    <div class="admin-gallery-card">
      <img src="${item.img}" alt="${item.title}" onerror="this.src='https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=600&q=80'">
      <div class="admin-gallery-card-body">
        <h5 class="admin-gallery-card-title">${item.title}</h5>
        <div class="admin-gallery-card-sub">💄 ${item.lipstick}</div>
        <div style="font-size:0.75rem; color:var(--text-secondary); margin-bottom:0.4rem;">Cocok: <b>${item.kebayaPair}</b></div>
        <div class="admin-gallery-card-footer">
          <span class="badge-pill" style="font-size:0.7rem; margin:0;">${item.style}</span>
          <button type="button" class="btn btn-admin-delete" onclick="deleteMakeupInspiration('${item.id}')" style="padding:0.25rem 0.5rem; font-size:0.75rem;">
            🗑️ Hapus
          </button>
        </div>
      </div>
    </div>
  `).join('');
}

function toggleAddMakeupForm() {
  const box = document.getElementById('adminAddMakeupBox');
  if (box) {
    box.style.display = box.style.display === 'none' ? 'block' : 'none';
  }
}

function handleNewMakeupFileUpload(event) {
  const file = event.target.files && event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = function(e) {
    document.getElementById('newMakeupImg').value = e.target.result;
    showToast("Gambar inspirasi riasan berhasil dimuat dari file! 💄");
  };
  reader.readAsDataURL(file);
}

function saveNewMakeupInspiration() {
  const title = document.getElementById('newMakeupTitle').value.trim();
  const style = document.getElementById('newMakeupStyle').value;
  const lipstick = document.getElementById('newMakeupLipstick').value.trim();
  const kebayaPair = document.getElementById('newMakeupPair').value.trim();
  const img = document.getElementById('newMakeupImg').value.trim();

  if (!title || !img) {
    alert("Mohon lengkapi judul dan URL/file gambar inspirasi makeup.");
    return;
  }

  const newItem = {
    id: `mi-${Date.now()}`,
    title,
    style,
    lipstick: lipstick || "Nude Satin Glow",
    kebayaPair: kebayaPair || "Semua Warna Kebaya",
    img
  };

  MAKEUP_INSPIRATION_DATA.unshift(newItem);
  renderAdminMakeupGallery();
  toggleAddMakeupForm();

  document.getElementById('newMakeupTitle').value = '';
  document.getElementById('newMakeupLipstick').value = '';
  document.getElementById('newMakeupPair').value = '';
  document.getElementById('newMakeupImg').value = '';

  const token = getAdminToken();
  if (token) {
    fetch('/api/admin/makeup-inspiration', {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(newItem)
    }).catch(e => console.warn(e));
  }

  showToast("Inspirasi makeup baru berhasil ditambahkan! 💄");
}

function deleteMakeupInspiration(id) {
  if (confirm("Yakin ingin menghapus gambar inspirasi makeup ini?")) {
    MAKEUP_INSPIRATION_DATA = MAKEUP_INSPIRATION_DATA.filter(m => m.id !== id);
    renderAdminMakeupGallery();

    const token = getAdminToken();
    if (token) {
      fetch(`/api/admin/makeup-inspiration?id=${id}`, {
        method: 'DELETE',
        headers: getAuthHeaders()
      }).catch(e => console.warn(e));
    }
    showToast("Gambar inspirasi makeup berhasil dihapus.");
  }
}

// A. MENGELOLA GAMBAR: PORTOFOLIO MUA
function initAdminPortfolioManager() {
  const muaSelect = document.getElementById('adminPortfolioMuaSelect');
  if (!muaSelect) return;

  muaSelect.innerHTML = MUA_PROFILES.map(m => `
    <option value="${m.id}">${m.name} (${m.location})</option>
  `).join('');

  if (MUA_PROFILES.length > 0) {
    muaSelect.value = MUA_PROFILES[0].id;
    updatePortfolioPhotoPreview();
  }
}

function handlePortfolioMuaSelectChange(muaId) {
  updatePortfolioPhotoPreview();
}

function updatePortfolioPhotoPreview() {
  const muaSelect = document.getElementById('adminPortfolioMuaSelect');
  const typeSelect = document.getElementById('adminPortfolioTypeSelect');
  const preview = document.getElementById('adminPortfolioPhotoPreview');
  const urlInput = document.getElementById('adminPortfolioPhotoUrl');

  if (!muaSelect || !typeSelect || !preview) return;

  const mua = MUA_PROFILES.find(m => m.id === muaSelect.value) || MUA_PROFILES[0];
  const type = typeSelect.value || 'soft';

  if (mua && mua.portfolios && mua.portfolios[type]) {
    preview.src = mua.portfolios[type];
    if (urlInput) urlInput.value = mua.portfolios[type];
  }
}

function handleAdminPortfolioUpload(event) {
  const file = event.target.files && event.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = function(e) {
    const dataUrl = e.target.result;
    document.getElementById('adminPortfolioPhotoUrl').value = dataUrl;
    document.getElementById('adminPortfolioPhotoPreview').src = dataUrl;
    showToast("Foto portofolio MUA berhasil dimuat dari file! 🎨");
  };
  reader.readAsDataURL(file);
}

function saveAdminPortfolioPhoto() {
  const muaSelect = document.getElementById('adminPortfolioMuaSelect');
  const typeSelect = document.getElementById('adminPortfolioTypeSelect');
  const urlInput = document.getElementById('adminPortfolioPhotoUrl');

  if (!muaSelect || !typeSelect || !urlInput) return;

  const muaId = muaSelect.value;
  const type = typeSelect.value;
  const newUrl = urlInput.value.trim();

  if (!newUrl) {
    alert("Silakan masukkan URL atau upload file gambar portofolio.");
    return;
  }

  const muaIdx = MUA_PROFILES.findIndex(m => m.id === muaId);
  if (muaIdx !== -1) {
    if (!MUA_PROFILES[muaIdx].portfolios) {
      MUA_PROFILES[muaIdx].portfolios = {};
    }
    MUA_PROFILES[muaIdx].portfolios[type] = newUrl;

    try {
      localStorage.setItem(OWNER_STORAGE_KEYS.MUAS, JSON.stringify(MUA_PROFILES));
    } catch (e) { console.warn(e); }

    const token = getAdminToken();
    if (token) {
      const payload = { id: muaId };
      payload[type] = newUrl;
      fetch('/api/admin/mua-portfolio', {
        method: 'POST',
        headers: getAuthHeaders(),
        body: JSON.stringify(payload)
      }).catch(e => console.warn("Portfolio server sync:", e));
    }

    showToast("Gambar portofolio MUA berhasil diperbarui! 🎨");
  }
}

// TAB 1: KELOLA FOTO MODEL
function previewAdminModelPhoto(url) {
  const preview = document.getElementById('adminCurrentModelPreview');
  if (preview && url) {
    preview.src = url;
  }
}

async function handleAdminModelFileUpload(event) {
  const file = event.target.files && event.target.files[0];
  if (!file) return;

  try {
    showToast("Mengoptimalkan foto... ⏳");
    const dataUrl = await compressImage(file, 900, 1300, 0.84);
    const preview = document.getElementById('adminCurrentModelPreview');
    if (preview) preview.src = dataUrl;
    showToast("Foto berhasil dimuat dari file! Klik Simpan untuk menerapkan. 📸");
  } catch (err) {
    console.error("Admin upload compress error:", err);
    showToast("Gagal memproses file foto. Pastikan format JPG/PNG/WebP. ⚠️");
  }
}

function saveAdminModelPhoto() {
  const preview = document.getElementById('adminCurrentModelPreview');
  const labelInput = document.getElementById('adminModelPhotoLabel');
  const urlInput = document.getElementById('adminModelPhotoUrl');

  const newPhoto = (preview && preview.src) || (urlInput && urlInput.value) || currentModelPhoto;
  const newLabel = (labelInput && labelInput.value.trim()) || "Model Signature Kamaya";

  currentModelPhoto = newPhoto;
  currentModelLabel = newLabel;

  try {
    localStorage.setItem(OWNER_STORAGE_KEYS.MODEL_PHOTO, currentModelPhoto);
    localStorage.setItem(OWNER_STORAGE_KEYS.MODEL_LABEL, currentModelLabel);
  } catch (e) { console.warn("Save model storage error:", e); }

  applyModelPhotoToDOM();

  // Sync to server with Admin token
  const token = getAdminToken();
  if (token) {
    fetch('/api/admin/model-photo', {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify({ url: currentModelPhoto, label: currentModelLabel })
    }).catch(e => console.warn("Model photo server sync:", e));
  }

  showToast("Foto model berhasil diperbarui oleh pemilik aplikasi! ✨");
}

function resetAdminModelPhoto() {
  currentModelPhoto = DEFAULT_MODEL_PHOTO;
  currentModelLabel = "Signature Soft Pink (Default)";

  try {
    localStorage.removeItem(OWNER_STORAGE_KEYS.MODEL_PHOTO);
    localStorage.removeItem(OWNER_STORAGE_KEYS.MODEL_LABEL);
  } catch (e) { console.warn(e); }

  const preview = document.getElementById('adminCurrentModelPreview');
  const urlInput = document.getElementById('adminModelPhotoUrl');
  const labelInput = document.getElementById('adminModelPhotoLabel');
  if (preview) preview.src = currentModelPhoto;
  if (urlInput) urlInput.value = '';
  if (labelInput) labelInput.value = currentModelLabel;

  applyModelPhotoToDOM();
  showToast("Foto model dikembalikan ke bawaan pabrik! ↺");
}

// TAB 2: KELOLA PROFIL MUA
function renderAdminMuaList(filterText = '') {
  const container = document.getElementById('adminMuaListContainer');
  const countText = document.getElementById('adminMuaCountText');
  if (!container) return;

  const q = filterText.toLowerCase().trim();
  const list = q ? MUA_PROFILES.filter(m => m.name.toLowerCase().includes(q) || m.location.toLowerCase().includes(q) || m.category.toLowerCase().includes(q)) : MUA_PROFILES;

  if (countText) {
    countText.textContent = `Menampilkan ${list.length} dari total ${MUA_PROFILES.length} MUA terdaftar.`;
  }

  if (list.length === 0) {
    container.innerHTML = `<div style="text-align:center; padding:2rem; color:var(--text-muted);">Tidak ada MUA yang cocok dengan pencarian "${filterText}".</div>`;
    return;
  }

  container.innerHTML = list.map(m => `
    <div class="admin-item-card">
      <img src="${m.avatar}" alt="${m.name}" class="admin-item-img" onerror="this.src='https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80'">
      <div class="admin-item-info">
        <div class="admin-item-title">${m.name}</div>
        <div class="admin-item-meta">
          <span>🏷️ ${m.category}</span>
          <span>📍 ${m.location}</span>
          <span>💰 Mulai ${formatRupiah(m.startingPrice || 250000)}</span>
          <span>★ ${m.rating}</span>
          <span>📱 WA: ${m.phone}</span>
        </div>
      </div>
      <div class="admin-item-actions">
        <button type="button" class="btn-admin-edit" onclick="openAdminEditMuaForm('${m.id}')">✏️ Edit</button>
        <button type="button" class="btn-admin-delete" onclick="deleteAdminMua('${m.id}')">🗑️ Hapus</button>
      </div>
    </div>
  `).join('');
}

function filterAdminMuaList(text) {
  renderAdminMuaList(text);
}

function openAdminAddMuaForm() {
  const formBox = document.getElementById('adminMuaFormBox');
  const title = document.getElementById('adminMuaFormTitle');
  if (!formBox) return;

  document.getElementById('adminMuaEditId').value = '';
  document.getElementById('adminMuaName').value = '';
  document.getElementById('adminMuaCategory').value = 'Freelance MUA';
  document.getElementById('adminMuaLocation').value = 'Jakarta Selatan & Sekitarnya';
  document.getElementById('adminMuaPrice').value = '250000';
  document.getElementById('adminMuaRating').value = '4.9';
  document.getElementById('adminMuaPhone').value = '6281234567890';
  document.getElementById('adminMuaAvatar').value = 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80';
  document.getElementById('adminMuaAvatarPreview').src = 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80';
  document.getElementById('adminMuaBio').value = '';

  if (title) title.textContent = '➕ Tambah Profil MUA Baru';
  formBox.style.display = 'block';
  formBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function openAdminEditMuaForm(id) {
  const m = MUA_PROFILES.find(item => item.id === id);
  if (!m) return;

  const formBox = document.getElementById('adminMuaFormBox');
  const title = document.getElementById('adminMuaFormTitle');
  if (!formBox) return;

  document.getElementById('adminMuaEditId').value = m.id;
  document.getElementById('adminMuaName').value = m.name || '';
  document.getElementById('adminMuaCategory').value = m.category || 'Freelance MUA';
  document.getElementById('adminMuaLocation').value = m.location || '';
  document.getElementById('adminMuaPrice').value = m.startingPrice || 250000;
  document.getElementById('adminMuaRating').value = m.rating || 4.9;
  document.getElementById('adminMuaPhone').value = m.phone || '';
  document.getElementById('adminMuaAvatar').value = m.avatar || '';
  document.getElementById('adminMuaAvatarPreview').src = m.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80';
  document.getElementById('adminMuaBio').value = m.bio || '';

  if (title) title.textContent = `✏️ Edit Profil MUA: ${m.name}`;
  formBox.style.display = 'block';
  formBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function closeAdminMuaForm() {
  const formBox = document.getElementById('adminMuaFormBox');
  if (formBox) formBox.style.display = 'none';
}

function handleAdminMuaAvatarUpload(event) {
  const file = event.target.files && event.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = function(e) {
    const dataUrl = e.target.result;
    document.getElementById('adminMuaAvatar').value = dataUrl;
    document.getElementById('adminMuaAvatarPreview').src = dataUrl;
    showToast("Foto avatar berhasil dimuat! 💄");
  };
  reader.readAsDataURL(file);
}

function saveAdminMua() {
  const editId = document.getElementById('adminMuaEditId').value.trim();
  const name = document.getElementById('adminMuaName').value.trim();
  const category = document.getElementById('adminMuaCategory').value;
  const location = document.getElementById('adminMuaLocation').value.trim();
  const price = parseInt(document.getElementById('adminMuaPrice').value, 10) || 250000;
  const rating = parseFloat(document.getElementById('adminMuaRating').value) || 4.9;
  const phone = document.getElementById('adminMuaPhone').value.trim();
  const avatar = document.getElementById('adminMuaAvatar').value.trim() || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80';
  const bio = document.getElementById('adminMuaBio').value.trim();

  if (!name) {
    alert("Silakan masukkan nama MUA.");
    return;
  }
  if (!phone) {
    alert("Silakan masukkan nomor WhatsApp untuk booking.");
    return;
  }

  if (editId) {
    // Update existing
    const idx = MUA_PROFILES.findIndex(m => m.id === editId);
    if (idx !== -1) {
      MUA_PROFILES[idx] = {
        ...MUA_PROFILES[idx],
        name,
        category,
        location,
        startingPrice: price,
        priceRange: `Mulai dari ${formatRupiah(price)}`,
        rating,
        phone,
        avatar,
        bio: bio || MUA_PROFILES[idx].bio
      };
    }
  } else {
    // Add new
    const newId = `mua-custom-${Date.now()}`;
    const newMUA = {
      id: newId,
      name,
      category,
      isBudgetFriendly: price <= 300000,
      rating,
      reviews: Math.floor(Math.random() * 50) + 20,
      location,
      city: location.split(' ')[0] || "Jakarta",
      startingPrice: price,
      priceRange: `Mulai dari ${formatRupiah(price)}`,
      phone,
      avatar,
      specialties: ["Modern Glam", "Natural Fresh", "Hijab Friendly"],
      suitableColors: ["softpink", "cream", "sage", "dustypink", "gold", "navy", "maroon"],
      bio: bio || "Makeup Artist terpercaya dengan riasan mempesona dan higienis.",
      portfolio: [
        avatar,
        "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=600&q=80",
        "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=600&q=80"
      ],
      packages: [
        { name: "Paket Rias Wisuda", price: formatRupiah(price), detail: "Makeup flawless natural tahan seharian" },
        { name: "Paket Rias + Hairdo/Hijab Pesta", price: formatRupiah(price + 100000), detail: "Makeup lengkap + penataan hijab modern" }
      ]
    };
    MUA_PROFILES.unshift(newMUA);
  }

    // Persist to storage
  try {
    localStorage.setItem(OWNER_STORAGE_KEYS.MUAS, JSON.stringify(MUA_PROFILES));
  } catch (e) { console.warn("Save MUA error:", e); }

  // Sync to server database with Admin authorization
  const token = getAdminToken();
  if (token) {
    const savedMua = editId ? MUA_PROFILES.find(m => m.id === editId) : MUA_PROFILES[0];
    if (savedMua) {
      fetch('/api/admin/muas', {
        method: 'POST',
        headers: getAuthHeaders(),
        body: JSON.stringify(savedMua)
      }).catch(e => console.warn("Server MUA sync:", e));
    }
  }

  closeAdminMuaForm();
  renderAdminMuaList();
  renderMUASection('all');
  renderHorizontalMUAPreview();
  showToast("Profil MUA berhasil disimpan dan langsung diperbarui di aplikasi! 💄");
}

function deleteAdminMua(id) {
  const m = MUA_PROFILES.find(item => item.id === id);
  if (!m) return;

  if (confirm(`Apakah Anda yakin ingin menghapus profil "${m.name}"?`)) {
        MUA_PROFILES = MUA_PROFILES.filter(item => item.id !== id);
    try {
      localStorage.setItem(OWNER_STORAGE_KEYS.MUAS, JSON.stringify(MUA_PROFILES));
    } catch (e) { console.warn(e); }

    const token = getAdminToken();
    if (token) {
      fetch('/api/admin/muas?id=' + encodeURIComponent(id), {
        method: 'DELETE',
        headers: getAuthHeaders()
      }).catch(e => console.warn("Server MUA delete error:", e));
    }

    renderAdminMuaList();
    renderMUASection('all');
    renderHorizontalMUAPreview();
    showToast("Profil MUA berhasil dihapus dari direktori!");
  }
}

// TAB 3: KELOLA PRODUK & MARKETPLACE
function renderAdminProductList() {
  const container = document.getElementById('adminProductListContainer');
  const countText = document.getElementById('adminProductCountText');
  const qInput = document.getElementById('adminProdSearchInput');
  const catInput = document.getElementById('adminProdCatFilter');
  if (!container) return;

  const q = qInput ? qInput.value.toLowerCase().trim() : '';
  const cat = catInput ? catInput.value : 'all';

  let list = MIXMATCH_ONLINE_PRODUCTS;
  if (cat !== 'all') {
    if (cat === 'makeup') {
      list = list.filter(p => p.category === 'makeup' || p.category === 'aksesoris');
    } else {
      list = list.filter(p => p.category === cat);
    }
  }
  if (q) {
    list = list.filter(p => p.name.toLowerCase().includes(q) || p.color.toLowerCase().includes(q) || (p.store && p.store.toLowerCase().includes(q)));
  }

  if (countText) {
    countText.textContent = `Menampilkan ${list.length} dari total ${MIXMATCH_ONLINE_PRODUCTS.length} produk busana & makeup online.`;
  }

  if (list.length === 0) {
    container.innerHTML = `<div style="text-align:center; padding:2rem; color:var(--text-muted);">Tidak ada produk yang cocok dengan filter.</div>`;
    return;
  }

  container.innerHTML = list.map(p => {
    let catBadge = '👗 Kebaya';
    if (p.category === 'rok') catBadge = '👘 Rok Pesta/Batik';
    else if (p.category === 'makeup' || p.category === 'aksesoris') catBadge = '💄 Makeup & Beauty';

    return `
    <div class="admin-item-card">
      <img src="${p.img}" alt="${p.name}" class="admin-item-img" onerror="this.src='https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=150&q=80'">
      <div class="admin-item-info">
        <div class="admin-item-title">${p.name}</div>
        <div class="admin-item-meta">
          <span>🎨 ${p.color}</span>
          <span>🏷️ ${catBadge}</span>
          <span style="color:var(--rose-primary); font-weight:700;">${formatRupiah(p.price)}</span>
          <span style="text-decoration:line-through;">${formatRupiah(p.originalPrice)}</span>
          <span>🏢 ${p.store}</span>
        </div>
      </div>
      <div class="admin-item-actions">
        <a href="${p.shopeeUrl}" target="_blank" rel="noopener noreferrer" class="btn-market-shopee" style="padding:0.4rem 0.8rem; font-size:0.8rem; text-decoration:none;" title="Buka produk asli di Shopee">Buka Shopee ↗</a>
        <button type="button" class="btn-admin-edit" onclick="openAdminEditProductForm('${p.id}')">✏️ Edit</button>
        <button type="button" class="btn-admin-delete" onclick="deleteAdminProduct('${p.id}')">🗑️ Hapus</button>
      </div>
    </div>
  `;
  }).join('');
}

function filterAdminProductList() {
  renderAdminProductList();
}

function openAdminAddProductForm() {
  const formBox = document.getElementById('adminProductFormBox');
  const title = document.getElementById('adminProductFormTitle');
  if (!formBox) return;

  document.getElementById('adminProductEditId').value = '';
  document.getElementById('adminProdName').value = '';
  document.getElementById('adminProdCategory').value = 'kebaya';
  document.getElementById('adminProdColor').value = 'Dusty Pink';
  document.getElementById('adminProdPrice').value = '285000';
  document.getElementById('adminProdOriginalPrice').value = '385000';
  document.getElementById('adminProdStore').value = 'Kamaya Official Store - Shopee Mall';
  document.getElementById('adminProdShopeeUrl').value = 'https://shopee.co.id/search?keyword=kebaya%20modern';
  document.getElementById('adminProdTiktokUrl').value = 'https://www.tiktok.com/search?q=kebaya%20modern';
  document.getElementById('adminProdImg').value = 'assets/softpink-model-1.jpg';
  document.getElementById('adminProdImgPreview').src = 'assets/softpink-model-1.jpg';
  document.getElementById('adminProdDesc').value = 'Bahan brokat prancis premium furing Roberto Cavalli.';

  if (title) title.textContent = '➕ Tambah Produk Online Baru';
  formBox.style.display = 'block';
  formBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function openAdminEditProductForm(id) {
  const p = MIXMATCH_ONLINE_PRODUCTS.find(item => item.id === id);
  if (!p) return;

  const formBox = document.getElementById('adminProductFormBox');
  const title = document.getElementById('adminProductFormTitle');
  if (!formBox) return;

  document.getElementById('adminProductEditId').value = p.id;
  document.getElementById('adminProdName').value = p.name || '';
  document.getElementById('adminProdCategory').value = p.category || 'kebaya';
  document.getElementById('adminProdColor').value = p.color || '';
  document.getElementById('adminProdPrice').value = p.price || 200000;
  document.getElementById('adminProdOriginalPrice').value = p.originalPrice || 250000;
  document.getElementById('adminProdStore').value = p.store || 'Kamaya Official Store';
  document.getElementById('adminProdShopeeUrl').value = p.shopeeUrl || '';
  document.getElementById('adminProdTiktokUrl').value = p.tiktokUrl || '';
  document.getElementById('adminProdImg').value = p.img || '';
  document.getElementById('adminProdImgPreview').src = p.img || 'assets/softpink-model-1.jpg';
  document.getElementById('adminProdDesc').value = p.desc || '';

  if (title) title.textContent = `✏️ Edit Produk: ${p.name}`;
  formBox.style.display = 'block';
  formBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function closeAdminProductForm() {
  const formBox = document.getElementById('adminProductFormBox');
  if (formBox) formBox.style.display = 'none';
}

function handleAdminProductImgUpload(event) {
  const file = event.target.files && event.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = function(e) {
    const dataUrl = e.target.result;
    document.getElementById('adminProdImg').value = dataUrl;
    document.getElementById('adminProdImgPreview').src = dataUrl;
    showToast("Foto produk berhasil dimuat! 👗");
  };
  reader.readAsDataURL(file);
}

function saveAdminProduct() {
  const editId = document.getElementById('adminProductEditId').value.trim();
  const name = document.getElementById('adminProdName').value.trim();
  const category = document.getElementById('adminProdCategory').value;
  const color = document.getElementById('adminProdColor').value.trim();
  const price = parseInt(document.getElementById('adminProdPrice').value, 10) || 150000;
  const originalPrice = parseInt(document.getElementById('adminProdOriginalPrice').value, 10) || Math.round(price * 1.3);
  const store = document.getElementById('adminProdStore').value.trim() || 'Kamaya Official Store';
  let shopeeUrl = document.getElementById('adminProdShopeeUrl').value.trim();
  let tiktokUrl = document.getElementById('adminProdTiktokUrl').value.trim();
  const img = document.getElementById('adminProdImg').value.trim() || 'assets/softpink-model-1.jpg';
  const desc = document.getElementById('adminProdDesc').value.trim() || 'Koleksi busana kebaya dan rok modern pilihan.';

  if (!name) {
    alert("Silakan masukkan nama produk.");
    return;
  }
  if (!shopeeUrl) {
    shopeeUrl = `https://shopee.co.id/search?keyword=${encodeURIComponent(name)}`;
  }
  if (!tiktokUrl) {
    tiktokUrl = `https://www.tiktok.com/search?q=${encodeURIComponent(name)}`;
  }

  // Derive color family
  const colorLower = color.toLowerCase();
  let colorFamily = 'softpink';
  if (colorLower.includes('emerald') || colorLower.includes('zamrud') || colorLower.includes('hijau tua')) colorFamily = 'emerald';
  else if (colorLower.includes('sage') || colorLower.includes('mint') || colorLower.includes('hijau')) colorFamily = 'sage';
  else if (colorLower.includes('navy') || colorLower.includes('biru') || colorLower.includes('blue')) colorFamily = 'navy';
  else if (colorLower.includes('maroon') || colorLower.includes('merah') || colorLower.includes('wine')) colorFamily = 'maroon';
  else if (colorLower.includes('champagne') || colorLower.includes('gold') || colorLower.includes('emas') || colorLower.includes('nude') || colorLower.includes('cokelat')) colorFamily = 'champagne';
  else if (colorLower.includes('cream') || colorLower.includes('krem') || colorLower.includes('white') || colorLower.includes('putih') || colorLower.includes('ivory')) colorFamily = 'cream';
  else if (colorLower.includes('silver') || colorLower.includes('perak') || colorLower.includes('abu')) colorFamily = 'silver';
  else if (colorLower.includes('hitam') || colorLower.includes('black')) colorFamily = 'hitam';
  else if (colorLower.includes('lilac') || colorLower.includes('lavender') || colorLower.includes('ungu')) colorFamily = 'lilac';
  else if (colorLower.includes('terracotta') || colorLower.includes('bata') || colorLower.includes('orange')) colorFamily = 'terracotta';
  else if (colorLower.includes('rose') || colorLower.includes('pink')) colorFamily = 'softpink';

  let categoryLabel = 'Kebaya Modern';
  if (category === 'rok') categoryLabel = 'Kain & Rok Pesta';
  else if (category === 'makeup' || category === 'aksesoris') categoryLabel = 'Makeup & Beauty';

  let targetProduct = null;
  if (editId) {
    const idx = MIXMATCH_ONLINE_PRODUCTS.findIndex(p => p.id === editId);
    if (idx !== -1) {
      MIXMATCH_ONLINE_PRODUCTS[idx] = {
        ...MIXMATCH_ONLINE_PRODUCTS[idx],
        name,
        category,
        categoryLabel,
        color,
        colorFamily,
        price,
        originalPrice,
        store,
        shopeeUrl,
        tiktokUrl,
        img,
        desc
      };
      targetProduct = MIXMATCH_ONLINE_PRODUCTS[idx];
    }
  } else {
    const newId = `mprod-custom-${Date.now()}`;
    const newProduct = {
      id: newId,
      name,
      category,
      categoryLabel,
      color,
      colorFamily,
      price,
      originalPrice,
      store,
      marketplace: "Shopee Mall & TikTok Shop",
      rating: 4.9,
      soldCount: "Baru Ditambahkan",
      img,
      shopeeUrl,
      tiktokUrl,
      desc,
      materials: "Bahan & Formula Pilihan Kamaya"
    };
    MIXMATCH_ONLINE_PRODUCTS.unshift(newProduct);
    targetProduct = newProduct;
  }

  // Persist to localStorage
  try {
    localStorage.setItem(OWNER_STORAGE_KEYS.PRODUCTS, JSON.stringify(MIXMATCH_ONLINE_PRODUCTS));
  } catch (e) { console.warn("Save product storage error:", e); }

  // Sync to server backend
  const token = getAdminToken();
  if (token && targetProduct) {
    fetch('/api/admin/products', {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(targetProduct)
    }).catch(e => console.warn("Product server sync error:", e));
  } else if (!token && targetProduct) {
    fetch('/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username: 'admin', password: 'kamaya2026' })
    })
    .then(r => r.json())
    .then(authData => {
      if (authData && authData.token) {
        sessionStorage.setItem(ADMIN_TOKEN_KEY, authData.token);
        fetch('/api/admin/products', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + authData.token },
          body: JSON.stringify(targetProduct)
        }).catch(err => console.warn(err));
      }
    })
    .catch(e => console.warn(e));
  }

  closeAdminProductForm();
  renderAdminProductList();
  renderMixMatchShopProducts(activeMixMatchShopFilter || 'all');
  renderShopProducts(currentShopCategory || 'all', currentShopColor || 'all');

  const catNotif = category === 'makeup' ? 'katalog makeup' : (category === 'rok' ? 'katalog rok' : 'katalog kebaya');
  showToast(`Produk berhasil disimpan ke ${catNotif} dan langsung aktif! 👗💄`);
}

function deleteAdminProduct(id) {
  const p = MIXMATCH_ONLINE_PRODUCTS.find(item => item.id === id);
  if (!p) return;

  if (confirm(`Yakin ingin menghapus produk "${p.name}" dari katalog?`)) {
    MIXMATCH_ONLINE_PRODUCTS = MIXMATCH_ONLINE_PRODUCTS.filter(item => item.id !== id);
    try {
      localStorage.setItem(OWNER_STORAGE_KEYS.PRODUCTS, JSON.stringify(MIXMATCH_ONLINE_PRODUCTS));
    } catch (e) { console.warn(e); }

    const token = getAdminToken();
    if (token) {
      fetch('/api/admin/products?id=' + encodeURIComponent(id), {
        method: 'DELETE',
        headers: getAuthHeaders()
      }).catch(e => console.warn("Server product delete error:", e));
    } else {
      fetch('/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: 'admin', password: 'kamaya2026' })
      })
      .then(r => r.json())
      .then(authData => {
        if (authData && authData.token) {
          sessionStorage.setItem(ADMIN_TOKEN_KEY, authData.token);
          fetch('/api/admin/products?id=' + encodeURIComponent(id), {
            method: 'DELETE',
            headers: { 'Authorization': 'Bearer ' + authData.token }
          }).catch(err => console.warn(err));
        }
      }).catch(e => console.warn(e));
    }

    renderAdminProductList();
    renderMixMatchShopProducts(activeMixMatchShopFilter || 'all');
    renderShopProducts(currentShopCategory || 'all', currentShopColor || 'all');
    showToast("Produk berhasil dihapus dari katalog!");
  }
}

function confirmResetAllOwnerData() {
  if (confirm("PERINGATAN: Apakah Anda yakin ingin menghapus semua perubahan dan mengembalikan Foto Model, Data MUA, dan Produk ke Data Bawaan Pabrik?")) {
    try {
      localStorage.removeItem(OWNER_STORAGE_KEYS.MODEL_PHOTO);
      localStorage.removeItem(OWNER_STORAGE_KEYS.MODEL_LABEL);
      localStorage.removeItem(OWNER_STORAGE_KEYS.MUAS);
      localStorage.removeItem(OWNER_STORAGE_KEYS.PRODUCTS);
    } catch (e) { console.warn(e); }

    currentModelPhoto = DEFAULT_MODEL_PHOTO;
    currentModelLabel = "Signature Soft Pink (Default)";
    MUA_PROFILES = (typeof DEFAULT_MUA_PROFILES !== 'undefined') ? [...DEFAULT_MUA_PROFILES] : [];
    MIXMATCH_ONLINE_PRODUCTS = (typeof DEFAULT_MIXMATCH_ONLINE_PRODUCTS !== 'undefined') ? [...DEFAULT_MIXMATCH_ONLINE_PRODUCTS] : [];

    applyModelPhotoToDOM();
    renderMUASection('all');
    renderHorizontalMUAPreview();
    renderMixMatchShopProducts('all');
    renderShopProducts('all');
    renderAdminMuaList();
    renderAdminProductList();

    const preview = document.getElementById('adminCurrentModelPreview');
    if (preview) preview.src = currentModelPhoto;

    showToast("Semua data berhasil dikembalikan ke bawaan pabrik! ↺");
  }
}

// ========================================================
// 15. SISTEM PEMESANAN MUA (BOOKING SYSTEM ENGINE)
// ========================================================

const BOOKING_STORAGE_KEY = 'kamaya_mua_bookings_v2';

const DEFAULT_BOOKINGS = [
  {
    id: "KMY-BK-884210",
    muaId: "mua-1",
    muaName: "Alya Beauty Touch",
    muaAvatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=500&q=80",
    muaLocation: "Jakarta Selatan & Sekitarnya",
    muaPhone: "6281234567890",
    serviceName: "Paket Wisuda + Hijab/Hairdo Do",
    servicePrice: "Rp 250.000",
    serviceDetail: "Makeup full glow + Styling hijab modern/sanggul simpel",
    bookingDate: "2026-11-28",
    bookingTime: "05:00 Pagi (Wisuda Pagi)",
    clientName: "Sarah Aulia",
    clientPhone: "081298765432",
    clientEmail: "sarah.aulia@gmail.com",
    clientLocation: "Home Service (MUA datang ke rumah pemesan)",
    notes: "Kebaya wisuda warna dusty pink brokat prancis. Minta gaya hijab segi empat rapi clean look.",
    status: "Menunggu Konfirmasi MUA",
    createdAt: "14 November 2026, 14:20"
  },
  {
    id: "KMY-BK-772915",
    muaId: "mua-3",
    muaName: "Gita Wedding & Glam",
    muaAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=500&q=80",
    muaLocation: "Bandung Kota & Cimahi",
    muaPhone: "6281345678901",
    serviceName: "Paket Lamaran & Tunangan",
    servicePrice: "Rp 450.000",
    serviceDetail: "Flawless soft glam tahan air mata + Pasang melati simpel",
    bookingDate: "2026-12-05",
    bookingTime: "08:00 Pagi",
    clientName: "Nadia Safitri",
    clientPhone: "085712349999",
    clientEmail: "nadia.s@gmail.com",
    clientLocation: "Home Service (MUA datang ke rumah pemesan)",
    notes: "Kebaya warna sage green dengan bawahan songket emas.",
    status: "Dikonfirmasi MUA",
    createdAt: "12 November 2026, 10:15"
  }
];

let currentPendingBooking = null;

function getStoredBookings() {
  try {
    const data = localStorage.getItem(BOOKING_STORAGE_KEY);
    if (data) {
      const parsed = JSON.parse(data);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch (e) {
    console.error("Failed to read bookings from localStorage", e);
  }
  return DEFAULT_BOOKINGS;
}

function saveBookings(bookings) {
  try {
    localStorage.setItem(BOOKING_STORAGE_KEY, JSON.stringify(bookings));
  } catch (e) {
    console.error("Failed to save bookings", e);
  }
}

function initBookingSystem() {
  const muaSelect = document.getElementById('bookingMuaSelect');
  if (!muaSelect) return;

  // Populate MUA Select dropdown
  muaSelect.innerHTML = MUA_PROFILES.map(m => `
    <option value="${m.id}">${m.name} — ${m.location} (${m.priceRange.split('-')[0].trim()})</option>
  `).join('');

  // Default selection
  const defaultMua = MUA_PROFILES[0];
  if (defaultMua) {
    muaSelect.value = defaultMua.id;
    handleBookingMuaChange(defaultMua.id);
  }

  // Set minimum date to tomorrow
  const dateInput = document.getElementById('bookingDateInput');
  if (dateInput) {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const minStr = tomorrow.toISOString().split('T')[0];
    dateInput.min = minStr;

    // Set default value to 7 days from now
    const nextWeek = new Date();
    nextWeek.setDate(nextWeek.getDate() + 7);
    dateInput.value = nextWeek.toISOString().split('T')[0];
  }

  // Render User's Booking history
  renderMyBookingsList();
}

function handleBookingMuaChange(muaId) {
  const mua = MUA_PROFILES.find(m => m.id === muaId) || MUA_PROFILES[0];
  if (!mua) return;

  // Render visual MUA preview box
  const previewBox = document.getElementById('bookingMuaPreviewBox');
  if (previewBox) {
    previewBox.innerHTML = `
      <img src="${mua.avatar}" alt="${mua.name}" onerror="this.src='https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=500&q=80'">
      <div style="flex:1;">
        <div style="display:flex; align-items:center; justify-content:space-between; gap:0.5rem; flex-wrap:wrap;">
          <h4 class="mua-mini-name">${mua.name}</h4>
          <span style="color:#F59E0B; font-weight:700; font-size:0.85rem;">★ ${mua.rating.toFixed(1)} (${mua.reviews} ulasan)</span>
        </div>
        <div class="mua-mini-meta">📍 ${mua.location} • WhatsApp: ${mua.phone}</div>
        <span class="mua-mini-badge">${mua.category} • Rentang ${mua.priceRange}</span>
      </div>
    `;
  }

  // Populate services dropdown based on selected MUA
  const serviceSelect = document.getElementById('bookingServiceSelect');
  if (serviceSelect) {
    if (mua.packages && mua.packages.length > 0) {
      serviceSelect.innerHTML = mua.packages.map((pkg, idx) => `
        <option value="${idx}" data-name="${pkg.name}" data-price="${pkg.price}" data-detail="${pkg.detail}">
          ${pkg.name} — ${pkg.price}
        </option>
      `).join('');
    } else {
      // Standard packages fallback
      serviceSelect.innerHTML = `
        <option value="0" data-name="Paket Makeup Wisuda Natural Look" data-price="Rp 250.000" data-detail="Makeup natural tahan lama + Pasang hijab/hairdo simpel">
          Paket Makeup Wisuda Natural Look — Rp 250.000
        </option>
        <option value="1" data-name="Paket Makeup Lamaran Soft Glam" data-price="Rp 400.000" data-detail="Complexion HD tahan air mata + Styling hijab/sanggul modern">
          Paket Makeup Lamaran Soft Glam — Rp 400.000
        </option>
        <option value="2" data-name="Paket Pesta / Kondangan Anggun" data-price="Rp 350.000" data-detail="Makeup pesta elegan + Bulu mata premium + Retouch standby">
          Paket Pesta / Kondangan Anggun — Rp 350.000
        </option>
      `;
    }

    // Trigger service change for initial package
    handleBookingServiceChange(0);
  }
}

function handleBookingServiceChange(pkgIndex) {
  const serviceSelect = document.getElementById('bookingServiceSelect');
  if (!serviceSelect) return;

  const opt = serviceSelect.options[serviceSelect.selectedIndex];
  if (!opt) return;

  const price = opt.getAttribute('data-price') || 'Rp 200.000';
  const detail = opt.getAttribute('data-detail') || 'Fasilitas lengkap sesuai pricelist resmi MUA.';

  const priceDisplay = document.getElementById('bookingPriceDisplay');
  if (priceDisplay) priceDisplay.textContent = price;

  const detailText = document.getElementById('bookingServiceDetailText');
  if (detailText) {
    detailText.innerHTML = `<b>Detail Layanan:</b> ${detail}`;
  }
}

function startBookingMUA(muaId, pkgIndex = 0) {
  navigateTo('booking');

  setTimeout(() => {
    const muaSelect = document.getElementById('bookingMuaSelect');
    if (muaSelect) {
      muaSelect.value = muaId;
      handleBookingMuaChange(muaId);

      const serviceSelect = document.getElementById('bookingServiceSelect');
      if (serviceSelect && serviceSelect.options[pkgIndex]) {
        serviceSelect.selectedIndex = pkgIndex;
        handleBookingServiceChange(pkgIndex);
      }
    }

    const form = document.getElementById('muaBookingForm');
    if (form) {
      form.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }

    showToast("MUA terpilih! Silakan lengkapi tanggal dan data kontak Anda. 📅");
  }, 150);
}

// 7. Melihat ringkasan pesanan sebelum mengirim pemesanan
function handleBookingFormPreSubmit(event) {
  if (event) event.preventDefault();

  const muaSelect = document.getElementById('bookingMuaSelect');
  const serviceSelect = document.getElementById('bookingServiceSelect');
  const dateInput = document.getElementById('bookingDateInput');
  const timeSelect = document.getElementById('bookingTimeSelect');
  const clientName = document.getElementById('bookingClientName');
  const clientPhone = document.getElementById('bookingClientPhone');
  const clientEmail = document.getElementById('bookingClientEmail');
  const locationSelect = document.getElementById('bookingLocationSelect');
  const notesInput = document.getElementById('bookingNotes');

  if (!muaSelect || !serviceSelect || !dateInput || !clientName || !clientPhone) return;

  const mua = MUA_PROFILES.find(m => m.id === muaSelect.value) || MUA_PROFILES[0];
  const serviceOpt = serviceSelect.options[serviceSelect.selectedIndex];
  const serviceName = serviceOpt.getAttribute('data-name') || serviceOpt.text.split('—')[0].trim();
  const servicePrice = serviceOpt.getAttribute('data-price') || 'Rp 200.000';
  const serviceDetail = serviceOpt.getAttribute('data-detail') || 'Layanan makeup profesional pilihan.';

  const dateVal = dateInput.value;
  if (!dateVal) {
    alert("Silakan pilih tanggal acara/pemesanan Anda.");
    dateInput.focus();
    return;
  }

  const nameVal = clientName.value.trim();
  const phoneVal = clientPhone.value.trim();
  if (!nameVal) {
    alert("Silakan isi nama lengkap pemesan.");
    clientName.focus();
    return;
  }
  if (!phoneVal) {
    alert("Silakan isi nomor WhatsApp atau nomor telepon Anda untuk konfirmasi MUA.");
    clientPhone.focus();
    return;
  }

  // Format date display
  const dateObj = new Date(dateVal + 'T00:00:00');
  const dateFormatted = dateObj.toLocaleDateString('id-ID', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });

  currentPendingBooking = {
    id: `KMY-BK-${Math.floor(100000 + Math.random() * 900000)}`,
    muaId: mua.id,
    muaName: mua.name,
    muaAvatar: mua.avatar,
    muaLocation: mua.location,
    muaPhone: mua.phone,
    serviceName: serviceName,
    servicePrice: servicePrice,
    serviceDetail: serviceDetail,
    bookingDate: dateVal,
    bookingDateFormatted: dateFormatted,
    bookingTime: timeSelect ? timeSelect.value : '08:00 Pagi',
    clientName: nameVal,
    clientPhone: phoneVal,
    clientEmail: clientEmail && clientEmail.value.trim() ? clientEmail.value.trim() : '-',
    clientLocation: locationSelect ? locationSelect.value : 'Home Service',
    notes: notesInput && notesInput.value.trim() ? notesInput.value.trim() : 'Tidak ada catatan khusus.',
    status: "Menunggu Konfirmasi MUA",
    createdAt: new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })
  };

  // Render modal content
  const summaryBox = document.getElementById('bookingSummaryContent');
  if (summaryBox) {
    summaryBox.innerHTML = `
      <div style="display:flex; align-items:center; gap:0.85rem; padding-bottom:1rem; border-bottom:1px solid var(--border-light); margin-bottom:1rem;">
        <img src="${mua.avatar}" alt="${mua.name}" style="width:56px; height:56px; border-radius:50%; object-fit:cover; border:2px solid var(--rose-primary);">
        <div>
          <h4 style="margin:0; font-family:var(--font-serif); font-size:1.25rem; color:var(--text-primary);">${mua.name}</h4>
          <span style="font-size:0.8rem; color:var(--text-muted);">📍 ${mua.location} • <span style="color:#F59E0B; font-weight:700;">★ ${mua.rating.toFixed(1)}</span></span>
        </div>
      </div>

      <div class="summary-section-title">Rincian Layanan & Biaya</div>
      <div class="summary-grid-rows" style="margin-bottom:1rem;">
        <div>
          <div class="summary-item-label">Jenis Layanan Makeup:</div>
          <div class="summary-item-value">${serviceName}</div>
        </div>
        <div>
          <div class="summary-item-label">Total Harga Jasa Layanan:</div>
          <div class="summary-item-value" style="color:var(--rose-primary); font-size:1.1rem; font-family:var(--font-serif);">${servicePrice}</div>
        </div>
      </div>
      <div style="font-size:0.8rem; color:var(--text-secondary); background:white; padding:0.6rem 0.85rem; border-radius:8px; margin-bottom:1.2rem; border:1px solid var(--border-light);">
        <b>Termasuk:</b> ${serviceDetail}
      </div>

      <div class="summary-section-title">Waktu & Jadwal Acara</div>
      <div class="summary-grid-rows" style="margin-bottom:1.2rem;">
        <div>
          <div class="summary-item-label">Tanggal Pelaksanaan:</div>
          <div class="summary-item-value">${dateFormatted}</div>
        </div>
        <div>
          <div class="summary-item-label">Waktu Standby / Selesai:</div>
          <div class="summary-item-value">${currentPendingBooking.bookingTime}</div>
        </div>
      </div>

      <div class="summary-section-title">Data Kontak Pemesan</div>
      <div class="summary-grid-rows" style="margin-bottom:1rem;">
        <div>
          <div class="summary-item-label">Nama Pemesan:</div>
          <div class="summary-item-value">${nameVal}</div>
        </div>
        <div>
          <div class="summary-item-label">Nomor WhatsApp:</div>
          <div class="summary-item-value">${phoneVal}</div>
        </div>
        <div>
          <div class="summary-item-label">Email:</div>
          <div class="summary-item-value">${currentPendingBooking.clientEmail}</div>
        </div>
        <div>
          <div class="summary-item-label">Tempat Pelaksanaan Rias:</div>
          <div class="summary-item-value">${currentPendingBooking.clientLocation}</div>
        </div>
      </div>

      <div class="summary-section-title">Catatan Khusus dari Pemesan</div>
      <div style="font-size:0.84rem; color:var(--text-secondary); background:white; padding:0.65rem 0.85rem; border-radius:8px; border:1px solid var(--border-light); font-style:italic;">
        "${currentPendingBooking.notes}"
      </div>
    `;
  }

  openBookingSummaryModal();
}

function openBookingSummaryModal() {
  const modal = document.getElementById('bookingSummaryModalOverlay');
  if (modal) {
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
}

function closeBookingSummaryModal(event) {
  if (event && event.target !== event.currentTarget) return;
  const modal = document.getElementById('bookingSummaryModalOverlay');
  if (modal) {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }
}

// Mengirim Pemesanan & Notifikasi Berhasil (Jangan mengklaim pesanan sudah dikonfirmasi sebelum ada konfirmasi dari MUA)
function confirmAndSubmitBooking() {
  if (!currentPendingBooking) return;

  const bookings = getStoredBookings();
  bookings.unshift(currentPendingBooking);
  saveBookings(bookings);

  closeBookingSummaryModal();

  // Populate Success Modal
  const successModal = document.getElementById('bookingSuccessModalOverlay');
  const codeEl = document.getElementById('successBookingCode');
  const muaNameEl = document.getElementById('successMuaName');
  const waBtn = document.getElementById('successWaDirectBtn');

  if (codeEl) codeEl.textContent = `#${currentPendingBooking.id}`;
  if (muaNameEl) muaNameEl.textContent = currentPendingBooking.muaName;

  // Format WhatsApp confirmation text for direct follow-up
  const waMessage = `Halo Kak ${currentPendingBooking.muaName}, saya ingin menanyakan ketersediaan jadwal rias lewat aplikasi KAMAYA:
- No. Booking: #${currentPendingBooking.id}
- Layanan: ${currentPendingBooking.serviceName} (${currentPendingBooking.servicePrice})
- Tanggal Acara: ${currentPendingBooking.bookingDateFormatted}
- Waktu: ${currentPendingBooking.bookingTime}
- Lokasi: ${currentPendingBooking.clientLocation}
- Nama Pemesan: ${currentPendingBooking.clientName} (${currentPendingBooking.clientPhone})
- Catatan Khusus: ${currentPendingBooking.notes}

Mohon konfirmasi ketersediaan slot jadwal Kakak ya. Terima kasih banyak!`;

  if (waBtn) {
    waBtn.href = `https://wa.me/${currentPendingBooking.muaPhone}?text=${encodeURIComponent(waMessage)}`;
  }

  if (successModal) {
    successModal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  // Reset form inputs (preserve MUA)
  const clientName = document.getElementById('bookingClientName');
  const clientPhone = document.getElementById('bookingClientPhone');
  const clientEmail = document.getElementById('bookingClientEmail');
  const notesInput = document.getElementById('bookingNotes');
  if (clientName) clientName.value = '';
  if (clientPhone) clientPhone.value = '';
  if (clientEmail) clientEmail.value = '';
  if (notesInput) notesInput.value = '';

  renderMyBookingsList();
  renderAdminBookingList();

  showToast("Permintaan pemesanan berhasil dikirim ke MUA! Status: Menunggu Konfirmasi MUA 💌");
}

function closeBookingSuccessModal(event) {
  if (event && event.target !== event.currentTarget) return;
  const modal = document.getElementById('bookingSuccessModalOverlay');
  if (modal) {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }
}

function renderMyBookingsList() {
  const container = document.getElementById('myBookingsListContainer');
  const countBadge = document.getElementById('myBookingsCountBadge');
  if (!container) return;

  const bookings = getStoredBookings();

  if (countBadge) {
    countBadge.textContent = `${bookings.length} Permintaan`;
  }

  if (bookings.length === 0) {
    container.innerHTML = `
      <div style="text-align:center; padding:2.5rem 1rem; background:var(--bg-card-soft); border-radius:12px; border:1px dashed var(--border-light);">
        <span style="font-size:2rem; display:block; margin-bottom:0.5rem;">💌</span>
        <p style="font-size:0.85rem; color:var(--text-muted); margin:0;">
          Belum ada riwayat pemesanan MUA.<br>Silakan lengkapi formulir di samping untuk mengajukan jadwal riasan Anda.
        </p>
      </div>
    `;
    return;
  }

  container.innerHTML = bookings.map(b => {
    let statusClass = "status-pending";
    let statusIcon = "⏳";
    if (b.status === "Dikonfirmasi MUA") {
      statusClass = "status-confirmed";
      statusIcon = "✅";
    } else if (b.status === "Selesai") {
      statusClass = "status-completed";
      statusIcon = "🏁";
    } else if (b.status === "Dibatalkan") {
      statusClass = "status-cancelled";
      statusIcon = "❌";
    }

    const waMsg = `Halo Kak ${b.muaName}, saya ingin menindaklanjuti permintaan pemesanan jadwal rias KAMAYA saya (ID: #${b.id}) untuk tanggal ${b.bookingDate}. Terima kasih!`;

    return `
      <div class="booking-record-item">
        <div class="record-top-row">
          <span class="record-code">#${b.id}</span>
          <span class="status-badge ${statusClass}">
            <span>${statusIcon}</span>
            <span>${b.status}</span>
          </span>
        </div>

        <div class="record-mua-info">
          <img src="${b.muaAvatar}" alt="${b.muaName}" onerror="this.src='https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80'">
          <div>
            <div style="font-weight:700; font-size:0.92rem; color:var(--text-primary);">${b.muaName}</div>
            <div style="font-size:0.78rem; color:var(--text-muted);">Layanan: <b>${b.serviceName}</b></div>
          </div>
        </div>

        <div class="record-meta-line">
          📅 <b>Tanggal:</b> ${b.bookingDateFormatted || b.bookingDate} (${b.bookingTime})<br>
          💰 <b>Biaya:</b> <span style="color:var(--rose-primary); font-weight:700;">${b.servicePrice}</span> • Pemesan: ${b.clientName}
        </div>

        <div class="record-actions-row">
          <a href="https://wa.me/${b.muaPhone}?text=${encodeURIComponent(waMsg)}" target="_blank" class="btn btn-secondary btn-sm" style="flex:1; font-size:0.75rem; padding:0.35rem 0.6rem;">
            📲 Chat WhatsApp MUA
          </a>
          ${b.status === 'Menunggu Konfirmasi MUA' ? `
            <button type="button" class="btn btn-ghost btn-sm" onclick="cancelUserBooking('${b.id}')" style="color:#C62828; font-size:0.75rem; padding:0.35rem 0.6rem;">
              Batalkan
            </button>
          ` : ''}
        </div>
      </div>
    `;
  }).join('');
}

function cancelUserBooking(bookingId) {
  if (confirm("Apakah Anda yakin ingin membatalkan pengajuan permintaan pemesanan ini?")) {
    const bookings = getStoredBookings();
    const target = bookings.find(b => b.id === bookingId);
    if (target) {
      target.status = "Dibatalkan";
      saveBookings(bookings);
      renderMyBookingsList();
      renderAdminBookingList();
      showToast("Permintaan pemesanan berhasil dibatalkan.");
    }
  }
}

// ========================================================
// 16. SISTEM KELOLA PEMESANAN & MASUKAN DI DASHBOARD PEMILIK
// ========================================================

function renderAdminBookingList() {
  const container = document.getElementById('adminBookingsListContainer');
  const countText = document.getElementById('adminBookingCountText');
  const pendingText = document.getElementById('adminPendingCountText');
  const badge = document.getElementById('adminBookingsBadge');
  if (!container) return;

  const bookings = getStoredBookings();
  const searchInput = document.getElementById('adminBookingSearchInput');
  const statusFilter = document.getElementById('adminBookingStatusFilter');

  const q = searchInput ? searchInput.value.toLowerCase().trim() : '';
  const filter = statusFilter ? statusFilter.value : 'all';

  let filtered = bookings;
  if (filter !== 'all') {
    filtered = filtered.filter(b => b.status === filter);
  }
  if (q) {
    filtered = filtered.filter(b => 
      b.clientName.toLowerCase().includes(q) ||
      b.muaName.toLowerCase().includes(q) ||
      b.id.toLowerCase().includes(q) ||
      b.clientPhone.includes(q)
    );
  }

  const pendingCount = bookings.filter(b => b.status === 'Menunggu Konfirmasi MUA').length;
  if (pendingText) pendingText.textContent = `${pendingCount} Pesanan`;
  if (badge) badge.textContent = pendingCount > 0 ? pendingCount : bookings.length;
  if (countText) countText.textContent = `Menampilkan ${filtered.length} dari total ${bookings.length} permintaan pemesanan`;

  if (filtered.length === 0) {
    container.innerHTML = `
      <div style="text-align:center; padding:3rem 1rem; background:#FAF7F2; border-radius:12px; border:1px dashed var(--border-light);">
        <span style="font-size:2rem; display:block; margin-bottom:0.5rem;">📅</span>
        <h4 style="margin:0 0 0.25rem 0; font-family:var(--font-serif); font-size:1.15rem;">Tidak Ada Data Pemesanan</h4>
        <p style="font-size:0.85rem; color:var(--text-muted); margin:0;">
          Tidak ada pemesanan yang cocok dengan kriteria filter saat ini.
        </p>
      </div>
    `;
    return;
  }

  container.innerHTML = filtered.map(b => {
    let statusClass = "status-pending";
    if (b.status === "Dikonfirmasi MUA") statusClass = "status-confirmed";
    else if (b.status === "Selesai") statusClass = "status-completed";
    else if (b.status === "Dibatalkan") statusClass = "status-cancelled";

    return `
      <div class="admin-booking-item">
        <div class="admin-booking-item-header">
          <div>
            <span style="font-weight:700; color:var(--text-primary);">ID: #${b.id}</span>
            <span style="font-size:0.75rem; color:var(--text-muted); margin-left:0.5rem;">Diajukan: ${b.createdAt || '-'}</span>
          </div>
          <span class="status-badge ${statusClass}">${b.status}</span>
        </div>

        <div class="admin-booking-item-body">
          <div>
            <div style="margin-bottom:0.4rem;">
              <span style="color:var(--text-muted); font-size:0.78rem;">Makeup Artist (MUA):</span><br>
              <strong style="color:var(--text-primary); font-size:0.95rem;">${b.muaName}</strong> • ${b.muaLocation}
            </div>
            <div style="margin-bottom:0.4rem;">
              <span style="color:var(--text-muted); font-size:0.78rem;">Layanan & Harga:</span><br>
              <strong style="color:var(--rose-primary);">${b.serviceName}</strong> (${b.servicePrice})
            </div>
            <div>
              <span style="color:var(--text-muted); font-size:0.78rem;">Tanggal & Waktu Acara:</span><br>
              📅 <b>${b.bookingDateFormatted || b.bookingDate}</b> — ${b.bookingTime}
            </div>
          </div>

          <div>
            <div style="margin-bottom:0.4rem;">
              <span style="color:var(--text-muted); font-size:0.78rem;">Data Pemesan:</span><br>
              <strong>${b.clientName}</strong> (${b.clientPhone})<br>
              <span style="font-size:0.78rem; color:var(--text-secondary);">${b.clientEmail}</span>
            </div>
            <div style="margin-bottom:0.4rem;">
              <span style="color:var(--text-muted); font-size:0.78rem;">Lokasi Acara:</span><br>
              ${b.clientLocation}
            </div>
            <div>
              <span style="color:var(--text-muted); font-size:0.78rem;">Catatan Khusus:</span><br>
              <span style="font-style:italic; font-size:0.8rem; color:var(--text-secondary);">"${b.notes}"</span>
            </div>
          </div>
        </div>

        <div class="admin-booking-item-footer">
          <div style="display:flex; align-items:center; gap:0.5rem; flex-wrap:wrap;">
            <span style="font-size:0.8rem; font-weight:600; color:var(--text-secondary);">Ubah Status:</span>
            <select onchange="updateAdminBookingStatus('${b.id}', this.value)" style="padding:0.35rem 0.65rem; border-radius:8px; border:1px solid var(--border-light); font-size:0.82rem; background:white;">
              <option value="Menunggu Konfirmasi MUA" ${b.status === 'Menunggu Konfirmasi MUA' ? 'selected' : ''}>⏳ Menunggu Konfirmasi MUA</option>
              <option value="Dikonfirmasi MUA" ${b.status === 'Dikonfirmasi MUA' ? 'selected' : ''}>✅ Dikonfirmasi MUA</option>
              <option value="Selesai" ${b.status === 'Selesai' ? 'selected' : ''}>🏁 Selesai</option>
              <option value="Dibatalkan" ${b.status === 'Dibatalkan' ? 'selected' : ''}>❌ Dibatalkan</option>
            </select>
          </div>

          <div style="display:flex; gap:0.5rem; align-items:center;">
            <a href="https://wa.me/${b.clientPhone}?text=Halo%20Kak%20${encodeURIComponent(b.clientName)},%20kami%20dari%20tim%20KAMAYA%20mengenai%20pemesanan%20jadwal%20MUA%20Kakak%20(ID%20${b.id})." target="_blank" class="btn btn-secondary btn-sm" style="font-size:0.78rem; padding:0.35rem 0.75rem;">
              💬 WA Pemesan
            </a>
            <a href="https://wa.me/${b.muaPhone}?text=Halo%20Kak%20${encodeURIComponent(b.muaName)},%20ada%20permintaan%20booking%20jadwal%20KAMAYA%20ID%20${b.id}%20dari%20${encodeURIComponent(b.clientName)}." target="_blank" class="btn btn-secondary btn-sm" style="font-size:0.78rem; padding:0.35rem 0.75rem;">
              💄 WA MUA
            </a>
            <button type="button" class="btn btn-admin-delete" onclick="deleteAdminBooking('${b.id}')" style="padding:0.35rem 0.65rem; font-size:0.78rem;">
              🗑️ Hapus
            </button>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

function filterAdminBookingList() {
  renderAdminBookingList();
}

function updateAdminBookingStatus(bookingId, newStatus) {
  const bookings = getStoredBookings();
  const target = bookings.find(b => b.id === bookingId);
  if (target) {
    target.status = newStatus;
    saveBookings(bookings);
    renderAdminBookingList();
    renderMyBookingsList();
    showToast(`Status pesanan #${bookingId} diubah menjadi: ${newStatus} ✨`);
  }
}

function deleteAdminBooking(bookingId) {
  if (confirm(`Yakin ingin menghapus data pemesanan #${bookingId}?`)) {
    let bookings = getStoredBookings();
    bookings = bookings.filter(b => b.id !== bookingId);
    saveBookings(bookings);
    renderAdminBookingList();
    renderMyBookingsList();
    showToast(`Pemesanan #${bookingId} berhasil dihapus.`);
  }
}

function renderAdminFeedbackList() {
  const container = document.getElementById('adminFeedbacksListContainer');
  const countText = document.getElementById('adminFeedbackCountText');
  const totalNum = document.getElementById('adminTotalFeedbackNum');
  const badge = document.getElementById('adminFeedbacksBadge');
  if (!container) return;

  const feedbacks = getStoredFeedbacks();
  const searchInput = document.getElementById('adminFeedbackSearchInput');
  const catFilter = document.getElementById('adminFeedbackCatFilter');
  const statusFilter = document.getElementById('adminFeedbackStatusFilter');

  const q = searchInput ? searchInput.value.toLowerCase().trim() : '';
  const selectedCat = catFilter ? catFilter.value : 'all';
  const selectedStatus = statusFilter ? statusFilter.value : 'all';

  let filtered = feedbacks;
  if (selectedCat !== 'all') {
    filtered = filtered.filter(f => (f.category === selectedCat || f.categoryLabel === selectedCat));
  }
  if (selectedStatus === 'unread') {
    filtered = filtered.filter(f => !f.reviewed);
  } else if (selectedStatus === 'reviewed') {
    filtered = filtered.filter(f => f.reviewed);
  }
  if (q) {
    filtered = filtered.filter(f =>
      (f.name && f.name.toLowerCase().includes(q)) ||
      (f.message && f.message.toLowerCase().includes(q)) ||
      (f.contact && f.contact.toLowerCase().includes(q))
    );
  }

  const unreadCount = feedbacks.filter(f => !f.reviewed).length;
  if (totalNum) totalNum.textContent = feedbacks.length;
  if (badge) badge.textContent = unreadCount > 0 ? unreadCount : feedbacks.length;
  if (countText) countText.textContent = `Menampilkan ${filtered.length} dari total ${feedbacks.length} masukan (${unreadCount} belum ditinjau)`;

  if (filtered.length === 0) {
    container.innerHTML = `
      <div style="text-align:center; padding:3rem 1rem; background:#FAF7F2; border-radius:12px; border:1px dashed var(--border-light);">
        <span style="font-size:2rem; display:block; margin-bottom:0.5rem;">💌</span>
        <h4 style="margin:0 0 0.25rem 0; font-family:var(--font-serif); font-size:1.15rem;">Tidak Ada Masukan</h4>
        <p style="font-size:0.85rem; color:var(--text-muted); margin:0;">
          Tidak ada kritik & saran yang sesuai dengan filter saat ini.
        </p>
      </div>
    `;
    return;
  }

  container.innerHTML = filtered.map(f => {
    const stars = "★".repeat(f.rating || 5) + "☆".repeat(5 - (f.rating || 5));
    const isReviewed = f.reviewed === true;

    return `
      <div class="admin-feedback-card ${isReviewed ? 'reviewed' : ''}">
        <div class="admin-feedback-header">
          <div style="display:flex; align-items:center; gap:0.5rem; flex-wrap:wrap;">
            <strong style="color:var(--text-primary); font-size:0.95rem;">${f.name}</strong>
            <span class="feedback-badge-cat" style="font-size:0.75rem;">${f.category || f.categoryLabel || 'Saran'}</span>
            ${isReviewed ? '<span class="status-badge status-confirmed">✓ Ditinjau</span>' : '<span class="status-badge status-pending">Baru / Belum Ditinjau</span>'}
          </div>
          <span style="font-size:0.78rem; color:var(--text-muted);">${f.date || '-'}</span>
        </div>

        <div style="font-size:0.8rem; color:var(--text-muted); margin-bottom:0.35rem;">
          Kontak: <b>${f.contact || 'Tidak dicantumkan (Anonim)'}</b> • Rating: <span style="color:#F59E0B;">${stars}</span>
        </div>

        <div class="admin-feedback-msg">
          "${f.message}"
        </div>

        <div class="admin-feedback-footer">
          <div>
            ${f.contact && f.contact !== '-' ? `
              <a href="${f.contact.includes('@') ? 'mailto:' + f.contact : 'https://wa.me/' + f.contact.replace(/[^0-9]/g, '')}" target="_blank" class="btn btn-secondary btn-sm" style="font-size:0.75rem; padding:0.3rem 0.65rem;">
                Balas Kontak Pengirim
              </a>
            ` : ''}
          </div>

          <div style="display:flex; gap:0.5rem; align-items:center;">
            <button type="button" class="btn btn-ghost btn-sm" onclick="toggleFeedbackReviewStatus('${f.id}')" style="font-size:0.78rem;">
              ${isReviewed ? '↩ Tandai Belum Ditinjau' : '✓ Tandai Sudah Ditinjau'}
            </button>
            <button type="button" class="btn btn-admin-delete" onclick="deleteAdminFeedback('${f.id}')" style="padding:0.3rem 0.6rem; font-size:0.78rem;">
              🗑️ Hapus
            </button>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

function filterAdminFeedbackList() {
  renderAdminFeedbackList();
}

function toggleFeedbackReviewStatus(feedbackId) {
  const feedbacks = getStoredFeedbacks();
  const target = feedbacks.find(f => f.id === feedbackId);
  if (target) {
    target.reviewed = !target.reviewed;
    saveFeedbacks(feedbacks);
    renderAdminFeedbackList();
    showToast(target.reviewed ? "Masukan ditandai sudah ditinjau ✓" : "Masukan dikembalikan ke belum ditinjau");
  }
}

function deleteAdminFeedback(feedbackId) {
  if (confirm("Apakah Anda yakin ingin menghapus masukan kritik & saran ini?")) {
    let feedbacks = getStoredFeedbacks();
    feedbacks = feedbacks.filter(f => f.id !== feedbackId);
    saveFeedbacks(feedbacks);
    renderAdminFeedbackList();
    renderFeedbackList();
    showToast("Masukan kritik & saran berhasil dihapus.");
  }
}






// ========================================================
// SYNC DATA DENGAN SERVER BACKEND KAMAYA
// ========================================================
async function loadServerPublicData() {
  try {
    const res = await fetch('/api/public-data');
    if (!res.ok) return;
    const data = await res.json();

    if (data.modelPhoto && data.modelPhoto.url) {
      currentModelPhoto = data.modelPhoto.url;
      if (data.modelPhoto.label) currentModelLabel = data.modelPhoto.label;
      applyModelPhotoToDOM();
    }

    if (data.banner && data.banner.title) {
      const bannerTitle = document.querySelector('.hero-title');
      if (bannerTitle && data.banner.title) bannerTitle.innerHTML = data.banner.title;
      const bannerBadge = document.querySelector('.hero-badge');
      if (bannerBadge && data.banner.badge) bannerBadge.textContent = data.banner.badge;
      const bannerDesc = document.querySelector('.hero-desc');
      if (bannerDesc && data.banner.desc) bannerDesc.textContent = data.banner.desc;
    }

    if (Array.isArray(data.kebayaGallery) && data.kebayaGallery.length > 0) {
      KEBAYA_GALLERY_DATA = data.kebayaGallery;
    }

    if (Array.isArray(data.makeupInspirations) && data.makeupInspirations.length > 0) {
      MAKEUP_INSPIRATION_DATA = data.makeupInspirations;
    }

    if (Array.isArray(data.muas) && data.muas.length >= 40) {
      MUA_PROFILES = data.muas;
      try { localStorage.setItem(OWNER_STORAGE_KEYS.MUAS, JSON.stringify(MUA_PROFILES)); } catch(e){}
      renderMUASection();
      renderHorizontalMUAPreview();
    }

    if (Array.isArray(data.products) && data.products.length > 0) {
      // Preserve custom local products not yet synced
      const currentCustom = MIXMATCH_ONLINE_PRODUCTS.filter(p => p.id && p.id.startsWith('mprod-custom-'));
      const serverIds = new Set(data.products.map(p => p.id));
      const unmergedCustom = currentCustom.filter(p => !serverIds.has(p.id));
      MIXMATCH_ONLINE_PRODUCTS = [...unmergedCustom, ...data.products];
      try { localStorage.setItem(OWNER_STORAGE_KEYS.PRODUCTS, JSON.stringify(MIXMATCH_ONLINE_PRODUCTS)); } catch(e){}
      renderMixMatchShopProducts(activeMixMatchShopFilter || 'all');
      renderShopProducts(currentShopCategory || 'all', currentShopColor || 'all');
      if (typeof renderAdminProductList === 'function') renderAdminProductList();
    }
  } catch (err) {
    console.warn("Server public data check:", err);
  }
}

// Call on startup
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', loadServerPublicData);
} else {
  loadServerPublicData();
}

// ========================================================
// QUICK IMAGE CUSTOMIZATION CONTROLLERS (PRODUCT, MUA & PORTFOLIO)
// ========================================================

let quickActiveProductId = null;
let quickActiveProductTempImg = '';

let quickActiveMuaId = null;
let quickActiveMuaTempAvatar = '';

let quickActivePortfolioMuaId = null;
let quickActivePortfolioStyle = 'soft';
let quickActivePortfolioSlot = 1;
let quickActivePortfolioTempImg = '';

let quickCameraStream = null;

// Helper: Stop any active quick camera stream
function stopQuickCameraStream() {
  if (quickCameraStream) {
    quickCameraStream.getTracks().forEach(t => t.stop());
    quickCameraStream = null;
  }
}

// --------------------------------------------------------
// A. QUICK PRODUCT & WARDROBE IMAGE CUSTOMIZATION
// --------------------------------------------------------
let quickActiveWardrobeCategory = null; // 'top' or 'bottom'
let quickActiveWardrobeItemId = null;

function loadSavedWardrobeItems() {
  try {
    const rawTops = localStorage.getItem('KAMAYA_CUSTOM_WARDROBE_TOPS');
    if (rawTops) {
      const topsMap = JSON.parse(rawTops);
      if (typeof topsMap === 'object' && topsMap !== null) {
        TOP_KEBAYAS.forEach(t => {
          if (topsMap[t.id]) t.img = topsMap[t.id];
        });
        if (typeof currentSelectedTop !== 'undefined' && currentSelectedTop && topsMap[currentSelectedTop.id]) {
          currentSelectedTop.img = topsMap[currentSelectedTop.id];
        }
      }
    }
  } catch (e) {
    console.warn('Load wardrobe tops err:', e);
  }

  try {
    const rawBots = localStorage.getItem('KAMAYA_CUSTOM_WARDROBE_BOTTOMS');
    if (rawBots) {
      const botsMap = JSON.parse(rawBots);
      if (typeof botsMap === 'object' && botsMap !== null) {
        BOTTOM_BATIKS.forEach(b => {
          if (botsMap[b.id]) b.img = botsMap[b.id];
        });
        if (typeof currentSelectedBottom !== 'undefined' && currentSelectedBottom && botsMap[currentSelectedBottom.id]) {
          currentSelectedBottom.img = botsMap[currentSelectedBottom.id];
        }
      }
    }
  } catch (e) {
    console.warn('Load wardrobe bottoms err:', e);
  }
}

function openCurrentTopImgModal() {
  if (typeof currentSelectedTop !== 'undefined' && currentSelectedTop && currentSelectedTop.id) {
    openQuickWardrobeImgModal('top', currentSelectedTop.id);
  } else if (typeof TOP_KEBAYAS !== 'undefined' && TOP_KEBAYAS.length > 0) {
    openQuickWardrobeImgModal('top', TOP_KEBAYAS[0].id);
  } else {
    showToast('Pilih atasan kebaya terlebih dahulu. 👗');
  }
}

function openCurrentBottomImgModal() {
  if (typeof currentSelectedBottom !== 'undefined' && currentSelectedBottom && currentSelectedBottom.id) {
    openQuickWardrobeImgModal('bottom', currentSelectedBottom.id);
  } else if (typeof BOTTOM_BATIKS !== 'undefined' && BOTTOM_BATIKS.length > 0) {
    openQuickWardrobeImgModal('bottom', BOTTOM_BATIKS[0].id);
  } else {
    showToast('Pilih kain/rok terlebih dahulu. 👘');
  }
}

function openQuickWardrobeImgModal(category, itemId) {
  quickActiveWardrobeCategory = category;
  quickActiveWardrobeItemId = itemId;
  quickActiveProductId = null;

  let item = null;
  if (category === 'top') {
    item = TOP_KEBAYAS.find(t => t.id === itemId);
  } else if (category === 'bottom') {
    item = BOTTOM_BATIKS.find(b => b.id === itemId);
  }

  if (!item) return;
  quickActiveProductTempImg = item.img;

  const modal = document.getElementById('quickProductImgModalOverlay');
  const title = document.getElementById('quickProdModalTitle');
  const subtitle = document.getElementById('quickProdModalSubtitle');
  const preview = document.getElementById('quickProdPreviewImg');
  const previewName = document.getElementById('quickProdPreviewName');
  const previewStore = document.getElementById('quickProdPreviewStore');
  const urlInput = document.getElementById('quickProdUrlInput');

  if (title) title.textContent = category === 'top' ? `👗 Ubah Foto Atasan: ${item.title}` : `👗 Ubah Foto Kain / Rok: ${item.title}`;
  if (subtitle) subtitle.textContent = `Kategori: ${category === 'top' ? 'Atasan Kebaya Modern' : 'Kain / Rok Pendamping'} • Model: ${item.cut || item.motif}`;
  if (preview) preview.src = item.img;
  if (previewName) previewName.textContent = item.title;
  if (previewStore) previewStore.textContent = `Studio Kamaya • ${item.colorLabel || item.colorFamily}`;
  if (urlInput) urlInput.value = item.img.startsWith('data:') ? '' : item.img;

  switchQuickProdTab('upload');
  if (modal) {
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
}

function openQuickProductImgModal(productId) {
  quickActiveWardrobeCategory = null;
  quickActiveWardrobeItemId = null;
  const p = (typeof MIXMATCH_ONLINE_PRODUCTS !== 'undefined' && MIXMATCH_ONLINE_PRODUCTS.find(item => item.id === productId))
         || (typeof FASHION_PRODUCTS !== 'undefined' && FASHION_PRODUCTS.find(item => item.id === productId));
  if (!p) return;

  quickActiveProductId = productId;
  quickActiveProductTempImg = p.img;

  const modal = document.getElementById('quickProductImgModalOverlay');
  const title = document.getElementById('quickProdModalTitle');
  const subtitle = document.getElementById('quickProdModalSubtitle');
  const preview = document.getElementById('quickProdPreviewImg');
  const previewName = document.getElementById('quickProdPreviewName');
  const previewStore = document.getElementById('quickProdPreviewStore');
  const urlInput = document.getElementById('quickProdUrlInput');

  if (title) title.textContent = `👗 Ubah Gambar Produk: ${p.name}`;
  if (subtitle) subtitle.textContent = `Marketplace: ${p.marketplace || p.store || 'Online Shop'} • Warna: ${p.color || '-'}`;
  if (preview) preview.src = p.img;
  if (previewName) previewName.textContent = p.name;
  if (previewStore) previewStore.textContent = p.store || p.marketplace || 'Shopee / TikTok Shop';
  if (urlInput) urlInput.value = p.img.startsWith('data:') ? '' : p.img;

  switchQuickProdTab('upload');
  if (modal) {
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
}

function closeQuickProductImgModal(event) {
  if (event && event.target !== event.currentTarget) return;
  const modal = document.getElementById('quickProductImgModalOverlay');
  if (modal) modal.classList.remove('active');
  document.body.style.overflow = '';
  stopQuickCameraStream();
}

function switchQuickProdTab(tabKey) {
  ['upload', 'url', 'camera'].forEach(k => {
    const btn = document.getElementById(`tabQuickProd${capitalize(k)}Btn`);
    const pane = document.getElementById(`tabContentQuickProd${capitalize(k)}`);
    if (btn) btn.classList.toggle('active', k === tabKey);
    if (pane) pane.classList.toggle('active', k === tabKey);
  });

  if (tabKey === 'camera') {
    startQuickProdCamera();
  } else {
    stopQuickCameraStream();
  }
}

async function handleQuickProdFile(event) {
  const file = event.target.files && event.target.files[0];
  if (!file) return;

  try {
    showToast('Memproses gambar produk... ⏳');
    const dataUrl = await compressImage(file, 800, 800, 0.84);
    quickActiveProductTempImg = dataUrl;
    const preview = document.getElementById('quickProdPreviewImg');
    if (preview) preview.src = dataUrl;
    showToast('Foto produk berhasil dimuat! Klik "Simpan Gambar Produk". ✨');
  } catch (err) {
    showToast('Harap pilih file gambar yang valid! ⚠️');
  }
}

function applyQuickProdUrl() {
  const input = document.getElementById('quickProdUrlInput');
  if (!input) return;
  const url = input.value.trim();
  if (!url) {
    showToast('Silakan tempel URL gambar terlebih dahulu! ⚠️');
    return;
  }
  const testImg = new Image();
  testImg.onload = function() {
    quickActiveProductTempImg = url;
    const preview = document.getElementById('quickProdPreviewImg');
    if (preview) preview.src = url;
    showToast('Link gambar valid! Klik "Simpan Gambar Produk". ✨');
  };
  testImg.onerror = function() {
    showToast('URL gambar tidak dapat dibuka. Pastikan URL langsung! ⚠️');
  };
  testImg.src = url;
}

function startQuickProdCamera() {
  const video = document.getElementById('quickProdCameraVideo');
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    showToast('Kamera tidak didukung pada browser ini.');
    return;
  }
  navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment', width: { ideal: 640 }, height: { ideal: 640 } } })
    .then(stream => {
      quickCameraStream = stream;
      if (video) {
        video.srcObject = stream;
        video.play();
      }
    })
    .catch(err => {
      console.warn('Camera error:', err);
      showToast('Gagal mengakses kamera. Mohon izinkan akses kamera.');
    });
}

function captureQuickProdCamera() {
  const video = document.getElementById('quickProdCameraVideo');
  const canvas = document.getElementById('quickProdCameraCanvas');
  if (!video || !canvas || !quickCameraStream) {
    showToast('Kamera belum aktif. ⚠️');
    return;
  }
  canvas.width = video.videoWidth || 600;
  canvas.height = video.videoHeight || 600;
  const ctx = canvas.getContext('2d');
  ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
  const dataUrl = canvas.toDataURL('image/jpeg', 0.85);
  quickActiveProductTempImg = dataUrl;
  const preview = document.getElementById('quickProdPreviewImg');
  if (preview) preview.src = dataUrl;
  showToast('Foto kamera berhasil diambil! Klik "Simpan Gambar Produk". 📸');
}

function saveQuickProductImg() {
  // 1. Handle wardrobe top & bottom image change
  if (quickActiveWardrobeCategory && quickActiveWardrobeItemId && quickActiveProductTempImg) {
    if (quickActiveWardrobeCategory === 'top') {
      const idx = TOP_KEBAYAS.findIndex(t => t.id === quickActiveWardrobeItemId);
      if (idx !== -1) {
        TOP_KEBAYAS[idx].img = quickActiveProductTempImg;
        if (typeof currentSelectedTop !== 'undefined' && currentSelectedTop && currentSelectedTop.id === quickActiveWardrobeItemId) {
          currentSelectedTop.img = quickActiveProductTempImg;
        }
        try {
          let savedTops = {};
          const raw = localStorage.getItem('KAMAYA_CUSTOM_WARDROBE_TOPS');
          if (raw) savedTops = JSON.parse(raw);
          savedTops[quickActiveWardrobeItemId] = quickActiveProductTempImg;
          localStorage.setItem('KAMAYA_CUSTOM_WARDROBE_TOPS', JSON.stringify(savedTops));
        } catch (e) {
          console.warn('LocalStorage save wardrobe top error:', e);
        }
      }
    } else if (quickActiveWardrobeCategory === 'bottom') {
      const idx = BOTTOM_BATIKS.findIndex(b => b.id === quickActiveWardrobeItemId);
      if (idx !== -1) {
        BOTTOM_BATIKS[idx].img = quickActiveProductTempImg;
        if (typeof currentSelectedBottom !== 'undefined' && currentSelectedBottom && currentSelectedBottom.id === quickActiveWardrobeItemId) {
          currentSelectedBottom.img = quickActiveProductTempImg;
        }
        try {
          let savedBots = {};
          const raw = localStorage.getItem('KAMAYA_CUSTOM_WARDROBE_BOTTOMS');
          if (raw) savedBots = JSON.parse(raw);
          savedBots[quickActiveWardrobeItemId] = quickActiveProductTempImg;
          localStorage.setItem('KAMAYA_CUSTOM_WARDROBE_BOTTOMS', JSON.stringify(savedBots));
        } catch (e) {
          console.warn('LocalStorage save wardrobe bottom error:', e);
        }
      }
    }

    renderWardrobeTopList();
    renderWardrobeBottomList();
    if (typeof updateMixMatchPreview === 'function') {
      updateMixMatchPreview();
    }
    closeQuickProductImgModal();
    showToast('Foto koleksi busana berhasil diubah & disimpan! 👗✨');
    return;
  }

  if (!quickActiveProductId || !quickActiveProductTempImg) {
    closeQuickProductImgModal();
    return;
  }

  // Update in MIXMATCH_ONLINE_PRODUCTS
  let targetProd = null;
  if (typeof MIXMATCH_ONLINE_PRODUCTS !== 'undefined') {
    const idx = MIXMATCH_ONLINE_PRODUCTS.findIndex(p => p.id === quickActiveProductId);
    if (idx !== -1) {
      MIXMATCH_ONLINE_PRODUCTS[idx].img = quickActiveProductTempImg;
      targetProd = MIXMATCH_ONLINE_PRODUCTS[idx];
    }
  }

  // Update in FASHION_PRODUCTS if exists
  if (typeof FASHION_PRODUCTS !== 'undefined') {
    const idxF = FASHION_PRODUCTS.findIndex(p => p.id === quickActiveProductId);
    if (idxF !== -1) {
      FASHION_PRODUCTS[idxF].img = quickActiveProductTempImg;
      if (!targetProd) targetProd = FASHION_PRODUCTS[idxF];
    }
  }

  // Save to localStorage
  try {
    localStorage.setItem(OWNER_STORAGE_KEYS.PRODUCTS, JSON.stringify(MIXMATCH_ONLINE_PRODUCTS));
  } catch (e) {
    console.warn('LocalStorage save product error:', e);
  }

  // Sync to server if token available
  const token = getAdminToken();
  if (token && targetProd) {
    fetch('/api/admin/products', {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(targetProd)
    }).catch(e => console.warn('Product sync err:', e));
  }

  // Re-render views
  if (typeof renderMixMatchShopProducts === 'function') {
    renderMixMatchShopProducts(typeof activeMixMatchShopFilter !== 'undefined' ? activeMixMatchShopFilter : 'all');
  }
  if (typeof renderShopProducts === 'function') {
    renderShopProducts('all');
  }
  if (typeof renderAdminProductList === 'function') {
    renderAdminProductList();
  }

  // If detail modal is currently open for this product, refresh it
  const productDetailModal = document.getElementById('shopProductModalOverlay');
  if (productDetailModal && productDetailModal.classList.contains('active')) {
    openShopProductModal(quickActiveProductId);
  }

  closeQuickProductImgModal();
  showToast('Gambar produk berhasil diubah & disimpan! 👗✨');
}

// --------------------------------------------------------
// B. QUICK MUA AVATAR CUSTOMIZATION
// --------------------------------------------------------
function openQuickMuaAvatarModal(muaId) {
  const m = MUA_PROFILES.find(item => item.id === muaId);
  if (!m) return;

  quickActiveMuaId = muaId;
  quickActiveMuaTempAvatar = m.avatar;

  const modal = document.getElementById('quickMuaAvatarModalOverlay');
  const title = document.getElementById('quickMuaAvatarModalTitle');
  const subtitle = document.getElementById('quickMuaAvatarModalSubtitle');
  const preview = document.getElementById('quickMuaPreviewImg');
  const previewName = document.getElementById('quickMuaPreviewName');
  const previewLoc = document.getElementById('quickMuaPreviewLoc');
  const urlInput = document.getElementById('quickMuaUrlInput');

  if (title) title.textContent = `💄 Ubah Foto Wajah: ${m.name}`;
  if (subtitle) subtitle.textContent = `Lokasi: ${m.location} • Spesialisasi: ${m.category}`;
  if (preview) preview.src = m.avatar;
  if (previewName) previewName.textContent = m.name;
  if (previewLoc) previewLoc.textContent = `📍 ${m.location}`;
  if (urlInput) urlInput.value = m.avatar.startsWith('data:') ? '' : m.avatar;

  switchQuickMuaTab('upload');
  if (modal) {
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
}

function closeQuickMuaAvatarModal(event) {
  if (event && event.target !== event.currentTarget) return;
  const modal = document.getElementById('quickMuaAvatarModalOverlay');
  if (modal) modal.classList.remove('active');
  document.body.style.overflow = '';
  stopQuickCameraStream();
}

function switchQuickMuaTab(tabKey) {
  ['upload', 'url', 'camera'].forEach(k => {
    const btn = document.getElementById(`tabQuickMua${capitalize(k)}Btn`);
    const pane = document.getElementById(`tabContentQuickMua${capitalize(k)}`);
    if (btn) btn.classList.toggle('active', k === tabKey);
    if (pane) pane.classList.toggle('active', k === tabKey);
  });

  if (tabKey === 'camera') {
    startQuickMuaCamera();
  } else {
    stopQuickCameraStream();
  }
}

async function handleQuickMuaFile(event) {
  const file = event.target.files && event.target.files[0];
  if (!file) return;

  try {
    showToast('Memproses foto wajah MUA... ⏳');
    const dataUrl = await compressImage(file, 600, 600, 0.85);
    quickActiveMuaTempAvatar = dataUrl;
    const preview = document.getElementById('quickMuaPreviewImg');
    if (preview) preview.src = dataUrl;
    showToast('Foto wajah berhasil dimuat! Klik "Simpan Foto Wajah". ✨');
  } catch (err) {
    showToast('Harap pilih file gambar yang valid! ⚠️');
  }
}

function applyQuickMuaUrl() {
  const input = document.getElementById('quickMuaUrlInput');
  if (!input) return;
  const url = input.value.trim();
  if (!url) {
    showToast('Silakan tempel URL foto terlebih dahulu! ⚠️');
    return;
  }
  const testImg = new Image();
  testImg.onload = function() {
    quickActiveMuaTempAvatar = url;
    const preview = document.getElementById('quickMuaPreviewImg');
    if (preview) preview.src = url;
    showToast('Link foto valid! Klik "Simpan Foto Wajah". ✨');
  };
  testImg.onerror = function() {
    showToast('URL foto tidak dapat dibuka. Pastikan URL langsung! ⚠️');
  };
  testImg.src = url;
}

function startQuickMuaCamera() {
  const video = document.getElementById('quickMuaCameraVideo');
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    showToast('Kamera tidak didukung pada browser ini.');
    return;
  }
  navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user', width: { ideal: 640 }, height: { ideal: 640 } } })
    .then(stream => {
      quickCameraStream = stream;
      if (video) {
        video.srcObject = stream;
        video.play();
      }
    })
    .catch(err => {
      console.warn('Camera error:', err);
      showToast('Gagal mengakses kamera. Mohon izinkan akses kamera.');
    });
}

function captureQuickMuaCamera() {
  const video = document.getElementById('quickMuaCameraVideo');
  const canvas = document.getElementById('quickMuaCameraCanvas');
  if (!video || !canvas || !quickCameraStream) {
    showToast('Kamera belum aktif. ⚠️');
    return;
  }
  canvas.width = video.videoWidth || 480;
  canvas.height = video.videoHeight || 480;
  const ctx = canvas.getContext('2d');
  ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
  const dataUrl = canvas.toDataURL('image/jpeg', 0.88);
  quickActiveMuaTempAvatar = dataUrl;
  const preview = document.getElementById('quickMuaPreviewImg');
  if (preview) preview.src = dataUrl;
  showToast('Foto selfie wajah berhasil diambil! Klik "Simpan Foto Wajah". 📸');
}

function saveQuickMuaAvatar() {
  if (!quickActiveMuaId || !quickActiveMuaTempAvatar) {
    closeQuickMuaAvatarModal();
    return;
  }

  const idx = MUA_PROFILES.findIndex(m => m.id === quickActiveMuaId);
  if (idx !== -1) {
    MUA_PROFILES[idx].avatar = quickActiveMuaTempAvatar;
    if (Array.isArray(MUA_PROFILES[idx].portfolio) && MUA_PROFILES[idx].portfolio.length > 0) {
      MUA_PROFILES[idx].portfolio[0] = quickActiveMuaTempAvatar;
    }

    try {
      localStorage.setItem(OWNER_STORAGE_KEYS.MUAS, JSON.stringify(MUA_PROFILES));
    } catch (e) {
      console.warn('LocalStorage save MUA error:', e);
    }

    const token = getAdminToken();
    if (token) {
      fetch('/api/admin/muas', {
        method: 'POST',
        headers: getAuthHeaders(),
        body: JSON.stringify(MUA_PROFILES[idx])
      }).catch(e => console.warn('MUA avatar sync err:', e));
    }

    renderMUASection();
    renderHorizontalMUAPreview();
    if (typeof renderAdminMuaList === 'function') renderAdminMuaList();

    if (typeof activeModalMUA !== 'undefined' && activeModalMUA && activeModalMUA.id === quickActiveMuaId) {
      activeModalMUA = MUA_PROFILES[idx];
      renderModalContent();
    }
  }

  closeQuickMuaAvatarModal();
  showToast('Foto wajah MUA berhasil diperbarui! 💄✨');
}

// --------------------------------------------------------
// C. QUICK MUA PORTFOLIO / HASIL MAKEUP CUSTOMIZATION
// --------------------------------------------------------
function openQuickMuaPortfolioModal(muaId, lookStyle = 'soft', slot = 1) {
  const m = MUA_PROFILES.find(item => item.id === muaId);
  if (!m) return;

  quickActivePortfolioMuaId = muaId;
  quickActivePortfolioStyle = lookStyle || 'soft';
  quickActivePortfolioSlot = parseInt(slot, 10) || 1;

  if (!m.portfolios) {
    m.portfolios = {
      soft: m.avatar,
      bold: m.avatar,
      tradisional: m.avatar
    };
  }

  const key = quickActivePortfolioSlot === 1 ? quickActivePortfolioStyle : (quickActivePortfolioStyle + '_2');
  const currentImg = m.portfolios[key] || (quickActivePortfolioSlot === 1 ? m.portfolios[quickActivePortfolioStyle] : m.avatar) || m.avatar;
  quickActivePortfolioTempImg = currentImg;

  const modal = document.getElementById('quickMuaPortfolioModalOverlay');
  const title = document.getElementById('quickPortfolioModalTitle');
  const subtitle = document.getElementById('quickPortfolioModalSubtitle');
  const styleSelect = document.getElementById('quickPortfolioStyleSelect');
  const slotSelect = document.getElementById('quickPortfolioSlotSelect');
  const preview = document.getElementById('quickPortPreviewImg');
  const previewName = document.getElementById('quickPortPreviewName');
  const previewCaption = document.getElementById('quickPortPreviewCaption');
  const urlInput = document.getElementById('quickPortUrlInput');

  if (title) title.textContent = `🎨 Ubah Hasil Make Up: ${m.name}`;
  if (subtitle) subtitle.textContent = `Kustomisasi hasil riasan kebaya karya ${m.name}.`;
  if (styleSelect) styleSelect.value = quickActivePortfolioStyle;
  if (slotSelect) slotSelect.value = quickActivePortfolioSlot.toString();
  if (preview) preview.src = currentImg;
  if (previewName) previewName.textContent = `Look: ${quickActivePortfolioStyle.toUpperCase()}`;
  if (previewCaption) previewCaption.textContent = quickActivePortfolioSlot === 1 ? 'Foto 1: Riasan Wajah Asli' : 'Foto 2: Detail Shading';
  if (urlInput) urlInput.value = currentImg.startsWith('data:') ? '' : currentImg;

  switchQuickPortTab('upload');
  if (modal) {
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
}

function closeQuickMuaPortfolioModal(event) {
  if (event && event.target !== event.currentTarget) return;
  const modal = document.getElementById('quickMuaPortfolioModalOverlay');
  if (modal) modal.classList.remove('active');
  document.body.style.overflow = '';
  stopQuickCameraStream();
}

function changeQuickPortfolioTargetStyle(style) {
  quickActivePortfolioStyle = style;
  updateQuickPortfolioPreviewTarget();
}

function changeQuickPortfolioTargetSlot(slot) {
  quickActivePortfolioSlot = parseInt(slot, 10) || 1;
  updateQuickPortfolioPreviewTarget();
}

function updateQuickPortfolioPreviewTarget() {
  const m = MUA_PROFILES.find(item => item.id === quickActivePortfolioMuaId);
  if (!m || !m.portfolios) return;
  const key = quickActivePortfolioSlot === 1 ? quickActivePortfolioStyle : (quickActivePortfolioStyle + '_2');
  const currentImg = m.portfolios[key] || m.portfolios[quickActivePortfolioStyle] || m.avatar;
  quickActivePortfolioTempImg = currentImg;
  const preview = document.getElementById('quickPortPreviewImg');
  const previewName = document.getElementById('quickPortPreviewName');
  const previewCaption = document.getElementById('quickPortPreviewCaption');
  const urlInput = document.getElementById('quickPortUrlInput');

  if (preview) preview.src = currentImg;
  if (previewName) previewName.textContent = `Look: ${quickActivePortfolioStyle.toUpperCase()}`;
  if (previewCaption) previewCaption.textContent = quickActivePortfolioSlot === 1 ? 'Foto 1: Riasan Wajah Asli' : 'Foto 2: Detail Shading';
  if (urlInput) urlInput.value = currentImg.startsWith('data:') ? '' : currentImg;
}

function switchQuickPortTab(tabKey) {
  ['upload', 'url', 'camera'].forEach(k => {
    const btn = document.getElementById(`tabQuickPort${capitalize(k)}Btn`);
    const pane = document.getElementById(`tabContentQuickPort${capitalize(k)}`);
    if (btn) btn.classList.toggle('active', k === tabKey);
    if (pane) pane.classList.toggle('active', k === tabKey);
  });

  if (tabKey === 'camera') {
    startQuickPortCamera();
  } else {
    stopQuickCameraStream();
  }
}

async function handleQuickPortFile(event) {
  const file = event.target.files && event.target.files[0];
  if (!file) return;

  try {
    showToast('Memproses foto hasil riasan... ⏳');
    const dataUrl = await compressImage(file, 900, 1200, 0.85);
    quickActivePortfolioTempImg = dataUrl;
    const preview = document.getElementById('quickPortPreviewImg');
    if (preview) preview.src = dataUrl;
    showToast('Foto hasil riasan berhasil dimuat! Klik "Simpan Hasil Makeup". ✨');
  } catch (err) {
    showToast('Harap pilih file gambar yang valid! ⚠️');
  }
}

function applyQuickPortUrl() {
  const input = document.getElementById('quickPortUrlInput');
  if (!input) return;
  const url = input.value.trim();
  if (!url) {
    showToast('Silakan tempel URL foto hasil riasan! ⚠️');
    return;
  }
  const testImg = new Image();
  testImg.onload = function() {
    quickActivePortfolioTempImg = url;
    const preview = document.getElementById('quickPortPreviewImg');
    if (preview) preview.src = url;
    showToast('Link foto valid! Klik "Simpan Hasil Makeup". ✨');
  };
  testImg.onerror = function() {
    showToast('URL gambar tidak dapat dibuka. Pastikan URL langsung! ⚠️');
  };
  testImg.src = url;
}

function startQuickPortCamera() {
  const video = document.getElementById('quickPortCameraVideo');
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    showToast('Kamera tidak didukung pada browser ini.');
    return;
  }
  navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user', width: { ideal: 640 }, height: { ideal: 640 } } })
    .then(stream => {
      quickCameraStream = stream;
      if (video) {
        video.srcObject = stream;
        video.play();
      }
    })
    .catch(err => {
      console.warn('Camera error:', err);
      showToast('Gagal mengakses kamera. Mohon izinkan akses kamera.');
    });
}

function captureQuickPortCamera() {
  const video = document.getElementById('quickPortCameraVideo');
  const canvas = document.getElementById('quickPortCameraCanvas');
  if (!video || !canvas || !quickCameraStream) {
    showToast('Kamera belum aktif. ⚠️');
    return;
  }
  canvas.width = video.videoWidth || 600;
  canvas.height = video.videoHeight || 600;
  const ctx = canvas.getContext('2d');
  ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
  const dataUrl = canvas.toDataURL('image/jpeg', 0.88);
  quickActivePortfolioTempImg = dataUrl;
  const preview = document.getElementById('quickPortPreviewImg');
  if (preview) preview.src = dataUrl;
  showToast('Foto makeup berhasil diambil! Klik "Simpan Hasil Makeup". 📸');
}

function saveQuickMuaPortfolio() {
  if (!quickActivePortfolioMuaId || !quickActivePortfolioTempImg) {
    closeQuickMuaPortfolioModal();
    return;
  }

  const idx = MUA_PROFILES.findIndex(m => m.id === quickActivePortfolioMuaId);
  if (idx !== -1) {
    if (!MUA_PROFILES[idx].portfolios) {
      MUA_PROFILES[idx].portfolios = {
        soft: MUA_PROFILES[idx].avatar,
        bold: MUA_PROFILES[idx].avatar,
        tradisional: MUA_PROFILES[idx].avatar
      };
    }

    const key = quickActivePortfolioSlot === 1 ? quickActivePortfolioStyle : (quickActivePortfolioStyle + '_2');
    MUA_PROFILES[idx].portfolios[key] = quickActivePortfolioTempImg;

    if (quickActivePortfolioSlot === 1) {
      MUA_PROFILES[idx].portfolios[quickActivePortfolioStyle] = quickActivePortfolioTempImg;
      if (Array.isArray(MUA_PROFILES[idx].portfolio)) {
        MUA_PROFILES[idx].portfolio[1] = quickActivePortfolioTempImg;
      }
    }

    try {
      localStorage.setItem(OWNER_STORAGE_KEYS.MUAS, JSON.stringify(MUA_PROFILES));
    } catch (e) {
      console.warn('LocalStorage save MUA portfolio error:', e);
    }

    const token = getAdminToken();
    if (token) {
      const payload = { id: quickActivePortfolioMuaId };
      payload[quickActivePortfolioStyle] = quickActivePortfolioTempImg;
      fetch('/api/admin/mua-portfolio', {
        method: 'POST',
        headers: getAuthHeaders(),
        body: JSON.stringify(payload)
      }).catch(e => console.warn('Portfolio sync err:', e));
    }

    if (typeof activeModalMUA !== 'undefined' && activeModalMUA && activeModalMUA.id === quickActivePortfolioMuaId) {
      activeModalMUA = MUA_PROFILES[idx];
      activeModalPortfolioTab = quickActivePortfolioStyle;
      renderModalContent();
    }
  }

  closeQuickMuaPortfolioModal();
  showToast('Hasil make up MUA berhasil diubah & disimpan! 🎨✨');
}

// --------------------------------------------------------
// D. QUICK HARMONY / KEBAYA & MAKEUP MODEL CUSTOMIZATION
// --------------------------------------------------------
let quickActiveHarmonyId = null;
let quickActiveHarmonyTempImg = '';

function loadSavedHarmonyCustomizations() {
  try {
    const raw = localStorage.getItem('KAMAYA_CUSTOM_HARMONY_MODELS');
    if (raw) {
      const savedMap = JSON.parse(raw);
      if (typeof savedMap === 'object' && savedMap !== null) {
        KEBAYA_MAKEUP_COMBINATIONS.forEach(item => {
          if (savedMap[item.id]) {
            item.modelImg = savedMap[item.id];
          }
        });
      }
    }
  } catch (e) {
    console.warn('Load saved harmony models error:', e);
  }
}

function openQuickHarmonyModelImgModal(combId) {
  const item = KEBAYA_MAKEUP_COMBINATIONS.find(c => c.id === combId);
  if (!item) return;

  quickActiveHarmonyId = combId;
  quickActiveHarmonyTempImg = item.modelImg;

  const modal = document.getElementById('quickHarmonyImgModalOverlay');
  const title = document.getElementById('quickHarmonyModalTitle');
  const subtitle = document.getElementById('quickHarmonyModalSubtitle');
  const preview = document.getElementById('quickHarmonyPreviewImg');
  const previewTitle = document.getElementById('quickHarmonyPreviewTitle');
  const previewMeta = document.getElementById('quickHarmonyPreviewMeta');
  const urlInput = document.getElementById('quickHarmonyUrlInput');

  if (title) title.textContent = `👗 Ubah Foto: ${item.title}`;
  if (subtitle) subtitle.textContent = `Kategori: ${item.kebayaTypeLabel} • Gaya Riasan: ${item.makeupStyleLabel}`;
  if (preview) preview.src = item.modelImg;
  if (previewTitle) previewTitle.textContent = item.title;
  if (previewMeta) previewMeta.textContent = `${item.kebayaTypeLabel} • ${item.makeupStyleLabel} (${item.harmonyScore})`;
  if (urlInput) urlInput.value = item.modelImg.startsWith('data:') ? '' : item.modelImg;

  switchQuickHarmonyTab('upload');
  if (modal) {
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
}

function closeQuickHarmonyImgModal(event) {
  if (event && event.target !== event.currentTarget) return;
  const modal = document.getElementById('quickHarmonyImgModalOverlay');
  if (modal) modal.classList.remove('active');
  document.body.style.overflow = '';
  stopQuickCameraStream();
}

function switchQuickHarmonyTab(tabKey) {
  ['upload', 'url', 'camera'].forEach(k => {
    const btn = document.getElementById(`tabQuickHarmony${capitalize(k)}Btn`);
    const pane = document.getElementById(`tabContentQuickHarmony${capitalize(k)}`);
    if (btn) btn.classList.toggle('active', k === tabKey);
    if (pane) pane.classList.toggle('active', k === tabKey);
  });

  if (tabKey === 'camera') {
    startQuickHarmonyCamera();
  } else {
    stopQuickCameraStream();
  }
}

async function handleQuickHarmonyFile(event) {
  const file = event.target.files && event.target.files[0];
  if (!file) return;

  try {
    showToast('Mengoptimalkan foto model kebaya... ⏳');
    const dataUrl = await compressImage(file, 900, 1300, 0.85);
    quickActiveHarmonyTempImg = dataUrl;
    const preview = document.getElementById('quickHarmonyPreviewImg');
    if (preview) preview.src = dataUrl;
    showToast('Foto siap diterapkan! Klik "Simpan Foto Model" untuk menyimpan. ✨');
  } catch (err) {
    console.error('File compress error:', err);
    showToast('Gagal memproses gambar. Pastikan format JPG, PNG, atau WebP. ⚠️');
  }
}

function applyQuickHarmonyUrl() {
  const input = document.getElementById('quickHarmonyUrlInput');
  if (!input || !input.value.trim()) {
    showToast('Harap masukkan URL link gambar online! ⚠️');
    return;
  }
  const url = input.value.trim();
  quickActiveHarmonyTempImg = url;
  const preview = document.getElementById('quickHarmonyPreviewImg');
  if (preview) preview.src = url;
  showToast('Pratinjau link dimuat! Klik "Simpan Foto Model" untuk menerapkan. ✨');
}

function startQuickHarmonyCamera() {
  const video = document.getElementById('quickHarmonyCameraVideo');
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    showToast('Perangkat tidak mendukung akses kamera browser. ⚠️');
    return;
  }

  navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user', width: { ideal: 720 }, height: { ideal: 960 } } })
    .then(stream => {
      quickCameraStream = stream;
      if (video) {
        video.srcObject = stream;
        video.play();
      }
    })
    .catch(err => {
      console.warn('Camera error:', err);
      showToast('Tidak dapat mengakses kamera. Pastikan izin kamera aktif. ⚠️');
    });
}

function captureQuickHarmonyCamera() {
  const video = document.getElementById('quickHarmonyCameraVideo');
  const canvas = document.getElementById('quickHarmonyCameraCanvas');
  if (!video || !canvas) return;

  canvas.width = video.videoWidth || 640;
  canvas.height = video.videoHeight || 480;
  const ctx = canvas.getContext('2d');
  ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
  const dataUrl = canvas.toDataURL('image/jpeg', 0.85);

  quickActiveHarmonyTempImg = dataUrl;
  const preview = document.getElementById('quickHarmonyPreviewImg');
  if (preview) preview.src = dataUrl;
  stopQuickCameraStream();
  showToast('Foto kamera berhasil diambil! Klik "Simpan Foto Model" untuk menerapkan. 📸✨');
}

function saveQuickHarmonyModelImg() {
  if (!quickActiveHarmonyId || !quickActiveHarmonyTempImg) {
    showToast('Harap pilih foto terlebih dahulu. ⚠️');
    return;
  }

  const idx = KEBAYA_MAKEUP_COMBINATIONS.findIndex(c => c.id === quickActiveHarmonyId);
  if (idx !== -1) {
    KEBAYA_MAKEUP_COMBINATIONS[idx].modelImg = quickActiveHarmonyTempImg;

    try {
      let saved = {};
      const raw = localStorage.getItem('KAMAYA_CUSTOM_HARMONY_MODELS');
      if (raw) saved = JSON.parse(raw);
      saved[quickActiveHarmonyId] = quickActiveHarmonyTempImg;
      localStorage.setItem('KAMAYA_CUSTOM_HARMONY_MODELS', JSON.stringify(saved));
    } catch (e) {
      console.warn('LocalStorage save harmony model error:', e);
    }

    if (typeof renderHarmonyGallery === 'function') {
      renderHarmonyGallery();
    }
  }

  closeQuickHarmonyImgModal();
  showToast('Foto model kebaya & makeup berhasil diubah & disimpan! 👗✨');
}



