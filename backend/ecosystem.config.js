module.exports = {
  apps: [
    {
      name: "sarpras-backend",
      script: "./server.js",
      env: {
        NODE_ENV: "production",
        PORT: 5000,
      },
    },
  ],
};
