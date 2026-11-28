export const person = {
  name: "Pavan Seshu Kumar",
  fullName: "Pavan Seshu Kumar Poluparthi",
  email: "poluparthipavanseshukumar@gmail.com",
  linkedin: "https://www.linkedin.com/in/pavan-seshu-kumar",
  resume: "/Pavan_Seshu_Kumar_Resume.pdf",
  role: "Software Development Engineer II",
  company: "Aspire Infolabs Global Pvt. Ltd",
  since: "Aug 2018",
};

export const projects = [
  {
    id: "assess-pro",
    title: ["Assess", "Pro"],
    kind: "AI-powered online assessment platform",
    stack: "Next.js · React · Tailwind CSS · Shadcn UI · FastAPI",
    result: "Learner and admin portals, AI-written question papers, proctored exams and a chatbot that plans the test with you.",
    points: [
      "Full-stack assessment platform with separate learner and admin portals: topic management, AI-generated question papers, proctored exams and performance analytics.",
      "Next.js front end built from reusable React components, with Context API holding authentication, student data, notifications and agent execution.",
      "End-to-end exam flows for MCQ, coding and descriptive questions: Monaco Editor for Python, SQL, JavaScript and Java, exam timers, auto-save, fullscreen enforcement and tab-switch detection.",
      "Conversational UI for an AI assistant that takes requirements, drafts a test strategy and guides the user through each step.",
      "Admin portal with AI-assisted paper generation, agent simulation from Beginner to Expert, and learner dashboards with custom charts.",
    ],
  },
  {
    id: "amc-ladder",
    title: ["AMC", "Ladder"],
    kind: "Exam preparation platform for AMC CAT",
    stack: "Next.js · Tailwind CSS · Node.js · Razorpay",
    result: "1,000+ active users in the first three months, pages ~40% faster, 20% more successful payments.",
    points: [
      "Architected and launched a scalable exam preparation platform for AMC CAT, onboarding 1,000+ active users within the first 3 months.",
      "Improved performance by ~40% through Next.js rendering strategies and a Tailwind-based UI architecture.",
      "Node.js services for test management, analytics and real-time progress tracking.",
      "Performance reports and dashboards that show students where to improve.",
      "Integrated Razorpay subscriptions, raising successful transactions by 20%.",
    ],
  },
  {
    id: "happily-health",
    title: ["Happily", "Health"],
    kind: "Health and wellness mobile platform",
    stack: "React Native · Node.js",
    result: "Led a team of four engineers to 10,000+ downloads in the first release cycle.",
    points: [
      "Led development of a cross-platform mobile app with a team of 4 engineers, reaching 10,000+ downloads in the initial release.",
      "Reusable UI component architecture that cut feature development time by 30%.",
      "Secure authentication, API integrations and backend services in line with healthcare data protection standards.",
      "Tuned performance and user flows for engagement and usability.",
    ],
  },
  {
    id: "credr",
    title: ["CredR", ""],
    kind: "Used bike and scooter marketplace",
    stack: "React.js · Node.js · REST APIs",
    result: "35% fewer production errors, ~15 hours a week saved for operations, 15% more daily active users.",
    points: [
      "Stabilised a large-scale React.js marketplace, cutting production errors by 35% and improving retention.",
      "Built an internal dealer management tool in React.js and Node.js that saves the operations team ~15 hours a week.",
      "Worked with backend, product and design teams on features behind a 15% rise in daily active users.",
      "Improved API integrations and front-end performance across devices.",
    ],
  },
  {
    id: "myclnq",
    title: ["MyCLNQ", ""],
    kind: "Family healthcare application",
    stack: "React Native · Node.js",
    result: "Appointment booking and clinic locator that cut waiting time by 25%; 4.0 stars on Google Play; 99.9% uptime at peak.",
    points: [
      "Appointment booking and clinic locator features that reduced average wait time by 25%.",
      "Accessible, responsive UI components behind a 4.0-star Google Play rating.",
      "Connected the app to Node.js services for scheduling and medical records, holding 99.9% uptime at peak usage.",
      "Worked with backend teams on reliable API communication.",
    ],
  },
  {
    id: "accelecom",
    title: ["Accelecom", ""],
    kind: "Enterprise app synchronisation platform",
    stack: "Node.js · REST APIs",
    result: "50,000+ sync events a day, each one down from 3 seconds to under 1.",
    points: [
      "High-throughput synchronisation services between enterprise applications, processing 50,000+ events a day.",
      "Optimised the processing pipeline, taking sync time from 3 seconds to under 1 second.",
      "Designed and maintained RESTful APIs for external client systems.",
      "Improved reliability and shortened onboarding for new integrations.",
    ],
  },
];

export const figures = [
  { value: 10000, suffix: "+", text: "downloads of Happily Health in its first release cycle, built with a team of four." },
  { value: 50000, suffix: "+", text: "sync events a day through Accelecom's pipeline, each under one second instead of three." },
  { value: 1000, suffix: "+", text: "active learners on AMC Ladder within three months of launch." },
  { value: 40, suffix: "%", prefix: "~", text: "faster AMC Ladder pages after reworking its Next.js rendering." },
  { value: 35, suffix: "%", text: "fewer production errors on the CredR marketplace after stabilising it." },
];

export const stack = [
  { name: "Frontend", items: [["HTML, CSS, JavaScript (ES6+)", "Everywhere"], ["TypeScript", "React and Node.js projects"], ["Tailwind CSS", "Assess Pro, AMC Ladder"], ["Material UI", "Component libraries"]] },
  { name: "Frameworks and libraries", items: [["React.js", "Assess Pro, CredR"], ["Next.js", "Assess Pro, AMC Ladder"], ["React Native", "Happily Health, MyCLNQ"], ["Redux", "State at scale"], ["Angular", "Enterprise modules"]] },
  { name: "Backend and APIs", items: [["Node.js, Express.js", "AMC Ladder, Accelecom"], ["FastAPI", "Assess Pro"], ["Spring Boot", "Service work"], ["REST APIs", "Every project"]] },
  { name: "AI and developer tools", items: [["LLM API integration", "Assess Pro"], ["Prompt engineering", "Question generation, agents"], ["Claude, Cursor, Windsurf", "Daily workflow"], ["AI-assisted development", "AMC Ladder, Assess Pro"]] },
  { name: "Databases", items: [["MongoDB", "Document stores"], ["MySQL", "Relational data"]] },
  { name: "Practices", items: [["Agile", "Sprints with PMs and UX leads"], ["Responsive design", "Phone to desktop"], ["Cross-browser compatibility", "Every release"]] },
  { name: "Tools and platforms", items: [["Git", "Version control"], ["Postman", "API testing"], ["Razorpay", "Subscriptions"], ["Monaco Editor", "In-browser coding exams"]] },
];
