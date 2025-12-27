
import { z } from 'zod';
import { insertUserSchema, insertCourseSchema } from './schema';

export const api = {
  auth: {
    register: {
      method: 'POST' as const,
      path: '/api/register',
      input: insertUserSchema,
      responses: {
        201: z.object({ id: z.number(), username: z.string() }),
        400: z.object({ message: z.string() }),
      },
    },
    login: {
      method: 'POST' as const,
      path: '/api/login',
      input: z.object({ username: z.string(), password: z.string() }),
      responses: {
        200: z.object({ id: z.number(), username: z.string() }),
        401: z.object({ message: z.string() }),
      },
    },
    logout: {
      method: 'POST' as const,
      path: '/api/logout',
      responses: {
        200: z.void(),
      },
    },
    user: {
      method: 'GET' as const,
      path: '/api/user',
      responses: {
        200: z.object({ id: z.number(), username: z.string() }).nullable(),
      },
    },
  },
  courses: {
    list: {
      method: 'GET' as const,
      path: '/api/courses',
      input: z.object({ category: z.string().optional() }).optional(),
      responses: {
        200: z.array(z.any()), // Frontend will infer type from schema
      },
    },
    get: {
      method: 'GET' as const,
      path: '/api/courses/:id',
      responses: {
        200: z.any(),
        404: z.object({ message: z.string() }),
      },
    },
    enroll: {
      method: 'POST' as const,
      path: '/api/courses/:id/enroll',
      responses: {
        200: z.object({ success: z.boolean() }),
        401: z.object({ message: z.string() }),
        404: z.object({ message: z.string() }),
      },
    },
    myCourses: {
      method: 'GET' as const,
      path: '/api/my-courses',
      responses: {
        200: z.array(z.any()),
      },
    },
  },
};

export function buildUrl(path: string, params?: Record<string, string | number>): string {
  let url = path;
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (url.includes(`:${key}`)) {
        url = url.replace(`:${key}`, String(value));
      }
    });
  }
  return url;
}
