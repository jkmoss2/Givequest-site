import Email from '../components/Email';
import { useEffect, useState } from 'react';
import Layout from '../components/Layout';

// Public Turnstile site key for givequest.org (the secret key is stored on the Worker).
const TURNSTILE_SITE_KEY = '0x4AAAAAAGv2jOaAuzqQorTw';
const ACTION = 'https://forms.givequest.org/api/lead';

export default function Contact() {
  const [status, setStatus] = useState('');
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    if (q.has('sent')) setStatus('sent');
    else if (q.has('error')) setStatus('error');
    const s = document.createElement('script');
    s.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js';
    s.async = true;
    document.body.appendChild(s);
    return () => s.remove();
  }, []);

  return (
    <Layout path="/contact" description="Volunteer with Give Quest or send us a message." title="Volunteer or Write to Us | Give Quest" solid>
      <div className="wrap doc">
        <h1>Volunteer or write to us</h1>
        {status === 'sent' && <p className="note ok" role="status">Thank you. We got your message and will reply by email.</p>}
        {status === 'error' && <p className="note bad" role="alert">That did not send. Please try again, or email us: <Email />.</p>}
        <form className="contact" method="POST" action={ACTION}>
          <label>Your name<input name="name" type="text" required maxLength={120} autoComplete="name" /></label>
          <label>Your email<input name="email" type="email" required maxLength={200} autoComplete="email" /></label>
          <label>How would you like to help, or what can we answer?<textarea name="message" required rows={6} maxLength={4000} /></label>
          <input type="text" name="website" tabIndex={-1} autoComplete="off" style={{ display: 'none' }} aria-hidden="true" />
          <div className="cf-turnstile" data-sitekey={TURNSTILE_SITE_KEY}></div>
          <button className="btn" type="submit">Send</button>
          <p className="fine">We use your name, email and message only to reply to you about Give Quest. We do not sell your information. A Cloudflare check helps us block spam. <a href="/privacy">Privacy policy</a></p>
        </form>
      </div>
    </Layout>
  );
}
