<script lang="ts">
  import { flip } from 'svelte/animate';
  import { fly } from 'svelte/transition';
  import * as Field from '$lib/components/ui/field';
  import { Input } from '$lib/components/ui/input';
  import { Button } from '$lib/components/ui/button';
  import type { PageProps } from './$types';
  import * as Card from '$lib/components/ui/card';
  import { invalidate } from '$app/navigation';
  import { toast } from 'svelte-sonner';
  import { dndzone } from 'svelte-dnd-action';
  import type { TaskGroups, TaskStatus } from '$lib/types/task';
  import { ScrollArea } from '$lib/components/ui/scroll-area';

  const { data }: PageProps = $props();

  let taskTitle = $state('');
  let taskGroups: TaskGroups = $state({ ...data.taskGroups });

  const onSubmitTask = async () => {
    if (!taskTitle.trim()) return;
    const res = await fetch('/api/tasks', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ title: taskTitle })
    });
    if (!res.ok) {
      const data = await res.json();
      toast.error(data.message);
      return;
    }
    taskTitle = '';
    await invalidate('/api/tasks');
  };

  function handleDndConsiderCards(cid: TaskStatus, event: CustomEvent) {
    taskGroups[cid] = event.detail.items;
    taskGroups = { ...taskGroups };
  }

  function handleDndFinalizeCards(cid: TaskStatus, event: CustomEvent) {
    taskGroups[cid] = event.detail.items;
    taskGroups = { ...taskGroups };
  }
</script>

<h1>新建任务</h1>
<Field.Set>
  <Field.Group>
    <Field.Field>
      <Field.Label for="title">
        <Input id="title" type="text" name="title" bind:value={taskTitle} />
      </Field.Label>
    </Field.Field>
    <Field.Field>
      <Button onclick={onSubmitTask}>提交</Button>
    </Field.Field>
  </Field.Group>
</Field.Set>

<section
  class="grid grid-cols-3 gap-4 mt-4"
>
  {#each Object.entries(taskGroups) as [status, list](status)}
    {@const s = status as TaskStatus}
    <div class="bg-card flex flex-col gap-2 rounded-xl border py-4 shadow-sm" animate:flip={{duration: 250}}>
      <div class="px-4 text-xl">{s}</div>
      <ScrollArea class="h-full w-full max-h-[500px] px-4">
        <div
          class="h-full w-full"
          use:dndzone={{items:taskGroups[s], flipDurationMs: 200}}
          onconsider={(e) => handleDndConsiderCards(s, e)}
          onfinalize={(e) => handleDndFinalizeCards(s, e)}
        >
          {#each list as task(task.id)}
            <div class="mb-2" animate:flip="{{duration: 250}}" transition:fly={{y:10, duration:150}}>
              <Card.Root>
                <Card.Content>
                  {task.title}
                </Card.Content>
              </Card.Root>
            </div>
          {/each}
        </div>
      </ScrollArea>
    </div>
  {/each}
</section>

