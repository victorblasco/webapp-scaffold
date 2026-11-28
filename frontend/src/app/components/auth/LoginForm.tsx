'use client';

import React, { useState, FormEvent } from 'react';
import { useAuth } from 'contexts/AuthContext';
import Loading from 'components/ui/Loading';
import { RiMailLine, RiLockPasswordLine, RiUserLine, RiCheckLine, RiTimeLine, RiEyeLine, RiEyeOffLine } from '@remixicon/react';
import { useTranslation } from 'react-i18next';

type Mode = 'login' | 'register';

/**
 * Sign in / create account. The full-screen LoginPage uses it as is; `compact`
 * is the smaller version for the sidebar dropdown and SignInRequired.
 */
export function LoginForm({ compact = false }: { compact?: boolean }) {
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
        // Signed in straight away when the account needs no verification
        const signedIn = await register(name, email, password);
        if (!signedIn) {
          setRegistrationSuccess(true);
          setName('');
          setEmail('');
          setPassword('');
        }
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

  const inputPadding = compact ? 'py-2 text-sm' : 'py-3';
  const labelClass = `block ${compact ? 'text-xs' : 'text-sm'} font-medium text-base-700 dark:text-base-300 transition-colors`;
  const inputClass = `block w-full pl-10 ${inputPadding} rounded-lg bg-base-50 dark:bg-base-900/60 border border-base-300 dark:border-base-700 text-base-900 dark:text-white placeholder-base-400 dark:placeholder-base-400 focus:outline-none focus:ring-2 focus:ring-primary-500/50 focus:border-primary-500/50 transition-all`;
  const iconClass = compact ? 'h-4 w-4 text-base-400' : 'h-5 w-5 text-base-400 dark:text-base-400';
  const tabClass = (active: boolean) =>
    `flex-1 ${compact ? 'py-1.5 px-2 text-xs' : 'py-2 px-4 text-sm'} rounded-md font-medium transition-all ${
      active
        ? 'bg-white dark:bg-base-700 text-base-900 dark:text-white shadow-sm'
        : 'text-base-500 dark:text-base-400 hover:text-base-700 dark:hover:text-base-300'
    }`;

  return (
    <div>
      {/* Mode toggle */}
      <div className={`flex ${compact ? 'mb-4' : 'mb-6'} p-1 bg-base-100 dark:bg-base-900/60 rounded-lg`}>
        <button type="button" onClick={() => switchMode('login')} className={tabClass(mode === 'login')}>
          {t('login.tab_signin')}
        </button>
        <button type="button" onClick={() => switchMode('register')} className={tabClass(mode === 'register')}>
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
      <form onSubmit={handleSubmit} className={compact ? 'space-y-3' : 'space-y-5'}>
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
          <div className={compact ? 'space-y-1' : 'space-y-2'}>
            <label className={labelClass}>{t('login.label_name')}</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <RiUserLine className={iconClass} />
              </div>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className={`${inputClass} pr-4`}
                placeholder={t('login.placeholder_name')}
                autoComplete="name"
              />
            </div>
          </div>
        )}

        {/* Email field */}
        <div className={compact ? 'space-y-1' : 'space-y-2'}>
          <label className={labelClass}>{t('login.label_email')}</label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <RiMailLine className={iconClass} />
            </div>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={`${inputClass} pr-4`}
              placeholder={t('login.placeholder_email')}
              autoComplete="email"
            />
          </div>
        </div>

        {/* Password field */}
        <div className={compact ? 'space-y-1' : 'space-y-2'}>
          <label className={labelClass}>{t('login.label_password')}</label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <RiLockPasswordLine className={iconClass} />
            </div>
            <input
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={`${inputClass} pr-10`}
              placeholder="••••••••"
              autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
            />
            <button
              type="button"
              onClick={() => setShowPassword((v) => !v)}
              className="absolute inset-y-0 right-0 pr-3 flex items-center text-base-400 dark:text-base-400 hover:text-base-600 dark:hover:text-base-200 transition-colors"
              tabIndex={-1}
            >
              {showPassword ? <RiEyeOffLine className={iconClass} /> : <RiEyeLine className={iconClass} />}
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
          className={`w-full ${compact ? 'py-2 text-sm' : 'py-3'} px-4 rounded-lg font-semibold text-white bg-gradient-to-r from-primary-500 to-secondary-500 hover:from-primary-600 hover:to-secondary-600 focus:outline-none focus:ring-2 focus:ring-primary-500/50 focus:ring-offset-2 focus:ring-offset-white dark:focus:ring-offset-base-900 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2`}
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
  );
}
