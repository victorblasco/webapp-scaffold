'use client';

import { Card } from '@tremor/react';
import { RiDashboardLine } from '@remixicon/react';
import { useTranslation } from 'react-i18next';
import { useAuth } from 'contexts/AuthContext';

export function DashboardPage() {
  const { t } = useTranslation();
  const { user } = useAuth();

  return (
    <div>
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-xl lg:text-2xl font-semibold text-primary-600 dark:text-primary-400" style={{ fontFamily: 'Noto Sans' }}>
          {t('dashboard.title')}
        </h1>
        <p className="text-sm text-base-500 dark:text-base-400 mt-1">
          {user ? t('dashboard.subtitle', { name: user.name.trim().split(/\s+/)[0] }) : t('dashboard.subtitle_guest')}
        </p>
      </div>

      <Card className="dark:bg-base-800/60 dark:border-base-700 dark:ring-0">
        <div className="flex flex-col items-center justify-center text-center py-16">
          <RiDashboardLine size={40} className="text-base-300 dark:text-base-600 mb-3" />
          <p className="text-sm font-medium text-base-700 dark:text-base-300">{t('dashboard.empty_title')}</p>
          <p className="text-xs text-base-500 dark:text-base-400 mt-1">{t('dashboard.empty_message')}</p>
        </div>
      </Card>
    </div>
  );
}
