// in production this should come from an environment variable
module.exports = {
  JWT_SECRET: process.env.JWT_SECRET || "spoilershield-dev-secret",
};
