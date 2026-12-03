// A tiny HTML templating kit. Every value interpolated into html`` is escaped,
// unless it is itself the result of html`` or raw(). Arrays are joined.
// false, null and undefined render as nothing, so `${cond && html`...`}` works.

const RAW = Symbol('raw');

export function raw(markup) {
  return { [RAW]: String(markup) };
}

export function esc(value) {
  return String(value).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
}

function piece(value) {
  if (value == null || value === false || value === true) return '';
  if (Array.isArray(value)) return value.map(piece).join('');
  if (typeof value === 'object' && RAW in value) return value[RAW];
  return esc(value);
}

export function html(strings, ...values) {
  let out = strings[0];
  values.forEach((value, i) => {
    out += piece(value) + strings[i + 1];
  });
  return raw(out);
}

export function render(fragment) {
  return piece(fragment);
}

// Text with a line break per array item, for addresses and short lists.
export function lines(items) {
  return items.map((item, i) => html`${i ? raw('<br>') : ''}${item}`);
}
