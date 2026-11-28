import { Reveal, Stagger, Item } from "./Reveal";
import { person, projects } from "@/lib/content";

const practice = [
  ["Reusable React component libraries", "Shared"],
  ["RESTful APIs and data fetching", "Node.js"],
  ["Secure authentication flows", "Privacy"],
  ["Performance and refactoring", "Speed"],
  ["Type-safe React and Node.js", "TypeScript"],
  ["Debugging and technical debt", "Reliability"],
  ["Requirements with PMs and UX leads", "Agile"],
];

export default function About() {
  return (
    <section className="about" id="about" aria-labelledby="about-h">
      <div className="wrap">
        <h2 id="about-h" className="sr-only">
          About Pavan
        </h2>
        <div className="about-row">
          <Stagger as="dl" className="facts">
            <Item><dt>Role</dt><dd>{person.role}</dd></Item>
            <Item><dt>At</dt><dd>Aspire Infolabs, since {person.since}</dd></Item>
            <Item><dt>Studied</dt><dd>B.Tech Computer Engineering, IIIT DM Kancheepuram, 2014–2018</dd></Item>
          </Stagger>
          <Reveal as="p" className="about-p">
            I have spent seven years shipping web and mobile products end to end: the React or Next.js front,
            the Node.js or FastAPI service behind it, and lately the AI layer in between. I like reusable
            components, honest performance numbers, and interfaces that explain themselves. I work closely with
            product managers and UX leads, and I use Claude, Cursor and Windsurf every day to move faster.
          </Reveal>
        </div>
        <div className="about-row record">
          <Reveal as="p" className="record-word">
            Record
          </Reveal>
          <div className="record-cols">
            <Stagger as="ul" gap={0.05}>
              {projects.map((p) => (
                <Item as="li" key={p.id}>
                  <a href={`#work-${p.id}`}>{p.title.filter(Boolean).join(" ")}</a>
                  <span>{p.stack.split(" · ")[0]}</span>
                </Item>
              ))}
            </Stagger>
            <Stagger as="ul" gap={0.05}>
              {practice.map(([a, b]) => (
                <Item as="li" key={a}>
                  <span>{a}</span>
                  <span>{b}</span>
                </Item>
              ))}
            </Stagger>
          </div>
        </div>
      </div>
    </section>
  );
}
