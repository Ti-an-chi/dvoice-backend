import { NewsModel } from '../models/index.js';
import { ok, created, badRequest, notFound } from '../utils/response.js';

export const newsController = {
  list(request) {
    const includeDeleted = request.query?.showDeleted === '1';
    let rows = NewsModel.all();
    if (!includeDeleted) rows = rows.filter((n) => n.status !== 'deleted');
    rows.sort((a, b) => new Date(b.updated_at || b.date || 0) - new Date(a.updated_at || a.date || 0));

    // Public pagination support
    const page = parseInt(request.query?.page, 10) || 1;
    const limit = parseInt(request.query?.limit, 10) || 10;
    const total = rows.length;
    const startIndex = (page - 1) * limit;
    const paginatedRows = rows.slice(startIndex, startIndex + limit);

    return ok({ news: paginatedRows, total });
  },
  detail(request) {
    const n = NewsModel.findById(request.params.id);
    if (!n) return notFound('News item not found');
    return ok(n);
  },
  create: async (request) => {
    const body = await request.json().catch(() => ({}));
    try {
      return created(NewsModel.create(body));
    } catch (e) {
      return badRequest(e.message);
    }
  },
  update: async (request) => {
    const n = NewsModel.findById(request.params.id);
    if (!n) return notFound('News item not found');
    const body = await request.json().catch(() => ({}));
    return ok(NewsModel.update(n.id, body));
  },
  publish: (request) => {
    const n = NewsModel.findById(request.params.id);
    if (!n) return notFound('News item not found');
    return ok(NewsModel.publish(n.id));
  },
  softDelete: (request) => {
    const n = NewsModel.findById(request.params.id);
    if (!n) return notFound('News item not found');
    return ok(NewsModel.softDelete(n.id));
  },
  restore: (request) => {
    const n = NewsModel.findById(request.params.id);
    if (!n) return notFound('News item not found');
    return ok(NewsModel.restore(n.id));
  },
};