// utils/id.js
export function newId() {
  return crypto.randomUUID();
}
export function nextId(items) {
  return items.length ? Math.max(...items.map(i => Number(i.id) || 0)) + 1 : 1;
}