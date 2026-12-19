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
      { name: 'Titanium Gray', hex: '#8b8b8b' },
      { name: 'Titanium Black', hex: '#262626' },
      { name: 'Titanium Violet', hex: '#48405e' },
      { name: 'Titanium Yellow', hex: '#d8c89d' }
    ],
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
      { name: 'Natural Titanium', hex: '#9d9990' },
      { name: 'Blue Titanium', hex: '#2f3844' },
      { name: 'White Titanium', hex: '#e3e4e5' },
      { name: 'Black Titanium', hex: '#343332' }
    ],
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
      { name: 'Bay Blue', hex: '#9abfe3' },
      { name: 'Porcelain', hex: '#eae5dc' },
      { name: 'Obsidian', hex: '#2c2d30' },
      { name: 'Mint', hex: '#c5e2d6' }
    ],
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
      { name: 'Flowy Emerald', hex: '#2f4a41' },
      { name: 'Silky Black', hex: '#212121' },
      { name: 'Glacial White', hex: '#e9ebed' }
    ],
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
      { name: 'Black Leather', hex: '#1c1c1c' },
      { name: 'White Leather', hex: '#f0ede6' },
      { name: 'Titanium Special', hex: '#777571' }
    ],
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
    id: 'sony-xperia-1-vi',
    name: 'Xperia 1 VI',
    brand: 'Sony',
    tagline: 'A camera-first flagship with a true continuous 85-170mm optical zoom, pro-grade video tools, and a 3.5mm headphone jack.',
    releaseDate: 'Jun 2024',
    releaseYear: 2024,
    price: 1199,
    statusTag: 'FLAGSHIP',
    condition: 'Pristine (New)',
    chipset: 'Snapdragon 8 Gen 3',
    chipsetArch: '4 nm',
    chipsetDescription: '4nm flagship silicon with Adreno 750 graphics and Xperia Engine tuning for sustained camera and gaming workloads.',
    displaySummary: '6.5" LTPO OLED 120Hz HDR BT.2020',
    displayType: 'LTPO OLED',
    displaySize: '6.5"',
    displayResolution: '1080 x 2340 pixels',
    displayRefresh: '120Hz LTPO',
    displayBrightness: '1300 nits (peak)',
    cameraSummary: '48MP Triple Exmor T with 85-170mm Continuous Optical Zoom',
    cameraMainSensor: '48MP Exmor T (1/1.35")',
    cameraMegapixels: 48,
    cameraOpticalZoom: '85-170mm Continuous Optical Zoom',
    batteryCapacity: 5000,
    batterySummary: '5000 mAh with Battery Care',
    chargingSpeed: '30W Wired / 15W Wireless',
    chargingSpeedShort: '30W Fast Charge',
    dimensions: '162.0 x 74.0 x 8.2 mm',
    dimensionDepthMm: 8.2,
    weightGrams: 192,
    materials: 'Gorilla Glass Victus 2 front, matte textured glass back, aluminium frame, IP65/IP68',
    baseRam: '12 GB',
    ramGbs: 12,
    baseStorage: '256 GB UFS 4.0',
    software: 'Android 14',
    osUpdates: '3 OS Upgrades / 4 Years Security',
    specialFeature: 'Continuous optical zoom lens, 3.5mm headphone jack, microSDXC, Xperia pro video apps',
    finishes: [
      { name: 'Black', hex: '#171717' },
      { name: 'Khaki Green', hex: '#4d5a43' },
      { name: 'Platinum Silver', hex: '#c9c9c9' }
    ],
    technicalData: [
      {
        title: 'Network',
        items: [
          { label: 'TECHNOLOGY', value: 'GSM / HSPA / LTE / 5G' },
          { label: '5G BANDS', value: '1, 3, 5, 7, 8, 20, 28, 38, 40, 41, 77, 78 SA/NSA/Sub6' },
          { label: 'SPEED', value: 'HSPA, LTE-A, 5G' }
        ]
      },
      {
        title: 'Body',
        items: [
          { label: 'DIMENSIONS', value: '162.0 x 74.0 x 8.2 mm' },
          { label: 'WEIGHT', value: '192 g (6.77 oz)' },
          { label: 'BUILD MATERIALS', value: 'Glass front (Gorilla Glass Victus 2), glass back (Victus 2), aluminium frame' },
          { label: 'SIM', value: 'Nano-SIM and eSIM or Dual SIM (Nano-SIM, dual stand-by)' },
          { label: 'RESISTANCE', value: 'IP65/IP68 dust/water resistant' }
        ]
      },
      {
        title: 'Display',
        items: [
          { label: 'TYPE', value: 'LTPO OLED, 120Hz, HDR BT.2020, 1300 nits (peak)' },
          { label: 'SIZE', value: '6.5 inches, 96.7 cm2' },
          { label: 'RESOLUTION', value: '1080 x 2340 pixels, 19.5:9 ratio (~396 ppi density)' },
          { label: 'PROTECTION', value: 'Corning Gorilla Glass Victus 2' }
        ]
      },
      {
        title: 'Platform',
        items: [
          { label: 'OS', value: 'Android 14' },
          { label: 'CHIPSET', value: 'Qualcomm SM8650-AB Snapdragon 8 Gen 3 (4 nm)' },
          { label: 'CPU', value: '8-core (1x3.3GHz Cortex-X4 & 3x3.2GHz Cortex-A720 & 2x3.0GHz Cortex-A720 & 2x2.3GHz Cortex-A520)' },
          { label: 'GPU', value: 'Adreno 750' }
        ]
      },
      {
        title: 'Camera',
        items: [
          { label: 'TRIPLE ARRAY', value: '48 MP, f/1.9, 24mm (wide) + 12 MP, f/2.3, 85-170mm (periscope telephoto, continuous optical zoom) + 12 MP, f/2.2, 16mm (ultrawide)' },
          { label: 'VIDEO', value: '4K@24/30/60/120fps HDR, 1080p@240fps, gyro-EIS' },
          { label: 'SELFIE', value: '12 MP, f/2.0, 24mm (wide)' }
        ]
      },
      {
        title: 'Battery',
        items: [
          { label: 'CAPACITY', value: '5000 mAh' },
          { label: 'CHARGING', value: '30W wired, 15W wireless, reverse wireless' },
          { label: 'EXTRAS', value: '3.5mm headphone jack, microSDXC dedicated slot' }
        ]
      }
    ]
  },
  {
    id: 'iphone-14-pro',
    name: 'iPhone 14 Pro',
    brand: 'Apple',
    tagline: 'The Dynamic Island debut: A16 Bionic performance, a 48MP main camera, and an always-on 120Hz display in surgical-grade stainless steel.',
    releaseDate: 'Sep 2022',
    releaseYear: 2022,
    price: 899,
    statusTag: 'ARCHIVE',
    condition: 'Archive - Flawless',
    chipset: 'Apple A16 Bionic',
    chipsetArch: '4 nm',
    chipsetDescription: '6-core CPU with two performance and four efficiency cores, a 5-core GPU, and a 16-core Neural Engine built on a 4nm process.',
    displaySummary: '6.1" LTPO Super Retina XDR OLED 120Hz',
    displayType: 'LTPO Super Retina XDR OLED',
    displaySize: '6.1"',
    displayResolution: '1179 x 2556 pixels',
    displayRefresh: '120Hz ProMotion',
    displayBrightness: '2000 nits (peak)',
    cameraSummary: '48MP Triple Array with 3x Telephoto',
    cameraMainSensor: '48MP Sony IMX803 (1/1.28")',
    cameraMegapixels: 48,
    cameraOpticalZoom: '3x Optical Zoom',
    batteryCapacity: 3200,
    batterySummary: '3200 mAh Li-Ion',
    chargingSpeed: '20W Wired / 15W MagSafe',
    chargingSpeedShort: '20W Fast Charge',
    dimensions: '147.5 x 71.5 x 7.85 mm',
    dimensionDepthMm: 7.85,
    weightGrams: 206,
    materials: 'Surgical-grade stainless steel frame, Ceramic Shield front, textured matte glass back',
    baseRam: '6 GB',
    ramGbs: 6,
    baseStorage: '128 GB NVMe',
    software: 'iOS 16, upgradable to iOS 18',
    osUpdates: '~6 Years Support',
    specialFeature: 'Dynamic Island, Always-On Display, Photonic Engine, Emergency SOS via satellite',
    finishes: [
      { name: 'Space Black', hex: '#202020' },
      { name: 'Silver', hex: '#e3e4e5' },
      { name: 'Gold', hex: '#f4e2c8' },
      { name: 'Deep Purple', hex: '#3e3745' }
    ],
    technicalData: [
      {
        title: 'Network',
        items: [
          { label: 'TECHNOLOGY', value: 'GSM / CDMA / HSPA / EVDO / LTE / 5G' },
          { label: '5G BANDS', value: 'Sub-6 GHz and mmWave (region dependent)' },
          { label: 'SPEED', value: 'HSPA, LTE-A, 5G' }
        ]
      },
      {
        title: 'Body',
        items: [
          { label: 'DIMENSIONS', value: '147.5 x 71.5 x 7.85 mm' },
          { label: 'WEIGHT', value: '206 g (7.27 oz)' },
          { label: 'BUILD MATERIALS', value: 'Surgical-grade stainless steel frame, Ceramic Shield front, textured matte glass back' },
          { label: 'SIM', value: 'Nano-SIM and eSIM or Dual eSIM' },
          { label: 'RESISTANCE', value: 'IP68 dust/water resistant (up to 6m for 30 min)' }
        ]
      },
      {
        title: 'Display',
        items: [
          { label: 'TYPE', value: 'LTPO Super Retina XDR OLED, 120Hz, HDR10, Dolby Vision, 2000 nits (peak)' },
          { label: 'SIZE', value: '6.1 inches, 91.7 cm2' },
          { label: 'RESOLUTION', value: '1179 x 2556 pixels, 19.5:9 ratio (~460 ppi density)' },
          { label: 'PROTECTION', value: 'Ceramic Shield glass' }
        ]
      },
      {
        title: 'Platform',
        items: [
          { label: 'OS', value: 'iOS 16, upgradable to iOS 18' },
          { label: 'CHIPSET', value: 'Apple A16 Bionic (4 nm)' },
          { label: 'CPU', value: '6-core (2x3.46GHz Everest & 4x2.02GHz Sawtooth)' },
          { label: 'GPU', value: 'Apple GPU (5-core graphics)' }
        ]
      },
      {
        title: 'Camera',
        items: [
          { label: 'TRIPLE ARRAY', value: '48 MP, f/1.8, 24mm (wide) + 12 MP, f/2.8, 77mm (telephoto, 3x) + 12 MP, f/2.2, 13mm (ultrawide)' },
          { label: 'VIDEO', value: '4K@24/25/30/60fps, 1080p@30/60/120/240fps, Dolby Vision HDR, ProRes' },
          { label: 'SELFIE', value: '12 MP, f/1.9, 23mm (wide), autofocus' }
        ]
      },
      {
        title: 'Battery',
        items: [
          { label: 'CAPACITY', value: '3200 mAh' },
          { label: 'CHARGING', value: '20W wired, 15W MagSafe wireless, 7.5W Qi wireless' }
        ]
      }
    ]
  },
  {
    id: 'galaxy-s24',
    name: 'Galaxy S24',
    brand: 'Samsung',
    tagline: 'A compact Galaxy AI flagship: 6.2-inch 120Hz LTPO AMOLED, a 50MP main camera, and seven years of promised software support.',
    releaseDate: 'Jan 2024',
    releaseYear: 2024,
    price: 749,
    statusTag: 'FLAGSHIP',
    condition: 'Pristine (New)',
    chipset: 'Exynos 2400 / Snapdragon 8 Gen 3',
    chipsetArch: '4 nm',
    chipsetDescription: '10-core 4nm platform with Xclipse 940 graphics in global models; US units ship with Snapdragon 8 Gen 3 for Galaxy.',
    displaySummary: '6.2" FHD+ Dynamic AMOLED 2X 120Hz',
    displayType: 'Dynamic AMOLED 2X',
    displaySize: '6.2"',
    displayResolution: '1080 x 2340 pixels',
    displayRefresh: '120Hz LTPO',
    displayBrightness: '2600 nits (peak)',
    cameraSummary: '50MP Triple Camera System',
    cameraMainSensor: '50MP ISOCELL GN3 (1/1.56")',
    cameraMegapixels: 50,
    cameraOpticalZoom: '3x Optical Zoom',
    batteryCapacity: 4000,
    batterySummary: '4000 mAh Li-Ion',
    chargingSpeed: '25W Wired / 15W Wireless',
    chargingSpeedShort: '25W Fast Charge',
    dimensions: '147.0 x 70.6 x 7.6 mm',
    dimensionDepthMm: 7.6,
    weightGrams: 168,
    materials: 'Armor Aluminum 2 frame, Gorilla Glass Victus 2 front and back',
    baseRam: '8 GB',
    ramGbs: 8,
    baseStorage: '256 GB UFS 4.0',
    software: 'One UI 6.1 (Android 14)',
    osUpdates: '7 Years OS & Security Upgrades',
    specialFeature: 'Galaxy AI, Circle to Search, Live Translate, Ultra-light 168g body',
    finishes: [
      { name: 'Onyx Black', hex: '#1e1e1e' },
      { name: 'Marble Gray', hex: '#c5c5c5' },
      { name: 'Cobalt Violet', hex: '#413c54' },
      { name: 'Amber Yellow', hex: '#f3dfa6' }
    ],
    technicalData: [
      {
        title: 'Network',
        items: [
          { label: 'TECHNOLOGY', value: 'GSM / CDMA / HSPA / EVDO / LTE / 5G' },
          { label: '5G BANDS', value: '1, 2, 3, 5, 7, 8, 12, 20, 25, 28, 38, 40, 41, 66, 77, 78 SA/NSA/Sub6' },
          { label: 'SPEED', value: 'HSPA, LTE-A, 5G' }
        ]
      },
      {
        title: 'Body',
        items: [
          { label: 'DIMENSIONS', value: '147.0 x 70.6 x 7.6 mm' },
          { label: 'WEIGHT', value: '168 g (5.93 oz)' },
          { label: 'BUILD MATERIALS', value: 'Armor Aluminum 2 frame, Gorilla Glass Victus 2 front and back' },
          { label: 'SIM', value: 'Nano-SIM and eSIM or Dual SIM' },
          { label: 'RESISTANCE', value: 'IP68 dust/water resistant (up to 1.5m for 30 min)' }
        ]
      },
      {
        title: 'Display',
        items: [
          { label: 'TYPE', value: 'Dynamic LTPO AMOLED 2X, 120Hz, HDR10+, 2600 nits (peak)' },
          { label: 'SIZE', value: '6.2 inches, 94.4 cm2' },
          { label: 'RESOLUTION', value: '1080 x 2340 pixels, 19.5:9 ratio (~416 ppi density)' },
          { label: 'PROTECTION', value: 'Corning Gorilla Glass Victus 2' }
        ]
      },
      {
        title: 'Platform',
        items: [
          { label: 'OS', value: 'Android 14, One UI 6.1' },
          { label: 'CHIPSET', value: 'Exynos 2400 (4 nm) / Snapdragon 8 Gen 3 (4 nm, US)' },
          { label: 'CPU', value: '10-core (Exynos) or 8-core (Snapdragon)' },
          { label: 'GPU', value: 'Xclipse 940 (AMD RDNA 3) / Adreno 750' }
        ]
      },
      {
        title: 'Camera',
        items: [
          { label: 'TRIPLE ARRAY', value: '50 MP, f/1.8, 24mm (wide) + 10 MP, f/2.4, 67mm (telephoto, 3x) + 12 MP, f/2.2, 13mm (ultrawide)' },
          { label: 'VIDEO', value: '8K@24/30fps, 4K@30/60fps, 1080p@30/60/240fps, HDR10+' },
          { label: 'SELFIE', value: '12 MP, f/2.2, 26mm (wide)' }
        ]
      },
      {
        title: 'Battery',
        items: [
          { label: 'CAPACITY', value: '4000 mAh' },
          { label: 'CHARGING', value: '25W wired, 15W wireless, 4.5W reverse wireless' }
        ]
      }
    ]
  },
  {
    id: 'pixel-8',
    name: 'Pixel 8',
    brand: 'Google',
    tagline: 'The compact Pixel with Tensor G3 AI smarts, a 120Hz Actua display, and seven years of updates at a friendlier price.',
    releaseDate: 'Oct 2023',
    releaseYear: 2023,
    price: 599,
    statusTag: 'FLAGSHIP',
    condition: 'Pristine (New)',
    chipset: 'Google Tensor G3',
    chipsetArch: '4 nm',
    chipsetDescription: 'Nine-core Tensor G3 with a custom TPU for on-device generative AI, Call Screen, and Real Tone imaging.',
    displaySummary: '6.2" Actua OLED 120Hz',
    displayType: 'Actua OLED',
    displaySize: '6.2"',
    displayResolution: '1080 x 2400 pixels',
    displayRefresh: '120Hz',
    displayBrightness: '2000 nits (peak)',
    cameraSummary: '50MP Dual Camera with Macro Focus',
    cameraMainSensor: '50MP ISOCELL GN2 (1/1.31")',
    cameraMegapixels: 50,
    cameraOpticalZoom: '2x Super Res Zoom',
    batteryCapacity: 4575,
    batterySummary: '4575 mAh Adaptive Battery',
    chargingSpeed: '27W Wired / 18W Wireless',
    chargingSpeedShort: '27W Fast Charge',
    dimensions: '150.5 x 70.8 x 8.9 mm',
    dimensionDepthMm: 8.9,
    weightGrams: 187,
    materials: 'Matte aluminum frame, Gorilla Glass Victus front and back',
    baseRam: '8 GB',
    ramGbs: 8,
    baseStorage: '128 GB UFS 3.1',
    software: 'Android 14, upgradable to Android 15',
    osUpdates: '7 Years OS & Security Updates',
    specialFeature: 'Best Take, Magic Editor, Audio Magic Eraser, Clear Calling, 7-year update commitment',
    finishes: [
      { name: 'Obsidian', hex: '#232426' },
      { name: 'Hazel', hex: '#58615b' },
      { name: 'Rose', hex: '#d9a89d' }
    ],
    technicalData: [
      {
        title: 'Network',
        items: [
          { label: 'TECHNOLOGY', value: 'GSM / HSPA / LTE / 5G' },
          { label: '5G BANDS', value: '1, 2, 3, 5, 7, 8, 12, 20, 25, 26, 28, 38, 40, 41, 66, 71, 77, 78 SA/NSA/Sub6' },
          { label: 'SPEED', value: 'HSPA, LTE-A, 5G' }
        ]
      },
      {
        title: 'Body',
        items: [
          { label: 'DIMENSIONS', value: '150.5 x 70.8 x 8.9 mm' },
          { label: 'WEIGHT', value: '187 g (6.60 oz)' },
          { label: 'BUILD MATERIALS', value: 'Matte aluminum frame, Gorilla Glass Victus front and back' },
          { label: 'SIM', value: 'Nano-SIM and eSIM' },
          { label: 'RESISTANCE', value: 'IP68 dust/water resistant (up to 1.5m for 30 min)' }
        ]
      },
      {
        title: 'Display',
        items: [
          { label: 'TYPE', value: 'Actua OLED, 120Hz, HDR10+, 2000 nits (peak)' },
          { label: 'SIZE', value: '6.2 inches, 91.6 cm2' },
          { label: 'RESOLUTION', value: '1080 x 2400 pixels, 20:9 ratio (~428 ppi density)' },
          { label: 'PROTECTION', value: 'Corning Gorilla Glass Victus' }
        ]
      },
      {
        title: 'Platform',
        items: [
          { label: 'OS', value: 'Android 14, upgradable to Android 15' },
          { label: 'CHIPSET', value: 'Google Tensor G3 (4 nm)' },
          { label: 'CPU', value: '9-core (1x3.0GHz Cortex-X3 & 4x2.45GHz Cortex-A715 & 4x2.15GHz Cortex-A510)' },
          { label: 'GPU', value: 'Immortalis-G715s MC10' }
        ]
      },
      {
        title: 'Camera',
        items: [
          { label: 'DUAL ARRAY', value: '50 MP, f/1.7, 25mm (wide) + 12 MP, f/2.2, 125˚ (ultrawide) with macro focus' },
          { label: 'VIDEO', value: '4K@24/30/60fps, 1080p@30/60/120/240fps, HDR, gyro-EIS' },
          { label: 'SELFIE', value: '10.5 MP, f/2.2, 20mm (ultrawide)' }
        ]
      },
      {
        title: 'Battery',
        items: [
          { label: 'CAPACITY', value: '4575 mAh' },
          { label: 'CHARGING', value: '27W wired, 18W wireless, reverse wireless' }
        ]
      }
    ]
  }
];

export function getPhoneById(id: string): Phone | undefined {
  return PHONES.find(p => p.id === id) || PHONES[0];
}
