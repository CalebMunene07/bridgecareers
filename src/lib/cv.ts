// CV maker data model, shared by the builder (client) and the submit action (server).

export const cvTemplates = [
  { id: "europass", name: "Europass style" },
  { id: "modern", name: "Modern" },
  { id: "classic", name: "Classic" },
  { id: "minimal", name: "Minimal" },
] as const;

export type CvTemplate = (typeof cvTemplates)[number]["id"];

export const cvAccents = ["#0e4194", "#0b4f6c", "#1f2937", "#7c3aed", "#b91c1c", "#047857", "#c2410c"];

export type Experience = {
  id: string;
  role: string;
  company: string;
  location: string;
  start: string;
  end: string;
  current: boolean;
  description: string;
};

export type Education = {
  id: string;
  qualification: string;
  school: string;
  location: string;
  start: string;
  end: string;
  details: string;
};

export type Language = { id: string; name: string; level: string };
export type Certification = { id: string; name: string; issuer: string; year: string };

export type CvData = {
  template: CvTemplate;
  accent: string;
  personal: {
    name: string;
    title: string;
    email: string;
    phone: string;
    location: string;
    website: string;
    summary: string;
    /** Passport-size photo as a small JPEG data URL, or "". */
    photo: string;
    dateOfBirth: string;
    nationality: string;
  };
  experience: Experience[];
  education: Education[];
  skills: string[];
  languages: Language[];
  certifications: Certification[];
};

export const languageLevels = ["Native", "Fluent", "Advanced", "Intermediate", "Basic"];

export function newId() {
  return Math.random().toString(36).slice(2, 10);
}

export const emptyCv: CvData = {
  template: "europass",
  accent: cvAccents[0],
  personal: { name: "", title: "", email: "", phone: "", location: "", website: "", summary: "", photo: "", dateOfBirth: "", nationality: "" },
  experience: [],
  education: [],
  skills: [],
  languages: [],
  certifications: [],
};

export const exampleCv: CvData = {
  template: "europass",
  accent: cvAccents[0],
  personal: {
    name: "Chanda Mwila",
    title: "Logistics Coordinator",
    email: "chanda.mwila@example.com",
    phone: "+260 970 000 000",
    location: "Lusaka, Zambia",
    website: "",
    photo: "",
    dateOfBirth: "1994-03-12",
    nationality: "Zambian",
    summary:
      "Organised logistics coordinator with five years' experience running warehouse and distribution operations. Known for improving pick accuracy, cutting delivery times and building reliable shift teams.",
  },
  experience: [
    {
      id: "e1",
      role: "Logistics Coordinator",
      company: "Regional Distribution Ltd",
      location: "Lusaka",
      start: "2022",
      end: "",
      current: true,
      description:
        "Plan daily dispatch for 40+ routes across three provinces\nReduced late deliveries by 18% by re-sequencing loading schedules\nTrain and supervise a team of 12 warehouse operatives",
    },
    {
      id: "e2",
      role: "Warehouse Supervisor",
      company: "FreshFoods Wholesale",
      location: "Kitwe",
      start: "2019",
      end: "2022",
      current: false,
      description: "Ran night shift for a 6,000 m² chilled warehouse\nIntroduced scanner-based stock checks, raising accuracy to 99.4%",
    },
  ],
  education: [
    {
      id: "d1",
      qualification: "Diploma in Supply Chain Management",
      school: "Lusaka Business College",
      location: "Lusaka",
      start: "2016",
      end: "2018",
      details: "",
    },
  ],
  skills: ["Route planning", "Inventory control", "Team leadership", "Microsoft Excel", "Health & safety"],
  languages: [
    { id: "l1", name: "English", level: "Fluent" },
    { id: "l2", name: "Bemba", level: "Native" },
  ],
  certifications: [{ id: "c1", name: "Forklift Operator Licence", issuer: "Bridge Academy", year: "2021" }],
};

export function dateRange(start: string, end: string, current: boolean, present = "Present") {
  const to = current ? present : end;
  if (start && to) return `${start} – ${to}`;
  return start || to || "";
}

/**
 * What is still missing before a CV can be bought or sent: every field must be filled in.
 * Only the website and the certifications are optional.
 */
export function cvMissing(cv: CvData): string[] {
  const p = cv.personal ?? ({} as CvData["personal"]);
  const missing: string[] = [];
  const need = (value: string | undefined, label: string) => {
    if (!value || !value.trim()) missing.push(label);
  };
  need(p.photo, "Passport-size photo");
  need(p.name, "Full name");
  need(p.title, "Professional title");
  need(p.email, "Email");
  need(p.phone, "Phone");
  need(p.location, "Location");
  need(p.dateOfBirth, "Date of birth");
  need(p.nationality, "Nationality");
  need(p.summary, "Professional summary");
  if (!cv.experience?.length) missing.push("At least one work experience");
  else if (cv.experience.some((e) => !e.role?.trim() || !e.company?.trim() || !e.start?.trim() || (!e.current && !e.end?.trim()) || !e.description?.trim()))
    missing.push("Complete every work experience (job title, company, dates and what you did)");
  if (!cv.education?.length) missing.push("At least one education entry");
  else if (cv.education.some((d) => !d.qualification?.trim() || !d.school?.trim() || !d.start?.trim() || !d.end?.trim()))
    missing.push("Complete every education entry (qualification, school and dates)");
  if (!cv.skills?.length) missing.push("At least one skill");
  if (!cv.languages?.length) missing.push("At least one language");
  return missing;
}
