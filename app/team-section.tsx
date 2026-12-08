"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type MouseEvent } from "react";

type TeamProfile = {
  label: string;
  name: string;
  fullName: string;
  role: string;
  cardImage: string;
  featuredPortrait: string;
  bio: string;
  responsibilities: string[];
  skills: string[];
  tools: string[];
  contributions: string[];
  links: {
    github: string;
    linkedIn: string;
    portfolio: string;
  };
};

const teamProfiles: TeamProfile[] = [
  {
    label: "Member 01",
    name: "Revence",
    fullName: "Revence Gudmalin",
    role: "UI/UX Designer",
    cardImage: "/portfolio/team-profile-member-01.png",
    featuredPortrait: "/portfolio/team-profile-member-01.png",
    bio: "Designs user-centered interfaces that make digital experiences clear, accessible, and easy to use.",
    responsibilities: [
      "Turn user needs into clear journeys, wireframes, and page structures.",
      "Create responsive interface concepts and interactive prototypes.",
      "Refine designs for usability and accessibility, then prepare clear developer handoffs.",
    ],
    skills: [
      "User journey mapping",
      "Wireframing",
      "Visual and interaction design",
      "Responsive UI design",
      "Prototyping",
      "Accessibility fundamentals",
    ],
    tools: ["Figma", "FigJam"],
    contributions: [
      "Team portfolio — shaped the visitor flow across team profiles, project showcases, and contact.",
      "Created mobile-first interface concepts and wireframes to guide portfolio implementation.",
    ],
    links: {
      github: "",
      linkedIn: "",
      portfolio: "",
    },
  },
  {
    label: "Member 02",
    name: "Nathaniel",
    fullName: "Nathaniel Datas",
    role: "Lead Developer",
    cardImage: "/portfolio/team-profile-nathaniel.png",
    featuredPortrait: "/portfolio/team-profile-nathaniel.png",
    bio: "Full-stack development — connecting thoughtful experiences with reliable tools, APIs and databases.",
    responsibilities: [
      "Lead the technical direction and development of end-to-end web experiences.",
      "Build responsive interfaces and connect them to reliable APIs and data.",
      "Review implementation quality and coordinate testing, fixes, and releases.",
    ],
    skills: [
      "Full-stack web development",
      "React and Next.js",
      "TypeScript",
      "Responsive UI development",
      "REST API integration",
      "SQL and data modeling",
    ],
    tools: ["Node.js", "Git & GitHub", "VS Code", "Vercel"],
    contributions: [
      "Portfolio website — built the responsive Next.js experience, reusable sections, and interactive team and contact features.",
      "Project showcases — implemented the Commerce Studio and Focus Workspace preview interfaces.",
    ],
    links: {
      github: "",
      linkedIn: "",
      portfolio: "",
    },
  },
  {
    label: "Member 03",
    name: "Ace",
    fullName: "Ace Polancos Crujedo",
    role: "Backend Developer",
    cardImage: "/portfolio/team-profile-member-03.png",
    featuredPortrait: "/portfolio/team-profile-member-03.png",
    bio: "Builds dependable server-side features and data workflows that power useful, connected applications.",
    responsibilities: [
      "Design and implement REST API endpoints and server-side features.",
      "Structure relational data and keep database operations dependable.",
      "Test APIs and troubleshoot integrations between interfaces, services, and data.",
    ],
    skills: [
      "Backend web development",
      "Node.js",
      "REST API design",
      "SQL and database modeling",
      "Data validation",
      "API testing",
    ],
    tools: ["PostgreSQL", "Postman", "Git & GitHub", "VS Code"],
    contributions: [
      "Focus Workspace — mapped API endpoints and data workflows for task and project features.",
      "Commerce Studio — outlined product and cart data flows for the storefront experience.",
    ],
    links: {
      github: "",
      linkedIn: "",
      portfolio: "",
    },
  },
  {
    label: "Member 04",
    name: "Vincent",
    fullName: "Vincent Jay Panes",
    role: "Frontend Developer",
    cardImage: "/portfolio/team-profile-member-04.png",
    featuredPortrait: "/portfolio/team-profile-member-04.png",
    bio: "Builds polished, responsive interfaces with accessible components and thoughtful interactions.",
    responsibilities: [
      "Build reusable frontend components and translate designs into working interfaces.",
      "Refine layouts for responsive behavior, accessibility, and performance.",
      "Connect interface components to backend APIs and collaborate on integration testing.",
    ],
    skills: [
      "Frontend development",
      "React and Next.js",
      "TypeScript",
      "HTML and CSS",
      "Responsive UI implementation",
      "Accessibility fundamentals",
    ],
    tools: ["Git & GitHub", "VS Code", "Figma", "Vercel"],
    contributions: [
      "Team portfolio — implemented reusable UI components and responsive page sections.",
      "Commerce Studio and Focus Workspace — built the storefront and dashboard preview interfaces.",
    ],
    links: {
      github: "",
      linkedIn: "",
      portfolio: "",
    },
  },
];

const linkLabels: Record<keyof TeamProfile["links"], string> = {
  github: "GitHub",
  linkedIn: "LinkedIn",
  portfolio: "Portfolio",
};
const profileLinkKeys: (keyof TeamProfile["links"])[] = ["github", "linkedIn", "portfolio"];

type ProfileListProps = {
  title: string;
  items: string[];
  emptyMessage: string;
};

function ProfileList({ title, items, emptyMessage }: ProfileListProps) {
  return (
    <section className="team-profile-section">
      <h3>{title}</h3>
      {items.length > 0 ? (
        <ul>
          {items.map((item, index) => <li key={`${index}-${item}`}>{item}</li>)}
        </ul>
      ) : (
        <p className="team-profile-empty">{emptyMessage}</p>
      )}
    </section>
  );
}

export default function TeamSection() {
  const [selectedProfile, setSelectedProfile] = useState<TeamProfile | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const returnFocusRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (selectedProfile && dialog && !dialog.open) dialog.showModal();
  }, [selectedProfile]);

  function closeProfile() {
    if (dialogRef.current?.open) dialogRef.current.close();
  }

  function handleDialogClose() {
    setSelectedProfile(null);
    const trigger = returnFocusRef.current;
    returnFocusRef.current = null;
    if (trigger?.isConnected) trigger.focus();
  }

  function handleDialogClick(event: MouseEvent<HTMLDialogElement>) {
    if (event.target === event.currentTarget) closeProfile();
  }

  function openProfile(profile: TeamProfile, trigger: HTMLButtonElement) {
    returnFocusRef.current = trigger;
    setSelectedProfile(profile);
  }

  const displayName = selectedProfile?.fullName || selectedProfile?.name || "Name to be added";
  const profileLinks = selectedProfile
    ? profileLinkKeys
        .map((key) => ({ key, url: selectedProfile.links[key] }))
        .filter(({ url }) => url.trim().length > 0)
    : [];

  return (
    <>
      <div className="team-grid" role="group" aria-label="Team member profiles">
        {teamProfiles.map((profile) => {
          const memberName = profile.fullName || profile.name || profile.label;
          return (
            <button
              className="team-card team-profile-card"
              key={profile.label}
              type="button"
              aria-label={`Open profile for ${memberName}`}
              aria-haspopup="dialog"
              onClick={(event) => openProfile(profile, event.currentTarget)}
            >
              <Image
                className="team-profile-card-image"
                src={profile.cardImage}
                alt=""
                fill
                sizes="(max-width: 620px) 46vw, (max-width: 1100px) 44vw, 23vw"
              />
              <span className="team-profile-name" aria-hidden="true">
                {profile.fullName || profile.name || "Name to be added"}
              </span>
            </button>
          );
        })}
      </div>

      <dialog
        className="team-profile-dialog"
        ref={dialogRef}
        aria-labelledby={selectedProfile ? "team-profile-title" : undefined}
        aria-describedby={selectedProfile ? "team-profile-bio" : undefined}
        onClick={handleDialogClick}
        onClose={handleDialogClose}
        onCancel={(event) => {
          event.preventDefault();
          closeProfile();
        }}
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            event.preventDefault();
            closeProfile();
          }
        }}
      >
        {selectedProfile && (
          <div className="team-profile-layout">
            <div className="team-profile-feature">
              <Image
                className="team-profile-portrait"
                src={selectedProfile.featuredPortrait || selectedProfile.cardImage}
                alt={displayName}
                fill
                sizes="(max-width: 760px) 100vw, 42vw"
              />
            </div>
            <div className="team-profile-details">
              <button className="team-profile-close" type="button" onClick={closeProfile}>
                Close
              </button>
              <p className="eyebrow">Team profile</p>
              <h2 id="team-profile-title">{displayName}</h2>
              <p className="team-profile-role">{selectedProfile.role || "Role to be added"}</p>
              <p className="team-profile-bio" id="team-profile-bio">
                {selectedProfile.bio || "A short biography can be added here."}
              </p>

              <ProfileList
                title="Responsibilities"
                items={selectedProfile.responsibilities}
                emptyMessage="Add this member's responsibilities to the profile data."
              />

              <section className="team-profile-section">
                <h3>Technical skills &amp; tools</h3>
                {selectedProfile.skills.length + selectedProfile.tools.length > 0 ? (
                  <div className="team-profile-tags">
                    {[...selectedProfile.skills, ...selectedProfile.tools].map((item) => (
                      <span key={item}>{item}</span>
                    ))}
                  </div>
                ) : (
                  <p className="team-profile-empty">Add skills and tools to the profile data.</p>
                )}
              </section>

              <ProfileList
                title="Project contributions"
                items={selectedProfile.contributions}
                emptyMessage="Add this member's project contributions to the profile data."
              />

              {profileLinks.length > 0 && (
                <nav className="team-profile-links" aria-label={`${displayName} links`}>
                  {profileLinks.map(({ key, url }) => (
                    <a
                      href={url}
                      key={key}
                      target="_blank"
                      rel="noreferrer noopener"
                    >
                      {linkLabels[key]}
                    </a>
                  ))}
                </nav>
              )}
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
