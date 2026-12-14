import Head from 'next/head';
import Footer from '../components/Footer';

export default function Home() {
  return (
    <main style={{ fontFamily: 'Arial', padding: '40px', maxWidth: '800px', margin: 'auto', lineHeight: '1.6' }}>
      <Head>
        <title>Give Quest | 501(c)(3) Nonprofit</title>
      </Head>

      <h1>GiveQuest</h1>

      <p>
        GiveQuest is a 501(c)(3) nonprofit organization committed to directing donations toward charitable causes.
      </p>

      <p>
        100% of your donation is used for charitable purposes—supporting qualified organizations and direct-impact initiatives aligned with our mission.
      </p>

      <p>
        Public donations are used for charitable purposes in alignment with our mission, with a focus on transparency, trust, and meaningful impact.
      </p>

      <h2>Our Mission</h2>
      <p>
        To create a system where impact grows through community engagement, awareness, and meaningful giving.
      </p>

      <h2>About</h2>
      <p>
        Give Quest is an Arizona nonprofit corporation, incorporated in November 2024 and recognized by the IRS as a 501(c)(3) public charity.
      </p>

      <h3>Leadership</h3>
      <p>
        <strong>Jason Moss</strong>, Founder, President and Treasurer, Queen Creek, AZ<br />
        <a href="mailto:jason@givequest.org">jason@givequest.org</a>
      </p>
      <p>
        <strong>Nick Whitney</strong>, Secretary, Henderson, NV
      </p>
      <p>
        <strong>Jarrod Lamb</strong>, Director, Gilbert, AZ
      </p>

      <h3>Our Sponsor</h3>
      <p>
        Give Quest&apos;s overhead is sponsored by Quest Makers, a for-profit company, which also provides services to Give Quest at no charge. Because of that support, 100% of your donation goes to charitable work, whether through the organizations we support or, in time, causes we carry out ourselves. Jason Moss leads both organizations.
      </p>

      <h2>How It Works</h2>
      <p>
       GiveQuest identifies meaningful causes and supports them through direct charitable giving, qualified organizations, and mission-aligned direct-impact initiatives. Our model is designed to maximize transparency and impact—ensuring every dollar contributes to real-world charitable outcomes.
      </p>

      <h2>Donate</h2>
      <p>
        Secure donation options will be available shortly. GiveQuest is currently finalizing payment processing to ensure a safe and transparent donor experience.
      </p>

      <h2>Contact</h2>
      <p>Email: jason@givequest.org</p>

      <Footer />
    </main>
  );
}
