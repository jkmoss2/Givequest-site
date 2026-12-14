import Layout from '../components/Layout';

export default function About() {
  return (
    <Layout title="About and Funding | Give Quest" solid>
      <div className="wrap doc">
        <h1>About Give Quest</h1>
        <p>
          Give Quest is an Arizona nonprofit corporation, incorporated in November 2024 and recognized by the IRS as a 501(c)(3) public charity. Our purposes include charitable giving to qualifying organizations and education to the public.
        </p>

        <h2 id="funding">How we are funded</h2>
        <p>
          Quest Makers, a for-profit company, sponsors Give Quest&apos;s overhead and provides services to Give Quest at no charge. Because of that support, 100% of your donation goes to charitable work, whether through the organizations we support or, in time, causes we carry out ourselves.
        </p>

        <h2>Related organization</h2>
        <p>
          Jason Moss, Founder, President and Treasurer of Give Quest, also leads Quest Makers. The two are separate organizations.
        </p>

        <h2>Board and officers</h2>
        <p>
          Jason Moss, Founder, President and Treasurer<br />
          Nick Whitney, Secretary<br />
          Jarrod Lamb, Director
        </p>

        <h2>Contact</h2>
        <p><a href="mailto:jason@givequest.org">jason@givequest.org</a></p>
      </div>
    </Layout>
  );
}
