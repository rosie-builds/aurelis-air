export type Region = 'Africa' | 'Europe' | 'Middle East' | 'Asia' | 'Americas' | 'Oceania'

export type Airport = {
  code: string
  city: { en: string; ar: string }
  country: { en: string; ar: string }
  countrySlug: string
  region: Region
  lat: number
  lon: number
  tz: string
  hub?: 'CAI' | 'LIS'
}

export const AIRPORTS: Airport[] = [
  { code: 'CAI', city: { en: 'Cairo', ar: 'القاهرة' }, country: { en: 'Egypt', ar: 'مصر' }, countrySlug: 'egypt', region: 'Africa', lat: 30.11, lon: 31.4, tz: 'Africa/Cairo', hub: 'CAI' },
  { code: 'LIS', city: { en: 'Lisbon', ar: 'لشبونة' }, country: { en: 'Portugal', ar: 'البرتغال' }, countrySlug: 'portugal', region: 'Europe', lat: 38.77, lon: -9.13, tz: 'Europe/Lisbon', hub: 'LIS' },
  { code: 'DXB', city: { en: 'Dubai', ar: 'دبي' }, country: { en: 'United Arab Emirates', ar: 'الإمارات العربية المتحدة' }, countrySlug: 'uae', region: 'Middle East', lat: 25.25, lon: 55.36, tz: 'Asia/Dubai' },
  { code: 'DOH', city: { en: 'Doha', ar: 'الدوحة' }, country: { en: 'Qatar', ar: 'قطر' }, countrySlug: 'qatar', region: 'Middle East', lat: 25.27, lon: 51.61, tz: 'Asia/Qatar' },
  { code: 'RUH', city: { en: 'Riyadh', ar: 'الرياض' }, country: { en: 'Saudi Arabia', ar: 'السعودية' }, countrySlug: 'saudi-arabia', region: 'Middle East', lat: 24.96, lon: 46.7, tz: 'Asia/Riyadh' },
  { code: 'JED', city: { en: 'Jeddah', ar: 'جدة' }, country: { en: 'Saudi Arabia', ar: 'السعودية' }, countrySlug: 'saudi-arabia', region: 'Middle East', lat: 21.68, lon: 39.16, tz: 'Asia/Riyadh' },
  { code: 'AMM', city: { en: 'Amman', ar: 'عمّان' }, country: { en: 'Jordan', ar: 'الأردن' }, countrySlug: 'jordan', region: 'Middle East', lat: 31.72, lon: 35.99, tz: 'Asia/Amman' },
  { code: 'BEY', city: { en: 'Beirut', ar: 'بيروت' }, country: { en: 'Lebanon', ar: 'لبنان' }, countrySlug: 'lebanon', region: 'Middle East', lat: 33.82, lon: 35.49, tz: 'Asia/Beirut' },
  { code: 'IST', city: { en: 'Istanbul', ar: 'إسطنبول' }, country: { en: 'Türkiye', ar: 'تركيا' }, countrySlug: 'turkiye', region: 'Europe', lat: 41.28, lon: 28.75, tz: 'Europe/Istanbul' },
  { code: 'ATH', city: { en: 'Athens', ar: 'أثينا' }, country: { en: 'Greece', ar: 'اليونان' }, countrySlug: 'greece', region: 'Europe', lat: 37.94, lon: 23.95, tz: 'Europe/Athens' },
  { code: 'FCO', city: { en: 'Rome', ar: 'روما' }, country: { en: 'Italy', ar: 'إيطاليا' }, countrySlug: 'italy', region: 'Europe', lat: 41.8, lon: 12.25, tz: 'Europe/Rome' },
  { code: 'MAD', city: { en: 'Madrid', ar: 'مدريد' }, country: { en: 'Spain', ar: 'إسبانيا' }, countrySlug: 'spain', region: 'Europe', lat: 40.47, lon: -3.56, tz: 'Europe/Madrid' },
  { code: 'CDG', city: { en: 'Paris', ar: 'باريس' }, country: { en: 'France', ar: 'فرنسا' }, countrySlug: 'france', region: 'Europe', lat: 49.01, lon: 2.55, tz: 'Europe/Paris' },
  { code: 'LHR', city: { en: 'London', ar: 'لندن' }, country: { en: 'United Kingdom', ar: 'المملكة المتحدة' }, countrySlug: 'united-kingdom', region: 'Europe', lat: 51.47, lon: -0.45, tz: 'Europe/London' },
  { code: 'AMS', city: { en: 'Amsterdam', ar: 'أمستردام' }, country: { en: 'Netherlands', ar: 'هولندا' }, countrySlug: 'netherlands', region: 'Europe', lat: 52.31, lon: 4.76, tz: 'Europe/Amsterdam' },
  { code: 'ZRH', city: { en: 'Zurich', ar: 'زيوريخ' }, country: { en: 'Switzerland', ar: 'سويسرا' }, countrySlug: 'switzerland', region: 'Europe', lat: 47.46, lon: 8.55, tz: 'Europe/Zurich' },
  { code: 'CMN', city: { en: 'Casablanca', ar: 'الدار البيضاء' }, country: { en: 'Morocco', ar: 'المغرب' }, countrySlug: 'morocco', region: 'Africa', lat: 33.37, lon: -7.59, tz: 'Africa/Casablanca' },
  { code: 'RAK', city: { en: 'Marrakech', ar: 'مراكش' }, country: { en: 'Morocco', ar: 'المغرب' }, countrySlug: 'morocco', region: 'Africa', lat: 31.6, lon: -8.03, tz: 'Africa/Casablanca' },
  { code: 'TUN', city: { en: 'Tunis', ar: 'تونس' }, country: { en: 'Tunisia', ar: 'تونس' }, countrySlug: 'tunisia', region: 'Africa', lat: 36.85, lon: 10.23, tz: 'Africa/Tunis' },
  { code: 'NBO', city: { en: 'Nairobi', ar: 'نيروبي' }, country: { en: 'Kenya', ar: 'كينيا' }, countrySlug: 'kenya', region: 'Africa', lat: -1.32, lon: 36.93, tz: 'Africa/Nairobi' },
  { code: 'ZNZ', city: { en: 'Zanzibar', ar: 'زنجبار' }, country: { en: 'Tanzania', ar: 'تنزانيا' }, countrySlug: 'tanzania', region: 'Africa', lat: -6.22, lon: 39.22, tz: 'Africa/Dar_es_Salaam' },
  { code: 'CPT', city: { en: 'Cape Town', ar: 'كيب تاون' }, country: { en: 'South Africa', ar: 'جنوب أفريقيا' }, countrySlug: 'south-africa', region: 'Africa', lat: -33.97, lon: 18.6, tz: 'Africa/Johannesburg' },
  { code: 'JNB', city: { en: 'Johannesburg', ar: 'جوهانسبرغ' }, country: { en: 'South Africa', ar: 'جنوب أفريقيا' }, countrySlug: 'south-africa', region: 'Africa', lat: -26.14, lon: 28.25, tz: 'Africa/Johannesburg' },
  { code: 'ADD', city: { en: 'Addis Ababa', ar: 'أديس أبابا' }, country: { en: 'Ethiopia', ar: 'إثيوبيا' }, countrySlug: 'ethiopia', region: 'Africa', lat: 8.98, lon: 38.8, tz: 'Africa/Addis_Ababa' },
  { code: 'MLE', city: { en: 'Malé', ar: 'ماليه' }, country: { en: 'Maldives', ar: 'المالديف' }, countrySlug: 'maldives', region: 'Asia', lat: 4.19, lon: 73.5, tz: 'Indian/Maldives' },
  { code: 'BOM', city: { en: 'Mumbai', ar: 'مومباي' }, country: { en: 'India', ar: 'الهند' }, countrySlug: 'india', region: 'Asia', lat: 19.09, lon: 72.87, tz: 'Asia/Kolkata' },
  { code: 'BKK', city: { en: 'Bangkok', ar: 'بانكوك' }, country: { en: 'Thailand', ar: 'تايلاند' }, countrySlug: 'thailand', region: 'Asia', lat: 13.69, lon: 100.75, tz: 'Asia/Bangkok' },
  { code: 'SIN', city: { en: 'Singapore', ar: 'سنغافورة' }, country: { en: 'Singapore', ar: 'سنغافورة' }, countrySlug: 'singapore', region: 'Asia', lat: 1.36, lon: 103.99, tz: 'Asia/Singapore' },
  { code: 'HND', city: { en: 'Tokyo', ar: 'طوكيو' }, country: { en: 'Japan', ar: 'اليابان' }, countrySlug: 'japan', region: 'Asia', lat: 35.55, lon: 139.78, tz: 'Asia/Tokyo' },
  { code: 'HKG', city: { en: 'Hong Kong', ar: 'هونغ كونغ' }, country: { en: 'Hong Kong', ar: 'هونغ كونغ' }, countrySlug: 'hong-kong', region: 'Asia', lat: 22.31, lon: 113.91, tz: 'Asia/Hong_Kong' },
  { code: 'ICN', city: { en: 'Seoul', ar: 'سيول' }, country: { en: 'South Korea', ar: 'كوريا الجنوبية' }, countrySlug: 'south-korea', region: 'Asia', lat: 37.46, lon: 126.44, tz: 'Asia/Seoul' },
  { code: 'JFK', city: { en: 'New York', ar: 'نيويورك' }, country: { en: 'United States', ar: 'الولايات المتحدة' }, countrySlug: 'united-states', region: 'Americas', lat: 40.64, lon: -73.78, tz: 'America/New_York' },
  { code: 'YYZ', city: { en: 'Toronto', ar: 'تورونتو' }, country: { en: 'Canada', ar: 'كندا' }, countrySlug: 'canada', region: 'Americas', lat: 43.68, lon: -79.63, tz: 'America/Toronto' },
  { code: 'GRU', city: { en: 'São Paulo', ar: 'ساو باولو' }, country: { en: 'Brazil', ar: 'البرازيل' }, countrySlug: 'brazil', region: 'Americas', lat: -23.43, lon: -46.47, tz: 'America/Sao_Paulo' },
  { code: 'MEX', city: { en: 'Mexico City', ar: 'مكسيكو سيتي' }, country: { en: 'Mexico', ar: 'المكسيك' }, countrySlug: 'mexico', region: 'Americas', lat: 19.44, lon: -99.07, tz: 'America/Mexico_City' },
  { code: 'SYD', city: { en: 'Sydney', ar: 'سيدني' }, country: { en: 'Australia', ar: 'أستراليا' }, countrySlug: 'australia', region: 'Oceania', lat: -33.94, lon: 151.18, tz: 'Australia/Sydney' },
]

export const HUBS = AIRPORTS.filter((a) => a.hub)
export const airportByCode = (code: string) => AIRPORTS.find((a) => a.code === code.toUpperCase())
