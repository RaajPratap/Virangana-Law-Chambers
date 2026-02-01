declare global {
  interface ImportMetaEnv {
    VITE_API_URL: string;
  }
}

export const config = {
  apiUrl: (import.meta as any).env.VITE_API_URL || 'http://localhost:5000/api',
  appName: 'Virangana Law Chambers',
  contact: {
    phone: '+91 9453700142',
    email: 'rpssengar@pm.me',
    address: 'Jhansi, Uttar Pradesh - 284001',
    workingHours: 'Mon - Sat: 10:00 AM - 6:00 PM',
  },
  social: {
    facebook: '#',
    twitter: '#',
    linkedin: '#',
  },
} as const;

export default config;
