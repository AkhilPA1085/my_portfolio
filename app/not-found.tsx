import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export default function NotFound() {
  return <div id="top"><div className="dark-section"><Header/><main className="shell not-found"><p className="eyebrow"><span></span>404</p><h1>Page not found.</h1><p>Head back to the portfolio to explore my work.</p><Link className="button button-primary" href="/">Go to homepage →</Link></main></div><Footer/></div>;
}
