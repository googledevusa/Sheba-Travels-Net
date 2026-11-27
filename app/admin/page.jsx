'use client';

import { useState, useEffect } from 'react';
import AdminPanel from '@/components/AdminPanel';
import { useLanguage } from '@/lib/LanguageContext';

const ADMIN_SESSION_KEY = 'sheba_travels_admin_auth_v1';
const ADMIN_PASSCODE = process.env.NEXT_PUBLIC_ADMIN_PASSCODE || 'sheba2026';

export default function AdminPage() {
  const { lang, setLang } = useLanguage();
  const [authorized, setAuthorized] = useState(false);
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [passcodeInput, setPasscodeInput] = useState('');
  const [authError, setAuthError] = useState('');

  useEffect(() => {
    try {
      const saved = window.sessionStorage.getItem(ADMIN_SESSION_KEY);
      if (saved === 'true') {
        setAuthorized(true);
      }
    } catch {
      // Ignore storage access errors
    } finally {
      setCheckingAuth(false);
    }
  }, []);

  const handleLogin = (e) => {
    e.preventDefault();
    if (passcodeInput.trim() === ADMIN_PASSCODE) {
      setAuthorized(true);
      setAuthError('');
      try {
        window.sessionStorage.setItem(ADMIN_SESSION_KEY, 'true');
      } catch {
        // Ignore storage errors
      }
    } else {
      setAuthError(
        lang === 'bn'
          ? 'ভুল পাসকোড! অনুগ্রহ করে সঠিক অ্যাডমিন পাসকোড দিন।'
          : 'Incorrect passcode. Please enter the valid admin passcode.'
      );
    }
  };

  const handleLogout = () => {
    setAuthorized(false);
    setPasscodeInput('');
    try {
      window.sessionStorage.removeItem(ADMIN_SESSION_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  if (checkingAuth) {
    return null;
  }

  return (
    <main className="admin-page-wrap">
      {/* Top Admin Header Bar */}
      <header className="admin-topbar-header">
        <div className="container admin-topbar-inner">
          <div className="admin-topbar-left">
            <a href="/" className="admin-back-link">
              {lang === 'bn' ? '← মূল ওয়েবসাইটে ফিরে যান' : '← Back to Website'}
            </a>
            <span className="admin-topbar-divider">|</span>
            <strong className="admin-topbar-title">
              {lang === 'bn'
                ? 'সেবা ট্রাভেলস অ্যাডমিন প্যানেল'
                : 'Sheba Travels Admin Panel'}
            </strong>
          </div>

          <div className="admin-topbar-actions">
            <button
              type="button"
              className="admin-lang-btn"
              onClick={() => setLang(lang === 'bn' ? 'en' : 'bn')}
            >
              {lang === 'bn' ? 'English' : 'বাংলা'}
            </button>

            {authorized && (
              <button
                type="button"
                className="admin-logout-btn"
                onClick={handleLogout}
              >
                {lang === 'bn' ? 'লগআউট' : 'Logout'}
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Passcode Gate or Full Admin Dashboard */}
      {!authorized ? (
        <section className="admin-login-section">
          <div className="admin-login-card">
            <span className="planner-pill">ADMIN ACCESS</span>
            <h2>{lang === 'bn' ? 'অ্যাডমিন লগইন' : 'Admin Sign In'}</h2>
            <p>
              {lang === 'bn'
                ? 'ওমরাহ প্যাকেজ, বিল্ডার ধাপ, হেডার এবং ফুটার পরিচালনা করতে অ্যাডমিন পাসকোড দিন।'
                : 'Enter your admin passcode to manage Umrah packages, builder steps, header, and footer.'}
            </p>

            <form onSubmit={handleLogin} className="admin-login-form">
              <label htmlFor="adminPasscode">
                {lang === 'bn' ? 'অ্যাডমিন পাসকোড' : 'Admin Passcode'}
              </label>
              <input
                id="adminPasscode"
                type="password"
                required
                value={passcodeInput}
                onChange={(e) => {
                  setPasscodeInput(e.target.value);
                  setAuthError('');
                }}
                placeholder={lang === 'bn' ? 'পাসকোড লিখুন...' : 'Enter passcode...'}
              />

              {authError && <div className="portal-error-box">{authError}</div>}

              <button type="submit" className="summary-finish-btn">
                {lang === 'bn' ? 'অ্যাডমিন প্যানেলে প্রবেশ করুন →' : 'Enter Admin Panel →'}
              </button>
            </form>
          </div>
        </section>
      ) : (
        <AdminPanel />
      )}
    </main>
  );
}