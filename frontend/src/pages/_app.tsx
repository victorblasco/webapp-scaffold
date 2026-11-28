import Layout from 'components/layout'
import type { AppProps } from 'next/app'
import Head from 'next/head'
import React from 'react';
import { AuthProvider, useAuth } from '../app/contexts/AuthContext';
import { SidebarProvider } from '../app/contexts/SidebarContext';
import { ThemeProvider } from '../app/contexts/ThemeContext';
import { LanguageProvider } from '../app/contexts/LanguageContext';
import { LoginPage } from '../app/components/LoginPage';
import { SignInRequired } from '../app/components/auth/SignInRequired';
import Loading from '../app/components/ui/Loading';
import { APP_NAME, LOGIN_REQUIRED } from '../app/constants/app';
import '../app/globals.css';
import '../app/i18n';

// A page opts into needing a session with `MyPage.requiresAuth = true`. It only
// matters when login is optional: with LOGIN_REQUIRED every page needs one.
type Page = AppProps['Component'] & { requiresAuth?: boolean };

function AuthenticatedApp({ Component, pageProps }: { Component: Page, pageProps: AppProps['pageProps'] }) {
  const { isAuthenticated, isLoading } = useAuth();

  // Show loading state while checking auth
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-base-900">
        <Loading />
      </div>
    );
  }

  // LOGIN_REQUIRED: every route shows the login page in place until the user signs in
  if (!isAuthenticated && LOGIN_REQUIRED) {
    return <LoginPage />;
  }

  return (
    <SidebarProvider>
      <Layout>
        {!isAuthenticated && Component.requiresAuth ? <SignInRequired /> : <Component {...pageProps} />}
      </Layout>
    </SidebarProvider>
  );
}

export default function MyApp({ Component, pageProps }: AppProps) {
  return (
    // AuthProvider must wrap LanguageProvider: LanguageContext consumes useAuth
    // to read the user's stored locale. Keeping it outermost also fixes the
    // static-export prerender (useAuth must be used within an AuthProvider).
    <AuthProvider>
      <LanguageProvider>
        <ThemeProvider>
          <Head>
            <title>{APP_NAME}</title>
          </Head>
          <AuthenticatedApp Component={Component} pageProps={pageProps} />
        </ThemeProvider>
      </LanguageProvider>
    </AuthProvider>
  )
}
