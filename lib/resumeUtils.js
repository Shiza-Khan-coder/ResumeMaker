// Small helpers used by templates, forms and storage.
export function lines(text) {
  return String(text || '')
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean);
}
// "a | b | c" lines become [["a","b","c"], ...]
export function rows(text) {
  return lines(text).map((l) => l.split('|').map((p) => p.trim()));
}
export function splitList(text) {
  return String(text || '')
    .split(',')
    .map((x) => x.trim())
    .filter(Boolean);
}
export function clone(obj) {
  return JSON.parse(JSON.stringify(obj));
}
export function moveItem(arr, index, direction) {
  const target = index + direction;
  if (target < 0 || target >= arr.length) return arr;
  const copy = [...arr];
  [copy[index], copy[target]] = [copy[target], copy[index]];
  return copy;
}
export function initials(name) {
  return String(name || '')
    .split(' ')
    .map((w) => w[0] || '')
    .join('')
    .slice(0, 2);
}
