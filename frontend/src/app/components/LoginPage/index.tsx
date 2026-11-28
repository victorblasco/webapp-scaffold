'use client';

import React, { useState, FormEvent } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { Logo } from '../ui/Logo';
import Loading from '../ui/Loading';
import { RiMailLine, RiLockPasswordLine, RiUserLine, RiCheckLine, RiTimeLine, RiEyeLine, RiEyeOffLine } from '@remixicon/react';
import { useTranslation } from 'react-i18next';
import { APP_NAME } from 'constants/app';

type Mode = 'login' | 'register';

export function LoginPage() {
  const { login, register, error, clearError } = useAuth();
  const { t } = useTranslation();
  const [mode, setMode] = useState<Mode>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [localError, setLocalError] = useState<string | null>(null);
  const [registrationSuccess, setRegistrationSuccess] = useState(false);
  const [pendingVerification, setPendingVerification] = useState(false);
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [isRegistering, setIsRegistering] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLocalError(null);
    setPendingVerification(false);
    setRegistrationSuccess(false);
    clearError();

    if (mode === 'login') {
      if (!email.trim() || !password.trim()) {
        setLocalError(t('login.error_fill_credentials'));
        return;
      }

      setIsLoggingIn(true);
      try {
        await login(email, password);
      } catch (err) {
        // Check if error is about pending verification
        const errorMessage = err instanceof Error ? err.message : '';
        if (errorMessage.toLowerCase().includes('pending verification') || errorMessage.toLowerCase().includes('verified')) {
          setPendingVerification(true);
        }
      } finally {
        setIsLoggingIn(false);
      }
    } else {
      if (!name.trim() || !email.trim() || !password.trim()) {
        setLocalError(t('login.error_fill_all'));
        return;
      }

      if (password.length < 6) {
        setLocalError(t('login.error_password_length'));
        return;
      }

      setIsRegistering(true);
      try {
        await register(name, email, password);
        setRegistrationSuccess(true);
        setName('');
        setEmail('');
        setPassword('');
      } catch {
        // Error is handled in the auth context
      } finally {
        setIsRegistering(false);
      }
    }
  };

  const switchMode = (newMode: Mode) => {
    setMode(newMode);
    setLocalError(null);
    setRegistrationSuccess(false);
    setPendingVerification(false);
    clearError();
  };

  // Don't show verification errors as regular errors
  const isVerificationError = error?.toLowerCase().includes('pending verification') || error?.toLowerCase().includes('verified');
  const displayError = localError || (isVerificationError ? null : error);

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

          {/* Mode toggle */}
          <div className="flex mb-6 p-1 bg-base-100 dark:bg-base-900/60 rounded-lg">
            <button
              type="button"
              onClick={() => switchMode('login')}
              className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-all ${
                mode === 'login'
                  ? 'bg-white dark:bg-base-700 text-base-900 dark:text-white shadow-sm'
                  : 'text-base-500 dark:text-base-400 hover:text-base-700 dark:hover:text-base-300'
              }`}
            >
              {t('login.tab_signin')}
            </button>
            <button
              type="button"
              onClick={() => switchMode('register')}
              className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-all ${
                mode === 'register'
                  ? 'bg-white dark:bg-base-700 text-base-900 dark:text-white shadow-sm'
                  : 'text-base-500 dark:text-base-400 hover:text-base-700 dark:hover:text-base-300'
              }`}
            >
              {t('login.tab_register')}
            </button>
          </div>

          {/* Registration success message */}
          {registrationSuccess && (
            <div className="mb-5 p-4 rounded-lg bg-emerald-100 dark:bg-emerald-500/20 border border-emerald-300 dark:border-emerald-500/30 text-emerald-700 dark:text-emerald-200 text-sm transition-colors">
              <div className="flex items-center gap-2 mb-2">
                <RiCheckLine className="w-5 h-5 flex-shrink-0" />
                <span className="font-semibold">{t('login.success_title')}</span>
              </div>
              <p>{t('login.success_message')}</p>
            </div>
          )}

          {/* Pending verification message */}
          {pendingVerification && !registrationSuccess && (
            <div className="mb-5 p-4 rounded-lg bg-amber-100 dark:bg-amber-500/20 border border-amber-300 dark:border-amber-500/30 text-amber-700 dark:text-amber-200 text-sm transition-colors">
              <div className="flex items-center gap-2 mb-2">
                <RiTimeLine className="w-5 h-5 flex-shrink-0" />
                <span className="font-semibold">{t('login.pending_title')}</span>
              </div>
              <p>{t('login.pending_message')}</p>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Error message */}
            {displayError && !registrationSuccess && !pendingVerification && (
              <div className="p-3 rounded-lg bg-red-100 dark:bg-red-500/20 border border-red-300 dark:border-red-500/30 text-red-700 dark:text-red-200 text-sm flex items-center gap-2 transition-colors">
                <svg className="w-4 h-4 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                </svg>
                {displayError}
              </div>
            )}

            {/* Name field (register only) */}
            {mode === 'register' && (
              <div className="space-y-2">
                <label className="block text-sm font-medium text-base-700 dark:text-base-300 transition-colors">
                  {t('login.label_name')}
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <RiUserLine className="h-5 w-5 text-base-400 dark:text-base-400" />
                  </div>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="block w-full pl-10 pr-4 py-3 rounded-lg bg-base-50 dark:bg-base-900/60 border border-base-300 dark:border-base-700 text-base-900 dark:text-white placeholder-base-400 dark:placeholder-base-400 focus:outline-none focus:ring-2 focus:ring-primary-500/50 focus:border-primary-500/50 transition-all"
                    placeholder={t('login.placeholder_name')}
                    autoComplete="name"
                  />
                </div>
              </div>
            )}

            {/* Email field */}
            <div className="space-y-2">
              <label className="block text-sm font-medium text-base-700 dark:text-base-300 transition-colors">
                {t('login.label_email')}
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <RiMailLine className="h-5 w-5 text-base-400 dark:text-base-400" />
                </div>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="block w-full pl-10 pr-4 py-3 rounded-lg bg-base-50 dark:bg-base-900/60 border border-base-300 dark:border-base-700 text-base-900 dark:text-white placeholder-base-400 dark:placeholder-base-400 focus:outline-none focus:ring-2 focus:ring-primary-500/50 focus:border-primary-500/50 transition-all"
                  placeholder={t('login.placeholder_email')}
                  autoComplete="email"
                />
              </div>
            </div>

            {/* Password field */}
            <div className="space-y-2">
              <label className="block text-sm font-medium text-base-700 dark:text-base-300 transition-colors">
                {t('login.label_password')}
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <RiLockPasswordLine className="h-5 w-5 text-base-400 dark:text-base-400" />
                </div>
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="block w-full pl-10 pr-10 py-3 rounded-lg bg-base-50 dark:bg-base-900/60 border border-base-300 dark:border-base-700 text-base-900 dark:text-white placeholder-base-400 dark:placeholder-base-400 focus:outline-none focus:ring-2 focus:ring-primary-500/50 focus:border-primary-500/50 transition-all"
                  placeholder="••••••••"
                  autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-base-400 dark:text-base-400 hover:text-base-600 dark:hover:text-base-200 transition-colors"
                  tabIndex={-1}
                >
                  {showPassword ? <RiEyeOffLine className="h-5 w-5" /> : <RiEyeLine className="h-5 w-5" />}
                </button>
              </div>
              {mode === 'register' && (
                <p className="text-xs text-base-500 dark:text-base-400">{t('login.password_hint')}</p>
              )}
            </div>

            {/* Submit button */}
            <button
              type="submit"
              disabled={isLoggingIn || isRegistering}
              className="w-full py-3 px-4 rounded-lg font-semibold text-white bg-gradient-to-r from-primary-500 to-secondary-500 hover:from-primary-600 hover:to-secondary-600 focus:outline-none focus:ring-2 focus:ring-primary-500/50 focus:ring-offset-2 focus:ring-offset-white dark:focus:ring-offset-base-900 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {(mode === 'login' && isLoggingIn) || (mode === 'register' && isRegistering) ? (
                <>
                  <Loading size="small" />
                  {mode === 'login' ? t('login.btn_signing_in') : t('login.btn_registering')}
                </>
              ) : (
                mode === 'login' ? t('login.btn_signin') : t('login.btn_register')
              )}
            </button>
          </form>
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
