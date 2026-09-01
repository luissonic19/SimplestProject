import axios from "axios";

function getApiUrl(): string {
  const configuredUrl = import.meta.env.VITE_API_URL;
  const browserHost = window.location.hostname || "localhost";

  if (configuredUrl) {
    const url = new URL(configuredUrl);

    if (["localhost", "127.0.0.1"].includes(url.hostname) && ["localhost", "127.0.0.1"].includes(browserHost)) {
      url.hostname = browserHost;
    }

    return url.toString().replace(/\/$/, "");
  }

  return `http://${browserHost}:4000/api`;
}

export const apiClient = axios.create({
  baseURL: getApiUrl(),
  withCredentials: true
});
