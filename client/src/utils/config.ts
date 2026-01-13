export const config = {
  apiUrl: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  appName: 'Virangana Law Chambers',
  contact: {
    phone: '+91 94512 34567',
    email: 'contact@viranganalc.com',
    address: '123 Civil Lines, Near Collectorate Office, Jhansi, Uttar Pradesh - 284001',
    workingHours: 'Mon - Sat: 10:00 AM - 6:00 PM',
  },
  social: {
    facebook: 'https://facebook.com/viranganalc',
    twitter: 'https://twitter.com/viranganalc',
    linkedin: 'https://linkedin.com/company/viranganalc',
  },
} as const;

export default config;
