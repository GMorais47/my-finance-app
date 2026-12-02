const { getDefaultConfig } = require("expo/metro-config");

/** @type {import('expo/metro-config').MetroConfig} */
const config = getDefaultConfig(__dirname);

config.resolver = config.resolver || {};
config.resolver.assetExts = config.resolver.assetExts || [];
if (!config.resolver.assetExts.includes("sql")) {
    config.resolver.assetExts.push("sql");
}
config.resolver.sourceExts = (config.resolver.sourceExts || []).filter(
    (ext) => ext !== "sql"
);

module.exports = config;