// Professional facts shown on /about/ and in its structured data (ProfilePage + Person).
// This is the single source: update it when a job, location or plan changes,
// and both the visible facts list and the JSON-LD follow.
import { siteConfig } from "@/site.config";

const stack = [
  "Python",
  "TypeScript",
  "React",
  "FastAPI",
  "PostgreSQL",
  "OpenSearch",
];

export const professional = {
  role: "AI Product Engineer",
  focus: "Human-centered interaction systems",
  jobTitle: "AI Engineer",
  employer: "Simply.TV",
  previously:
    "Software engineering and business analysis at Complexio, Clear Skye and Western Digital",
  basedIn: "Copenhagen, Denmark",
  relocation: "San Francisco Bay Area, 2027",
  workAuthorization: "United States citizen",
  stack,
  // Only topics the site shows: the stack row, the About text and the projects.
  knowsAbout: [...stack, "AI agents", "Human-computer interaction"],
  aboutDescription:
    "Haley Parks is an AI product engineer building agent systems, retrieval infrastructure and human-centered software. Currently based in Copenhagen, with plans to relocate to the San Francisco Bay Area.",
};

export const facts: { label: string; value: string }[] = [
  { label: "Role", value: professional.role },
  { label: "Focus", value: professional.focus },
  {
    label: "Now",
    value: `${professional.jobTitle} at ${professional.employer}`,
  },
  { label: "Previously", value: professional.previously },
  { label: "Based in", value: professional.basedIn },
  { label: "Relocation", value: professional.relocation },
  { label: "Work authorization", value: professional.workAuthorization },
  { label: "Stack", value: professional.stack.join(", ") },
];

export const personId = `${siteConfig.siteUrl}/#person`;

export const profilePageJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  "@id": `${siteConfig.siteUrl}/about/#profilepage`,
  url: `${siteConfig.siteUrl}/about/`,
  name: `About — ${siteConfig.name}`,
  mainEntity: {
    "@type": "Person",
    "@id": personId,
    name: siteConfig.name,
    url: `${siteConfig.siteUrl}/`,
    image: `${siteConfig.siteUrl}/images/haley.jpg`,
    jobTitle: professional.jobTitle,
    worksFor: { "@type": "Organization", name: professional.employer },
    homeLocation: { "@type": "Place", name: professional.basedIn },
    knowsAbout: professional.knowsAbout,
    sameAs: [siteConfig.linkedinUrl, siteConfig.githubUrl],
  },
};
