/* eslint-disable @typescript-eslint/no-require-imports */
const appJson = require("./app.json");

const repoName = process.env.GITHUB_REPOSITORY?.split("/")[1];
const basePath =
  process.env.EXPO_PUBLIC_BASE_PATH ??
  (repoName ? `/${repoName}` : "");

/** @type {{ expo: import('expo/config').ExpoConfig }} */
module.exports = {
  expo: {
    ...appJson.expo,
    experiments: {
      ...appJson.expo.experiments,
      ...(basePath ? { baseUrl: basePath } : {}),
    },
  },
};
