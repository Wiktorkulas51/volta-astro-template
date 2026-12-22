import fs from 'node:fs';
import path from 'node:path';

const CSS_FILE = path.join(process.cwd(), 'src/styles/fonts.css');
const EXPECTED_CSS = `/* Volta: wąski Barlow Condensed na nagłówki i Onest na treść, oba z pakietów, bez zapytań do sieci. */
@import "@fontsource/barlow-condensed/latin-ext-600.css";
@import "@fontsource/barlow-condensed/latin-ext-700.css";
@import "@fontsource/barlow-condensed/600.css";
@import "@fontsource/barlow-condensed/700.css";
@import "@fontsource-variable/onest";
`;

// Fonts are installed with the project so production builds stay deterministic
// and do not depend on a network request or a mutable external stylesheet.
if (!fs.existsSync(CSS_FILE) || fs.readFileSync(CSS_FILE, 'utf8') !== EXPECTED_CSS) {
  fs.writeFileSync(CSS_FILE, EXPECTED_CSS);
}

console.log('Font setup verified: Barlow Condensed + Onest.');
