<script lang="ts">
  import { Provider, Trigger, Inset } from '$lib/components/ui/sidebar';
  import AppSidebar from '$lib/components/sidebar/app-sidebar.svelte';
  import * as Breadcrumb from '$lib/components/ui/breadcrumb/index.js';
  import { Separator } from '$lib/components/ui/item';
  import { page } from '$app/state';
  import type { LayoutData } from './$types';
  import { Toaster } from '$lib/components/ui/sonner';

  let { children }: LayoutData = $props();
</script>


<Provider>
  <AppSidebar />
  <Inset>
    <header
      class="group-has-data-[collapsible=icon]/sidebar-wrapper:h-12 flex h-16 shrink-0 items-center gap-2 transition-[width,height] ease-linear  border-b border-gray-300"
    >
      <div class="flex items-center gap-2 px-4">
        <Trigger class="-ml-1" />
        <Separator orientation="vertical" class="mr-2 data-[orientation=vertical]:h-4" />
        {#if page?.breadcrumb}
          <Breadcrumb.Root>
            <Breadcrumb.List>
              <Breadcrumb.Item class="hidden md:block">
                <Breadcrumb.Link href="##"></Breadcrumb.Link>
              </Breadcrumb.Item>
              <Breadcrumb.Separator class="hidden md:block" />
              <Breadcrumb.Item>
                <Breadcrumb.Page>{page.data.title}</Breadcrumb.Page>
              </Breadcrumb.Item>
            </Breadcrumb.List>
          </Breadcrumb.Root>
        {/if}
      </div>
    </header>
    <main class="flex flex-1 flex-col gap-2 p-4 pt-0">
      <div class="p-2 box-border min-h-[100vh] flex-1 rounded-xl md:min-h-min">
        {@render children?.()}
      </div>
    </main>
  </Inset>
</Provider>

<Toaster richColors  />
