'use client';

import { Card } from '@tremor/react';
import { RiLockLine } from '@remixicon/react';
import { useTranslation } from 'react-i18next';
import { LoginForm } from './LoginForm';

// Shown in place of a page that sets `requiresAuth` while nobody is signed in
export function SignInRequired() {
  const { t } = useTranslation();

  return (
    <div className="max-w-sm mx-auto mt-12">
      <Card className="dark:bg-base-800/60 dark:border-base-700 dark:ring-0">
        <div className="flex flex-col items-center text-center mb-6">
          <RiLockLine size={32} className="text-base-300 dark:text-base-600 mb-3" />
          <p className="text-sm font-medium text-base-700 dark:text-base-300">{t('login.required_title')}</p>
          <p className="text-xs text-base-500 dark:text-base-400 mt-1">{t('login.required_message')}</p>
        </div>
        <LoginForm compact />
      </Card>
    </div>
  );
}
