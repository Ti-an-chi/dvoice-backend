import { FacultyModel, ResourceModel, GroupModel, NewsModel } from '../models/index.js';
import { ok } from '../utils/response.js';

export const overviewController = {
  // NEW: Dedicated endpoint for the public landing page
  landing() {
    const allResources = ResourceModel.all().filter(r => r.status === 'published');
    
    // 1. Stats
    const total = allResources.length;
    const types = new Set(allResources.map(r => r.type)).size;

    // 2. Faculties (only those that are 'public')
    const faculties = FacultyModel.sorted()
      .filter(f => f.status === 'public')
      .map(f => f.name);

    // 3. Proof strip (top 5 most recent published resources)
    const proof = allResources
      .sort((a, b) => new Date(b.created_at || b.date || 0) - new Date(a.created_at || a.date || 0))
      .slice(0, 5);

    return ok({
      stats: { total, types },
      faculties,
      proof
    });
  },

  // Existing admin dashboard summary
  summary() {
    const faculties = FacultyModel.sorted();
    const all = [
      ...ResourceModel.all().map((r) => ({ ...r, recordType: 'resource', name: r.title })),
      ...NewsModel.all().map((n) => ({ ...n, recordType: 'news', name: n.headline })),
      ...GroupModel.all().map((g) => ({ ...g, recordType: 'group', name: g.name })),
    ]
    .filter((r) => r.status !== 'deleted')
    .sort((a, b) => new Date(b.updated_at || b.date || 0) - new Date(a.updated_at || a.date || 0))
    .slice(0, 8);
    
    return ok({ faculties, recent: all });
  },
};