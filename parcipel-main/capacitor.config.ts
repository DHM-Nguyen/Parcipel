import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'app.lovable.4550aa23fdb54478a6fb87ff59bb4db9',
  appName: 'parcipel-playful-power',
  webDir: 'dist',
  server: {
    url: 'https://4550aa23-fdb5-4478-a6fb-87ff59bb4db9.lovableproject.com?forceHideBadge=true',
    cleartext: true
  },
  plugins: {
    StatusBar: {
      style: 'DARK',
      backgroundColor: '#0A1E3A'
    },
    SplashScreen: {
      launchShowDuration: 2000,
      backgroundColor: '#0A1E3A',
      showSpinner: true,
      spinnerColor: '#00C896'
    }
  }
};

export default config;