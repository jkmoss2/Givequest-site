import Head from 'next/head';
import Footer from './Footer';

export default function Layout({ title, solid, children }) {
  return (
    <>
      <Head>
        <title>{title}</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="description" content="Give Quest is an Arizona 501(c)(3) nonprofit supporting charitable causes and public education." />
      </Head>
      <header className={solid ? 'nav solid' : 'nav'}>
        <div className="wrap">
          <a className="brand" href="/">Give Quest</a>
          <nav>
            <a href="/about">About</a>
            <a href="/#mission">Mission</a>
            <a href="/#how">How it works</a>
            <a href="/#leadership">Leadership</a>
            <a href="/#contact">Contact</a>
          </nav>
        </div>
      </header>
      <main>{children}</main>
      <Footer />
    </>
  );
}
