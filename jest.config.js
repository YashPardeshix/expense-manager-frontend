export default {
  testEnvironment: "jest-environment-jsdom",
  setupFilesAfterEnv: ["<rootDir>/src/setupTests.js"],
  moduleNameMapper: {
    "\\.(css|less|sass|scss)$": "identity-obj-proxy",
    "\\.(gif|ttf|eot|svg|png|jpg|jpeg)$": "<rootDir>/src/__mocks__/fileMock.js",
  },
  transform: {
    "^.+\\.(js|jsx)$": "babel-jest",
  },

  extensionsToTreatAsEsm: [".jsx"],

  rootDir: ".",

  moduleDirectories: ["node_modules", "<rootDir>/src"],

  testPathIgnorePatterns: ["/node_modules/", "/dist/"],

  transformIgnorePatterns: ["/node_modules/(?!axios)/"],
};
