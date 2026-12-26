import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer, SocialLinks } from "@/components/Footer";
import { ProjectVisual } from "@/components/ProjectVisual";
import { ProjectCard } from "@/components/ProjectCard";
import { experience, profile, projects, skills } from "@/lib/portfolio";

export const metadata: Metadata = profile.siteUrl ? { alternates: { canonical: "/" } } : {};

const stats = [
  { value: profile.experience, label: "Engineering experience" },
  { value: "500", label: "CSV records per upload" },
  { value: "90+", label: "UI components localized" },
  { value: "20+", label: "Modules using shared UI" },
];

export default function Home() {
  return (
    <div id="top">
      <a className="skip-link" href="#main">Skip to content</a>
      <div className="dark-section"><Header /></div>
      <main id="main">
      <div className="dark-section">
          <section className="hero shell" aria-labelledby="hero-heading">
            <div className="hero-content">
              <div className="hero-identity"><span className="status-dot"></span> Software Engineer at Pine Labs <span className="identity-divider">/</span> Pune, India</div>
              <p className="name-intro">Hi, I’m Akhil P A.</p>
              <h1 id="hero-heading">Thoughtful interfaces.<br/><span>Reliable systems.</span></h1>
              <p className="hero-description">I build production-grade web applications for payments and commerce — with deep frontend expertise and a growing focus on backend engineering.</p>
              <div className="hero-actions">
                <a className="button button-primary" href="#work">Explore my work <span aria-hidden="true">↓</span></a>
                <a className="button button-outline" href={`mailto:${profile.email}`}>Get in touch <span aria-hidden="true">→</span></a>
              </div>
              <SocialLinks />
            </div>
            <ProjectVisual visual="bulk" hero />
          </section>
          <div className="shell stats" aria-label="Career highlights">
            {stats.map((stat) => <div className="stat" key={stat.label}><strong>{stat.value}</strong><span>{stat.label}</span></div>)}
          </div>
      </div>

      <section className="work-section light-section" id="work" aria-labelledby="work-heading">
        <div className="shell">
          <div className="section-intro">
            <div><p className="eyebrow"><span></span> Selected work</p><h2 id="work-heading">Engineering in practice.</h2></div>
            <p>From multi-tenant payment platforms to asynchronous backend services, a selection of problems I’ve worked on.</p>
          </div>
          <div className="project-grid">
            {projects.map((project) => <ProjectCard key={project.slug} project={project} />)}
          </div>
          <p className="work-note">Project diagrams are conceptual illustrations, not proprietary product screenshots.</p>
        </div>
      </section>

      <section id="experience" className="experience-section light-section" aria-labelledby="experience-heading">
        <div className="shell experience-layout">
          <div className="experience-intro">
            <p className="eyebrow"><span></span> Experience</p>
            <h2 id="experience-heading">Built through real work.</h2>
            <p>My journey from web development to fintech software engineering and platform modernization.</p>
            <Link className="inline-link" href="/resume">View full résumé <span aria-hidden="true">→</span></Link>
          </div>
          <div className="timeline">
            {experience.map((job, i) => <article className="timeline-item" key={job.company}>
              <div className={`timeline-marker ${i === 0 ? "timeline-marker-current" : ""}`}></div>
              <div className="timeline-top"><p>{job.duration}</p>{i === 0 && <span className="current-job">Current</span>}</div>
              <h3>{job.company}</h3><p className="job-role">{job.role} <span>· {job.location}</span></p>
              <p className="job-description">{job.description}</p>
              <ul className="job-highlights">{job.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}</ul>
              <ul className="tags">{job.stack.map((tech) => <li key={tech}>{tech}</li>)}</ul>
            </article>)}
          </div>
        </div>
      </section>

      <section id="skills" className="skills-section dark-section" aria-labelledby="skills-heading">
        <div className="shell">
          <div className="section-intro dark-intro">
            <div><p className="eyebrow"><span></span> Technical toolkit</p><h2 id="skills-heading">Tools for the problem.</h2></div>
            <p>Frontend is my strongest area. I’m applying backend engineering and Java modernization skills through real projects.</p>
          </div>
          <div className="skills-grid">
            {skills.map((group) => <article className="skill-card" key={group.title}>
              <h3>{group.title}</h3><p>{group.description}</p>
              <ul className="skill-tags">{group.technologies.map((tech) => <li key={tech}>{tech}</li>)}</ul>
            </article>)}
          </div>
          <div className="education"><span>Education</span><div><strong>B.Tech · Electronics & Communication Engineering</strong><p>Government Engineering College Wayanad, 2021</p></div></div>
        </div>
      </section>

      <section id="contact" className="contact-section light-section" aria-labelledby="contact-heading">
        <div className="shell contact-layout">
          <div><p className="eyebrow"><span></span> Contact</p><h2 id="contact-heading">Let’s build something<br/>that matters.</h2><p>I’m interested in frontend and full-stack engineering opportunities, especially in fintech and high-ownership product teams.</p></div>
          <div className="contact-methods">
            <a className="button button-dark" href={`mailto:${profile.email}`}>Send me an email <span aria-hidden="true">→</span></a>
            <a className="email-address" href={`mailto:${profile.email}`}>{profile.email}</a>
            <SocialLinks/>
          </div>
        </div>
      </section>
      </main>
      <Footer />
    </div>
  );
}
