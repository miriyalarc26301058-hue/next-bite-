import Link from "next/link";

export default function NavBar() {
  return (
    <header className="site-header">
      <nav className="nav container" aria-label="Main navigation">
        <Link href="/" className="brand" aria-label="NextBites home">
          <span className="brand-mark">N</span>
          <span>Next<span className="brand-accent">Bites</span></span>
        </Link>
        <div className="nav-links">
          <Link href="/" className="active">Home</Link>
          <a href="#recipes">Recipes</a>
          <a href="#about">About</a>
        </div>
        <a className="nav-cta" href="#recipes">Explore recipes <span aria-hidden="true">→</span></a>
      </nav>
    </header>
  );
}
