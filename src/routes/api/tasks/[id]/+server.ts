import type { RequestHandler } from '@sveltejs/kit';
import { tasks } from '$lib/server/db/schema';
import { db } from '$lib/server/db';
import { eq } from 'drizzle-orm';

export const PATCH: RequestHandler = async ({ params, request }) => {
  if (!tasks.id || !params.id) {
    return new Response('任务修改失败，找不到任务', { status: 400 });
  }
  const body = await request.json();
  const [updated] = await db
    .update(tasks)
    .set({
      ...body
    })
    .where(eq(tasks.id, params.id))
    .returning();

  return new Response(JSON.stringify(updated), {
    headers: {
      'Content-Type': 'application/json'
    }
  });
};

export const DELETE: RequestHandler = async ({ params }) => {
  if (!params.id) return new Response('任务删除失败，找不到对应任务', { status: 400 });
  await db.delete(tasks).where(eq(tasks.id, params.id));
  return new Response('任务删除成功', { status: 204 });
};
