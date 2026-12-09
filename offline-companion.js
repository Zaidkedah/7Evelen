/* Store 3331 Tourist Companion — Offline Companion v1.8.4.
   Static app shell only: no online TTS, no microphone, no customer data upload. */
const COPY = {
  en: {online:'Online · connection available',offline:'Offline mode · saved guide available',offlineUnavailable:'Offline · this device has not saved the guide yet',checking:'Preparing your offline guide…',saving:'Saving offline files…',ready:'Saved for offline use',partial:'Some offline files could not be saved',save:'Save for offline',install:'Install app',installed:'App installed',lastSaved:'Last saved',notSaved:'Offline guide is not saved on this device yet',installHelp:'Install or add this guide to your Home Screen for quick access.',helpTitle:'Add to Home Screen',helpIntro:'Install this guide for an app-like experience. The saved guide can open when your connection is unavailable.',ios:'iPhone / iPad · Open this page in Safari, tap Share, then choose Add to Home Screen.',android:'Android · Open your browser menu and choose Install app or Add to Home Screen.',close:'Close',hint:'Currency estimates may be outdated offline. The cashier confirms the current RM price and stock.',update:'Update app',updateReady:'An app update is ready',updating:'Applying update…',offlinePack:'Offline pack',notSupported:'Offline installation needs HTTPS or localhost',saveFailed:'Could not save all offline files. Reconnect and retry.'},
  'ms-MY': {online:'Online · internet okay',offline:'Offline · guide yang dah disimpan masih boleh guna',offlineUnavailable:'Offline · guide belum disimpan dalam peranti ni lagi',checking:'Tengah sediakan guide offline…',saving:'Tengah simpan fail offline…',ready:'Guide dah disimpan untuk offline',partial:'Ada fail offline yang tak sempat disimpan',save:'Simpan offline',install:'Install app',installed:'App dah dipasang',lastSaved:'Kali terakhir simpan',notSaved:'Guide offline belum disimpan dalam peranti ini',installHelp:'Install atau tambah guide ni ke Home Screen untuk buka cepat.',helpTitle:'Tambah ke Home Screen',helpIntro:'Install guide ni macam app biasa. Guide yang dah disimpan boleh dibuka masa internet tak ada.',ios:'iPhone / iPad · Buka guna Safari, tekan Share, lepas tu pilih Add to Home Screen.',android:'Android · Buka menu browser dan pilih Install app atau Add to Home Screen.',close:'Tutup',hint:'Anggaran mata wang mungkin tak terkini bila offline. Cashier akan sahkan harga RM dan stok semasa.',update:'Update app',updateReady:'Update app dah tersedia',updating:'Tengah pasang update…',offlinePack:'Pakej offline',notSupported:'Install offline perlukan HTTPS atau localhost',saveFailed:'Ada fail offline yang tak berjaya disimpan. Sambung internet dan cuba lagi.'},
  'zh-CN': {online:'在线 · 网络连接正常',offline:'离线模式 · 已保存的指南仍可使用',offlineUnavailable:'离线 · 此设备尚未保存指南',checking:'正在准备离线指南…',saving:'正在保存离线文件…',ready:'指南已保存，可离线使用',partial:'部分离线文件未能保存',save:'保存离线内容',install:'安装应用',installed:'应用已安装',lastSaved:'上次保存',notSaved:'此设备尚未保存离线指南',installHelp:'将指南安装或添加到主屏幕，方便快速打开。',helpTitle:'添加到主屏幕',helpIntro:'安装后可像应用一样使用。没有网络时仍可打开已保存的指南。',ios:'iPhone / iPad · 使用 Safari 打开，点击分享，再选择“添加到主屏幕”。',android:'Android · 打开浏览器菜单，选择“安装应用”或“添加到主屏幕”。',close:'关闭',hint:'离线时的汇率仅供参考。实际 RM 价格和库存由收银员确认。',update:'更新应用',updateReady:'应用更新已准备好',updating:'正在应用更新…',offlinePack:'离线内容包',notSupported:'离线安装需要 HTTPS 或 localhost',saveFailed:'部分文件保存失败。请联网后重试。'},
  'zh-TW': {online:'線上 · 網路連線正常',offline:'離線模式 · 已儲存的指南仍可使用',offlineUnavailable:'離線 · 此裝置尚未儲存指南',checking:'正在準備離線指南…',saving:'正在儲存離線檔案…',ready:'指南已儲存，可離線使用',partial:'部分離線檔案未能儲存',save:'儲存離線內容',install:'安裝應用程式',installed:'應用程式已安裝',lastSaved:'上次儲存',notSaved:'此裝置尚未儲存離線指南',installHelp:'將指南安裝或加入主畫面，方便快速開啟。',helpTitle:'加入主畫面',helpIntro:'安裝後可像 App 一樣使用。沒有網路時仍可開啟已儲存的指南。',ios:'iPhone / iPad · 使用 Safari 開啟，點選分享，再選擇「加入主畫面」。',android:'Android · 開啟瀏覽器選單，選擇「安裝應用程式」或「加入主畫面」。',close:'關閉',hint:'離線時的匯率僅供參考。實際 RM 價格和庫存由收銀員確認。',update:'更新應用程式',updateReady:'應用程式更新已就緒',updating:'正在套用更新…',offlinePack:'離線內容包',notSupported:'離線安裝需要 HTTPS 或 localhost',saveFailed:'部分檔案儲存失敗。請連線後再試。'},
  ja: {online:'オンライン · 接続中',offline:'オフライン · 保存済みのガイドを利用できます',offlineUnavailable:'オフライン · この端末にはまだガイドが保存されていません',checking:'オフライン用ガイドを準備中…',saving:'オフライン用ファイルを保存中…',ready:'オフライン用に保存しました',partial:'一部のファイルを保存できませんでした',save:'オフライン保存',install:'アプリをインストール',installed:'アプリをインストールしました',lastSaved:'最終保存',notSaved:'この端末にはまだ保存されていません',installHelp:'ホーム画面に追加すると、すぐに開けます。',helpTitle:'ホーム画面に追加',helpIntro:'アプリのように使えます。通信がない場合も保存済みのガイドを開けます。',ios:'iPhone / iPad · Safariで開き、共有をタップして「ホーム画面に追加」を選択。',android:'Android · ブラウザメニューから「アプリをインストール」または「ホーム画面に追加」を選択。',close:'閉じる',hint:'オフライン時の通貨換算は目安です。実際のRM価格と在庫はレジで確認してください。',update:'アプリを更新',updateReady:'アプリの更新を利用できます',updating:'更新を適用中…',offlinePack:'オフラインデータ',notSupported:'オフライン利用にはHTTPSまたはlocalhostが必要です',saveFailed:'一部のファイルを保存できませんでした。再接続してお試しください。'},
  ko: {online:'온라인 · 연결됨',offline:'오프라인 · 저장된 안내를 사용할 수 있어요',offlineUnavailable:'오프라인 · 이 기기에 안내가 아직 저장되지 않았어요',checking:'오프라인 안내 준비 중…',saving:'오프라인 파일 저장 중…',ready:'오프라인 사용을 위해 저장했어요',partial:'일부 오프라인 파일을 저장하지 못했어요',save:'오프라인 저장',install:'앱 설치',installed:'앱이 설치되었어요',lastSaved:'마지막 저장',notSaved:'이 기기에 오프라인 안내가 아직 저장되지 않았어요',installHelp:'홈 화면에 추가하면 더 빠르게 열 수 있어요.',helpTitle:'홈 화면에 추가',helpIntro:'앱처럼 사용할 수 있어요. 인터넷이 없어도 저장된 안내를 열 수 있습니다.',ios:'iPhone / iPad · Safari에서 열고 공유를 누른 뒤 홈 화면에 추가를 선택하세요.',android:'Android · 브라우저 메뉴에서 앱 설치 또는 홈 화면에 추가를 선택하세요.',close:'닫기',hint:'오프라인 환율은 참고용입니다. 실제 RM 가격과 재고는 계산대에서 확인해 주세요.',update:'앱 업데이트',updateReady:'앱 업데이트가 준비됐어요',updating:'업데이트 적용 중…',offlinePack:'오프라인 파일',notSupported:'오프라인 설치에는 HTTPS 또는 localhost가 필요합니다',saveFailed:'일부 파일을 저장하지 못했어요. 연결 후 다시 시도해 주세요.'},
  'bn-BD': {online:'অনলাইন · ইন্টারনেট সংযোগ আছে',offline:'অফলাইন · সেভ করা গাইড ব্যবহার করা যাবে',offlineUnavailable:'অফলাইন · এই ডিভাইসে গাইডটি এখনো সেভ করা হয়নি',checking:'অফলাইন গাইড প্রস্তুত হচ্ছে…',saving:'অফলাইন ফাইল সেভ হচ্ছে…',ready:'গাইড অফলাইনের জন্য সেভ হয়েছে',partial:'কিছু অফলাইন ফাইল সেভ হয়নি',save:'অফলাইনে সেভ করুন',install:'অ্যাপ ইনস্টল',installed:'অ্যাপ ইনস্টল হয়েছে',lastSaved:'শেষ সেভ',notSaved:'এই ডিভাইসে অফলাইন গাইড এখনো সেভ করা হয়নি',installHelp:'দ্রুত খুলতে গাইডটি Home Screen-এ যোগ করুন।',helpTitle:'Home Screen-এ যোগ করুন',helpIntro:'অ্যাপের মতো ব্যবহার করুন। ইন্টারনেট না থাকলেও সেভ করা গাইড খুলবে।',ios:'iPhone / iPad · Safari-তে খুলে Share চাপুন, তারপর Add to Home Screen বেছে নিন।',android:'Android · ব্রাউজার মেনু খুলে Install app বা Add to Home Screen বেছে নিন।',close:'বন্ধ করুন',hint:'অফলাইনে দেখানো বিনিময় হার আনুমানিক। আসল RM দাম ও স্টক cashier নিশ্চিত করবেন।',update:'অ্যাপ আপডেট',updateReady:'অ্যাপ আপডেট প্রস্তুত',updating:'আপডেট চালু হচ্ছে…',offlinePack:'অফলাইন প্যাক',notSupported:'অফলাইন ইনস্টলের জন্য HTTPS বা localhost দরকার',saveFailed:'কিছু ফাইল সেভ হয়নি। ইন্টারনেট চালু করে আবার চেষ্টা করুন।'},
  'id-ID': {online:'Online · koneksi tersedia',offline:'Offline · panduan yang tersimpan tetap bisa dipakai',offlineUnavailable:'Offline · panduan belum disimpan di perangkat ini',checking:'Menyiapkan panduan offline…',saving:'Menyimpan file offline…',ready:'Panduan sudah disimpan untuk offline',partial:'Sebagian file offline belum berhasil disimpan',save:'Simpan offline',install:'Install aplikasi',installed:'Aplikasi terpasang',lastSaved:'Terakhir disimpan',notSaved:'Panduan offline belum disimpan di perangkat ini',installHelp:'Tambahkan panduan ke Home Screen supaya lebih cepat dibuka.',helpTitle:'Tambahkan ke Home Screen',helpIntro:'Gunakan seperti aplikasi. Panduan yang tersimpan tetap bisa dibuka saat tidak ada internet.',ios:'iPhone / iPad · Buka di Safari, ketuk Share, lalu pilih Add to Home Screen.',android:'Android · Buka menu browser, lalu pilih Install app atau Add to Home Screen.',close:'Tutup',hint:'Kurs offline hanya perkiraan. Harga RM dan stok terbaru dikonfirmasi kasir.',update:'Update aplikasi',updateReady:'Update aplikasi sudah tersedia',updating:'Menerapkan update…',offlinePack:'Paket offline',notSupported:'Install offline memerlukan HTTPS atau localhost',saveFailed:'Ada file yang gagal disimpan. Sambungkan internet lalu coba lagi.'},
  'ne-NP': {online:'अनलाइन · इन्टरनेट जोडिएको छ',offline:'अफलाइन · सुरक्षित गरिएको गाइड चल्छ',offlineUnavailable:'अफलाइन · यो डिभाइसमा गाइड सुरक्षित गरिएको छैन',checking:'अफलाइन गाइड तयार हुँदैछ…',saving:'अफलाइन फाइल सुरक्षित हुँदैछ…',ready:'गाइड अफलाइनका लागि सुरक्षित भयो',partial:'केही अफलाइन फाइल सुरक्षित भएनन्',save:'अफलाइन सुरक्षित गर्नुहोस्',install:'एप इन्स्टल गर्नुहोस्',installed:'एप इन्स्टल भयो',lastSaved:'अन्तिम पटक सुरक्षित',notSaved:'यो डिभाइसमा अफलाइन गाइड अझै सुरक्षित गरिएको छैन',installHelp:'छिटो खोल्न गाइडलाई Home Screen मा थप्नुहोस्।',helpTitle:'Home Screen मा थप्नुहोस्',helpIntro:'एपजस्तै प्रयोग गर्नुहोस्। इन्टरनेट नभए पनि सुरक्षित गाइड खुल्छ।',ios:'iPhone / iPad · Safari मा खोल्नुहोस्, Share थिच्नुहोस्, अनि Add to Home Screen छान्नुहोस्।',android:'Android · ब्राउजर मेनु खोलेर Install app वा Add to Home Screen छान्नुहोस्।',close:'बन्द गर्नुहोस्',hint:'अफलाइन मुद्रा दर अनुमान मात्र हो। वास्तविक RM मूल्य र स्टक cashier ले पुष्टि गर्छन्।',update:'एप अपडेट',updateReady:'एप अपडेट तयार छ',updating:'अपडेट लागू हुँदैछ…',offlinePack:'अफलाइन प्याक',notSupported:'अफलाइन इन्स्टल गर्न HTTPS वा localhost चाहिन्छ',saveFailed:'केही फाइल सुरक्षित भएनन्। इन्टरनेट जोडेर फेरि प्रयास गर्नुहोस्।'},
  'my-MM': {online:'အွန်လိုင်း · အင်တာနက် ချိတ်ဆက်ထားသည်',offline:'အော့ဖ်လိုင်း · သိမ်းထားသော လမ်းညွှန်ကို သုံးနိုင်သည်',offlineUnavailable:'အော့ဖ်လိုင်း · ဤစက်တွင် လမ်းညွှန်ကို မသိမ်းရသေးပါ',checking:'အော့ဖ်လိုင်း လမ်းညွှန် ပြင်ဆင်နေသည်…',saving:'အော့ဖ်လိုင်းဖိုင်များ သိမ်းနေသည်…',ready:'အော့ဖ်လိုင်းအတွက် သိမ်းပြီးပါပြီ',partial:'အချို့ဖိုင်များ မသိမ်းနိုင်ခဲ့ပါ',save:'အော့ဖ်လိုင်း သိမ်းရန်',install:'အက်ပ် ထည့်သွင်းရန်',installed:'အက်ပ် ထည့်သွင်းပြီးပါပြီ',lastSaved:'နောက်ဆုံး သိမ်းချိန်',notSaved:'ဤစက်တွင် အော့ဖ်လိုင်းလမ်းညွှန် မသိမ်းရသေးပါ',installHelp:'လွယ်ကူစွာဖွင့်ရန် Home Screen တွင် ထည့်ပါ။',helpTitle:'Home Screen တွင် ထည့်ရန်',helpIntro:'အက်ပ်လို အသုံးပြုနိုင်ပြီး အင်တာနက်မရှိလည်း သိမ်းထားသောလမ်းညွှန်ကို ဖွင့်နိုင်သည်။',ios:'iPhone / iPad · Safari ဖြင့်ဖွင့်၊ Share ကိုနှိပ်ပြီး Add to Home Screen ကိုရွေးပါ။',android:'Android · Browser menu မှ Install app သို့မဟုတ် Add to Home Screen ကိုရွေးပါ။',close:'ပိတ်ရန်',hint:'အော့ဖ်လိုင်း ငွေလဲနှုန်းသည် ခန့်မှန်းချက်သာဖြစ်သည်။ RM စျေးနှင့် stock ကို cashier က အတည်ပြုပါမည်။',update:'အက်ပ် အပ်ဒိတ်',updateReady:'အက်ပ် အပ်ဒိတ် အသင့်ဖြစ်ပါပြီ',updating:'အပ်ဒိတ် ပြုလုပ်နေသည်…',offlinePack:'အော့ဖ်လိုင်းဖိုင်များ',notSupported:'အော့ဖ်လိုင်းထည့်သွင်းရန် HTTPS သို့မဟုတ် localhost လိုအပ်သည်',saveFailed:'ဖိုင်အချို့ မသိမ်းနိုင်ပါ။ အင်တာနက်ပြန်ချိတ်ပြီး ထပ်ကြိုးစားပါ။'},
  'ta-IN': {online:'ஆன்லைன் · இணைப்பு உள்ளது',offline:'ஆஃப்லைன் · சேமித்த வழிகாட்டி கிடைக்கும்',offlineUnavailable:'ஆஃப்லைன் · இந்தச் சாதனத்தில் வழிகாட்டி இன்னும் சேமிக்கப்படவில்லை',checking:'ஆஃப்லைன் வழிகாட்டி தயாராகிறது…',saving:'ஆஃப்லைன் கோப்புகள் சேமிக்கப்படுகின்றன…',ready:'ஆஃப்லைனுக்காக சேமிக்கப்பட்டது',partial:'சில கோப்புகளைச் சேமிக்க முடியவில்லை',save:'ஆஃப்லைனில் சேமி',install:'ஆப்பை நிறுவு',installed:'ஆப் நிறுவப்பட்டது',lastSaved:'கடைசியாக சேமித்தது',notSaved:'இந்த சாதனத்தில் ஆஃப்லைன் வழிகாட்டி இன்னும் சேமிக்கப்படவில்லை',installHelp:'விரைவாகத் திறக்க Home Screen-இல் சேர்க்கவும்.',helpTitle:'Home Screen-இல் சேர்க்கவும்',helpIntro:'ஆப் போலப் பயன்படுத்தலாம். இணையம் இல்லாவிட்டாலும் சேமித்த வழிகாட்டியைத் திறக்கலாம்.',ios:'iPhone / iPad · Safari-இல் திறந்து Share அழுத்தி Add to Home Screen தேர்வு செய்யவும்.',android:'Android · Browser menu-வில் Install app அல்லது Add to Home Screen தேர்வு செய்யவும்.',close:'மூடு',hint:'ஆஃப்லைன் நாணய மதிப்புகள் தோராயமானவை. உண்மையான RM விலை மற்றும் stock-ஐ cashier உறுதி செய்வார்.',update:'ஆப் புதுப்பிப்பு',updateReady:'ஆப் புதுப்பிப்பு தயாராக உள்ளது',updating:'புதுப்பிப்பு செயலில்…',offlinePack:'ஆஃப்லைன் தொகுப்பு',notSupported:'ஆஃப்லைன் நிறுவலுக்கு HTTPS அல்லது localhost தேவை',saveFailed:'சில கோப்புகள் சேமிக்கப்படவில்லை. இணையத்தை இணைத்து மீண்டும் முயற்சிக்கவும்.'},
  'hi-IN': {online:'ऑनलाइन · कनेक्शन उपलब्ध',offline:'ऑफ़लाइन · सेव की हुई गाइड उपलब्ध है',offlineUnavailable:'ऑफ़लाइन · इस डिवाइस पर गाइड अभी सेव नहीं है',checking:'ऑफ़लाइन गाइड तैयार हो रही है…',saving:'ऑफ़लाइन फ़ाइलें सेव हो रही हैं…',ready:'गाइड ऑफ़लाइन के लिए सेव हो गई',partial:'कुछ ऑफ़लाइन फ़ाइलें सेव नहीं हो पाईं',save:'ऑफ़लाइन सेव करें',install:'ऐप इंस्टॉल करें',installed:'ऐप इंस्टॉल हो गया',lastSaved:'आख़िरी बार सेव',notSaved:'इस डिवाइस पर ऑफ़लाइन गाइड अभी सेव नहीं है',installHelp:'जल्दी खोलने के लिए गाइड को Home Screen पर जोड़ें।',helpTitle:'Home Screen पर जोड़ें',helpIntro:'इसे ऐप की तरह इस्तेमाल करें। इंटरनेट न होने पर भी सेव की हुई गाइड खुल सकती है।',ios:'iPhone / iPad · Safari में खोलें, Share दबाएँ, फिर Add to Home Screen चुनें।',android:'Android · ब्राउज़र मेन्यू खोलें और Install app या Add to Home Screen चुनें।',close:'बंद करें',hint:'ऑफ़लाइन currency estimate सिर्फ़ अंदाज़ा है। असली RM कीमत और stock cashier confirm करेंगे।',update:'ऐप अपडेट',updateReady:'ऐप अपडेट तैयार है',updating:'अपडेट लागू हो रहा है…',offlinePack:'ऑफ़लाइन पैक',notSupported:'ऑफ़लाइन इंस्टॉल के लिए HTTPS या localhost चाहिए',saveFailed:'कुछ फ़ाइलें सेव नहीं हुईं। इंटरनेट जोड़कर फिर कोशिश करें।'},
  'ur-PK': {online:'آن لائن · کنکشن موجود ہے',offline:'آف لائن · محفوظ کی گئی گائیڈ دستیاب ہے',offlineUnavailable:'آف لائن · اس ڈیوائس پر گائیڈ ابھی محفوظ نہیں ہوئی',checking:'آف لائن گائیڈ تیار ہو رہی ہے…',saving:'آف لائن فائلیں محفوظ ہو رہی ہیں…',ready:'گائیڈ آف لائن استعمال کے لیے محفوظ ہو گئی',partial:'کچھ آف لائن فائلیں محفوظ نہیں ہو سکیں',save:'آف لائن محفوظ کریں',install:'ایپ انسٹال کریں',installed:'ایپ انسٹال ہو گئی',lastSaved:'آخری بار محفوظ',notSaved:'اس ڈیوائس پر آف لائن گائیڈ ابھی محفوظ نہیں ہوئی',installHelp:'جلدی کھولنے کے لیے گائیڈ کو Home Screen پر شامل کریں۔',helpTitle:'Home Screen پر شامل کریں',helpIntro:'اسے ایپ کی طرح استعمال کریں۔ انٹرنیٹ نہ ہو تب بھی محفوظ گائیڈ کھل سکتی ہے۔',ios:'iPhone / iPad · Safari میں کھولیں، Share دبائیں، پھر Add to Home Screen منتخب کریں۔',android:'Android · براؤزر مینو کھولیں اور Install app یا Add to Home Screen منتخب کریں۔',close:'بند کریں',hint:'آف لائن کرنسی صرف اندازہ ہے۔ اصل RM قیمت اور اسٹاک cashier تصدیق کرے گا۔',update:'ایپ اپ ڈیٹ',updateReady:'ایپ اپ ڈیٹ تیار ہے',updating:'اپ ڈیٹ لاگو ہو رہی ہے…',offlinePack:'آف لائن پیک',notSupported:'آف لائن انسٹال کے لیے HTTPS یا localhost ضروری ہے',saveFailed:'کچھ فائلیں محفوظ نہیں ہوئیں۔ انٹرنیٹ سے جڑ کر دوبارہ کوشش کریں۔'},
  'fil-PH': {online:'Online · may connection',offline:'Offline · puwede pa rin ang saved guide',offlineUnavailable:'Offline · hindi pa naka-save ang guide sa device na ito',checking:'Inihahanda ang offline guide…',saving:'Sine-save ang offline files…',ready:'Saved na ang guide para offline',partial:'May ilang offline file na hindi na-save',save:'Save for offline',install:'Install app',installed:'Installed na ang app',lastSaved:'Last saved',notSaved:'Hindi pa naka-save sa device na ito ang offline guide',installHelp:'Idagdag sa Home Screen para mas mabilis buksan.',helpTitle:'Add to Home Screen',helpIntro:'Parang app ang dating nito. Mabubuksan pa rin ang saved guide kahit walang internet.',ios:'iPhone / iPad · Buksan sa Safari, tap Share, then piliin ang Add to Home Screen.',android:'Android · Buksan ang browser menu, piliin ang Install app o Add to Home Screen.',close:'Close',hint:'Estimate lang ang offline currency. Cashier ang magko-confirm ng current RM price at stock.',update:'Update app',updateReady:'Ready na ang app update',updating:'Ina-apply ang update…',offlinePack:'Offline pack',notSupported:'Kailangan ng HTTPS o localhost para sa offline install',saveFailed:'May file na hindi na-save. Kumonekta sa internet at subukan ulit.'},
  'th-TH': {online:'ออนไลน์ · เชื่อมต่อแล้ว',offline:'ออฟไลน์ · ยังใช้คู่มือที่บันทึกไว้ได้',offlineUnavailable:'ออฟไลน์ · ยังไม่ได้บันทึกคู่มือไว้ในอุปกรณ์นี้',checking:'กำลังเตรียมคู่มือออฟไลน์…',saving:'กำลังบันทึกไฟล์ออฟไลน์…',ready:'บันทึกคู่มือไว้ใช้ออฟไลน์แล้ว',partial:'บันทึกไฟล์ออฟไลน์ได้ไม่ครบ',save:'บันทึกใช้ออฟไลน์',install:'ติดตั้งแอป',installed:'ติดตั้งแอปแล้ว',lastSaved:'บันทึกล่าสุด',notSaved:'ยังไม่ได้บันทึกคู่มือออฟไลน์ในอุปกรณ์นี้',installHelp:'เพิ่มไปยังหน้าจอหลักเพื่อเปิดใช้งานได้รวดเร็ว',helpTitle:'เพิ่มไปยังหน้าจอหลัก',helpIntro:'ใช้งานได้เหมือนแอป และเปิดคู่มือที่บันทึกไว้ได้แม้ไม่มีอินเทอร์เน็ต',ios:'iPhone / iPad · เปิดใน Safari แตะ Share แล้วเลือก Add to Home Screen',android:'Android · เปิดเมนูเบราว์เซอร์ แล้วเลือก Install app หรือ Add to Home Screen',close:'ปิด',hint:'อัตราแลกเปลี่ยนออฟไลน์เป็นเพียงค่าประมาณ แคชเชียร์ยืนยันราคา RM และสต็อกจริง',update:'อัปเดตแอป',updateReady:'มีอัปเดตแอปพร้อมใช้งาน',updating:'กำลังใช้การอัปเดต…',offlinePack:'ชุดข้อมูลออฟไลน์',notSupported:'การติดตั้งออฟไลน์ต้องใช้ HTTPS หรือ localhost',saveFailed:'บันทึกบางไฟล์ไม่สำเร็จ เชื่อมต่ออินเทอร์เน็ตแล้วลองอีกครั้ง'},
  'vi-VN': {online:'Trực tuyến · đã có kết nối',offline:'Ngoại tuyến · vẫn dùng được hướng dẫn đã lưu',offlineUnavailable:'Ngoại tuyến · hướng dẫn chưa được lưu trên thiết bị này',checking:'Đang chuẩn bị hướng dẫn ngoại tuyến…',saving:'Đang lưu tệp ngoại tuyến…',ready:'Đã lưu hướng dẫn để dùng ngoại tuyến',partial:'Chưa lưu được một số tệp ngoại tuyến',save:'Lưu để dùng ngoại tuyến',install:'Cài đặt ứng dụng',installed:'Đã cài đặt ứng dụng',lastSaved:'Lưu lần cuối',notSaved:'Thiết bị này chưa lưu hướng dẫn ngoại tuyến',installHelp:'Thêm vào Màn hình chính để mở nhanh hơn.',helpTitle:'Thêm vào Màn hình chính',helpIntro:'Dùng như một ứng dụng. Hướng dẫn đã lưu vẫn mở được khi mất mạng.',ios:'iPhone / iPad · Mở bằng Safari, nhấn Chia sẻ rồi chọn Add to Home Screen.',android:'Android · Mở menu trình duyệt rồi chọn Install app hoặc Add to Home Screen.',close:'Đóng',hint:'Tỷ giá ngoại tuyến chỉ là ước tính. Thu ngân xác nhận giá RM và tồn kho hiện tại.',update:'Cập nhật ứng dụng',updateReady:'Đã có bản cập nhật ứng dụng',updating:'Đang áp dụng cập nhật…',offlinePack:'Gói ngoại tuyến',notSupported:'Cài đặt ngoại tuyến cần HTTPS hoặc localhost',saveFailed:'Chưa lưu được một số tệp. Hãy kết nối mạng rồi thử lại.'},
  'si-LK': {online:'Online · සම්බන්ධතාව ඇත',offline:'Offline · save කළ guide එක භාවිතා කළ හැක',offlineUnavailable:'Offline · guide එක මේ device එකට තවම save කරලා නැහැ',checking:'Offline guide එක සූදානම් කරමින්…',saving:'Offline files save කරමින්…',ready:'Offline සඳහා guide එක save කළා',partial:'සමහර offline files save කළ නොහැකි වුණා',save:'Offline save කරන්න',install:'App install කරන්න',installed:'App install කළා',lastSaved:'අවසන් වරට save කළේ',notSaved:'මෙම device එකේ offline guide තවම save කර නැහැ',installHelp:'ඉක්මනින් open කරන්න Home Screen එකට එකතු කරන්න.',helpTitle:'Home Screen එකට එකතු කරන්න',helpIntro:'App එකක් වගේ භාවිතා කරන්න. Internet නැති වෙලාවටත් save කළ guide එක open කළ හැක.',ios:'iPhone / iPad · Safari එකෙන් open කර Share ඔබා Add to Home Screen තෝරන්න.',android:'Android · Browser menu එකෙන් Install app හෝ Add to Home Screen තෝරන්න.',close:'Close',hint:'Offline currency estimate එකක් පමණයි. ඇත්ත RM price සහ stock cashier තහවුරු කරයි.',update:'App update',updateReady:'App update එක සූදානම්',updating:'Update එක යොදමින්…',offlinePack:'Offline pack',notSupported:'Offline install සඳහා HTTPS හෝ localhost අවශ්‍යයි',saveFailed:'සමහර files save වුණේ නැහැ. Internet connect කර නැවත උත්සාහ කරන්න.'},
  'km-KH': {online:'អនឡាញ · មានការតភ្ជាប់',offline:'ក្រៅបណ្តាញ · អាចប្រើមគ្គុទ្ទេសក៍ដែលបានរក្សាទុក',offlineUnavailable:'ក្រៅបណ្តាញ · មគ្គុទ្ទេសក៍មិនទាន់បានរក្សាទុកក្នុងឧបករណ៍នេះទេ',checking:'កំពុងរៀបចំមគ្គុទ្ទេសក៍ក្រៅបណ្តាញ…',saving:'កំពុងរក្សាទុកឯកសារក្រៅបណ្តាញ…',ready:'បានរក្សាទុកសម្រាប់ប្រើក្រៅបណ្តាញ',partial:'មិនអាចរក្សាទុកឯកសារខ្លះបានទេ',save:'រក្សាទុកក្រៅបណ្តាញ',install:'ដំឡើងកម្មវិធី',installed:'បានដំឡើងកម្មវិធី',lastSaved:'បានរក្សាទុកចុងក្រោយ',notSaved:'មិនទាន់បានរក្សាទុកមគ្គុទ្ទេសក៍ក្រៅបណ្តាញក្នុងឧបករណ៍នេះទេ',installHelp:'បន្ថែមទៅ Home Screen ដើម្បីបើកបានលឿន។',helpTitle:'បន្ថែមទៅ Home Screen',helpIntro:'ប្រើដូចកម្មវិធី។ អាចបើកមគ្គុទ្ទេសក៍ដែលបានរក្សាទុក ទោះគ្មានអ៊ីនធឺណិតក៏ដោយ។',ios:'iPhone / iPad · បើកក្នុង Safari ចុច Share រួចជ្រើស Add to Home Screen។',android:'Android · បើកម៉ឺនុយកម្មវិធីរុករក រួចជ្រើស Install app ឬ Add to Home Screen។',close:'បិទ',hint:'អត្រាប្តូរប្រាក់ក្រៅបណ្តាញគ្រាន់តែជាការប៉ាន់ស្មាន។ អ្នកគិតលុយបញ្ជាក់តម្លៃ RM និងស្តុកពិត។',update:'ធ្វើបច្ចុប្បន្នភាពកម្មវិធី',updateReady:'មានបច្ចុប្បន្នភាពកម្មវិធីរួចរាល់',updating:'កំពុងអនុវត្តបច្ចុប្បន្នភាព…',offlinePack:'កញ្ចប់ក្រៅបណ្តាញ',notSupported:'ការដំឡើងក្រៅបណ្តាញត្រូវការ HTTPS ឬ localhost',saveFailed:'ឯកសារខ្លះរក្សាទុកមិនបាន។ សូមភ្ជាប់អ៊ីនធឺណិត ហើយសាកល្បងម្តងទៀត។'}
};

COPY.fr = {online:'En ligne · connexion disponible',offline:'Hors ligne · guide enregistré disponible',offlineUnavailable:'Hors ligne · le guide n’est pas encore enregistré sur cet appareil',checking:'Préparation du guide hors ligne…',saving:'Enregistrement des fichiers hors ligne…',ready:'Guide enregistré pour une utilisation hors ligne',partial:'Certains fichiers hors ligne n’ont pas pu être enregistrés',save:'Enregistrer pour une utilisation hors ligne',install:'Installer l’application',installed:'Application installée',lastSaved:'Dernier enregistrement',notSaved:'Le guide hors ligne n’est pas encore enregistré sur cet appareil',installHelp:'Installez ou ajoutez ce guide à votre écran d’accueil pour y accéder rapidement.',helpTitle:'Ajouter à l’écran d’accueil',helpIntro:'Utilisez ce guide comme une application. Après son enregistrement, il reste accessible sans connexion.',ios:'iPhone / iPad · Ouvrez dans Safari, touchez Partager, puis Ajouter à l’écran d’accueil.',android:'Android · Ouvrez le menu du navigateur et choisissez Installer l’application ou Ajouter à l’écran d’accueil.',close:'Fermer',hint:'Les conversions hors ligne peuvent être obsolètes. La caisse confirme le prix RM et le stock actuels.',update:'Mettre à jour l’application',updateReady:'Une mise à jour est prête',updating:'Mise à jour en cours…',offlinePack:'Contenu hors ligne',notSupported:'L’installation hors ligne nécessite HTTPS ou localhost',saveFailed:'Certains fichiers n’ont pas pu être enregistrés. Reconnectez-vous et réessayez.'};
COPY.ar = {online:'متصل · الاتصال متاح',offline:'دون اتصال · الدليل المحفوظ متاح',offlineUnavailable:'دون اتصال · لم يُحفظ الدليل على هذا الجهاز بعد',checking:'جارٍ إعداد الدليل للاستخدام دون اتصال…',saving:'جارٍ حفظ الملفات للاستخدام دون اتصال…',ready:'حُفظ الدليل للاستخدام دون اتصال',partial:'تعذر حفظ بعض الملفات',save:'حفظ للاستخدام دون اتصال',install:'تثبيت التطبيق',installed:'تم تثبيت التطبيق',lastSaved:'آخر حفظ',notSaved:'لم يُحفظ الدليل على هذا الجهاز بعد',installHelp:'ثبّت الدليل أو أضفه إلى الشاشة الرئيسية للوصول إليه بسرعة.',helpTitle:'إضافة إلى الشاشة الرئيسية',helpIntro:'استخدم هذا الدليل كتطبيق. بعد حفظه، يمكنك فتحه دون اتصال بالإنترنت.',ios:'iPhone / iPad · افتح الصفحة في Safari، واضغط مشاركة، ثم اختر إضافة إلى الشاشة الرئيسية.',android:'Android · افتح قائمة المتصفح واختر تثبيت التطبيق أو الإضافة إلى الشاشة الرئيسية.',close:'إغلاق',hint:'قد تكون تقديرات العملات دون اتصال قديمة. يؤكد موظف الصندوق سعر RM والمخزون الحاليين.',update:'تحديث التطبيق',updateReady:'يتوفر تحديث للتطبيق',updating:'جارٍ تطبيق التحديث…',offlinePack:'حزمة دون اتصال',notSupported:'يتطلب التثبيت دون اتصال HTTPS أو localhost',saveFailed:'تعذر حفظ بعض الملفات. أعد الاتصال وحاول مجددًا.'};

const $ = (id) => document.getElementById(id);
const bar = $('offlineCompanionBar');
const statusEl = $('offlineCompanionStatus');
const metaEl = $('offlineCompanionMeta');
const hintEl = $('offlineCompanionHint');
const saveButton = $('offlineSaveButton');
const installButton = $('offlineInstallButton');
const updateButton = $('offlineUpdateButton');
const helpDialog = $('offlineHelpDialog');
let deferredInstallPrompt = null;
let registration = null;
let lastSavedAt = null;
let lastOfflineReady = false;
let currentLocale = document.getElementById('languageSelect')?.value || document.documentElement.lang || 'en';
let appIsInstalled = false;
let controllerBeforeRegistration = Boolean(navigator.serviceWorker?.controller);
let updateReloadPending = false;

function copy() { return COPY[currentLocale] || COPY.en; }
function setText(id, value) { const el = $(id); if (el && value) el.textContent = value; }
function localTime(timestamp) {
  if (!timestamp || !Number.isFinite(Number(timestamp))) return '';
  try { return new Intl.DateTimeFormat(currentLocale, { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(Number(timestamp))); }
  catch { return new Date(Number(timestamp)).toLocaleString(); }
}
function setState(state, detail = '') {
  if (!bar) return;
  bar.dataset.state = state;
  const c = copy();
  const label = state === 'online' ? c.online : state === 'offline' ? c.offline : state === 'offline-unavailable' ? c.offlineUnavailable : state === 'saving' ? c.saving : state === 'partial' ? c.partial : state === 'ready' ? c.ready : state === 'unsupported' ? c.notSupported : c.checking;
  statusEl.textContent = label;
  if (detail) metaEl.textContent = detail;
  else if (lastSavedAt) metaEl.textContent = `${c.lastSaved}: ${localTime(lastSavedAt)}${state === 'offline' ? ` · ${c.offlinePack}` : ''}`;
  else metaEl.textContent = c.notSaved;
}
function refreshCopy() {
  const c = copy();
  hintEl.textContent = c.hint;
  saveButton.textContent = c.save;
  installButton.textContent = appIsInstalled ? c.installed : c.install;
  updateButton.textContent = c.update;
  setText('offlineHelpTitle', c.helpTitle);
  setText('offlineHelpIntro', c.helpIntro);
  setText('offlineHelpIOS', c.ios);
  setText('offlineHelpAndroid', c.android);
  setText('offlineHelpClose', c.close);
  if (appIsInstalled) installButton.hidden = true;
}
function syncNetworkState() {
  if (!navigator.onLine) setState(lastOfflineReady ? 'offline' : 'offline-unavailable', lastOfflineReady ? '' : copy().notSaved);
  else if (lastSavedAt) setState('online');
  else setState('online', copy().notSaved);
}
function prettyBytes(bytes) {
  if (!Number.isFinite(bytes) || bytes <= 0) return '';
  return bytes < 1048576 ? `${Math.round(bytes / 1024)} KB` : `${(bytes / 1048576).toFixed(1)} MB`;
}
async function askWorkerStatus() {
  const worker = navigator.serviceWorker?.controller;
  if (worker) worker.postMessage({ type: 'GET_OFFLINE_STATUS' });
}
function showHelp() {
  refreshCopy();
  if (helpDialog?.showModal) helpDialog.showModal();
  else helpDialog?.removeAttribute('hidden');
}
async function prepareOffline() {
  if (!registration || !navigator.serviceWorker?.controller) {
    setState('unsupported');
    return;
  }
  saveButton.disabled = true;
  setState('saving');
  const persist = navigator.storage?.persist ? await navigator.storage.persist().catch(() => false) : false;
  metaEl.textContent = persist ? 'Device storage protection enabled' : 'Saving to this browser’s available storage';
  navigator.serviceWorker.controller.postMessage({ type: 'PREPARE_OFFLINE' });
}
async function installApp() {
  if (deferredInstallPrompt) {
    try {
      deferredInstallPrompt.prompt();
      const choice = await deferredInstallPrompt.userChoice;
      if (choice?.outcome === 'accepted') installButton.textContent = copy().installed;
    } catch { showHelp(); }
    deferredInstallPrompt = null;
    return;
  }
  showHelp();
}
function setUpdateReady() {
  updateButton.hidden = !(registration?.waiting && navigator.serviceWorker?.controller);
  if (registration?.waiting && navigator.serviceWorker?.controller) {
    metaEl.textContent = copy().updateReady;
  }
}
function messageFromWorker(event) {
  const data = event.data || {};
  if (data.type === 'OFFLINE_STATUS') {
    lastSavedAt = data.lastSavedAt || lastSavedAt;
    lastOfflineReady = Boolean(data.ready);
    bar.dataset.saved = String(lastOfflineReady);
    saveButton.hidden = lastOfflineReady;
    saveButton.disabled = lastOfflineReady;
    const detail = data.cachedCount != null
      ? `${copy().offlinePack}: ${data.cachedCount}/${data.totalCount || data.cachedCount} · ${prettyBytes(data.bytes || 0)}`
      : '';
    if (data.partial) setState('partial', detail || copy().saveFailed);
    else if (data.ready) setState(navigator.onLine ? 'online' : 'offline', `${copy().lastSaved}: ${localTime(lastSavedAt)}${detail ? ` · ${detail}` : ''}`);
    else if (!navigator.onLine) setState('offline-unavailable', copy().notSaved);
    else setState('online', copy().notSaved);
  }
  if (data.type === 'OFFLINE_PROGRESS') {
    bar.dataset.saved = 'false';
    saveButton.hidden = false;
    setState('saving', `${copy().saving} ${data.completed}/${data.total} · ${prettyBytes(data.bytes || 0)}`);
  }
  if (data.type === 'OFFLINE_READY') {
    lastSavedAt = data.lastSavedAt || Date.now();
    lastOfflineReady = !data.failed?.length && Number(data.cachedCount) === Number(data.totalCount);
    bar.dataset.saved = String(lastOfflineReady);
    saveButton.hidden = lastOfflineReady;
    setState(data.failed?.length || !lastOfflineReady ? 'partial' : 'ready', `${copy().lastSaved}: ${localTime(lastSavedAt)} · ${data.cachedCount}/${data.totalCount} · ${prettyBytes(data.bytes || 0)}`);
    saveButton.disabled = false;
  }
  if (data.type === 'OFFLINE_ERROR') {
    lastOfflineReady = false;
    bar.dataset.saved = 'false';
    saveButton.hidden = false;
    saveButton.disabled = false;
    setState('partial', copy().saveFailed);
  }
}

if (bar && 'serviceWorker' in navigator && (location.protocol === 'https:' || ['localhost','127.0.0.1','[::1]'].includes(location.hostname))) {
  setState('checking');
  navigator.serviceWorker.addEventListener('message', messageFromWorker);
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    setUpdateReady();
    if (updateReloadPending) location.reload();
    else askWorkerStatus();
  });
  window.addEventListener('online', syncNetworkState);
  window.addEventListener('offline', syncNetworkState);
  window.addEventListener('beforeinstallprompt', (event) => {
    event.preventDefault();
    deferredInstallPrompt = event;
    installButton.hidden = false;
  });
  window.addEventListener('appinstalled', () => {
    appIsInstalled = true;
    installButton.hidden = true;
    refreshCopy();
  });
  document.getElementById('languageSelect')?.addEventListener('change', (event) => {
    currentLocale = event.target.value || 'en';
    refreshCopy();
    syncNetworkState();
  });
  window.addEventListener('companion:locale', (event) => {
    currentLocale = event.detail || currentLocale;
    refreshCopy();
    syncNetworkState();
  });
  $('offlineSaveButton')?.addEventListener('click', () => void prepareOffline());
  installButton?.addEventListener('click', () => void installApp());
  updateButton?.addEventListener('click', () => {
    if (!registration?.waiting) return;
    updateReloadPending = true;
    updateButton.disabled = true;
    metaEl.textContent = copy().updating;
    registration.waiting.postMessage({ type: 'SKIP_WAITING' });
  });
  $('offlineHelpClose')?.addEventListener('click', () => helpDialog?.close());
  helpDialog?.addEventListener('click', (event) => { if (event.target === helpDialog) helpDialog.close(); });
  document.addEventListener('visibilitychange', () => { if (!document.hidden) askWorkerStatus(); });

  navigator.serviceWorker.register('./service-worker.js?v=v2.6.0-phase1b-global-hierarchy-46', { scope: './', updateViaCache: 'none' })
    .then(async (reg) => {
      registration = reg;
      registration.addEventListener('updatefound', () => {
        const installing = registration.installing;
        installing?.addEventListener('statechange', () => {
          if (installing.state === 'installed' && navigator.serviceWorker.controller) setUpdateReady();
        });
      });
      if (registration.waiting && navigator.serviceWorker.controller) setUpdateReady();
      await navigator.serviceWorker.ready;
      askWorkerStatus();
      if (navigator.onLine) registration.update().catch(() => {});
      if (window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true) {
        appIsInstalled = true;
        installButton.hidden = true;
      }
      refreshCopy();
      syncNetworkState();
    })
    .catch(() => setState('unsupported'));
} else if (bar) {
  setState('unsupported');
  saveButton.disabled = true;
  installButton.disabled = true;
}
