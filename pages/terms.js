import Head from 'next/head';
import Footer from '../components/Footer';

export default function Terms() {
  return (
    <main style={{ fontFamily: 'Arial', padding: '40px', maxWidth: '800px', margin: 'auto', lineHeight: '1.6' }}>
      <Head>
        <title>Terms of Use | Give Quest</title>
      </Head>

      <h1>Terms of Use</h1>

      <p>
        By using this website, you agree to use it only for lawful purposes and in a way consistent with the mission of GiveQuest.
      </p>

      <p>
        Information on this site is provided for general informational and charitable giving purposes. Donations are generally non-refundable, but requests made in error may be reviewed on a case-by-case basis.
      </p>

      <p>
        GiveQuest may update this website and these terms from time to time.
      </p>

      <Footer />
    </main>
  );
}
