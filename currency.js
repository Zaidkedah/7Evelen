export const CURRENCY_CODES = ['MYR', 'USD', 'CNY', 'TWD', 'JPY', 'KRW', 'SGD', 'IDR', 'THB', 'EUR', 'GBP', 'AUD', 'INR', 'SAR', 'BDT', 'NPR', 'MMK', 'PKR', 'PHP', 'VND', 'LKR', 'KHR'];
export const DEFAULT_CURRENCY = 'MYR';

export const CURRENCY_UI_COPY = {
  en: { label:'Your display currency', online:'Latest online snapshot', device:'Saved on this device', offline:'Bundled offline snapshot', loading:'Checking exchange rates…', unavailable:'Exchange rates unavailable', note:'Indicative estimate only · Pay the cashier in MYR', asOf:'Rate date', checked:'Last checked', refresh:'Refresh rates', refreshing:'Refreshing…', fresh:'Updated today', recent:'Recent reference rate', aging:'Older reference rate', stale:'Out-of-date reference rate', source:'Source: daily reference dataset', sourceUnknown: 'Original snapshot source was not recorded', myr:'MYR is the checkout currency. Foreign currency is for display only.' },
  'ms-MY': { label:'Mata wang paparan', online:'Snapshot terkini online', device:'Disimpan dalam device', offline:'Snapshot offline terbina', loading:'Tengah semak kadar tukaran…', unavailable:'Kadar tukaran tak tersedia', note:'Anggaran sahaja · Bayar dekat cashier dalam MYR', asOf:'Tarikh kadar', checked:'Kali terakhir disemak', refresh:'Refresh kadar', refreshing:'Tengah refresh…', fresh:'Dikemas kini hari ini', recent:'Kadar rujukan terkini', aging:'Kadar rujukan agak lama', stale:'Kadar rujukan dah lama', source:'Sumber: data kadar rujukan harian', sourceUnknown: 'Sumber asal snapshot lama ni tak direkod', myr:'MYR ialah mata wang bayaran. Mata wang asing untuk paparan sahaja.' },
  'zh-CN': { label:'显示货币', online:'最新在线数据', device:'已保存在此设备', offline:'内置离线数据', loading:'正在检查汇率…', unavailable:'汇率暂不可用', note:'仅供参考 · 请以 MYR 向收银员付款', asOf:'汇率日期', checked:'上次检查', refresh:'刷新汇率', refreshing:'正在刷新…', fresh:'今天已更新', recent:'近期参考汇率', aging:'较旧的参考汇率', stale:'已过时的参考汇率', source:'来源：每日参考汇率数据', sourceUnknown: '原始离线快照未记录数据来源', myr:'MYR 是实际付款货币。外币金额仅供显示参考。' },
  'zh-TW': { label:'顯示貨幣', online:'最新線上資料', device:'已儲存在此裝置', offline:'內建離線資料', loading:'正在檢查匯率…', unavailable:'匯率暫時無法使用', note:'僅供參考 · 請以 MYR 向收銀員付款', asOf:'匯率日期', checked:'上次檢查', refresh:'更新匯率', refreshing:'正在更新…', fresh:'今天已更新', recent:'近期參考匯率', aging:'較舊的參考匯率', stale:'已過時的參考匯率', source:'來源：每日參考匯率資料', sourceUnknown: '原始離線快照未記錄資料來源', myr:'MYR 是實際付款貨幣。外幣金額僅供顯示參考。' },
  ja: { label:'表示通貨', online:'最新オンラインデータ', device:'この端末に保存済み', offline:'内蔵オフラインデータ', loading:'為替レートを確認中…', unavailable:'為替レートを利用できません', note:'参考額のみ · お支払いは MYR', asOf:'レート日付', checked:'最終確認', refresh:'レートを更新', refreshing:'更新中…', fresh:'本日更新', recent:'最近の参考レート', aging:'少し古い参考レート', stale:'古い参考レート', source:'情報源：日次参考レートデータ', sourceUnknown: '元のオフラインデータには情報源の記録がありません', myr:'実際のお支払い通貨は MYR です。外貨額は表示用です。' },
  ko: { label:'표시 통화', online:'최신 온라인 데이터', device:'이 기기에 저장됨', offline:'내장 오프라인 데이터', loading:'환율 확인 중…', unavailable:'환율을 사용할 수 없어요', note:'참고용 예상 금액 · 결제는 MYR', asOf:'환율 기준일', checked:'마지막 확인', refresh:'환율 새로고침', refreshing:'새로고침 중…', fresh:'오늘 업데이트됨', recent:'최근 참고 환율', aging:'조금 오래된 참고 환율', stale:'오래된 참고 환율', source:'출처: 일일 참고 환율 데이터', sourceUnknown: '기존 오프라인 스냅샷에는 출처 기록이 없어요', myr:'실제 결제 통화는 MYR입니다. 외화 금액은 화면 표시용입니다.' },
  'bn-BD': { label:'আপনার প্রদর্শনের মুদ্রা', online:'সর্বশেষ অনলাইন রেট', device:'এই ডিভাইসে সংরক্ষিত', offline:'অফলাইন সংরক্ষিত রেট', loading:'এক্সচেঞ্জ রেট দেখা হচ্ছে…', unavailable:'এক্সচেঞ্জ রেট পাওয়া যায়নি', note:'শুধু আনুমানিক · ক্যাশিয়ারকে MYR-এ পেমেন্ট করবেন', asOf:'রেটের তারিখ', checked:'শেষবার চেক', refresh:'রেট রিফ্রেশ', refreshing:'রিফ্রেশ হচ্ছে…', fresh:'আজ আপডেট হয়েছে', recent:'সাম্প্রতিক রেফারেন্স রেট', aging:'কিছুটা পুরোনো রেট', stale:'অনেক পুরোনো রেট', source:'সোর্স: দৈনিক রেফারেন্স রেট ডেটা', sourceUnknown: 'পুরোনো অফলাইন স্ন্যাপশটে উৎসের তথ্য নেই', myr:'আসল পেমেন্ট MYR-এ হবে। অন্য মুদ্রার অঙ্ক শুধু দেখানোর জন্য।' },
  'id-ID': { label:'Mata uang tampilan', online:'Snapshot online terbaru', device:'Tersimpan di perangkat ini', offline:'Snapshot offline bawaan', loading:'Mengecek kurs…', unavailable:'Kurs tidak tersedia', note:'Hanya perkiraan · Bayar ke kasir dalam MYR', asOf:'Tanggal kurs', checked:'Terakhir dicek', refresh:'Refresh kurs', refreshing:'Sedang refresh…', fresh:'Diperbarui hari ini', recent:'Kurs referensi terbaru', aging:'Kurs referensi agak lama', stale:'Kurs referensi sudah lama', source:'Sumber: data kurs referensi harian', sourceUnknown: 'Sumber snapshot offline lama tidak tercatat', myr:'Pembayaran sebenarnya tetap dalam MYR. Mata uang lain hanya untuk tampilan.' },
  'ne-NP': { label:'देखाउने मुद्रा', online:'नयाँ अनलाइन दर', device:'यस डिभाइसमा सुरक्षित', offline:'बिल्ट-इन अफलाइन दर', loading:'विनिमय दर जाँच हुँदैछ…', unavailable:'विनिमय दर उपलब्ध छैन', note:'अनुमान मात्र · क्यासियरलाई MYR मा भुक्तानी गर्नुहोस्', asOf:'दरको मिति', checked:'अन्तिम जाँच', refresh:'दर रिफ्रेस गर्नुहोस्', refreshing:'रिफ्रेस हुँदैछ…', fresh:'आज अपडेट भयो', recent:'हालको सन्दर्भ दर', aging:'केही पुरानो सन्दर्भ दर', stale:'पुरानो सन्दर्भ दर', source:'स्रोत: दैनिक सन्दर्भ दर डाटा', sourceUnknown: 'पुरानो अफलाइन स्न्यापसटमा स्रोत रेकर्ड गरिएको छैन', myr:'वास्तविक भुक्तानी MYR मा हुन्छ। विदेशी मुद्रा रकम देखाउनका लागि मात्र हो।' },
  'my-MM': { label:'ပြသရန် ငွေကြေး', online:'နောက်ဆုံး online rate', device:'ဒီစက်ထဲ သိမ်းထားသည်', offline:'အော့ဖ်လိုင်း rate', loading:'ငွေလဲနှုန်း စစ်ဆေးနေသည်…', unavailable:'ငွေလဲနှုန်း မရနိုင်ပါ', note:'ခန့်မှန်းတန်ဖိုးသာ · ငွေပေးချေမှု MYR ဖြင့်', asOf:'Rate ရက်စွဲ', checked:'နောက်ဆုံးစစ်ဆေးချိန်', refresh:'Rate ပြန်စစ်ရန်', refreshing:'ပြန်စစ်နေသည်…', fresh:'ယနေ့ update လုပ်ထားသည်', recent:'လတ်တလော ရည်ညွှန်းနှုန်း', aging:'အနည်းငယ်ဟောင်းသောနှုန်း', stale:'ဟောင်းနေသော ရည်ညွှန်းနှုန်း', source:'အရင်းအမြစ်: နေ့စဉ် ရည်ညွှန်းနှုန်းဒေတာ', sourceUnknown: 'မူလ offline snapshot တွင် အရင်းအမြစ် မှတ်တမ်းမရှိပါ', myr:'အမှန်တကယ် ပေးချေမှုကို MYR ဖြင့်သာ ပြုလုပ်ပါ။ အခြားငွေကြေးမှာ ပြသရန်သာ ဖြစ်သည်။' },
  'ta-IN': { label:'காட்டும் நாணயம்', online:'சமீபத்திய online rate', device:'இந்த device-ல் சேமிக்கப்பட்டது', offline:'Offline snapshot', loading:'Exchange rate check ஆகுது…', unavailable:'Exchange rate கிடைக்கவில்லை', note:'Estimate மட்டும் · Payment MYR-ல்', asOf:'Rate தேதி', checked:'கடைசியாக check செய்தது', refresh:'Rate refresh', refreshing:'Refresh ஆகுது…', fresh:'இன்று update ஆனது', recent:'சமீபத்திய reference rate', aging:'கொஞ்சம் பழைய rate', stale:'பழைய reference rate', source:'Source: daily reference-rate data', sourceUnknown: 'பழைய offline snapshot-ல் source பதிவு செய்யப்படவில்லை', myr:'Actual payment MYR-ல் தான். மற்ற currency amount display-க்காக மட்டும்.' },
  'hi-IN': { label:'दिखाने की currency', online:'नया online rate snapshot', device:'इस device पर सेव है', offline:'Offline snapshot', loading:'Exchange rate check हो रहा है…', unavailable:'Exchange rate उपलब्ध नहीं', note:'सिर्फ अनुमान · Payment MYR में करें', asOf:'Rate की तारीख', checked:'आखिरी बार check', refresh:'Rate refresh करें', refreshing:'Refresh हो रहा है…', fresh:'आज update हुआ', recent:'हाल का reference rate', aging:'थोड़ा पुराना rate', stale:'पुराना reference rate', source:'Source: daily reference-rate data', sourceUnknown: 'पुराने offline snapshot में source दर्ज नहीं था', myr:'Actual payment MYR में ही होगा। दूसरी currency सिर्फ display के लिए है।' },
  'ur-PK': { label:'دکھانے کی کرنسی', online:'تازہ آن لائن ریٹ', device:'اس ڈیوائس میں محفوظ', offline:'آف لائن محفوظ ریٹ', loading:'ایکسچینج ریٹ چیک ہو رہا ہے…', unavailable:'ایکسچینج ریٹ دستیاب نہیں', note:'صرف اندازہ · ادائیگی MYR میں کریں', asOf:'ریٹ کی تاریخ', checked:'آخری بار چیک', refresh:'ریٹ ریفریش کریں', refreshing:'ریفریش ہو رہا ہے…', fresh:'آج اپ ڈیٹ ہوا', recent:'حالیہ ریفرنس ریٹ', aging:'کچھ پرانا ریفرنس ریٹ', stale:'پرانا ریفرنس ریٹ', source:'ماخذ: روزانہ ریفرنس ریٹ ڈیٹا', sourceUnknown: 'پرانے آف لائن اسنیپ شاٹ میں ماخذ درج نہیں تھا', myr:'اصل ادائیگی MYR میں ہوگی۔ دوسری کرنسی صرف دکھانے کے لیے ہے۔' },
  'fil-PH': { label:'Currency na ipapakita', online:'Latest online rate', device:'Naka-save sa device na ito', offline:'Built-in offline rate', loading:'Chine-check ang exchange rate…', unavailable:'Walang available na exchange rate', note:'Estimate lang · Magbayad sa cashier gamit ang MYR', asOf:'Petsa ng rate', checked:'Huling check', refresh:'Refresh rates', refreshing:'Nagre-refresh…', fresh:'Updated today', recent:'Recent reference rate', aging:'Medyo luma na ang rate', stale:'Luma na ang reference rate', source:'Source: daily reference-rate data', sourceUnknown: 'Hindi na-record ang source ng lumang offline snapshot', myr:'MYR pa rin ang actual payment. Display estimate lang ang ibang currency.' },
  'th-TH': { label:'สกุลเงินที่แสดง', online:'ข้อมูลออนไลน์ล่าสุด', device:'บันทึกไว้ในอุปกรณ์นี้', offline:'ข้อมูลออฟไลน์ในเครื่อง', loading:'กำลังตรวจสอบอัตราแลกเปลี่ยน…', unavailable:'ไม่มีข้อมูลอัตราแลกเปลี่ยน', note:'เป็นเพียงราคาโดยประมาณ · ชำระกับแคชเชียร์เป็น MYR', asOf:'วันที่ของอัตรา', checked:'ตรวจสอบล่าสุด', refresh:'รีเฟรชอัตรา', refreshing:'กำลังรีเฟรช…', fresh:'อัปเดตวันนี้', recent:'อัตราอ้างอิงล่าสุด', aging:'อัตราอ้างอิงค่อนข้างเก่า', stale:'อัตราอ้างอิงเก่าแล้ว', source:'แหล่งข้อมูล: อัตราอ้างอิงรายวัน', sourceUnknown: 'ไม่ได้บันทึกแหล่งที่มาของข้อมูลออฟไลน์เดิม', myr:'สกุลเงินที่ชำระจริงคือ MYR จำนวนเงินสกุลอื่นใช้แสดงโดยประมาณเท่านั้น' },
  'vi-VN': { label:'Tiền tệ hiển thị', online:'Dữ liệu online mới nhất', device:'Đã lưu trên thiết bị này', offline:'Dữ liệu offline tích hợp', loading:'Đang kiểm tra tỷ giá…', unavailable:'Không có tỷ giá', note:'Chỉ là ước tính · Thanh toán với thu ngân bằng MYR', asOf:'Ngày tỷ giá', checked:'Kiểm tra lần cuối', refresh:'Làm mới tỷ giá', refreshing:'Đang làm mới…', fresh:'Đã cập nhật hôm nay', recent:'Tỷ giá tham khảo mới', aging:'Tỷ giá tham khảo hơi cũ', stale:'Tỷ giá tham khảo đã cũ', source:'Nguồn: dữ liệu tỷ giá tham khảo hằng ngày', sourceUnknown: 'Snapshot offline ban đầu không ghi lại nguồn dữ liệu', myr:'Thanh toán thực tế bằng MYR. Số tiền ngoại tệ chỉ để tham khảo.' },
  'si-LK': { label:'පෙන්වන මුදල් ඒකකය', online:'අලුත්ම online rate', device:'මෙම device එකේ save කර ඇත', offline:'Offline snapshot', loading:'Exchange rate පරීක්ෂා කරමින්…', unavailable:'Exchange rate නැත', note:'ඇස්තමේන්තුවක් පමණයි · ගෙවීම MYR වලින්', asOf:'Rate දිනය', checked:'අවසන් වරට පරීක්ෂා කළේ', refresh:'Rate refresh කරන්න', refreshing:'Refresh කරමින්…', fresh:'අද update කර ඇත', recent:'මෑත reference rate', aging:'ටිකක් පැරණි rate', stale:'පැරණි reference rate', source:'මූලාශ්‍රය: දෛනික reference-rate data', sourceUnknown: 'මුල් offline snapshot එකේ source එක සටහන් කර නැත', myr:'සැබෑ ගෙවීම MYR වලින් සිදු වේ. වෙනත් මුදල් අගයන් පෙන්වීම සඳහා පමණි.' },
  'km-KH': { label:'រូបិយប័ណ្ណសម្រាប់បង្ហាញ', online:'ទិន្នន័យ online ថ្មីបំផុត', device:'បានរក្សាទុកក្នុងឧបករណ៍នេះ', offline:'ទិន្នន័យ offline ក្នុងកម្មវិធី', loading:'កំពុងពិនិត្យអត្រាប្តូរប្រាក់…', unavailable:'មិនមានអត្រាប្តូរប្រាក់ទេ', note:'គ្រាន់តែជាការប៉ាន់ស្មាន · បង់ជាប្រាក់ MYR នៅ cashier', asOf:'កាលបរិច្ឆេទអត្រា', checked:'ពិនិត្យចុងក្រោយ', refresh:'ធ្វើបច្ចុប្បន្នភាពអត្រា', refreshing:'កំពុងធ្វើបច្ចុប្បន្នភាព…', fresh:'បានធ្វើបច្ចុប្បន្នភាពថ្ងៃនេះ', recent:'អត្រាយោងថ្មីៗ', aging:'អត្រាយោងចាស់បន្តិច', stale:'អត្រាយោងចាស់ហើយ', source:'ប្រភព៖ ទិន្នន័យអត្រាយោងប្រចាំថ្ងៃ', sourceUnknown: 'មិនបានកត់ត្រាប្រភពនៃ snapshot offline ដើមទេ', myr:'ការទូទាត់ពិតប្រាកដគឺជា MYR។ ចំនួនជារូបិយប័ណ្ណផ្សេងគ្រាន់តែបង្ហាញប៉ុណ្ណោះ។' }
};

const CACHE_KEY = 'store3331.currency-reference-cache.v2';
const CACHE_MAX_AGE_MS = 30 * 24 * 60 * 60 * 1000;
const AUTO_REFRESH_AFTER_MS = 6 * 60 * 60 * 1000;
const MAX_RATE_AGE_DAYS = 30;
const SOURCES = [
  { url: 'https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/myr.json', provider: 'fawazahmed0 Exchange API · jsDelivr' },
  { url: 'https://latest.currency-api.pages.dev/v1/currencies/myr.json', provider: 'fawazahmed0 Exchange API · Cloudflare Pages' }
];

export function getCurrencyAgeDays(date, now = Date.now()) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(String(date || ''))) return null;
  const parsed = Date.parse(`${date}T00:00:00Z`);
  if (!Number.isFinite(parsed)) return null;
  return Math.max(0, Math.floor((Date.UTC(new Date(now).getUTCFullYear(), new Date(now).getUTCMonth(), new Date(now).getUTCDate()) - parsed) / 86400000));
}

export function getCurrencyFreshness(ageDays) {
  if (!Number.isFinite(ageDays)) return 'stale';
  if (ageDays === 0) return 'fresh';
  if (ageDays <= 3) return 'recent';
  if (ageDays <= 7) return 'aging';
  return 'stale';
}

function validRates(data, now = Date.now()) {
  if (!data || !/^\d{4}-\d{2}-\d{2}$/.test(data.date) || !data.myr || typeof data.myr !== 'object') return false;
  const parsedDate = new Date(`${data.date}T00:00:00Z`);
  if (!Number.isFinite(parsedDate.getTime()) || parsedDate.toISOString().slice(0, 10) !== data.date) return false;
  if (parsedDate.getTime() > now + 86400000) return false;
  const age = getCurrencyAgeDays(data.date, now);
  if (age === null || age > MAX_RATE_AGE_DAYS) return false;
  return CURRENCY_CODES.slice(1).every((code) => Number.isFinite(data.myr[code.toLowerCase()]) && data.myr[code.toLowerCase()] > 0 && data.myr[code.toLowerCase()] < 1e9);
}

function normalizeRecord(data, source, provider, fetchedAt = null, now = Date.now()) {
  if (!validRates(data, now)) throw new Error('Invalid or stale MYR exchange rate data');
  const ageDays = getCurrencyAgeDays(data.date, now);
  return {
    date: data.date,
    rates: data.myr,
    source,
    provider,
    fetchedAt: Number.isFinite(fetchedAt) && fetchedAt > 0 ? fetchedAt : null,
    ageDays,
    freshness: getCurrencyFreshness(ageDays)
  };
}

function readDeviceCache(now = Date.now()) {
  try {
    const raw = globalThis.localStorage?.getItem(CACHE_KEY);
    if (!raw) return null;
    const cached = JSON.parse(raw);
    const record = normalizeRecord({ date: cached.date, myr: cached.rates }, 'device', cached.provider || 'Saved rate snapshot', cached.fetchedAt, now);
    if (!record.fetchedAt || record.fetchedAt > now + 5 * 60 * 1000 || now - record.fetchedAt > CACHE_MAX_AGE_MS) return null;
    return record;
  } catch {
    return null;
  }
}

function writeDeviceCache(record) {
  if (!record || record.source !== 'online') return;
  try {
    globalThis.localStorage?.setItem(CACHE_KEY, JSON.stringify({
      date: record.date,
      rates: record.rates,
      provider: record.provider,
      fetchedAt: record.fetchedAt
    }));
  } catch {
    // Storage can be blocked or full; rate display still works for this session.
  }
}

function pickNewer(records) {
  return records.filter(Boolean).sort((a, b) => {
    const dateCompare = b.date.localeCompare(a.date);
    if (dateCompare) return dateCompare;
    const priority = { online: 3, device: 2, offline: 1 };
    return (priority[b.source] || 0) - (priority[a.source] || 0);
  })[0] || null;
}

async function fetchRates(url, provider, timeoutMs = 6500) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetch(url, {
      signal: controller.signal,
      cache: 'no-store',
      credentials: 'omit',
      referrerPolicy: 'no-referrer',
      headers: { Accept: 'application/json' }
    });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    return normalizeRecord(data, 'online', provider, Date.now());
  } finally {
    clearTimeout(timer);
  }
}

export async function loadCurrencyRates(onUpdate = () => {}, options = {}) {
  const now = Date.now();
  const cached = readDeviceCache(now);
  let bundled = null;
  try {
    const response = await fetch('assets/currency/myr.json', { cache: 'no-cache', credentials: 'same-origin' });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    bundled = normalizeRecord(await response.json(), 'offline', 'Bundled project snapshot', null, now);
  } catch (error) {
    console.warn('Bundled currency snapshot unavailable:', error);
  }

  let best = pickNewer([cached, bundled]);
  if (best) onUpdate(best);

  const cacheStillRecent = cached?.fetchedAt && now - cached.fetchedAt < AUTO_REFRESH_AFTER_MS && getCurrencyAgeDays(cached.date, now) <= 3;
  if (!options.force && cacheStillRecent) return best;

  for (const source of SOURCES) {
    try {
      const online = await fetchRates(source.url, source.provider);
      if (!best || online.date >= best.date) {
        best = online;
        writeDeviceCache(online);
        onUpdate(best);
      }
      // The first successful source is enough; mirrors publish the same daily dataset.
      return best;
    } catch (error) {
      console.warn(`Currency rate source unavailable (${source.provider}):`, error);
    }
  }

  if (!best) onUpdate(null);
  return best;
}

export function formatCurrencyRateDate(date, locale) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(String(date || ''))) return '';
  const value = new Date(`${date}T00:00:00Z`);
  return new Intl.DateTimeFormat(locale, { year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC' }).format(value);
}

export function formatCurrencyCheckedAt(timestamp, locale) {
  if (!Number.isFinite(timestamp) || timestamp <= 0) return '';
  return new Intl.DateTimeFormat(locale, { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(timestamp));
}

export function formatApproximateCurrency(sen, currency, locale, data) {
  if (!Number.isSafeInteger(sen) || sen < 0 || currency === 'MYR' || !data) return '';
  const rate = data.rates?.[currency.toLowerCase()];
  if (!Number.isFinite(rate) || rate <= 0) return '';
  return new Intl.NumberFormat(locale, { style: 'currency', currency, currencyDisplay: 'code' }).format(sen / 100 * rate);
}

export function getCurrencyCacheKey() {
  return CACHE_KEY;
}
