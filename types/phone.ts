export interface PhoneFinish {
  name: string;
  hex: string;
  image?: string;
}

export interface SpecCategory {
  title: string;
  items: {
    label: string;
    value: string;
    subtext?: string;
    highlight?: boolean;
  }[];
}

export interface Phone {
  id: string;
  name: string;
  brand: 'Apple' | 'Samsung' | 'Google' | 'OnePlus' | 'Xiaomi' | 'Aura' | 'Sony';
  tagline: string;
  releaseDate: string;
  releaseYear: number;
  price: number; // in USD
  priceFormatted: string;
  statusTag?: 'ARCHIVE' | 'VINTAGE' | 'PRISTINE' | 'FLAGSHIP' | 'EDITORIAL PICK';
  condition?: 'Pristine (New)' | 'Archive - Flawless' | 'Vintage - Excellent';
  
  // Hero specs
  chipset: string;
  chipsetArch: string; // e.g. "3 nm" or "4 nm"
  chipsetDescription: string;
  displaySummary: string;
  displayType: string;
  displaySize: string;
  displayResolution: string;
  displayRefresh: string;
  displayBrightness: string;
  
  cameraSummary: string;
  cameraMainSensor: string;
  cameraMegapixels: number;
  cameraOpticalZoom: string;
  
  batteryCapacity: number; // mAh
  batterySummary: string;
  chargingSpeed: string; // e.g. "45W Wired / 15W Wireless"
  chargingSpeedShort: string; // e.g. "120W Fast Charge"
  
  dimensions: string; // e.g. "162.3 x 79.0 x 8.6 mm"
  dimensionDepthMm: number; // e.g. 8.6
  weightGrams: number; // e.g. 232
  materials: string;
  
  baseRam: string; // e.g. "8 GB" or "12 GB"
  ramGbs: number; // 8, 12, 16
  baseStorage: string; // "256 GB"
  software: string; // "One UI 6.1 (Android 14)"
  osUpdates: string; // "7 Years OS Updates"
  specialFeature: string; // "Galaxy AI / Titanium Armor"
  
  finishes: PhoneFinish[];
  images: {
    hero: string;
    isometric?: string;
    back?: string;
    screen?: string;
  };
  
  // Detailed technical breakdown
  technicalData: SpecCategory[];
}
