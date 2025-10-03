"use client";
import { usePathname, useRouter } from "next-intl/client";

export default function LanguageSwitcher() {
  const router = useRouter();
  const pathname = usePathname();

  function switchTo(locale: string) {
    router.replace(pathname, { locale });
  }

  return (
    <details className="lang-menu">
      <summary className="site-link" role="button" aria-haspopup="menu">
        <span>Language</span>
        <i
          className="fa-solid fa-chevron-down lang-caret"
          aria-hidden="true"
        ></i>
      </summary>
      <div className="lang-options" role="menu">
        <button
          className="lang-option"
          role="menuitem"
          type="button"
          onClick={() => switchTo("ka")}
        >
          Georgian
        </button>
        <button
          className="lang-option"
          role="menuitem"
          type="button"
          onClick={() => switchTo("en")}
        >
          English
        </button>
      </div>
    </details>
  );
}
