import Layout from '../components/Layout';

const img = (id, w) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

const steps = [
  ['photo-1524146128017-b9dd0bfd2778', 'A compass resting on a map', 'Discover', 'We identify meaningful causes and look closely at the organizations serving them.'],
  ['photo-1582213782179-e0d53f98f2ca', 'Hands stacked together', 'Give', 'We support them through direct charitable giving, qualified organizations and direct-impact initiatives.'],
  ['photo-1684403531417-3db3f333b552', 'A group standing on a mountain summit', 'Share', 'We work to show what giving accomplishes, with a focus on transparency and trust.'],
];

const people = [
  ['JM', 'Jason Moss', 'Founder, President and Treasurer', 'Queen Creek, AZ'],
  ['NW', 'Nick Whitney', 'Secretary', 'Henderson, NV'],
  ['JL', 'Jarrod Lamb', 'Director', 'Gilbert, AZ'],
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
          <p>Our sponsor pays our overhead, so not one donated dollar does. <a href="/about#funding">How we&apos;re funded</a></p>
        </div>
      </section>

      <section className="block" id="mission">
        <div className="wrap split">
          <div>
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
          <h2>Discover. Give. Share.</h2>
          <div className="cards">
            {steps.map(([id, alt, name, text]) => (
              <div className="card" key={name}>
                <div className="top"><img src={img(id, 800)} alt={alt} /></div>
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
            <p>We take on one cause at a time, look hard at who is serving it and how well, and give each quest a finish line.</p>
          </div>
          <div>
            <p className="eyebrow">Our promise</p>
            <h2>Good or bad, we will tell you.</h2>
            <p>We will share what we find. We will not claim a result we cannot show the arithmetic for. And we will say plainly who pays our bills.</p>
          </div>
        </div>
      </section>

      <section className="block people" id="leadership" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <p className="eyebrow">Leadership</p>
          <h2>The people behind Give Quest</h2>
          <div className="cards">
            {people.map(([initials, name, role, city]) => (
              <div className="card" key={name}>
                <div className="avatar" aria-hidden="true">{initials}</div>
                <h3>{name}</h3>
                <p>{role}<br />{city}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="cta" id="contact">
        <img src={img('photo-1589046207215-b5ee3097bafc', 2000)} alt="" />
        <div className="wrap">
          <h2>Join the quest</h2>
          <p>Secure online giving is coming soon. We are working on a way to offer it with minimal fees, on a system Give Quest controls. Until then, we would love to hear from you.</p>
          <p className="actions">
            <span className="btn off" aria-disabled="true">Donate (coming soon)</span>
            <a className="btn" href="mailto:jason@givequest.org?subject=Volunteering%20with%20Give%20Quest">Volunteer with us</a>
            <a className="btn ghost" href="mailto:jason@givequest.org">Email us</a>
          </p>
        </div>
      </section>
    </Layout>
  );
}
