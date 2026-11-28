// Interface fragments for each project, built in HTML at real size. Sample labels and data illustrate
// the features described on the résumé; they are not screenshots of the shipped products.

function Bar({ label, value, max = 100, tone, shown }) {
  return (
    <div className="ui-barrow">
      <span>{label}</span>
      <span className="ui-track">
        <span className={`ui-fill ${tone || ""}`} style={{ width: `${(value / max) * 100}%` }} />
      </span>
      <b>{shown ?? value.toLocaleString("en-IN")}</b>
    </div>
  );
}

const AssessLeft = () => (
  <div className="ui card" data-ui>
    <div className="ui-bar"><strong>Generate question paper</strong><span className="ui-spacer" /><span className="ui-pill">Admin</span></div>
    <div className="ui-form">
      <label>Topic<span className="ui-input">React hooks and state</span></label>
      <label>Level
        <span className="ui-seg"><span>Beginner</span><span className="on">Intermediate</span><span>Expert</span></span>
      </label>
      <div className="ui-mix">
        <span><b>10</b> MCQ</span><span><b>3</b> Coding</span><span><b>2</b> Descriptive</span>
      </div>
      <span className="ui-btn wide">Generate with AI</span>
      <p className="ui-dim">Agent simulation: 4 skill levels · 60 min · 100 marks</p>
    </div>
  </div>
);

const AssessRight = () => (
  <div className="ui card" data-ui>
    <div className="ui-bar"><strong>Test strategy assistant</strong></div>
    <div className="ui-chat">
      <p className="me">Hiring two mid-level React developers. One hour.</p>
      <p className="bot">Plan: 8 MCQs on hooks and rendering, 2 coding tasks in JavaScript, 1 short design answer. Proctoring on.</p>
      <p className="me">Make the coding harder.</p>
      <p className="bot">Swapped task 2 for a debounce + cache problem, Expert level.</p>
    </div>
  </div>
);

const AmcLeft = () => (
  <div className="ui card" data-ui>
    <div className="ui-bar"><strong>Your progress</strong><span className="ui-spacer" /><span className="ui-dim">Mock tests</span></div>
    <div className="ui-chart">
      {[42, 48, 51, 57, 55, 63, 68, 74].map((v, i) => (
        <span key={i} style={{ height: `${v}%` }} className={i === 7 ? "hi" : ""}><i>{v}</i></span>
      ))}
    </div>
    <p className="ui-dim">Mock 8: 74th percentile · weakest area: Number theory</p>
  </div>
);

const AmcRight = () => (
  <div className="ui card" data-ui>
    <div className="ui-bar"><strong>Subscription</strong></div>
    <div className="ui-form">
      <p className="ui-big">Six-month CAT plan</p>
      <p className="ui-dim">Full mocks, sectional tests and reports</p>
      <div className="ui-pay"><span className="on">UPI</span><span>Card</span><span>Netbanking</span></div>
      <span className="ui-btn wide">Pay securely with Razorpay</span>
      <p className="ui-ok-text">Payment verified · access active</p>
    </div>
  </div>
);

const HappilyLeft = () => (
  <div className="ui card narrow" data-ui>
    <div className="ui-bar"><strong>Today</strong><span className="ui-spacer" /><span className="ui-dim">Thu</span></div>
    <Bar label="Steps" value={7840} max={10000} />
    <Bar label="Water" value={6} max={8} tone="b" />
    <Bar label="Sleep" value={7} max={8} tone="c" />
    <Bar label="Mindful min" value={12} max={20} />
    <span className="ui-btn wide">Log a meal</span>
  </div>
);

const HappilyRight = () => (
  <div className="ui card narrow" data-ui>
    <div className="ui-bar"><strong>Sign in</strong></div>
    <div className="ui-form">
      <p className="ui-dim">Enter the code sent to your phone</p>
      <div className="ui-otp"><span>4</span><span>8</span><span>1</span><span>9</span><span className="on" /><span /></div>
      <span className="ui-btn wide">Verify</span>
      <p className="ui-dim">Your health data is encrypted at rest and in transit.</p>
    </div>
  </div>
);

const CredrLeft = () => (
  <div className="ui card" data-ui>
    <div className="ui-bar"><strong>Used scooters near you</strong></div>
    {[
      ["Scooter, 110cc", "2019 · 14,200 km", "Certified"],
      ["Commuter bike, 125cc", "2020 · 9,850 km", "Certified"],
      ["Scooter, 125cc", "2018 · 21,400 km", "Inspected"],
    ].map(([a, b, c]) => (
      <div className="ui-row" key={a + b}>
        <span className="ui-thumb" />
        <span><b>{a}</b><br /><span className="ui-dim">{b}</span></span>
        <span className="ui-spacer" />
        <span className="ui-pill ui-ok">{c}</span>
      </div>
    ))}
  </div>
);

const CredrRight = () => (
  <div className="ui card" data-ui>
    <div className="ui-bar"><strong>Dealer desk</strong><span className="ui-spacer" /><span className="ui-dim">Today</span></div>
    <table className="ui-table">
      <thead><tr><th>Lead</th><th>Stage</th><th>Next step</th></tr></thead>
      <tbody>
        <tr><td>#4812</td><td>Inspection</td><td>Auto-assigned</td></tr>
        <tr className="sel"><td>#4813</td><td>Pricing</td><td>Quote sent</td></tr>
        <tr><td>#4815</td><td>Pickup</td><td>Slot booked</td></tr>
        <tr><td>#4816</td><td>Paperwork</td><td>Docs verified</td></tr>
      </tbody>
    </table>
  </div>
);

const ClnqLeft = () => (
  <div className="ui card narrow" data-ui>
    <div className="ui-bar"><strong>Clinics near you</strong></div>
    {[
      ["Family clinic", "0.8 km · open till 9 pm", "12 min"],
      ["Child care centre", "1.4 km · open now", "20 min"],
      ["General practice", "2.1 km · open till 8 pm", "8 min"],
    ].map(([a, b, c]) => (
      <div className="ui-row" key={a}>
        <span><b>{a}</b><br /><span className="ui-dim">{b}</span></span>
        <span className="ui-spacer" />
        <span className="ui-pill">{c} wait</span>
      </div>
    ))}
  </div>
);

const ClnqRight = () => (
  <div className="ui card narrow" data-ui>
    <div className="ui-bar"><strong>Book appointment</strong></div>
    <p className="ui-dim">Friday</p>
    <div className="ui-slots">
      {["9:00", "9:30", "10:00", "10:30", "11:00", "11:30", "4:00", "4:30", "5:00"].map((t, i) => (
        <span key={t} className={i === 4 ? "on" : i === 1 || i === 6 ? "off" : ""}>{t}</span>
      ))}
    </div>
    <span className="ui-btn wide">Confirm 11:00</span>
  </div>
);

const AcceLeft = () => (
  <div className="ui card dark" data-ui>
    <div className="ui-bar"><strong>Sync events</strong><span className="ui-spacer" /><span className="ui-pill ui-ok">Live</span></div>
    <pre className="ui-log"><code>{`12:04:51.204  crm → erp   order.updated   212 ms  ok
12:04:51.377  erp → crm   invoice.created 188 ms  ok
12:04:51.610  hr  → crm   contact.merged  240 ms  ok
12:04:51.902  crm → erp   order.updated   197 ms  ok
12:04:52.115  erp → wms   stock.adjusted  263 ms  ok
12:04:52.340  crm → erp   order.created   205 ms  ok`}</code></pre>
  </div>
);

const AcceRight = () => (
  <div className="ui card" data-ui>
    <div className="ui-bar"><strong>Sync time per event</strong></div>
    <Bar label="Before" value={3} max={3.2} tone="c" shown="3 s" />
    <Bar label="After" value={0.9} max={3.2} shown="< 1 s" />
    <p className="ui-dim">Per event, across 50,000+ events a day</p>
  </div>
);

export const panes = {
  "assess-pro": [AssessLeft, AssessRight],
  "amc-ladder": [AmcLeft, AmcRight],
  "happily-health": [HappilyLeft, HappilyRight],
  credr: [CredrLeft, CredrRight],
  myclnq: [ClnqLeft, ClnqRight],
  accelecom: [AcceLeft, AcceRight],
};
