import { MOCK_RESOURCES } from '../data/seed.js';
import { newId } from '../utils/id.js';

const resourceStore = new Map();
let seeded = false;

function seed() {
  if (seeded) return;
  seeded = true;
  for (const r of MOCK_RESOURCES) {
    resourceStore.set(r.id, {
      ...r,
      status: 'published',
      updated_at: new Date(r.date).toISOString(),
    });
  }
}
seed();

export const ResourceModel = {
  all() {
    return [...resourceStore.values()];
  },

  findById(id) {
    return resourceStore.get(String(id)) || null;
  },

  byFaculty(facultyName) {
    return [...resourceStore.values()].filter((r) => r.faculty === facultyName);
  },

  publishedCount(facultyName) {
    return this.byFaculty(facultyName).filter((r) => r.status === 'published').length;
  },

  create(data) {
    const id = newId();
    const resource = {
      id,
      downloads: 0,
      date: new Date().toISOString().slice(0, 10),
      status: 'published',
      updated_at: new Date().toISOString(),
      ...data,
    };
    resourceStore.set(id, resource);
    return resource;
  },

  update(id, patch) {
    const r = this.findById(id);
    if (!r) return null;
    Object.assign(r, patch, { updated_at: new Date().toISOString() });
    return r;
  },

  softDelete(id) {
    return this.update(id, { status: 'deleted' });
  },

  restore(id) {
    return this.update(id, { status: 'draft' });
  },

  publish(id) {
    return this.update(id, { status: 'published' });
  },
};