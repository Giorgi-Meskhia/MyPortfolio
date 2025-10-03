import type { ReactNode } from "react";
import Script from "next/script";
import { getMessages } from "next-intl/server";
import { NextIntlClientProvider } from "next-intl";
import Header from "@/components/layouts/Header";
import Footer from "@/components/layouts/Footer";

export default async function LocaleLayout({
  children,
}: {
  children: ReactNode;
}) {
  const messages = await getMessages();
  return (
    <NextIntlClientProvider messages={messages}>
      <Header />
      <div id="drawer-overlay" className="drawer-overlay" hidden></div>
      <aside id="mobile-drawer" className="mobile-drawer" aria-hidden="true">
        <div className="mobile-drawer-header">
          <p className="site-brand">Menu</p>
          <button
            className="drawer-close"
            type="button"
            aria-label="Close menu"
          >
            <i className="fa-solid fa-xmark" aria-hidden="true"></i>
          </button>
        </div>
        <nav className="mobile-drawer-nav"></nav>
        <div className="mobile-drawer-actions">
          {/* language switcher in header */}
          <button
            type="button"
            aria-label="Toggle color mode"
            className="site-link theme-toggle"
          >
            <i className="fa-solid fa-moon" aria-hidden="true"></i>
          </button>
        </div>
      </aside>
      <main className="site-main">{children}</main>
      <Footer />
      <Script src="/js/theme-toggle.js" strategy="afterInteractive" />
      <Script src="/js/mobile-menu.js" strategy="afterInteractive" />
    </NextIntlClientProvider>
  );
}
