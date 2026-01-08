module.exports = {
  apps: [
    {
      name: "ar-campus-navigator",
      script: "C:/Program Files/nodejs/node.exe",
      args: "node_modules/vite/bin/vite.js",
      cwd: __dirname,
      watch: false,
      env: {
        NODE_ENV: "development"
      }
    }
  ]
};
