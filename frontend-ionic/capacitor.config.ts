import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.clasify.app',
  appName: 'Clasify',
  webDir: 'dist',
  server: {
    androidScheme: 'https'
  }
};

export default config;
