'use client';

import React from 'react';
import { Logo } from '../ui/Logo';
import { LoginForm } from 'components/auth/LoginForm';
import { useTranslation } from 'react-i18next';
import { APP_NAME } from 'constants/app';

// Full-screen sign in, shown in place of every page while LOGIN_REQUIRED
export function LoginPage() {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden">
      {/* Page background: light gray / deep navy, matching the app shell */}
      <div className="absolute inset-0 bg-gradient-to-b from-base-100 to-white dark:from-base-800/50 dark:via-base-900 dark:to-base-950 transition-colors" />

      {/* Subtle brand glow behind the card (primary/secondary, toned down) */}
      <div className="absolute inset-0 opacity-60 dark:opacity-50 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[42rem] h-[42rem] bg-secondary-400/15 dark:bg-secondary-500/10 rounded-full filter blur-3xl animate-blob" />
        <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-primary-400/10 dark:bg-primary-500/10 rounded-full filter blur-3xl animate-blob animation-delay-2000" />
      </div>

      {/* Login/Register card */}
      <div className="relative z-10 w-full max-w-md px-4">
        <div className="bg-white dark:bg-base-800/60 backdrop-blur-xl rounded-2xl shadow-2xl border border-base-200 dark:border-base-700 p-8 transition-colors">
          {/* Logo and header */}
          <div className="flex flex-col items-center mb-8">
            <div className="mb-4">
              <Logo size={90} />
            </div>
            <h1
              className="text-3xl font-bold text-base-900 dark:text-white tracking-tight transition-colors"
              style={{ fontFamily: 'Noto Sans, sans-serif' }}
            >
              {APP_NAME}
            </h1>
            <p className="text-base-500 dark:text-base-400 mt-2 text-sm transition-colors">
              {t('login.subtitle')}
            </p>
          </div>

          <LoginForm />
        </div>

        {/* Footer text */}
        <p className="text-center mt-6 text-base-500 dark:text-base-500 text-sm transition-colors">
          {t('login.footer', { year: new Date().getFullYear(), appName: APP_NAME })}
        </p>
      </div>

      {/* Add keyframes for blob animation via style tag */}
      <style jsx>{`
        @keyframes blob {
          0% {
            transform: translate(0px, 0px) scale(1);
          }
          33% {
            transform: translate(30px, -50px) scale(1.1);
          }
          66% {
            transform: translate(-20px, 20px) scale(0.9);
          }
          100% {
            transform: translate(0px, 0px) scale(1);
          }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>
    </div>
  );
}
