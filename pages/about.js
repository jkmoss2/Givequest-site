import Layout from '../components/Layout';

export default function About() {
  return (
    <Layout path="/about" description="Why Give Quest started, how it is funded, and the people behind it." title="About and Funding | Give Quest" solid>
      <div className="wrap doc">
        <h1>About Give Quest</h1>
        <p>
          Give Quest is an Arizona nonprofit corporation, incorporated in November 2024 and recognized by the IRS as a 501(c)(3) public charity. Our purposes include charitable giving to qualifying organizations and education to the public.
        </p>

        <h2>Why we started</h2>
        <p>
          It started with something simple: we see others and want to help. We wondered whether there are better ways to give, and whether charity can be fun and still make a real difference. Give Quest is our quest to find out, in the open, and to share what we learn along the way.
        </p>

        <h2>Virtues</h2>
        <p>
          We believe in promoting virtues like honesty, integrity, kindness and hope. We think the world needs more of them, and that giving is a good place to practice.
        </p>

        <h2 id="funding">How we are funded</h2>
        <p>
          <strong>Running a charity costs money, but you shouldn&apos;t have to pay for it.</strong>
        </p>
        <p>
          Quest Makers, a separate for-profit company led by our founder, Jason Moss, covers our overhead, staff and business expenses at no charge. We created it so that our overhead is never paid from your donation. So 100% of your donation goes to charitable work.
        </p>

        <h2>A few of the people behind Give Quest</h2>
        <ul className="faces">
          <li>
            <img className="face" src="/people/jason-2.jpg" alt="Jason Moss" />
            <span>Jason Moss, Founder, President and Treasurer, Queen Creek, AZ</span>
          </li>
          <li>
            <img className="face" src="/people/nick.png" alt="Nick Whitney" />
            <span>Nick Whitney, Secretary, Henderson, NV</span>
          </li>
          <li>
            <img className="face" src="/people/jarrod.jpg" alt="Jarrod Lamb" />
            <span>Jarrod Lamb, Director, Gilbert, AZ</span>
          </li>
        </ul>

        <h2>Contact</h2>
        <p><a href="mailto:jason@givequest.org">jason@givequest.org</a></p>
      </div>
    </Layout>
  );
}
