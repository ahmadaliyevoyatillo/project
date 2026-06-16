import { useState, useEffect, useRef, useCallback } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import {
  Globe, Layers, X, RotateCcw, Sun, Moon, Map,
  Compass, Sparkles, HelpCircle,
  Rocket,
  BookOpen, Flag,
  Globe2,
  ChevronRight, ChevronDown, Search, Home,
  Play, Pause
} from 'lucide-react';
import { WorldMap2D } from './WorldMap2D';
import { allCountries, type Country } from './countries';
interface GradeContent {
  grade: string;
  title: string;
  topics: { title: string; content: string }[];
  color: string;
  icon: typeof Globe;
}

interface HistoryEvent {
  id: string;
  title: string;
  year: string;
  description: string;
  location: { lat: number; lng: number };
  type: 'war' | 'birth' | 'discovery';
}

type TabType = 'home' | 'globe' | 'map2d' | 'countries' | 'space' | 'grades' | 'history';
type GradeType = '5' | '6' | '7' | '8' | '9' | '10' | '11';
type LessonType = 'rotation' | 'daynight' | 'seasons' | 'latitude' | 'longitude' | 'continents' | 'oceans' | 'plates' | 'atmosphere' | 'water' | null;

// Countries data is now imported from allCountries
const countriesData = allCountries;

// Grade content data
const gradesData: GradeContent[] = [
  {
    grade: "5",
    title: "5-sinf Geografiya",
    color: "from-pink-400 to-rose-500",
    icon: Globe,
    topics: [
      { title: "Yer sayyorasi", content: "Yer - Quyosh tizimidagi uchinchi sayyora. Radiusi 6,371 km, massasi 5.97×10²⁴ kg. Quyoshdan o'rtacha masofa 149.6 million km." },
      { title: "Globus va xarita", content: "Globus - Yerning kichiklashtirilgan modeli. Xarita - Yer yuzasining tekislikdagi tasviri." },
      { title: "Yerning shakli va harakatlari", content: "Yer sharsimon shaklda. O'qi atrofida 23 soat 56 daqiqada aylanadi. Quyosh atrofini 365.25 kunda aylanadi." },
      { title: "Materiklar va okeanlar", content: "7 ta materik: Osiyo, Afrika, Shimoliy Amerika, Janubiy Amerika, Antarktida, Yevropa, Avstraliya. 5 ta okean." },
      { title: "Atmosfera", content: "Yerning havo qobig'i. Asosan azot (78%) va kislorod (21%)." },
      { title: "Gidrosfera", content: "Yerdagi barcha suvlar: okeanlar, daryolar, ko'llar, muzliklar." },
      { title: "Biosfera", content: "Yerda hayot mavjud bo'lgan qatlam." }
    ]
  },
  {
    grade: "6",
    title: "6-sinf Geografiya",
    color: "from-orange-400 to-amber-500",
    icon: Globe,
    topics: [
      { title: "Litosfera", content: "Yerning qattiq qobig'i. Tektonik plitalardan tuzilgan." },
      { title: "Tog'lar va tekisliklar", content: "Tog baland tog' - Everest (8,849 m)." },
      { title: "Iqlim va ob-havo", content: "Iqlim - uzoq vaqt davomida shakllangan ob-havo rejimi." },
      { title: "Daryolar, ko'llar", content: "Eng uzun daryo - Nil (6,650 km)." },
      { title: "Tabiat zonalari", content: "Ekvatorial o'rmonlar, savannalar, cho'llar, tayga, tundra." }
    ]
  },
  {
    grade: "7",
    title: "7-sinf Geografiya",
    color: "from-yellow-400 to-lime-500",
    icon: Compass,
    topics: [
      { title: "Afrika", content: "Maydoni 30.3 million km². 54 ta davlat. Eng baland tog'i - Kilimanjaro." },
      { title: "Avstraliya va Okeaniya", content: "Eng kichik materik. Buyuk To'siq rif." },
      { title: "Antarktida", content: "Eng sovuq qit'a. Aholisi yo'q." },
      { title: "Janubiy Amerika", content: "Amazon o'rmonlari - eng katta." },
      { title: "Shimoliy Amerika", content: "Buyuk ko'llar, Grand Canyon." },
      { title: "Yevrosiyo", content: "Eng katta qit'a." }
    ]
  },
  {
    grade: "8",
    title: "8-sinf (O'zbekiston)",
    color: "from-green-400 to-emerald-500",
    icon: Flag,
    topics: [
      { title: "Geografik o'rni", content: "Markaziy Osiyoda. Maydoni 448,978 km²." },
      { title: "Relyefi", content: "Tyan-Shan, Pomir tog'lari. Farg'ona vodiysi." },
      { title: "Foydali qazilmalari", content: "Oltin, uran, neft, tabiiy gaz." },
      { title: "Iqlimi", content: "Kontinental. Yoz issiq (45°C), qish sovuq (-20°C)." },
      { title: "Ichki suvlari", content: "Amudaryo, Sirdaryo." },
      { title: "Aholisi", content: "35.5 million." }
    ]
  },
  {
    grade: "9",
    title: "9-sinf Geografiya",
    color: "from-cyan-400 to-blue-500",
    icon: Globe2,
    topics: [
      { title: "Jahon aholisi", content: "8 milliard aholi (2024)." },
      { title: "Dunyo mamlakatlari", content: "195 ta davlat." },
      { title: "Sanoat", content: "Konchilik, mashinasozlik." },
      { title: "Transport", content: "Avia, temir yo'l, dengiz." }
    ]
  },
  {
    grade: "10",
    title: "10-sinf Geografiya",
    color: "from-indigo-400 to-violet-500",
    icon: Globe,
    topics: [
      { title: "Iqtisodiy geografiya", content: "Iqtisodiyotning hududiy tashkili." },
      { title: "Geosiyosat", content: "Davlatlarning siyosiy manfaatlari." },
      { title: "Jahon iqtisodiyoti", content: "Global iqtisodiy tizim." }
    ]
  },
  {
    grade: "11",
    title: "11-sinf Geografiya",
    color: "from-fuchsia-400 to-pink-500",
    icon: Sparkles,
    topics: [
      { title: "Globalizatsiya", content: "Dunyo mamlakatlarining birlashuvi." },
      { title: "Barqaror rivojlanish", content: "Atrof-muhitni saqlash." },
      { title: "Ekologik muammolar", content: "Iqlim o'zgarishi." }
    ]
  }
];

// Quiz questions
const quizQuestionsByGrade: Record<GradeType, { question: string; options: string[]; correct: number; explanation: string }[]> = {
  "5": [
    { question: "Yerning o'rtacha radiusi qancha?", options: ["5,378 km", "6,371 km", "7,492 km", "4,256 km"], correct: 1, explanation: "Yer o'rtacha 6,371 km radiusga ega." },
    { question: "Yer yuzasining qancha qismi suv?", options: ["51%", "61%", "71%", "81%"], correct: 2, explanation: "Yer yuzasining 71% suv bilan qoplangan." },
    { question: "Yer Quyosh atrofida qancha vaqtda aylanadi?", options: ["365 kun", "365.25 kun", "366 kun", "400 kun"], correct: 1, explanation: "365.25 kun - shuning uchun kabisa yili bor." },
    { question: "Eng kichik materik qaysi?", options: ["Yevropa", "Afrika", "Avstraliya", "Antarktida"], correct: 2, explanation: "Avstraliya eng kichik materik hisoblanadi." },
    { question: "Eng katta okean qaysi?", options: ["Atlantika", "Hind", "Tinch", "Shimoliy Muz"], correct: 2, explanation: "Tinch okeani eng katta va eng chuqur okeandir." },
    { question: "Yer atmosferasining eng quyi qatlami?", options: ["Stratosfera", "Mezosfera", "Troposfera", "Termosfera"], correct: 2, explanation: "Barcha ob-havo hodisalari troposferada sodir bo'ladi." }
  ],
  "6": [
    { question: "Eng baland tog' qaysi?", options: ["Kilimanjaro", "K2", "Everest", "Elbrus"], correct: 2, explanation: "Everest - 8,849 metr." },
    { question: "Atmosferada qaysi gaz eng ko'p?", options: ["Kislorod", "Azot", "Karbon", "Vodorod"], correct: 1, explanation: "Atmosfera 78% azotdan iborat." },
    { question: "Eng uzun daryo qaysi?", options: ["Amazonka", "Missisipi", "Nil", "Yangtze"], correct: 2, explanation: "Nil - 6,650 km." }
  ],
  "7": [
    { question: "Afrikada nechta davlat?", options: ["44", "54", "64", "34"], correct: 1, explanation: "Afrikada 54 ta mustaqil davlat." },
    { question: "Eng kichik materik?", options: ["Yevropa", "Avstraliya", "Antarktida", "Janubiy Amerika"], correct: 1, explanation: "Avstraliya - 7.7 million km²." }
  ],
  "8": [
    { question: "O'zbekiston maydoni?", options: ["348,978 km²", "448,978 km²", "548,978 km²", "248,978 km²"], correct: 1, explanation: "448,978 km²." },
    { question: "O'zbekiston aholisi?", options: ["25", "35", "45", "15"], correct: 1, explanation: "Taxminan 35.5 million." }
  ],
  "9": [
    { question: "Dunyo aholisi?", options: ["6 mlrd", "7 mlrd", "8 mlrd", "9 mlrd"], correct: 2, explanation: "2024 yil - 8 milliard." },
    { question: "BMTga nechta davlat a'zo?", options: ["183", "193", "203", "173"], correct: 1, explanation: "193 ta davlat a'zo." }
  ],
  "10": [
    { question: "BMT qachon tashkil etilgan?", options: ["1919", "1945", "1991", "2000"], correct: 1, explanation: "1945 yil 24 oktyabr." }
  ],
  "11": [
    { question: "Globalizatsiya nima?", options: ["Izolyatsiya", "Birlashish", "Ajralish", "Urush"], correct: 1, explanation: "Mamlakatlarning birlashuvi." }
  ]
};

// Space data
const spaceData = {
  planets: [
    { name: "Merkuriy", nameUz: "Merkuriy", distance: "57.9 mln km", diameter: "4,879 km", period: "88 kun", moons: 0, color: "from-gray-400 to-gray-600", temp: "-180°C dan 430°C" },
    { name: "Venera", nameUz: "Venera", distance: "108.2 mln km", diameter: "12,104 km", period: "225 kun", moons: 0, color: "from-amber-400 to-orange-500", temp: "465°C" },
    { name: "Yer", nameUz: "Yer", distance: "149.6 mln km", diameter: "12,742 km", period: "365.25 kun", moons: 1, color: "from-blue-400 to-cyan-500", temp: "15°C" },
    { name: "Mars", nameUz: "Mars", distance: "227.9 mln km", diameter: "6,779 km", period: "687 kun", moons: 2, color: "from-red-500 to-orange-600", temp: "-65°C" },
    { name: "Yupiter", nameUz: "Yupiter", distance: "778.5 mln km", diameter: "139,820 km", period: "12 yil", moons: 95, color: "from-orange-400 to-amber-500", temp: "-110°C" },
    { name: "Saturn", nameUz: "Saturn", distance: "1.4 mlrd km", diameter: "116,460 km", period: "29 yil", moons: 146, color: "from-yellow-400 to-amber-400", temp: "-140°C" },
    { name: "Uran", nameUz: "Uran", distance: "2.9 mlrd km", diameter: "50,724 km", period: "84 yil", moons: 28, color: "from-cyan-300 to-teal-400", temp: "-195°C" },
    { name: "Neptun", nameUz: "Neptun", distance: "4.5 mlrd km", diameter: "49,244 km", period: "165 yil", moons: 16, color: "from-blue-500 to-indigo-600", temp: "-200°C" }
  ]
};

// Geography lesson animations
const geographyLessons = [
  {
    id: 'rotation' as LessonType,
    title: "Yerning O'qi Atrofida Aylanishi",
    description: "Yer o'z o'qi atrofida 23 soat 56 daqiqada aylanadi. Bu kun va tunni hosil qiladi.",
    animation: "rotate"
  },
  {
    id: 'daynight' as LessonType,
    title: "Kun va Tun",
    description: "Quyosh nuri tushgan tomonga kun, aks tarafda tun bo'ladi.",
    animation: "daynight"
  },
  {
    id: 'seasons' as LessonType,
    title: "Mavsumlar",
    description: "Yer o'qi 23.5° egilganligi sababli mavsumlar o'zgaradi.",
    animation: "seasons"
  },
  {
    id: 'latitude' as LessonType,
    title: "Kengliklar",
    description: "Ekvator (0°), Tropiklar (23.5°), Qutblar (66.5°).",
    animation: "latitude"
  },
  {
    id: 'longitude' as LessonType,
    title: "Uzunliklar",
    description: "Grinvich meridiani (0°) - bosh meridian.",
    animation: "longitude"
  },
  {
    id: 'continents' as LessonType,
    title: "Qit'alar",
    description: "7 ta qit'a: Osiyo, Afrika, Shimoliy Amerika, Janubiy Amerika, Antarktida, Yevropa, Avstraliya.",
    animation: "continents"
  },
  {
    id: 'oceans' as LessonType,
    title: "Okeanlar",
    description: "5 ta okean: Tinch, Atlantika, Hind, Janubiy, Shimoliy Muz.",
    animation: "oceans"
  },
  {
    id: 'plates' as LessonType,
    title: "Tektonik Plitalar",
    description: "Yer qobig'i 15 ta asosiy plitalardan tuzilgan.",
    animation: "plates"
  },
  {
    id: 'atmosphere' as LessonType,
    title: "Atmosfera Qatlamlari",
    description: "Troposfera, Stratosfera, Mezosfera, Termosfera, Ekzosfera.",
    animation: "atmosphere"
  },
  {
    id: 'water' as LessonType,
    title: "Suv Aylanishi",
    description: "Bug'lanish -> Bulutlar -> Yog'in -> Daryolar -> Okean.",
    animation: "water"
  }
];

// Convert lat/lng to 3D position on sphere
function latLngToVector3(lat: number, lng: number, radius: number): THREE.Vector3 {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lng + 180) * (Math.PI / 180);
  return new THREE.Vector3(
    -radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta)
  );
}

const textureUrls = {
  dayNatural: 'https://threejs.org/examples/textures/planets/earth_atmos_2048.jpg',
  night: 'https://threejs.org/examples/textures/planets/earth_lights_2048.png',
  clouds: 'https://threejs.org/examples/textures/planets/earth_clouds_1024.png'
};

function App() {
  const containerRef = useRef<HTMLDivElement>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const earthRef = useRef<THREE.Mesh | null>(null);
  const cloudsRef = useRef<THREE.Mesh | null>(null);
  const markersRef = useRef<THREE.Group | null>(null);
  const animationRef = useRef<number | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const lessonObjectsRef = useRef<THREE.Group | null>(null);

  const [selectedCountry, setSelectedCountry] = useState<Country | null>(null);
  const [isNight, setIsNight] = useState(false);
  const [autoRotate, setAutoRotate] = useState(true);
  const [showClouds, setShowClouds] = useState(true);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<TabType>('home');
  const [selectedGrade, setSelectedGrade] = useState<GradeType>('5');
  const [selectedTopic, setSelectedTopic] = useState<number | null>(null);
  const [quizIndex, setQuizIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [showQuizAnswer, setShowQuizAnswer] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [quizComplete, setQuizComplete] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeLesson, setActiveLesson] = useState<LessonType>(null);
  const [lessonPlaying, setLessonPlaying] = useState(false);
  const [historySearchQuery, setHistorySearchQuery] = useState('');
  const [historyTypeFilter, setHistoryTypeFilter] = useState<'all' | 'war' | 'birth' | 'discovery'>('all');

  const currentGradeData = gradesData.find(g => g.grade === selectedGrade);
  const currentQuiz = quizQuestionsByGrade[selectedGrade];

const historyEvents: HistoryEvent[] = [
  {
    id: "1",
    title: "Amir Temur tavalludi",
    year: "1336",
    description: "Buyuk sarkarda Amir Temur tavallud topgan.",
    location: { lat: 39.05, lng: 66.83 },
    type: "birth"
  },
  {
    id: "2",
    title: "Mirzo Ulug'bek tavalludi",
    year: "1394",
    description: "Mashhur astronom va hukmdor Mirzo Ulug'bek tug'ilgan.",
    location: { lat: 39.65, lng: 66.97 },
    type: "birth"
  },
  {
    id: "3",
    title: "Amerika kashf etilishi",
    year: "1492",
    description: "Xristofor Kolumb Amerika qit'asiga yetib borgan.",
    location: { lat: 25, lng: -75 },
    type: "discovery"
  },
  {
    id: "4",
    title: "Zahiriddin Muhammad Bobur tavalludi",
    year: "1483",
    description: "Boburiylar sulolasi asoschisi Bobur tug'ilgan.",
    location: { lat: 40.38, lng: 71.78 },
    type: "birth"
  },
  {
    id: "5",
    title: "Buxoro amirligi tashkil topdi",
    year: "1785",
    description: "Buxoro amirligi rasman tashkil topgan.",
    location: { lat: 39.77, lng: 64.43 },
    type: "discovery"
  },
  {
    id: "6",
    title: "Napoleon urushlari",
    year: "1803",
    description: "Yevropada Napoleon urushlari boshlandi.",
    location: { lat: 48.85, lng: 2.35 },
    type: "war"
  },
  {
    id: "7",
    title: "Birinchi jahon urushi",
    year: "1914",
    description: "Dunyo tarixidagi yirik urushlardan biri boshlandi.",
    location: { lat: 48.20, lng: 16.37 },
    type: "war"
  },
  {
    id: "8",
    title: "Ikkinchi jahon urushi",
    year: "1939",
    description: "Eng yirik jahon urushi boshlandi.",
    location: { lat: 52.22, lng: 21.01 },
    type: "war"
  },
  {
    id: "9",
    title: "BMT tashkil etildi",
    year: "1945",
    description: "Birlashgan Millatlar Tashkiloti tuzildi.",
    location: { lat: 40.71, lng: -74.00 },
    type: "discovery"
  },
  {
    id: "10",
    title: "Yuriy Gagarin kosmosga uchdi",
    year: "1961",
    description: "Insoniyat tarixidagi birinchi kosmik parvoz.",
    location: { lat: 45.92, lng: 63.34 },
    type: "discovery"
  },
  {
    id: "11",
    title: "Oyga ilk qadam",
    year: "1969",
    description: "Inson ilk marta Oy yuzasiga qadam qo'ydi.",
    location: { lat: 28.57, lng: -80.65 },
    type: "discovery"
  },
  {
    id: "12",
    title: "O'zbekiston Mustaqilligi",
    year: "1991",
    description: "O'zbekiston Respublikasi mustaqillikka erishdi.",
    location: { lat: 41.31, lng: 69.24 },
    type: "discovery"
  },
  {
    id: "13",
    title: "Toshkent metropoliteni",
    year: "1977",
    description: "Markaziy Osiyodagi birinchi metro ishga tushdi.",
    location: { lat: 41.31, lng: 69.28 },
    type: "discovery"
  },
  {
    id: "14",
    title: "Internet ommalashuvi",
    year: "1995",
    description: "Internet butun dunyoda keng tarqala boshladi.",
    location: { lat: 37.38, lng: -122.08 },
    type: "discovery"
  },
  {
    id: "15",
    title: "COVID-19 pandemiyasi",
    year: "2020",
    description: "Jahon bo'ylab pandemiya e'lon qilindi.",
    location: { lat: 30.59, lng: 114.30 },
    type: "discovery"
  }
];
const filteredHistoryEvents = historyEvents
  .filter(event => {
    const matchesSearch =
      event.year.includes(historySearchQuery) ||
      event.title.toLowerCase().includes(historySearchQuery.toLowerCase());

    const matchesType =
      historyTypeFilter === 'all' ||
      event.type === historyTypeFilter;

    return matchesSearch && matchesType;
  })
  


  const filteredCountries = countriesData.filter(c =>
    c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.nameUz.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Create animated lesson objects on the globe
  const createLessonObjects = useCallback(() => {
    if (!sceneRef.current) return;

    // Clear previous lesson objects
    if (lessonObjectsRef.current) {
      sceneRef.current.remove(lessonObjectsRef.current);
    }

    const lessonGroup = new THREE.Group();
    lessonObjectsRef.current = lessonGroup;

    if (activeLesson === 'latitude') {
      // Draw latitude lines
      const latitudes = [
        { lat: 0, name: 'Ekvator', color: 0xff0000 },
        { lat: 23.5, name: 'Tropik Saraton', color: 0xff6600 },
        { lat: -23.5, name: 'Tropik Capricorn', color: 0xff6600 },
        { lat: 66.5, name: 'Arktika doirasi', color: 0x0066ff },
        { lat: -66.5, name: 'Antarktika doirasi', color: 0x0066ff },
      ];

      latitudes.forEach(({ lat, color }) => {
        const points: THREE.Vector3[] = [];
        for (let lng = -180; lng <= 180; lng += 5) {
          points.push(latLngToVector3(lat, lng, 1.01));
        }
        const geometry = new THREE.BufferGeometry().setFromPoints(points);
        const material = new THREE.LineBasicMaterial({ color, linewidth: 2 });
        const line = new THREE.Line(geometry, material);
        lessonGroup.add(line);
      });
    }

    if (activeLesson === 'longitude') {
      // Draw longitude lines
      const longitudes = [0, 30, 60, 90, 120, 150, 180, -30, -60, -90, -120, -150];
      longitudes.forEach((lng) => {
        const points: THREE.Vector3[] = [];
        for (let lat = -85; lat <= 85; lat += 5) {
          points.push(latLngToVector3(lat, lng, 1.01));
        }
        const geometry = new THREE.BufferGeometry().setFromPoints(points);
        const material = new THREE.LineBasicMaterial({
          color: lng === 0 ? 0x00ff00 : 0xffff00,
          linewidth: lng === 0 ? 3 : 1
        });
        const line = new THREE.Line(geometry, material);
        lessonGroup.add(line);
      });
    }

    if (activeLesson === 'continents') {
      // Highlight continents with different colored markers
      const continentMarkers = [
        { name: 'Osiyo', lat: 35, lng: 100, color: 0xff0000 },
        { name: 'Afrika', lat: 0, lng: 20, color: 0xff9900 },
        { name: 'Shimoliy Amerika', lat: 45, lng: -100, color: 0x00ff00 },
        { name: 'Janubiy Amerika', lat: -15, lng: -60, color: 0x00ffff },
        { name: 'Yevropa', lat: 50, lng: 10, color: 0x0000ff },
        { name: 'Avstraliya', lat: -25, lng: 135, color: 0xff00ff },
        { name: 'Antarktida', lat: -80, lng: 0, color: 0xffffff },
      ];

      continentMarkers.forEach(({ lat, lng, color }) => {
        const pos = latLngToVector3(lat, lng, 1.02);
        const geometry = new THREE.SphereGeometry(0.05, 16, 16);
        const material = new THREE.MeshBasicMaterial({ color });
        const marker = new THREE.Mesh(geometry, material);
        marker.position.copy(pos);
        lessonGroup.add(marker);

        // Add ring
        const ringGeometry = new THREE.RingGeometry(0.07, 0.09, 32);
        const ringMaterial = new THREE.MeshBasicMaterial({ color, side: THREE.DoubleSide, transparent: true, opacity: 0.5 });
        const ring = new THREE.Mesh(ringGeometry, ringMaterial);
        ring.position.copy(pos);
        ring.lookAt(new THREE.Vector3(0, 0, 0));
        lessonGroup.add(ring);
      });
    }

    if (activeLesson === 'oceans') {
      // Label oceans
      const oceanMarkers = [
        { name: 'Tinch okeani', lat: 0, lng: -150, color: 0x0088ff },
        { name: 'Atlantika okeani', lat: 25, lng: -40, color: 0x0044ff },
        { name: 'Hind okeani', lat: -20, lng: 80, color: 0x00ffff },
        { name: 'Shimoliy Muz okeani', lat: 85, lng: 0, color: 0xaaddff },
        { name: 'Janubiy okean', lat: -60, lng: 0, color: 0x88ccff },
      ];

      oceanMarkers.forEach(({ lat, lng, color }) => {
        const pos = latLngToVector3(lat, lng, 1.01);
        const geometry = new THREE.SphereGeometry(0.08, 16, 16);
        const material = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.7 });
        const marker = new THREE.Mesh(geometry, material);
        marker.position.copy(pos);
        lessonGroup.add(marker);
      });
    }

    if (activeLesson === 'daynight') {
      // Terminator line (day/night boundary)
      const sunAngle = (Date.now() / 5000) % (2 * Math.PI);
      const points: THREE.Vector3[] = [];

      for (let lat = -85; lat <= 85; lat += 3) {
        const lng = (sunAngle * 180 / Math.PI) - 180;
        points.push(latLngToVector3(lat, lng, 1.01));
      }

      const geometry = new THREE.BufferGeometry().setFromPoints(points);
      const material = new THREE.LineBasicMaterial({ color: 0xffff00, linewidth: 2 });
      const line = new THREE.Line(geometry, material);
      lessonGroup.add(line);
    }

    sceneRef.current.add(lessonGroup);
  }, [activeLesson]);

  // Create 3D Globe
  const createEarth = useCallback(async () => {
    if (!containerRef.current) return;

    const scene = new THREE.Scene();
    sceneRef.current = scene;

    const camera = new THREE.PerspectiveCamera(45, containerRef.current.clientWidth / containerRef.current.clientHeight, 0.1, 1000);
    camera.position.set(0, 0, 3);
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(containerRef.current.clientWidth, containerRef.current.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x0a0a1f);
    containerRef.current.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.minDistance = 1.5;
    controls.maxDistance = 10;
    controls.autoRotate = autoRotate;
    controls.autoRotateSpeed = 0.5;
    controlsRef.current = controls;

    // Stars
    const starsGeometry = new THREE.BufferGeometry();
    const starsVertices = [];
    for (let i = 0; i < 8000; i++) {
      starsVertices.push(
        (Math.random() - 0.5) * 200,
        (Math.random() - 0.5) * 200,
        (Math.random() - 0.5) * 200
      );
    }
    starsGeometry.setAttribute('position', new THREE.Float32BufferAttribute(starsVertices, 3));
    scene.add(new THREE.Points(starsGeometry, new THREE.PointsMaterial({ color: 0xffffff, size: 0.015, sizeAttenuation: true })));

    // Lighting
    scene.add(new THREE.AmbientLight(0x333340));
    const sunLight = new THREE.DirectionalLight(0xffffff, isNight ? 0.3 : 1.5);
    sunLight.position.set(5, 3, 5);
    scene.add(sunLight);

    // Atmosphere glow
    const atmosMat = new THREE.ShaderMaterial({
      vertexShader: `varying vec3 vNormal; void main() { vNormal = normalize(normalMatrix * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
      fragmentShader: `varying vec3 vNormal; void main() { float intensity = pow(0.65 - dot(vNormal, vec3(0.0, 0.0, 1.0)), 2.0); gl_FragColor = vec4(0.4, 0.7, 1.0, 1.0) * intensity; }`,
      blending: THREE.AdditiveBlending, side: THREE.BackSide, transparent: true
    });
    scene.add(new THREE.Mesh(new THREE.SphereGeometry(1.02, 64, 64), atmosMat));

    // Load textures
    const loader = new THREE.TextureLoader();
    try {
      const [dayTex, nightTex, cloudTex] = await Promise.all([
        loader.loadAsync(textureUrls.dayNatural),
        loader.loadAsync(textureUrls.night),
        loader.loadAsync(textureUrls.clouds)
      ]);

      const earth = new THREE.Mesh(
        new THREE.SphereGeometry(1, 64, 64),
        new THREE.MeshPhongMaterial({ map: isNight ? nightTex : dayTex, specular: new THREE.Color(0x333333), shininess: 5 })
      );
      earthRef.current = earth;
      scene.add(earth);

      if (showClouds) {
        const clouds = new THREE.Mesh(
          new THREE.SphereGeometry(1.005, 64, 64),
          new THREE.MeshPhongMaterial({ map: cloudTex, transparent: true, opacity: 0.35 })
        );
        cloudsRef.current = clouds;
        scene.add(clouds);
      }

      const markersGroup = new THREE.Group();
      markersRef.current = markersGroup;

      allCountries.slice(0, 30).forEach((country) => { // Performant globe with major countries
        const pos = latLngToVector3(country.lat, country.lng, 1.01);
        const marker = new THREE.Mesh(
          new THREE.SphereGeometry(0.012, 12, 12),
          new THREE.MeshBasicMaterial({ color: 0x00ff88 })
        );
        marker.position.copy(pos);
        marker.userData = { country };
        markersGroup.add(marker);

        // Add ring
        const ring = new THREE.Mesh(
          new THREE.RingGeometry(0.015, 0.022, 32),
          new THREE.MeshBasicMaterial({ color: 0x00ff88, transparent: true, opacity: 0.5, side: THREE.DoubleSide })
        );
        ring.position.copy(pos);
        ring.lookAt(new THREE.Vector3(0, 0, 0));
        markersGroup.add(ring);
      });

      scene.add(markersGroup);
      setLoading(false);
    } catch (e) {
      console.error(e);
      setLoading(false);
    }

    const animate = () => {
      animationRef.current = requestAnimationFrame(animate);

      if (earthRef.current) {
        const baseSpeed = 0.0005;
        let speed = baseSpeed;

        if (activeLesson === 'rotation' && lessonPlaying) {
          speed = 0.008; // Faster for rotation demo
        }
        earthRef.current.rotation.y += speed;
      }

      if (cloudsRef.current) {
        cloudsRef.current.rotation.y += 0.0007;
      }

      if (markersRef.current && earthRef.current) {
        markersRef.current.rotation.y = earthRef.current.rotation.y;
      }

      if (lessonObjectsRef.current && earthRef.current) {
        lessonObjectsRef.current.rotation.y = earthRef.current.rotation.y;
      }

      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    const handleResize = () => {
      if (!containerRef.current) return;
      camera.aspect = containerRef.current.clientWidth / containerRef.current.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(containerRef.current.clientWidth, containerRef.current.clientHeight);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationRef.current!);
      if (containerRef.current && renderer.domElement) containerRef.current.removeChild(renderer.domElement);
      renderer.dispose();
    };
  }, [isNight, showClouds, autoRotate, activeLesson, lessonPlaying]);

  useEffect(() => {
    if (activeTab !== 'globe') return;
    let cleanup: (() => void) | undefined;
    createEarth().then(fn => { cleanup = fn; });
    return () => cleanup?.();
  }, [createEarth, activeTab]);

  useEffect(() => {
    if (controlsRef.current) controlsRef.current.autoRotate = autoRotate;
  }, [autoRotate]);

  useEffect(() => {
    createLessonObjects();
  }, [createLessonObjects]);

  const handleQuizAnswer = (idx: number) => {
    if (showQuizAnswer) return;
    setSelectedAnswer(idx);
    setShowQuizAnswer(true);
    if (idx === currentQuiz[quizIndex].correct) setScore(s => s + 1);
  };

  const nextQuestion = () => {
    if (quizIndex < currentQuiz.length - 1) {
      setQuizIndex(i => i + 1);
      setShowQuizAnswer(false);
      setSelectedAnswer(null);
    } else setQuizComplete(true);
  };

  const resetQuiz = () => {
    setQuizIndex(0); setScore(0); setShowQuizAnswer(false); setSelectedAnswer(null); setQuizComplete(false);
  };

  const startLesson = (lessonId: LessonType) => {
    setActiveLesson(lessonId);
    setLessonPlaying(true);
    setAutoRotate(false);
  };

  const stopLesson = () => {
    setActiveLesson(null);
    setLessonPlaying(false);
    setAutoRotate(true);
    if (lessonObjectsRef.current && sceneRef.current) {
      sceneRef.current.remove(lessonObjectsRef.current);
      lessonObjectsRef.current = new THREE.Group();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-950 via-purple-900 to-pink-900 overflow-hidden">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-gradient-to-r from-pink-500/20 via-yellow-400/20 to-cyan-400/20 backdrop-blur-xl border-b border-white/20">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <button onClick={() => { setActiveTab('home'); stopLesson(); }} className="flex items-center gap-3 group">
            <div className="p-2 bg-gradient-to-br from-yellow-400 via-orange-500 to-pink-500 rounded-2xl shadow-lg group-hover:scale-110 transition-transform">
              <Globe className="w-7 h-7 text-white" />
            </div>
            <div className="hidden sm:block">
              <h1 className="text-xl md:text-2xl font-black bg-gradient-to-r from-yellow-300 via-pink-300 to-cyan-300 bg-clip-text text-transparent">
                GeoKids O'zbekiston
              </h1>
              <p className="text-xs text-cyan-200">Interaktiv Geografiya va Koinot</p>
            </div>
          </button>

          {/* Navigation */}
          <nav className="flex items-center gap-1 md:gap-2">
            {[
              { id: 'home' as TabType, icon: Home, label: 'Bosh sahifa', color: 'from-pink-500 to-rose-500' },
              { id: 'globe' as TabType, icon: Globe, label: '3D Globus', color: 'from-cyan-500 to-blue-500' },
              { id: 'map2d' as TabType, icon: Map, label: '2D Xarita', color: 'from-green-500 to-emerald-500' },
              { id: 'countries' as TabType, icon: Flag, label: 'Davlatlar', color: 'from-yellow-500 to-orange-500' },
              { id: 'space' as TabType, icon: Rocket, label: 'Koinot', color: 'from-purple-500 to-violet-500' },
              { id: 'grades' as TabType, icon: BookOpen, label: 'Darslik', color: 'from-blue-500 to-indigo-500' },
              { id: 'history' as TabType, icon: Sparkles, label: 'Tarix', color: 'from-red-500 to-orange-500' },
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => { setActiveTab(tab.id); stopLesson(); }}
                className={`flex items-center gap-1.5 px-2 py-2 md:px-4 rounded-xl font-bold transition-all ${
                  activeTab === tab.id
                    ? `bg-gradient-to-r ${tab.color} text-white shadow-lg scale-105`
                    : 'bg-white/10 text-white/80 hover:bg-white/20'
                }`}
              >
                <tab.icon className="w-4 h-4 md:w-5 md:h-5" />
                <span className="hidden md:inline text-sm">{tab.label}</span>
              </button>
            ))}
          </nav>
        </div>
      </header>

      <main className="relative">
        {/* Home Tab */}
        {activeTab === 'home' && (
          <div className="min-h-[calc(100vh-80px)] p-4 md:p-8">
            <div className="max-w-7xl mx-auto">
              <div className="text-center mb-8 md:mb-12">
                <h2 className="text-4xl md:text-6xl font-black text-white mb-4">
                  <span className="bg-gradient-to-r from-yellow-400 via-red-400 to-pink-400 bg-clip-text text-transparent">Yer Sayyorasini</span>
                  <br />
                  <span className="text-cyan-300">Kashf Et!</span>
                </h2>
                <p className="text-lg md:text-xl text-cyan-100 max-w-2xl mx-auto">
                  3D globus, mamlakatlar, koinot va sinf bo'yicha darslik - bularning hammasini bir joyda!
                </p>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-6 mb-8 md:mb-12">
                {[
                  { icon: Globe, title: '3D Globus', desc: 'Darslar bilan!', tab: 'globe' as TabType, color: 'from-cyan-400 to-blue-500' },
                  { icon: Map, title: '2D Xarita', desc: 'Jahon xaritasi', tab: 'map2d' as TabType, color: 'from-green-400 to-emerald-500' },
                  { icon: Flag, title: 'Davlatlar', desc: 'Barcha mamlakatlar', tab: 'countries' as TabType, color: 'from-yellow-400 to-orange-500' },
                  { icon: Rocket, title: 'Koinot', desc: 'Sayyoralar', tab: 'space' as TabType, color: 'from-purple-400 to-violet-500' },
                  { icon: BookOpen, title: '5-11 Sinf', desc: 'Darslik mavzulari', tab: 'grades' as TabType, color: 'from-pink-400 to-rose-500' },
                  { icon: HelpCircle, title: 'Test', desc: 'Bilimlarni tekshir', tab: 'grades' as TabType, color: 'from-amber-400 to-yellow-500' },
                ].map((card, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveTab(card.tab)}
                    className={`group relative overflow-hidden rounded-3xl p-6 bg-gradient-to-br ${card.color} shadow-xl hover:scale-105 hover:shadow-2xl transition-all`}
                  >
                    <card.icon className="w-12 h-12 text-white mb-3 group-hover:animate-bounce" />
                    <h3 className="text-lg font-bold text-white">{card.title}</h3>
                    <p className="text-sm text-white/80">{card.desc}</p>
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[{ value: '195', label: 'Davlatlar' }, { value: '7', label: "Qit'alar" }, { value: '5', label: 'Okeanlar' }, { value: '8', label: 'Sayyoralar' }].map((stat, i) => (
                  <div key={i} className="text-center p-6 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20">
                    <p className="text-4xl font-black bg-gradient-to-r from-yellow-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent">{stat.value}</p>
                    <p className="text-white/80 mt-1">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Globe Tab with Animated Lessons */}
        {activeTab === 'globe' && (
          <div className="relative h-[calc(100vh-80px)]">
            <div ref={containerRef} className="absolute inset-0" />
            {loading && (
              <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-indigo-950 via-purple-900 to-pink-900">
                <div className="text-center">
                  <div className="w-20 h-20 border-4 border-t-yellow-400 border-r-pink-400 border-b-cyan-400 border-l-purple-400 rounded-full animate-spin mx-auto" />
                  <p className="mt-4 text-xl text-white font-bold">Globus yuklanmoqda...</p>
                </div>
              </div>
            )}

            {/* Controls */}
            <div className="absolute left-4 top-1/2 -translate-y-1/2 flex flex-col gap-2 z-10">
              <button onClick={() => setIsNight(!isNight)} className={`p-3 rounded-xl ${isNight ? 'bg-indigo-600' : 'bg-white/20'} text-white hover:scale-110 transition-transform`}>
                {isNight ? <Sun className="w-6 h-6" /> : <Moon className="w-6 h-6" />}
              </button>
              <button onClick={() => setAutoRotate(!autoRotate)} className={`p-3 rounded-xl ${autoRotate ? 'bg-cyan-500' : 'bg-white/20'} text-white hover:scale-110 transition-transform`}>
                <RotateCcw className={`w-6 h-6 ${autoRotate ? 'animate-spin' : ''}`} />
              </button>
              <button onClick={() => setShowClouds(!showClouds)} className={`p-3 rounded-xl ${showClouds ? 'bg-blue-400' : 'bg-white/20'} text-white hover:scale-110 transition-transform`}>
                <Layers className="w-6 h-6" />
              </button>
            </div>

            {/* Geography Lessons Panel */}
            <div className="absolute right-4 top-20 bottom-4 w-72 z-10 overflow-hidden">
              <div className="h-full bg-gradient-to-b from-white/15 to-white/5 backdrop-blur-xl rounded-3xl border border-white/20 overflow-hidden flex flex-col">
                <div className="p-4 border-b border-white/10 bg-gradient-to-r from-yellow-500/20 to-pink-500/20">
                  <h3 className="text-lg font-bold text-white flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-yellow-400" />
                    Geografiya Darslari
                  </h3>
                  <p className="text-xs text-cyan-200 mt-1">Animatsiyali o'quv materiallari</p>
                </div>
                <div className="flex-1 overflow-y-auto p-2 space-y-2">
                  {geographyLessons.map((lesson) => (
                    <button
                      key={lesson.id}
                      onClick={() => activeLesson === lesson.id ? stopLesson() : startLesson(lesson.id)}
                      className={`w-full text-left p-3 rounded-xl transition-all ${
                        activeLesson === lesson.id
                          ? 'bg-gradient-to-r from-yellow-500/30 to-orange-500/30 border-2 border-yellow-400'
                          : 'bg-white/5 hover:bg-white/10 border border-transparent'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-white font-medium text-sm">{lesson.title}</span>
                        {activeLesson === lesson.id ? (
                          <Pause className="w-4 h-4 text-yellow-400" />
                        ) : (
                          <Play className="w-4 h-4 text-cyan-400" />
                        )}
                      </div>
                      {activeLesson === lesson.id && (
                        <p className="text-cyan-200 text-xs mt-2">{lesson.description}</p>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-white/10 backdrop-blur-xl rounded-full px-6 py-2 text-white/80 text-sm">
              Sudrab aylantiring • G'ildirak bilan kattalashtiring • Darsni tanlang
            </div>
          </div>
        )}

        {/* 2D Map Tab */}
        {activeTab === 'map2d' && (
          <WorldMap2D />
        )}

        {/* History Tab */}
        {activeTab === 'history' && (
          <div className="p-4 md:p-8">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-bold text-white mb-10 flex items-center gap-3">
                <Sparkles className="w-8 h-8 text-yellow-400" />
                Jahon va Vatan Tarixi Xronologiyasi
              </h2>
              
              <div className="flex flex-col md:flex-row gap-4 mb-8">
                <div className="relative flex-1">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="text"
                    placeholder="Yil yoki voqeani qidiring..."
                    value={historySearchQuery}
                    onChange={e => setHistorySearchQuery(e.target.value)}
                    className="w-full pl-12 pr-4 py-3 rounded-2xl bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-400"
                  />
                </div>
                <div className="flex flex-wrap gap-2">
                  {[
                    { id: 'all', label: 'Barchasi', color: 'bg-white/10' },
                    { id: 'war', label: 'Urushlar', color: 'bg-red-500/50' },
                    { id: 'birth', label: 'Siymolar', color: 'bg-green-500/50' },
                    { id: 'discovery', label: 'Kashfiyotlar', color: 'bg-blue-500/50' },
                  ].map(filter => (
                    <button
                      key={filter.id}
                      onClick={() => setHistoryTypeFilter(filter.id as any)}
                      className={`px-4 py-2 rounded-xl text-sm font-bold transition-all border ${
                        historyTypeFilter === filter.id
                          ? 'border-yellow-400 text-white scale-105 shadow-lg'
                          : 'border-white/10 text-white/60 hover:bg-white/10'
                      } ${filter.color}`}
                    >
                      {filter.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="relative border-l-2 border-white/20 ml-4 md:ml-10 pl-8 space-y-12">
                {filteredHistoryEvents.map((event) => (
                  <div key={event.id} className="relative">
                    {/* Timeline Dot */}
                    <div className={`absolute -left-[41px] top-1 w-5 h-5 rounded-full border-4 border-slate-900 shadow-[0_0_10px_rgba(255,255,255,0.3)] ${
                      event.type === 'war' ? 'bg-red-500' : event.type === 'birth' ? 'bg-green-500' : 'bg-blue-500'
                    }`} />
                    
                    {/* Event Content */}
                    <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-6 hover:scale-[1.02] transition-all group">
                      <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 gap-2">
                        <div className="flex items-center gap-3">
                          <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider text-white ${
                            event.type === 'war' ? 'bg-red-500' : event.type === 'birth' ? 'bg-green-500' : 'bg-blue-500'
                          }`}>
                            {event.type === 'war' ? 'Urush' : event.type === 'birth' ? 'Siymo' : 'Kashfiyot'}
                          </span>
                          <h3 className="text-xl font-bold text-white group-hover:text-yellow-400 transition-colors">{event.title}</h3>
                        </div>
                        <span className="text-2xl font-black text-yellow-400 bg-black/30 px-4 py-1 rounded-2xl whitespace-nowrap">{event.year}-yil</span>
                      </div>
                      <p className="text-white/70 leading-relaxed">{event.description}</p>
                      <div className="mt-4 flex items-center gap-2 text-xs text-cyan-400 font-medium">
                        <Map className="w-3 h-3" />
                        <span>Joylashuv: {event.location.lat}, {event.location.lng}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Countries Tab */}
        {activeTab === 'countries' && (
          <div className="p-4 md:p-8">
            <div className="max-w-7xl mx-auto">
              <div className="flex flex-col md:flex-row gap-4 mb-6">
                <div className="relative flex-1">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="text"
                    placeholder="Davlatni qidiring..."
                    value={searchQuery}
                    onChange={e => setSearchQuery(e.target.value)}
                    className="w-full pl-12 pr-4 py-3 rounded-2xl bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-400"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {filteredCountries.map((country, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedCountry(country)}
                    className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl border border-white/20 p-4 hover:scale-[1.02] transition-all hover:border-yellow-400/50"
                  >
                    <div className="text-4xl mb-2">{country.flag}</div>
                    <h3 className="text-lg font-bold text-white">{country.nameUz}</h3>
                    <p className="text-cyan-300 text-sm">{country.capitalUz}</p>
                    <div className="mt-2 flex items-center gap-2 text-xs text-white/60">
                      <span>{country.population}</span>
                      <span>•</span>
                      <span>{country.region}</span>
                    </div>
                    <ChevronRight className="absolute top-2 right-2 w-5 h-5 text-yellow-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Space Tab */}
        {activeTab === 'space' && (
          <div className="p-4 md:p-8">
            <div className="max-w-6xl mx-auto">
              <h2 className="text-3xl font-bold text-white mb-6 flex items-center gap-3">
                <Rocket className="w-8 h-8 text-purple-400" />
                Quyosh Tizimi
              </h2>

              <div className="text-center mb-8">
                <div className="inline-block p-8 rounded-full bg-gradient-to-br from-yellow-400 via-orange-500 to-red-600 animate-pulse">
                  <Sun className="w-20 h-20 text-yellow-100" />
                </div>
                <h3 className="text-2xl font-bold text-yellow-400 mt-4">Quyosh</h3>
                <p className="text-white/80">Massa: 1.989×10³⁰ kg • Radius: 696,000 km</p>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {spaceData.planets.map((planet, idx) => (
                  <div key={idx} className={`relative rounded-3xl bg-gradient-to-br ${planet.color} p-4 md:p-6 overflow-hidden hover:scale-105 transition-transform cursor-pointer`}>
                    <div className="absolute -top-4 -right-4 w-20 h-20 bg-white/10 rounded-full blur-xl" />
                    <div className="text-3xl mb-2">
                      {idx === 0 && '⚪'}{idx === 1 && '🟠'}{idx === 2 && '🌍'}{idx === 3 && '🔴'}
                      {idx === 4 && '🟤'}{idx === 5 && '🪐'}{idx === 6 && '🔵'}{idx === 7 && '💙'}
                    </div>
                    <h3 className="text-lg font-bold text-white">{planet.nameUz}</h3>
                    <p className="text-white/70 text-xs">{planet.distance}</p>
                    <div className="mt-3 text-xs text-white/80 space-y-1">
                      <p>Diametri: {planet.diameter}</p>
                      <p>Yoritilishi: {planet.period}</p>
                      <p>Yo'ldoshlar: {planet.moons}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Grades Tab */}
        {activeTab === 'grades' && (
          <div className="p-4 md:p-8">
            <div className="max-w-6xl mx-auto">
              <h2 className="text-3xl font-bold text-white mb-6 flex items-center gap-3">
                <BookOpen className="w-8 h-8 text-pink-400" />
                Geografiya Dasturi
              </h2>

              <div className="flex flex-wrap gap-2 mb-6">
                {['5', '6', '7', '8', '9', '10', '11'].map(grade => {
                  const gd = gradesData.find(g => g.grade === grade);
                  return (
                    <button
                      key={grade}
                      onClick={() => { setSelectedGrade(grade as GradeType); setSelectedTopic(null); resetQuiz(); }}
                      className={`px-6 py-3 rounded-2xl font-bold transition-all ${
                        selectedGrade === grade
                          ? `bg-gradient-to-r ${gd?.color} text-white shadow-lg scale-105`
                          : 'bg-white/10 text-white/80 hover:bg-white/20'
                      }`}
                    >
                      {grade}-sinf
                    </button>
                  );
                })}
              </div>

              {currentGradeData && (
                <div className="grid lg:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className={`p-4 rounded-2xl bg-gradient-to-r ${currentGradeData.color}`}>
                      <h3 className="text-xl font-bold text-white">{currentGradeData.title}</h3>
                    </div>
                    {currentGradeData.topics.map((topic, idx) => (
                      <button
                        key={idx}
                        onClick={() => setSelectedTopic(selectedTopic === idx ? null : idx)}
                        className={`w-full text-left rounded-2xl p-4 transition-all ${
                          selectedTopic === idx
                            ? 'bg-gradient-to-r from-white/20 to-white/10 border-2 border-yellow-400'
                            : 'bg-white/10 hover:bg-white/15'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <h4 className="text-lg font-bold text-white">{topic.title}</h4>
                          <ChevronDown className={`w-5 h-5 text-yellow-400 transition-transform ${selectedTopic === idx ? 'rotate-180' : ''}`} />
                        </div>
                        {selectedTopic === idx && <p className="mt-3 text-white/90">{topic.content}</p>}
                      </button>
                    ))}
                  </div>

                  <div className="rounded-2xl bg-gradient-to-br from-pink-900/50 to-purple-900/50 border border-pink-400/30 p-6">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-xl font-bold text-pink-300 flex items-center gap-2">
                        <HelpCircle className="w-6 h-6" />
                        Test
                      </h3>
                      <div className="bg-yellow-500/20 px-4 py-1 rounded-full">
                        <span className="text-yellow-300 font-bold">{score} ball</span>
                      </div>
                    </div>

                    {!quizComplete ? (
                      <>
                        <div className="mb-2 text-white/60 text-sm">Savol {quizIndex + 1}/{currentQuiz.length}</div>
                        <div className="w-full h-2 bg-white/10 rounded-full mb-4">
                          <div className="h-full bg-gradient-to-r from-pink-500 to-purple-500 rounded-full transition-all" style={{ width: `${((quizIndex + 1) / currentQuiz.length) * 100}%` }} />
                        </div>

                        <h4 className="text-lg font-bold text-white mb-4">{currentQuiz[quizIndex].question}</h4>

                        <div className="space-y-2 mb-4">
                          {currentQuiz[quizIndex].options.map((opt, idx) => (
                            <button
                              key={idx}
                              onClick={() => handleQuizAnswer(idx)}
                              disabled={showQuizAnswer}
                              className={`w-full text-left p-3 rounded-xl transition-all ${
                                showQuizAnswer
                                  ? idx === currentQuiz[quizIndex].correct
                                    ? 'bg-green-500/30 border border-green-400'
                                    : idx === selectedAnswer ? 'bg-red-500/30 border border-red-400' : 'bg-white/5'
                                  : 'bg-white/10 hover:bg-white/20'
                              }`}
                            >
                              <span className="text-white">{opt}</span>
                            </button>
                          ))}
                        </div>

                        {showQuizAnswer && (
                          <>
                            <div className="bg-cyan-500/10 border border-cyan-500/30 rounded-xl p-3 mb-4">
                              <p className="text-cyan-300 text-sm">{currentQuiz[quizIndex].explanation}</p>
                            </div>
                            <button onClick={nextQuestion} className="w-full py-3 bg-gradient-to-r from-pink-500 to-purple-500 text-white font-bold rounded-xl hover:opacity-90">
                              {quizIndex < currentQuiz.length - 1 ? 'Keyingi savol' : 'Natijani ko\'rish'}
                            </button>
                          </>
                        )}
                      </>
                    ) : (
                      <div className="text-center py-6">
                        <Sparkles className="w-20 h-20 mx-auto mb-4 text-yellow-400" />
                        <h4 className="text-2xl font-bold text-white mb-2">Tugadi!</h4>
                        <p className="text-white/70 mb-2">{currentQuiz.length} savoldan {score} ta to'g'ri</p>
                        <p className="text-4xl font-bold text-yellow-400 mb-4">{Math.round((score / currentQuiz.length) * 100)}%</p>
                        <button onClick={resetQuiz} className="px-8 py-3 bg-gradient-to-r from-pink-500 to-purple-500 text-white font-bold rounded-xl hover:opacity-90">
                          Qaytadan
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </main>

      {/* Country Detail Modal */}
      {selectedCountry && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4" onClick={() => setSelectedCountry(null)}>
          <div className="max-w-lg w-full max-h-[80vh] overflow-auto rounded-3xl bg-gradient-to-br from-slate-900 to-slate-800" onClick={e => e.stopPropagation()}>
            <div className="p-6 bg-gradient-to-r from-yellow-500 via-orange-500 to-pink-500 text-center">
              <button onClick={() => setSelectedCountry(null)} className="float-right p-2 bg-black/20 rounded-xl hover:bg-black/30"><X className="w-6 h-6 text-white" /></button>
              <div className="text-6xl mb-2">{selectedCountry.flag}</div>
              <h3 className="text-2xl font-bold text-white">{selectedCountry.nameUz}</h3>
              <p className="text-white/80">{selectedCountry.name}</p>
            </div>
            <div className="p-6 space-y-3 text-sm">
              <div className="grid grid-cols-2 gap-2">
                <div className="bg-white/10 rounded-xl p-3"><p className="text-cyan-400 text-xs">Poytaxt</p><p className="text-white font-bold">{selectedCountry.capitalUz}</p></div>
                <div className="bg-white/10 rounded-xl p-3"><p className="text-cyan-400 text-xs">Aholi</p><p className="text-white font-bold">{selectedCountry.population}</p></div>
                <div className="bg-white/10 rounded-xl p-3"><p className="text-cyan-400 text-xs">Maydon</p><p className="text-white font-bold">{selectedCountry.area}</p></div>
                <div className="bg-white/10 rounded-xl p-3"><p className="text-cyan-400 text-xs">Valyuta</p><p className="text-white font-bold">{selectedCountry.currency}</p></div>
              </div>
              <div className="bg-white/10 rounded-xl p-3"><p className="text-cyan-400 text-xs">Mintaqa</p><p className="text-white">{selectedCountry.region}</p></div>
              <div className="bg-white/10 rounded-xl p-3"><p className="text-cyan-400 text-xs">Tillar</p><p className="text-white">{selectedCountry.languages.join(', ')}</p></div>
              <div className="bg-white/10 rounded-xl p-3"><p className="text-cyan-400 text-xs">Iqlim</p><p className="text-white">{selectedCountry.climate}</p></div>
              <div className="bg-white/10 rounded-xl p-3 border border-yellow-400/30"><p className="text-yellow-400 text-xs font-bold">Tarixiy fakt</p><p className="text-white italic">{selectedCountry.historyUz}</p></div>
              <div className="bg-white/10 rounded-xl p-3"><p className="text-cyan-400 text-xs">Mustaqillik</p><p className="text-white">{selectedCountry.independence}</p></div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
