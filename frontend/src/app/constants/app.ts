export const APP_NAME = 'Webapp Scaffold';

export const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';

// localStorage keys. AUTH_STORAGE_KEY is read by both AuthContext and the API
// client, so it lives here rather than in either of them.
export const AUTH_STORAGE_KEY = 'webapp_scaffold_auth';
export const THEME_STORAGE_KEY = 'webapp-scaffold-theme';
export const LANGUAGE_STORAGE_KEY = 'webapp-scaffold-language';
