export const config = {
  apiUrl: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  appName: 'Jhansi Law Associates',
  contact: {
    phone: '+91 94512 34567',
    email: 'contact@jhansilaw.com',
    address: '123 Civil Lines, Near Collectorate Office, Jhansi, Uttar Pradesh - 284001',
    workingHours: 'Mon - Sat: 10:00 AM - 6:00 PM',
  },
  social: {
    facebook: 'https://facebook.com/jhansilaw',
    twitter: 'https://twitter.com/jhansilaw',
    linkedin: 'https://linkedin.com/company/jhansilaw',
  },
} as const;

export default config;
