import axios, { AxiosError } from 'axios';
import { API_URL, AUTH_STORAGE_KEY } from 'constants/app';

let currentApiKey: string | null = null;
let onUnauthorized: (() => void) | null = null;

function getApiKeyFromStorage(): string | null {
  if (typeof window === 'undefined') return null;
  try {
    const stored = localStorage.getItem(AUTH_STORAGE_KEY);
    if (stored) return JSON.parse(stored)?.api_key || null;
  } catch {
    // Corrupt entry: treat as logged out
  }
  return null;
}

export function setApiKey(apiKey: string | null) {
  currentApiKey = apiKey;
}

export function getApiKey(): string | null {
  if (!currentApiKey) currentApiKey = getApiKeyFromStorage();
  return currentApiKey;
}

// AuthContext registers its logout here, so a revoked or expired key (any 401)
// signs the user out instead of leaving every request failing silently.
export function setUnauthorizedHandler(handler: (() => void) | null) {
  onUnauthorized = handler;
}

export const api = axios.create({ baseURL: `${API_URL}/api` });

api.interceptors.request.use((config) => {
  const apiKey = getApiKey();
  if (apiKey) config.headers.set('X-Auth', apiKey);
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error: AxiosError<{ error?: string }>) => {
    if (error.response?.status === 401) onUnauthorized?.();
    // Callers get a string, matching what the UI shows in toasts
    return Promise.reject(error.response?.data?.error || error.message);
  }
);

export const apiService = {
  changePassword: (currentPassword: string, newPassword: string, newPasswordConfirmation: string) =>
    api
      .put('/auth/password', {
        current_password: currentPassword,
        new_password: newPassword,
        new_password_confirmation: newPasswordConfirmation,
      })
      .then((r) => r.data),

  updateLocale: (locale: 'en' | 'es') =>
    api.patch('/locale', { locale }).then((r) => r.data),
};
