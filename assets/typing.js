const heading = document.querySelector('.hero h1');
const motion = window.matchMedia('(prefers-reduced-motion: no-preference)');

if (heading && motion.matches) {
  const output = heading.querySelector('.name-output');
  const name = output.textContent.trim();
  const letters = typeof Intl.Segmenter === 'function'
    ? Array.from(new Intl.Segmenter().segment(name), part => part.segment)
    : Array.from(name);

  if (letters.length) {
    heading.setAttribute('aria-label', name);
    output.setAttribute('aria-hidden', 'true');
    output.textContent = '';
    let index = 0;

    function typeNextLetter() {
      if (!motion.matches) {
        output.textContent = name;
        return;
      }
      output.textContent += letters[index];
      index += 1;
      if (index < letters.length) window.setTimeout(typeNextLetter, 75);
    }

    window.setTimeout(typeNextLetter, 560);
  }
}
