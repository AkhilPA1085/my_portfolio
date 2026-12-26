import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { profile, projects } from "@/lib/portfolio";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ProjectVisual } from "@/components/ProjectVisual";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  return project ? { title: project.title, description: project.description, ...(profile.siteUrl ? { alternates: { canonical: `/work/${slug}` } } : {}) } : {};
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();
  return <div id="top">
    <a className="skip-link" href="#main">Skip to content</a>
    <div className="dark-section"><Header/></div>
    <main id="main"><div className="dark-section">
      <div className="case-hero shell">
        <Link className="case-back" href="/#work">← All projects</Link>
        <div className="case-hero-content"><div>
          <p className="eyebrow"><span></span>{project.type} · {project.organization}</p>
          <h1>{project.title}</h1><p>{project.description}</p>
          <ul className="tags dark-tags">{project.stack.map((tech) => <li key={tech}>{tech}</li>)}</ul>
          {project.repository && <a href={project.repository} className="button button-primary" target="_blank" rel="noreferrer">View GitHub repository →</a>}
        </div><ProjectVisual visual={project.visual}/></div>
      </div>
    </div>
    <section className="case-details light-section"><div className="shell case-detail-grid">
      <div className="case-aside"><p className="eyebrow"><span></span> Overview</p><h2>{project.result}</h2><p>{project.repository ? "Personal project" : "Professional project · Details limited to non-confidential information."}</p></div>
      <div className="case-copy">
        <h2>The context</h2><p>{project.context}</p>
        <h2>My approach</h2>
        {project.approach.map((item) => <article key={item.title}><h3>{item.title}</h3><p>{item.description}</p></article>)}
        <h2>Outcomes</h2><ul>{project.outcome.map((item) => <li key={item}>{item}</li>)}</ul>
        <Link href="/#work" className="inline-link">Explore more work →</Link>
      </div>
    </div></section>
    </main>
    <Footer/>
  </div>;
}
