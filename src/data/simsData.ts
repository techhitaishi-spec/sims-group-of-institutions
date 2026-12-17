export interface Program {
  id: number;
  name: string;
  department: "Pharmacy" | "Nursing" | "Physiotherapy" | "Allied Health" | "Management";
  level: "UG" | "PG" | "Doctoral";
  duration: string;
  eligibility: string;
  approval: string;
}

export interface School {
  id: number;
  category: Program["department"];
  title: string;
  shortTitle: string;
  content: string;
  image: string;
  highlights: string[];
}

export interface NewsItem {
  id: number;
  slug: string;
  category: "Events" | "Academic" | "Placements";
  title: string;
  date: string;
  displayDate: string;
  image: string;
  excerpt: string;
  paragraphs: string[];
}

export interface Testimonial {
  id: number;
  name: string;
  credential: string;
  image: string;
  quote: string;
}

export interface GalleryItem {
  src: string;
  category: "Campus" | "Labs" | "Graduation" | "Events";
  caption: string;
}

export interface FaqItem {
  id: number;
  question: string;
  answer: string;
}

export interface ApprovalBody {
  name: string;
  image: string;
}

export interface CareerOpening {
  id: number;
  title: string;
  department: string;
  qualifications: string[];
}

export const SIMS_CONTACT = {
  institutionName: "SIMS Group of Institutions",
  shortName: "SIMS",
  subtitle: "Group of Institutions",
  phone: "+91 863 229 1234",
  email: "admissions@simscollege.ac.in",
  address: "Mangaldas Nagar, Guntur - 522001, Andhra Pradesh, India",
  cityState: "Guntur, Andhra Pradesh, India",
  mapEmbedUrl:
    "https://www.google.com/maps?q=SIMS+College+Guntur+Andhra+Pradesh&output=embed",
  emblem: "/assets/aistudio/image_3e6e6d86.png",
  social: {
    facebook: "https://www.facebook.com/",
    linkedin: "https://www.linkedin.com/",
    instagram: "https://www.instagram.com/",
  },
} as const;

export const ANNOUNCEMENTS = [
  "Admissions Open for 2026–27: B.Pharm, Pharm.D, B.Sc Nursing, BPT & Allied Health Sciences",
  "Merit Scholarships available for top rankers in AP EAPCET / ECET / PGECET",
  "Clinical Rotations & Teaching Hospital Training across Multi-Specialty Partner Hospitals",
  "Graduation Day & Campus Placement Highlights — 95% Placement Assistance Record",
] as const;

export const HERO_SLIDES = [
  {
    id: 1,
    tag: "Main Entrance",
    image: "/assets/aistudio/image_29bffac9.png",
    caption: "SIMS Group of Institutions — Main Entrance · Mangaldas Nagar, Guntur",
    kicker: "LEARN · RESEARCH · SERVE",
    headlineLead: "Shaping Healthcare Leaders of",
    headlineAccent: "Tomorrow",
    subtitle:
      "A premier destination for healthcare education, research and innovation.",
  },
  {
    id: 2,
    tag: "Campus Avenue",
    image: "/src/assets/images/hero_sims_entrance_avenue_1797070181640.jpg",
    caption: "Palm-Lined Ceremonial Boulevard & Academic Plaza",
    kicker: "25+ YEARS OF ACADEMIC LEGACY",
    headlineLead: "Where Tradition Meets",
    headlineAccent: "Clinical Science",
    subtitle:
      "Nurturing compassionate clinicians and healthcare leaders across five nationally approved constituent institutions.",
  },
  {
    id: 3,
    tag: "Academic Complex",
    image: "/src/assets/images/hero_sims_campus_aerial_1797070182033.jpg",
    caption: "SIMS Health Sciences Academic Courtyard & Reflecting Lawns",
    kicker: "EXCELLENCE IN HEALTH SCIENCES",
    headlineLead: "A Premier Campus for",
    headlineAccent: "Discovery",
    subtitle:
      "Modern pharmaceutical instrumentation, clinical simulation suites, digital libraries, and 10+ multi-specialty teaching hospital tie-ups.",
  },
] as const;

export const VERIFIED_STATS = [
  { value: 25, suffix: "+", label: "Years of Academic Legacy" },
  { value: 15, suffix: "+", label: "Allied Health & Degree Programs" },
  { value: 10, suffix: "+", label: "Teaching Hospital Tie-Ups" },
  { value: 95, suffix: "%", label: "Clinical & Placement Support" },
] as const;

export const ABOUT_SIMS = {
  eyebrow: "About SIMS",
  heading: "A Legacy of Excellence in Healthcare Education",
  summary:
    "SIMS Group of Institutions stands as a premier hub for healthcare and professional education in Andhra Pradesh. We nurture skilled, ethical professionals across Pharmacy, Nursing, Physiotherapy, Allied Health Sciences, and Management through experienced faculty, modern research laboratories, and strong clinical hospital partnerships.",
  extendedParagraphs: [
    "Established with a commitment to quality higher education, SIMS Group of Institutions offers career-focused undergraduate, postgraduate, and clinical programs in a vibrant, student-centered campus in Mangaldas Nagar, Guntur.",
    "Across Pharmacy, Nursing, Physiotherapy, Allied Health Sciences, and Management, SIMS combines rigorous academic instruction with well-equipped laboratories, digital libraries, clinical hospital tie-ups, and active placement support.",
    "Our faculty mentor students not only for university examinations and research, but also for ethical leadership and lifelong service to society.",
  ],
  campusImage: "/src/assets/images/hero_sims_campus_aerial_1797070182033.jpg",
  secondaryImage: "/src/assets/images/card_university_library_life_1797070184501.jpg",
  vision:
    "To emerge as a premier group of institutions of excellence in allied health, pharmaceutical, nursing, and management education, producing competent and compassionate professionals for global healthcare.",
  mission:
    "To deliver outcome-based education supported by modern laboratories, clinical partnerships, dedicated faculty mentorship, and ethical values that empower every learner.",
  objectives: [
    "Promote academic excellence, research, and clinical competence across all allied health disciplines.",
    "Provide hands-on industrial and hospital training for real-world readiness.",
    "Instill professional ethics, teamwork, and social responsibility in every student.",
  ],
} as const;

export const SCHOOLS: School[] = [
  {
    id: 1,
    category: "Pharmacy",
    title: "SIMS College of Pharmacy",
    shortTitle: "Pharmacy",
    content: "B.Pharm, M.Pharm & Pharm.D programs approved by PCI & AICTE.",
    image: "/src/assets/images/card_pharmacy_research_lab_1797070181740.jpg",
    highlights: ["PCI & AICTE Approved", "Pharmacognosy & Analytical Labs", "Clinical Pharmacy Rotations"],
  },
  {
    id: 2,
    category: "Physiotherapy",
    title: "SIMS College of Physiotherapy",
    shortTitle: "Physiotherapy",
    content: "BPT & MPT clinical training with modern rehabilitation facilities.",
    image: "/src/assets/images/card_physiotherapy_rehab_1797070182135.jpg",
    highlights: ["IAP & University Affiliated", "Orthopedics, Neurology & Cardio-Pulmonary", "Laser & Electrotherapy Labs"],
  },
  {
    id: 3,
    category: "Nursing",
    title: "SIMS College of Nursing",
    shortTitle: "Nursing",
    content: "B.Sc Nursing & GNM programs recognized by INC & APNMC.",
    image: "/src/assets/images/card_clinical_hospital_care_1797070182397.jpg",
    highlights: ["INC & APNMC Recognized", "Bedside Multi-Specialty Hospital Training", "CPR & Clinical Simulation"],
  },
  {
    id: 4,
    category: "Allied Health",
    title: "SIMS College of Allied Health Sciences",
    shortTitle: "Allied Health Sciences",
    content: "Medical Lab Technology, Nutrition, Imaging & Clinical Care.",
    image: "/src/assets/images/hero_sims_campus_aerial_1797070182033.jpg",
    highlights: ["Medical Lab & OT Technology", "Nutrition & Diagnostic Labs", "Mandatory Hospital Internship"],
  },
  {
    id: 5,
    category: "Management",
    title: "SIMS Institute of Healthcare Management",
    shortTitle: "Healthcare Management",
    content: "Industry-aligned MBA & Hospital Administration programs.",
    image: "/src/assets/images/card_university_library_life_1797070184501.jpg",
    highlights: ["AICTE Approved MBA", "Hospital Operations & Policy", "Corporate Healthcare Placements"],
  },
];

export const PROGRAMS: Program[] = [
  {
    id: 1,
    name: "Bachelor of Pharmacy (B.Pharm)",
    department: "Pharmacy",
    level: "UG",
    duration: "4 Years",
    eligibility: "10+2 with Physics, Chemistry & Biology / Mathematics",
    approval: "PCI & AICTE Approved",
  },
  {
    id: 2,
    name: "Doctor of Pharmacy (Pharm.D)",
    department: "Pharmacy",
    level: "Doctoral",
    duration: "6 Years (5 Yrs + 1 Yr Internship)",
    eligibility: "10+2 with PCB/PCM or D.Pharm",
    approval: "PCI Approved",
  },
  {
    id: 3,
    name: "Master of Pharmacy (M.Pharm)",
    department: "Pharmacy",
    level: "PG",
    duration: "2 Years",
    eligibility: "B.Pharm with GPAT / PGECET qualification",
    approval: "PCI & AICTE Approved",
  },
  {
    id: 4,
    name: "B.Sc Nursing",
    department: "Nursing",
    level: "UG",
    duration: "4 Years",
    eligibility: "10+2 with Science (PCB) & English",
    approval: "INC & APNMC Recognized",
  },
  {
    id: 5,
    name: "General Nursing & Midwifery (GNM)",
    department: "Nursing",
    level: "UG",
    duration: "3 Years",
    eligibility: "10+2 in any stream (Science preferred)",
    approval: "INC & APNMC Recognized",
  },
  {
    id: 6,
    name: "Bachelor of Physiotherapy (BPT)",
    department: "Physiotherapy",
    level: "UG",
    duration: "4.5 Years (incl. 6 Months Internship)",
    eligibility: "10+2 with Physics, Chemistry & Biology",
    approval: "IAP & University Affiliated",
  },
  {
    id: 7,
    name: "Master of Physiotherapy (MPT)",
    department: "Physiotherapy",
    level: "PG",
    duration: "2 Years",
    eligibility: "BPT from a recognized university",
    approval: "Orthopedics, Neurology & Cardio-Pulmonary",
  },
  {
    id: 8,
    name: "B.Sc Medical Laboratory Technology (MLT)",
    department: "Allied Health",
    level: "UG",
    duration: "3 Years + Internship",
    eligibility: "10+2 with Biology, Physics & Chemistry",
    approval: "Allied Health Sciences Council Norms",
  },
  {
    id: 9,
    name: "B.Sc Anesthesia & Operation Theatre Technology",
    department: "Allied Health",
    level: "UG",
    duration: "3 Years + Internship",
    eligibility: "10+2 with Science (PCB)",
    approval: "Clinical Hospital Training Included",
  },
  {
    id: 10,
    name: "MBA in Healthcare & Hospital Management",
    department: "Management",
    level: "PG",
    duration: "2 Years",
    eligibility: "Any Bachelor's Degree with ICET / Merit",
    approval: "AICTE Approved",
  },
];

export const PRACTICAL_FACILITIES = [
  {
    id: "hospitals",
    title: "Clinical Training in Teaching Hospitals",
    subtitle: "10+ Multi-Specialty Partner Hospitals",
    image: "/src/assets/images/card_clinical_hospital_care_1797070182397.jpg",
    description:
      "Structured clinical rotations, bedside rounds, and supervised internships across SIMS Teaching Hospital and 10+ multi-specialty partner hospitals in Guntur and Andhra Pradesh.",
  },
  {
    id: "pharma-labs",
    title: "Modern Pharmaceutical Laboratories",
    subtitle: "Analytical & Pharmacognosy Instrumentation",
    image: "/src/assets/images/card_pharmacy_research_lab_1797070181740.jpg",
    description:
      "Dedicated pharmaceutics, pharmacology, and pharmacognosy laboratories built to PCI & AICTE standards for formulation analysis and drug discovery training.",
  },
  {
    id: "rehab-labs",
    title: "Physiotherapy & Rehabilitation Suites",
    subtitle: "Laser Therapy & Clinical Mobility",
    image: "/src/assets/images/card_physiotherapy_rehab_1797070182135.jpg",
    description:
      "Modern electrotherapy, laser rehabilitation, orthopedic, and neurological physiotherapy practice clinics supervised by experienced clinicians.",
  },
  {
    id: "library",
    title: "Health Sciences Digital Library",
    subtitle: "Research Journals & Reading Hall",
    image: "/src/assets/images/card_university_library_life_1797070184501.jpg",
    description:
      "Spacious academic reading hall with comprehensive medical, pharmaceutical, nursing, and allied health textbook collections and digital research subscriptions.",
  },
] as const;

export const SIMS_ADVANTAGES = [
  {
    id: "faculty",
    title: "Experienced Faculty",
    description:
      "Dedicated educators, clinicians, and researchers mentoring students for university excellence and ethical service.",
  },
  {
    id: "practical",
    title: "Practical Learning",
    description:
      "Outcome-based laboratory sessions, pharmacognosy workshops, and nutrition & diagnostic practicals from semester one.",
  },
  {
    id: "infrastructure",
    title: "Modern Infrastructure",
    description:
      "Purpose-built academic blocks (Dr. A.P.J. Abdul Kalam Block & B.R. Prasad Block), digital library, hostels, and campus transport.",
  },
  {
    id: "clinical",
    title: "Clinical Exposure",
    description:
      "Mandatory clinical rotations and internships across 10+ multi-specialty teaching hospital partnerships.",
  },
  {
    id: "placement",
    title: "Student Development",
    description:
      "Active Training & Placement Cell supporting a 95% clinical and placement assistance track record with leading recruiters.",
  },
] as const;

export const RESEARCH_HIGHLIGHTS = {
  title: "Research & Innovation",
  subtitle: "Advancing healthcare through evidence-based inquiry and laboratory discovery.",
  image: "/src/assets/images/card_pharmacy_research_lab_1797070181740.jpg",
  pillars: [
    {
      title: "Pharmaceutical & Formulation Research",
      detail:
        "Analytical instrumentation, pharmacognosy studies, clinical pharmacy research, and national-level academic seminars.",
    },
    {
      title: "Publications & Funded Projects",
      detail:
        "Supportive institutional research culture encouraging faculty and postgraduate scholars toward publications and patents.",
    },
    {
      title: "Community Health & Rehabilitation",
      detail:
        "Field-based health screening and physiotherapy awareness camps serving communities across Guntur district.",
    },
  ],
} as const;

export const LEADERSHIP_MESSAGE = {
  title: "Message from the Founder",
  role: "Founder, SIMS Group of Institutions",
  image: "/images/founder.jpg",
  excerpt:
    "Education is the most powerful foundation we can offer the next generation. Our vision is to build a center of academic excellence where students from every background receive world-class healthcare and professional training.",
  paragraphs: [
    "Education is the most powerful foundation we can offer the next generation. When we founded SIMS, our vision was to build a center of academic excellence where students from every background receive world-class healthcare and professional training.",
    "Over the years, thousands of SIMS graduates have gone on to serve in leading hospitals, pharmaceutical research centers, universities, and healthcare organizations across India and abroad.",
    "We remain dedicated to fostering curiosity, integrity, and compassion in every student who walks through our doors.",
  ],
} as const;

export const MANAGING_DIRECTORS = {
  sectionEyebrow: "Stewardship & Educational Governance",
  sectionTitleLead: "Visionaries",
  sectionTitleAccent: "Behind SIMS",
  leadStatement:
    "A dedicated leadership committed to academic integrity, innovation and the holistic development of every student.",
  sharedHeading: "Guided Together as Husband & Wife",
  sharedMessage:
    "Working side by side as husband and wife, Bheemanadham Bharath Reddy and Dr. B. Siva Sireesha steer the SIMS Group of Institutions (Southern Institute of Medical Sciences) with a unified dedication to healthcare education, modern clinical training, and student mentorship across Guntur, Andhra Pradesh.",
  campusWatermark: "/assets/aistudio/image_29bffac9.png",
  leaders: [
    {
      id: "bharath-reddy",
      name: "Bheemanadham Bharath Reddy",
      knownAs: "Bharath Reddy",
      role: "Director & Managing Director",
      institution: "SIMS Group of Institutions",
      image: "/assets/aistudio/image_a1d96063.png",
      bio: "An educator and academic leader based in Guntur, Andhra Pradesh, dedicated to advancing Pharmacy, Nursing, Physiotherapy, Allied Health Sciences, and Management education through modern laboratories, teaching hospital tie-ups, and career readiness.",
      quote:
        "Our responsibility as educators is to pair disciplined academics with real clinical exposure so every student steps forward with confidence and purpose.",
    },
    {
      id: "siva-sireesha",
      name: "Dr. B. Siva Sireesha",
      knownAs: "Dr. B. Siva Sireesha",
      role: "Founder, Secretary & Correspondent",
      institution: "SIMS Group of Institutions (Southern Institute of Medical Sciences)",
      image: "/assets/aistudio/image_b7e12c19.png",
      bio: "Wife of Bheemanadham Bharath Reddy and guiding pillar of SIMS in Guntur, Andhra Pradesh, overseeing academic governance, institutional quality, faculty mentorship, and a nurturing campus environment that shapes compassionate healthcare professionals.",
      quote:
        "Together we nurture every SIMS campus as a home of learning—where ethical values, clinical competence, and personal care empower students to serve society.",
    },
  ],
} as const;

export const ADMISSIONS_STEPS = [
  {
    step: 1,
    title: "Enquiry",
    description:
      "Submit your online admission enquiry or visit the SIMS Admissions Office at Mangaldas Nagar, Guntur.",
  },
  {
    step: 2,
    title: "Program Selection",
    description:
      "Choose your discipline across Pharmacy, Nursing, Physiotherapy, Allied Health Sciences, or Healthcare Management.",
  },
  {
    step: 3,
    title: "Counselling",
    description:
      "Connect with our academic counselors to discuss eligibility, AP EAPCET / ECET / PGECET / ICET ranks, and career pathways.",
  },
  {
    step: 4,
    title: "Application",
    description:
      "Complete document verification and apply for Merit Scholarships available to top entrance exam rank holders.",
  },
  {
    step: 5,
    title: "Confirmation",
    description:
      "Receive admission confirmation, hostel & transport orientation, and welcome induction into the SIMS academic community.",
  },
] as const;

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    name: "Dr. Ananya Rao",
    credential: "Pharm.D Alumna",
    image: "/images/p1.jpg",
    quote:
      "The clinical exposure and supportive faculty at SIMS shaped my confidence as a healthcare practitioner and prepared me for hospital pharmacy practice.",
  },
  {
    id: 2,
    name: "Karthik Reddy",
    credential: "BPT Graduate",
    image: "/images/p2.jpg",
    quote:
      "Hands-on training in the physiotherapy labs and hospital postings gave me the practical expertise needed right from day one of my career.",
  },
  {
    id: 3,
    name: "Sneha Lakshmi",
    credential: "B.Sc Nursing",
    image: "/images/p3.jpg",
    quote:
      "SIMS provided a disciplined, encouraging environment with great library and clinical simulation facilities.",
  },
];

export const NEWS_EVENTS: NewsItem[] = [
  {
    id: 1,
    slug: "graduation-day-2025",
    category: "Events",
    title: "Graduation Day 2025 Celebrated with Pride & Distinction",
    date: "2025-09-20",
    displayDate: "20 Sep 2025",
    image: "/images/1758344009WhatsApp Image 2025-09-20 at 9.46.02 AM.jpeg",
    excerpt:
      "Graduates from Pharmacy, Physiotherapy, Nursing, and Management received their degrees alongside university rank gold medals.",
    paragraphs: [
      "SIMS Group of Institutions celebrated Graduation Day 2025 with graduates from Pharmacy, Physiotherapy, Nursing, and Management receiving their degrees in the presence of esteemed academic leaders and proud parents.",
      "Gold medals and merit certificates were awarded to university rank holders for their outstanding academic performance and clinical dedication.",
    ],
  },
  {
    id: 2,
    slug: "national-pharmacy-seminar-2025",
    category: "Academic",
    title: "National Seminar on Emerging Trends in Pharmaceutical Sciences",
    date: "2025-09-10",
    displayDate: "10 Sep 2025",
    image: "/images/ln1.jpg",
    excerpt:
      "Researchers, industry experts, and scholars convened to discuss clinical research, formulation development, and regulatory science.",
    paragraphs: [
      "SIMS College of Pharmacy hosted a national-level seminar bringing together researchers, industry experts, and students to discuss clinical research, formulation development, and regulatory science.",
    ],
  },
  {
    id: 3,
    slug: "community-health-camp-guntur",
    category: "Events",
    title: "Annual Community Health & Physiotherapy Awareness Camp",
    date: "2025-08-25",
    displayDate: "25 Aug 2025",
    image: "/images/ln2.jpg",
    excerpt:
      "SIMS Nursing and Physiotherapy students organized free health screenings and rehabilitation camps across Guntur district.",
    paragraphs: [
      "Faculty and final-year students from SIMS Nursing and Physiotherapy conducted a free health screening and rehabilitation awareness camp for local residents in Guntur district.",
    ],
  },
  {
    id: 4,
    slug: "campus-placement-drive-2025",
    category: "Placements",
    title: "Campus Placement Drive Welcomes Leading Healthcare Recruiters",
    date: "2025-08-12",
    displayDate: "12 Aug 2025",
    image: "/images/ln3.jpg",
    excerpt:
      "Pharmaceutical enterprises, multi-specialty hospitals, and corporate healthcare organizations extended offers to graduating students.",
    paragraphs: [
      "Leading pharmaceutical companies, multi-specialty hospitals, and corporate healthcare organizations visited the SIMS campus, extending offers to graduating students across multiple disciplines.",
    ],
  },
  {
    id: 5,
    slug: "orientation-program-freshers",
    category: "Academic",
    title: "Freshers Orientation & Induction Program 2025",
    date: "2025-07-30",
    displayDate: "30 Jul 2025",
    image: "/images/ln4.jpg",
    excerpt:
      "Newly admitted students were introduced to academic curricula, digital library access, laboratory safety, and student clubs.",
    paragraphs: [
      "Newly admitted students were welcomed to the SIMS family with an orientation covering academic curricula, library resources, laboratory safety, and student clubs.",
    ],
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  { src: "/assets/aistudio/image_29bffac9.png", category: "Campus", caption: "SIMS Group of Institutions — Main Entrance, Guntur" },
  { src: "/src/assets/images/hero_sims_campus_aerial_1797070182033.jpg", category: "Campus", caption: "SIMS Group of Institutions — Central Courtyard & Academic Complex" },
  { src: "/src/assets/images/hero_sims_entrance_avenue_1797070181640.jpg", category: "Campus", caption: "Campus Grand Archway & Palm Boulevard" },
  { src: "/src/assets/images/card_pharmacy_research_lab_1797070181740.jpg", category: "Labs", caption: "SIMS College of Pharmacy — Analytical Research Laboratory" },
  { src: "/src/assets/images/card_clinical_hospital_care_1797070182397.jpg", category: "Labs", caption: "Clinical Training & Teaching Hospital Rotations" },
  { src: "/src/assets/images/card_physiotherapy_rehab_1797070182135.jpg", category: "Labs", caption: "Physiotherapy & Rehabilitation Clinical Studio" },
  { src: "/src/assets/images/card_university_library_life_1797070184501.jpg", category: "Campus", caption: "SIMS Central Health Sciences Library" },
  { src: "/images/1758344009WhatsApp Image 2025-09-20 at 9.46.02 AM.jpeg", category: "Graduation", caption: "Graduation Day 2025 Lamp Lighting" },
  { src: "/images/1756784418g1_0002_APPU4628.jpg", category: "Events", caption: "Management & Healthcare Seminar Group" },
  { src: "/images/1756699684gal1.jpg", category: "Graduation", caption: "Campus Health Awareness & Student Life" },
];

export const FAQS: FaqItem[] = [
  {
    id: 1,
    question: "How can I apply for admission at SIMS Group of Institutions?",
    answer:
      "You can submit an enquiry using our Admissions Open form, use the Contact Us section on this page, or visit the SIMS Admissions Office at Mangaldas Nagar, Guntur with your academic certificates.",
  },
  {
    id: 2,
    question: "Are the programs approved by national regulatory bodies?",
    answer:
      "Yes. Depending on the program, our constituent colleges are approved by AICTE, PCI, INC, APNMC, and IAP norms, and affiliated to Acharya Nagarjuna University (ANU) and Dr. NTR University of Health Sciences.",
  },
  {
    id: 3,
    question: "Are merit scholarships available for incoming students?",
    answer:
      "Yes. Merit Scholarships are available for top rankers in AP EAPCET, ECET, and PGECET. Our admissions counselors verify eligibility during the counselling stage.",
  },
  {
    id: 4,
    question: "Does the campus provide hostel and transport facilities?",
    answer:
      "Yes, separate well-maintained hostel facilities and college bus transportation across Guntur and surrounding towns are available for students.",
  },
  {
    id: 5,
    question: "What clinical and placement support is offered?",
    answer:
      "SIMS maintains tie-ups with 10+ multi-specialty teaching hospitals for clinical rotations as well as an active Training & Placement Cell supporting a 95% clinical and placement assistance record.",
  },
];

export const APPROVALS: ApprovalBody[] = [
  { name: "AICTE", image: "/images/1756786127AICTE LOGO.jpg" },
  { name: "Pharmacy Council of India (PCI)", image: "/images/1756786127PCI LOGO.jpg" },
  { name: "Acharya Nagarjuna University (ANU)", image: "/images/1756786127ANU LOGO.jpg" },
  { name: "Dr. NTR University of Health Sciences", image: "/images/1756786127NTR UNIVERSITY LOGO.png" },
  { name: "Indian Nursing Council (INC)", image: "/images/1756786127INC LOGO.jpg" },
  { name: "APNMC", image: "/images/1756786127APNMC1.jpg" },
  { name: "Indian Association of Physiotherapists", image: "/images/1756786127INDIAN ASSOCIATE OF PHYSIOTHERAPIST LOGO.jpg" },
  { name: "Government of Andhra Pradesh", image: "/images/1756786127AP STATE GOVERNMENT LOGO.jpg" },
];

export const CAREER_OPENINGS: CareerOpening[] = [
  {
    id: 1,
    title: "Professor / Associate Professor — Pharmacy (Pharmaceutics & Pharmacology)",
    department: "SIMS College of Pharmacy",
    qualifications: [
      "M.Pharm / Ph.D in relevant specialization as per PCI & AICTE norms.",
      "Strong record of academic teaching, research guidance, and publications.",
    ],
  },
  {
    id: 2,
    title: "Assistant Professor — Physiotherapy (Orthopedics / Neurology)",
    department: "SIMS College of Physiotherapy",
    qualifications: [
      "MPT in Orthopedics or Neurology with valid IAP registration.",
      "Clinical supervision and bedside teaching experience preferred.",
    ],
  },
  {
    id: 3,
    title: "Nursing Tutor / Clinical Instructor",
    department: "SIMS College of Nursing",
    qualifications: [
      "M.Sc Nursing or B.Sc Nursing with clinical experience and valid APNMC registration.",
    ],
  },
];
