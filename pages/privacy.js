import Email from '../components/Email';
import Layout from '../components/Layout';

export default function Privacy() {
  return (
    <Layout path="/privacy" description="How Give Quest handles your information." title="Privacy Policy | Give Quest" solid>
      <div className="wrap doc">

      <h1>Privacy Policy</h1>

      <p>
        Give Quest respects your privacy. We may collect basic contact and donation information in order to communicate with donors and volunteers, answer messages, process contributions, and support our charitable mission.
      </p>

      <p>
        We do not sell personal information. Information collected may be used for donation processing, donor and volunteer communication, blocking spam on our contact form (through Cloudflare), legal compliance, and internal recordkeeping.
      </p>

      <p>
        If you have questions about this policy, please use our <a href="/contact">contact form</a> or email us: <Email />.
      </p>

      </div>
    </Layout>
  );
}
