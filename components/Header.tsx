import Link from "next/link";
import { site } from "@/content/site";

export default function Header({ home = true }: { home?: boolean }) {
  const base = home ? "" : "/";
  return (
    <header className="header">
      <Link href="/" className="header__name display">
        {site.name}
      </Link>
      <nav aria-label="Main">
        <a href={`${base}#work`}>Work</a>
        <a href={`${base}#projects`}>Projects</a>
        <a href={`${base}#contact`} className="is-accent">
          Contact
        </a>
      </nav>
    </header>
  );
}
