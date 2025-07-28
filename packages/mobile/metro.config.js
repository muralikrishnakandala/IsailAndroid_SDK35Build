const path = require('path');
const {getDefaultConfig, mergeConfig} = require('@react-native/metro-config');

const defaultConfig = getDefaultConfig(__dirname);

module.exports = mergeConfig(defaultConfig, {
  projectRoot: path.resolve(__dirname, '../../'), // points to `src`
  watchFolders: [
    path.resolve(__dirname, '../../'), // watches `src`
  ],
  transformer: {
    inlineRequires: true,
  },
});