// Smaller CSS and JavaScript for visitors, readable source for us. Deliberately
// simple: it takes out comments and spaces, and never rewrites code.

// Quoted text is matched first, so nothing inside quotes is touched.
export function minifyCss(css) {
  return css
    .replace(/("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')|\/\*[\s\S]*?\*\//g, (m, quoted) => quoted || ' ')
    .replace(/("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')|\s*([{};,])\s*|(:)\s+|\s+/g, (m, quoted, mark, colon) => quoted || mark || colon || ' ')
    .replace(/;}/g, '}')
    .trim();
}

// Whole-line comments and indentation only; line breaks stay, so the code means
// the same. Scripts here must not use multi-line template literals.
export function minifyJs(js) {
  const small = js.split('\n').map((line) => line.trim()).filter((line) => line && !line.startsWith('//')).join('\n') + '\n';
  if (small.includes('`')) throw new Error('minifyJs: a template literal could lose its indentation');
  return small;
}
