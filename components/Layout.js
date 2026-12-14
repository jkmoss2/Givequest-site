import Head from 'next/head';
import Footer from './Footer';

const site = 'https://www.givequest.org';
const org = {
  '@context': 'https://schema.org',
  '@type': 'NGO',
  name: 'Give Quest',
  legalName: 'GIVE QUEST',
  url: site,
  logo: `${site}/brand/share.png`,
  email: 'jason@givequest.org',
  taxID: '33-1950737',
  nonprofitStatus: 'https://schema.org/Nonprofit501c3',
  foundingDate: '2024-11',
  founder: { '@type': 'Person', name: 'Jason Moss' },
  address: {
    '@type': 'PostalAddress',
    streetAddress: '85 W Combs Rd, B101 #237',
    addressLocality: 'San Tan Valley',
    addressRegion: 'AZ',
    postalCode: '85140',
    addressCountry: 'US',
  },
};

export default function Layout({ title, path = '/', description = 'Give Quest is an Arizona 501(c)(3) nonprofit supporting charitable causes and public education.', children }) {
  return (
    <>
      <Head>
        <title>{title}</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="description" content={description} />
        <link rel="canonical" href={site + path} />
        <meta property="og:description" content={description} />
        <meta property="og:url" content={site + path} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(org) }} />
        <link rel="icon" href="/favicon.ico" sizes="48x48" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32.png" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <meta property="og:title" content={title} />
        <meta property="og:image" content="https://www.givequest.org/brand/share.png" />
      </Head>
      <header className="nav">
        <div className="wrap">
          <a className="brand" href="/"><img src="/brand/logo.svg" alt="Give Quest" width="1170" height="360" /></a>
          <nav>
            <a href="/about">About</a>
            <a href="/#mission">Mission</a>
            <a href="/#how">How it works</a>
            <a href="/faq">Questions</a>
            <a href="/open">Open</a>
            <a href="/#contact">Contact</a>
          </nav>
        </div>
      </header>
      <main>{children}</main>
      <Footer />
    </>
  );
}
