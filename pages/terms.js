import Layout from '../components/Layout';

export default function Terms() {
  return (
    <Layout path="/terms" description="Terms of use and refund policy for Give Quest." title="Terms and Refunds | Give Quest" solid>
      <div className="wrap doc">

      <h1>Terms and Refunds</h1>

      <h2>Terms of use</h2>

      <p>
        By using this website, you agree to use it only for lawful purposes and in a way consistent with the mission of Give Quest.
      </p>

      <p>
        Information on this site is provided for general informational and charitable giving purposes.
      </p>

      <p>
        Give Quest may update this website and these terms from time to time.
      </p>

      <h2 id="refunds">Refunds</h2>

      <p>
        Gifts to Give Quest are generally final, because we pass them on to the causes we support. If something went wrong, we will make it right.
      </p>

      <ol>
        <li>
          <strong>Mistakes.</strong> A duplicate gift, the wrong amount, or a gift you did not mean to make: email <a href="mailto:hello@givequest.org">hello@givequest.org</a> within 60 days and we will refund it.
        </li>
        <li>
          <strong>Monthly and yearly gifts.</strong> You can stop them at any time. We cancel within one business day of your request.
        </li>
        <li>
          <strong>Refunds go back only to the card or bank account the gift came from.</strong> We never refund by cash, check, Zelle, gift card or a different card, for any reason.
        </li>
        <li>
          <strong>After 60 days,</strong> write to us and we will look at your request, but we may already have given the money to a cause.
        </li>
        <li>
          <strong>Tax receipts.</strong> A refunded gift is not tax-deductible. We will send you an updated receipt.
        </li>
        <li>
          <strong>Unauthorized gifts.</strong> A gift made with a stolen card or without the cardholder&apos;s permission is refunded to that card, and we may report it.
        </li>
      </ol>

      <p className="small">Refund policy effective December 22, 2026.</p>

      </div>
    </Layout>
  );
}
