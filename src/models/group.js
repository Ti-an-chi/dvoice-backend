import { MOCK_GROUPS } from '../data/seed.js';
import { newId } from '../utils/id.js';

const groupStore = new Map();
MOCK_GROUPS.forEach((g) =>
  groupStore.set(g.id, {
    ...g,
    status: 'live',
    updated_at: new Date(Date.now() - Math.random() * 30 * 86400000).toISOString(),
  })
);

export const GroupModel = {
  all() {
    return [...groupStore.values()];
  },

  findById(id) {
    return groupStore.get(String(id)) || null;
  },

  create(data) {
    if (!data.name?.trim()) throw new Error('name is required');
    if (!data.whatsapp && !data.external) throw new Error('at least one link is required');
    const id = newId();
    const group = {
      id,
      status: 'live',
      updated_at: new Date().toISOString(),
      ...data,
    };
    groupStore.set(id, group);
    return group;
  },

  update(id, patch) {
    const g = this.findById(id);
    if (!g) return null;
    Object.assign(g, patch, { updated_at: new Date().toISOString() });
    return g;
  },

  softDelete(id) { return this.update(id, { status: 'deleted' }); },
  restore(id)   { return this.update(id, { status: 'live' }); },
};