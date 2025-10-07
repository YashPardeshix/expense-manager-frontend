export default {
  presets: [
    ["@babel/preset-env", { targets: { node: "current" } }], // For modern JS features
    ["@babel/preset-react", { runtime: "automatic" }], // For JSX transformation
  ],
};
