module.exports = {
  preset: "jest-expo",
  testEnvironment: "node",
  transformIgnorePatterns: [
    "node_modules/(?!(@react-native|react-native|react-clone-referenced-element)/)",
  ],
  setupFilesAfterEnv: ["./jest.setup.js"],
};
