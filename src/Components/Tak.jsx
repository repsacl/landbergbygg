import * as m from 'motion/react-m';

import { myk } from '../animasjon';

// Møneformen fra logoen. Tegnes fra venstre mot høyre når den dukker opp.
function Tak({ className = '', farge = 'var(--color-kobolt)' }) {
  return (
    <svg viewBox="0 0 44 14" fill="none" aria-hidden="true" className={`block ${className}`}>
      <m.path
        d="M3 12 L22 3 L41 12"
        stroke={farge}
        strokeWidth="4"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.35, ease: myk }}
      />
    </svg>
  );
}

export default Tak;
