import { MOCK_NEWS } from '../data/seed.js';
import { newId } from '../utils/id.js';

const newsStore = new Map();
MOCK_NEWS.forEach((n) =>
  newsStore.set(n.id, {
    ...n,
    status: 'published',
    updated_at: new Date(n.date).toISOString(),
  })
);

export const NewsModel = {
  all() {
    return [...newsStore.values()];
  },

  findById(id) {
    return newsStore.get(String(id)) || null;
  },

  create(data) {
    if (!data.headline?.trim()) throw new Error('headline is required');
    if (!Array.isArray(data.body) || !data.body.length) throw new Error('body is required');
    const id = newId();
    const item = {
      id,
      excerpt: data.body[0]?.slice(0, 100) + '...' || '',
      image: data.image || null,
      imageAlt: data.imageAlt || '',
      source: data.source || null,
      date: new Date().toISOString().slice(0, 10),
      status: 'published',
      updated_at: new Date().toISOString(),
      ...data,
    };
    newsStore.set(id, item);
    return item;
  },

  update(id, patch) {
    const n = this.findById(id);
    if (!n) return null;
    Object.assign(n, patch, { updated_at: new Date().toISOString() });
    return n;
  },

  softDelete(id) { return this.update(id, { status: 'deleted' }); },
  restore(id)   { return this.update(id, { status: 'draft' }); },
  publish(id)   { return this.update(id, { status: 'published' }); },
};