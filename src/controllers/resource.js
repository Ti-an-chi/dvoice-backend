import { FacultyModel, ResourceModel } from '../models/index.js';
import { ok, created, badRequest, notFound, conflict } from '../utils/response.js';
import { generateUploadUrl, generateDownloadUrl } from '../data/storage.js';
import { randomUUID } from 'node:crypto';

const MIN_PUBLISHED = 3;

function checkFloorAfterChange(resource, newFacultyName) {
  if (resource.status !== 'published') return true;
  const remaining = ResourceModel.byFaculty(resource.faculty).filter(
    (r) => r.id !== resource.id && r.status === 'published'
  ).length;
  return remaining >= MIN_PUBLISHED;
}

export const resourceController = {
  // NEW: Public list with server-side filtering and pagination
  list(request) {
    const query = request.query || {};
    let resources = ResourceModel.all().filter(r => r.status === 'published');

    // 1. Search
    if (query.q) {
      const q = query.q.toLowerCase();
      resources = resources.filter(r => 
        r.title.toLowerCase().includes(q) ||
        r.code.toLowerCase().includes(q) ||
        r.courseTitle.toLowerCase().includes(q) ||
        (r.contributor && r.contributor.toLowerCase().includes(q))
      );
    }

    // 2. Filters (comma-separated in query string, e.g., ?faculty=Science,Arts)
    if (query.faculty) {
      const faculties = query.faculty.split(',');
      resources = resources.filter(r => faculties.includes(r.faculty));
    }
    if (query.level) {
      const levels = query.level.split(',');
      resources = resources.filter(r => levels.includes(r.level));
    }
    if (query.type) {
      const types = query.type.split(',');
      resources = resources.filter(r => types.includes(r.type));
    }
    if (query.format) {
      const formats = query.format.split(',');
      resources = resources.filter(r => formats.includes(r.format));
    }

    const total = resources.length;

    // 3. Pagination
    const page = parseInt(query.page, 10) || 1;
    const limit = parseInt(query.limit, 10) || 12;
    const startIndex = (page - 1) * limit;
    const paginatedResources = resources.slice(startIndex, startIndex + limit);

    return ok({ resources: paginatedResources, total });
  },

  // NEW: Public detail view
  detail(request) {
    const r = ResourceModel.findById(request.params.id);
    if (!r || r.status === 'deleted') return notFound('Resource not found');
    return ok(r);
  },

  // --- Existing Admin Methods Below ---
  
  // Returns a presigned PUT URL so the browser can upload directly to B2.
  // The client then sends { key, contentType } back when creating the resource.
  getUploadUrl: async (request, env) => {
    const body = await request.json().catch(() => ({}));
    const { filename, contentType, folder } = body;
  
    if (!filename || typeof filename !== 'string') {
      return badRequest('filename is required');
    }
    if (!contentType || typeof contentType !== 'string') {
      return badRequest('contentType is required');
    }
  
    // Basic allow-list — tighten later.
    const allowed = [
      'application/pdf',
      'application/zip',
      'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      'application/vnd.ms-powerpoint',
      'application/vnd.openxmlformats-officedocument.presentationml.presentation',
      'image/png',
      'image/jpeg',
    ];
    if (!allowed.includes(contentType)) {
      return badRequest(`Unsupported content type: ${contentType}`);
    }
  
    // Sanitize filename, generate a collision-proof key.
    const safeName = filename
      .replace(/[^\w.\- ]+/g, '_')
      .replace(/\s+/g, '_')
      .slice(0, 120);
  
    const prefix = (folder || 'resources').replace(/[^\w\-/]+/g, '');
    const key = `${prefix}/${randomUUID()}-${safeName}`;
  
    try {
      const url = await generateUploadUrl(env, { key, contentType, expiresIn: 900 });
      return ok({ uploadUrl: url, key, contentType, expiresIn: 900 });
    } catch (e) {
      return badRequest(e.message);
    }
  },

  // Mints a fresh presigned download URL on demand.
  // Frontend calls this on click, not on page load.
  fileUrl: async (request, env) => {
    const resource = ResourceModel.findById(request.params.id);
    if (!resource || resource.status === 'deleted') {
      return notFound('Resource not found');
    }
    if (!resource.fileKey) {
      return badRequest('This resource has no file attached');
    }
  
    // Optional override, capped at 7 days. Default 1h.
    const expiresIn = Math.min(
      Math.max(parseInt(request.query?.expiresIn, 10) || 3600, 60),
      604800
    );
  
    try {
      const url = await generateDownloadUrl(env, {
        key: resource.fileKey,
        expiresIn,
        fileName: resource.fileName || undefined,
        contentType: resource.fileContentType || undefined,
      });
      return ok({ url, expiresIn });
    } catch (e) {
      return badRequest(e.message);
    }
  },
  
  create: async (request) => {
    const body = await request.json().catch(() => ({}));
    for (const field of ['title', 'code', 'courseTitle', 'facultyId']) {
      if (!body[field]) return badRequest(`${field} is required`);
    }
    console.log('Creating resource for faculty:', body.facultyId);
    const faculty = FacultyModel.findById(body.facultyId);
    if (!faculty) return badRequest('Unknown faculty');
  
    // File fields — optional for now, tighten later.
    const fileKey = typeof body.fileKey === 'string' ? body.fileKey.trim() : null;
    if (fileKey && (fileKey.startsWith('/') || fileKey.includes('..'))) {
      return badRequest('Invalid fileKey');
    }
  
    try {
      const resource = ResourceModel.create({
        ...body,
        faculty: faculty.name,
        fileKey,
        fileName: body.fileName || null,
        fileSize: body.fileSize ?? null,
        fileContentType: body.fileContentType || null,
      });
      syncFacultyCounts(faculty.name);
      return created(resource);
    } catch (e) {
      return badRequest(e.message);
    }
  },
  update: async (request) => {
    const resource = ResourceModel.findById(request.params.id);
    if (!resource) return notFound('Resource not found');
    const body = await request.json().catch(() => ({}));
    const movingFaculty = body.faculty && body.faculty !== resource.faculty;
    if (movingFaculty && !checkFloorAfterChange(resource, body.faculty)) {
      return conflict(`Moving this resource would leave ${resource.faculty} below ${MIN_PUBLISHED} published resources.`);
    }
    const oldFaculty = resource.faculty;
    const updated = ResourceModel.update(resource.id, body);
    syncFacultyCounts(oldFaculty);
    if (updated.faculty !== oldFaculty) syncFacultyCounts(updated.faculty);
    return ok(updated);
  },
  publish: (request) => {
    const r = ResourceModel.findById(request.params.id);
    if (!r) return notFound('Resource not found');
    const updated = ResourceModel.publish(r.id);
    syncFacultyCounts(updated.faculty);
    return ok(updated);
  },
  softDelete: (request) => {
    const r = ResourceModel.findById(request.params.id);
    if (!r) return notFound('Resource not found');
    if (!checkFloorAfterChange(r, null)) {
      return conflict(`Deleting this would leave ${r.faculty} below ${MIN_PUBLISHED} published resources.`);
    }
    const updated = ResourceModel.softDelete(r.id);
    syncFacultyCounts(updated.faculty);
    return ok(updated);
  },
  restore: (request) => {
    const r = ResourceModel.findById(request.params.id);
    if (!r) return notFound('Resource not found');
    return ok(ResourceModel.restore(r.id));
  },
};

function syncFacultyCounts(facultyName) {
  const faculty = FacultyModel.findByName(facultyName);
  if (!faculty) return;
  FacultyModel.recomputeStatus(faculty.id, ResourceModel.publishedCount(facultyName));
}