const platform = import.meta.env.VITE_NETLIFY === "true" ? "production" : "development";

const Config = {
  apiUrl: {
    development: "http://localhost:4000/api",
    production: "https://my-real-api.com/api"
  },
  betterAuthUrl: {
    development: "http://localhost:4000/api/auth",
    production: "https://my-real-api.com/api"
  }
};

export default function getConfig(key: keyof typeof Config) {
  if (typeof Config[key] !== 'object') {
    return Config[key];
  }
  const config = Config[key][platform];
  return config;
}