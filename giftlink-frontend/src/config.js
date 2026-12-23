const config = {
  // empty string = same origin, used when the backend serves the built app
  backendUrl: process.env.REACT_APP_BACKEND_URL || '',
};

console.log(`backendUrl in config.js: ${config.backendUrl}`)
export {config as urlConfig}
