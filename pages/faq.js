import Head from 'next/head';
import Layout from '../components/Layout';

const faqs = [
  ['Is Give Quest a real 501(c)(3)?', 'Yes. Give Quest is an Arizona nonprofit corporation, incorporated in November 2024 and recognized by the IRS as a 501(c)(3) public charity. Our EIN is 33-1950737.'],
  ['What does Give Quest do?', 'We explore what makes a cause great, support what we find, share what we learn and grow from it. Our purposes include charitable giving and education to the public.'],
  ['How much of my donation goes to the cause?', '100% of your donation goes to charitable work.'],
  ['Who pays the overhead?', 'Quest Makers, a separate for-profit company led by our founder, Jason Moss, covers our overhead, staff and business expenses at no charge. We created it so that our overhead is never paid from your donation.'],
  ['Can I donate online?', 'Not yet. Secure online giving is coming soon.'],
  ['Are donations tax deductible?', 'Gifts to a 501(c)(3) public charity are generally tax deductible. Ask your tax advisor about your own situation.'],
  ['How can I volunteer or get in touch?', 'Use the form on our contact page, givequest.org/contact.'],
  ['Where is Give Quest?', 'Our mailing address is 85 W Combs Rd, B101 #237, San Tan Valley, AZ 85140.'],
];

const data = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
};

export default function Faq() {
  return (
    <Layout title="Questions and Answers | Give Quest" path="/faq" description="Is Give Quest a 501(c)(3), where donations go, who pays overhead, and how to get involved.">
      <Head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
      </Head>
      <div className="wrap doc">
        <h1>Questions and answers</h1>
        {faqs.map(([q, a]) => (
          <section key={q}>
            <h2>{q}</h2>
            <p>{a}</p>
          </section>
        ))}
      </div>
    </Layout>
  );
}
