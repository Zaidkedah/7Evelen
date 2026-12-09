import { AMBIENT_TRACKS, AMBIENT_TRACK_BY_LOCALE } from './ambient-playlist.js?v=v260-ambient-opus-6';

const copy = {
  en: { dock: 'Ambient', eyebrow: 'A LITTLE BACKGROUND VIBE', title: 'Ambient playlist', empty: 'Your store ambience playlist will appear here.', later: 'Playlist coming soon — ambient audio will be added in a future update.', foot: 'Audio starts only when you press play.', play: 'Play', pause: 'Pause', close: 'Close playlist', playing: 'Now playing', unavailable: 'This track could not be played on this device.', prev: 'Previous track', next: 'Next track' },
  'ms-MY': { dock: 'Muzik latar', eyebrow: 'SUASANA TENANG DI KEDAI', title: 'Senarai main muzik latar', empty: 'Muzik suasana kedai akan dipaparkan di sini.', later: 'Akan datang — muzik latar akan ditambah dalam kemas kini akan datang.', foot: 'Audio hanya bermula apabila anda menekan Main.', play: 'Main', pause: 'Jeda', close: 'Tutup senarai main', playing: 'Sedang dimainkan', unavailable: 'Lagu ini tidak dapat dimainkan pada peranti ini.', prev: 'Lagu sebelumnya', next: 'Lagu seterusnya' },
  'zh-CN': { dock: '背景音乐', eyebrow: '轻松一点的氛围', title: '环境音乐播放列表', empty: '店内氛围音乐会显示在这里。', later: '敬请期待 — 背景音乐会在之后的版本加入。', foot: '点击播放后才会开始播放。', play: '播放', pause: '暂停', close: '关闭播放列表', playing: '正在播放', unavailable: '这首音乐无法在此设备播放。', prev: '上一首', next: '下一首' },
  'zh-TW': { dock: '背景音樂', eyebrow: '輕鬆一點的氛圍', title: '環境音樂播放清單', empty: '店內氛圍音樂會顯示在這裡。', later: '敬請期待 — 背景音樂會在之後的版本加入。', foot: '點擊播放後才會開始播放。', play: '播放', pause: '暫停', close: '關閉播放清單', playing: '正在播放', unavailable: '這首音樂無法在此裝置播放。', prev: '上一首', next: '下一首' },
  ja: { dock: 'BGM', eyebrow: 'お店でひと息', title: 'アンビエントプレイリスト', empty: '店内BGMはここに表示されます。', later: '準備中です。アンビエント音源は今後のアップデートで追加します。', foot: '再生ボタンを押すと音が流れます。', play: '再生', pause: '一時停止', close: 'プレイリストを閉じる', playing: '再生中', unavailable: 'この端末では再生できませんでした。', prev: '前の曲', next: '次の曲' },
  ko: { dock: '배경 음악', eyebrow: '편안한 매장 분위기', title: '앰비언트 플레이리스트', empty: '매장 배경 음악이 여기에 표시돼요.', later: '준비 중이에요. 앰비언트 음악은 다음 업데이트에서 추가할게요.', foot: '재생 버튼을 눌러야 음악이 시작돼요.', play: '재생', pause: '일시정지', close: '플레이리스트 닫기', playing: '재생 중', unavailable: '이 기기에서는 재생할 수 없어요.', prev: '이전 트랙', next: '다음 트랙' },
  'bn-BD': { dock: 'পটভূমির সুর', eyebrow: 'দোকানে হালকা সুর', title: 'দোকানের সুরের প্লেলিস্ট', empty: 'দোকানের পরিবেশের গান এখানে দেখা যাবে।', later: 'শিগগিরই আসছে — ভবিষ্যতের আপডেটে পটভূমির সুর যোগ করা হবে।', foot: 'আপনি প্লে চাপলেই শুধু অডিও শুরু হবে।', play: 'চালান', pause: 'বিরতি', close: 'প্লেলিস্ট বন্ধ করুন', playing: 'এখন চলছে', unavailable: 'এই ডিভাইসে ট্র্যাকটি চালানো যায়নি।', prev: 'আগের ট্র্যাক', next: 'পরের ট্র্যাক' },
  'id-ID': { dock: 'Musik latar', eyebrow: 'SUASANA SANTAI DI TOKO', title: 'Daftar putar musik suasana', empty: 'Musik suasana toko akan muncul di sini.', later: 'Segera hadir — musik latar akan ditambahkan pada pembaruan mendatang.', foot: 'Audio hanya mulai setelah Anda menekan putar.', play: 'Putar', pause: 'Jeda', close: 'Tutup daftar putar', playing: 'Sedang diputar', unavailable: 'Lagu ini tidak dapat diputar di perangkat ini.', prev: 'Lagu sebelumnya', next: 'Lagu berikutnya' },
  'ne-NP': { dock: 'पृष्ठभूमि सङ्गीत', eyebrow: 'पसलको शान्त वातावरण', title: 'पृष्ठभूमि सङ्गीतको सूची', empty: 'पसलको पृष्ठभूमि सङ्गीत यहाँ देखिनेछ।', later: 'चाँडै आउँदैछ — आगामी अपडेटमा पृष्ठभूमि सङ्गीत थपिनेछ।', foot: 'तपाईंले प्ले थिचेपछि मात्र सङ्गीत सुरु हुन्छ।', play: 'चलाउनुहोस्', pause: 'रोक्नुहोस्', close: 'सङ्गीत सूची बन्द गर्नुहोस्', playing: 'अहिले बज्दैछ', unavailable: 'यो उपकरणमा यो ट्र्याक बजाउन सकिएन।', prev: 'अघिल्लो ट्र्याक', next: 'अर्को ट्र्याक' },
  'my-MM': { dock: 'နောက်ခံတေးဂီတ', eyebrow: 'ဆိုင်အတွင်း အေးချမ်းတဲ့တေးသံ', title: 'နောက်ခံတေးဂီတစာရင်း', empty: 'ဆိုင်ရဲ့ နောက်ခံတေးဂီတကို ဒီနေရာမှာ ပြသပါမယ်။', later: 'မကြာမီလာမည် — နောက်ခံတေးဂီတကို နောင်အပ်ဒိတ်တွင် ထည့်သွင်းပါမည်။', foot: 'Play ကိုနှိပ်မှသာ အသံစတင်ပါမယ်။', play: 'ဖွင့်ရန်', pause: 'ခဏရပ်ရန်', close: 'တေးဂီတစာရင်းကို ပိတ်ရန်', playing: 'ဖွင့်နေသည်', unavailable: 'ဤစက်တွင် ဤသီချင်းကို ဖွင့်၍မရပါ။', prev: 'ယခင်သီချင်း', next: 'နောက်သီချင်း' },
  'ta-IN': { dock: 'பின்னணி இசை', eyebrow: 'கடையில் இனிய இசை', title: 'பின்னணி இசைப் பட்டியல்', empty: 'கடையின் பின்னணி இசை இங்கே தோன்றும்.', later: 'விரைவில் — அடுத்த புதுப்பிப்பில் பின்னணி இசை சேர்க்கப்படும்.', foot: 'நீங்கள் Play அழுத்திய பிறகே இசை தொடங்கும்.', play: 'இயக்கு', pause: 'இடைநிறுத்து', close: 'இசைப் பட்டியலை மூடு', playing: 'இப்போது ஒலிக்கிறது', unavailable: 'இந்தச் சாதனத்தில் இந்தப் பாடலை இயக்க முடியவில்லை.', prev: 'முந்தைய பாடல்', next: 'அடுத்த பாடல்' },
  'hi-IN': { dock: 'पृष्ठभूमि संगीत', eyebrow: 'दुकान का सुकून भरा माहौल', title: 'पृष्ठभूमि संगीत की सूची', empty: 'दुकान का पृष्ठभूमि संगीत यहाँ दिखाई देगा।', later: 'जल्द आ रहा है — अगले अपडेट में पृष्ठभूमि संगीत जोड़ा जाएगा।', foot: 'आपके Play दबाने पर ही ऑडियो शुरू होगा।', play: 'चलाएँ', pause: 'रोकें', close: 'संगीत सूची बंद करें', playing: 'अभी चल रहा है', unavailable: 'यह ट्रैक इस डिवाइस पर नहीं चल पाया।', prev: 'पिछला ट्रैक', next: 'अगला ट्रैक' },
  'ur-PK': { dock: 'پس منظر کی موسیقی', eyebrow: 'دکان میں پُرسکون ماحول', title: 'پس منظر کی موسیقی کی فہرست', empty: 'دکان کی پس منظر کی موسیقی یہاں دکھائی جائے گی۔', later: 'جلد آ رہا ہے — پس منظر کی موسیقی آئندہ اپ ڈیٹ میں شامل کی جائے گی۔', foot: 'آڈیو صرف پلے دبانے پر شروع ہوگی۔', play: 'چلائیں', pause: 'روکیں', close: 'موسیقی کی فہرست بند کریں', playing: 'اب چل رہا ہے', unavailable: 'یہ ٹریک اس ڈیوائس پر نہیں چل سکا۔', prev: 'پچھلا ٹریک', next: 'اگلا ٹریک' },
  'fil-PH': { dock: 'Musika sa background', eyebrow: 'RELAX NA TUNOG SA STORE', title: 'Playlist ng background music', empty: 'Dito lalabas ang pamparelaks na musika ng store.', later: 'Abangan — idadagdag ang background music sa susunod na update.', foot: 'Magsisimula lang ang audio kapag pinindot mo ang play.', play: 'I-play', pause: 'I-pause', close: 'Isara ang playlist', playing: 'Kasalukuyang tumutugtog', unavailable: 'Hindi ma-play ang track na ito sa device na ito.', prev: 'Nakaraang track', next: 'Susunod na track' },
  'th-TH': { dock: 'เพลงบรรยากาศ', eyebrow: 'เติมบรรยากาศสบาย ๆ ในร้าน', title: 'เพลย์ลิสต์เพลงบรรยากาศ', empty: 'เพลงบรรยากาศของร้านจะแสดงที่นี่', later: 'เร็ว ๆ นี้ — จะเพิ่มเพลงบรรยากาศในการอัปเดตครั้งถัดไป', foot: 'เสียงจะเริ่มเล่นเมื่อคุณกดเล่นเท่านั้น', play: 'เล่น', pause: 'หยุดชั่วคราว', close: 'ปิดเพลย์ลิสต์', playing: 'กำลังเล่น', unavailable: 'ไม่สามารถเล่นแทร็กนี้บนอุปกรณ์นี้ได้', prev: 'แทร็กก่อนหน้า', next: 'แทร็กถัดไป' },
  'vi-VN': { dock: 'Nhạc nền', eyebrow: 'GIAI ĐIỆU THƯ GIÃN TẠI CỬA HÀNG', title: 'Danh sách nhạc nền', empty: 'Nhạc nền của cửa hàng sẽ hiển thị ở đây.', later: 'Sắp có — nhạc nền sẽ được bổ sung trong bản cập nhật sắp tới.', foot: 'Âm thanh chỉ phát khi bạn nhấn nút phát.', play: 'Phát', pause: 'Tạm dừng', close: 'Đóng danh sách nhạc', playing: 'Đang phát', unavailable: 'Không thể phát bản nhạc này trên thiết bị này.', prev: 'Bản trước', next: 'Bản tiếp theo' },
  'si-LK': { dock: 'පසුබිම් සංගීතය', eyebrow: 'වෙළඳසැලේ සන්සුන් සංගීතය', title: 'පසුබිම් සංගීත ලැයිස්තුව', empty: 'වෙළඳසැලේ පසුබිම් සංගීතය මෙහි පෙන්වනු ඇත.', later: 'ළඟදීම — ඉදිරි යාවත්කාලීනයකදී පසුබිම් සංගීතය එක් කරනු ඇත.', foot: 'ඔබ Play බොත්තම එබූ විට පමණක් සංගීතය ආරම්භ වේ.', play: 'වාදනය කරන්න', pause: 'විරාම කරන්න', close: 'සංගීත ලැයිස්තුව වසන්න', playing: 'දැන් වාදනය වෙයි', unavailable: 'මෙම උපාංගයෙන් මෙම ගීතය වාදනය කළ නොහැකිය.', prev: 'පෙර ගීතය', next: 'ඊළඟ ගීතය' },
  'km-KH': { dock: 'ភ្លេងបរិយាកាស', eyebrow: 'បរិយាកាសសម្រាកក្នុងហាង', title: 'បញ្ជីចាក់ភ្លេងបរិយាកាស', empty: 'បទភ្លេងបរិយាកាសរបស់ហាងនឹងបង្ហាញនៅទីនេះ។', later: 'នឹងមានក្នុងពេលឆាប់ៗ — ភ្លេងនឹងត្រូវបានបន្ថែមក្នុងការអាប់ដេតបន្ទាប់។', foot: 'សំឡេងនឹងចាប់ផ្ដើមតែពេលអ្នកចុចចាក់ប៉ុណ្ណោះ។', play: 'ចាក់', pause: 'ផ្អាក', close: 'បិទបញ្ជីចាក់', playing: 'កំពុងចាក់', unavailable: 'មិនអាចចាក់បទនេះនៅលើឧបករណ៍នេះបានទេ។', prev: 'បទមុន', next: 'បទបន្ទាប់' },
};

copy.fr = {dock:'Musique',eyebrow:'UNE AMBIANCE DOUCE',title:'Musique d’ambiance',empty:'La musique du magasin apparaîtra ici.',later:'La musique d’ambiance sera bientôt disponible.',foot:'La lecture commence uniquement lorsque vous appuyez sur Lecture.',play:'Lire',pause:'Pause',close:'Fermer la liste de lecture',playing:'Lecture en cours',unavailable:'Cette piste ne peut pas être lue sur cet appareil.',prev:'Piste précédente',next:'Piste suivante'};
copy.ar = {dock:'الموسيقى',eyebrow:'أجواء هادئة في المتجر',title:'موسيقى الأجواء',empty:'ستظهر موسيقى المتجر هنا.',later:'ستتوفر موسيقى الأجواء قريبًا.',foot:'يبدأ الصوت فقط عند الضغط على تشغيل.',play:'تشغيل',pause:'إيقاف مؤقت',close:'إغلاق قائمة التشغيل',playing:'قيد التشغيل',unavailable:'تعذر تشغيل هذا المقطع على هذا الجهاز.',prev:'المقطع السابق',next:'المقطع التالي'};

const el = (id) => document.getElementById(id);
const autoplayFoot = {
  en: 'Starts automatically when allowed; tap play if blocked.',
  'ms-MY': 'Bermula automatik jika dibenarkan; tekan Main jika disekat.',
  'zh-CN': '允许时自动播放；若被阻止，请点按播放。',
  'zh-TW': '允許時自動播放；若遭封鎖，請點按播放。',
  ja: '許可されていれば自動再生します。ブロックされた場合は再生をタップしてください。',
  ko: '허용되면 자동 재생돼요. 차단되면 재생을 눌러 주세요.',
  'bn-BD': 'অনুমতি থাকলে স্বয়ংক্রিয়ভাবে চলবে; আটকে গেলে প্লে চাপুন।',
  'id-ID': 'Putar otomatis jika diizinkan; tekan putar jika diblokir.',
  'ne-NP': 'अनुमति भए स्वतः बज्छ; रोकिएमा प्ले थिच्नुहोस्।',
  'my-MM': 'ခွင့်ပြုပါက အလိုအလျောက်ဖွင့်မည်၊ ပိတ်ထားလျှင် Play ကိုနှိပ်ပါ။',
  'ta-IN': 'அனுமதி இருந்தால் தானாக இயங்கும்; தடுக்கப்பட்டால் Play அழுத்தவும்.',
  'hi-IN': 'अनुमति होने पर अपने-आप चलेगा; रुकने पर Play दबाएँ।',
  'ur-PK': 'اجازت ہو تو خود چلے گی؛ رُکنے پر پلے دبائیں۔',
  'fil-PH': 'Auto-play kapag pinayagan; pindutin ang play kung na-block.',
  'th-TH': 'เล่นอัตโนมัติเมื่อได้รับอนุญาต หากถูกบล็อกให้แตะเล่น',
  'vi-VN': 'Tự phát nếu được phép; nhấn phát nếu trình duyệt chặn.',
  'si-LK': 'අවසර ඇති විට ස්වයංක්‍රීයව වාදනය වේ; අවහිර නම් Play ඔබන්න.',
  'km-KH': 'ចាក់ស្វ័យប្រវត្តិពេលអនុញ្ញាត; ចុចចាក់បើត្រូវបានបិទ.'
};
autoplayFoot.fr = 'Démarre automatiquement si le navigateur l’autorise ; appuyez sur Lecture si nécessaire.';
autoplayFoot.ar = 'يبدأ تلقائيًا إذا سمح المتصفح؛ اضغط تشغيل إذا لزم الأمر.';

const dock = el('ambientDock');
const panel = el('ambientPanel');
const nativeAudio = el('ambientAudio');
const ogvHost = el('ambientOgvHost');
const nativePlayers = new WeakSet([nativeAudio]);
const ogvScripts = new Map();
let audio = nativeAudio;
const tracksBox = el('ambientTracks');
const PLAYBACK_STORAGE_KEY = 'store3331-ambient-playback.v2';
const TAB_ID = `${Date.now()}-${Math.random().toString(36).slice(2)}`;
const playbackChannel = typeof BroadcastChannel === 'function' ? new BroadcastChannel('store3331-ambient-playback.v2') : null;
let locale = document.documentElement.lang || 'en';
const savedPlayback = (() => {
  try {
    const saved = JSON.parse(localStorage.getItem(PLAYBACK_STORAGE_KEY) || 'null');
    return saved && Number.isFinite(saved.currentTime) ? saved : null;
  } catch {
    return null;
  }
})();
const initialTrack = AMBIENT_TRACKS.findIndex((track) => track.id === AMBIENT_TRACK_BY_LOCALE[locale]);
let current = initialTrack;
let isOpen = false;
let wantsPlayback = savedPlayback?.wantsPlayback !== false;
let resumeAt = savedPlayback?.currentTime || 0;
let ownsPlayback = false;
let pendingAudio = null;
let fadingAudio = null;
let fadeFrame = null;
let sequence = 0;
let playbackError = false;
let ogvPlayerPromise = null;
const volume = 0.65;
const supportsNativeOpus = (() => {
  const probe = document.createElement('audio');
  if (typeof probe.canPlayType !== 'function') return false;
  const support = probe.canPlayType('audio/ogg; codecs="opus"');
  return support === 'maybe' || support === 'probably';
})();

const tr = (key) => key === 'foot' ? (autoplayFoot[locale] || autoplayFoot.en) : (copy[locale] || copy.en)[key] || copy.en[key] || key;
const safe = (value) => String(value ?? '').replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));

function loadScript(path) {
  const src = new URL(path, document.baseURI).href;
  if (ogvScripts.has(src)) return ogvScripts.get(src);
  const promise = new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = src;
    script.async = true;
    script.addEventListener('load', resolve, { once: true });
    script.addEventListener('error', () => reject(new Error(`Unable to load audio fallback script: ${src}`)), { once: true });
    document.head.appendChild(script);
  });
  ogvScripts.set(src, promise);
  return promise.catch((error) => {
    ogvScripts.delete(src);
    throw error;
  });
}

async function loadOgvPlayer() {
  if (!ogvPlayerPromise) {
    ogvPlayerPromise = (async () => {
      await loadScript('assets/vendor/ogv/ogv-support.js');
      if (!window.OGVCompat?.supported('OGVPlayer')) {
        throw new Error('OGV.js Opus playback is not supported by this browser.');
      }
      await loadScript('assets/vendor/ogv/ogv.js');
      if (typeof window.OGVPlayer !== 'function' || !window.OGVLoader) {
        throw new Error('OGV.js did not expose its audio player.');
      }
      window.OGVLoader.base = new URL('assets/vendor/ogv', document.baseURI).href.replace(/\/$/, '');
      return window.OGVPlayer;
    })();
  }
  try {
    return await ogvPlayerPromise;
  } catch (error) {
    ogvPlayerPromise = null;
    throw error;
  }
}

if (!supportsNativeOpus) {
  loadOgvPlayer().catch((error) => console.warn('OGV.js Opus fallback could not be loaded:', error));
}

function updateCopy() {
  el('ambientDockLabel').textContent = tr('dock');
  el('ambientEyebrow').textContent = tr('eyebrow');
  el('ambientTitle').textContent = tr('title');
  el('ambientFootnote').textContent = tr('foot');
  el('ambientPlayer').setAttribute('aria-label', tr('title'));
  dock.setAttribute('aria-label', tr('title'));
  dock.title = tr('title');
  el('ambientClose').setAttribute('aria-label', tr('close'));
  el('ambientPrev').setAttribute('aria-label', tr('prev'));
  el('ambientNext').setAttribute('aria-label', tr('next'));
  renderTracks();
}

function renderTracks() {
  const available = availableTracks();
  const hasStatus = playbackError || (current >= 0 && wantsPlayback);
  el('ambientPlayPause').textContent = wantsPlayback ? tr('pause') : tr('play');
  el('ambientStatus').textContent = playbackError ? tr('unavailable') : current >= 0 && wantsPlayback ? `${tr('playing')}: ${AMBIENT_TRACKS[current].title}` : tr('empty');
  el('ambientStatus').hidden = !hasStatus;
  if (!available.length) {
    tracksBox.innerHTML = `<div class="ambient-empty"><span aria-hidden="true">♫</span><strong>${safe(tr('empty'))}</strong><small>${safe(tr('later'))}</small></div>`;
    el('ambientStatus').hidden = true;
    el('ambientControls').hidden = true;
    return;
  }
  tracksBox.innerHTML = available.map(({track, index}) => `<button type="button" class="ambient-track ${index === current ? 'active' : ''}" data-track-index="${index}"><span>${index === current && wantsPlayback ? '♫' : '♪'}</span><span>${safe(track.title)}</span><small>${index === current ? '●' : ''}</small></button>`).join('');
  el('ambientControls').hidden = false;
  el('ambientPrev').hidden = available.length < 2;
  el('ambientNext').hidden = available.length < 2;
}

function availableTracks() {
  const preferredTrackId = AMBIENT_TRACK_BY_LOCALE[locale];
  return AMBIENT_TRACKS.map((track, index) => ({track, index}))
    .filter(({track}) => track.id === preferredTrackId);
}

function preferredTrackIndex(selectedLocale = locale) {
  return AMBIENT_TRACKS.findIndex((track) => track.id === AMBIENT_TRACK_BY_LOCALE[selectedLocale]);
}

function playbackPosition() {
  if (audio === nativeAudio) return resumeAt;
  const position = Number(audio?.currentTime);
  return Number.isFinite(position) && position >= 0 ? position : resumeAt;
}

function storedPlaybackState() {
  try {
    return JSON.parse(localStorage.getItem(PLAYBACK_STORAGE_KEY) || 'null');
  } catch {
    return null;
  }
}

function claimPlaybackOwnership() {
  const saved = storedPlaybackState();
  if (saved?.ownerId && saved.ownerId !== TAB_ID && saved.leaseUntil > Date.now()) return false;
  ownsPlayback = true;
  savePlaybackState();
  return true;
}

function savePlaybackState() {
  if (!ownsPlayback || current < 0) return;
  const position = playbackPosition();
  resumeAt = position;
  try {
    localStorage.setItem(PLAYBACK_STORAGE_KEY, JSON.stringify({
      locale,
      trackId: AMBIENT_TRACKS[current].id,
      currentTime: position,
      wantsPlayback,
      ownerId: TAB_ID,
      leaseUntil: Date.now() + 5000,
      savedAt: Date.now()
    }));
  } catch {
    // Audio continues when browser storage is unavailable.
  }
}

function requestPlaybackOwnership(index, position = resumeAt) {
  wantsPlayback = true;
  resumeAt = position;
  if (claimPlaybackOwnership()) {
    playTrack(index, false, position);
    return;
  }
  playbackChannel?.postMessage({ type: 'claim', tabId: TAB_ID, locale, position });
  renderTracks();
}

function relinquishPlayback() {
  const position = playbackPosition();
  ownsPlayback = false;
  cancelPending();
  audio.pause();
  if (audio !== nativeAudio) disposeAudio(audio);
  audio = nativeAudio;
  resumeAt = position;
  wantsPlayback = false;
  renderTracks();
}

function handlePlaybackMessage(message) {
  if (!message || typeof message !== 'object') return;
  if (message.type === 'claim' && ownsPlayback && message.tabId && message.tabId !== TAB_ID) {
    const nextIndex = preferredTrackIndex(message.locale);
    if (nextIndex < 0) return;
    const position = playbackPosition();
    ownsPlayback = false;
    cancelPending();
    audio.pause();
    if (audio !== nativeAudio) disposeAudio(audio);
    audio = nativeAudio;
    current = preferredTrackIndex();
    resumeAt = position;
    wantsPlayback = false;
    try {
      localStorage.setItem(PLAYBACK_STORAGE_KEY, JSON.stringify({
        locale: message.locale,
        trackId: AMBIENT_TRACKS[nextIndex].id,
        currentTime: position,
        wantsPlayback: true,
        ownerId: message.tabId,
        leaseUntil: Date.now() + 5000,
        savedAt: Date.now()
      }));
    } catch {
      // The requesting tab can still continue from the handoff message.
    }
    playbackChannel?.postMessage({ type: 'handoff', tabId: message.tabId, locale: message.locale, position });
    renderTracks();
    return;
  }
  if (message.type === 'handoff' && message.tabId === TAB_ID) {
    ownsPlayback = true;
    locale = message.locale || locale;
    current = preferredTrackIndex();
    resumeAt = Number.isFinite(message.position) ? message.position : resumeAt;
    wantsPlayback = true;
    if (current >= 0) playTrack(current, false, resumeAt);
    return;
  }
  if (message.type === 'pause' && ownsPlayback) pausePlayback();
}

function setOpen(open) {
  isOpen = open;
  panel.hidden = !open;
  dock.setAttribute('aria-expanded', String(open));
  dock.classList.toggle('is-open', open);
  if (open) {
    dock.classList.add('is-compact');
    renderTracks();
  } else {
    scheduleCompact();
  }
}

function scheduleCompact() {
  // The player lives in the header: keep its footprint small at every viewport width.
  // The panel expands on demand, while the icon button remains keyboard/touch reachable.
  dock.classList.add('is-compact');
}

function cancelPending() {
  sequence += 1;
  if (fadeFrame !== null) cancelAnimationFrame(fadeFrame);
  fadeFrame = null;
  if (pendingAudio) disposeAudio(pendingAudio);
  pendingAudio = null;
  if (fadingAudio) disposeAudio(fadingAudio);
  fadingAudio = null;
  audio.volume = volume;
}

function disposeAudio(player) {
  if (!player) return;
  player.pause();
  if (player !== nativeAudio && player.parentNode) player.parentNode.removeChild(player);
}

function createNativePlayer(track) {
  const player = new Audio();
  nativePlayers.add(player);
  player.preload = 'auto';
  player.src = track.src;
  return player;
}

async function createOgvPlayer(track) {
  const OGVPlayer = await loadOgvPlayer();
  const player = new OGVPlayer();
  player.preload = 'auto';
  ogvHost.appendChild(player);
  player.src = track.src;
  player.load();
  return player;
}

function formatUnsupported(player, error) {
  return nativePlayers.has(player)
    && (error?.name === 'NotSupportedError' || player.error?.code === 4);
}

function pausePlayback() {
  if (!ownsPlayback) {
    wantsPlayback = false;
    playbackChannel?.postMessage({ type: 'pause', tabId: TAB_ID });
    renderTracks();
    return;
  }
  wantsPlayback = false;
  cancelPending();
  audio.pause();
  savePlaybackState();
  renderTracks();
}

function seekPlayer(player, position) {
  if (!Number.isFinite(position) || position <= 0) return Promise.resolve();
  if (player.readyState >= 1 || Number.isFinite(player.duration)) {
    player.currentTime = Number.isFinite(player.duration) && player.duration > 0
      ? Math.min(position, Math.max(0, player.duration - 0.1))
      : position;
    return Promise.resolve();
  }
  return new Promise((resolve, reject) => {
    const timeout = setTimeout(() => finish(new Error('Timed out waiting for ambient track metadata.')), 10000);
    const finish = (error) => {
      clearTimeout(timeout);
      player.removeEventListener('loadedmetadata', onMetadata);
      player.removeEventListener('error', onError);
      if (error) reject(error);
      else {
        try {
          player.currentTime = Number.isFinite(player.duration) && player.duration > 0
            ? Math.min(position, Math.max(0, player.duration - 0.1))
            : position;
          resolve();
        } catch (seekError) {
          reject(seekError);
        }
      }
    };
    const onMetadata = () => finish();
    const onError = () => finish(new Error('Unable to load ambient track metadata for seeking.'));
    player.addEventListener('loadedmetadata', onMetadata, { once: true });
    player.addEventListener('error', onError, { once: true });
  });
}

async function playTrack(index, crossfade = false, startAt = 0) {
  const track = AMBIENT_TRACKS[index];
  if (!track || !availableTracks().some((entry) => entry.index === index)) return;
  if (!ownsPlayback) {
    requestPlaybackOwnership(index, startAt);
    return;
  }
  cancelPending();
  const token = sequence;
  const previous = audio;
  let next = supportsNativeOpus ? createNativePlayer(track) : null;
  pendingAudio = next;
  if (next) next.volume = crossfade && !previous.paused ? 0 : volume;
  wantsPlayback = true;
  playbackError = false;
  renderTracks();
  try {
    if (!next) {
      next = await createOgvPlayer(track);
      if (token !== sequence || !wantsPlayback) { disposeAudio(next); return; }
      pendingAudio = next;
      next.volume = crossfade && !previous.paused ? 0 : volume;
    }
    await seekPlayer(next, startAt);
    try {
      await next.play();
    } catch (playError) {
      if (token !== sequence || !wantsPlayback) { disposeAudio(next); return; }
      if (formatUnsupported(next, playError)) {
        disposeAudio(next);
        next = await createOgvPlayer(track);
        if (token !== sequence || !wantsPlayback) { disposeAudio(next); return; }
        pendingAudio = next;
        next.volume = crossfade && !previous.paused ? 0 : volume;
        await seekPlayer(next, startAt);
        try {
          await next.play();
        } catch (fallbackError) {
          if (token !== sequence || !wantsPlayback) { disposeAudio(next); return; }
          if (!crossfade || previous.paused) throw fallbackError;
          previous.pause();
          next.volume = volume;
          await next.play();
        }
      } else {
        if (!crossfade || previous.paused) throw playError;
        previous.pause();
        next.volume = volume;
        await next.play();
      }
    }
    if (token !== sequence || !wantsPlayback) { disposeAudio(next); return; }
    pendingAudio = null;
    audio = next;
    current = index;
    resumeAt = playbackPosition();
    next.addEventListener('ended', () => {
      if (audio === next && wantsPlayback) moveTrack(1);
    });
    next.addEventListener('error', () => {
      if (audio !== next || !wantsPlayback) return;
      console.warn('Ambient audio encountered a playback error:', next.error);
      pausePlayback();
      playbackError = true;
      renderTracks();
    });
    next.addEventListener('timeupdate', () => {
      if (audio === next && wantsPlayback) savePlaybackState();
    });
    next.addEventListener('pause', () => {
      if (audio === next) savePlaybackState();
    });
    if (crossfade && !previous.paused) {
      fadingAudio = previous;
      const start = performance.now();
      const fade = (now) => {
        if (token !== sequence) return;
        const progress = Math.max(0, Math.min((now - start) / 1000, 1));
        previous.volume = volume * (1 - progress);
        next.volume = volume * progress;
        if (progress < 1) fadeFrame = requestAnimationFrame(fade);
        else { disposeAudio(previous); fadingAudio = null; fadeFrame = null; }
      };
      fadeFrame = requestAnimationFrame(fade);
    } else {
      disposeAudio(previous);
    }
    savePlaybackState();
    renderTracks();
  } catch (error) {
    if (token !== sequence) return;
    if (next) disposeAudio(next);
    pendingAudio = null;
    if (error?.name === 'NotAllowedError') {
      current = index;
      resumeAt = startAt;
      playbackError = false;
      savePlaybackState();
    } else {
      wantsPlayback = false;
      previous.pause();
      playbackError = true;
      console.warn('Ambient audio could not be played:', error);
    }
    renderTracks();
  }
}

function moveTrack(direction) {
  const available = availableTracks();
  if (!available.length) return;
  const position = available.findIndex((entry) => entry.index === current);
  const next = position < 0 ? 0 : (position + direction + available.length) % available.length;
  playTrack(available[next].index, wantsPlayback && !audio.paused);
}

function togglePlay() {
  if (wantsPlayback) { pausePlayback(); return; }
  const selectedIndex = preferredTrackIndex();
  if (selectedIndex >= 0) requestPlaybackOwnership(selectedIndex, resumeAt);
}

dock.addEventListener('click', () => setOpen(!isOpen));
el('ambientClose').addEventListener('click', () => setOpen(false));
tracksBox.addEventListener('click', (event) => {
  const button = event.target.closest('[data-track-index]');
  if (button) playTrack(Number(button.dataset.trackIndex));
});
el('ambientPlayPause').addEventListener('click', togglePlay);
el('ambientPrev').addEventListener('click', () => moveTrack(-1));
el('ambientNext').addEventListener('click', () => moveTrack(1));
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && isOpen) {
    setOpen(false);
    dock.focus();
  }
});
window.addEventListener('companion:locale', (event) => {
  const nextLocale = event.detail || 'en';
  if (locale === nextLocale) { updateCopy(); return; }
  const position = playbackPosition();
  locale = nextLocale;
  const nextIndex = preferredTrackIndex();
  if (nextIndex < 0) {
    pausePlayback();
    current = -1;
    playbackError = false;
    updateCopy();
    return;
  }
  resumeAt = position;
  playbackError = false;
  if (wantsPlayback) {
    playTrack(nextIndex, !audio.paused, position);
  } else {
    cancelPending();
    audio.pause();
    if (audio !== nativeAudio) disposeAudio(audio);
    audio = nativeAudio;
    current = nextIndex;
    savePlaybackState();
  }
  updateCopy();
});

window.addEventListener('companion:page', (event) => {
  if (event.detail === 'cashier' && isOpen) setOpen(false);
});

playbackChannel?.addEventListener('message', (event) => handlePlaybackMessage(event.data));
window.addEventListener('storage', (event) => {
  if (event.key !== PLAYBACK_STORAGE_KEY || !event.newValue) return;
  const saved = storedPlaybackState();
  if (!saved) return;
  wantsPlayback = saved.wantsPlayback !== false;
  if (saved.ownerId && saved.ownerId !== TAB_ID && saved.leaseUntil > Date.now()) {
    resumeAt = saved.currentTime || resumeAt;
    if (ownsPlayback) relinquishPlayback();
    else renderTracks();
    return;
  }
  if (!ownsPlayback && wantsPlayback && saved.leaseUntil <= Date.now()) {
    const index = preferredTrackIndex();
    if (index >= 0 && claimPlaybackOwnership()) playTrack(index, false, saved.currentTime || resumeAt);
  }
});

// Auto-hide the text label, but keep a tiny one-tap music-note dock accessible.
['pointerdown', 'touchstart', 'keydown', 'scroll'].forEach(type => {
  document.addEventListener(type, () => {
    if (!isOpen) scheduleCompact(type === 'scroll' ? 1800 : 3200);
  }, { passive: true });
});
updateCopy();
scheduleCompact();

document.addEventListener('click', (event) => {
  if (!wantsPlayback || !audio.paused || event.target.closest('#ambientPlayPause, [data-track-index]')) return;
  const index = preferredTrackIndex();
  if (index >= 0) playTrack(index, false, resumeAt);
}, true);
window.addEventListener('pagehide', () => {
  if (!ownsPlayback) return;
  savePlaybackState();
  ownsPlayback = false;
  try {
    const saved = storedPlaybackState();
    if (saved) localStorage.setItem(PLAYBACK_STORAGE_KEY, JSON.stringify({ ...saved, ownerId: null, leaseUntil: 0 }));
  } catch {
    // The next page can still resume from the most recent periodic save.
  }
});
window.addEventListener('beforeunload', savePlaybackState);
document.addEventListener('visibilitychange', () => {
  if (document.hidden) savePlaybackState();
});
setInterval(() => {
  if (ownsPlayback) {
    savePlaybackState();
    return;
  }
  if (!wantsPlayback) return;
  const saved = storedPlaybackState();
  if (saved?.ownerId && saved.ownerId !== TAB_ID && saved.leaseUntil > Date.now()) return;
  const index = preferredTrackIndex();
  const position = Math.max(resumeAt, saved?.currentTime || 0);
  if (index >= 0 && claimPlaybackOwnership()) playTrack(index, false, position);
}, 1000);
if (initialTrack >= 0 && wantsPlayback) {
  const ownerIsActive = savedPlayback?.ownerId && savedPlayback.ownerId !== TAB_ID && savedPlayback.leaseUntil > Date.now();
  if (ownerIsActive && savedPlayback.locale !== locale) requestPlaybackOwnership(initialTrack, resumeAt);
  else if (!ownerIsActive && claimPlaybackOwnership()) playTrack(initialTrack, false, resumeAt);
}
