import Link from "next/link";
import { useRouter } from "next/router";
import styles from "@/styles/nav.module.css";

export default function Navigation() {
  const router = useRouter();

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (router.pathname === href) e.preventDefault();
  };

  return (
    <header className={styles.header}>
      <Link href="/" className={styles.logo}>MyStore</Link>

      <nav className={styles.nav}>
        <Link href="/products" onClick={(e) => handleClick(e, "/products")}>Products</Link>
        <Link href="/cart" onClick={(e) => handleClick(e, "/cart")}>Cart</Link>
        <Link href="/about" onClick={(e) => handleClick(e, "/about")}>About</Link>
        <Link href="/contact" onClick={(e) => handleClick(e, "/contact")}>Contact</Link>
      </nav>
    </header>
  );
}
