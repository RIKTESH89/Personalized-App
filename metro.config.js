const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

// Ensure JSON files are processed
config.resolver.assetExts.push('json');

module.exports = config;