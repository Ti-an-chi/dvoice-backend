// index.js
import router from './router.js';
import { serverError } from './utils/response.js';
import { withCors } from './middleware/cors.js';

export default {
  async fetch(request, env, ctx) {
    try {
      const res = await router.fetch(request, env, ctx);
      return withCors(request, res);
    } catch (err) {
      return withCors(request, serverError(err.message));
    }
  },
};