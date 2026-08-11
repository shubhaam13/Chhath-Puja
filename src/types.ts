export type TimePhaseId = 
  | 'sunset_prep'      // 04:45 PM
  | 'arghya_prep'       // 05:10 PM
  | 'sandhya_arghya'   // 05:30 PM (Sandhya Arghya Mode)
  | 'post_arghya'      // 05:45 PM
  | 'twilight_diyas'   // 06:15 PM
  | 'night_peace'      // 07:00 PM
  | 'usha_arghya_prep' // 04:45 AM
  | 'usha_arghya'      // 05:30 AM (Usha Arghya Mode)
  | 'sunrise_morning'; // 06:00 AM

export interface TimePhaseConfig {
  id: TimePhaseId;
  label: string;
  timeDisplay: string;
  subLabel: string;
  skyGradient: string;
  riverGradient: string;
  sunColor: string;
  sunY: number; // percentage from top
  isSunVisible: boolean;
  isMoonVisible: boolean;
  ambientGlow: string;
  starOpacity: number;
  diyaIntensity: number; // 0 to 1
  fogOpacity: number;
}

export interface PlaylistItem {
  id: string;
  title: string;
  artist: string;
  duration?: string;
  thumbnailUrl?: string;
}

export interface FloatingDiya {
  id: string;
  name: string;
  wish: string;
  xPercentage: number; // horizontal pos 10% - 90%
  speed: number;
  glowColor: string;
  createdAt: number;
}

export interface ChhathDay {
  dayNumber: number;
  hindiName: string;
  bhojpuriTitle: string;
  dateStr: string;
  keyRitual: string;
  description: string;
  significance: string;
  traditionalItems: string[];
  imageConcept: string;
}

export interface SoopItem {
  id: string;
  nameHindi: string;
  nameBhojpuri: string;
  description: string;
  symbolism: string;
  iconName: string;
}
