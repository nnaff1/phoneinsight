import { Phone } from '../types/phone';

export const PHONES: Phone[] = [
  {
    id: 'galaxy-s24-ultra',
    name: 'Galaxy S24 Ultra',
    brand: 'Samsung',
    tagline: 'The definitive mobile workstation. Engineering precision meets unprecedented AI capabilities in a seamless titanium chassis.',
    releaseDate: 'Jan 2024',
    releaseYear: 2024,
    price: 1299,
    priceFormatted: '$1,299',
    statusTag: 'FLAGSHIP',
    condition: 'Pristine (New)',
    chipset: 'Snapdragon 8 Gen 3 for Galaxy',
    chipsetArch: '4 nm',
    chipsetDescription: 'Built on a custom 4nm TSMC node with dedicated neural NPU engine for local Galaxy AI generative workflows.',
    displaySummary: '6.8" QHD+ Dynamic LTPO AMOLED 2X 120Hz',
    displayType: 'Dynamic LTPO AMOLED 2X',
    displaySize: '6.8"',
    displayResolution: '1440 x 3120 pixels',
    displayRefresh: '120Hz LTPO (1-120Hz)',
    displayBrightness: '2600 nits (peak)',
    cameraSummary: '200MP Quad Array with 5x Periscope Telephoto',
    cameraMainSensor: '200MP ISOCELL HP2 (1/1.3")',
    cameraMegapixels: 200,
    cameraOpticalZoom: '5x Optical / 10x Optical Quality',
    batteryCapacity: 5000,
    batterySummary: '5000 mAh High-Density Cell',
    chargingSpeed: '45W Wired / 15W Wireless',
    chargingSpeedShort: '45W Fast Charge',
    dimensions: '162.3 x 79.0 x 8.6 mm',
    dimensionDepthMm: 8.6,
    weightGrams: 232,
    materials: 'Grade 2 Titanium Frame, Corning Gorilla Armor front, Satin glass back',
    baseRam: '12 GB',
    ramGbs: 12,
    baseStorage: '256 GB UFS 4.0',
    software: 'One UI 6.1 (Android 14)',
    osUpdates: '7 Years OS & Security Upgrades',
    specialFeature: 'Built-in S-Pen, Anti-Reflective Gorilla Armor, Galaxy AI',
    finishes: [
      { name: 'Titanium Gray', hex: '#8b8b8b', image: '/phones/s24u-gray.png' },
      { name: 'Titanium Black', hex: '#262626', image: '/phones/s24u-black.png' },
      { name: 'Titanium Violet', hex: '#48405e', image: '/phones/s24u-violet.png' },
      { name: 'Titanium Yellow', hex: '#d8c89d', image: '/phones/s24u-yellow.png' }
    ],
    images: {
      hero: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&w=1000&q=80',
      isometric: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=1000&q=80'
    },
    technicalData: [
      {
        title: 'Network',
        items: [
          { label: 'TECHNOLOGY', value: 'GSM / CDMA / HSPA / EVDO / LTE / 5G' },
          { label: '5G BANDS', value: '1, 2, 3, 5, 7, 8, 12, 20, 25, 28, 38, 40, 41, 66, 77, 78 SA/NSA/Sub6' },
          { label: 'SPEED', value: 'HSPA, LTE-A (up to 7CA), 5G' }
        ]
      },
      {
        title: 'Body',
        items: [
          { label: 'DIMENSIONS', value: '162.3 x 79.0 x 8.6 mm (6.39 x 3.11 x 0.34 in)' },
          { label: 'WEIGHT', value: '232 g (8.18 oz)' },
          { label: 'BUILD MATERIALS', value: 'Glass front (Gorilla Glass Armor), glass back (Gorilla Glass), titanium frame (grade 2)' },
          { label: 'SIM', value: 'Nano-SIM and eSIM or Dual SIM (2 Nano-SIMs and eSIM, dual stand-by)' },
          { label: 'RESISTANCE', value: 'IP68 dust/water resistant (up to 1.5m for 30 min)' }
        ]
      },
      {
        title: 'Display',
        items: [
          { label: 'TYPE', value: 'Dynamic LTPO AMOLED 2X, 120Hz, HDR10+, 2600 nits (peak)' },
          { label: 'SIZE', value: '6.8 inches, 113.5 cm2 (~88.5% screen-to-body ratio)' },
          { label: 'RESOLUTION', value: '1440 x 3120 pixels, 19.5:9 ratio (~505 ppi density)' },
          { label: 'PROTECTION', value: 'Corning Gorilla Armor (75% reflection reduction)' }
        ]
      },
      {
        title: 'Platform',
        items: [
          { label: 'OS', value: 'Android 14, One UI 6.1.1' },
          { label: 'CHIPSET', value: 'Qualcomm SM8650-AC Snapdragon 8 Gen 3 (4 nm)' },
          { label: 'CPU', value: '8-core (1x3.39GHz Cortex-X4 & 3x3.1GHz Cortex-A720 & 2x2.9GHz Cortex-A720 & 2x2.2GHz Cortex-A520)' },
          { label: 'GPU', value: 'Adreno 750 (1 GHz)' }
        ]
      },
      {
        title: 'Camera',
        items: [
          { label: 'QUAD ARRAY', value: '200 MP, f/1.7, 24mm (wide) + 50 MP, f/3.4, 111mm (periscope) + 10 MP, f/2.4 (telephoto) + 12 MP (ultrawide)' },
          { label: 'VIDEO', value: '8K@24/30fps, 4K@30/60/120fps, 1080p@30/60/240fps, HDR10+, gyro-EIS' },
          { label: 'SELFIE', value: '12 MP, f/2.2, 26mm (wide), Dual Pixel PDAF' }
        ]
      }
    ]
  },
  {
    id: 'iphone-15-pro-max',
    name: 'iPhone 15 Pro Max',
    brand: 'Apple',
    tagline: 'Aerospace-grade titanium design meets the revolutionary A17 Pro chip and bespoke 5x optical telephoto.',
    releaseDate: 'Sep 2023',
    releaseYear: 2023,
    price: 1199,
    priceFormatted: '$1,199',
    statusTag: 'EDITORIAL PICK',
    condition: 'Pristine (New)',
    chipset: 'Apple A17 Pro',
    chipsetArch: '3 nm',
    chipsetDescription: 'World first commercially shipped 3nm silicon with 6-core GPU, hardware-accelerated ray tracing, and 16-core Neural Engine.',
    displaySummary: '6.7" Super Retina XDR OLED 120Hz ProMotion',
    displayType: 'Super Retina XDR OLED',
    displaySize: '6.7"',
    displayResolution: '1290 x 2796 pixels',
    displayRefresh: '120Hz ProMotion',
    displayBrightness: '2000 nits (peak)',
    cameraSummary: '48MP Triple Array with 5x Tetraprism Zoom',
    cameraMainSensor: '48MP Sony Custom (1/1.28")',
    cameraMegapixels: 48,
    cameraOpticalZoom: '5x Optical Tetraprism (120mm)',
    batteryCapacity: 4441,
    batterySummary: '4441 mAh Optimized Lithium-Ion',
    chargingSpeed: '27W Wired / 15W MagSafe',
    chargingSpeedShort: '27W Fast Charge',
    dimensions: '159.9 x 76.7 x 8.25 mm',
    dimensionDepthMm: 8.25,
    weightGrams: 221,
    materials: 'Grade 5 Titanium band, Ceramic Shield front, Textured matte glass back',
    baseRam: '8 GB',
    ramGbs: 8,
    baseStorage: '256 GB NVMe',
    software: 'iOS 18 (with Apple Intelligence)',
    osUpdates: '6+ Years Support Guarantee',
    specialFeature: 'Customizable Action Button, USB-C 3.2 Gen 2 (10Gbps), Spatial Video capture',
    finishes: [
      { name: 'Natural Titanium', hex: '#9d9990', image: '/phones/ip15-natural.png' },
      { name: 'Blue Titanium', hex: '#2f3844', image: '/phones/ip15-blue.png' },
      { name: 'White Titanium', hex: '#e3e4e5', image: '/phones/ip15-white.png' },
      { name: 'Black Titanium', hex: '#343332', image: '/phones/ip15-black.png' }
    ],
    images: {
      hero: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=1000&q=80',
      isometric: 'https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?auto=format&fit=crop&w=1000&q=80'
    },
    technicalData: [
      {
        title: 'Network',
        items: [
          { label: 'TECHNOLOGY', value: 'GSM / CDMA / HSPA / EVDO / LTE / 5G' },
          { label: '5G BANDS', value: 'Sub-6 GHz and mmWave (US model) / Gigabit LTE' },
          { label: 'SPEED', value: '5G NR, LTE-A with 4x4 MIMO' }
        ]
      },
      {
        title: 'Body',
        items: [
          { label: 'DIMENSIONS', value: '159.9 x 76.7 x 8.25 mm (6.29 x 3.02 x 0.32 in)' },
          { label: 'WEIGHT', value: '221 g (7.81 oz)' },
          { label: 'BUILD MATERIALS', value: 'Corning-made Ceramic Shield front, textured matte glass back, grade 5 titanium frame' },
          { label: 'RESISTANCE', value: 'IP68 (6m up to 30 mins)' }
        ]
      },
      {
        title: 'Display',
        items: [
          { label: 'TYPE', value: 'LTPO Super Retina XDR OLED, 120Hz, HDR10, Dolby Vision, 2000 nits' },
          { label: 'SIZE', value: '6.7 inches, 110.2 cm2 (~89.8% screen-to-body ratio)' },
          { label: 'RESOLUTION', value: '1290 x 2796 pixels, 19.5:9 ratio (~460 ppi density)' },
          { label: 'PROTECTION', value: 'Ceramic Shield glass' }
        ]
      },
      {
        title: 'Platform',
        items: [
          { label: 'OS', value: 'iOS 17, upgradable to iOS 18.2' },
          { label: 'CHIPSET', value: 'Apple A17 Pro (3 nm)' },
          { label: 'CPU', value: '6-core (2x3.78 GHz performance + 4x2.11 GHz efficiency)' },
          { label: 'GPU', value: 'Apple GPU (6-core graphics)' }
        ]
      },
      {
        title: 'Camera',
        items: [
          { label: 'TRIPLE ARRAY', value: '48 MP, f/1.8, 24mm (wide) + 12 MP, f/2.8, 120mm (periscope) + 12 MP, f/2.2, 13mm (ultrawide)' },
          { label: 'VIDEO', value: '4K@24/25/30/60fps, ProRes 4K@60fps external drive recording, Dolby Vision HDR' },
          { label: 'SELFIE', value: '12 MP, f/1.9, 23mm (wide), PDAF, OIS' }
        ]
      }
    ]
  },
  {
    id: 'pixel-8-pro',
    name: 'Pixel 8 Pro',
    brand: 'Google',
    tagline: "Google's computational photography powerhouse with Gemini Nano generative intelligence and thermometer sensor.",
    releaseDate: 'Oct 2023',
    releaseYear: 2023,
    price: 999,
    priceFormatted: '$999',
    statusTag: 'FLAGSHIP',
    condition: 'Pristine (New)',
    chipset: 'Google Tensor G3',
    chipsetArch: '4 nm',
    chipsetDescription: 'Custom Google TPU optimized for on-device Gemini Nano multimodal AI and real-time computational photography.',
    displaySummary: '6.7" Super Actua OLED 120Hz LTPO',
    displayType: 'Super Actua LTPO OLED',
    displaySize: '6.7"',
    displayResolution: '1344 x 2992 pixels',
    displayRefresh: '120Hz LTPO',
    displayBrightness: '2400 nits (peak)',
    cameraSummary: '50MP Triple Array with Best Take & Audio Magic Eraser',
    cameraMainSensor: '50MP Octa-PD (1/1.31")',
    cameraMegapixels: 50,
    cameraOpticalZoom: '5x Optical Zoom (30x Super Res)',
    batteryCapacity: 5050,
    batterySummary: '5050 mAh Adaptive Battery',
    chargingSpeed: '30W Wired / 23W Wireless',
    chargingSpeedShort: '30W Fast Charge',
    dimensions: '162.6 x 76.5 x 8.8 mm',
    dimensionDepthMm: 8.8,
    weightGrams: 213,
    materials: 'Polished aluminum frame, Matte Gorilla Glass Victus 2 back',
    baseRam: '12 GB',
    ramGbs: 12,
    baseStorage: '128 GB UFS 3.1',
    software: 'Stock Android 15',
    osUpdates: '7 Years Full OS & Feature Drops',
    specialFeature: 'Infrared Object Temperature Sensor, Magic Editor, Best Take',
    finishes: [
      { name: 'Bay Blue', hex: '#9abfe3', image: '/phones/p8p-bay.png' },
      { name: 'Porcelain', hex: '#eae5dc', image: '/phones/p8p-porcelain.png' },
      { name: 'Obsidian', hex: '#2c2d30', image: '/phones/p8p-obsidian.png' },
      { name: 'Mint', hex: '#c5e2d6', image: '/phones/p8p-mint.png' }
    ],
    images: {
      hero: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=1000&q=80',
      isometric: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=1000&q=80'
    },
    technicalData: [
      {
        title: 'Network',
        items: [
          { label: 'TECHNOLOGY', value: 'GSM / HSPA / LTE / 5G' },
          { label: '5G BANDS', value: 'Sub-6 / mmWave' },
          { label: 'SPEED', value: 'HSPA 42.2/5.76 Mbps, 5G' }
        ]
      },
      {
        title: 'Body',
        items: [
          { label: 'DIMENSIONS', value: '162.6 x 76.5 x 8.8 mm' },
          { label: 'WEIGHT', value: '213 g' },
          { label: 'BUILD MATERIALS', value: 'Gorilla Glass Victus 2 front and back, aluminum frame' },
          { label: 'RESISTANCE', value: 'IP68' }
        ]
      },
      {
        title: 'Display',
        items: [
          { label: 'TYPE', value: 'LTPO OLED, 120Hz, HDR10+, 2400 nits (peak)' },
          { label: 'SIZE', value: '6.7 inches (~87.4% screen-to-body ratio)' },
          { label: 'RESOLUTION', value: '1344 x 2992 pixels (~489 ppi density)' }
        ]
      },
      {
        title: 'Platform',
        items: [
          { label: 'OS', value: 'Android 14, upgradable to Android 15' },
          { label: 'CHIPSET', value: 'Google Tensor G3 (4 nm)' },
          { label: 'CPU', value: '9-core (1x3.00 GHz Cortex-X3 & 4x2.45 GHz Cortex-A715 & 4x2.15 GHz Cortex-A510)' },
          { label: 'GPU', value: 'Immortalis-G715s MC10' }
        ]
      },
      {
        title: 'Camera',
        items: [
          { label: 'TRIPLE ARRAY', value: '50 MP, f/1.7 (wide) + 48 MP, f/2.8 (5x telephoto) + 48 MP, f/2.0 (ultrawide)' },
          { label: 'VIDEO', value: '4K@24/30/60fps, 1080p@24/30/60/120/240fps, gyro-EIS, 10-bit HDR' }
        ]
      }
    ]
  },
  {
    id: 'oneplus-12',
    name: 'OnePlus 12',
    brand: 'OnePlus',
    tagline: 'Smooth beyond belief. 4th Gen Hasselblad camera calibration, 100W SuperVOOC and 5400 mAh dual-cell stamina.',
    releaseDate: 'Dec 2023',
    releaseYear: 2023,
    price: 799,
    priceFormatted: '$799',
    statusTag: 'FLAGSHIP',
    condition: 'Pristine (New)',
    chipset: 'Snapdragon 8 Gen 3',
    chipsetArch: '4 nm',
    chipsetDescription: 'Qualcomm flagship platform equipped with ultra-large 9140mm² Dual Cryo-velocity VC cooling chamber.',
    displaySummary: '6.82" 2K 120Hz ProXDR Oriental AMOLED',
    displayType: '2K ProXDR LTPO AMOLED',
    displaySize: '6.82"',
    displayResolution: '1440 x 3168 pixels',
    displayRefresh: '120Hz LTPO',
    displayBrightness: '4500 nits (peak)',
    cameraSummary: '50MP LYT-808 Hasselblad Triple System',
    cameraMainSensor: 'Sony LYT-808 50MP (1/1.4")',
    cameraMegapixels: 50,
    cameraOpticalZoom: '3x Periscope Optical (64MP OmniVision)',
    batteryCapacity: 5400,
    batterySummary: '5400 mAh Dual-Cell Silicon-Carbon',
    chargingSpeed: '100W Wired / 50W AIRVOOC',
    chargingSpeedShort: '100W SuperVOOC',
    dimensions: '164.3 x 75.8 x 9.15 mm',
    dimensionDepthMm: 9.15,
    weightGrams: 220,
    materials: 'Glass front (Gorilla Glass Victus 2), aluminum frame, ceramic-textured glass back',
    baseRam: '12 GB',
    ramGbs: 12,
    baseStorage: '256 GB UFS 4.0',
    software: 'OxygenOS 14 (Android 14)',
    osUpdates: '4 Years OS / 5 Years Security',
    specialFeature: 'Aqua Touch display technology, IR Blaster, Alert Slider',
    finishes: [
      { name: 'Flowy Emerald', hex: '#2f4a41', image: '/phones/op12-green.png' },
      { name: 'Silky Black', hex: '#212121', image: '/phones/op12-black.png' },
      { name: 'Glacial White', hex: '#e9ebed', image: '/phones/op12-white.png' }
    ],
    images: {
      hero: 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=1000&q=80',
      isometric: 'https://images.unsplash.com/photo-1580910051074-3eb694886505?auto=format&fit=crop&w=1000&q=80'
    },
    technicalData: [
      {
        title: 'Network',
        items: [
          { label: 'TECHNOLOGY', value: 'GSM / CDMA / HSPA / LTE / 5G' },
          { label: '5G BANDS', value: 'SA/NSA/Sub6' }
        ]
      },
      {
        title: 'Body',
        items: [
          { label: 'DIMENSIONS', value: '164.3 x 75.8 x 9.15 mm' },
          { label: 'WEIGHT', value: '220 g' },
          { label: 'RESISTANCE', value: 'IP65 splash & dust protection' }
        ]
      },
      {
        title: 'Display',
        items: [
          { label: 'TYPE', value: 'LTPO AMOLED, 1B colors, 120Hz, Dolby Vision, 4500 nits' },
          { label: 'SIZE', value: '6.82 inches (~90.8% screen-to-body ratio)' },
          { label: 'RESOLUTION', value: '1440 x 3168 pixels (~510 ppi)' }
        ]
      },
      {
        title: 'Platform',
        items: [
          { label: 'CHIPSET', value: 'Snapdragon 8 Gen 3 (4 nm)' },
          { label: 'CPU', value: 'Octa-core (1x3.3 GHz Cortex-X4 & 5x3.2 GHz Cortex-A720 & 2x2.3 GHz Cortex-A520)' }
        ]
      },
      {
        title: 'Camera',
        items: [
          { label: 'TRIPLE ARRAY', value: '50 MP, f/1.6 (wide) + 64 MP, f/2.6 (3x periscope) + 48 MP, f/2.2 (ultrawide)' },
          { label: 'COLOR CALIBRATION', value: 'Hasselblad Natural Color Calibration Gen 4' }
        ]
      }
    ]
  },
  {
    id: 'xiaomi-14-ultra',
    name: 'Xiaomi 14 Ultra',
    brand: 'Xiaomi',
    tagline: 'Redefining mobile photography with Leica Summilux quad optics and a massive 1-inch Sony LYT-900 sensor.',
    releaseDate: 'Feb 2024',
    releaseYear: 2024,
    price: 1399,
    priceFormatted: '$1,399',
    statusTag: 'EDITORIAL PICK',
    condition: 'Pristine (New)',
    chipset: 'Snapdragon 8 Gen 3',
    chipsetArch: '4 nm',
    chipsetDescription: 'Flagship 4nm silicon paired with Xiaomi dual-channel IceLoop liquid cooling system.',
    displaySummary: '6.73" C8 AMOLED WQHD+ 120Hz LTPO',
    displayType: 'LTPO AMOLED C8 Panel',
    displaySize: '6.73"',
    displayResolution: '1440 x 3200 pixels',
    displayRefresh: '120Hz LTPO',
    displayBrightness: '3000 nits (peak)',
    cameraSummary: 'Quad 50MP Leica Summilux with 1-inch LYT-900',
    cameraMainSensor: 'Sony LYT-900 1-inch 50MP (Stepless f/1.63-f/4.0)',
    cameraMegapixels: 50,
    cameraOpticalZoom: '3.2x & 5x Dual Periscope (Both 50MP)',
    batteryCapacity: 5000,
    batterySummary: '5000 mAh High-Density Surge Battery',
    chargingSpeed: '90W Wired / 80W Wireless',
    chargingSpeedShort: '90W HyperCharge',
    dimensions: '161.4 x 75.3 x 9.2 mm',
    dimensionDepthMm: 9.2,
    weightGrams: 219,
    materials: 'High-strength aluminum / titanium frame, vegan leather back, Xiaomi Shield Glass',
    baseRam: '16 GB',
    ramGbs: 16,
    baseStorage: '512 GB UFS 4.0',
    software: 'Xiaomi HyperOS (Android 14)',
    osUpdates: '4 Years Major Android / 5 Years Security',
    specialFeature: 'Stepless Variable Aperture, Leica Photography Kit compatibility, Two-way satellite comms',
    finishes: [
      { name: 'Black Leather', hex: '#1c1c1c', image: '/phones/x14u-black.png' },
      { name: 'White Leather', hex: '#f0ede6', image: '/phones/x14u-white.png' },
      { name: 'Titanium Special', hex: '#777571', image: '/phones/x14u-titanium.png' }
    ],
    images: {
      hero: 'https://images.unsplash.com/photo-1567581935884-3349723552ca?auto=format&fit=crop&w=1000&q=80',
      isometric: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=1000&q=80'
    },
    technicalData: [
      {
        title: 'Body',
        items: [
          { label: 'DIMENSIONS', value: '161.4 x 75.3 x 9.2 mm' },
          { label: 'WEIGHT', value: '219.8 g' },
          { label: 'BUILD', value: 'Xiaomi Shield Glass, vegan leather back, titanium/aluminum frame' },
          { label: 'RESISTANCE', value: 'IP68 water and dust resistant' }
        ]
      },
      {
        title: 'Display',
        items: [
          { label: 'TYPE', value: 'LTPO AMOLED, 68B colors, 120Hz, Dolby Vision, 3000 nits' },
          { label: 'RESOLUTION', value: '1440 x 3200 pixels (~522 ppi density)' }
        ]
      },
      {
        title: 'Camera',
        items: [
          { label: 'MAIN SENSOR', value: '50 MP, f/1.63-f/4.0, 23mm (wide), 1.0"-type, multi-directional PDAF, Laser AF, OIS' },
          { label: 'TELEPHOTO 1', value: '50 MP, f/1.8, 75mm (telephoto), 3.2x optical zoom' },
          { label: 'TELEPHOTO 2', value: '50 MP, f/2.5, 120mm (periscope telephoto), 5x optical zoom' },
          { label: 'ULTRAWIDE', value: '50 MP, f/1.8, 12mm, 122˚ (ultrawide)' }
        ]
      }
    ]
  },
  {
    id: 'aura-x1-pro',
    name: 'Aura X1 Pro',
    brand: 'Aura',
    tagline: 'Precision engineered for the modern data architect. A fundamental shift in mobile processing wrapped in a titanium chassis that defies convention.',
    releaseDate: 'Mar 2024',
    releaseYear: 2024,
    price: 1149,
    priceFormatted: '$1,149',
    statusTag: 'FLAGSHIP',
    condition: 'Pristine (New)',
    chipset: 'Snapdragon 8 Gen 3',
    chipsetArch: '4 nm',
    chipsetDescription: 'Built on a 4nm process for unprecedented efficiency and neural processing capabilities.',
    displaySummary: '6.7" Dynamic LTPO AMOLED 2X 120Hz',
    displayType: 'Dynamic LTPO AMOLED 2X',
    displaySize: '6.7"',
    displayResolution: '1440 x 3120 pixels',
    displayRefresh: '120Hz LTPO',
    displayBrightness: '2800 nits (peak)',
    cameraSummary: '50MP Triple Array System',
    cameraMainSensor: '50MP Quantum Matrix (1/1.2")',
    cameraMegapixels: 50,
    cameraOpticalZoom: '5x Optical Periscope',
    batteryCapacity: 5000,
    batterySummary: '5000 mAh Dual-Graphene Cell',
    chargingSpeed: '120W Fast Charge / 50W Wireless',
    chargingSpeedShort: '120W Fast Charge',
    dimensions: '162.3 x 79.0 x 8.6 mm',
    dimensionDepthMm: 8.6,
    weightGrams: 232,
    materials: 'Glass front (Gorilla Glass Armor), glass back (Gorilla Glass), titanium frame',
    baseRam: '16 GB',
    ramGbs: 16,
    baseStorage: '512 GB UFS 4.0',
    software: 'Aura OS 2.0 (Android 14 Kernel)',
    osUpdates: '5 Years Continuous Microcode Patches',
    specialFeature: 'Zero-latency neural tensor coprocessor, Aerospace grade titanium',
    finishes: [
      { name: 'Onyx Black', hex: '#111111' },
      { name: 'Titanium Silver', hex: '#c0c2c4' },
      { name: 'Deep Cobalt', hex: '#1a3356' }
    ],
    images: {
      hero: 'https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?auto=format&fit=crop&w=1000&q=80',
      isometric: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=1000&q=80'
    },
    technicalData: [
      {
        title: 'Network',
        items: [
          { label: 'TECHNOLOGY', value: 'GSM / CDMA / HSPA / EVDO / LTE / 5G' },
          { label: '5G BANDS', value: '1, 2, 3, 5, 7, 8, 12, 20, 25, 28, 38, 40, 41, 66, 77, 78 SA/NSA/Sub6' }
        ]
      },
      {
        title: 'Body',
        items: [
          { label: 'DIMENSIONS', value: '162.3 x 79.0 x 8.6 mm (6.39 x 3.11 x 0.34 in)' },
          { label: 'WEIGHT', value: '232 g (8.18 oz)' },
          { label: 'BUILD MATERIALS', value: 'Glass front (Gorilla Glass Armor), glass back (Gorilla Glass), titanium frame' }
        ]
      },
      {
        title: 'Display',
        items: [
          { label: 'TYPE', value: 'Dynamic LTPO AMOLED 2X, 120Hz, HDR10+, 2800 nits (peak)' },
          { label: 'RESOLUTION', value: '1440 x 3120 pixels, 19.5:9 ratio (~505 ppi density)' }
        ]
      }
    ]
  },
  {
    id: 'phone-model-x-pro',
    name: 'Phone Model X Pro',
    brand: 'Apple',
    tagline: '128GB Storage. Unlocked. Signature Matte Black edition for minimalist purists.',
    releaseDate: 'Nov 2022',
    releaseYear: 2022,
    price: 899,
    priceFormatted: '$899.00',
    statusTag: 'ARCHIVE',
    condition: 'Archive - Flawless',
    chipset: 'A16 Bionic',
    chipsetArch: '4 nm',
    chipsetDescription: 'Hexa-core architecture with enhanced memory bandwidth for effortless multi-tasking.',
    displaySummary: '6.1" Super Retina XDR OLED',
    displayType: 'Super Retina XDR OLED',
    displaySize: '6.1"',
    displayResolution: '1179 x 2556 pixels',
    displayRefresh: '120Hz ProMotion',
    displayBrightness: '2000 nits',
    cameraSummary: '48MP Dual-Pixel Array',
    cameraMainSensor: '48MP Quad-Bayer',
    cameraMegapixels: 48,
    cameraOpticalZoom: '3x Optical Zoom',
    batteryCapacity: 3200,
    batterySummary: '3200 mAh High Cycle Pack',
    chargingSpeed: '20W Wired / 15W MagSafe',
    chargingSpeedShort: '20W Fast Charge',
    dimensions: '147.5 x 71.5 x 7.85 mm',
    dimensionDepthMm: 7.85,
    weightGrams: 206,
    materials: 'Surgical-grade stainless steel, textured matte glass',
    baseRam: '6 GB',
    ramGbs: 6,
    baseStorage: '128 GB NVMe',
    software: 'iOS 17',
    osUpdates: '5 Years Support Remaining',
    specialFeature: 'Dynamic Island, Always-On Display, Photonic Engine',
    finishes: [
      { name: 'Space Black', hex: '#202020' },
      { name: 'Deep Purple', hex: '#3e3745' }
    ],
    images: {
      hero: 'https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?auto=format&fit=crop&w=1000&q=80'
    },
    technicalData: [
      {
        title: 'Body',
        items: [
          { label: 'DIMENSIONS', value: '147.5 x 71.5 x 7.85 mm' },
          { label: 'WEIGHT', value: '206 g' }
        ]
      }
    ]
  },
  {
    id: 'galaxy-stream-24',
    name: 'Galaxy Stream 24',
    brand: 'Samsung',
    tagline: '256GB Storage. Unlocked. Phantom Silver Finish. Ultra slim ergonomics.',
    releaseDate: 'Jan 2024',
    releaseYear: 2024,
    price: 749,
    priceFormatted: '$749.00',
    statusTag: 'VINTAGE',
    condition: 'Vintage - Excellent',
    chipset: 'Exynos 2400 / Snapdragon 8 Gen 3',
    chipsetArch: '4 nm',
    chipsetDescription: 'Optimized 10-core mobile CPU with Xclipse 940 GPU powered by AMD RDNA 3.',
    displaySummary: '6.2" FHD+ Dynamic AMOLED 2X',
    displayType: 'Dynamic AMOLED 2X',
    displaySize: '6.2"',
    displayResolution: '1080 x 2340 pixels',
    displayRefresh: '120Hz LTPO',
    displayBrightness: '2600 nits',
    cameraSummary: '50MP Triple Camera System',
    cameraMainSensor: '50MP ISOCELL GN3',
    cameraMegapixels: 50,
    cameraOpticalZoom: '3x Optical Zoom',
    batteryCapacity: 4000,
    batterySummary: '4000 mAh Li-Ion',
    chargingSpeed: '25W Wired / 15W Wireless',
    chargingSpeedShort: '25W Fast Charge',
    dimensions: '147.0 x 70.6 x 7.6 mm',
    dimensionDepthMm: 7.6,
    weightGrams: 168,
    materials: 'Armor Aluminum 2, Gorilla Glass Victus 2',
    baseRam: '8 GB',
    ramGbs: 8,
    baseStorage: '256 GB UFS 4.0',
    software: 'One UI 6.1 (Android 14)',
    osUpdates: '7 Generations of OS Upgrades',
    specialFeature: 'Galaxy AI Live Translate, Circle to Search, Ultra-light 168g body',
    finishes: [
      { name: 'Onyx Black', hex: '#1e1e1e' },
      { name: 'Marble Gray', hex: '#c5c5c5' },
      { name: 'Cobalt Violet', hex: '#413c54' }
    ],
    images: {
      hero: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=1000&q=80'
    },
    technicalData: [
      {
        title: 'Body',
        items: [
          { label: 'DIMENSIONS', value: '147.0 x 70.6 x 7.6 mm' },
          { label: 'WEIGHT', value: '168 g' }
        ]
      }
    ]
  },
  {
    id: 'pixel-core-8',
    name: 'Pixel Core 8',
    brand: 'Google',
    tagline: '128GB Storage. Unlocked. Obsidian Core. Compact everyday flagship.',
    releaseDate: 'Oct 2023',
    releaseYear: 2023,
    price: 599,
    priceFormatted: '$599.00',
    statusTag: 'VINTAGE',
    condition: 'Vintage - Excellent',
    chipset: 'Google Tensor G3',
    chipsetArch: '4 nm',
    chipsetDescription: 'Custom Tensor TPU driving on-device voice processing, Call Screen, and Real Tone algorithms.',
    displaySummary: '6.2" Actua OLED 120Hz',
    displayType: 'Actua OLED',
    displaySize: '6.2"',
    displayResolution: '1080 x 2400 pixels',
    displayRefresh: '120Hz',
    displayBrightness: '2000 nits',
    cameraSummary: '50MP Dual Camera with Macro Focus',
    cameraMainSensor: '50MP Octa PD',
    cameraMegapixels: 50,
    cameraOpticalZoom: '2x Sensor Crop',
    batteryCapacity: 4575,
    batterySummary: '4575 mAh Adaptive Battery',
    chargingSpeed: '27W Wired / 18W Wireless',
    chargingSpeedShort: '27W Fast Charge',
    dimensions: '150.5 x 70.8 x 8.9 mm',
    dimensionDepthMm: 8.9,
    weightGrams: 187,
    materials: 'Matte aluminum frame, Gorilla Glass Victus back',
    baseRam: '8 GB',
    ramGbs: 8,
    baseStorage: '128 GB UFS 3.1',
    software: 'Android 14',
    osUpdates: '7 Years of OS & Security Updates',
    specialFeature: 'Clear Calling, Audio Magic Eraser, Best Take',
    finishes: [
      { name: 'Obsidian', hex: '#232426' },
      { name: 'Hazel', hex: '#58615b' },
      { name: 'Rose', hex: '#d9a89d' }
    ],
    images: {
      hero: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=1000&q=80'
    },
    technicalData: [
      {
        title: 'Body',
        items: [
          { label: 'DIMENSIONS', value: '150.5 x 70.8 x 8.9 mm' },
          { label: 'WEIGHT', value: '187 g' }
        ]
      }
    ]
  }
];

export function getPhoneById(id: string): Phone | undefined {
  return PHONES.find(p => p.id === id) || PHONES[0];
}
