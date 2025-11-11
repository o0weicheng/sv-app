import { type RequestHandler } from '@sveltejs/kit';
import { db } from '$lib/server/db';
import { tasks } from '$lib/server/db/schema';
import { eq } from 'drizzle-orm';
import type { TaskGroups } from '$lib/types/task';

export const GET: RequestHandler = async () => {
  const allTasks = await db.select().from(tasks).orderBy(tasks.createAt);

  const grouped: TaskGroups = {
    active: [] as typeof allTasks,
    in_progress: [] as typeof allTasks,
    done: [] as typeof allTasks
  }
  for (const task of allTasks) {
    grouped[task.status].push(task)
  }
  return new Response(JSON.stringify(grouped), {
    headers: { 'Content-Type': 'application/json' }
  });
};

export const POST: RequestHandler = async ({ request }) => {
  const body = await request.json();
  if (!body.title) return new Response('任务标题不能为空', { status: 400 });

  const repeatTasks = await db.select().from(tasks).where(eq(tasks.title, body.title)).limit(1);
  if (repeatTasks.length) {
    return new Response(JSON.stringify({
      message: '已存在相同任务',
      task: repeatTasks
    }), { status: 409 });
  }

  const [newTask] = await db
    .insert(tasks)
    .values({
      title: body.title,
      description: body.description ?? null,
      priority: body.priority ?? null,
      status: body.status ?? 'active',
      dueAt: body.dueAt ? new Date(body.dueAt) : null
    })
    .returning();

  return new Response(JSON.stringify(newTask), {
    headers: { 'Content-Type': 'application/json' },
    status: 200
  });
};
