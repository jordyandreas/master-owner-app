// metro.config.js
const { getDefaultConfig } = require("expo/metro-config");
const path = require("path");

const config = getDefaultConfig(__dirname);

// Use react-native-svg-transformer for svg imports
config.transformer.babelTransformerPath = require.resolve(
  "react-native-svg-transformer"
);

// Treat .svg as source (not asset)
const { assetExts, sourceExts } = config.resolver;
config.resolver.assetExts = assetExts.filter((ext) => ext !== "svg");
config.resolver.sourceExts = [...sourceExts, "svg"];

// Simple aliases for Metro so @icons/* resolves
config.resolver.extraNodeModules = {
  "@src": path.resolve(__dirname, "src"),
  "@assets": path.resolve(__dirname, "assets"),
  "@components": path.resolve(__dirname, "src/components"),
  "@screens": path.resolve(__dirname, "src/screens"),
  "@icons": path.resolve(__dirname, "assets/icons"),
};

module.exports = config;
