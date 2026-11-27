import data from "@/data/portfolio.json";

export type Experience = {
  company: string;
  role: string;
  period: string;
  location: string;
  points: string[];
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
  name: string;
  role: string;
  location: string;
  summary: string;
  contact: {
    email: string;
    phone: string;
    github: string;
    linkedin: string;
  };
  experience: Experience[];
  education: Education[];
  techStack: TechGroup[];
};

/** All site content. Edit data/portfolio.json to change it. */
export const portfolio: Portfolio = data;
