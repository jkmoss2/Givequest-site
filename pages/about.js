import Layout from '../components/Layout';

export default function About() {
  return (
    <Layout title="About and Funding | Give Quest" solid>
      <div className="wrap doc">
        <h1>About Give Quest</h1>
        <p>
          Give Quest is an Arizona nonprofit corporation, incorporated in November 2024 and recognized by the IRS as a 501(c)(3) public charity. Our purposes include charitable giving to qualifying organizations and education to the public.
        </p>

        <h2>Why we started</h2>
        <p>
          It started with something simple: we see others and want to help. We wondered whether there are better ways to give, and whether charity can be fun and still make a real difference. Give Quest is our quest to find out, in the open, and to share what we learn along the way.
        </p>

        <h2>Coming: a vote on virtues</h2>
        <p>
          We want the public to help choose the virtues Give Quest stands for. Voting is not open yet.
        </p>

        <h2 id="funding">How we are funded</h2>
        <p>
          <strong>Running a charity costs money, but you shouldn&apos;t have to pay for it.</strong>
        </p>
        <p>
          Quest Makers, a for-profit company, sponsors Give Quest&apos;s overhead and provides services to Give Quest at no charge. Because of that support, 100% of your donation goes to charitable work, whether through the organizations we support or, in time, causes we carry out ourselves.
        </p>
        <p>
          Why a separate company? Some of the work behind a quest, including earning revenue, does not belong inside a charity. Quest Makers carries that side, including staff and business activities, so Give Quest can stay simple and focused on charitable work. Jason Moss, Founder, President and Treasurer of Give Quest, also leads Quest Makers.
        </p>

        <h2>A few of the people behind Give Quest</h2>
        <p>
          Jason Moss, Founder, President and Treasurer, Queen Creek, AZ<br />
          Nick Whitney, Secretary, Henderson, NV<br />
          Jarrod Lamb, Director, Gilbert, AZ
        </p>

        <h2>Contact</h2>
        <p><a href="mailto:jason@givequest.org">jason@givequest.org</a></p>
      </div>
    </Layout>
  );
}
