export const locales = [
  "en",
  "id",
  "es",
  "fr",
  "de",
  "pt",
  "it",
  "tr",
  "ar",
  "hi",
  "bn",
  "ru",
  "ja",
  "ko",
  "vi",
  "th",
  "nl",
  "pl",
  "uk",
  "zh"
] as const;

export type Locale = (typeof locales)[number];

export const localeLabels: Record<Locale, string> = {
  en: "English",
  id: "Bahasa Indonesia",
  es: "Español",
  fr: "Français",
  de: "Deutsch",
  pt: "Português",
  it: "Italiano",
  tr: "Türkçe",
  ar: "العربية",
  hi: "हिन्दी",
  bn: "বাংলা",
  ru: "Русский",
  ja: "日本語",
  ko: "한국어",
  vi: "Tiếng Việt",
  th: "ไทย",
  nl: "Nederlands",
  pl: "Polski",
  uk: "Українська",
  zh: "中文"
};

export const copyByLocale: Record<Locale, { title: string; subtitle: string; cta: string }> = {
  en: { title: "Instagram Video Downloader", subtitle: "Paste a link from Instagram and download videos, reels, stories, or photos in seconds.", cta: "Download" },
  id: { title: "Pengunduh Video Instagram", subtitle: "Tempel tautan Instagram dan unduh video, reels, story, atau foto dalam hitungan detik.", cta: "Unduh" },
  es: { title: "Descargador de videos de Instagram", subtitle: "Pega un enlace de Instagram y descarga videos, reels, historias o fotos en segundos.", cta: "Descargar" },
  fr: { title: "Téléchargeur de vidéos Instagram", subtitle: "Collez un lien Instagram et téléchargez des vidéos, reels, stories ou photos en quelques secondes.", cta: "Télécharger" },
  de: { title: "Instagram-Video-Downloader", subtitle: "Füge einen Instagram-Link ein und lade Videos, Reels, Stories oder Fotos in Sekunden herunter.", cta: "Herunterladen" },
  pt: { title: "Downloader de vídeo do Instagram", subtitle: "Cole um link do Instagram e baixe vídeos, reels, stories ou fotos em segundos.", cta: "Baixar" },
  it: { title: "Downloader video Instagram", subtitle: "Incolla un link Instagram e scarica video, reel, storie o foto in pochi secondi.", cta: "Scarica" },
  tr: { title: "Instagram Video İndirici", subtitle: "Instagram bağlantısını yapıştırın ve video, reels, hikaye veya fotoğrafı saniyeler içinde indirin.", cta: "İndir" },
  ar: { title: "أداة تنزيل فيديو إنستغرام", subtitle: "ألصق رابط إنستغرام وحمّل الفيديو أو الريلز أو القصص أو الصور خلال ثوانٍ.", cta: "تنزيل" },
  hi: { title: "इंस्टाग्राम वीडियो डाउनलोडर", subtitle: "इंस्टाग्राम लिंक पेस्ट करें और वीडियो, रील्स, स्टोरी या फोटो तुरंत डाउनलोड करें।", cta: "डाउनलोड" },
  bn: { title: "ইনস্টাগ্রাম ভিডিও ডাউনলোডার", subtitle: "ইনস্টাগ্রাম লিংক পেস্ট করে কয়েক সেকেন্ডে ভিডিও, রিল, স্টোরি বা ছবি ডাউনলোড করুন।", cta: "ডাউনলোড" },
  ru: { title: "Загрузчик видео Instagram", subtitle: "Вставьте ссылку Instagram и скачайте видео, Reels, Stories или фото за секунды.", cta: "Скачать" },
  ja: { title: "Instagram動画ダウンローダー", subtitle: "Instagramのリンクを貼り付けるだけで動画・リール・ストーリー・写真をすぐ保存できます。", cta: "ダウンロード" },
  ko: { title: "인스타그램 동영상 다운로더", subtitle: "인스타그램 링크를 붙여넣고 동영상, 릴스, 스토리, 사진을 몇 초 안에 저장하세요.", cta: "다운로드" },
  vi: { title: "Trình tải video Instagram", subtitle: "Dán liên kết Instagram để tải video, reel, story hoặc ảnh chỉ trong vài giây.", cta: "Tải xuống" },
  th: { title: "เครื่องมือดาวน์โหลดวิดีโอ Instagram", subtitle: "วางลิงก์ Instagram แล้วดาวน์โหลดวิดีโอ รีล สตอรี่ หรือรูปภาพได้ในไม่กี่วินาที", cta: "ดาวน์โหลด" },
  nl: { title: "Instagram-video-downloader", subtitle: "Plak een Instagram-link en download video's, reels, stories of foto's in seconden.", cta: "Download" },
  pl: { title: "Pobieranie filmów z Instagrama", subtitle: "Wklej link z Instagrama i pobierz wideo, Reels, Stories lub zdjęcia w kilka sekund.", cta: "Pobierz" },
  uk: { title: "Завантажувач відео Instagram", subtitle: "Вставте посилання Instagram і завантажте відео, Reels, Stories або фото за секунди.", cta: "Завантажити" },
  zh: { title: "Instagram 视频下载器", subtitle: "粘贴 Instagram 链接，几秒内下载视频、Reels、故事或图片。", cta: "下载" }
};

export function normalizeLocale(locale: string): Locale {
  return (locales as readonly string[]).includes(locale) ? (locale as Locale) : "en";
}
