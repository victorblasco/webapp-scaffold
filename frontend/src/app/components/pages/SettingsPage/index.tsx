'use client';

import { useState } from 'react';
import { apiService } from 'services/api';
import { Card } from '@tremor/react';
import { Button } from 'components/ui/Button';
import { useToast } from 'hooks/useToast';
import { RiEyeLine, RiEyeOffLine, RiLockPasswordLine } from '@remixicon/react';
import { useTranslation } from 'react-i18next';
import { ACCENT_FILL } from 'components/ui/styles';

// Add a key here (and its panel below) to grow Settings with new sections.
type Section = 'security';

export function SettingsPage() {
  const { toast } = useToast();
  const { t } = useTranslation();
  const [section, setSection] = useState<Section>('security');

  // Password change state
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isChangingPassword, setIsChangingPassword] = useState(false);

  const handleChangePassword = async () => {
    // Validation
    if (!currentPassword.trim() || !newPassword.trim() || !confirmPassword.trim()) {
      toast({
        title: t('settings.toast_error_title'),
        description: t('settings.toast_error_fill_all'),
        variant: "error",
      });
      return;
    }

    if (newPassword.length < 6) {
      toast({
        title: t('settings.toast_error_title'),
        description: t('settings.toast_error_password_short'),
        variant: "error",
      });
      return;
    }

    if (newPassword !== confirmPassword) {
      toast({
        title: t('settings.toast_error_title'),
        description: t('settings.toast_error_passwords_no_match'),
        variant: "error",
      });
      return;
    }

    setIsChangingPassword(true);
    try {
      await apiService.changePassword(currentPassword, newPassword, confirmPassword);
      toast({
        title: t('settings.toast_password_updated_title'),
        description: t('settings.toast_password_updated_desc'),
        variant: "success",
      });
      // Clear form
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
    } catch (error) {
      toast({
        title: t('settings.toast_error_title'),
        description: typeof error === 'string' ? error : 'Failed to change password',
        variant: "error",
      });
    } finally {
      setIsChangingPassword(false);
    }
  };

  return (
    <div>
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-xl lg:text-2xl font-semibold text-primary-600 dark:text-primary-400" style={{ fontFamily: 'Noto Sans' }}>
          {t('settings.title')}
        </h1>
        <p className="text-sm text-base-500 dark:text-base-400 mt-1">
          {t('settings.subtitle')}
        </p>
      </div>

      {/* Section tabs (pill style) */}
      <div className="flex gap-2 lg:gap-3 mb-6">
        {([
          { key: 'security', label: t('settings.section_security') },
        ] as const).map(({ key, label }) => (
          <button
            key={key}
            onClick={() => setSection(key)}
            className={`px-3 py-1.5 lg:px-4 lg:py-2 rounded-full text-xs lg:text-sm font-medium transition-colors ${
              section === key
                ? ACCENT_FILL
                : 'bg-base-100 dark:bg-base-700 text-base-700 dark:text-base-300 hover:bg-base-200 dark:hover:bg-base-600'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="space-y-6">
        {section === 'security' && (<>
          {/* Change Password Card */}
          <Card className="p-0 overflow-hidden dark:bg-base-800/60 dark:border-base-700 dark:ring-0">
            <div className="p-5 border-b border-base-100 dark:border-base-700">
              <h2 className="text-base font-semibold text-base-900 dark:text-white flex items-center gap-2">
                <RiLockPasswordLine size={20} className="text-primary-600 dark:text-primary-400" />
                {t('settings.change_password_title')}
              </h2>
              <p className="text-xs text-base-500 dark:text-base-400 mt-1">
                {t('settings.change_password_subtitle')}
              </p>
            </div>

            <div className="p-5 space-y-4">
              {/* Current Password */}
              <div>
                <label className="block text-xs font-medium text-base-500 dark:text-base-400 mb-1.5">
                  {t('settings.label_current_password')}
                </label>
                <div className="relative">
                  <input
                    type={showCurrentPassword ? 'text' : 'password'}
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                    placeholder={t('settings.placeholder_current_password')}
                    className="w-full px-3 py-2 pr-10 text-sm rounded-lg border border-base-200 dark:border-base-600 bg-white dark:bg-base-700 text-base-900 dark:text-white placeholder-base-400 dark:placeholder-base-500 focus:outline-none focus:ring-2 focus:ring-primary-500 dark:focus:ring-primary-500 focus:border-transparent"
                  />
                  <button
                    type="button"
                    onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                    className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-base-400 dark:text-base-500 hover:text-base-600 dark:hover:text-base-300"
                  >
                    {showCurrentPassword ? <RiEyeOffLine size={18} /> : <RiEyeLine size={18} />}
                  </button>
                </div>
              </div>

              {/* New Password */}
              <div>
                <label className="block text-xs font-medium text-base-500 dark:text-base-400 mb-1.5">
                  {t('settings.label_new_password')}
                </label>
                <div className="relative">
                  <input
                    type={showNewPassword ? 'text' : 'password'}
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder={t('settings.placeholder_new_password')}
                    className="w-full px-3 py-2 pr-10 text-sm rounded-lg border border-base-200 dark:border-base-600 bg-white dark:bg-base-700 text-base-900 dark:text-white placeholder-base-400 dark:placeholder-base-500 focus:outline-none focus:ring-2 focus:ring-primary-500 dark:focus:ring-primary-500 focus:border-transparent"
                  />
                  <button
                    type="button"
                    onClick={() => setShowNewPassword(!showNewPassword)}
                    className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-base-400 dark:text-base-500 hover:text-base-600 dark:hover:text-base-300"
                  >
                    {showNewPassword ? <RiEyeOffLine size={18} /> : <RiEyeLine size={18} />}
                  </button>
                </div>
                <p className="text-xs text-base-400 dark:text-base-500 mt-1">
                  {t('settings.password_min_chars')}
                </p>
              </div>

              {/* Confirm New Password */}
              <div>
                <label className="block text-xs font-medium text-base-500 dark:text-base-400 mb-1.5">
                  {t('settings.label_confirm_password')}
                </label>
                <div className="relative">
                  <input
                    type={showConfirmPassword ? 'text' : 'password'}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder={t('settings.placeholder_confirm_password')}
                    className="w-full px-3 py-2 pr-10 text-sm rounded-lg border border-base-200 dark:border-base-600 bg-white dark:bg-base-700 text-base-900 dark:text-white placeholder-base-400 dark:placeholder-base-500 focus:outline-none focus:ring-2 focus:ring-primary-500 dark:focus:ring-primary-500 focus:border-transparent"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-base-400 dark:text-base-500 hover:text-base-600 dark:hover:text-base-300"
                  >
                    {showConfirmPassword ? <RiEyeOffLine size={18} /> : <RiEyeLine size={18} />}
                  </button>
                </div>
                {confirmPassword && newPassword !== confirmPassword && (
                  <p className="text-xs text-red-500 dark:text-red-400 mt-1">
                    {t('settings.passwords_no_match')}
                  </p>
                )}
              </div>

              {/* Save Button */}
              <div className="flex justify-end pt-2">
                <Button
                  variant="soft-primary"
                  onClick={handleChangePassword}
                  disabled={isChangingPassword || !currentPassword.trim() || !newPassword.trim() || !confirmPassword.trim() || newPassword !== confirmPassword}
                >
                  {isChangingPassword ? t('settings.btn_changing_password') : t('settings.btn_change_password')}
                </Button>
              </div>
            </div>
          </Card>
        </>)}
      </div>
    </div>
  );
}
