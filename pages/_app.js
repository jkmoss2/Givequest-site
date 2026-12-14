import { Inter, Libre_Baskerville } from 'next/font/google';
import '../styles/globals.css';

const serif = Libre_Baskerville({ subsets: ['latin'], weight: ['400', '700'] });
const sans = Inter({ subsets: ['latin'] });

export default function App({ Component, pageProps }) {
  return (
    <>
      <style jsx global>{`:root{--serif:${serif.style.fontFamily};--sans:${sans.style.fontFamily}}`}</style>
      <Component {...pageProps} />
    </>
  );
}
