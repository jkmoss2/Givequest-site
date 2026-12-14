import Layout from '../components/Layout';

const stats = [
  ['IRS status', '501(c)(3) public charity'],
  ['Overhead', 'Covered by Quest Makers at no charge'],
  ['Startup donations from our board', '$35,000'],
  ['Given to causes so far', '$0'],
];

const timeline = [
  ['Along the way', 'Low overhead is not the same as high impact', 'Efficiency is a floor: money should not leak, sit idle or serve insiders. Above that floor, what matters is what the work accomplishes.'],
  ['Along the way', 'Charity is missing a feedback loop', 'The person who pays is usually not the person who receives, so donors rarely find out what worked.'],
  ['Since then', 'The answer: Give Quest and Quest Makers', 'We formed Give Quest as a charity, incorporated in November 2024, and Quest Makers as a separate for-profit company that carries our overhead.'],
  ['2024', 'Back to the drawing board', 'We tried to launch Give Quest and discovered the restrictions and problems with our charitable model. We had to start over on the design, to be IRS compliant while staying true to our mission.'],
];

export default function Open() {
  return (
    <Layout title="Open | Give Quest" path="/open" description="Give Quest's numbers and what we have learned, shared openly.">
      <div className="wrap doc">
        <h1>Open</h1>
        <p>We want you to see how we are doing and what we are learning, good or bad.</p>
        <h2>Our promises</h2>
        <ul>
          <li>100% of your donation goes to charitable work.</li>
          <li>Our overhead is never paid from your donation.</li>
          <li>Good or bad, we will tell you.</li>
          <li>We will not claim a result we cannot show the arithmetic for.</li>
        </ul>
        <h2>Our numbers</h2>
        <dl className="stats">
          {stats.map(([k, v]) => (
            <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
          ))}
        </dl>
        <p>We are just getting started. Each grant will be listed here.</p>
        <p><a href="/measures">See what we measure</a></p>
        <h2>What we have learned</h2>
        <p>We will add more lessons here as we go.</p>
        <ol className="timeline">
          {timeline.map(([when, what, text]) => (
            <li key={what}>
              <p className="eyebrow">{when}</p>
              <h3>{what}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </Layout>
  );
}
