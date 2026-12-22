// The refund policy now lives on the Terms and Refunds page.
export async function getServerSideProps() {
  return { redirect: { destination: '/terms#refunds', permanent: true } };
}

export default function Refunds() {
  return null;
}
