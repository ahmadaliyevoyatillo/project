export interface Country {
  name: string;
  nameUz: string;
  capital: string;
  capitalUz: string;
  population: string;
  area: string;
  continent: string;
  region: string;
  languages: string[];
  currency: string;
  currencyCode: string;
  timezone: string;
  climate: string;
  government: string;
  independence: string;
  flag: string;
  lat: number;
  lng: number;
  historyUz: string;
}

export const allCountries: Country[] = [
  {
    name: "Uzbekistan",
    nameUz: "O'zbekiston",
    capital: "Tashkent",
    capitalUz: "Toshkent",
    population: "36 million",
    area: "448,978 km²",
    continent: "Asia",
    region: "Markaziy Osiyo",
    languages: ["O'zbek"],
    currency: "So'm",
    currencyCode: "UZS",
    timezone: "UTC+5",
    climate: "Kontinental",
    government: "Respublika",
    independence: "1991",
    flag: "🇺🇿",
    lat: 41.3775,
    lng: 64.5853,
    historyUz: "Buyuk Ipak yo'li markazi. Amir Temur saltanati va qadimiy Buxoro, Samarqand, Xiva shaharlari bilan mashhur."
  },
  {
    name: "Afghanistan",
    nameUz: "Afg'oniston",
    capital: "Kabul",
    capitalUz: "Kobul",
    population: "41 million",
    area: "652,230 km²",
    continent: "Asia",
    region: "Janubiy Osiyo",
    languages: ["Pashtu", "Dari"],
    currency: "Afghani",
    currencyCode: "AFN",
    timezone: "UTC+4:30",
    climate: "Qurg'oqchil",
    government: "Muvaqqat hukumat",
    independence: "1919",
    flag: "🇦🇫",
    lat: 33.9391,
    lng: 67.7100,
    historyUz: "Qadimiy Kushon imperiyasi va G'aznaviylar davlati markazi bo'lgan."
  },
  {
    name: "Albania",
    nameUz: "Albaniya",
    capital: "Tirana",
    capitalUz: "Tirana",
    population: "2.8 million",
    area: "28,748 km²",
    continent: "Europe",
    region: "Bolqon",
    languages: ["Alban"],
    currency: "Lek",
    currencyCode: "ALL",
    timezone: "UTC+1",
    climate: "O'rtayer dengizi",
    government: "Respublika",
    independence: "1912",
    flag: "🇦🇱",
    lat: 41.1533,
    lng: 20.1683,
    historyUz: "Skanderbeg boshchiligida Usmonlilarga qarshi qarshilik ko'rsatgan milliy qahramonlik tarixiga ega."
  },
  {
    name: "Algeria",
    nameUz: "Jazoir",
    capital: "Algiers",
    capitalUz: "Jazoir",
    population: "45 million",
    area: "2,381,741 km²",
    continent: "Africa",
    region: "Shimoliy Afrika",
    languages: ["Arab", "Berber"],
    currency: "Dinar",
    currencyCode: "DZD",
    timezone: "UTC+1",
    climate: "O'rtayer dengizi/Cho'l",
    government: "Respublika",
    independence: "1962",
    flag: "🇩🇿",
    lat: 28.0339,
    lng: 1.6596,
    historyUz: "Fransiya mustamlakasidan ozod bo'lish uchun 8 yillik shiddatli urush olib borgan."
  },
  {
    name: "Andorra",
    nameUz: "Andorra",
    capital: "Andorra la Vella",
    capitalUz: "Andorra-la-Velya",
    population: "77,000",
    area: "468 km²",
    continent: "Europe",
    region: "Janubiy Yevropa",
    languages: ["Katalan"],
    currency: "Euro",
    currencyCode: "EUR",
    timezone: "UTC+1",
    climate: "Tog' iqlimi",
    government: "Konstitutsion monarxiya",
    independence: "1278",
    flag: "🇦🇩",
    lat: 42.5063,
    lng: 1.5218,
    historyUz: "Fransiya va Ispaniya o'rtasidagi bufer davlat sifatida tashkil etilgan."
  },
  {
    name: "Angola",
    nameUz: "Angola",
    capital: "Luanda",
    capitalUz: "Luanda",
    population: "35 million",
    area: "1,246,700 km²",
    continent: "Africa",
    region: "Markaziy Afrika",
    languages: ["Portugal"],
    currency: "Kwanza",
    currencyCode: "AOA",
    timezone: "UTC+1",
    climate: "Tropik",
    government: "Respublika",
    independence: "1975",
    flag: "🇦🇴",
    lat: -11.2027,
    lng: 17.8739,
    historyUz: "Portugaliya mustamlakasi bo'lgan va mustaqillikdan keyin uzoq muddatli fuqarolar urushini boshdan kechirgan."
  },
  {
    name: "Argentina",
    nameUz: "Argentina",
    capital: "Buenos Aires",
    capitalUz: "Buenos-Ayres",
    population: "46 million",
    area: "2,780,400 km²",
    continent: "South America",
    region: "Janubiy Amerika",
    languages: ["Ispan"],
    currency: "Peso",
    currencyCode: "ARS",
    timezone: "UTC-3",
    climate: "Har xil",
    government: "Respublika",
    independence: "1816",
    flag: "🇦🇷",
    lat: -38.4161,
    lng: -63.6167,
    historyUz: "Ispaniya imperiyasidan ozod bo'lishda Xose de San Martin muhim rol o'ynagan."
  },
  {
    name: "Armenia",
    nameUz: "Armaniston",
    capital: "Yerevan",
    capitalUz: "Yerevan",
    population: "2.8 million",
    area: "29,743 km²",
    continent: "Asia",
    region: "Kavkaz",
    languages: ["Arman"],
    currency: "Dram",
    currencyCode: "AMD",
    timezone: "UTC+4",
    climate: "Kontinental",
    government: "Respublika",
    independence: "1991",
    flag: "🇦🇲",
    lat: 40.0691,
    lng: 45.0382,
    historyUz: "Dunyoda birinchi bo'lib xristianlikni davlat dini sifatida qabul qilgan (milodiy 301-yil)."
  },
  {
    name: "Australia",
    nameUz: "Avstraliya",
    capital: "Canberra",
    capitalUz: "Kanberra",
    population: "26 million",
    area: "7,692,024 km²",
    continent: "Oceania",
    region: "Avstraliya",
    languages: ["Ingliz"],
    currency: "Dollar",
    currencyCode: "AUD",
    timezone: "UTC+8 to +11",
    climate: "Qurg'oqchil",
    government: "Konstitutsion monarxiya",
    independence: "1901",
    flag: "🇦🇺",
    lat: -25.2744,
    lng: 133.7751,
    historyUz: "Dastlab Buyuk Britaniya tomonidan mahbuslar koloniyasi sifatida foydalanilgan."
  },
  // ... 195 ta davlat uchun ma'lumotlar shu formatda davom etadi
];