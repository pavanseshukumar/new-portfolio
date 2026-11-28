import { person } from "@/lib/content";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="foot-cols">
        <div>
          <h2>Pavan Seshu Kumar</h2>
          <p>Full-stack and AI web developer</p>
          <p>{person.role}, Aspire Infolabs</p>
        </div>
        <div>
          <p className="foot-first">On this page</p>
          <a href="#work">Work</a>
          <a href="#figures">Figures</a>
          <a href="#about">About</a>
          <a href="#stack">Stack</a>
        </div>
        <div>
          <p className="foot-first">Elsewhere</p>
          <a href={person.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          <a href={person.resume} download>Résumé</a>
        </div>
        <div>
          <p className="foot-first">Write</p>
          <a href={`mailto:${person.email}`}>Email</a>
          <a href="#ask">Ask the résumé bot</a>
          <a href="#top">Back to top</a>
        </div>
      </div>
      <svg className="foot-word" viewBox="0 0 1000 196" role="img" aria-label="Pavan">
        <text x="0" y="188" textLength="1000" lengthAdjust="spacingAndGlyphs">PAVAN</text>
      </svg>
      <p className="legal">© {new Date().getFullYear()} {person.fullName}. Built with Next.js, Motion and Lenis.</p>
    </footer>
  );
}
