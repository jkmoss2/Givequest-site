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
          <h1>A quest<br />for good.</h1>
          <p>We direct donations to charitable causes and invite our community to take part.</p>
          <a className="btn" href="#how">See how it works</a>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <p>
            Give Quest&apos;s overhead is sponsored by Quest Makers, a for-profit company, which also provides services to Give Quest at no charge. Because of that support, 100% of your donation goes to charitable work, whether through the organizations we support or, in time, causes we carry out ourselves. Jason Moss leads both organizations.
          </p>
        </div>
      </section>

      <section className="block" id="mission">
        <div className="wrap split">
          <div>
            <p className="eyebrow">Our mission</p>
            <h2>Impact that grows when people join in.</h2>
            <p>To create a system where impact grows through community engagement, awareness, and meaningful giving.</p>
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
          <p>Secure donation options will be available shortly. Until then, we would love to hear from you.</p>
          <a className="btn" href="mailto:jason@givequest.org">Email jason@givequest.org</a>
        </div>
      </section>
    </Layout>
  );
}
