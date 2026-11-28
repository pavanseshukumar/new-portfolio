// A small, honest retrieval bot: every answer is taken from the résumé.
export const suggestions = [
  "What does he build?",
  "Show me his AI work",
  "Biggest result?",
  "Mobile experience?",
  "How do I hire him?",
];

const answers = [
  {
    keys: ["build", "what does", "who", "about", "summary", "do"],
    text: "Pavan is a full-stack developer with 7+ years of experience. He builds scalable web apps and AI-powered platforms in React, Next.js, Node.js and FastAPI, with a focus on responsive design and performance.",
    link: { href: "#work", label: "See the six projects" },
  },
  {
    keys: ["ai", "llm", "chat", "bot", "agent", "prompt", "assess"],
    text: "Assess Pro: an AI assessment platform with AI-generated question papers, agent simulation from Beginner to Expert, and a conversational assistant that drafts a test strategy. He built the chat UI you are using now in the same spirit.",
    link: { href: "#work-assess-pro", label: "Open Assess Pro" },
  },
  {
    keys: ["result", "impact", "number", "biggest", "metric", "best"],
    text: "10,000+ downloads for Happily Health in its first release, 50,000+ daily sync events at Accelecom (3 s down to under 1 s), and 1,000+ active users on AMC Ladder in three months.",
    link: { href: "#figures", label: "All the figures" },
  },
  {
    keys: ["mobile", "native", "app", "android", "ios", "phone"],
    text: "Two React Native apps: Happily Health, where he led four engineers to 10,000+ downloads, and MyCLNQ, a family healthcare app rated 4.0 stars on Google Play with 99.9% uptime at peak.",
    link: { href: "#work-happily-health", label: "Open Happily Health" },
  },
  {
    keys: ["hire", "contact", "email", "reach", "available", "work with", "job"],
    text: "Email is quickest: poluparthipavanseshukumar@gmail.com. He is also on LinkedIn, and his résumé is one click away.",
    link: { href: "#contact", label: "Go to contact" },
  },
  {
    keys: ["stack", "skill", "react", "next", "node", "tech", "language", "typescript"],
    text: "React, Next.js, React Native, Redux and Angular on the front; Node.js, Express, FastAPI and Spring Boot behind; MongoDB and MySQL for data; TypeScript throughout.",
    link: { href: "#stack", label: "The full stack" },
  },
  {
    keys: ["education", "study", "college", "degree", "iiit"],
    text: "B.Tech in Computer Engineering from IIIT DM Kancheepuram, 2014 to 2018. He joined Aspire Infolabs straight after, in August 2018.",
    link: { href: "#about", label: "More about him" },
  },
  {
    keys: ["experience", "years", "job", "company", "aspire", "role"],
    text: "Software Development Engineer II at Aspire Infolabs since August 2018: reusable React component libraries, REST APIs, secure authentication flows and a lot of performance work.",
    link: { href: "#about", label: "More about him" },
  },
  {
    keys: ["payment", "razorpay", "performance", "fast", "speed"],
    text: "On AMC Ladder he reworked Next.js rendering for ~40% faster pages and integrated Razorpay subscriptions, lifting successful transactions by 20%.",
    link: { href: "#work-amc-ladder", label: "Open AMC Ladder" },
  },
];

export function answer(question) {
  const q = question.toLowerCase();
  let best = null;
  let bestScore = 0;
  for (const a of answers) {
    const score = a.keys.reduce((s, k) => (q.includes(k) ? s + k.length : s), 0);
    if (score > bestScore) {
      best = a;
      bestScore = score;
    }
  }
  return (
    best || {
      text: "I only know what is on Pavan's résumé. Try asking about his AI work, his mobile apps, his stack or how to reach him.",
    }
  );
}
