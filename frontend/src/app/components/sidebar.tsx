'use client';

import Link from 'next/link'
import { useRouter } from 'next/router';
import { ReactNode } from 'react';
import { RiDashboardLine, RiLoginBoxLine, RiLogoutBoxLine, RiUserLine, RiShieldUserLine, RiCloseLine, RiSunLine, RiMoonLine, RiSettings4Line } from '@remixicon/react';
import { useTheme } from '../contexts/ThemeContext';
import { useLanguage } from '../contexts/LanguageContext';
import { Logo } from 'components/ui/Logo';
import { useAuth } from '../contexts/AuthContext';
import { useSidebar } from '../contexts/SidebarContext';
import { useMobileHeaderSlot } from '../contexts/MobileHeaderContext';
import { useTranslation } from 'react-i18next';
import { LoginMenu } from './auth/LoginMenu';

function SidebarLink({ href, text, icon, isActive, badge, onClick }: { href: string, text: string, icon: ReactNode, isActive?: boolean, badge?: string, onClick?: () => void }) {
  const bgColor = isActive
    ? 'bg-white dark:bg-base-700'
    : 'bg-transparent hover:bg-base-100/50 dark:hover:bg-base-700/50';
  const textColor = isActive
    ? 'text-primary-600 dark:text-primary-400'
    : 'text-base-600 dark:text-base-300 hover:text-primary-500 dark:hover:text-primary-400';

  return (
    <Link href={href} onClick={onClick}>
      <div className={`px-4 py-3 rounded-lg transition-colors ${bgColor} ${textColor} flex items-center gap-3`}>
        {icon}
        <p style={{ fontFamily: 'Noto Sans', fontWeight: 400 }}>{text}</p>
        {badge && (
          <span className="ml-auto text-xs px-1.5 py-0.5 rounded bg-amber-100 text-amber-700 dark:bg-amber-900/50 dark:text-amber-300 font-medium">
            {badge}
          </span>
        )}
      </div>
    </Link>
  )
}

/**
 * The bar that stands in for the sidebar on a narrow screen.
 *
 * The logo is the menu: it was sitting there doing nothing while a hamburger
 * beside it did the work, and one of the two had to go. The right-hand side is
 * the page's — see MobileHeaderContext — and is empty on pages that don't ask
 * for it.
 */
export function MobileHeader() {
  const { toggle } = useSidebar();
  const action = useMobileHeaderSlot();
  const { user } = useAuth();
  const { t } = useTranslation();

  // Pure CSS for the responsive visibility: xl:hidden hides it on desktop.
  return (
    <div className="fixed top-0 left-0 right-0 h-14 bg-white dark:bg-base-800 border-b border-base-200 dark:border-base-700 flex items-center justify-between px-4 z-40 xl:hidden">
      <button
        onClick={toggle}
        aria-label="Toggle menu"
        className="-ml-1 rounded-lg p-1 transition-colors hover:bg-base-100 dark:hover:bg-base-700"
      >
        <Logo size={36} />
      </button>
      {/* Signed out (login optional): opens the sidebar, where the sign-in form is */}
      {action ?? (!user && (
        <button
          onClick={toggle}
          className="flex items-center gap-1.5 rounded-lg px-2 py-1 text-sm text-base-600 dark:text-base-300 hover:text-primary-500 dark:hover:text-primary-400 transition-colors"
        >
          <RiLoginBoxLine size={18} />
          {t('nav.login')}
        </button>
      ))}
    </div>
  );
}

export default function Sidebar() {
  const router = useRouter()
  const { user, isAdmin, logout } = useAuth();
  const { isOpen, isMobile, hasMounted, close } = useSidebar();
  const { toggleTheme, isDark } = useTheme();
  const { language, toggleLanguage } = useLanguage();
  const { t } = useTranslation();

  const isActive = (path: string) => {
    return router.pathname.startsWith(`/${path}`)
  }

  const handleLogout = () => {
    logout();
    close();
  };

  const handleLinkClick = () => {
    if (isMobile) {
      close();
    }
  };

  // Hide sidebar completely until mounted to prevent flash on mobile
  // Desktop: always visible, Mobile: controlled by isOpen
  const sidebarClasses = isMobile
    ? `fixed left-0 top-0 h-screen w-64 bg-base-100 dark:bg-base-800 shadow-lg border-r border-base-200 dark:border-base-700 flex flex-col z-50 transform transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : '-translate-x-full'}`
    : `fixed left-0 top-0 h-screen w-60 bg-base-100 dark:bg-base-800 shadow-lg border-r border-base-200 dark:border-base-700 flex-col ${hasMounted ? 'flex' : 'hidden xl:flex'}`;

  return (
    <>
      {/* Overlay for mobile */}
      {isMobile && isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 xl:hidden"
          onClick={close}
        />
      )}

      <aside className={sidebarClasses}>
        {/* Header/Logo Section */}
        <div className="relative py-6 border-b border-base-200 dark:border-base-700 flex items-center justify-center">
          <Logo size={48} />
          {isMobile && (
            <button
              onClick={close}
              className="absolute right-2 p-2 rounded-lg hover:bg-base-200 dark:hover:bg-base-700 transition-colors"
              aria-label="Close menu"
            >
              <RiCloseLine size={20} className="text-base-600 dark:text-base-300" />
            </button>
          )}
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 px-4 py-4 overflow-y-auto">
          <ul className="flex flex-col gap-1">
            <li>
              <SidebarLink
                href="/dashboard"
                text={t('nav.dashboard')}
                icon={<RiDashboardLine size={18} />}
                isActive={isActive('dashboard')}
                onClick={handleLinkClick}
              />
            </li>
            {user && (
              <li>
                <SidebarLink
                  href="/settings"
                  text={t('nav.settings')}
                  icon={<RiSettings4Line size={18} />}
                  isActive={isActive('settings')}
                  onClick={handleLinkClick}
                />
              </li>
            )}
          </ul>
        </nav>

        {/* User Section */}
        <div className="p-4 border-t border-base-200 dark:border-base-700">
          {/* Theme toggle */}
          <button
            onClick={toggleTheme}
            className="w-full mb-2 px-4 py-2.5 rounded-lg bg-transparent hover:bg-base-200 dark:hover:bg-base-700 text-base-600 dark:text-base-300 hover:text-primary-500 dark:hover:text-primary-400 flex items-center gap-3 transition-colors"
          >
            {isDark ? (
              <RiSunLine size={18} className="text-amber-500" />
            ) : (
              <RiMoonLine size={18} className="text-base-500" />
            )}
            <p style={{ fontFamily: 'Noto Sans', fontWeight: 400 }} className="text-sm">
              {isDark ? t('nav.light_mode') : t('nav.dark_mode')}
            </p>
          </button>

          {/* Language toggle */}
          <button
            onClick={toggleLanguage}
            className="w-full mb-3 px-4 py-2.5 rounded-lg bg-transparent hover:bg-base-200 dark:hover:bg-base-700 text-base-600 dark:text-base-300 hover:text-primary-500 dark:hover:text-primary-400 flex items-center gap-3 transition-colors"
          >
            <span className="text-xs font-bold w-[18px] text-center">{language === 'en' ? 'ES' : 'EN'}</span>
            <p style={{ fontFamily: 'Noto Sans', fontWeight: 400 }} className="text-sm">
              {language === 'en' ? t('nav.switch_to_spanish') : t('nav.switch_to_english')}
            </p>
          </button>

          {/* User info and logout; signed out (login optional), the sign-in dropdown */}
          {user ? (
            <>
              <div className="mb-3 px-2">
                <div className="flex items-center gap-2 text-base-600 dark:text-base-300">
                  {isAdmin ? (
                    <RiShieldUserLine size={16} className="text-primary-500 dark:text-primary-400 flex-shrink-0" />
                  ) : (
                    <RiUserLine size={16} className="text-primary-500 dark:text-primary-400 flex-shrink-0" />
                  )}
                  <div className="truncate flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-medium truncate">
                        {user.name.trim().split(/\s+/).slice(0, 2).join(' ')}
                      </p>
                      {isAdmin && (
                        <span className="text-[10px] px-1.5 py-0.5 rounded bg-amber-100 text-amber-700 dark:bg-amber-900/50 dark:text-amber-300 font-medium flex-shrink-0">
                          Admin
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-base-400 dark:text-base-500 truncate">{user.email}</p>
                  </div>
                </div>
              </div>

              <button
                onClick={handleLogout}
                className="w-full px-4 py-2.5 rounded-lg bg-transparent hover:bg-red-50 dark:hover:bg-red-900/30 text-base-600 dark:text-base-300 hover:text-red-600 dark:hover:text-red-400 flex items-center gap-3 transition-colors"
              >
                <RiLogoutBoxLine size={18} />
                <p style={{ fontFamily: 'Noto Sans', fontWeight: 400 }} className="text-sm">{t('nav.logout')}</p>
              </button>
            </>
          ) : (
            <LoginMenu />
          )}

        </div>
      </aside>
    </>
  )
}
