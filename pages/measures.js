import Layout from '../components/Layout';
import { Bars } from '../components/Charts';

const NA = '—';

const groups = [
  ['Next up', 'The countdown starts once a date is set.', [
    [NA, 'Next event'],
  ]],
  ['Current cause', 'Our first cause has not been chosen yet.', [
    ['$0', 'Raised for this cause'],
    ['0', 'People who gave'],
    ['$0', 'Largest gift to this cause'],
    ['0', 'Social views'],
    ['0', 'Shares'],
    ['0', 'Volunteers signed up'],
    ['0', 'Volunteer hours'],
    ['0', 'Followers and email sign-ups gained'],
    ['$0', 'Matched gifts'],
    ['0', 'Public givers this month'],
    ['0', 'Watch hours'],
    ['0', 'Hours spent on causes'],
    ['0', 'Referrals brought in'],
    ['0', 'Charities spotlighted'],
  ]],
  ['For anyone watching', 'Where things stand today.', [
    ['$35,000', 'Donations received'],
    ['$35,000', 'Of that, gifts from our board'],
    ['$0', 'Largest donation from the public'],
    ['$0', 'Given to causes'],
    [NA, 'Share passed to charitable work'],
    [NA, 'Cost to run Give Quest (paid by our sponsor)'],
    [NA, 'Days money waits before reaching a cause'],
    ['3', 'Donors'],
    ['0', 'Causes supported'],
    ['0', 'Volunteer hours logged'],
    ['0', 'Grants that fell short'],
  ]],
  ['Staying a sound charity', 'What we watch to keep faith with the rules.', [
    ['0%', 'Public support ratio'],
    ['100%', 'Share from our largest donor'],
    [NA, 'Yearly receipts'],
    [NA, 'Donations by state'],
    [NA, 'Give Quest expenses'],
  ]],
  ['Doing the job', 'What tells us whether we are doing any good.', [
    [NA, 'Giving that would not otherwise have happened'],
    [NA, 'Donors who give again'],
    [NA, 'Share that reaches programs'],
    [NA, 'Days to make a grant'],
    ['0', 'Causes reviewed and recorded'],
    ['0', 'Grants across our kinds of causes'],
  ]],
  ['For givers', 'An example of what you will see about your own giving.', [
    ['$0', 'You have given'],
    ['0', 'Causes your gifts reached'],
    ['0', 'Your volunteer hours'],
    ['0', 'Referrals and matches you brought'],
    [NA, 'What the cause says it accomplished'],
  ]],
];

export default function Measures() {
  return (
    <Layout title="What We Measure | Give Quest" path="/measures" description="The measures Give Quest plans to track and share.">
      <div className="wrap doc">
        <h1>What we measure</h1>
        <blockquote className="saying">“A stat that is measured is a stat that improves.”</blockquote>
        <p>We are just getting started. A dash means we do not have that number yet.</p>
        {groups.map(([title, intro, items]) => (
          <section key={title}>
            <h2>{title}</h2>
            <p>{intro}</p>
            {title === 'Current cause' && (
              <div className="goal">
                <span>Next grant: goal not set yet</span>
                <div className="bar" role="progressbar" aria-label="Progress toward the next grant" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><i style={{ width: '0%' }} /></div>
              </div>
            )}
            <div className="tiles">
              {items.map(([value, label]) => (
                <div className="tile" key={label}><strong>{value}</strong><span>{label}</span></div>
              ))}
            </div>
            {title === 'Current cause' && (
              <div className="report">
                <h3>What this cause reports</h3>
                <dl>
                  <div><dt>What is counted</dt><dd>{NA}</dd></div>
                  <div><dt>Result so far</dt><dd>{NA}</dd></div>
                  <div><dt>Cost for each one</dt><dd>{NA}</dd></div>
                  <div><dt>Reported by, and when</dt><dd>{NA}</dd></div>
                  <div><dt>Measured or estimated</dt><dd>{NA}</dd></div>
                </dl>
                <p className="note">These results belong to the charity that does the work. We repeat them with their source.</p>
              </div>
            )}
          </section>
        ))}
        <h2>Charts</h2>
        <div className="charts">
          <Bars title="Money in and money out" money rows={[['Donations received', 35000], ['Given to causes', 0]]} />
          <Bars title="Where donations came from" money rows={[['Board members', 35000], ['Quest Makers', 0], ['Public', 0]]} />
          <Bars title="Grants by cause group" money rows={[['Life-saving', 0], ['Family', 0], ['Cultural', 0]]} note="No grants yet." />
        </div>
        <p>Trend charts will appear once we have a few months of numbers.</p>
        <h2>Are we missing a metric that is important to track?</h2>
        <p><a href="mailto:jason@givequest.org?subject=A%20metric%20you%20should%20track">Tell us what it is.</a></p>
      </div>
    </Layout>
  );
}
