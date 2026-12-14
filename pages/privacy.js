import Head from 'next/head';
import Footer from '../components/Footer';

export default function Privacy() {
  return (
    <main style={{ fontFamily: 'Arial', padding: '40px', maxWidth: '800px', margin: 'auto', lineHeight: '1.6' }}>
      <Head>
        <title>Privacy Policy | Give Quest</title>
      </Head>

      <h1>Privacy Policy</h1>

      <p>
        GiveQuest respects your privacy. We may collect basic contact and donation information in order to communicate with donors, process contributions, and support our charitable mission.
      </p>

      <p>
        We do not sell personal information. Information collected may be used for donation processing, donor communication, legal compliance, and internal recordkeeping.
      </p>

      <p>
        If you have questions about this policy, please contact us at jason@givequest.org.
      </p>

      <Footer />
    </main>
  );
}
