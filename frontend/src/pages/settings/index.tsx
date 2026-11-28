import { SettingsPage } from 'components/pages/SettingsPage';

export default function Settings() {
  return <SettingsPage />;
}

// Changing the password needs an account, even when the rest of the app is public
Settings.requiresAuth = true;
