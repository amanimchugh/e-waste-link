/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useRef } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { auth, checkIsAdmin } from './firebase';
import { createEwlBackend, type AuthSnapshot } from './services/ewlBackend';
import { mountEwasteLink } from './ewl/engine.js';
import { ErrorBoundary } from './components/ErrorBoundary';

function EwasteLinkShell() {
  const controllerRef = useRef<{
    setAuth: (snap: AuthSnapshot) => Promise<void>;
    unmount: () => void;
  } | null>(null);

  useEffect(() => {
    const backend = createEwlBackend();
    const ctrl = mountEwasteLink(backend);
    controllerRef.current = ctrl;

    let cancelled = false;
    const unsubAuth = onAuthStateChanged(auth, async (user) => {
      if (cancelled) return;
      const isAdmin = user ? await checkIsAdmin(user) : false;
      if (cancelled) return;

      await ctrl.setAuth({
        ready: true,
        user,
        uid: user?.uid ?? null,
        email: user?.email ?? '',
        displayName: user?.displayName ?? '',
        photoURL: user?.photoURL ?? '',
        emailVerified: user?.emailVerified ?? false,
        isAdmin,
      });
    });

    return () => {
      cancelled = true;
      unsubAuth();
      ctrl.unmount();
      controllerRef.current = null;
    };
  }, []);

  return (
    <>
      <a className="skip" href="#app">
        Skip to content
      </a>
      <header className="bar">
        <div className="bar-in">
          <a className="brand" href="#market" data-go="market" aria-label="E-Waste Link">
            <svg width="30" height="30" viewBox="0 0 30 30" aria-hidden="true">
              <rect x="2" y="2" width="26" height="26" rx="7" fill="var(--pcb)" />
              <path
                d="M8 20h5l3-10h6"
                stroke="var(--on-pcb)"
                strokeWidth="2.4"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="8" cy="20" r="2.4" fill="var(--solar)" />
              <circle cx="22" cy="10" r="2.4" fill="var(--solar)" />
            </svg>
            <span className="wm">E-Waste Link</span>
          </a>
          <nav className="tabs" id="tabs" aria-label="Main"></nav>
          <div className="bar-actions">
            <button className="btn solar sm bar-post" type="button" data-go="post" id="barPost"></button>
            <div id="authSlot"></div>
            <label className="sr" htmlFor="langSel" id="langLbl">
              Language
            </label>
            <select className="lang" id="langSel" aria-labelledby="langLbl" defaultValue="en">
              <option value="en">EN</option>
              <option value="fr">FR</option>
              <option value="pt">PT</option>
            </select>
          </div>
        </div>
      </header>
      <div id="net" className="net" role="status" hidden></div>
      <main id="app" tabIndex={-1}></main>
      <nav className="bottomnav" id="bottomnav" aria-label="Main"></nav>
      <footer id="foot"></footer>
      <dialog id="dlg" aria-labelledby="dlgTitle">
        <div className="dlg" id="dlgBody"></div>
      </dialog>
      <div id="printDoc" className="hb" aria-hidden="true"></div>
      <div className="toast-host" id="toastHost" role="status" aria-live="polite"></div>
    </>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <EwasteLinkShell />
    </ErrorBoundary>
  );
}
