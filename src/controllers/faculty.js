import { FacultyModel, ResourceModel } from '../models/index.js';
import { ok, created, badRequest, notFound } from '../utils/response.js';

export const facultyController = {
  list(request) {
    return ok(FacultyModel.sorted());
  },

  detail(request) {
    const f = FacultyModel.findById(request.params.id);
    if (!f) return notFound('Faculty not found');
    return ok(f);
  },

  create: async (request) => {
    const body = await request.json().catch(() => ({}));
    try {
      const faculty = FacultyModel.create(body);
      return created(faculty);
    } catch (e) {
      return badRequest(e.message);
    }
  },

  rename: async (request) => {
    const f = FacultyModel.findById(request.params.id);
    if (!f) return notFound('Faculty not found');
    const body = await request.json().catch(() => ({}));
    if (!body.name?.trim()) return badRequest('name is required');

    const oldName = f.name;
    FacultyModel.update(f.id, { name: body.name.trim() });
    // Sync resources so ResourceModel.byFaculty(oldName) still resolves correctly.
    for (const r of ResourceModel.byFaculty(oldName)) {
      ResourceModel.update(r.id, { faculty: body.name.trim() });
    }
    return ok(FacultyModel.findById(f.id));
  },

  listResources(request) {
    const f = FacultyModel.findById(request.params.id);
    if (!f) return notFound('Faculty not found');
    const includeDeleted = request.query?.showDeleted === '1';
    let rows = ResourceModel.byFaculty(f.name);
    if (!includeDeleted) rows = rows.filter((r) => r.status !== 'deleted');
    const order = { published: 0, draft: 1, deleted: 2 };
    rows.sort((a, b) => {
      if (order[a.status] !== order[b.status]) return order[a.status] - order[b.status];
      return new Date(b.updated_at) - new Date(a.updated_at);
    });
    return ok(rows);
  },
};
