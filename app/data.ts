/**
 * RESUME EDITS LIVE HERE
 * This file is the source of truth for the visible profile, education, skills,
 * projects, experience, achievements, and certifications. Update the content
 * here rather than changing copy inside the page components.
 */

// Name, headline, contact, location, and public profile links.
export const profile = {
  name: "Mohak Bhattacharya",
  role: "Computer Science student · Full-stack developer",
  email: "mohakbhattacharya6@gmail.com",
  location: "Kolkata, West Bengal, India",
  linkedin: "https://linkedin.com/in/mohak-bhattacharya-a74184285",
  github: "https://github.com/mohakbh10"
};

// Education and school results shown in the About section.
export const education = {
  institution: "Kalinga Institute of Industrial Technology (KIIT)",
  degree: "B.Tech · Computer Science and Engineering",
  period: "Aug 2024 — Expected 2028",
  location: "Bhubaneswar, India",
  cgpa: "9.51 / 10",
  coursework: "Data Structures, Algorithms, OOP, DBMS, Operating Systems, Computer Networks",
  schoolHistory: [
    { level: "Class XII", institution: "Bhavan’s Gangabux Kanoria Vidyamandir", board: "CBSE", period: "2022–2024", score: "94%" },
    { level: "Class X", institution: "Bishop Morrow School", board: "ICSE", period: "2021–2022", score: "96%" }
  ]
};

// Each row is [skill group label, comma-separated skill names].
export const skills = [
  ["Languages", "Java, Python, JavaScript, TypeScript, C"],
  ["Web & APIs", "Next.js, React.js, Node.js, Express.js, FastAPI, REST APIs, HTML5, CSS3, Tailwind CSS"],
  ["Databases & Cloud", "PostgreSQL, MongoDB, Supabase, Vercel"],
  ["AI / ML", "Google Gemini API, Supervised Learning, NumPy, Pandas, Scikit-learn"],
  ["Core CS", "Data Structures & Algorithms (Java), OOP, DBMS, Operating Systems, Networking Fundamentals"],
  ["Tools & Practice", "Git, GitHub, Postman, VS Code, Streamlit, Agile Collaboration, Data Analysis"]
];

// Add/edit projects here. Category names must match the filter controls in
// PortfolioExperience.tsx. Provide real external URLs in liveUrl/repoUrl.
export const projects = [
  {
    number: "01",
    name: "MoneyLens",
    type: "AI-POWERED PERSONAL FINANCE DASHBOARD",
    status: "2026",
    copy: "An AI-powered finance dashboard that extracts data from bank statements, categorizes transactions, and generates financial insights with Google Gemini.",
    stack: ["Next.js", "TypeScript", "FastAPI", "Python", "Google Gemini AI", "Supabase", "PostgreSQL", "Vercel"],
    categories: ["Full-Stack", "UI / Creative"],
    liveUrl: "https://moneylens-bymohak.vercel.app/",
    repoUrl: "https://github.com/mohakbh10/moneylens",
    tone: "violet"
  },
  {
    number: "02",
    name: "SnapClass",
    type: "FACE RECOGNITION-BASED ATTENDANCE SYSTEM",
    status: "2026",
    copy: "A Python and Streamlit attendance app that processes classroom group photos, with subject registration, bcrypt-secured role-based access, QR workflows, and database logging.",
    stack: ["Python", "Streamlit", "Supabase", "Face Recognition", "bcrypt", "QR Codes"],
    categories: ["Systems", "UI / Creative"],
    liveUrl: "https://snapclass-bymohak.streamlit.app/",
    repoUrl: "https://github.com/mohakbh10/snapclass",
    tone: "lime"
  }
];

// Work history entries shown on the portfolio. Keep bullets factual and concise.
export const experience = [
  { org: "IoT Lab, KIIT", role: "Web Development Domain Member", date: "Jan 2025 — Present", points: ["Contributed to the IoT Lab web platform using Next.js and Tailwind CSS.", "Built modular components, integrated responsive layouts, and managed version-controlled bug fixes with Git."] },
  { org: "CyberVault", role: "AI/ML Domain Member", date: "Jan 2026 — Present", points: ["Developing an automated phishing email detection pipeline using machine learning, data preprocessing, and feature extraction.", "Collaborating on model training, evaluation, and threat-classification workflows for practical cybersecurity use cases."] },
  { org: "Konnexions–KIIT", role: "Web Development Domain Member", date: "Dec 2024 — Present", points: ["Contributed to frontend development and deployment workflows for internal club web applications.", "Served on the KodesSphere v2.0 organizing committee, coordinating operations for a university-level hackathon."] }
];

// Short proof points displayed beside the toolkit in the About section.
export const achievements = ["Solved 100+ problems on LeetCode"];
export const certifications = ["JPMorgan Chase Software Engineering Job Simulation", "Oracle Java Programmer"];
