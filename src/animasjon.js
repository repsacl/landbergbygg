// Felles innstillinger for animasjonene, så hele siden beveger seg likt

export const myk = [0.22, 1, 0.36, 1];

// Når siden åpnes
export const tonInn = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.45, ease: myk },
};

// Når elementet rulles inn i bildet
export const visVedRulling = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.55, ease: myk },
};
