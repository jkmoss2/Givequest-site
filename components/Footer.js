export default function Footer() {
  return (
    <footer className="foot">
      <div className="wrap">
        <img className="foot-logo" src="/brand/logo-reversed.svg" alt="Give Quest" />
        <p>
          <strong>GIVE QUEST</strong><br />
          501(c)(3) nonprofit, EIN 33-1950737<br />
          85 W Combs Rd, B101 #237, San Tan Valley, AZ 85140<br />
          <a href="mailto:jason@givequest.org">jason@givequest.org</a>
        </p>
        <p>
          <a href="/">Home</a> | <a href="/about">About and funding</a> | <a href="/faq">Questions</a> | <a href="/open">Open</a> | <a href="/measures">What we measure</a> | <a href="/privacy">Privacy Policy</a> | <a href="/terms">Terms of Use</a> | <a href="/refunds">Refund Policy</a>
        </p>
        <p className="small">Photography from Unsplash is illustrative and does not depict Give Quest programs or recipients.</p>
      </div>
    </footer>
  );
}
