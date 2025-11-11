import type { PageLoad } from './$types';
import type { TaskGroups } from '$lib/types/task';

export const load: PageLoad = async ({ fetch }) => {
  const res = await fetch('/api/tasks');

  const taskGroups: TaskGroups = await res.json();

  return {
    breadcrumb: '任务管理',
    taskGroups
  };
};
