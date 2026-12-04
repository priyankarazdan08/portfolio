import { site } from "@/content/site";
import Header from "@/components/Header";
import Typing from "@/components/Typing";
import Synapses from "@/components/Synapses";
import ProjectAccordion from "@/components/ProjectAccordion";
import Reveal from "@/components/Reveal";
import SectionDots from "@/components/SectionDots";

const sections = [
  { id: "home", label: "Intro" },
  { id: "work", label: "Selected work" },
  { id: "path", label: "Experience and contact" },
];

export default function Home() {
  return (
    <main className="snap-page">
      <SectionDots sections={sections} />

      {/* Screen 1: full-width intro over a moving synapse network */}
      <Reveal id="home" label="Intro" startVisible>
        <Header />
        <div className="hero">
          <div className="hero__intro card">
            <Synapses />
            <p className="pill">
              <span className="dot" aria-hidden="true" />
              {site.status}
            </p>
            <div>
              <h1 className="display">
                Hi, I&apos;m
                <br />
                {site.firstName}.
              </h1>
              <p className="hero__typed display">
                I&apos;m <Typing words={site.typing} />
              </p>
            </div>
            <div className="hero__bottom">
              <p>{site.intro}</p>
              <a className="btn btn-dark" href="#work">
                See my work ↓
              </a>
            </div>
          </div>
        </div>
      </Reveal>

      {/* Screen 2: projects */}
      <Reveal id="work" label="Selected work">
        <div className="work-head">
          <h2 className="display">Selected work</h2>
        </div>
        <ProjectAccordion projects={site.projects} />
      </Reveal>

      {/* Screen 3: timeline + water ribbon */}
      <Reveal id="path" label="Experience and contact">
        <div className="path card">
          <div className="section-head">
            <h2 className="display">The path so far</h2>
            <a href={site.links.resume || site.links.linkedin}>Full résumé →</a>
          </div>
          <ol className="path__list">
            {site.path.map((s) => (
              <li key={s.role}>
                <span className="node" aria-hidden="true" />
                <p className="when">{s.when}</p>
                <p className="role display">{s.role}</p>
                <p className="org">{s.org}</p>
              </li>
            ))}
          </ol>
        </div>
        <section id="contact" className="contact" aria-label="Contact">
          <div className="contact__main">
            <h2 className="display">
              Have a role, a project or a question? <span>Let&apos;s talk.</span>
            </h2>
            <nav className="contact__links" aria-label="Contact links">
              <a href={`mailto:${site.links.email}`}>Email ↗</a>
              <a href={site.links.linkedin}>LinkedIn ↗</a>
              <a href={site.links.github}>GitHub ↗</a>
              <a href={site.links.resume || site.links.linkedin}>Résumé ↗</a>
            </nav>
          </div>
          <footer className="contact__foot">
            <span>© {new Date().getFullYear()} {site.name}</span>
            <span>Champaign, IL</span>
          </footer>
        </section>
      </Reveal>
    </main>
  );
}
