'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import './Navbar.css';

const Navbar = () => {
  const pathname = usePathname();

  return (
    <header className="navbar glass-panel">
      <div className="container-custom nav-container">
        <Link href="/" className="nav-logo">
          <span className="logo-text">HM<span className="text-gradient">.dev</span></span>
        </Link>
        
        <nav className="nav-links">
          <Link href="/" className={pathname === '/' ? "nav-link active" : "nav-link"}>Home</Link>
          <Link href="/about" className={pathname === '/about' ? "nav-link active" : "nav-link"}>About</Link>
          <Link href="/work" className={pathname === '/work' ? "nav-link active" : "nav-link"}>Work</Link>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
