import Link from "next/link";
import { profile } from "@/lib/portfolio";

export function Footer() {
  return (
    <footer className="footer">
      <div className="shell footer-inner">
        <Link href="/" className="brand footer-brand"><span className="brand-mark">a<span>.</span></span><span>Akhil P A</span></Link>
        <p>Built with Next.js & TypeScript.</p>
        <a href="#top" className="back-top">Back to top ↑</a>
      </div>
    </footer>
  );
}

export function SocialLinks() {
  return <div className="social-links">
    <a href={profile.github} target="_blank" rel="noreferrer">GitHub <span aria-hidden="true">→</span></a>
    <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn <span aria-hidden="true">→</span></a>
    <Link href="/resume">Résumé <span aria-hidden="true">→</span></Link>
  </div>;
}
