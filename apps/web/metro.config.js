const { getDefaultConfig } = require('expo/metro-config');
const config = getDefaultConfig(__dirname);
for (const tipo of ['webm', 'mani']) if (!config.resolver.assetExts.includes(tipo)) config.resolver.assetExts.push(tipo);
module.exports = config;
