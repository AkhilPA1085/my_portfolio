import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { PrintButton } from "@/components/PrintButton";
import { experience, profile, projects, skills } from "@/lib/portfolio";

export const metadata: Metadata = { title: "Résumé", description: "Akhil P A's professional experience, technical skills, and education.", ...(profile.siteUrl ? { alternates: { canonical: "/resume" } } : {}) };

export default function ResumePage() {
  return <div id="top" className="resume-page">
    <div className="dark-section no-print"><Header /></div>
    <main className="light-section resume-section">
      <div className="shell">
        <div className="resume-toolbar no-print"><Link className="inline-link" href="/">← Back to portfolio</Link><PrintButton/></div>
        <article className="resume-paper">
          <div className="resume-heading">
            <h1>{profile.name}</h1>
            <p>Software Engineer · React / Next.js / TypeScript</p>
            <div className="resume-contact"><span>{profile.location}</span><a href={`mailto:${profile.email}`}>{profile.email}</a><a href={profile.linkedin}>LinkedIn</a><a href={profile.github}>GitHub</a></div>
          </div>
          <h2>Professional Summary</h2><p>Frontend software engineer with {profile.experience} of experience in production payments and e-commerce web applications. {profile.summary} Experienced in feature delivery, code review, API collaboration and mentoring.</p>
          <h2>Technical Skills</h2>
          {skills.map((skill) => <p key={skill.title}><strong>{skill.title}:</strong> {skill.technologies.join(", ")}</p>)}
          <h2>Professional Experience</h2>
          {experience.map((job) => <section className="resume-job" key={job.company}><div><h3>{job.role} · {job.company}</h3><span>{job.duration}</span></div><ul>{job.highlights.map((item) => <li key={item}>{item}</li>)}</ul></section>)}
          <h2>Personal Project</h2><h3>{projects[1].title}</h3><p>{projects[1].description} {projects[1].outcome.join(" ")}</p><p><strong>Stack:</strong> {projects[1].stack.join(", ")}</p><a href={projects[1].repository}>github.com/AkhilPA1085/bulk-paylink-generator-backend</a>
          <h2>Education</h2><p><strong>B.Tech, Electronics & Communication Engineering</strong> (2021)<br/>Government Engineering College Wayanad</p>
        </article>
      </div>
    </main>
    <div className="no-print"><Footer/></div>
  </div>;
}
