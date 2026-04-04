module.exports = {
  preset: 'react-native',
  transformIgnorePatterns: [
    'node_modules/(?!((jest-)?react-native|@react-native|@react-navigation|@react-native-community|@reduxjs/toolkit|immer|react-redux|react-native-chart-kit|react-native-paper|react-native-sqlite-storage|uuid|moment|react-native-image-picker)/)',
  ],
};
