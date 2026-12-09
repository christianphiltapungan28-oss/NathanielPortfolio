import Image from "next/image";
import { io } from "next/cache";
import { Suspense } from "react";
import ContactForm from "./contact-form";
import HeroFlower from "./hero-flower";
import ScrollReveal from "./scroll-reveal";
import SiteHeader from "./site-header";
import TeamSection from "./team-section";
import ToolMarquee from "./tool-marquee";

const skillGroups = [
  {
    number: "01",
    title: "Frontend",
    intro: "Interfaces that feel as good as they look.",
    skills: [
      ["HTML & CSS", "Structured, responsive interfaces"],
      ["JavaScript", "Interactive experiences"],
      ["React", "Component-based UI"],
      ["Responsive design", "Every screen, considered"],
    ],
  },
  {
    number: "02",
    title: "Backend",
    intro: "The foundations behind every interaction.",
    skills: [
      ["Node.js", "Simple, dependable services"],
      ["REST APIs", "Connected applications"],
      ["SQL & databases", "Organized, accessible data"],
      ["Git & GitHub", "Version control and collaboration"],
    ],
  },
  {
    number: "03",
    title: "Design & process",
    intro: "A considered approach, from idea to launch.",
    skills: [
      ["Figma", "Designing with intention"],
      ["UI / UX design", "Clear, intuitive experiences"],
      ["Problem solving", "Practical, purposeful solutions"],
      ["Collaboration", "Better work, built together"],
    ],
  },
];

const socials = [
  { label: "Email", href: "#contact", icon: "mail" },
  { label: "Facebook", href: "https://www.facebook.com/share/1CatxrEUeU/?mibextid=wwXIfr", icon: "facebook" },
  { label: "GitHub", href: "https://github.com/nathanieldatas-afk", icon: "github" },
] as const;

function SocialIcon({ name }: { name: (typeof socials)[number]["icon"] }) {
  if (name === "mail") {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor">
        <path d="M3 5h2.6l6.4 5.2L18.4 5H21v14h-2.5V9.2L12 14.4 5.5 9.2V19H3V5z" />
      </svg>
    );
  }
  if (name === "facebook") {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor">
        <path d="M13.5 21v-8.2h2.8l.4-3.2h-3.2V7.5c0-.9.3-1.6 1.6-1.6h1.7V3.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.4H7.3v3.2h2.8V21h3.4z" />
      </svg>
    );
  }
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.600-4-1.600-.6-1.400-1.400-1.800-1.400-1.800-1-.7.1-.7.1-.7 1.200.1 1.800 1.200 1.800 1.200 1.100 1.800 2.800 1.300 3.500 1 .1-.8.4-1.300.8-1.600-2.700-.3-5.500-1.300-5.500-5.900 0-1.300.5-2.400 1.200-3.200-.1-.3-.5-1.500.1-3.200 0 0 1-.3 3.300 1.200a11.500 11.500 0 0 1 6 0c2.300-1.500 3.300-1.200 3.300-1.200.7 1.700.2 2.900.1 3.200.8.800 1.200 1.900 1.200 3.200 0 4.600-2.800 5.600-5.500 5.900.4.400.8 1.100.8 2.200v3.300c0 .3.2.7.8.6A12 12 0 0 0 12 .3z" />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" fill="none">
      <path d="M3.5 12.5 12 4m0 0H5m7 0v7" />
    </svg>
  );
}

function ChevronIcon() {
  return (
    <svg className="chevron" aria-hidden="true" viewBox="0 0 16 16" fill="none">
      <path d="m5.5 2.5 5.5 5.5-5.5 5.5" />
    </svg>
  );
}

async function CurrentYear() {
  await io();
  return new Date().getFullYear();
}

function ProjectPreview({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="project-preview">
      <Image
        className="project-preview-image"
        src={src}
        alt={alt}
        fill
        sizes="(max-width: 760px) 100vw, (max-width: 1100px) 50vw, 33vw"
      />
    </div>
  );
}

export default function Home() {
  return (
    <>
      <div className="ambient" aria-hidden="true">
        <span className="blob blob-a" />
        <span className="blob blob-b" />
        <span className="blob blob-c" />
        <span className="blob blob-d" />
      </div>
      <a className="skip-link" href="#home">Skip to content</a>
    <main>
      <SiteHeader />

      <section className="hero section-shell" id="home" aria-labelledby="hero-title">
        <HeroFlower side="left" />
        <HeroFlower side="right" />
        <div className="hero-inner">
          <h1 className="hero-title" id="hero-title">BEYOND THE CODE</h1>
          <div className="hero-left-copy">
            <p className="hero-tagline">Building ideas into<br />digital reality</p>
            <a className="button button-outline" href="#projects">
              View work <ChevronIcon />
            </a>
          </div>
          <div className="hero-portrait">
            <Image
              src="/portfolio/team-photo-formal.png"
              alt="The four team members in formal attire"
              fill
              loading="eager"
              sizes="(max-width: 700px) 72vw, 440px"
            />
          </div>
          <div className="hero-signature" aria-hidden="true">
            <span>the</span>
            developer&apos;s
          </div>
          <div className="hero-right-copy">
            <p>
              A team of passionate developers creating modern, innovative, and
              impactful digital experiences through technology and collaboration.
            </p>
          </div>
          <div className="hero-stats" aria-label="Experience and work">
            <div><strong>4+</strong><span>Years experience</span></div>
            <div><strong>2</strong><span>Companies</span></div>
            <div><strong>3+</strong><span>Projects</span></div>
          </div>
          <div className="hero-social">
            {socials.map((s) => (
              <a key={s.label} href={s.href} aria-label={s.label}>
                <SocialIcon name={s.icon} />
              </a>
            ))}
          </div>
        </div>
      </section>

      <ToolMarquee />

      <section className="about section-shell content-section" id="about">
        <div className="about-copy">
          <p className="eyebrow"><span>01</span> / About the team</p>
          <h2>Different talents.<br />Shared passion.<br />One team.</h2>
          <p className="section-description">
            We&apos;re a team of designers and developers bringing ideas to life.
            Explore our work, our skills and the people behind each project.
          </p>
          <a className="button button-outline" href="#team">Meet the team <ArrowIcon /></a>
          <p className="micro-note">Individual talent. Collective creativity.</p>
        </div>
        <div className="about-card">
          <p className="eyebrow">The people behind the work</p>
          <h3>Creating minds.<br />Connected by craft.</h3>
          <p>Different perspectives. Complementary skills. Together, we turn shared ideas into meaningful work.</p>
          <ol>
            <li><span>01</span><div><strong>Design</strong><small>From first concept to final detail.</small></div></li>
            <li><span>02</span><div><strong>Development</strong><small>Bringing thoughtful experiences to life.</small></div></li>
            <li><span>03</span><div><strong>Collaboration</strong><small>Better work, built together.</small></div></li>
          </ol>
        </div>
      </section>

      <section className="team section-shell content-section" id="team">
        <div className="section-heading">
          <div>
            <p className="eyebrow"><span>02</span> / The people behind the work</p>
            <h2>Meet our Team</h2>
            <p className="section-description">Four individuals. One shared ambition. We bring design and development together to build thoughtful digital experiences, from first idea to final launch.</p>
          </div>
          <div className="heading-note"><span>Built together.</span><small>04 Members / One team</small></div>
        </div>
        <TeamSection />
        <div className="section-footnote"><span>Different strengths. Shared standards.</span><span>The team / 04</span></div>
      </section>

      <section className="skills section-shell content-section" id="skills">
        <div className="section-heading skills-heading">
          <div>
            <p className="eyebrow"><span>03</span> / Expertise</p>
            <h2>Skills</h2>
            <p className="section-description">Turning ideas into thoughtful, reliable digital experiences.</p>
          </div>
          <div className="heading-note"><span>the toolkit</span><small>Design minded. Development driven.</small></div>
        </div>
        <div className="skill-grid">
          {skillGroups.map((group) => (
            <article className="skill-column" key={group.title}>
              <p className="eyebrow">{group.number}</p>
              <h3>{group.title}</h3>
              <p className="skill-intro">{group.intro}</p>
              <ul>
                {group.skills.map(([skill, detail]) => (
                  <li key={skill}><strong>{skill}</strong><span>{detail}</span></li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <div className="section-footnote"><span>Always learning. Always building.</span><span>Craft / curiosity / consistency</span></div>
      </section>

      <section className="projects section-shell content-section" id="projects">
        <div className="section-heading projects-heading">
          <div>
            <p className="eyebrow"><span>04</span> / Selected work</p>
            <h2>Projects</h2>
            <p className="section-description">A selection of web experiences, crafted from concept to completion.</p>
          </div>
          <div className="heading-note"><span>a few things I&apos;ve built</span><small>Ideas brought to life.</small></div>
        </div>
        <div className="project-grid">
          <article className="project-card">
            <ProjectPreview
              src="/portfolio/projects/zip-pro-ai-companion.png"
              alt="Z1P.Pro mobile AI companion app with a guided assistant and personal dashboard"
            />
            <p className="eyebrow">01 / AI life companion</p>
            <h3>Z1P.Pro</h3>
            <p>A mobile AI companion that helps people think through everyday questions and find a clear next step.</p>
            <div className="project-meta"><span>AI companion</span><span>Mobile UX</span><span>Guided reflection</span></div>
          </article>
          <article className="project-card">
            <ProjectPreview
              src="/portfolio/projects/flow-smart-life-clarity.png"
              alt="Flow Smart life clarity dashboard showing scores across personal priorities"
            />
            <p className="eyebrow">02 / Life clarity platform</p>
            <h3>Flow Smart</h3>
            <p>An AI-powered platform that helps people see priorities across purpose, finances, health, family, and personal growth.</p>
            <div className="project-meta"><span>AI platform</span><span>Life planning</span><span>Well-being</span></div>
          </article>
          <article className="project-card">
            <ProjectPreview
              src="/portfolio/projects/nathaniel-portfolio.png"
              alt="Nathaniel portfolio website showing its dark editorial hero and navigation"
            />
            <p className="eyebrow">03 / Developer portfolio</p>
            <h3>Nathaniel Portfolio</h3>
            <p>A responsive portfolio presenting the team, skills, selected projects, and ways to get in touch.</p>
            <div className="project-meta"><span>Next.js</span><span>React</span><span>Responsive design</span></div>
          </article>
        </div>
        <div className="section-footnote"><span>Thoughtful design. Purposeful development.</span><span>Making projects matter.</span></div>
      </section>

      <section className="contact section-shell content-section" id="contact">
        <div className="section-heading contact-heading">
          <div>
            <p className="eyebrow"><span>05</span> / Get in touch</p>
            <h2>Contact</h2>
          </div>
          <div className="heading-note"><span>let&apos;s create something</span><small>Good things start with a conversation.</small></div>
        </div>
        <div className="contact-grid">
          <div className="contact-copy">
            <h3>Have an idea?<br />Let&apos;s make it real.</h3>
            <p>A new project, a collaboration, or just a hello — I&apos;d love to hear what you have in mind.</p>
            <div className="contact-note">
              <span>From the first hello<br />to the final detail.</span>
              <small>Thoughtful design. Purposeful development.</small>
            </div>
            <div className="contact-social">
              <span>Find me on</span>
              <div>
                {socials.map((s) => (
                  <a key={s.label} href={s.href} aria-label={s.label}>
                    <SocialIcon name={s.icon} />
                  </a>
                ))}
              </div>
            </div>
          </div>
          <ContactForm />
        </div>
        <footer className="site-footer">
          <span>© <Suspense fallback={null}><CurrentYear /></Suspense> Nathaniel / Design &amp; development</span>
          <a href="#home">Back to top <ArrowIcon /></a>
        </footer>
      </section>
      <ScrollReveal />
    </main>
    </>
  );
}
