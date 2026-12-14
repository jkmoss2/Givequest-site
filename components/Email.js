import { useState } from 'react';

// The address is stored encoded and only assembled after a click, so it is not in the page source.
const ENCODED = 'amFzb25AZ2l2ZXF1ZXN0Lm9yZw==';

export default function Email({ label = 'Show email', subject }) {
  const [address, setAddress] = useState('');
  if (address) {
    const href = 'mailto:' + address + (subject ? '?subject=' + encodeURIComponent(subject) : '');
    return <a href={href}>{address}</a>;
  }
  return <button type="button" className="reveal" onClick={() => setAddress(window.atob(ENCODED))}>{label}</button>;
}
