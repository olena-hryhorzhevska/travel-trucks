"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./Header.module.css";

export default function Header() {
  const pathname = usePathname();

  const isHome = pathname === "/";
  const isCatalog = pathname.startsWith("/catalog");

  return (
    <header
      className={`${styles.header} ${isHome ? styles.headerHome : styles.headerGray}`}
    >
      <div className="container">
        <div className={styles.headertwo}>
          <Link href="/" className={styles.logo}>
            <svg width="136" height="16">
              <use href="/icons/sprite.svg#logo" />
            </svg>
          </Link>
          <nav className={styles.nav}>
            <Link href="/" className={isHome ? styles.active : ""}>
              Home
            </Link>
            <Link href="/catalog" className={isCatalog ? styles.active : ""}>
              Catalog
            </Link>
          </nav>
          <div className={styles.actions}></div>
        </div>
      </div>
    </header>
  );
}
