import data from "@/data/portfolio.json";

export type Experience = {
  type: "full-time" | "internship";
  company: string;
  role: string;
  period: string;
  location: string;
  points: string[];
};

export type Project = {
  name: string;
  period: string;
  description: string;
  tech: string[];
};

export type Certification = {
  name: string;
  issuer: string;
  year: string;
};

export type Education = {
  school: string;
  degree: string;
  period: string;
  details: string;
};

export type TechGroup = {
  group: string;
  items: string[];
};

export type Portfolio = {
  siteUrl: string;
  name: string;
  role: string;
  location: string;
  photo: string;
  summary: string;
  /** Path (e.g. "/resume.pdf") or URL of the resume PDF. */
  resume: string;
  contact: {
    email: string;
    phone: string;
    github: string;
    linkedin: string;
  };
  experience: Experience[];
  projects: Project[];
  education: Education[];
  techStack: TechGroup[];
  certifications: Certification[];
  beyondWork: string;
};

/** All site content. Edit data/portfolio.json to change it. */
export const portfolio = data as Portfolio;
