export interface ChartData {
  name: string;
  value: number;
}

export interface Planet {
  name: string;
  type: string;
  diameter: string;
  distanceFromSun: string; // AU
  dayLength: string;
  yearLength: string;
  moons: number;
  temp: string;
  description: string;
  gravity: number; // relative to Earth (1.0)
  color: string;
  // 3D & Extra Visual Props
  orbitRadius: number; // Scaled for 3D view
  rotationSpeed: number;
  size: number; // Scaled radius
  composition: ChartData[];
  textureType?: 'gas' | 'rock' | 'ice' | 'sun';
}

export interface Message {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
  isError?: boolean;
}

export interface NewsItem {
  id: string;
  title: string;
  category: string;
  date: string;
  summary: string;
  image: string;
}

export enum Section {
  HOME = 'home',
  SOLAR_SYSTEM = 'solar-system',
  ASSISTANT = 'assistant',
  DEEP_SPACE = 'deep-space'
}