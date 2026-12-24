import { GroupModel } from '../models/index.js';
import { ok, created, badRequest, notFound } from '../utils/response.js';

export const groupController = {
  list(request) {
    const includeDeleted = request.query?.showDeleted === '1';
    let rows = GroupModel.all();
    if (!includeDeleted) rows = rows.filter((g) => g.status !== 'deleted');
    rows.sort((a, b) => a.name.localeCompare(b.name));
    
    // Wrapped for consistency with /api/resources and /api/news
    return ok({ groups: rows }); 
  },
  create: async (request) => {
    const body = await request.json().catch(() => ({}));
    try {
      return created(GroupModel.create(body));
    } catch (e) {
      return badRequest(e.message);
    }
  },
  update: async (request) => {
    const g = GroupModel.findById(request.params.id);
    if (!g) return notFound('Group not found');
    const body = await request.json().catch(() => ({}));
    if (body.whatsapp !== undefined || body.external !== undefined) {
      const wa = body.whatsapp ?? g.whatsapp;
      const ext = body.external ?? g.external;
      if (!wa && !ext) return badRequest('at least one link is required');
    }
    return ok(GroupModel.update(g.id, body));
  },
  softDelete: (request) => {
    const g = GroupModel.findById(request.params.id);
    if (!g) return notFound('Group not found');
    return ok(GroupModel.softDelete(g.id));
  },
  restore: (request) => {
    const g = GroupModel.findById(request.params.id);
    if (!g) return notFound('Group not found');
    return ok(GroupModel.restore(g.id));
  },
};