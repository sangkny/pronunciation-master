/**
 * @type {import('@expo/config').ExpoConfig}
 * iOS NSAllowsLocalNetworking: dev-only LAN API (http://192.168.x.x:5000).
 * Before App Store release: use HTTPS and remove or tighten ATS exceptions.
 */
module.exports = ({ config }) => ({
  ...config,
  name: 'Pronunciation Master',
  slug: 'pronunciation-master',
  version: '1.1.0',
  orientation: 'portrait',
  userInterfaceStyle: 'dark',
  scheme: 'pronunciation-master',
  splash: {
    backgroundColor: '#0f172a',
  },
  ios: {
    supportsTablet: true,
    bundleIdentifier: 'com.pronunciationmaster.app',
    infoPlist: {
      NSMicrophoneUsageDescription: 'Record your pronunciation for AI analysis.',
      NSAppTransportSecurity: {
        NSAllowsLocalNetworking: true,
      },
    },
  },
  android: {
    adaptiveIcon: {
      backgroundColor: '#7c3aed',
    },
    package: 'com.pronunciationmaster.app',
    permissions: ['RECORD_AUDIO'],
    usesCleartextTraffic: true,
  },
  plugins: [
    'expo-dev-client',
    [
      'expo-av',
      {
        microphonePermission: 'Allow Pronunciation Master to record your pronunciation.',
      },
    ],
    [
      'expo-notifications',
      {
        color: '#7c3aed',
        defaultChannel: 'practice',
      },
    ],
  ],
  extra: {
    apiUrl: process.env.EXPO_PUBLIC_API_URL || 'http://localhost:5000',
    eas: {
      projectId: process.env.EAS_PROJECT_ID || 'b0292a7f-306c-406f-b1de-0d89059cbabe',
    },
  },
});
