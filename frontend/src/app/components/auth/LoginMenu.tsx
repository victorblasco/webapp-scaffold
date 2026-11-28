'use client';

import { useState } from 'react';
import { RiArrowDownSLine, RiLoginBoxLine } from '@remixicon/react';
import { useTranslation } from 'react-i18next';
import { LoginForm } from './LoginForm';

// The sidebar's "Sign in" when login is optional: opens the form in place, and
// goes away on its own once the user signs in (the sidebar shows them instead).
export function LoginMenu() {
  const { t } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div>
      {isOpen && (
        <div className="mb-3 p-3 rounded-lg bg-white dark:bg-base-900/60 border border-base-200 dark:border-base-700">
          <LoginForm compact />
        </div>
      )}
      <button
        onClick={() => setIsOpen((open) => !open)}
        aria-expanded={isOpen}
        className="w-full px-4 py-2.5 rounded-lg bg-transparent hover:bg-base-200 dark:hover:bg-base-700 text-base-600 dark:text-base-300 hover:text-primary-500 dark:hover:text-primary-400 flex items-center gap-3 transition-colors"
      >
        <RiLoginBoxLine size={18} />
        <p style={{ fontFamily: 'Noto Sans', fontWeight: 400 }} className="text-sm flex-1 text-left">{t('nav.login')}</p>
        <RiArrowDownSLine size={18} className={`transition-transform ${isOpen ? '' : 'rotate-180'}`} />
      </button>
    </div>
  );
}
