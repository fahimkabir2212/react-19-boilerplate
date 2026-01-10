module.exports = {
  apps: [
    {
      name: "medworkforce-fe-dev",
      cwd: "/var/www/projects/medworkforce-dev-frontend",
      script: "npm",
      args: "run preview",
      interpreter: "none",
      env: {
        NODE_ENV: "development",
        PORT: 4173,
      },
    },

    {
      name: "medworkforce-fe-stage",
      cwd: "/var/www/projects/medworkforce-stage-frontend",
      script: "npm",
      args: "run preview",
      interpreter: "none",
      env: {
        NODE_ENV: "staging",
        PORT: 4174,
      },
    },
  ],
};
