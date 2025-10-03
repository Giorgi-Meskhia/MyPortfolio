import Link from "next-intl/link";
import LanguageSwitcher from "@/components/ui/LanguageSwitcher";

export default function Header() {
  return (
    <header className="site-header">
      <div className="myname">
        <p className="site-brand">Giorgi Meskhia</p>
      </div>
      <nav className="site-nav">
        <Link className="site-link" href="/">
          <i className="fa-solid fa-house" aria-hidden="true"></i>
          <span>Home</span>
        </Link>
        <Link className="site-link" href="/projects">
          <i className="fa-solid fa-folder-open" aria-hidden="true"></i>
          <span>Projects</span>
        </Link>
        <Link className="site-link" href="/blogs">
          <i className="fa-solid fa-newspaper" aria-hidden="true"></i>
          <span>Blogs</span>
        </Link>

        <LanguageSwitcher />

        <button
          type="button"
          aria-label="Toggle color mode"
          className="site-link theme-toggle"
        >
          <i className="fa-solid fa-moon" aria-hidden="true"></i>
        </button>
      </nav>
      <button
        className="burger-button"
        type="button"
        aria-label="Open menu"
        aria-expanded="false"
        aria-controls="mobile-menu"
      >
        <i className="fa-solid fa-bars" aria-hidden="true"></i>
      </button>
    </header>
  );
}
