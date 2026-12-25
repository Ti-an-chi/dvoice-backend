// models/faculty.js
import { MOCK_FACULTIES, MOCK_RESOURCES } from '../data/seed.js';
import { newId } from '../utils/id.js';

const facultyStore = new Map();

function seedFromDatabaseMock() {
  for (const fac of MOCK_FACULTIES) {
    // Count resources that belong to this faculty via the foreign key
    const published = MOCK_RESOURCES.filter(
      (r) => r.facultyId === fac.id && !r.unavailable
    ).length;

    facultyStore.set(fac.id, {
      id: fac.id,
      name: fac.name,
      status: published >= 3 ? 'public' : 'unlisted',
      publishedCount: published,
      studentCount: Math.floor(Math.random() * 500) + 50,
      created_at: new Date().toISOString(),
    });
  }
}

seedFromDatabaseMock();

export const FacultyModel = {
  all() {
    return [...facultyStore.values()];
  },

  findById(id) {
    const faculty = facultyStore.get(String(id));
    console.log('Finding faculty by ID:', id, 'Result:', faculty);
    return faculty || null;
  },

  findByName(name) {
    return [...facultyStore.values()].find((f) => f.name === name) || null;
  },

  create({ name }) {
    if (!name || !name.trim()) throw new Error('name is required');
    if (this.findByName(name.trim())) throw new Error('Faculty already exists');
    
    const faculty = {
      id: newId(),
      name: name.trim(),
      status: 'unlisted',
      publishedCount: 0,
      studentCount: 0,
      created_at: new Date().toISOString(),
    };
    facultyStore.set(faculty.id, faculty);
    return faculty;
  },

  update(id, patch) {
    const f = this.findById(id);
    if (!f) return null;
    Object.assign(f, patch, { updated_at: new Date().toISOString() });
    return f;
  },

  recomputeStatus(facultyId, publishedCount) {
    const f = this.findById(facultyId);
    if (!f) return null;
    f.publishedCount = publishedCount;
    f.status = publishedCount >= 3 ? 'public' : 'unlisted';
    return f;
  },

  sorted() {
    return [...facultyStore.values()].sort((a, b) => {
      if (a.status !== b.status) return a.status === 'unlisted' ? -1 : 1;
      if (a.status === 'unlisted') return a.publishedCount - b.publishedCount;
      return a.name.localeCompare(b.name);
    });
  },
};