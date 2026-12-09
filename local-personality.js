/*
 * STORE 3331 — LOCAL VOICE · LOCAL SOUL v1.7.0
 * Locale personality registry. New-language copy is a conversational first draft
 * and must receive native-speaker review before public production use.
 */
const UI_KEYS = [
  'welcome','intro','choosePromo','start','food','drink','extras','review',
  'chooseFood','chooseDrink','chooseFoodHint','chooseDrinkHint','addOnsTitle','addOnsHint',
  'included','premium','premiumHint','sideSnack','sideHint','noThanks','basePrice','extrasTotal','total',
  'continue','back','showCashier','cashierTitle','cashierHint','selectedFood','selectedDrink','selectedSide',
  'noSide','startOver','edit','originalPoster','language','foodStep','drinkStep','extrasStep','selectionRequired',
  'priceNote','chooseVariant','options','includedLabel','addLabel','upgradeLabel','snackLabel','upTo30',
  'help','helpTitle','helpStep1','helpStep2','helpStep3','helpClose','tapHint'
];
const ui = (values) => {
  if (values.length !== UI_KEYS.length) throw new Error(`Locale UI copy mismatch: ${values.length}/${UI_KEYS.length}`);
  return Object.fromEntries(UI_KEYS.map((key, index) => [key, values[index]]));
};

const profile = (config) => ({
  translationStatus: 'draft-native-review-required',
  direction: 'ltr',
  ...config,
});

export const LOCAL_PERSONALITIES = {
  en: profile({ label: 'English', nativeLabel: 'English', currency: 'USD', theme: 'forest-editorial', voice: 'Everyday casual English', fontStack: 'Inter, "Segoe UI", Arial, sans-serif', translationStatus: 'source-language' }),
  'ms-MY': profile({ label: 'BM · KL Santai', nativeLabel: 'Bahasa Melayu', currency: 'MYR', theme: 'kampung-contemporary', voice: 'KL Malay + Manglish; relaxed, friendly, easy to scan', fontStack: '"Plus Jakarta Sans Variable", Inter, sans-serif', translationStatus: 'existing-project-copy-reviewable' }),
  'zh-CN': profile({ label: '简体中文', nativeLabel: '简体中文', currency: 'CNY', theme: 'contemporary-heritage', voice: 'Mainland everyday conversational Mandarin', fontStack: '"Noto Sans SC Variable", "Microsoft YaHei", sans-serif', translationStatus: 'existing-project-copy-reviewable' }),
  'zh-TW': profile({ label: '繁體中文', nativeLabel: '繁體中文', currency: 'TWD', theme: 'taipei-island-modern', voice: 'Taiwan-style everyday Mandarin', fontStack: '"Noto Sans TC Variable", "Microsoft JhengHei", sans-serif', translationStatus: 'existing-project-copy-reviewable' }),
  ja: profile({ label: '日本語', nativeLabel: '日本語', currency: 'JPY', theme: 'tokyo-minimal', voice: 'Friendly everyday Japanese; concise and polite', fontStack: '"Noto Sans JP Variable", "Yu Gothic", sans-serif', translationStatus: 'existing-project-copy-reviewable' }),
  ko: profile({ label: '한국어', nativeLabel: '한국어', currency: 'KRW', theme: 'seoul-contemporary', voice: 'Friendly conversational Korean; warm and approachable', fontStack: '"Noto Sans KR Variable", "Malgun Gothic", sans-serif', translationStatus: 'existing-project-copy-reviewable' }),

  'bn-BD': profile({
    label: 'বাংলা · Bengali', nativeLabel: 'বাংলা', currency: 'BDT', theme: 'dhaka-art-modern', voice: 'Bangladesh everyday Bangla with familiar retail loanwords; friendly, respectful',
    fontStack: '"Noto Sans Bengali UI", Inter, sans-serif',
    ui: ui([
      'কম্বো খাবেন? চলুন বেছে নিই!','একটা খাবার আর একটা ড্রিংক বেছে নিন। তারপর স্ক্রিনটা ক্যাশিয়ারকে দেখান।',
      'কোন কম্বোটা নেবেন?','এটাই বেছে নিন','খাবার','ড্রিংক','আরও কিছু','দেখে নিন',
      '১টা খাবার বেছে নিন','১টা ড্রিংক বেছে নিন','পোস্টারে যেটা আছে, সেখান থেকে একটা নিন।','এবার কম্বোর জন্য একটা ড্রিংক নিন।',
      'আর কিছু যোগ করবেন?','চাইলে একটা সাইড স্ন্যাক নিতে পারেন। না নিলেও হবে।','কম্বোর মধ্যেই আছে','প্রিমিয়াম ড্রিংক নিন',
      'সাধারণ ড্রিংকের বদলে প্রিমিয়াম নিলে RM1 বেশি।','১টা সাইড স্ন্যাক যোগ করুন','সাথে স্ন্যাক চাই? RM2 যোগ হবে।',
      'না, লাগবে না','কম্বোর দাম','অতিরিক্ত','মোট','পরের ধাপ','পেছনে','ক্যাশিয়ারকে দেখান',
      'হয়ে গেছে! আপনার কম্বো তৈরি।','এই স্ক্রিনটা ক্যাশিয়ারকে দেখান। উনি আইটেম আর স্টক দেখে নেবেন।',
      'আপনার খাবার','আপনার ড্রিংক','সাইড স্ন্যাক','স্ন্যাক নেওয়া হয়নি','আবার শুরু করুন','পছন্দ বদলান',
      'অরিজিনাল পোস্টার দেখুন','ভাষা','খাবার বেছে নিন','ড্রিংক বেছে নিন','অতিরিক্ত কিছু?',
      'আগে একটা আইটেম বেছে নিন, তারপর এগোন।','RM দাম পোস্টার অনুযায়ী। ক্যাশিয়ার স্টক আর শেষ দাম নিশ্চিত করবেন।',
      'একটা বেছে নিন','টি অপশন','অন্তর্ভুক্ত','যোগ করুন','RM1 আপগ্রেড','RM2 স্ন্যাক','৩০% পর্যন্ত ছাড়',
      'কীভাবে বেছে নেবেন','সহজ ৩ ধাপ','পোস্টার থেকে একটা খাবার বেছে নিন।','একটা ড্রিংক বেছে নিন। আপগ্রেড চাইলে প্রিমিয়াম অপশন দেখুন।',
      'শেষে এই স্ক্রিনটা ক্যাশিয়ারকে দেখান। উনি স্টক আর দাম নিশ্চিত করবেন।','ঠিক আছে','কার্ডে ট্যাপ করে বেছে নিন। আপনার পছন্দ আর মোট দাম নিচে দেখাবে।'
    ]),
    home: { eyebrow: 'আন্তর্জাতিক গ্রাহক গাইড', originalNote: '5.0 · অরিজিনাল A4 পোস্টার অপরিবর্তিত', noApp: 'অ্যাপ ইনস্টল লাগবে না', noteTitle: 'জেনে রাখুন:', noteText: 'এটা শুধু পছন্দ বেছে নেওয়ার গাইড। এখানে অর্ডার বা পেমেন্ট হয় না। ক্যাশিয়ার আইটেম, স্টক আর শেষ দাম নিশ্চিত করবেন।', posterAlt: '{name} 5.0 অরিজিনাল পোস্টারের প্রিভিউ', brandTagline: 'সহজে কম্বো বেছে নিন',},
    experience: { categoryImage: 'ক্যাটাগরির ছবি', illustrationImage: 'AI ইলাস্ট্রেশন · আসল পণ্য নয়', commerceCue: 'পছন্দের কম্বো বেছে নিন, খাবার আর ড্রিংক মিলিয়ে নিন।', closeHelp: 'গাইড বন্ধ করুন', demoPrice: 'দাম', comboDrinks: 'কম্বোর ড্রিংক বেছে নিন', heroAction: 'কম্বো বেছে নিন', trustLabel: 'প্রিভিউ দাম · স্টাফের সাথে নিশ্চিত করুন', currencyUtility: 'কারেন্সি', compactIllustration: 'AI প্রিভিউ', includedCombo: 'কম্বোতে আছে', premiumCharge: 'আপগ্রেড', draftPreview: 'লোকাল ড্রাফট প্রিভিউ · এখনো প্রকাশ করা হয়নি', baselinePreview: 'ড্রাফট পাওয়া যায়নি · আগের সেটিং দেখানো হচ্ছে', demoPricing: 'দামের উদাহরণ এখনো যাচাই করা হয়নি। পেমেন্টের আগে স্টাফের কাছে দাম আর স্টক জেনে নিন।', replaceDrink: 'কম্বোর ড্রিংকের বদলে এখান থেকে একটা নিতে পারেন।', premiumUpgrade: 'প্রিমিয়াম ড্রিংক নিলে অতিরিক্ত চার্জ যোগ হবে।', trustDetails: 'স্টাফ নিশ্চিত না করা পর্যন্ত দাম আর স্টক ফাইনাল নয়। আসল পণ্যের ছবি বলে চিহ্নিত না থাকলে ছবি শুধু দেখানোর জন্য।', choicesReady: 'আপনার পছন্দ', priceDetails: 'দামের হিসাব', itemPriceTerms: 'এই দাম শুধু যোগ্য কম্বোর জন্য। স্টাফ স্টক আর শেষ দাম নিশ্চিত করবেন।', switchPromo: '{name} কম্বোতে যান', switchPrompt: '{name} নিতে চান? আগের পছন্দগুলো মুছে যাবে।', chooseVariant: 'ফ্লেভার বেছে নিন', closeVariant: 'ফ্লেভারের অপশন বন্ধ করুন',},
    currencyCopy: { label: 'আপনার মুদ্রা', online: 'অনলাইন রেট', offline: 'অফলাইন রেট', loading: 'এক্সচেঞ্জ রেট আসছে', unavailable: 'রেট পাওয়া যায়নি', note: 'আনুমানিক · পেমেন্ট MYR-এ' },
    a11y: { selected: 'বেছে নেওয়া হয়েছে', notSelected: 'বেছে নেওয়া হয়নি', stepper: 'কম্বো বেছে নেওয়ার অগ্রগতি', announce: '{name} বেছে নেওয়া হয়েছে', selectionNone: 'এখনও কিছু বেছে নেওয়া হয়নি' },
    price: { included: 'অন্তর্ভুক্ত', adds: 'যোগ হবে', combo: 'নির্দিষ্ট কম্বো দাম', pending: 'খাবার + ড্রিংক বেছে নিন', comboOnly: 'এই দামটি শুধু যোগ্য কম্বোর সাথে প্রযোজ্য।', reducedFrom: 'আগের দাম', comboIncluded: 'নির্দিষ্ট কম্বো দামের মধ্যে আছে।', comboFixed: 'একটি নির্দিষ্ট দামে খাবার ও অন্তর্ভুক্ত ড্রিংক পাবেন।', premiumReplacementNote: 'কম্বোর ড্রিংকের বদলে এটি নেওয়া হচ্ছে; অতিরিক্ত চার্জ প্রযোজ্য।', sideChargeNote: 'ঐচ্ছিক সাইড স্ন্যাক।', unavailable: 'দাম জানতে স্টোরে নিশ্চিত করুন।', savings: 'আনুমানিক সাশ্রয়', regular: 'সাধারণ দাম', estimated: 'আনুমানিক মোট', unapproved: 'এটি প্রিভিউ দাম — আজকের দাম স্টাফের সাথে নিশ্চিত করুন।' }
  }),

  'id-ID': profile({
    label: 'Bahasa Indonesia', nativeLabel: 'Bahasa Indonesia', currency: 'IDR', theme: 'nusantara-modern', voice: 'Bahasa Indonesia sehari-hari; casual, warm, broadly understood', fontStack: '"Noto Sans ID", Inter, sans-serif',
    ui: ui([
      'Mau combo? Yuk, pilih!','Pilih satu makanan, ambil satu minuman, lalu tunjukkan pilihanmu ke kasir.',
      'Lagi pengin combo yang mana?','Pilih yang ini','Makanan','Minuman','Tambahan','Cek pilihan',
      'Pilih 1 makanan','Pilih 1 minuman','Pilih aja satu yang ada di poster.','Sekarang pilih satu minuman yang tersedia di combo.',
      'Mau tambah sesuatu?','Opsional kok. Bisa tambah satu camilan.','Sudah termasuk combo','Upgrade minuman',
      'Mau ganti ke minuman premium? Tambah RM1 aja.','Tambah 1 camilan','Mau camilan juga? Tambah RM2 ya.',
      'Nggak usah, makasih','Harga combo','Tambahan','Total','Lanjut','Kembali','Tunjukkan ke kasir',
      'Sip! Combo kamu sudah siap.','Tunjukkan layar ini ke kasir, ya. Kasir akan cek item yang berlaku dan stoknya.',
      'Pilihan makanan','Pilihan minuman','Camilan tambahan','Tanpa camilan','Mulai lagi','Ubah pilihan',
      'Lihat poster asli','Bahasa','Pilih makanan','Pilih minuman','Mau tambah apa?',
      'Pilih satu item dulu, baru lanjut.','Harga RM mengikuti poster. Kasir akan memastikan item, stok, dan harga akhirnya.',
      'Pilih satu','pilihan','Termasuk','Tambah','Upgrade +RM1','Camilan +RM2','Diskon sampai 30%',
      'Cara pilih','Gampang, cuma 3 langkah','Pilih satu makanan dari poster.','Pilih satu minuman. Mau upgrade? Cek pilihan premium.',
      'Kalau sudah, tunjukkan layar ini ke kasir. Stok dan harga akhir akan dikonfirmasi.', 'Oke, paham',
      'Tap kartu untuk memilih. Pilihan dan total kamu bakal muncul di bawah.'
    ]),
    home: { eyebrow: 'Panduan pelanggan internasional', originalNote: '5.0 · Poster A4 asli tetap sama', noApp: 'Nggak perlu install aplikasi', noteTitle: 'Info dulu:', noteText: 'Halaman ini cuma buat bantu pilih combo, bukan buat pesan atau bayar. Kasir akan cek item, stok, dan harga akhir.', posterAlt: 'Preview poster asli {name} 5.0', brandTagline: 'Panduan pilih combo',},
    experience: { categoryImage: 'Gambar kategori', illustrationImage: 'Ilustrasi AI · Bukan produk asli', commerceCue: 'Pilih combo favoritmu, lalu sesuaikan dengan makanan dan minuman.', closeHelp: 'Tutup panduan', demoPrice: 'Harga', comboDrinks: 'Pilih minuman combo', heroAction: 'Pilih combonya', trustLabel: 'Harga preview · Konfirmasi ke staf', currencyUtility: 'Mata uang', compactIllustration: 'Preview AI', includedCombo: 'Sudah termasuk combo', premiumCharge: 'Upgrade', draftPreview: 'Preview draft lokal · Belum dipublikasikan', baselinePreview: 'Draft nggak tersedia · Menampilkan pengaturan awal', demoPricing: 'Harga contoh ini belum diverifikasi. Cek stok dan harga ke staf sebelum bayar, ya.', replaceDrink: 'Kamu bisa pilih salah satu ini buat ganti minuman combo.', premiumUpgrade: 'Minuman premium ada biaya upgrade tambahan.', trustDetails: 'Harga dan stok belum final sampai dikonfirmasi kasir. Gambar hanya ilustrasi kecuali ditandai sebagai foto produk resmi.', choicesReady: 'Pilihan kamu', priceDetails: 'Rincian harga', itemPriceTerms: 'Harga ini hanya berlaku untuk combo tertentu. Staf akan cek stok dan harga akhirnya.', switchPromo: 'Pindah ke {name}', switchPrompt: 'Mau pindah ke {name}? Pilihan kamu sekarang bakal dihapus.', chooseVariant: 'Pilih rasa', closeVariant: 'Tutup pilihan rasa',},
    currencyCopy: { label: 'Mata uang kamu', online: 'Kurs online', offline: 'Kurs offline', loading: 'Memuat kurs', unavailable: 'Kurs tidak tersedia', note: 'Perkiraan saja · Bayar dalam MYR' },
    a11y: { selected: 'Dipilih', notSelected: 'Belum dipilih', stepper: 'Progres pilihan combo', announce: '{name} dipilih', selectionNone: 'Belum ada item yang dipilih' },
    price: { included: 'Termasuk', adds: 'Tambah', combo: 'Harga combo tetap', pending: 'Pilih makanan + minuman', comboOnly: 'Harga item ini hanya berlaku untuk combo yang memenuhi syarat.', reducedFrom: 'Dari harga', comboIncluded: 'Sudah termasuk dalam harga combo tetap.', comboFixed: 'Satu harga tetap mencakup makanan dan minuman combo.', premiumReplacementNote: 'Menggantikan minuman bawaan; biaya tambahan berlaku.', sideChargeNote: 'Tambahan camilan opsional.', unavailable: 'Harga perlu dikonfirmasi ke staf.', savings: 'Perkiraan hemat', regular: 'Harga normal', estimated: 'Perkiraan total', unapproved: 'Ini harga preview — cek harga hari ini ke staf dulu, ya.' }
  }),

  'ne-NP': profile({
    label: 'नेपाली · Nepali', nativeLabel: 'नेपाली', currency: 'NPR', theme: 'himalayan-everyday', voice: 'Everyday Nepali with familiar food and retail words; warm and clear', fontStack: '"Noto Sans Devanagari", Inter, sans-serif',
    ui: ui([
      'कम्बो खाने? ल, छानौँ!','एउटा खाना र एउटा ड्रिंक छान्नुहोस्, अनि यो स्क्रिन क्यासियरलाई देखाउनुहोस्।',
      'कुन कम्बो मन पर्‍यो?','यो छान्नुहोस्','खाना','ड्रिंक','थप कुरा','छनोट हेर्नुहोस्',
      '१ वटा खाना छान्नुहोस्','१ वटा ड्रिंक छान्नुहोस्','पोस्टरमा भएकोमध्ये एउटा छान्नुहोस्।','अब कम्बोको लागि एउटा ड्रिंक छान्नुहोस्।',
      'अझै केही थप्ने?','मन लागे एउटा साइड स्न्याक थप्न सक्नुहुन्छ।','कम्बोमै समावेश','प्रिमियम ड्रिंकमा अपग्रेड',
      'सामान्य ड्रिंकको सट्टा प्रिमियम लिनुहोस्, थप RM1 मात्र।','१ साइड स्न्याक थप्नुहोस्','स्न्याक पनि चाहिन्छ? RM2 थपिन्छ।',
      'चाहिँदैन, धन्यवाद','कम्बोको मूल्य','थप रकम','जम्मा','अगाडि','पछाडि','क्यासियरलाई देखाउनुहोस्',
      'भयो! तपाईंको कम्बो तयार छ।','यो स्क्रिन क्यासियरलाई देखाउनुहोस्। उहाँले मिल्ने सामान र स्टक जाँच गर्नुहुन्छ।',
      'तपाईंको खाना','तपाईंको ड्रिंक','साइड स्न्याक','स्न्याक छैन','फेरि सुरु गर्नुहोस्','छनोट बदल्नुहोस्',
      'मूल पोस्टर हेर्नुहोस्','भाषा','खाना छान्नुहोस्','ड्रिंक छान्नुहोस्','थप केही चाहिन्छ?',
      'पहिले एउटा सामान छान्नुहोस्, अनि अगाडि बढ्नुहोस्।','RM मूल्य पोस्टरअनुसार हो। क्यासियरले सामान, स्टक र अन्तिम मूल्य पक्का गर्नुहुन्छ।',
      'एउटा छान्नुहोस्','विकल्प','समावेश','थप्नुहोस्','RM1 अपग्रेड','RM2 स्न्याक','३०% सम्म छुट',
      'कसरी छान्ने?','तीन सजिला चरण','पोस्टरबाट एउटा खाना छान्नुहोस्।','एउटा ड्रिंक छान्नुहोस्। अपग्रेड चाहियो भने प्रिमियम विकल्प हेर्नुहोस्।',
      'छानेपछि यो स्क्रिन क्यासियरलाई देखाउनुहोस्। उहाँले स्टक र अन्तिम मूल्य पक्का गर्नुहुन्छ।','बुझियो',
      'कार्डमा ट्याप गरेर छान्नुहोस्। तपाईंको छनोट र जम्मा रकम तल देखिन्छ।'
    ]),
    home: { eyebrow: 'विदेशी ग्राहकका लागि गाइड', originalNote: '5.0 · मूल A4 पोस्टर परिवर्तन गरिएको छैन', noApp: 'एप इन्स्टल गर्नु पर्दैन', noteTitle: 'जानकारी:', noteText: 'यो छनोट गर्न मद्दत गर्ने गाइड मात्र हो। यसबाट अर्डर वा भुक्तानी हुँदैन। क्यासियरले सामान, स्टक र अन्तिम मूल्य पक्का गर्नुहुन्छ।', posterAlt: '{name} 5.0 मूल पोस्टरको प्रिभ्यु', brandTagline: 'सजिलै कम्बो छान्नुहोस्',},
    experience: { categoryImage: 'समूहको चित्र', illustrationImage: 'AI चित्र · वास्तविक सामान होइन', commerceCue: 'आफूलाई मन परेको कम्बो छान्नुहोस्, खाना र ड्रिंक मिलाउनुहोस्।', closeHelp: 'गाइड बन्द गर्नुहोस्', demoPrice: 'मूल्य', comboDrinks: 'कम्बोको ड्रिंक छान्नुहोस्', heroAction: 'कम्बो छान्नुहोस्', trustLabel: 'प्रिभ्यु मूल्य · स्टाफसँग पक्का गर्नुहोस्', currencyUtility: 'मुद्रा', compactIllustration: 'AI प्रिभ्यु', includedCombo: 'कम्बोमा समावेश', premiumCharge: 'अपग्रेड', draftPreview: 'स्थानीय ड्राफ्ट प्रिभ्यू · प्रकाशित गरिएको छैन', baselinePreview: 'ड्राफ्ट उपलब्ध छैन · पहिलेको सेटिङ देखाइएको छ', demoPricing: 'यी उदाहरण मूल्य पुष्टि भएका छैनन्। तिर्नुअघि स्टाफसँग मूल्य र स्टक पक्का गर्नुहोस्।', replaceDrink: 'कम्वोको पेयको सट्टा यहाँबाट एउटा छान्न सक्नुहुन्छ।', premiumUpgrade: 'प्रिमियम पेयमा थप अपग्रेड शुल्क लाग्छ।', trustDetails: 'स्टाफले पुष्टि नगरेसम्म मूल्य र उपलब्धता अन्तिम हुँदैन। वास्तविक उत्पादन फोटो भनेर नदेखाइएको तस्बिर उदाहरणका लागि मात्र हो।', choicesReady: 'तपाईंका छनोट', priceDetails: 'मूल्य विवरण', itemPriceTerms: 'यो मूल्य मिल्ने कम्बोमा मात्र लागू हुन्छ। स्टाफले स्टक र अन्तिम मूल्य पुष्टि गर्नेछन्।', switchPromo: '{name} मा जानुहोस्', switchPrompt: '{name} मा जानुहुन्छ? अहिलेका छनोट हट्नेछन्।', chooseVariant: 'स्वाद छान्नुहोस्', closeVariant: 'स्वादका विकल्प बन्द गर्नुहोस्',},
    currencyCopy: { label: 'तपाईंको मुद्रा', online: 'अनलाइन दर', offline: 'अफलाइन दर', loading: 'विनिमय दर लोड हुँदैछ', unavailable: 'विनिमय दर उपलब्ध छैन', note: 'अनुमान मात्र · भुक्तानी MYR मा' },
    a11y: { selected: 'छानिएको', notSelected: 'नछानिएको', stepper: 'कम्बो छनोटको प्रगति', announce: '{name} छानियो', selectionNone: 'अहिलेसम्म कुनै सामान छानिएको छैन' },
    price: { included: 'समावेश', adds: 'थपिन्छ', combo: 'निश्चित कम्बो मूल्य', pending: 'खाना + ड्रिंक छान्नुहोस्', comboOnly: 'यो मूल्य योग्य कम्बोमा मात्र लागू हुन्छ।', reducedFrom: 'पहिलेको मूल्य', comboIncluded: 'निश्चित कम्बो मूल्यमा समावेश छ।', comboFixed: 'एउटै निश्चित मूल्यमा खाना र समावेश ड्रिंक पर्छ।', premiumReplacementNote: 'समावेश ड्रिंकको सट्टा लिइएको हो; थप शुल्क लाग्छ।', sideChargeNote: 'ऐच्छिक साइड स्न्याक।', unavailable: 'मूल्य स्टोरमा पक्का गर्नुहोस्।', savings: 'अनुमानित बचत', regular: 'सामान्य मूल्य', estimated: 'अनुमानित जम्मा', unapproved: 'यो प्रिभ्यु मूल्य हो — आजको मूल्य स्टाफसँग पक्का गर्नुहोस्।' }
  }),

  'my-MM': profile({
    label: 'မြန်မာ · Burmese', nativeLabel: 'မြန်မာ', currency: 'MMK', theme: 'yangon-lacquer-modern', voice: 'Friendly spoken Burmese with common shop words; simple, warm and direct', fontStack: '"Noto Sans Myanmar UI", Inter, sans-serif',
    ui: ui([
      'Combo ယူမလား? လာရွေးကြမယ်!','စားစရာတစ်မျိုးနဲ့ သောက်စရာတစ်မျိုးရွေးပြီး ဒီ screen ကို cashier ကိုပြလိုက်ပါ။',
      'ဘယ် combo ကိုရွေးမလဲ?','ဒီဟာရွေးမယ်','စားစရာ','သောက်စရာ','ထပ်ထည့်မယ်','ရွေးထားတာကြည့်မယ်',
      'စားစရာ ၁ မျိုးရွေးပါ','သောက်စရာ ၁ မျိုးရွေးပါ','Poster ထဲက တစ်မျိုးရွေးလိုက်ပါ။','ပြီးရင် combo အတွက် သောက်စရာတစ်မျိုးရွေးပါ။',
      'ထပ်ယူချင်သေးလား?','လိုချင်ရင် snack တစ်မျိုး ထပ်ထည့်လို့ရတယ်။','Combo ထဲပါပြီးသား','Premium drink ပြောင်းမယ်',
      'ပုံမှန် drink အစား premium ယူရင် RM1 ထပ်ပေးရမယ်။','Side snack ၁ ခုထည့်မယ်','Snack လေးပါယူမလား? RM2 ထပ်ပေါင်းမယ်။',
      'မလိုပါဘူး၊ ကျေးဇူးပါ','Combo ဈေး','အပိုကြေး','စုစုပေါင်း','ရှေ့ဆက်မယ်','နောက်ပြန်','Cashier ကိုပြပါ',
      'အဆင်ပြေပြီ! Combo ရပါပြီ။','ဒီ screen ကို cashier ကိုပြပါ။ သူတို့က သတ်မှတ်ထားတဲ့ item နဲ့ stock ကိုစစ်ပေးမယ်။',
      'ရွေးထားတဲ့စားစရာ','ရွေးထားတဲ့သောက်စရာ','Side snack','Snack မယူပါ','ပြန်စမယ်','ရွေးတာပြင်မယ်',
      'မူရင်း poster ကြည့်မယ်','ဘာသာစကား','စားစရာရွေးပါ','သောက်စရာရွေးပါ','ထပ်ထည့်မလား?',
      'ဆက်မသွားခင် item တစ်ခုအရင်ရွေးပါ။','RM ဈေးက poster အတိုင်းပါ။ နောက်ဆုံးဈေးနဲ့ stock ကို cashier ကအတည်ပြုပေးမယ်။',
      'တစ်ခုရွေးပါ','ရွေးချယ်စရာ','ပါပြီးသား','ထည့်မယ်','RM1 upgrade','RM2 snack','30% အထိလျှော့ဈေး',
      'ဘယ်လိုရွေးမလဲ','လွယ်လွယ် ၃ ဆင့်','Poster ထဲက စားစရာတစ်ခုရွေးပါ။','သောက်စရာတစ်ခုရွေးပါ။ Upgrade လိုချင်ရင် premium ကိုကြည့်ပါ။',
      'ပြီးရင် ဒီ screen ကို cashier ကိုပြပါ။ Stock နဲ့ နောက်ဆုံးဈေးကို သူတို့စစ်ပေးမယ်။','သိပါပြီ',
      'Card ကိုနှိပ်ပြီးရွေးပါ။ ရွေးထားတာနဲ့ စုစုပေါင်းဈေးကို အောက်မှာပြမယ်။'
    ]),
    home: { eyebrow: 'နိုင်ငံတကာ Customer Guide', originalNote: '5.0 · မူရင်း A4 poster မပြောင်းထားပါ', noApp: 'App install လုပ်စရာမလို', noteTitle: 'သိထားဖို့:', noteText: 'ဒီစာမျက်နှာက ရွေးချယ်ဖို့ guide ပဲဖြစ်ပါတယ်။ Order တင်တာ၊ ငွေပေးတာ မလုပ်ပါဘူး။ Cashier က item, stock နဲ့ နောက်ဆုံးဈေးကို အတည်ပြုပေးမယ်။', posterAlt: '{name} 5.0 မူရင်း poster preview', brandTagline: 'ကိုယ့် Combo ကို လွယ်လွယ်ရွေးမယ်',},
    experience: { categoryImage: 'အမျိုးအစားပုံ', illustrationImage: 'AI ပုံ · တကယ့်ပစ္စည်းမဟုတ်ပါ', commerceCue: 'ကြိုက်တဲ့ combo ကိုရွေးပြီး စားစရာနဲ့ သောက်စရာကို တွဲလိုက်ပါ။', closeHelp: 'Guide ပိတ်မယ်', demoPrice: 'ဈေး', comboDrinks: 'Combo drink ရွေးပါ', heroAction: 'Combo ရွေးမယ်', trustLabel: 'Preview ဈေး · Staff နဲ့ အတည်ပြုပါ', currencyUtility: 'ငွေကြေး', compactIllustration: 'AI preview', includedCombo: 'Combo ထဲပါပြီးသား', premiumCharge: 'Upgrade', draftPreview: 'Local draft preview · မထုတ်ပြန်ရသေးပါ', baselinePreview: 'Draft မရနိုင်ပါ · မူလ setting ကို ပြထားပါတယ်', demoPricing: 'ဒီဈေးတွေက ဥပမာသာဖြစ်ပြီး မအတည်ပြုရသေးပါ။ ငွေမချေခင် ဝန်ထမ်းကို ဈေးနဲ့ stock မေးပါ။', replaceDrink: 'Combo ထဲက drink အစား ဒီထဲက တစ်ခုရွေးလို့ရပါတယ်။', premiumUpgrade: 'Premium drink ပြောင်းရင် upgrade charge ထပ်ပေါင်းပါမယ်။', trustDetails: 'ဝန်ထမ်းမစစ်ဆေးမချင်း ဈေးနဲ့ stock ကို အတည်မပြုနိုင်သေးပါ။ Product photo လို့ သတ်မှတ်မထားရင် ပုံတွေက နမူနာပါ။', choicesReady: 'ရွေးထားတာတွေ', priceDetails: 'ဈေးနှုန်းအသေးစိတ်', itemPriceTerms: 'ဒီဈေးက သတ်မှတ်ထားတဲ့ combo တွေအတွက်ပဲ ဖြစ်ပါတယ်။ Stock နဲ့ နောက်ဆုံးဈေးကို ဝန်ထမ်းက အတည်ပြုပါမယ်။', switchPromo: '{name} ကို ပြောင်းမယ်', switchPrompt: '{name} ကို ပြောင်းမလား? လက်ရှိရွေးထားတာတွေ ပျက်သွားပါမယ်။', chooseVariant: 'အရသာရွေးပါ', closeVariant: 'အရသာရွေးချယ်မှု ပိတ်ပါ',},
    currencyCopy: { label: 'သင့်ငွေကြေး', online: 'Online rate', offline: 'Offline rate', loading: 'ငွေလဲနှုန်း ရယူနေသည်', unavailable: 'ငွေလဲနှုန်း မရနိုင်ပါ', note: 'ခန့်မှန်းသာ · MYR ဖြင့်ပေးချေပါ' },
    a11y: { selected: 'ရွေးထားသည်', notSelected: 'မရွေးရသေးပါ', stepper: 'Combo ရွေးချယ်မှုအဆင့်', announce: '{name} ကိုရွေးထားသည်', selectionNone: 'ပစ္စည်းမရွေးရသေးပါ' },
    price: { included: 'ပါပြီးသား', adds: 'ထပ်ပေါင်းမယ်', combo: 'သတ်မှတ် Combo ဈေး', pending: 'စားစရာ + သောက်စရာရွေးပါ', comboOnly: 'ဒီဈေးက သတ်မှတ်ထားတဲ့ combo နဲ့သာ သက်ဆိုင်ပါတယ်။', reducedFrom: 'မူရင်းဈေး', comboIncluded: 'သတ်မှတ် combo ဈေးထဲ ပါပြီးသား။', comboFixed: 'သတ်မှတ်ဈေးတစ်ခုထဲမှာ စားစရာနဲ့ သောက်စရာ ပါဝင်ပါတယ်။', premiumReplacementNote: 'ပါဝင်တဲ့ drink အစား ဒီဟာကိုရွေးတာဖြစ်ပြီး အပိုကြေးရှိပါတယ်။', sideChargeNote: 'ထပ်ထည့်နိုင်တဲ့ snack ဖြစ်ပါတယ်။', unavailable: 'ဈေးကို ဆိုင်မှာအတည်ပြုပါ။', savings: 'ခန့်မှန်းချွေတာငွေ', regular: 'ပုံမှန်ဈေး', estimated: 'ခန့်မှန်းစုစုပေါင်း', unapproved: 'ဒီဈေးက preview ပါ — ဒီနေ့ဈေးကို staff နဲ့အတည်ပြုပါ။' }
  }),

  'ta-IN': profile({
    label: 'தமிழ் · Tamil', nativeLabel: 'தமிழ்', currency: 'INR', theme: 'tamil-kolam-modern', voice: 'Conversational Tamil with familiar English retail words; friendly, natural and easy to read', fontStack: '"Noto Sans Tamil UI", Inter, sans-serif',
    ui: ui([
      'Combo வேணுமா? வாங்க, pick பண்ணலாம்!','ஒரு சாப்பாடு, ஒரு drink pick பண்ணுங்க. அப்புறம் இந்த screen-ஐ cashier-கிட்ட காட்டுங்க.',
      'எந்த combo பிடிச்சிருக்கு?','இதையே pick பண்ணுங்க','சாப்பாடு','Drink','Extra','Check பண்ணலாம்',
      'ஒரு சாப்பாடு தேர்வு பண்ணுங்க','ஒரு drink தேர்வு பண்ணுங்க','Poster-ல இருக்கிறதுல ஒண்ணு pick பண்ணுங்க.','அடுத்து combo-க்கு ஒரு drink pick பண்ணுங்க.',
      'Extra வேணுமா?','வேணும்னா ஒரு side snack add பண்ணலாம்.','Combo-லேயே இருக்கு','Premium drink upgrade',
      'சாதாரண drink-க்கு பதிலா premium எடுத்தா RM1 extra.','ஒரு side snack add பண்ணுங்க','Snack கூட வேணுமா? RM2 extra.',
      'வேண்டாம், thanks','Combo விலை','Extra charge','மொத்தம்','அடுத்து','பின்னால்','Cashier-கிட்ட காட்டுங்க',
      'சூப்பர்! உங்க combo ready.','இந்த screen-ஐ cashier-கிட்ட காட்டுங்க. Item-மும் stock-மும் அவங்க check பண்ணுவாங்க.',
      'நீங்க தேர்வு செய்த சாப்பாடு','நீங்க தேர்வு செய்த drink','Side snack','Snack வேண்டாம்','மீண்டும் தொடங்கு','தேர்வை மாற்று',
      'Original poster பாருங்க','மொழி','சாப்பாடு தேர்வு','Drink தேர்வு','Extra ஏதாவது?',
      'முதலில் ஒரு item தேர்வு பண்ணிட்டு அடுத்து போங்க.','RM விலை poster-ல இருக்கிறதுதான். Final price, stock-ஐ cashier confirm பண்ணுவாங்க.',
      'ஒண்ணு தேர்வு பண்ணுங்க','options','உள்ளடக்கம்','Add பண்ணு','RM1 upgrade','RM2 snack','30% வரை discount',
      'எப்படி தேர்வு செய்வது?','Easy-ஆ 3 steps','Poster-ல இருந்து ஒரு சாப்பாடு தேர்வு பண்ணுங்க.','ஒரு drink தேர்வு பண்ணுங்க. Upgrade வேண்டும்னா premium option பாருங்க.',
      'தேர்வு முடிந்ததும் இந்த screen-ஐ cashier-கிட்ட காட்டுங்க. Stock, final price-ஐ அவங்க confirm பண்ணுவாங்க.','சரி, புரிஞ்சுது',
      'Card-ஐ tap பண்ணி தேர்வு செய்யுங்க. உங்க choice-உம் total-உம் கீழே வரும்.'
    ]),
    home: { eyebrow: 'வெளிநாட்டு வாடிக்கையாளர் வழிகாட்டி', originalNote: '5.0 · Original A4 poster மாற்றமில்லை', noApp: 'App install பண்ண வேண்டாம்', noteTitle: 'தெரிஞ்சுக்கோங்க:', noteText: 'இது combo தேர்வு செய்ய உதவும் guide மட்டும். Order அல்லது payment இங்கே நடக்காது. Item, stock, final price-ஐ cashier உறுதி செய்வாங்க.', posterAlt: '{name} 5.0 original poster preview', brandTagline: 'உங்க combo-வை சுலபமா தேர்வு பண்ணுங்க',},
    experience: { categoryImage: 'வகை படம்', illustrationImage: 'AI illustration · உண்மையான product இல்லை', commerceCue: 'பிடிச்ச combo-வை தேர்வு பண்ணி, சாப்பாடும் drink-உம் match பண்ணுங்க.', closeHelp: 'Guide close', demoPrice: 'விலை', comboDrinks: 'Combo drink தேர்வு', heroAction: 'Combo தேர்வு', trustLabel: 'Preview price · Staff-கிட்ட confirm பண்ணுங்க', currencyUtility: 'Currency', compactIllustration: 'AI preview', includedCombo: 'Combo-ல இருக்கு', premiumCharge: 'Upgrade', draftPreview: 'Local draft preview · இன்னும் வெளியிடவில்லை', baselinePreview: 'Draft கிடைக்கவில்லை · பழைய அமைப்பு காட்டப்படுகிறது', demoPricing: 'இந்த விலைகள் உதாரணம் மட்டுமே; இன்னும் உறுதி செய்யவில்லை. பணம் செலுத்தும் முன் staff-கிட்ட விலையும் stock-உம் கேளுங்கள்.', replaceDrink: 'Combo drink-க்கு பதிலா இதுல ஒண்ணைத் தேர்வு செய்யலாம்.', premiumUpgrade: 'Premium drink எடுத்தா upgrade charge கூடுதலா வரும்.', trustDetails: 'Staff confirm பண்ணும் வரை விலையும் stock-உம் final இல்லை. உண்மையான product photo என்று குறிக்கப்படாத படங்கள் illustration மட்டுமே.', choicesReady: 'நீங்கள் தேர்வு செய்தவை', priceDetails: 'விலை விவரங்கள்', itemPriceTerms: 'இந்த விலை தகுதியான combo-க்கு மட்டுமே. Stock-உம் final price-உம் staff confirm செய்வாங்க.', switchPromo: '{name}-க்கு மாறுங்க', switchPrompt: '{name}-க்கு மாறலாமா? இப்போ தேர்வு செய்தவை clear ஆகிடும்.', chooseVariant: 'Flavour தேர்வு செய்யுங்க', closeVariant: 'Flavour தேர்வை மூடுங்க',},
    currencyCopy: { label: 'உங்கள் currency', online: 'Online rate', offline: 'Offline rate', loading: 'Exchange rate load ஆகுது', unavailable: 'Exchange rate கிடைக்கவில்லை', note: 'Estimate மட்டும் · Payment MYR-ல்' },
    a11y: { selected: 'தேர்வு செய்தது', notSelected: 'தேர்வு செய்யவில்லை', stepper: 'Combo தேர்வு முன்னேற்றம்', announce: '{name} தேர்வு செய்தது', selectionNone: 'இன்னும் item தேர்வு செய்யவில்லை' },
    price: { included: 'உள்ளடக்கம்', adds: 'கூடும்', combo: 'Fixed combo price', pending: 'சாப்பாடு + drink தேர்வு', comboOnly: 'இந்த விலை eligible combo-வுடன் மட்டும் பொருந்தும்.', reducedFrom: 'முந்தைய விலை', comboIncluded: 'Fixed combo price-ல் ஏற்கனவே இருக்கு.', comboFixed: 'ஒரே fixed price-ல் சாப்பாடும் included drink-உம் வரும்.', premiumReplacementNote: 'Included drink-க்கு பதிலாக இதை எடுக்கிறீர்கள்; extra charge உண்டு.', sideChargeNote: 'Optional side snack.', unavailable: 'விலையை store-ல் confirm பண்ணுங்க.', savings: 'Estimate saving', regular: 'Regular price', estimated: 'Estimated total', unapproved: 'இது preview price — இன்றைய விலையை staff-கிட்ட confirm பண்ணுங்க.' }
  }),

  'hi-IN': profile({
    label: 'हिन्दी · Hindi', nativeLabel: 'हिन्दी', currency: 'INR', theme: 'indian-urban-bazaar', voice: 'Everyday Hinglish; short, friendly and familiar to urban customers', fontStack: '"Noto Sans Devanagari UI", Inter, sans-serif',
    ui: ui([
      'Combo लेना है? चलो, चुनते हैं!','एक food और एक drink चुनो, फिर ये screen cashier को दिखा दो।',
      'कौन-सा combo लेना है?','ये वाला चुनो','खाना','Drink','Extra','चेक करो',
      'एक food चुनो','एक drink चुनो','Poster में जो है, उसमें से एक चुन लो।','अब combo के लिए एक drink चुनो।',
      'कुछ extra चाहिए?','मन हो तो एक side snack add कर लो।','Combo में शामिल','Premium drink upgrade',
      'Regular drink की जगह premium लोगे तो RM1 extra लगेगा।','एक side snack add करो','साथ में snack चाहिए? RM2 extra.',
      'नहीं चाहिए, thanks','Combo की कीमत','Extra','Total','आगे','वापस','Cashier को दिखाओ',
      'हो गया! आपका combo ready है।','ये screen cashier को दिखा दो। वो eligible items और stock check कर लेंगे।',
      'आपका food','आपका drink','Side snack','कोई snack नहीं','फिर से शुरू करो','Choice बदलो',
      'Original poster देखो','भाषा','Food चुनो','Drink चुनो','कुछ extra लेना है?',
      'आगे बढ़ने से पहले एक item चुन लो।','RM की कीमत poster के हिसाब से है। Final price और stock cashier confirm करेंगे।',
      'एक चुनो','options','शामिल','Add करो','RM1 upgrade','RM2 snack','30% तक छूट',
      'कैसे चुनें?','बस 3 आसान steps','Poster से एक food चुनो।','एक drink चुनो। Upgrade चाहिए तो premium options देखो।',
      'Choice हो जाए तो ये screen cashier को दिखा दो। वो stock और final price confirm करेंगे।','समझ गया',
      'Card पर tap करके चुनो। तुम्हारी choice और total नीचे दिखेगा।'
    ]),
    home: { eyebrow: 'International customer guide', originalNote: '5.0 · Original A4 poster unchanged', noApp: 'App install करने की जरूरत नहीं', noteTitle: 'ध्यान दें:', noteText: 'यह सिर्फ combo चुनने की guide है। यहाँ order या payment नहीं होता। Cashier item, stock और final price confirm करेंगे।', posterAlt: '{name} 5.0 original poster preview', brandTagline: 'Apna combo aasani se chuno',},
    experience: { categoryImage: 'श्रेणी की तस्वीर', illustrationImage: 'AI illustration · असली product नहीं', commerceCue: 'अपना पसंदीदा combo चुनो, फिर food और drink भी चुन लो।', closeHelp: 'गाइड बंद करो', demoPrice: 'कीमत', comboDrinks: 'Combo drink चुनो', heroAction: 'अपना combo चुनो', trustLabel: 'Preview price · Staff से confirm करो', currencyUtility: 'Currency', compactIllustration: 'AI preview', includedCombo: 'Combo में शामिल', premiumCharge: 'Upgrade', draftPreview: 'लोकल ड्राफ्ट प्रीव्यू · अभी publish नहीं हुआ', baselinePreview: 'Draft नहीं मिला · बेसिक setup दिखा रहे हैं', demoPricing: 'ये sample prices अभी verify नहीं हुए हैं। Payment से पहले staff से price और stock confirm कर लेना।', replaceDrink: 'Combo में मिलने वाले drink की जगह इनमें से एक चुन सकते हो।', premiumUpgrade: 'Premium drink चुनोगे तो extra upgrade charge लगेगा।', trustDetails: 'Staff confirm करेगा तभी price और stock final होंगे। असली product photo के तौर पर mark न हो तो image सिर्फ illustration है।', choicesReady: 'तुम्हारी पसंद', priceDetails: 'Price details', itemPriceTerms: 'ये price सिर्फ eligible combo के लिए है। Staff stock और final price confirm करेगा।', switchPromo: '{name} पर चलो', switchPrompt: '{name} पर जाना है? अभी चुने हुए items हट जाएंगे।', chooseVariant: 'Flavour चुनो', closeVariant: 'Flavour options बंद करो',},
    currencyCopy: { label: 'आपकी currency', online: 'Online rate', offline: 'Offline rate', loading: 'Exchange rate आ रहा है', unavailable: 'Exchange rate उपलब्ध नहीं', note: 'सिर्फ अनुमान · Payment MYR में' },
    a11y: { selected: 'चुना गया', notSelected: 'नहीं चुना', stepper: 'Combo चुनने की progress', announce: '{name} चुना गया', selectionNone: 'अभी कोई item नहीं चुना' },
    price: { included: 'शामिल', adds: 'जुड़ेगा', combo: 'Fixed combo price', pending: 'Food + drink चुनो', comboOnly: 'यह price सिर्फ eligible combo के साथ लागू है।', reducedFrom: 'पहले की कीमत', comboIncluded: 'Fixed combo price में शामिल है।', comboFixed: 'एक fixed price में चुना हुआ food और included drink मिलता है।', premiumReplacementNote: 'यह included drink की जगह है; extra charge लगेगा।', sideChargeNote: 'Optional side snack.', unavailable: 'Price store staff से confirm करो।', savings: 'अंदाज़ित बचत', regular: 'Regular price', estimated: 'Estimated total', unapproved: 'यह preview price है — आज का price staff से confirm करो।' }
  }),

  'ur-PK': profile({
    label: 'اردو · Urdu', nativeLabel: 'اردو', currency: 'PKR', theme: 'lahore-literary-modern', direction: 'rtl',
    voice: 'Everyday Pakistani Urdu with familiar retail English words; warm and direct', fontStack: '"Noto Nastaliq Urdu", "Noto Naskh Arabic", Inter, sans-serif',
    ui: ui([
      'کومبو لینا ہے؟ چلیں، چنتے ہیں!','ایک کھانا اور ایک ڈرنک چنیں، پھر یہ اسکرین کیشیئر کو دکھا دیں۔',
      'کون سا کومبو لینا ہے؟','یہ والا چنیں','کھانا','ڈرنک','اضافی چیزیں','چیک کریں',
      'ایک کھانا چنیں','ایک ڈرنک چنیں','پوسٹر میں سے کوئی ایک چیز چن لیں۔','اب کومبو کے لیے ایک ڈرنک چنیں۔',
      'کچھ اور بھی چاہیے؟','دل ہو تو ایک سائیڈ اسنیک بھی شامل کر لیں۔','کومبو میں شامل ہے','پریمیم ڈرنک اپ گریڈ',
      'عام ڈرنک کی جگہ پریمیم لیں، صرف RM1 اضافی۔','ایک سائیڈ اسنیک شامل کریں','ساتھ اسنیک بھی چاہیے؟ RM2 اضافی۔',
      'نہیں، شکریہ','کومبو کی قیمت','اضافی رقم','کل','آگے','واپس','کیشیئر کو دکھائیں',
      'ہو گیا! آپ کا کومبو تیار ہے۔','یہ اسکرین کیشیئر کو دکھا دیں۔ وہ اہل آئٹمز اور اسٹاک چیک کر لیں گے۔',
      'آپ کا کھانا','آپ کا ڈرنک','سائیڈ اسنیک','اسنیک نہیں لیا','دوبارہ شروع کریں','انتخاب بدلیں',
      'اصل پوسٹر دیکھیں','زبان','کھانا چنیں','ڈرنک چنیں','کچھ اضافی چاہیے؟',
      'آگے جانے سے پہلے ایک آئٹم چن لیں۔','RM کی قیمت پوسٹر کے مطابق ہے۔ آخری قیمت اور اسٹاک کیشیئر سے کنفرم کریں۔',
      'ایک چنیں','اختیارات','شامل','شامل کریں','RM1 اپ گریڈ','RM2 اسنیک','30% تک رعایت',
      'کیسے چنیں؟','صرف 3 آسان مرحلے','پوسٹر سے ایک کھانا چنیں۔','ایک ڈرنک چنیں۔ اپ گریڈ چاہیے تو پریمیم آپشن دیکھیں۔',
      'چننے کے بعد یہ اسکرین کیشیئر کو دکھائیں۔ وہ اسٹاک اور آخری قیمت کنفرم کریں گے۔','ٹھیک ہے',
      'کارڈ پر ٹیپ کر کے چنیں۔ آپ کا انتخاب اور کل رقم نیچے نظر آئے گی۔'
    ]),
    home: { eyebrow: 'بین الاقوامی صارفین کے لیے گائیڈ', originalNote: '5.0 · اصل A4 پوسٹر تبدیل نہیں کیا گیا', noApp: 'ایپ انسٹال کرنے کی ضرورت نہیں', noteTitle: 'یاد رہے:', noteText: 'یہ صرف کومبو منتخب کرنے کی گائیڈ ہے۔ یہاں آرڈر یا ادائیگی نہیں ہوتی۔ کیشیئر آئٹمز، اسٹاک اور آخری قیمت کنفرم کریں گے۔', posterAlt: '{name} 5.0 اصل پوسٹر کا پری ویو', brandTagline: 'Apna combo asaani se chunein',},
    experience: { categoryImage: 'زمرے کی تصویر', illustrationImage: 'AI تصویر · اصل پروڈکٹ نہیں', commerceCue: 'اپنا پسندیدہ کومبو چنیں، پھر کھانے کے ساتھ ایک ڈرنک بھی چن لیں۔', closeHelp: 'گائیڈ بند کریں', demoPrice: 'قیمت', comboDrinks: 'کومبو ڈرنک چنیں', heroAction: 'اپنا کومبو چنیں', trustLabel: 'نمائشی قیمت · اسٹاف سے تصدیق کریں', currencyUtility: 'کرنسی', compactIllustration: 'AI پیش منظر', includedCombo: 'کومبو میں شامل', premiumCharge: 'اپ گریڈ', draftPreview: 'مقامی ڈرافٹ کا پیش منظر · ابھی شائع نہیں ہوا', baselinePreview: 'ڈرافٹ دستیاب نہیں · بنیادی سیٹنگ دکھائی جا رہی ہے', demoPricing: 'یہ صرف نمونے کی قیمتیں ہیں، ابھی تصدیق نہیں ہوئیں۔ ادائیگی سے پہلے اسٹاف سے قیمت اور اسٹاک پوچھ لیں۔', replaceDrink: 'کومبو میں شامل ڈرنک کی جگہ یہاں سے ایک منتخب کر سکتے ہیں۔', premiumUpgrade: 'پریمیم ڈرنک لینے پر اضافی اپ گریڈ چارج ہوگا۔', trustDetails: 'اسٹاف کی تصدیق کے بعد ہی قیمت اور اسٹاک حتمی ہوں گے۔ منظور شدہ پروڈکٹ فوٹو نہ لکھی ہو تو تصویر صرف مثال ہے۔', choicesReady: 'آپ کی پسند', priceDetails: 'قیمت کی تفصیل', itemPriceTerms: 'یہ قیمت صرف اہل کومبو پر لاگو ہے۔ اسٹاف اسٹاک اور آخری قیمت کی تصدیق کرے گا۔', switchPromo: '{name} پر جائیں', switchPrompt: 'کیا {name} پر جانا ہے؟ آپ کی موجودہ پسند ختم ہو جائے گی۔', chooseVariant: 'فلیور منتخب کریں', closeVariant: 'فلیور کے آپشن بند کریں',},
    currencyCopy: { label: 'آپ کی کرنسی', online: 'آن لائن ریٹ', offline: 'آف لائن ریٹ', loading: 'ایکسچینج ریٹ لوڈ ہو رہا ہے', unavailable: 'ایکسچینج ریٹ دستیاب نہیں', note: 'صرف اندازہ · ادائیگی MYR میں' },
    a11y: { selected: 'منتخب', notSelected: 'منتخب نہیں', stepper: 'کومبو انتخاب کی پیش رفت', announce: '{name} منتخب کیا گیا', selectionNone: 'ابھی کوئی آئٹم منتخب نہیں' },
    price: { included: 'شامل', adds: 'اضافہ', combo: 'مقررہ کومبو قیمت', pending: 'کھانا + ڈرنک چنیں', comboOnly: 'یہ قیمت صرف اہل کومبو کے ساتھ لاگو ہوتی ہے۔', reducedFrom: 'پہلے قیمت', comboIncluded: 'مقررہ کومبو قیمت میں شامل ہے۔', comboFixed: 'ایک مقررہ قیمت میں منتخب کھانا اور شامل ڈرنک آتا ہے۔', premiumReplacementNote: 'یہ شامل ڈرنک کی جگہ ہے؛ اضافی چارج ہوگا۔', sideChargeNote: 'اختیاری سائیڈ اسنیک۔', unavailable: 'قیمت اسٹور سے کنفرم کریں۔', savings: 'اندازاً بچت', regular: 'عام قیمت', estimated: 'اندازاً کل', unapproved: 'یہ پری ویو قیمت ہے — آج کی قیمت اسٹاف سے کنفرم کریں۔' }
  }),

  'fil-PH': profile({
    label: 'Filipino · Taglish', nativeLabel: 'Filipino', currency: 'PHP', theme: 'manila-street-everyday', voice: 'Natural Filipino Taglish; upbeat, friendly, everyday phrasing', fontStack: 'Lato, Inter, sans-serif',
    ui: ui([
      'G na sa combo? Tara, pili na!','Pili ka ng isang food at isang drink, tapos pakita mo itong screen sa cashier.',
      'Anong combo trip mo?','Ito na, piliin mo','Food','Drink','Extras','Check choices',
      'Pili ng 1 food','Pili ng 1 drink','Pumili lang ng isa sa nasa poster.','Next, pili ka ng isang drink para sa combo.',
      'Gusto mo pa ng extra?','Optional lang. Puwede kang magdagdag ng isang side snack.','Kasama na sa combo','Upgrade to premium drink',
      'Palit sa premium drink? Add RM1 lang.','Add 1 side snack','Gusto mo ng snack on the side? Add RM2.',
      'No thanks, okay na','Combo price','Extras','Total','Next','Back','Pakita sa cashier',
      'All set! Ready na ang combo mo.','Pakita lang itong screen sa cashier. Iche-check nila ang eligible items at stock.',
      'Food na pinili mo','Drink na pinili mo','Side snack','Walang side snack','Start ulit','Palitan ang choices',
      'Tingnan ang original poster','Wika','Pili ng food','Pili ng drink','May idadagdag pa?',
      'Pumili muna ng isang item bago mag-next.','Ang RM price ay base sa poster. Cashier ang magko-confirm ng items, stock at final price.',
      'Pumili ng isa','options','Kasama na','Add','RM1 upgrade','RM2 snack','Hanggang 30% off',
      'Paano pumili','Easy lang — 3 steps','Pumili ng isang food mula sa poster.','Pumili ng isang drink. Gusto ng upgrade? Check ang premium picks.',
      'Pag okay na, pakita itong screen sa cashier. Sila ang magko-confirm ng stock at final price.','Got it',
      'Tap ang card para pumili. Lalabas sa baba ang choices mo at total.'
    ]),
    home: { eyebrow: 'Guide para sa international customers', originalNote: '5.0 · Hindi binago ang original A4 posters', noApp: 'No app install needed', noteTitle: 'Quick note:', noteText: 'Selection guide lang ito. Hindi ito naglalagay o nagbabayad ng order. Cashier ang magko-confirm ng eligible items, stock at final price.', posterAlt: 'Preview ng original {name} 5.0 poster', brandTagline: 'Easy lang pumili ng combo',},
    experience: { categoryImage: 'Category image', illustrationImage: 'AI illustration · Hindi actual product', commerceCue: 'Pili ka ng combo mo, then match it with food and a drink.', closeHelp: 'Close guide', demoPrice: 'Price', comboDrinks: 'Pili ng combo drink', heroAction: 'Pili ng combo', trustLabel: 'Preview price · Confirm with staff', currencyUtility: 'Currency', compactIllustration: 'AI preview', includedCombo: 'Kasama sa combo', premiumCharge: 'Upgrade', draftPreview: 'Local draft preview · Hindi pa published', baselinePreview: 'Walang available na draft · Original setup muna', demoPricing: 'Sample prices lang ito at hindi pa verified. Ask the staff muna sa price at stock bago magbayad.', replaceDrink: 'Puwede mong palitan yung included drink gamit ang isa dito.', premiumUpgrade: 'May dagdag na upgrade charge kapag premium drink ang pinili.', trustDetails: 'Hindi final ang price at availability hangga’t hindi kinukumpirma ng staff. Illustration lang ang images maliban kung approved product photo ang label.', choicesReady: 'Mga pinili mo', priceDetails: 'Price breakdown', itemPriceTerms: 'Para lang ito sa eligible combos. Iko-confirm ng staff ang stock at final price.', switchPromo: 'Lipat sa {name}', switchPrompt: 'Lil lipat sa {name}? Mawawala ang current choices mo.', chooseVariant: 'Pumili ng flavour', closeVariant: 'Isara ang flavour options',},
    currencyCopy: { label: 'Your currency', online: 'Online rate', offline: 'Offline rate', loading: 'Loading exchange rate', unavailable: 'Exchange rate unavailable', note: 'Estimate lang · Pay in MYR' },
    a11y: { selected: 'Napili', notSelected: 'Hindi napili', stepper: 'Combo selection progress', announce: 'Napili ang {name}', selectionNone: 'Wala pang napipiling item' },
    price: { included: 'Kasama', adds: 'Dagdag', combo: 'Fixed combo price', pending: 'Pili ng food + drink', comboOnly: 'Applicable lang ang price na ito sa eligible combo.', reducedFrom: 'From regular price', comboIncluded: 'Kasama na sa fixed combo price.', comboFixed: 'Isang fixed price para sa napiling food at included drink.', premiumReplacementNote: 'Pamalit ito sa included drink; may extra charge.', sideChargeNote: 'Optional side snack.', unavailable: 'I-confirm ang price sa store.', savings: 'Estimated savings', regular: 'Regular price', estimated: 'Estimated total', unapproved: 'Preview estimate ito — confirm muna ang current price sa staff.' }
  }),

  'th-TH': profile({
    label: 'ไทย · Thai', nativeLabel: 'ไทย', currency: 'THB', theme: 'bangkok-modern-market', voice: 'Friendly everyday Thai; natural polite particles, no stiff textbook tone', fontStack: '"Noto Sans Thai UI", Inter, sans-serif',
    ui: ui([
      'อยากได้คอมโบไหม? มาเลือกกัน!','เลือกอาหาร 1 อย่างกับเครื่องดื่ม 1 แก้ว แล้วเอาหน้าจอนี้ให้แคชเชียร์ดูได้เลย',
      'วันนี้อยากได้คอมโบไหน?','เลือกอันนี้เลย','อาหาร','เครื่องดื่ม','เพิ่มอีกนิด','เช็กตัวเลือก',
      'เลือกอาหาร 1 อย่าง','เลือกเครื่องดื่ม 1 อย่าง','เลือกอย่างใดอย่างหนึ่งจากโปสเตอร์ได้เลย','ต่อไปเลือกเครื่องดื่มสำหรับคอมโบนะ',
      'อยากเพิ่มอะไรอีกไหม?','เพิ่มของกินเล่นได้ 1 อย่างนะ ไม่เพิ่มก็ได้','รวมอยู่ในคอมโบแล้ว','อัปเกรดเครื่องดื่มพรีเมียม',
      'เปลี่ยนเป็นเครื่องดื่มพรีเมียม เพิ่มแค่ RM1','เพิ่มของกินเล่น 1 อย่าง','อยากได้ขนมเพิ่มไหม? เพิ่ม RM2 นะ',
      'ไม่เอา ขอบคุณ','ราคาคอมโบ','รายการเพิ่ม','ทั้งหมด','ต่อไป','ย้อนกลับ','แสดงให้แคชเชียร์ดู',
      'เรียบร้อย! คอมโบพร้อมแล้ว','เอาหน้าจอนี้ให้แคชเชียร์ดูนะ พนักงานจะเช็กสินค้าและสต็อกให้',
      'อาหารที่เลือก','เครื่องดื่มที่เลือก','ของกินเล่น','ไม่เพิ่มของกินเล่น','เริ่มใหม่','เปลี่ยนตัวเลือก',
      'ดูโปสเตอร์ต้นฉบับ','ภาษา','เลือกอาหาร','เลือกเครื่องดื่ม','เพิ่มอะไรอีกไหม?',
      'เลือกสินค้า 1 อย่างก่อน แล้วค่อยไปต่อ','ราคา RM อ้างอิงจากโปสเตอร์ แคชเชียร์จะยืนยันสินค้า สต็อก และราคาสุดท้าย',
      'เลือก 1 อย่าง','ตัวเลือก','รวมแล้ว','เพิ่ม','อัปเกรด RM1','ขนม RM2','ลดสูงสุด 30%',
      'วิธีเลือก','ง่าย ๆ แค่ 3 ขั้นตอน','เลือกอาหาร 1 อย่างจากโปสเตอร์','เลือกเครื่องดื่ม 1 อย่าง ถ้าอยากอัปเกรดก็ดูตัวเลือกพรีเมียมได้เลย',
      'เลือกเสร็จแล้วเอาหน้าจอนี้ให้แคชเชียร์ดู พนักงานจะยืนยันสต็อกและราคาสุดท้าย','เข้าใจแล้ว',
      'แตะการ์ดเพื่อเลือก ตัวเลือกกับยอดรวมจะแสดงด้านล่าง'
    ]),
    home: { eyebrow: 'คู่มือสำหรับลูกค้าต่างชาติ', originalNote: '5.0 · โปสเตอร์ A4 ต้นฉบับยังเหมือนเดิม', noApp: 'ไม่ต้องติดตั้งแอป', noteTitle: 'แจ้งให้ทราบ:', noteText: 'หน้านี้เป็นคู่มือช่วยเลือกสินค้าเท่านั้น ไม่ได้ส่งคำสั่งซื้อหรือชำระเงิน แคชเชียร์จะยืนยันสินค้า สต็อก และราคาสุดท้าย', posterAlt: 'ตัวอย่างโปสเตอร์ต้นฉบับ {name} 5.0', brandTagline: 'เลือกคอมโบได้ง่าย ๆ',},
    experience: { categoryImage: 'ภาพหมวดสินค้า', illustrationImage: 'ภาพประกอบ AI · ไม่ใช่สินค้าจริง', commerceCue: 'เลือกคอมโบที่ชอบ แล้วจับคู่กับอาหารและเครื่องดื่มได้เลย', closeHelp: 'ปิดคู่มือ', demoPrice: 'ราคา', comboDrinks: 'เลือกเครื่องดื่มในคอมโบ', heroAction: 'เลือกคอมโบ', trustLabel: 'ราคาแสดงตัวอย่าง · ยืนยันกับพนักงาน', currencyUtility: 'สกุลเงิน', compactIllustration: 'ภาพตัวอย่าง AI', includedCombo: 'รวมในคอมโบแล้ว', premiumCharge: 'อัปเกรด', draftPreview: 'ตัวอย่างฉบับร่างในเครื่อง · ยังไม่ได้เผยแพร่', baselinePreview: 'ไม่มีฉบับร่าง · แสดงค่าตั้งต้นแทน', demoPricing: 'ราคานี้เป็นเพียงตัวอย่างและยังไม่ยืนยันนะคะ/ครับ ก่อนจ่ายเงินเช็กราคาและสินค้ากับพนักงานก่อน', replaceDrink: 'เลือกเครื่องดื่มหนึ่งอย่างจากนี้แทนเครื่องดื่มในคอมโบได้', premiumUpgrade: 'เลือกเครื่องดื่มพรีเมียมจะมีค่าอัปเกรดเพิ่ม', trustDetails: 'ราคาและสินค้าจะยังไม่ยืนยันจนกว่าพนักงานจะตรวจสอบ รูปเป็นภาพประกอบเว้นแต่ระบุว่าเป็นภาพสินค้าจริงที่อนุมัติแล้ว', choicesReady: 'รายการที่คุณเลือก', priceDetails: 'รายละเอียดราคา', itemPriceTerms: 'ราคานี้ใช้กับคอมโบที่ร่วมรายการเท่านั้น พนักงานจะยืนยันสินค้าและราคาสุดท้าย', switchPromo: 'เปลี่ยนเป็น {name}', switchPrompt: 'เปลี่ยนเป็น {name} ไหม? รายการที่เลือกไว้จะถูกล้าง', chooseVariant: 'เลือกรสชาติ', closeVariant: 'ปิดตัวเลือกรสชาติ',},
    currencyCopy: { label: 'สกุลเงินของคุณ', online: 'อัตราออนไลน์', offline: 'อัตราออฟไลน์', loading: 'กำลังโหลดอัตราแลกเปลี่ยน', unavailable: 'ไม่มีอัตราแลกเปลี่ยน', note: 'เป็นราคาโดยประมาณ · ชำระเป็น MYR' },
    a11y: { selected: 'เลือกแล้ว', notSelected: 'ยังไม่เลือก', stepper: 'ความคืบหน้าการเลือกคอมโบ', announce: 'เลือก {name} แล้ว', selectionNone: 'ยังไม่ได้เลือกสินค้า' },
    price: { included: 'รวมแล้ว', adds: 'เพิ่ม', combo: 'ราคาคอมโบคงที่', pending: 'เลือกอาหาร + เครื่องดื่ม', comboOnly: 'ราคานี้ใช้ได้กับคอมโบที่ร่วมรายการเท่านั้น', reducedFrom: 'จากราคาเดิม', comboIncluded: 'รวมอยู่ในราคาคอมโบคงที่แล้ว', comboFixed: 'ราคาคงที่รวมอาหารที่เลือกและเครื่องดื่มที่ร่วมรายการ', premiumReplacementNote: 'ใช้แทนเครื่องดื่มที่รวมไว้และมีค่าใช้จ่ายเพิ่ม', sideChargeNote: 'ของกินเล่นเสริมตามต้องการ', unavailable: 'กรุณายืนยันราคาที่ร้าน', savings: 'ประหยัดโดยประมาณ', regular: 'ราคาปกติ', estimated: 'ยอดรวมโดยประมาณ', unapproved: 'ราคานี้เป็นตัวอย่าง กรุณายืนยันราคาวันนี้กับพนักงาน' }
  }),

  'vi-VN': profile({
    label: 'Tiếng Việt · Vietnamese', nativeLabel: 'Tiếng Việt', currency: 'VND', theme: 'saigon-urban-everyday', voice: 'Friendly everyday Vietnamese; clear neutral phrasing, warm and relaxed', fontStack: 'Roboto, Inter, sans-serif',
    ui: ui([
      'Muốn combo không? Chọn nha!','Chọn một món ăn, lấy thêm một món uống rồi đưa màn hình này cho thu ngân nhé.',
      'Bạn thích combo nào?','Chọn món này','Món ăn','Đồ uống','Thêm món','Xem lựa chọn',
      'Chọn 1 món ăn','Chọn 1 đồ uống','Chọn một món có trên poster nha.','Giờ chọn thêm một món uống trong combo nhé.',
      'Muốn thêm gì không?','Không bắt buộc đâu. Bạn có thể thêm một món ăn nhẹ.','Đã có trong combo','Nâng cấp đồ uống cao cấp',
      'Đổi sang đồ uống cao cấp, thêm RM1 thôi.','Thêm 1 món ăn nhẹ','Muốn ăn nhẹ thêm không? Cộng RM2 nhé.',
      'Không cần, cảm ơn','Giá combo','Phần thêm','Tổng cộng','Tiếp tục','Quay lại','Đưa cho thu ngân xem',
      'Xong rồi! Combo của bạn sẵn sàng.','Đưa màn hình này cho thu ngân nhé. Nhân viên sẽ kiểm tra món áp dụng và hàng còn không.',
      'Món ăn đã chọn','Đồ uống đã chọn','Món ăn nhẹ','Không thêm món ăn nhẹ','Chọn lại từ đầu','Đổi lựa chọn',
      'Xem poster gốc','Ngôn ngữ','Chọn món ăn','Chọn đồ uống','Muốn thêm gì nữa?',
      'Chọn một món trước rồi tiếp tục nhé.','Giá RM theo poster. Thu ngân sẽ xác nhận món áp dụng, hàng còn và giá cuối cùng.',
      'Chọn một','lựa chọn','Đã bao gồm','Thêm','Nâng cấp RM1','Món nhẹ RM2','Giảm đến 30%',
      'Cách chọn','Dễ thôi — 3 bước','Chọn một món ăn trên poster.','Chọn một đồ uống. Muốn nâng cấp thì xem các lựa chọn cao cấp nhé.',
      'Chọn xong thì đưa màn hình này cho thu ngân. Nhân viên sẽ xác nhận hàng còn và giá cuối cùng.','Đã hiểu',
      'Chạm vào thẻ để chọn. Lựa chọn và tổng tiền sẽ hiện bên dưới.'
    ]),
    home: { eyebrow: 'Hướng dẫn cho khách quốc tế', originalNote: '5.0 · Poster A4 gốc được giữ nguyên', noApp: 'Không cần cài ứng dụng', noteTitle: 'Lưu ý:', noteText: 'Trang này chỉ giúp bạn chọn combo, không đặt hàng hay thanh toán. Thu ngân sẽ xác nhận món áp dụng, hàng còn và giá cuối cùng.', posterAlt: 'Xem trước poster gốc {name} 5.0', brandTagline: 'Chọn combo dễ thôi',},
    experience: { categoryImage: 'Hình ảnh danh mục', illustrationImage: 'Minh họa AI · Không phải sản phẩm thật', commerceCue: 'Chọn combo bạn thích rồi kết hợp với món ăn và đồ uống nhé.', closeHelp: 'Đóng hướng dẫn', demoPrice: 'Giá', comboDrinks: 'Chọn đồ uống trong combo', heroAction: 'Chọn combo', trustLabel: 'Giá tham khảo · Xác nhận với nhân viên', currencyUtility: 'Tiền tệ', compactIllustration: 'Xem trước AI', includedCombo: 'Đã có trong combo', premiumCharge: 'Nâng cấp', draftPreview: 'Bản xem trước nháp tại máy · Chưa đăng', baselinePreview: 'Không có bản nháp · Đang hiện thiết lập gốc', demoPricing: 'Đây là giá tham khảo, chưa được xác nhận. Nhớ hỏi nhân viên về giá và hàng còn trước khi thanh toán nhé.', replaceDrink: 'Bạn có thể chọn một món ở đây để đổi đồ uống trong combo.', premiumUpgrade: 'Chọn đồ uống premium sẽ có phụ phí nâng cấp.', trustDetails: 'Giá và tình trạng hàng chỉ được chốt sau khi nhân viên xác nhận. Hình chỉ mang tính minh họa trừ khi được ghi rõ là ảnh sản phẩm đã duyệt.', choicesReady: 'Món bạn đã chọn', priceDetails: 'Chi tiết giá', itemPriceTerms: 'Giá này chỉ áp dụng cho combo đủ điều kiện. Nhân viên sẽ xác nhận hàng và giá cuối cùng.', switchPromo: 'Đổi sang {name}', switchPrompt: 'Đổi sang {name} nhé? Các lựa chọn hiện tại sẽ bị xóa.', chooseVariant: 'Chọn hương vị', closeVariant: 'Đóng lựa chọn hương vị',},
    currencyCopy: { label: 'Tiền tệ của bạn', online: 'Tỷ giá online', offline: 'Tỷ giá offline', loading: 'Đang tải tỷ giá', unavailable: 'Không có tỷ giá', note: 'Chỉ là ước tính · Thanh toán bằng MYR' },
    a11y: { selected: 'Đã chọn', notSelected: 'Chưa chọn', stepper: 'Tiến trình chọn combo', announce: 'Đã chọn {name}', selectionNone: 'Chưa chọn sản phẩm nào' },
    price: { included: 'Đã bao gồm', adds: 'Thêm', combo: 'Giá combo cố định', pending: 'Chọn món ăn + đồ uống', comboOnly: 'Giá này chỉ áp dụng cho combo đủ điều kiện.', reducedFrom: 'Giá trước', comboIncluded: 'Đã nằm trong giá combo cố định.', comboFixed: 'Một mức giá cố định gồm món ăn đã chọn và đồ uống đi kèm.', premiumReplacementNote: 'Thay cho đồ uống đi kèm; sẽ có phụ phí.', sideChargeNote: 'Món ăn nhẹ thêm tùy chọn.', unavailable: 'Vui lòng xác nhận giá tại cửa hàng.', savings: 'Tiết kiệm ước tính', regular: 'Giá thường', estimated: 'Tổng ước tính', unapproved: 'Đây là giá xem trước — hãy xác nhận giá hôm nay với nhân viên.' }
  }),

  'si-LK': profile({
    label: 'සිංහල · Sinhala', nativeLabel: 'සිංහල', currency: 'LKR', theme: 'sri-lankan-island-modern', voice: 'Friendly everyday Sinhala with familiar English shop words; simple and welcoming', fontStack: '"Noto Sans Sinhala UI", Inter, sans-serif',
    ui: ui([
      'Combo එකක් ගමුද? එන්න, තෝරමු!','කෑම එකක් සහ drink එකක් තෝරලා මේ screen එක cashierට පෙන්නන්න.',
      'ඔයාට ඕන combo එක මොකක්ද?','මේක තෝරන්න','කෑම','Drink','Extra','තෝරාගත් දේ බලන්න',
      'කෑම 1ක් තෝරන්න','Drink 1ක් තෝරන්න','Poster එකේ තියෙන එකක් තෝරගන්න.','දැන් combo එකට drink එකක් තෝරන්න.',
      'තව මොනවා හරි ඕනද?','ඕන නම් side snack එකක් add කරන්න පුළුවන්.','Combo එකට ඇතුළත්','Premium drink upgrade',
      'සාමාන්‍ය drink එක වෙනුවට premium එකක් ගත්තොත් RM1 වැඩියි.','Side snack 1ක් add කරන්න','Snack එකකුත් ඕනද? RM2 වැඩියි.',
      'එපා, ස්තුතියි','Combo මිල','අමතර මුදල','එකතුව','ඊළඟට','ආපසු','Cashierට පෙන්නන්න',
      'හරි! ඔයාගේ combo එක ලෑස්තියි.','මේ screen එක cashierට පෙන්නන්න. එයාලා item සහ stock check කරයි.',
      'තෝරාගත් කෑම','තෝරාගත් drink','Side snack','Snack නැහැ','නැවත පටන් ගන්න','තේරීම වෙනස් කරන්න',
      'Original poster බලන්න','භාෂාව','කෑම තෝරන්න','Drink තෝරන්න','තව එකක් ඕනද?',
      'ඉදිරියට යන්න කලින් item එකක් තෝරන්න.','RM මිල poster එක අනුවයි. අවසන් මිල සහ stock cashier confirm කරයි.',
      'එකක් තෝරන්න','විකල්ප','ඇතුළත්','Add කරන්න','RM1 upgrade','RM2 snack','30% දක්වා වට්ටම්',
      'තෝරන්නේ කොහොමද?','පහසු පියවර 3ක්','Poster එකෙන් කෑම එකක් තෝරන්න.','Drink එකක් තෝරන්න. Upgrade ඕන නම් premium options බලන්න.',
      'තෝරාගත්තට පස්සේ මේ screen එක cashierට පෙන්නන්න. Stock සහ අවසන් මිල එයාලා confirm කරයි.','හරි, තේරුණා',
      'Card එක tap කරලා තෝරන්න. ඔයාගේ තේරීම සහ total එක පහළින් පෙන්වයි.'
    ]),
    home: { eyebrow: 'විදේශීය පාරිභෝගික මාර්ගෝපදේශය', originalNote: '5.0 · මුල් A4 poster එක වෙනස් කර නැත', noApp: 'App install කරන්න ඕන නැහැ', noteTitle: 'දැනගන්න:', noteText: 'මේක combo එක තෝරගන්න උදව් කරන guide එකක් විතරයි. Order හෝ payment මෙතැන සිදු වෙන්නේ නැහැ. Cashier item, stock සහ අවසන් මිල confirm කරයි.', posterAlt: '{name} 5.0 original poster preview', brandTagline: 'ඔබේ combo එක ලේසියෙන් තෝරන්න',},
    experience: { categoryImage: 'කාණ්ඩයේ රූපය', illustrationImage: 'AI illustration · සැබෑ product එකක් නොවේ', commerceCue: 'ඔයා කැමති combo එක තෝරලා කෑම සහ drink එක match කරගන්න.', closeHelp: 'Guide එක වහන්න', demoPrice: 'මිල', comboDrinks: 'Combo drink එක තෝරන්න', heroAction: 'Combo එක තෝරන්න', trustLabel: 'Preview මිල · Staffගෙන් confirm කරන්න', currencyUtility: 'මුදල් ඒකකය', compactIllustration: 'AI preview', includedCombo: 'Combo එකට ඇතුළත්', premiumCharge: 'Upgrade', draftPreview: 'දේශීය draft පෙරදසුන · තවම publish කරලා නැහැ', baselinePreview: 'Draft එක නැහැ · මුල් සැකසුම පෙන්වයි', demoPricing: 'මේ මිල ගණන් උදාහරණ පමණයි, තවම තහවුරු කරලා නැහැ. ගෙවීමට පෙර මිල සහ තොගය staff එකෙන් අහන්න.', replaceDrink: 'Combo drink එක වෙනුවට මෙතනින් එකක් තෝරන්න පුළුවන්.', premiumUpgrade: 'Premium drink එකක් ගත්තොත් upgrade ගාස්තුවක් එකතු වෙනවා.', trustDetails: 'Staff තහවුරු කරන තුරු මිල සහ තොගය අවසන් නැහැ. Approved product photo කියලා නොදක්වා ඇති පින්තූර උදාහරණ පමණයි.', choicesReady: 'ඔබ තෝරාගත් දේ', priceDetails: 'මිල විස්තර', itemPriceTerms: 'මේ මිල අදාළ combo සඳහා පමණයි. තොගය සහ අවසන් මිල staff තහවුරු කරයි.', switchPromo: '{name} වෙත මාරු වෙන්න', switchPrompt: '{name} වෙත මාරු වෙන්නද? දැන් තෝරාගත් දේවල් ඉවත් වෙනවා.', chooseVariant: 'රසය තෝරන්න', closeVariant: 'රස තේරීම වසන්න',},
    currencyCopy: { label: 'ඔබේ මුදල් ඒකකය', online: 'Online rate', offline: 'Offline rate', loading: 'Exchange rate ලබාගනිමින්', unavailable: 'Exchange rate නැත', note: 'ඇස්තමේන්තුවක් පමණයි · MYR වලින් ගෙවන්න' },
    a11y: { selected: 'තෝරා ඇත', notSelected: 'තෝරා නැත', stepper: 'Combo තේරීමේ ප්‍රගතිය', announce: '{name} තෝරා ඇත', selectionNone: 'තවම කිසිම item එකක් තෝරා නැත' },
    price: { included: 'ඇතුළත්', adds: 'එකතු වේ', combo: 'ස්ථාවර combo මිල', pending: 'කෑම + drink තෝරන්න', comboOnly: 'මෙම මිල අදාළ වන්නේ සුදුසු combo එකකට පමණයි.', reducedFrom: 'පෙර මිල', comboIncluded: 'ස්ථාවර combo මිලට ඇතුළත්.', comboFixed: 'එක් ස්ථාවර මිලකට තෝරාගත් කෑම සහ ඇතුළත් drink ලැබේ.', premiumReplacementNote: 'ඇතුළත් drink එක වෙනුවට මෙය තෝරා ඇත; අමතර ගාස්තුවක් ඇත.', sideChargeNote: 'විකල්ප side snack එකක්.', unavailable: 'මිල store එකෙන් තහවුරු කරන්න.', savings: 'ඇස්තමේන්තු ඉතිරිය', regular: 'සාමාන්‍ය මිල', estimated: 'ඇස්තමේන්තු මුළු මුදල', unapproved: 'මෙය preview මිලක් — අද මිල staffගෙන් තහවුරු කරගන්න.' }
  }),

  'km-KH': profile({
    label: 'ភាសាខ្មែរ · Khmer', nativeLabel: 'ភាសាខ្មែរ', currency: 'KHR', theme: 'khmer-contemporary', voice: 'Friendly everyday Khmer; straightforward, familiar retail words and short phrasing', fontStack: '"Noto Sans Khmer UI", Inter, sans-serif',
    ui: ui([
      'ចង់បាន Combo ទេ? មកជ្រើសគ្នា!','ជ្រើសអាហារ ១ មុខ និងភេសជ្ជៈ ១ មុខ រួចបង្ហាញអេក្រង់នេះឲ្យអ្នកគិតលុយមើល។',
      'ចង់បាន Combo មួយណា?','ជ្រើសមួយនេះ','អាហារ','ភេសជ្ជៈ','បន្ថែម','ពិនិត្យជម្រើស',
      'ជ្រើសអាហារ ១ មុខ','ជ្រើសភេសជ្ជៈ ១ មុខ','ជ្រើសមួយពីអ្វីដែលមានក្នុង Poster។','បន្ទាប់មក ជ្រើសភេសជ្ជៈសម្រាប់ Combo មួយ។',
      'ចង់បន្ថែមអ្វីទៀតទេ?','ជាជម្រើសប៉ុណ្ណោះ។ អ្នកអាចបន្ថែមអាហារសម្រន់ ១ មុខ។','មានក្នុង Combo រួចហើយ','ដំឡើងទៅភេសជ្ជៈ Premium',
      'ប្តូរទៅភេសជ្ជៈ Premium បន្ថែមតែ RM1។','បន្ថែមអាហារសម្រន់ ១ មុខ','ចង់បានអាហារសម្រន់ទៀតទេ? បន្ថែម RM2។',
      'អត់ទេ អរគុណ','តម្លៃ Combo','ចំណាយបន្ថែម','សរុប','បន្ត','ត្រឡប់ក្រោយ','បង្ហាញអ្នកគិតលុយ',
      'រួចរាល់! Combo របស់អ្នករួចហើយ។','បង្ហាញអេក្រង់នេះឲ្យអ្នកគិតលុយមើល។ បុគ្គលិកនឹងពិនិត្យមុខទំនិញ និងស្តុក។',
      'អាហារដែលបានជ្រើស','ភេសជ្ជៈដែលបានជ្រើស','អាហារសម្រន់','មិនបន្ថែមអាហារសម្រន់','ចាប់ផ្តើមម្តងទៀត','ប្តូរជម្រើស',
      'មើល Poster ដើម','ភាសា','ជ្រើសអាហារ','ជ្រើសភេសជ្ជៈ','ចង់បន្ថែមអ្វីទេ?',
      'សូមជ្រើសមុខទំនិញមួយសិន មុនបន្ត។','តម្លៃ RM យោងតាម Poster។ អ្នកគិតលុយនឹងបញ្ជាក់មុខទំនិញ ស្តុក និងតម្លៃចុងក្រោយ។',
      'ជ្រើសមួយ','ជម្រើស','រួមបញ្ចូល','បន្ថែម','ដំឡើង RM1','អាហារសម្រន់ RM2','បញ្ចុះតម្លៃរហូតដល់ 30%',
      'របៀបជ្រើសរើស','ងាយៗ ៣ ជំហាន','ជ្រើសអាហារមួយពី Poster។','ជ្រើសភេសជ្ជៈមួយ។ បើចង់ដំឡើង សូមមើលជម្រើស Premium។',
      'ពេលជ្រើសរួច បង្ហាញអេក្រង់នេះឲ្យអ្នកគិតលុយមើល។ បុគ្គលិកនឹងបញ្ជាក់ស្តុក និងតម្លៃចុងក្រោយ។','យល់ហើយ',
      'ចុចលើ Card ដើម្បីជ្រើស។ ជម្រើស និងតម្លៃសរុបនឹងបង្ហាញខាងក្រោម។'
    ]),
    home: { eyebrow: 'មគ្គុទ្ទេសក៍សម្រាប់អតិថិជនអន្តរជាតិ', originalNote: '5.0 · រក្សា Poster A4 ដើមដដែល', noApp: 'មិនចាំបាច់ដំឡើង App', noteTitle: 'សូមចំណាំ:', noteText: 'ទំព័រនេះជាមគ្គុទ្ទេសក៍ជ្រើសរើសប៉ុណ្ណោះ មិនមែនជាការកម្មង់ ឬបង់ប្រាក់ទេ។ អ្នកគិតលុយនឹងបញ្ជាក់មុខទំនិញ ស្តុក និងតម្លៃចុងក្រោយ។', posterAlt: 'មើលជាមុន Poster ដើម {name} 5.0', brandTagline: 'ជ្រើសរើស Combo ងាយៗ',},
    experience: { categoryImage: 'រូបភាពប្រភេទ', illustrationImage: 'រូបភាព AI · មិនមែនផលិតផលពិត', commerceCue: 'ជ្រើស Combo ដែលអ្នកចូលចិត្ត រួចផ្គូផ្គងអាហារ និងភេសជ្ជៈ។', closeHelp: 'បិទមគ្គុទ្ទេសក៍', demoPrice: 'តម្លៃ', comboDrinks: 'ជ្រើសភេសជ្ជៈ Combo', heroAction: 'ជ្រើស Combo', trustLabel: 'តម្លៃមើលជាមុន · សូមបញ្ជាក់ជាមួយបុគ្គលិក', currencyUtility: 'រូបិយប័ណ្ណ', compactIllustration: 'មើល AI', includedCombo: 'មានក្នុង Combo', premiumCharge: 'ដំឡើង', draftPreview: 'មើលសេចក្តីព្រាងក្នុងម៉ាស៊ីន · មិនទាន់ផ្សព្វផ្សាយ', baselinePreview: 'មិនមានសេចក្តីព្រាងទេ · បង្ហាញការកំណត់ដើម', demoPricing: 'តម្លៃនេះគ្រាន់តែជាឧទាហរណ៍ ហើយមិនទាន់បានបញ្ជាក់ទេ។ សូមសួរបុគ្គលិកអំពីតម្លៃ និងស្តុក មុនពេលបង់ប្រាក់។', replaceDrink: 'អាចជ្រើសរើសភេសជ្ជៈមួយនៅទីនេះ ជំនួសភេសជ្ជៈក្នុង Combo។', premiumUpgrade: 'ជ្រើសរើសភេសជ្ជៈ Premium នឹងមានថ្លៃបន្ថែម។', trustDetails: 'តម្លៃ និងស្តុកមិនទាន់ចុងក្រោយទេ រហូតដល់បុគ្គលិកបញ្ជាក់។ រូបភាពគ្រាន់តែជារូបសម្គាល់ លើកលែងតែបានសម្គាល់ថាជារូបផលិតផលដែលអនុម័ត។', choicesReady: 'ជម្រើសរបស់អ្នក', priceDetails: 'ព័ត៌មានលម្អិតតម្លៃ', itemPriceTerms: 'តម្លៃនេះប្រើសម្រាប់ Combo ដែលមានសិទ្ធិប៉ុណ្ណោះ។ បុគ្គលិកនឹងបញ្ជាក់ស្តុក និងតម្លៃចុងក្រោយ។', switchPromo: 'ប្តូរទៅ {name}', switchPrompt: 'ចង់ប្តូរទៅ {name} មែនទេ? ជម្រើសបច្ចុប្បន្ននឹងត្រូវលុប។', chooseVariant: 'ជ្រើសរើសរសជាតិ', closeVariant: 'បិទជម្រើសរសជាតិ',},
    currencyCopy: { label: 'រូបិយប័ណ្ណរបស់អ្នក', online: 'អត្រាអនឡាញ', offline: 'អត្រាក្រៅអនឡាញ', loading: 'កំពុងទាញយកអត្រាប្តូរប្រាក់', unavailable: 'មិនមានអត្រាប្តូរប្រាក់ទេ', note: 'ជាចំនួនប៉ាន់ស្មាន · បង់ជា MYR' },
    a11y: { selected: 'បានជ្រើស', notSelected: 'មិនទាន់ជ្រើស', stepper: 'វឌ្ឍនភាពជ្រើស Combo', announce: 'បានជ្រើស {name}', selectionNone: 'មិនទាន់បានជ្រើសមុខទំនិញទេ' },
    price: { included: 'រួមបញ្ចូល', adds: 'បន្ថែម', combo: 'តម្លៃ Combo ថេរ', pending: 'ជ្រើសអាហារ + ភេសជ្ជៈ', comboOnly: 'តម្លៃនេះអនុវត្តសម្រាប់ Combo ដែលមានសិទ្ធិប៉ុណ្ណោះ។', reducedFrom: 'ពីតម្លៃដើម', comboIncluded: 'រួមបញ្ចូលក្នុងតម្លៃ Combo ថេរហើយ។', comboFixed: 'តម្លៃថេរមួយរួមមានអាហារដែលបានជ្រើស និងភេសជ្ជៈដែលរួមបញ្ចូល។', premiumReplacementNote: 'ជំនួសភេសជ្ជៈដែលរួមបញ្ចូល ហើយមានថ្លៃបន្ថែម។', sideChargeNote: 'អាហារសម្រន់បន្ថែមតាមជម្រើស។', unavailable: 'សូមបញ្ជាក់តម្លៃនៅហាង។', savings: 'ការសន្សំប៉ាន់ស្មាន', regular: 'តម្លៃធម្មតា', estimated: 'សរុបប៉ាន់ស្មាន', unapproved: 'នេះជាតម្លៃមើលជាមុន — សូមបញ្ជាក់តម្លៃថ្ងៃនេះជាមួយបុគ្គលិក។' }
  }),
  ar: profile({
    label: 'العربية', nativeLabel: 'العربية', currency: 'MYR', theme: 'arabesque-modern',
    voice: 'Modern Standard Arabic with clear, welcoming retail language', direction: 'rtl',
    fontStack: '"Noto Naskh Arabic", "Noto Sans Arabic", Tahoma, sans-serif',
    ui: ui([
      'هل نختار كومبو؟ لنبدأ!','اختر طعامًا ومشروبًا، ثم اعرض اختياراتك على أمين الصندوق.',
      'أي كومبو تفضّل؟','اختر هذا','طعام','مشروب','إضافات','مراجعة',
      'اختر طعامًا واحدًا','اختر مشروبًا واحدًا','اختر عنصرًا واحدًا من العرض الرسمي.','اختر مشروبًا واحدًا مؤهلًا.',
      'أضف ما يناسبك','الإضافات اختيارية. يمكنك اختيار وجبة جانبية واحدة.','مضمن في الكومبو','ترقية إلى مشروب مميز',
      'اختر أحد هذه المشروبات بدلًا من المشروب المضمن. +RM1.','أضف وجبة جانبية واحدة','اختياري. إضافة وجبة جانبية واحدة تكلف RM2.',
      'لا، شكرًا','سعر الكومبو','الإضافات','الإجمالي','متابعة','رجوع','اعرضه على أمين الصندوق',
      'الكومبو جاهز','اعرض هذه الشاشة على أمين الصندوق. سيتحقق من العناصر المؤهلة وتوفرها.',
      'طعامك','مشروبك','الوجبة الجانبية','من دون وجبة جانبية','ابدأ كومبو جديدًا','تعديل الاختيارات',
      'عرض الملصق الأصلي','اللغة','اختر الطعام','اختر المشروب','إضافات اختيارية',
      'يرجى اختيار عنصر واحد للمتابعة.','الأسعار المعروضة بالرينغيت الماليزي (RM). يؤكد أمين الصندوق الأهلية والتوفر.',
      'اختر خيارًا واحدًا','خيارات','مضمن','إضافة','ترقية +RM1','وجبة جانبية +RM2','خصم يصل إلى 30٪',
      'طريقة الاستخدام','اختر في 3 خطوات سهلة','اختر طعامًا واحدًا من الملصق.','اختر مشروبًا واحدًا. راجع خيارات الترقية إن ظهرت.',
      'اعرض اختيارك على أمين الصندوق. سيتحقق من التوفر والسعر النهائي.','فهمت',
      'اضغط على بطاقة لاختيارها. سيظهر اختيارك والإجمالي أدناه.'
    ]),
    home: {
      eyebrow: 'دليل الزوار الدوليين', originalNote: '5.0 · الملصق الأصلي بحجم A4 دون تغيير',
      noApp: 'لا حاجة إلى تثبيت تطبيق', noteTitle: 'يرجى الملاحظة:',
      noteText: 'هذا الدليل يساعدك على الاختيار فقط. لا يتم تقديم طلب أو دفع هنا. سيؤكد أمين الصندوق العناصر والتوفر والسعر النهائي.',
      posterAlt: 'معاينة الملصق الأصلي {name} 5.0', brandTagline: 'اختر كومبو بسهولة'
    },
    experience: {
      categoryImage: 'صورة الفئة', illustrationImage: 'رسم توضيحي بالذكاء الاصطناعي · ليس المنتج الفعلي',
      commerceCue: 'اختر كومبو يناسبك، ثم اختر الطعام والمشروب.', closeHelp: 'إغلاق المساعدة',
      demoPrice: 'السعر', comboDrinks: 'اختر مشروب الكومبو', heroAction: 'اختر كومبو',
      trustLabel: 'أسعار استرشادية · يرجى التأكد من الموظف', currencyUtility: 'العملة',
      compactIllustration: 'معاينة توضيحية', includedCombo: 'مضمن في الكومبو', premiumCharge: 'ترقية',
      draftPreview: 'معاينة مسودة محلية · غير منشورة', baselinePreview: 'المسودة غير متاحة · يتم عرض الإعداد الأساسي',
      demoPricing: 'الأسعار التوضيحية غير مؤكدة. تحقق من السعر والتوفر لدى الموظف قبل الدفع.',
      replaceDrink: 'يمكنك اختيار أحد هذه المشروبات بدلًا من مشروب الكومبو.',
      premiumUpgrade: 'قد تضاف رسوم ترقية للمشروبات المميزة.',
      trustDetails: 'لا يصبح السعر والتوفر نهائيين إلا بعد تأكيد الموظف. الصور توضيحية ما لم يُذكر أنها صور منتجات معتمدة.',
      choicesReady: 'اختياراتك', priceDetails: 'تفاصيل السعر',
      itemPriceTerms: 'يسري السعر على الكومبو المؤهل فقط. سيؤكد الموظف التوفر والسعر النهائي.',
      switchPromo: 'التبديل إلى {name}', switchPrompt: 'هل تريد التبديل إلى {name}؟ ستُمسح اختياراتك الحالية.',
      chooseVariant: 'اختر النكهة', closeVariant: 'إغلاق خيارات النكهة'
    },
    currencyCopy: { label: 'عملة العرض', online: 'سعر صرف مباشر', offline: 'سعر صرف محفوظ', loading: 'جارٍ تحميل سعر الصرف', unavailable: 'سعر الصرف غير متاح', note: 'تقديري فقط · الدفع بالرينغيت الماليزي MYR' },
    a11y: { selected: 'محدد', notSelected: 'غير محدد', stepper: 'تقدم اختيار الكومبو', announce: 'تم اختيار {name}', selectionNone: 'لم يتم اختيار أي عنصر بعد' },
    price: { included: 'مضمن', adds: 'إضافة', combo: 'سعر كومبو ثابت', pending: 'اختر طعامًا ومشروبًا', comboOnly: 'يسري هذا السعر على الكومبو المؤهل فقط.', reducedFrom: 'السعر السابق', comboIncluded: 'مضمن في سعر الكومبو الثابت.', comboFixed: 'يشمل السعر الثابت الطعام المختار والمشروب المضمن.', premiumReplacementNote: 'يستبدل المشروب المضمن؛ قد تُطبق رسوم إضافية.', sideChargeNote: 'وجبة جانبية اختيارية.', unavailable: 'يرجى تأكيد السعر في المتجر.', savings: 'التوفير التقديري', regular: 'السعر العادي', estimated: 'الإجمالي التقديري', unapproved: 'هذا سعر استرشادي — يرجى التأكد من سعر اليوم لدى الموظف.' },
    translationStatus: 'ai-draft-native-review-required'
  }),
  fr: profile({
    label: 'Français', nativeLabel: 'Français', currency: 'MYR', theme: 'parisian-cafe-editorial',
    voice: 'French international, warm and straightforward for a retail visit',
    fontStack: '"Segoe UI", Arial, sans-serif',
    ui: ui([
      'Envie d’un petit combo ?','Choisissez un plat et une boisson, puis montrez votre sélection à la caisse.',
      'Quel combo vous ferait plaisir ?','Choisir celui-ci','Plat','Boisson','Suppléments','Récapitulatif',
      'Choisir un plat','Choisir une boisson','Choisissez un article de l’offre officielle.','Choisissez une boisson éligible.',
      'Personnalisez votre combo','Les suppléments sont facultatifs. Choisissez au plus un accompagnement.','Inclus dans le combo','Passer à une boisson premium',
      'Remplacez la boisson incluse par l’une de ces options. +1 RM.','Ajouter un accompagnement','Facultatif. Un accompagnement coûte 2 RM.',
      'Non merci','Prix du combo','Suppléments','Total','Continuer','Retour','Présenter à la caisse',
      'Votre combo est prêt','Montrez cet écran à la caisse. Le personnel confirmera les articles éligibles et leur disponibilité.',
      'Votre plat','Votre boisson','Accompagnement','Sans accompagnement','Nouveau combo','Modifier vos choix',
      'Voir l’affiche originale','Langue','Choisir un plat','Choisir une boisson','Suppléments facultatifs',
      'Veuillez choisir un article pour continuer.','Les prix officiels sont indiqués en RM. Le personnel confirmera l’éligibilité et la disponibilité.',
      'Choisir une option','options','Inclus','Ajouter','Supplément +1 RM','Accompagnement +2 RM','Jusqu’à 30 % de réduction',
      'Comment ça marche','Choisissez en 3 étapes','Choisissez un plat sur l’affiche.','Choisissez une boisson. Vérifiez les options premium si elles apparaissent.',
      'Montrez votre sélection à la caisse. Le personnel confirmera la disponibilité et le prix final.','Compris',
      'Touchez une carte pour la sélectionner. Votre choix et le total s’afficheront ci-dessous.'
    ]),
    home: {
      eyebrow: 'Guide pour les visiteurs internationaux', originalNote: '5.0 · Affiche A4 originale conservée',
      noApp: 'Aucune application à installer', noteTitle: 'À savoir :',
      noteText: 'Ce guide vous aide à choisir. Il ne passe aucune commande et ne traite aucun paiement. Le personnel confirmera les articles, leur disponibilité et le prix final.',
      posterAlt: 'Aperçu de l’affiche originale {name} 5.0', brandTagline: 'Composez votre combo facilement'
    },
    experience: {
      categoryImage: 'Image de catégorie', illustrationImage: 'Illustration IA · Pas le produit réel',
      commerceCue: 'Choisissez un combo, puis composez-le avec un plat et une boisson.', closeHelp: 'Fermer l’aide',
      demoPrice: 'Prix', comboDrinks: 'Choisir une boisson du combo', heroAction: 'Choisir un combo',
      trustLabel: 'Prix indicatifs · À confirmer auprès du personnel', currencyUtility: 'Devise',
      compactIllustration: 'Aperçu IA', includedCombo: 'Inclus dans le combo', premiumCharge: 'Supplément',
      draftPreview: 'Aperçu du brouillon local · Non publié', baselinePreview: 'Brouillon indisponible · Affichage des réglages de base',
      demoPricing: 'Ces prix indicatifs ne sont pas vérifiés. Confirmez le prix et la disponibilité auprès du personnel avant de payer.',
      replaceDrink: 'Vous pouvez choisir l’une de ces boissons à la place de celle du combo.',
      premiumUpgrade: 'Un supplément peut s’appliquer aux boissons premium.',
      trustDetails: 'Le prix et la disponibilité ne sont définitifs qu’après confirmation du personnel. Les visuels sont illustratifs sauf mention contraire.',
      choicesReady: 'Vos choix', priceDetails: 'Détail du prix',
      itemPriceTerms: 'Ce prix s’applique uniquement aux combos éligibles. Le personnel confirmera la disponibilité et le prix final.',
      switchPromo: 'Passer à {name}', switchPrompt: 'Passer à {name} ? Vos choix actuels seront effacés.',
      chooseVariant: 'Choisir une saveur', closeVariant: 'Fermer les choix de saveur'
    },
    currencyCopy: { label: 'Devise affichée', online: 'Taux en ligne', offline: 'Taux hors ligne', loading: 'Chargement du taux de change', unavailable: 'Taux de change indisponible', note: 'Estimation · Paiement en MYR' },
    a11y: { selected: 'Sélectionné', notSelected: 'Non sélectionné', stepper: 'Progression du choix du combo', announce: '{name} sélectionné', selectionNone: 'Aucun article sélectionné pour le moment' },
    price: { included: 'Inclus', adds: 'En supplément', combo: 'Prix fixe du combo', pending: 'Choisissez un plat et une boisson', comboOnly: 'Ce prix concerne uniquement les combos éligibles.', reducedFrom: 'Prix précédent', comboIncluded: 'Inclus dans le prix fixe du combo.', comboFixed: 'Le prix fixe comprend le plat choisi et la boisson incluse.', premiumReplacementNote: 'Remplace la boisson incluse ; un supplément peut s’appliquer.', sideChargeNote: 'Accompagnement facultatif.', unavailable: 'Veuillez confirmer le prix en magasin.', savings: 'Économie estimée', regular: 'Prix normal', estimated: 'Total estimé', unapproved: 'Prix indicatif — vérifiez le prix du jour auprès du personnel.' },
    translationStatus: 'ai-draft-native-review-required'
  }),
};

// Additional system-state strings used in the selection summary and footer.
// Keep these localized too, so a first-time visitor never falls back to English here.
const UI_EXTRA_COPY = {
  'bn-BD': { selectionEmpty:'শুরু করতে একটা আইটেম বেছে নিন', copySummary:'কম্বোর সারাংশ কপি করুন', copied:'কপি হয়েছে', copyUnavailable:'কপি করা যাচ্ছে না', storePilot:'STORE 3331 · পরীক্ষামূলক প্রোটোটাইপ' },
  'id-ID': { selectionEmpty:'Mulai dengan pilih satu item dulu', copySummary:'Salin ringkasan combo', copied:'Sudah disalin', copyUnavailable:'Nggak bisa disalin', storePilot:'STORE 3331 · prototipe uji coba' },
  'ne-NP': { selectionEmpty:'सुरु गर्न एउटा आइटम छान्नुहोस्', copySummary:'कम्बोको विवरण कपी गर्नुहोस्', copied:'कपी भयो', copyUnavailable:'कपी गर्न मिलेन', storePilot:'STORE 3331 · परीक्षण प्रोटोटाइप' },
  'my-MM': { selectionEmpty:'စဖို့ item တစ်ခုရွေးပါ', copySummary:'Combo အကျဉ်းချုပ်ကို copy လုပ်ပါ', copied:'Copy လုပ်ပြီးပါပြီ', copyUnavailable:'Copy လုပ်လို့မရပါ', storePilot:'STORE 3331 · စမ်းသပ်ဗားရှင်း' },
  'ta-IN': { selectionEmpty:'தொடங்க ஒரு item தேர்வு செய்யுங்கள்', copySummary:'Combo summary-ஐ copy செய்யுங்கள்', copied:'Copy ஆகிவிட்டது', copyUnavailable:'Copy செய்ய முடியவில்லை', storePilot:'STORE 3331 · சோதனை பதிப்பு' },
  'hi-IN': { selectionEmpty:'शुरू करने के लिए एक आइटम चुनें', copySummary:'कॉम्बो की जानकारी कॉपी करें', copied:'कॉपी हो गया', copyUnavailable:'कॉपी नहीं हो पाया', storePilot:'STORE 3331 · ट्रायल प्रोटोटाइप' },
  'ur-PK': { selectionEmpty:'شروع کرنے کے لیے ایک آئٹم منتخب کریں', copySummary:'کمبو کی تفصیل کاپی کریں', copied:'کاپی ہو گیا', copyUnavailable:'کاپی نہیں ہو سکا', storePilot:'STORE 3331 · آزمائشی پروٹوٹائپ' },
  'fil-PH': { selectionEmpty:'Pumili muna ng item para magsimula', copySummary:'I-copy ang combo summary', copied:'Na-copy na', copyUnavailable:'Hindi ma-copy', storePilot:'STORE 3331 · test prototype' },
  'th-TH': { selectionEmpty:'เลือกสักรายการเพื่อเริ่ม', copySummary:'คัดลอกสรุปคอมโบ', copied:'คัดลอกแล้ว', copyUnavailable:'คัดลอกไม่ได้', storePilot:'STORE 3331 · ต้นแบบทดลอง' },
  'vi-VN': { selectionEmpty:'Chọn một món để bắt đầu', copySummary:'Sao chép tóm tắt combo', copied:'Đã sao chép', copyUnavailable:'Không sao chép được', storePilot:'STORE 3331 · bản thử nghiệm' },
  'si-LK': { selectionEmpty:'ආරම්භ කරන්න item එකක් තෝරන්න', copySummary:'Combo විස්තරය copy කරන්න', copied:'Copy කළා', copyUnavailable:'Copy කරන්න බැහැ', storePilot:'STORE 3331 · පරීක්ෂණ මූලාකෘතිය' },
  'km-KH': { selectionEmpty:'ជ្រើសរើសមុខម្ហូបមួយដើម្បីចាប់ផ្តើម', copySummary:'ចម្លងសេចក្តីសង្ខេប Combo', copied:'បានចម្លងហើយ', copyUnavailable:'មិនអាចចម្លងបានទេ', storePilot:'STORE 3331 · គំរូសាកល្បង' },
  ar: { selectionEmpty:'اختر عنصرًا للبدء', copySummary:'نسخ ملخص الكومبو', copied:'تم النسخ', copyUnavailable:'تعذر النسخ', storePilot:'STORE 3331 · نموذج تجريبي' },
  fr: { selectionEmpty:'Choisissez un article pour commencer', copySummary:'Copier le récapitulatif du combo', copied:'Copié', copyUnavailable:'Copie indisponible', storePilot:'STORE 3331 · prototype pilote' },
};
for (const [locale, extra] of Object.entries(UI_EXTRA_COPY)) {
  Object.assign(LOCAL_PERSONALITIES[locale].ui, extra);
}
