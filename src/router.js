import { Router } from 'itty-router';
import { cors } from './middleware/cors.js';
import { facultyController } from './controllers/faculty.js';
import { resourceController } from './controllers/resource.js';
import { groupController } from './controllers/group.js';
import { newsController } from './controllers/news.js';
import { overviewController } from './controllers/overview.js';
import { serverError } from './utils/response.js';

const router = Router();
router.options('', cors());
router.all('', cors());

// Overview / Public Landing
router.get('/api/public/landing', overviewController.landing); // NEW
router.get('/api/overview', overviewController.summary);

// Faculty
router.get('/api/faculty', facultyController.list);
router.post('/api/faculty', facultyController.create);
router.get('/api/faculty/:id', facultyController.detail);
router.patch('/api/faculty/:id', facultyController.rename);
router.get('/api/faculty/:id/resources', facultyController.listResources);

// Resources (Public & Admin)
router.post('/api/resources/upload-url', resourceController.getUploadUrl);
router.get('/api/resources/:id/file-url', resourceController.fileUrl);
router.get('/api/resources/:id', resourceController.detail);
router.get('/api/resources', resourceController.list);
router.post('/api/resources', resourceController.create);
router.patch('/api/resources/:id', resourceController.update);
router.post('/api/resources/:id/publish', resourceController.publish);
router.post('/api/resources/:id/soft-delete', resourceController.softDelete);
router.post('/api/resources/:id/restore', resourceController.restore);
/*router.post('/api/resources/:id/save', resourceController.save);
router.post('/api/resources/:id/unsave', resourceController.unsave);*/

// Groups
router.get('/api/groups', groupController.list);
router.post('/api/groups', groupController.create);
router.patch('/api/groups/:id', groupController.update);
router.post('/api/groups/:id/soft-delete', groupController.softDelete);
router.post('/api/groups/:id/restore', groupController.restore);

// News
router.get('/api/news', newsController.list);
router.get('/api/news/:id', newsController.detail);
router.post('/api/news', newsController.create);
router.patch('/api/news/:id', newsController.update);
router.post('/api/news/:id/publish', newsController.publish);
router.post('/api/news/:id/soft-delete', newsController.softDelete);
router.post('/api/news/:id/restore', newsController.restore);

// Health
router.get('/api/health', () => new Response(JSON.stringify({ ok: true }), {
  headers: { 'content-type': 'application/json' },
}));

// 404
router.all('*', () => serverError('Route not found'));

export default router;