import Layout from '../components/Layout';

const img = (id, w) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

const steps = [
  ['photo-1524146128017-b9dd0bfd2778', 'A compass resting on a map', 'Explore', 'We identify meaningful causes and look closely at the organizations serving them.'],
  ['photo-1582213782179-e0d53f98f2ca', 'Hands stacked together', 'Support', 'We support them through direct charitable giving, qualified organizations and direct-impact initiatives.'],
  ['photo-1684403531417-3db3f333b552', 'A group standing on a mountain summit', 'Share', 'We work to show what giving accomplishes, with a focus on transparency and trust.'],
  [null, '', 'Grow', 'We take what we learn and explore deeper.'],
];

export default function Home() {
  return (
    <Layout title="Give Quest | 501(c)(3) Nonprofit">
      <section className="hero">
        <img src={img('photo-1761566704064-796a21037500', 2000)} alt="Hikers on a ridge overlooking misty mountains at sunrise" />
        <div className="wrap">
          <p className="eyebrow">A 501(c)(3) nonprofit</p>
          <h1>What makes<br />a cause great?</h1>
          <p>We are on a quest to find out, to support what we find, and to share what we learn with you.</p>
          <a className="btn" href="#how">See how it works</a>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <h2>100% of your donation goes to charitable work.</h2>
          <p>Running a charity costs money, but you shouldn&apos;t have to pay for it. Our sponsor does. <a href="/about#funding">How we&apos;re funded</a></p>
        </div>
      </section>

      <section className="block" id="mission">
        <div className="wrap split">
          <div>
            <img className="emblem" src="/brand/emblem.svg" alt="" />
            <p className="eyebrow">Our mission</p>
            <h2>To prove that charity can work, can be fun, and can change the world.</h2>
            <p>We are on a quest to do good, to seek out what makes a cause great, and to inspire everyone who joins us to live it.</p>
            <p>Give Quest is an Arizona nonprofit corporation, incorporated in November 2024 and recognized by the IRS as a 501(c)(3) public charity. Our purposes include charitable giving and education to the public.</p>
          </div>
          <div className="photo">
            <img src={img('photo-1729538660620-1691d1a6b434', 1200)} alt="A rock formation in the desert" />
          </div>
        </div>
      </section>

      <section className="block" id="how" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <p className="eyebrow">How it works</p>
          <h2>Explore. Support. Share. Grow.</h2>
          <div className="cards four">
            {steps.map(([id, alt, name, text]) => (
              <div className="card" key={name}>
                <div className="top">{id ? <img src={img(id, 800)} alt={alt} /> : <img className="art" src="/brand/emblem.svg" alt="" />}</div>
                <div className="body"><h3>{name}</h3><p>{text}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="block" style={{ paddingTop: 0 }}>
        <div className="wrap split">
          <div>
            <p className="eyebrow">One quest at a time</p>
            <h2>What makes a cause great?</h2>
            <p>We take on one cause at a time, look hard at who is serving it and how well, and keep learning as we go.</p>
          </div>
          <div>
            <p className="eyebrow">Our promise</p>
            <h2>Good or bad, we will tell you.</h2>
            <p>We will share what we find. We will not claim a result we cannot show the arithmetic for.</p>
          </div>
        </div>
      </section>

      <section className="cta" id="contact">
        <img src={img('photo-1589046207215-b5ee3097bafc', 2000)} alt="" />
        <div className="wrap">
          <h2>Join the quest</h2>
          <p>Secure online giving is coming soon. We are working on the best way to offer it. Until then, we would love to hear from you.</p>
          <p className="actions">
            <span className="btn off" aria-disabled="true">Donate (coming soon)</span>
            <a className="btn" href="https://docs.google.com/forms/d/e/1FAIpQLScSPDd8Ua3kqxOH1heYcM0P1SlyYpPd0h1DoYAvpLhcPilJiQ/viewform" target="_blank" rel="noopener noreferrer">Volunteer with us</a>
            <a className="btn ghost" href="https://docs.google.com/forms/d/e/1FAIpQLScSPDd8Ua3kqxOH1heYcM0P1SlyYpPd0h1DoYAvpLhcPilJiQ/viewform" target="_blank" rel="noopener noreferrer">Write to us</a>
          </p>
        </div>
      </section>
    </Layout>
  );
}
